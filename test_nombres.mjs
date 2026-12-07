// Prueba de los nombres por unidad (listaDeNombres, formatoNombre, cajasNombres, planchaNombres, trazadoAPdf y
// compañía, que viven en generador-bocetos.html): node test_nombres.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';

const html = fs.readFileSync(new URL('./generador-bocetos.html', import.meta.url), 'utf8');
const i = html.indexOf('/* ---------- nombres por unidad ----------'), j = html.indexOf('/* fin de los nombres por unidad */', i);
assert.ok(i >= 0 && j > i, 'no encontré el bloque de los nombres por unidad');
const N = new Function(html.slice(i, j)
  + 'return { NOMBRES_MAX, NOMBRES_CAJA, claveNombre, listaDeNombres, formatoNombre, nombresDe, masLargo, cajasNombres, planchaNombres, trazadoAPdf, svgNombre, csvNombres, cantidadDe, hojasDeNombres, altoFilaNombre, NOMBRES_ALTO1, NOMBRES_ALTO, hojasDeCurvas, CURVAS_HOJA, PLANCHA_SEP_CM };')();

// ---- la lista pegada ----
let r = N.listaDeNombres('Juan\nPedro\n\n  Julián  \r\n');
assert.deepEqual(r.nombres, ['Juan', 'Pedro', 'Julián']);
assert.equal(r.vacios, 2);
assert.equal(r.numerados, 0);
// de Excel: dos columnas (nombre ⇥ apellido) van en un renglón; el encabezado de la planilla se saca
r = N.listaDeNombres('Nombre\tApellido\nJuan\tPérez\nAna\tGómez');
assert.deepEqual(r.nombres, ['Nombre Apellido', 'Juan Pérez', 'Ana Gómez']); // «Nombre Apellido» no es un encabezado conocido
r = N.listaDeNombres('Nombre y apellido\nJuan Pérez\nAna Gómez');
assert.deepEqual(r.nombres, ['Juan Pérez', 'Ana Gómez']);
assert.equal(r.encabezado, 'Nombre y apellido');
r = N.listaDeNombres('NOMBRES\nJuan');
assert.deepEqual(r.nombres, ['Juan']);
assert.equal(N.listaDeNombres('Nombre').nombres.length, 1); // un renglón solo no es encabezado de nada
// números y viñetas de una lista de Word o de un mail
r = N.listaDeNombres('1. Juan\n2) Pedro\n3 - Julián\n• Ana\n- Luz\n10 Messi\n4.Sol');
assert.deepEqual(r.nombres, ['Juan', 'Pedro', 'Julián', 'Ana', 'Luz', '10 Messi', 'Sol']); // «10 Messi» (sin signo) queda: puede ser la camiseta
assert.equal(r.numerados, 6);
// los acentos sueltos (de una Mac o un PDF) se pegan a su letra; los invisibles se sacan; espacios dobles, uno
r = N.listaDeNombres('José  María​\nA B');
assert.deepEqual(r.nombres, ['José María', 'A B']);
// repetidos: se avisan y quedan (puede haber dos Juan); sin importar mayúsculas ni tildes
r = N.listaDeNombres('Juan Pérez\njuan perez\nAna\nAna\nAna\nLuz');
assert.equal(r.nombres.length, 6);
assert.deepEqual(r.repetidos, [['Juan Pérez', 2], ['Ana', 3]]);
// más que el máximo: se cortan y se avisa
r = N.listaDeNombres(Array.from({ length: N.NOMBRES_MAX + 5 }, (_, k) => 'N' + k).join('\n'));
assert.equal(r.nombres.length, N.NOMBRES_MAX);
assert.equal(r.sobran, 5);
assert.deepEqual(N.listaDeNombres('').nombres, []);

// ---- mayúsculas ----
assert.equal(N.formatoNombre('María de los Ángeles', 'mayus'), 'MARÍA DE LOS ÁNGELES');
assert.equal(N.formatoNombre('MARÍA DE LOS ÁNGELES', 'propio'), 'María de los Ángeles');
assert.equal(N.formatoNombre('de la fuente', 'propio'), 'De la Fuente'); // la primera palabra siempre con mayúscula
assert.equal(N.formatoNombre("o'brien jean-pierre", 'propio'), "O'Brien Jean-Pierre");
assert.equal(N.formatoNombre('j.p. ñandú', 'propio'), 'J.P. Ñandú');
assert.equal(N.formatoNombre('juAN', 'tal'), 'juAN');
assert.deepEqual(N.nombresDe({ nombres: { lista: ['ana', 'luz'], caja: 'mayus' } }), ['ANA', 'LUZ']);
assert.deepEqual(N.nombresDe({ texto: 'x' }), []);

