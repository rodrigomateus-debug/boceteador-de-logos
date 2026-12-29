// Prueba de functions/api/ia-imagen.js con fetch simulado: node test_ia_imagen.mjs
import assert from 'node:assert/strict';
import { onRequest } from './functions/api/ia-imagen.js';
import { onRequest as verModelos } from './functions/api/ia-modelos.js';
import { intentos, clasificar, olvidarLista } from './functions/_modelos.js';

const env = { OPENAI_API_KEY: 'sk-prueba', FORMAS_IA_CLAVE: 'clave-prueba' };
const pedir = (cuerpo, clave = 'clave-prueba') => onRequest({
  env,
  request: new Request('https://x/api/ia-imagen', {
    method: 'POST', headers: { 'x-formas-clave': clave }, body: JSON.stringify(cuerpo),
  }),
});

const VIGENTES = ['gpt-6.3-astra', 'gpt-6.2-sol', 'gpt-6.1-terra', 'gpt-6-luna', 'gpt-image-2.6-sunburst', 'gpt-image-2.6-flare', 'gpt-image-2.5-sunburst', 'gpt-image-2.5-flare', 'gpt-6-astra'];
let llamadas = [], avisos = [], modelos = VIGENTES;
const responder = (...respuestas) => {
  llamadas = []; avisos = []; olvidarLista();
  globalThis.fetch = async (url, init) => {
    if (url.endsWith('/v1/models')) return modelos ? Response.json({ data: modelos.map(id => ({ id })) }) : new Response('caído', { status: 500 });
    if (url.includes('hub.formas.ar')) { avisos.push(JSON.parse(init.body)); return new Response('{}'); }
    llamadas.push({ url, init }); return respuestas.shift();
  };
};
const cuerpo = async k => JSON.parse(await llamadas[k].init.body.text());
const error = (status, message, code = null) => new Response(JSON.stringify({ error: { message, code } }), { status });
const BAJA = 'The model `x` has been deprecated, learn more here: https://platform.openai.com/docs/deprecations';

// start con una foto de ~6 MB: la foto llega intacta al modelo más nuevo, que contesta con la imagen
const foto = 'data:image/jpeg;base64,' + Buffer.alloc(4_500_000, 7).toString('base64');
const png = Buffer.alloc(2_500_000, 9).toString('base64');
const conImagen = () => new Response(JSON.stringify({ created: 1, data: [{ b64_json: png }], usage: { total_tokens: 9 } }, null, 2));
responder(conImagen());
let t = performance.now();
let r = await pedir({ action: 'start', mode: 'fondo-blanco', image: foto, producto: 'Taza' });
console.log(`start con foto de ${(foto.length / 1e6).toFixed(1)} MB: ${(performance.now() - t).toFixed(1)} ms`);
assert.equal(r.status, 200);
assert.deepEqual(await r.json(), { status: 'completed', image: 'data:image/png;base64,' + png });
assert.match(llamadas[0].url, /images\/edits$/);
const enviado = await cuerpo(0);
assert.equal(enviado.model, 'gpt-image-2.6-sunburst');
assert.equal(enviado.images[0].image_url, foto);
assert.match(enviado.prompt, /Formas Publicitarias[\s\S]*Taza/);
assert.equal(avisos.length, 0);

// el modelo se dio de baja: pasa solo al siguiente, con la foto entera, y avisa al Hub sin datos del pedido
responder(error(404, BAJA), new Response('{"id":"resp_abc123","status":"queued"}'));
r = await pedir({ action: 'start', mode: 'situacion', image: foto, persona: 'manos' });
assert.deepEqual(await r.json(), { id: 'resp_abc123', status: 'queued', intento: 'gpt-6.3-astra+gpt-image-2.5-sunburst' });
const segundo = await cuerpo(1);
assert.equal(segundo.model, 'gpt-6.3-astra');
assert.equal(segundo.tools[0].model, 'gpt-image-2.5-sunburst');
assert.equal(segundo.input[0].content[1].image_url, foto);
assert.deepEqual(avisos, [{ tipo: 'modelo', modelo: 'gpt-image-2.6-sunburst', estado: 404 }]);

