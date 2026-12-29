/*
 * GET /api/ia-modelos — qué modelos usa hoy la IA del Boceteador y si siguen vigentes.
 * Lo lee una vez por día Salud del Hub. Devuelve solo nombres de modelos, que ya son públicos en este repo.
 * No genera nada, así que no gasta.
 */
import { intentos, listaVigente } from '../_modelos.js';

export async function onRequest({ request, env }) {
  if (request.method !== 'GET') return Response.json({ error: 'Método no permitido' }, { status: 405 });
  const apiKey = String(env.OPENAI_API_KEY || '').replace(/[^\x21-\x7E]|["'`]/g, '');
  const ids = apiKey ? await listaVigente(apiKey) : null;
  const lista = intentos(ids);
  const vigente = i => !ids || [i.conductor, i.imagen].every(m => !m || ids.includes(m));
  return Response.json({
    leida: !!ids, // false: OpenAI no dio la lista (clave, saldo o caída)
    en_uso: lista[0].clave,
    respaldos: lista.slice(1).map(i => i.clave),
    caidos: lista.filter(i => !vigente(i)).map(i => i.clave),
    modelos: [...new Set(lista.flatMap(i => [i.conductor, i.imagen]).filter(Boolean))],
  }, { headers: { 'cache-control': 'no-store' } });
}