// ---- el más largo y dónde cae cada uno ----
const med = [{ x1: 0, y1: 10, x2: 100, y2: 80 }, { x1: 2, y1: 10, x2: 302, y2: 95 }, null, { x1: 0, y1: 5, x2: 50, y2: 80 }];
assert.equal(N.masLargo(med), 1);
assert.equal(N.masLargo([null]), -1);
let c = N.cajasNombres(med, 1, 'center');
assert.deepEqual(c.ver, { x1: 2, y1: 10, x2: 302, y2: 95 });
assert.equal(c.cajas[2], null);
assert.equal((c.cajas[0].x1 + c.cajas[0].x2) / 2, 152); // centrado en el centro del que se ve
assert.equal(c.cajas[0].y1, 10); // la misma línea de base: la y no se toca
assert.deepEqual(c.todo, { x1: 2, y1: 5, x2: 302, y2: 95 }); // la «Ñ» de arriba y la «g» de abajo cuentan
c = N.cajasNombres(med, 0, 'left');
assert.equal(c.cajas[1].x1, 0); assert.equal(c.cajas[1].x2, 300);
c = N.cajasNombres(med, 0, 'right');
assert.equal(c.cajas[1].x2, 100); assert.equal(c.cajas[3].x2, 100);
assert.equal(N.cajasNombres(med, 2, 'center'), null);

// ---- la plancha ----
let p = N.planchaNombres([{ w: 10, h: 2 }, { w: 20, h: 3 }, { w: 15, h: 2 }, null, { w: 30, h: 2 }], 40, 100, 1);
assert.deepEqual(p.pos, [{ x: 0, y: 0, hoja: 0 }, { x: 11, y: 0, hoja: 0 }, { x: 0, y: 4, hoja: 0 }, null, { x: 0, y: 7, hoja: 0 }]);
assert.deepEqual(p.hojas, [{ w: 31, h: 9 }]);
// uno más ancho que la hoja va solo en su renglón
p = N.planchaNombres([{ w: 50, h: 2 }, { w: 5, h: 2 }], 40, 100, 1);
assert.deepEqual(p.pos.map(q => [q.x, q.y]), [[0, 0], [0, 3]]);
// lo que no entra a lo alto sigue en otra hoja
p = N.planchaNombres([{ w: 30, h: 6 }, { w: 30, h: 6 }, { w: 30, h: 6 }], 40, 13, 1);
assert.deepEqual(p.pos.map(q => [q.y, q.hoja]), [[0, 0], [7, 0], [0, 1]]);
assert.deepEqual(p.hojas, [{ w: 30, h: 13 }, { w: 30, h: 6 }]);

// ---- trazado SVG → PDF ----
const id = [1, 0, 0, 1, 0, 0];
assert.equal(N.trazadoAPdf('M0 0L10 0L10 10Z', id), '0 0 m\n10 0 l\n10 10 l\nh');
// como lo escribe paper.js: relativos, con comas, h y v, y la M que sigue como línea
assert.equal(N.trazadoAPdf('M1,2h3v4l-1,-1z m5 5 1 1', id), '1 2 m\n4 2 l\n4 6 l\n3 5 l\nh\n6 7 m\n7 8 l');
// una Q pasa a C con los puntos a 2/3
assert.equal(N.trazadoAPdf('M0 0Q30 30 60 0', id), '0 0 m\n20 20 40 20 60 0 c');
// T refleja el control de la Q anterior; S el de la C anterior
assert.equal(N.trazadoAPdf('M0 0Q30 30 60 0T120 0', id).split('\n')[2], '80 -20 100 -20 120 0 c');
assert.equal(N.trazadoAPdf('M0 0C0 10 10 10 10 0S20 -10 20 0', id).split('\n')[2], '10 -10 20 -10 20 0 c');
// la transformación (de y hacia abajo a y hacia arriba, escalado y corrido)
assert.equal(N.trazadoAPdf('M10 20', [2, 0, 0, -2, 5, 100]), '25 60 m');
assert.equal(N.trazadoAPdf('M.5.5L1e1 -2', id), '0.5 0.5 m\n10 -2 l');
assert.equal(N.trazadoAPdf('M0 0L', id), '0 0 m'); // incompleto: no se cuelga
assert.equal(N.trazadoAPdf('', id), '');

// ---- un nombre suelto en SVG, a tamaño real ----
const svg = N.svgNombre('M0 0L10 0Z', { dx: 5 }, { x1: 0, y1: 10, x2: 200, y2: 60 }, 0.1, 'Juan <b>');
assert.ok(svg.includes('width="20mm" height="5mm"'));
assert.ok(svg.includes('viewBox="-5 10 200 50"')); // corrido dx dentro de la caja de todos
assert.ok(svg.includes('<title>Juan &lt;b&gt;</title>') && !svg.includes('<b>'));

// ---- la lista en CSV ----
const csv = N.csvNombres([['N°', 'Nombre'], [1, 'Juan; "el Toto"'], [2, '=1+1'], [3, 'Ana']]);
assert.ok(csv.startsWith('﻿'));
assert.equal(csv.slice(1), 'N°;Nombre\r\n1;"Juan; ""el Toto"""\r\n2;\'=1+1\r\n3;Ana\r\n');