// un modelo nuevo que no acepta algún parámetro tampoco corta la app
responder(error(400, "Unsupported parameter: 'complexity'.", 'unsupported_parameter'), new Response('{"id":"resp_abc123","status":"queued"}'));
assert.equal((await pedir({ action: 'start', mode: 'fondo-blanco', image: foto })).status, 200);
assert.equal(llamadas.length, 2);

// lo que se da de baja con el trabajo ya encolado (así falló gpt-5-mini): la app lo vuelve a mandar sin ese
responder(new Response(JSON.stringify({ status: 'failed', model: 'gpt-6.3-astra', error: { code: 'server_error', message: BAJA } })));
r = await (await pedir({ action: 'estado', id: 'resp_abc123' })).json();
assert.equal(r.cambiarModelo, true);
assert.doesNotMatch(r.error, /model|deprecated/);
responder(new Response('{"id":"resp_def456","status":"queued"}'));
r = await pedir({ action: 'start', mode: 'fondo-blanco', image: foto, evitar: ['gpt-image-2.6-sunburst', 'gpt-6.3-astra+gpt-image-2.5-sunburst'] });
assert.equal((await r.json()).intento, 'gpt-6.2-sol+gpt-image-2.5-sunburst');

// por saldo, límite, clave o contenido NO se prueba otro modelo (gastaría de más), y el mensaje es claro y en español
for (const [resp, texto, avisa] of [
  [error(429, 'You exceeded your current quota, please check your plan and billing details.', 'insufficient_quota'), /sin saldo/, 1],
  [error(429, 'Rate limit reached for gpt-image-2.6-sunburst', 'rate_limit_exceeded'), /muchos pedidos/, 0],
  [error(401, 'Incorrect API key provided', 'invalid_api_key'), /no está disponible/, 1],
  [error(400, 'Your request was rejected by the safety system.', 'moderation_blocked'), /reglas de contenido/, 0],
  [new Response('<html>524</html>', { status: 524 }), /Probá de nuevo/, 1],
]) {
  responder(resp, conImagen());
  r = await pedir({ action: 'start', mode: 'fondo-blanco', image: foto });
  assert.equal(r.status, 502);
  assert.match((await r.json()).error, texto);
  assert.equal(llamadas.length, 1);
  assert.equal(avisos.length, avisa);
}

// todos caídos: mensaje claro, y se probaron todos una sola vez
responder(...Array.from({ length: 9 }, () => error(404, BAJA)));
r = await pedir({ action: 'start', mode: 'fondo-blanco', image: foto });
assert.match((await r.json()).error, /no está disponible/);
assert.equal(llamadas.length, 4);

// qué se elige: lo más nuevo de cada familia primero, y sin la lista, lo conocido
const claves = ids => intentos(ids).map(i => i.clave);
assert.deepEqual(claves(null), ['gpt-image-2.6-sunburst', 'gpt-6.3-astra+gpt-image-2.5-sunburst', 'gpt-6.2-sol+gpt-image-2.5-sunburst', 'gpt-6.1-terra+gpt-image-2.5-sunburst']);
assert.deepEqual(claves(VIGENTES), claves(null));
assert.deepEqual(claves([...VIGENTES, 'gpt-image-3-sunburst', 'gpt-image-2.10-sunburst', 'gpt-7-astra', 'gpt-7-astra-2027-01-01', 'gpt-7-cyber']).slice(0, 3),
  ['gpt-image-3-sunburst', 'gpt-image-2.10-sunburst', 'gpt-7-astra+gpt-image-2.5-sunburst']);
assert.deepEqual(claves(VIGENTES.filter(m => !/2\.6|astra/.test(m))), ['gpt-6.2-sol+gpt-image-2.5-sunburst', 'gpt-6.1-terra+gpt-image-2.5-sunburst']);
assert.deepEqual(claves(['cualquier-cosa']), claves(null));
assert.equal(clasificar({ status: 404, message: BAJA }), 'modelo');
assert.equal(clasificar({ status: 403, message: 'Your organization must be verified to use the model `x`.' }), 'modelo');
assert.equal(clasificar({ status: 500, message: 'The server had an error' }), 'otro');

