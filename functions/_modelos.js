/*
 * Los modelos de IA del Boceteador, en un solo lugar (los usan api/ia-imagen.js y api/ia-modelos.js).
 *
 * Regla: siempre el último y más potente de OpenAI para cada tarea, y que una baja no corte la app.
 *   - Se le pide a OpenAI la lista de modelos vigentes: si salió una versión más nueva de una familia
 *     que ya se usa (gpt-image-N-sunburst, gpt-N-astra…), va primera sola.
 *   - Si un modelo no existe más o no acepta el pedido, se prueba el siguiente. Un rechazo así no se cobra.
 *   - Nunca se reintenta por saldo, límite, clave o contenido: el siguiente fallaría igual, o se gastaría dos veces.
 *
 * Hay dos caminos, porque no todos los modelos andan en los dos:
 *   'imagenes'   POST /v1/images/edits con el modelo de imagen solo. Contesta con la imagen (sin consultar estado).
 *                Es el único que acepta GPT Image 2.6.
 *   'responses'  POST /v1/responses en segundo plano: un modelo «conductor» maneja la herramienta de imagen.
 *                Es el respaldo; la herramienta llega hasta GPT Image 2.5.
 */

export const OPENAI = 'https://api.openai.com/v1';

/* lo vigente al 29/12/2026; sirve cuando no se puede leer la lista de OpenAI */
const IMAGEN = 'gpt-image-2.6-sunburst';
const CONDUCTORES = ['gpt-6.3-astra', 'gpt-6.2-sol', 'gpt-6.1-terra']; // del más potente al más simple
const IMAGEN_HERRAMIENTA = ['gpt-image-2.5-sunburst', 'gpt-image-2.5-flare'];

const version = (id, familia) => {
  const m = new RegExp('^' + familia.replace('N', '(\\d+(?:\\.\\d+)?)') + '$').exec(id);
  return m ? m[1].split('.').map(Number) : null;
};
const mayor = (a, b) => (b[0] - a[0]) || ((b[1] || 0) - (a[1] || 0));
/* los de una familia, del más nuevo al más viejo, sin bajar de la versión que se probó */
const familia = (ids, patron, conocido) => {
  const piso = version(conocido, patron);
  return ids.map(id => [id, version(id, patron)]).filter(([, v]) => v && mayor(piso, v) >= 0)
    .sort((a, b) => mayor(a[1], b[1])).map(([id]) => id);
};

/* los intentos, en orden. ids: lo que OpenAI dice que está vigente (null si no se pudo leer) */
export function intentos(ids) {
  const vigente = id => !ids || ids.includes(id);
  const lista = [];
  const nuevos = familia(ids || [IMAGEN], 'gpt-image-N-sunburst', IMAGEN).slice(0, 2);
  nuevos.forEach(imagen => lista.push({ via: 'imagenes', imagen }));
  const imagen = IMAGEN_HERRAMIENTA.find(vigente) || IMAGEN_HERRAMIENTA[0];
  CONDUCTORES.forEach(c => {
    const patron = c.replace(/\d+(\.\d+)?/, 'N');
    const conductor = ids ? familia(ids, patron, c)[0] : c;
    if (conductor) lista.push({ via: 'responses', conductor, imagen });
  });
  if (!lista.length) return intentos(null); // una lista rara no deja la app sin IA
  return lista.map(i => ({ ...i, clave: i.conductor ? i.conductor + '+' + i.imagen : i.imagen }));
}

let guardada = null; // { at, ids }: la lista cambia poco, no hace falta pedirla en cada imagen
export async function listaVigente(apiKey) {
  if (guardada && Date.now() - guardada.at < 3600_000) return guardada.ids;
  try {
    const r = await fetch(`${OPENAI}/models`, { headers: { authorization: `Bearer ${apiKey}` }, signal: AbortSignal.timeout(4000) });
    if (!r.ok) return null;
    const ids = ((await r.json()).data || []).map(m => m.id).filter(id => typeof id === 'string');
    if (!ids.length) return null;
    guardada = { at: Date.now(), ids };
    return ids;
  } catch { return null; }
}
export const olvidarLista = () => { guardada = null; };

/* qué pasó, a partir del error de OpenAI: { tipo, mensaje para la persona } */
export function clasificar({ status, code, message }) {
  const c = String(code || ''), m = String(message || '');
  if (/moderation|content_policy|safety/i.test(c) || /safety system|content policy/i.test(m)) return 'contenido';
  if (/insufficient_quota|billing/i.test(c) || /exceeded your current quota|billing/i.test(m)) return 'saldo';
  if (status === 429 || /rate_limit/i.test(c)) return 'limite';
  if (status === 401 || /invalid_api_key/i.test(c)) return 'clave';
  if (/model_not_found|model.*deprecated|deprecated.*model/i.test(c)
    || /\bmodel\b.*(deprecated|does not exist|not found|retired|no longer|shut ?down|not supported|not available|access|verified)|(access to|supported (with|by)|verified to use).*\bmodel\b/i.test(m)) return 'modelo';
  if (status === 400 && (/unsupported|unknown_parameter|invalid_value/i.test(c) || /unsupported|unknown parameter|not supported|invalid value/i.test(m))) return 'parametro';
  return 'otro';
}
export const pasaAlSiguiente = tipo => tipo === 'modelo' || tipo === 'parametro';

export const MENSAJES = {
  contenido: 'La IA no aceptó este pedido por sus reglas de contenido. Probá escribirlo de otra forma o con otra imagen.',
  saldo: 'La IA se quedó sin saldo. Ya quedó registrado para cargarlo; mientras tanto podés seguir el boceto sin IA.',
  limite: 'La IA está recibiendo muchos pedidos juntos. Esperá un minuto y probá de nuevo.',
  clave: 'La IA no está disponible en este momento. Ya quedó registrado para arreglarlo; mientras tanto podés seguir el boceto sin IA.',
  modelo: 'La IA no está disponible en este momento. Ya quedó registrado para arreglarlo; mientras tanto podés seguir el boceto sin IA.',
  otro: 'La IA no pudo hacer la imagen. Probá de nuevo en un rato.',
};
MENSAJES.parametro = MENSAJES.modelo;

/* Deja la falla en Salud del Hub. Van solo el tipo, el modelo y el número de error: nada del cliente ni del pedido. */
export function avisarHub(ctx, falla) {
  const p = fetch('https://hub.formas.ar/hooks/boceteador-ia', {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(falla), signal: AbortSignal.timeout(5000),
  }).catch(() => {});
  if (ctx && ctx.waitUntil) ctx.waitUntil(p);
}