// ---- la cantidad de la ficha ----
assert.equal(N.cantidadDe('20'), 20);
assert.equal(N.cantidadDe('20 u.'), 20);
assert.equal(N.cantidadDe('1.000 unidades'), 1000);
assert.equal(N.cantidadDe('1500'), 1500);
assert.equal(N.cantidadDe(''), 0);
assert.equal(N.cantidadDe('a confirmar'), 0);
assert.equal(N.claveNombre('  José   PÉREZ '), 'jose perez');

// ---- la lista en hojas A4 ----
const fila = N.altoFilaNombre('Juan');
assert.equal(N.altoFilaNombre('María de los Ángeles Fernández Williamson'), 11 + 2 * 19); // un nombre largo ocupa dos líneas
assert.ok(N.altoFilaNombre('JUAN PÉREZ WILLIAMSON') > N.altoFilaNombre('juan pérez williamson') || N.altoFilaNombre('JUAN PÉREZ WILLIAMSON') === fila);
assert.deepEqual(N.hojasDeNombres([]), []);
// pocos: una hoja, repartidos parejo en las dos columnas
assert.deepEqual(N.hojasDeNombres(Array(10).fill(fila)), [[[0, 5], [5, 10]]]);
assert.deepEqual(N.hojasDeNombres(Array(3).fill(fila)), [[[0, 2], [2, 3]]]);
// muchos: se llena la primera columna, sigue la segunda y después otra hoja (en la primera entran menos)
const h = N.hojasDeNombres(Array(200).fill(fila)), porCol1 = Math.floor(N.NOMBRES_ALTO1 / fila), porCol = Math.floor(N.NOMBRES_ALTO / fila);
assert.deepEqual(h[0], [[0, porCol1], [porCol1, 2 * porCol1]]);
assert.equal(h[1][0][1] - h[1][0][0], porCol);
assert.equal(h[h.length - 1][1][1], 200); // están todos, en orden y sin saltear
h.flat().reduce((a, [d, e]) => { assert.equal(d, a); return e; }, 0);
// uno más alto que una columna entera igual entra (solo) y no se cuelga
assert.deepEqual(N.hojasDeNombres([5000, fila]), [[[0, 1], [1, 2]]]);

// ---- la hoja de los nombres en curvas, lista para imprimir: A4 a medida real, uno abajo del otro ----
{
  const H = N.CURVAS_HOJA, ancho = H.w - 2 * H.margen, alto = H.h - H.arriba - H.abajo, sep = N.PLANCHA_SEP_CM;
  assert.ok(ancho > 18 && ancho < 21 && alto > 25 && alto < 29.7, 'el área de un A4 con márgenes');
  assert.deepEqual(N.hojasDeCurvas([], ancho, alto, sep), []);
  // de a uno, en el orden de la lista, con el aire entre uno y otro
  let c = N.hojasDeCurvas([{ w: 8, h: 1 }, { w: 6, h: 1.2 }, { w: 7, h: 1 }], ancho, alto, sep);
  assert.equal(c.length, 1);
  assert.deepEqual(c[0].map(x => [x.i, x.k, x.y]), [[0, 1, 0], [1, 1, 1.5], [2, 1, 3.2]]);
  // los que no se pudieron pasar a curvas no van (y no corren a los demás)
  c = N.hojasDeCurvas([{ w: 8, h: 1 }, null, { w: 7, h: 1 }], ancho, alto, sep);
  assert.deepEqual(c[0].map(x => [x.i, x.y]), [[0, 0], [2, 1.5]]);
  // muchos: cuando no entra el siguiente, hoja nueva; están todos, en orden y ninguno se pasa del área
  const tams = Array.from({ length: 40 }, () => ({ w: 12, h: 1.74 }));
  c = N.hojasDeCurvas(tams, ancho, alto, sep);
  const porHoja = Math.floor((alto + sep) / (1.74 + sep));
  assert.equal(c[0].length, porHoja);
  assert.equal(c.length, Math.ceil(40 / porHoja));
  assert.deepEqual(c.flat().map(x => x.i), tams.map((_, i) => i));
  c.forEach(hj => hj.forEach(x => assert.ok(x.y + x.h <= alto + 1e-9, 'se pasa del área')));
  c.forEach(hj => assert.equal(hj[0].y, 0)); // cada hoja arranca arriba
  // uno más ancho que el A4 se achica para que entre (y lo dice k); su alto también
  c = N.hojasDeCurvas([{ w: 37.2, h: 2 }], ancho, alto, sep);
  assert.equal(c[0][0].k, ancho / 37.2);
  assert.ok(Math.abs(c[0][0].h - 2 * ancho / 37.2) < 1e-3);
  // uno más alto que la hoja igual va (solo) y no se cuelga
  c = N.hojasDeCurvas([{ w: 5, h: 40 }, { w: 5, h: 1 }], ancho, alto, sep);
  assert.deepEqual(c.map(hj => hj.map(x => x.i)), [[0], [1]]);
}

console.log('test_nombres: todo bien');