// el control que lee Salud del Hub
responder();
r = await (await verModelos({ env, request: new Request('https://x/api/ia-modelos') })).json();
assert.equal(r.leida, true);
assert.equal(r.en_uso, 'gpt-image-2.6-sunburst');
assert.deepEqual(r.caidos, []);
assert.ok(r.modelos.includes('gpt-6.3-astra'));
modelos = null; responder();
r = await (await verModelos({ env, request: new Request('https://x/api/ia-modelos') })).json();
assert.equal(r.leida, false);
modelos = VIGENTES;

// estado: OpenAI responde con espacios y saltos de línea, y la imagen viene en "result"
responder(new Response(JSON.stringify({
  id: 'resp_abc123', status: 'completed',
  output: [{ type: 'reasoning', summary: [] }, { type: 'image_generation_call', status: 'completed', result: png }],
}, null, 2)));
t = performance.now();
r = await pedir({ action: 'estado', id: 'resp_abc123' });
console.log(`estado con imagen de ${(png.length / 1e6).toFixed(1)} MB: ${(performance.now() - t).toFixed(1)} ms`);
assert.deepEqual(await r.json(), { status: 'completed', image: 'data:image/png;base64,' + png });

// estado sin imagen: se informa lo que dijo el modelo
responder(new Response(JSON.stringify({
  status: 'completed', output: [{ type: 'message', content: [{ type: 'output_text', text: 'No puedo.' }] }],
})));
r = await pedir({ action: 'estado', id: 'resp_abc123' });
assert.deepEqual(await r.json(), { status: 'failed', error: 'La IA no devolvió una imagen. Dijo: No puedo.' });

// modificar logo: va el pedido del vendedor (sin el estilo de fotos), fondo transparente y la proporción del logo
const logo = 'data:image/png;base64,' + Buffer.alloc(30_000, 5).toString('base64');
responder(conImagen());
r = await pedir({ action: 'start', mode: 'logo', image: logo, pedido: 'Sacale el slogan de abajo', ancho: 1600, alto: 500 });
assert.equal(r.status, 200);
const pedidoLogo = await cuerpo(0);
assert.equal(pedidoLogo.images[0].image_url, logo);
assert.match(pedidoLogo.prompt, /diseñador gráfico[\s\S]*Pedido del vendedor: Sacale el slogan de abajo/);
assert.doesNotMatch(pedidoLogo.prompt, /retocador/);
assert.equal(pedidoLogo.background, 'transparent');
assert.equal(pedidoLogo.size, '1536x1024');
responder();
assert.equal((await pedir({ action: 'start', mode: 'logo', image: logo, pedido: '  ' })).status, 400);
assert.equal(llamadas.length, 0);

// key pegada con un salto de línea, espacios, comillas y un carácter invisible: se limpia
// (sin esto, Cloudflare tira "Invalid header value" al armar el encabezado Authorization)
const envSucio = { OPENAI_API_KEY: ' "sk-proj-abc\ndef​" \n', FORMAS_IA_CLAVE: 'clave-prueba\n' };
responder(conImagen());
r = await onRequest({ env: envSucio, request: new Request('https://x/api/ia-imagen', {
  method: 'POST', headers: { 'x-formas-clave': 'clave-prueba' }, body: JSON.stringify({ action: 'start', mode: 'fondo-blanco', image: foto }),
}) });
assert.equal(r.status, 200);
assert.equal(llamadas[0].init.headers.authorization, 'Bearer sk-proj-abcdef');

// si algo explota adentro (acá, la conexión con OpenAI), el motivo vuelve en JSON y no como página de error
globalThis.fetch = async () => { throw new TypeError('Network connection lost.'); };
r = await pedir({ action: 'start', mode: 'fondo-blanco', image: foto });
assert.equal(r.status, 500);
assert.deepEqual(await r.json(), { error: 'La IA no pudo hacer la imagen. Probá de nuevo en un rato.', detalle: 'Network connection lost.' });

// clave incorrecta y foto que no es imagen
responder();
assert.equal((await pedir({ action: 'start', mode: 'fondo-blanco', image: foto }, 'otra')).status, 401);
assert.equal((await pedir({ action: 'start', mode: 'fondo-blanco', image: 'hola' })).status, 400);
assert.equal(llamadas.length, 0);

console.log('ok');
