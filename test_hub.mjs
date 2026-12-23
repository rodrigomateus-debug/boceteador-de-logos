// Los textos de una ficha en PDF, para repetirla desde el Formas Hub: node test_hub.mjs (datos inventados)
import assert from 'node:assert/strict';
import fs from 'node:fs';

const html = fs.readFileSync(new URL('generador-bocetos.html', import.meta.url), 'utf8');
const i = html.indexOf('const FICHA_TITULOS'), j = html.indexOf('const ilegible =', i);
const { leerTextosFicha } = new Function(html.slice(i, j) + 'return { leerTextosFicha };')();
const t = (s, x, y, h = 12, w = s.length * h * .55) => ({ s, x, y, w, h });

// los títulos impresos vienen con las letras separadas y un renglón puede venir en pedazos
const ficha = ({ medida = '5,00 cm × 1,50 cm', color = [t('Blanco', 600, 740), t('#FFFFFF', 600, 754, 9)] } = {}) => [
  t('N Ú M E R O D E P D V', 620, 60, 8), t('40112', 660, 84, 20),
  t('C L I E N T E', 68, 175, 9), t('Cumbre Café', 68, 196, 14), t('del Sur', 68, 214, 14), t('E J E C U T I V O', 298, 175, 9), t('Ana', 298, 196, 14), t('Pérez', 330, 196, 14),
  t('F E C H A', 528, 175, 9), t('14/08/2026', 528, 196, 14),
  t('V I S T A P R I N C I P A L', 80, 270, 9), t('P R O D U C T O', 442, 256, 10), t('Botella térmica', 442, 290, 26), t('Ruta 750 ml', 442, 318, 26),
  t('C A N T I D A D', 442, 360, 9), t('100', 710, 361, 14), t('C O L O R P R O D U C T O', 442, 400, 9), t('Azul petróleo', 640, 401, 14),
  t('L O G O A I M P R I M I R', 442, 440, 9), t('5,00 cm', 540, 590, 13),
  t('O B S E R V A C I O N E S D E L P R O D U C T O', 68, 660, 9), t('Entregar en caja', 68, 680), t('individual.', 68, 696),
  t('O B S E R V A C I O N E S D E L L O G O', 458, 620, 9),
  t('M E D I D A S D E L L O G O', 70, 725, 8), t(medida, 70, 744, 10), t('T É C N I C A', 242, 725, 8), t('Tampografía', 242, 744, 15),
  t('P O S I C I Ó N', 415, 725, 8), t('Centrado', 415, 744, 15), t('C O L O R D E I M P R E S I Ó N', 590, 725, 8), ...color,
  t('D O C U M E N T O I N T E R N O', 52, 1090, 9), t('Formas Publicitarias', 610, 1090, 10), t('P', 735, 1090, 9),
];

const f = leerTextosFicha(ficha());
assert.deepEqual([f.f_pdv, f.f_cliente, f.f_ejecutivo, f.f_fecha], ['40112', 'Cumbre Café del Sur', 'Ana Pérez', '14/08/2026']);
assert.deepEqual([f.f_producto, f.f_cantidad, f.f_obsprod], ['Botella térmica Ruta 750 ml', '100', 'Entregar en caja individual.']);
assert.deepEqual(f.fields, { f_medida_w: '5,00 cm', f_medida_h: '1,50 cm', f_obslogo: '', f_tecnica: 'Tampografía', f_posicion: 'Centrado' });
assert.deepEqual(f.colores.map(c => c.s), ['Azul petróleo']);
assert.deepEqual(f.impresion.map(c => [c.nom, c.hex, c.pant]), [['Blanco', '#FFFFFF', '']]);
assert.equal(f.modoMedida, 'product');

// un color sin nombre es su código: nunca se pierde ni pasa a blanco
assert.deepEqual(leerTextosFicha(ficha({ color: [t('#253746', 600, 740)] })).impresion.map(c => [c.nom, c.hex]), [['', '#253746']]);
assert.deepEqual(leerTextosFicha(ficha({ color: [t('Rojo · PANTONE 186 C', 600, 740), t('Negro · #000000', 600, 755)] })).impresion.map(c => [c.nom, c.hex, c.pant]), [['Rojo', '', '186 C'], ['Negro', '#000000', '']]);
assert.equal(leerTextosFicha(ficha({ color: [t('Grabado', 600, 740), t('marcado sin tinta', 600, 755, 8)] })).engraved, true);
assert.equal(leerTextosFicha(ficha({ color: [t('Full color', 600, 740)] })).fullColor, true);
// «7 × 2,30 cm» y las que traen dos medidas
assert.deepEqual([leerTextosFicha(ficha({ medida: '7 × 2,30 cm' })).fields.f_medida_w, leerTextosFicha(ficha({ medida: '8,0 × 2,6 cm B: 8,0 × 4,4 cm' })).fields.f_medida_h], ['7', '2,6 cm B: 8,0 × 4,4 cm']);
// otro diseño o sin texto: no se inventa nada
assert.equal(leerTextosFicha([t('Cuellos', 10, 10)]), null);
assert.equal(leerTextosFicha([]), null);

// el producto del pedido: por su código exacto (cualquiera de sus talles); los del mismo modelo solo se ofrecen
const a = html.indexOf('const porSku ='), b = html.indexOf('window.__hubProducto =', a);
const { porSku, delMismoModelo } = new Function("const variantesDe = p => [p.color, p.variante].filter(Boolean).join(' · ');" + html.slice(a, b) + 'return { porSku, delMismoModelo };')();
const cat = { productos: [{ id: 1, sku: 'Dem_1-A', raiz: 'Dem_1', color: 'Rojo' }, { id: 2, sku: 'DEM_1-B', raiz: 'Dem_1', color: 'Azul' }, { id: 3, sku: 'DEM_1-C', raiz: 'Dem_1', color: 'Azul' }, { id: 4, sku: 'DEM_10-A', raiz: 'DEM_10', color: 'Verde' }] };
assert.equal(porSku(cat, ['NO', 'DEM_1-A']).id, 1);
assert.equal(porSku(cat, ['DEM_1']), undefined); // parecido no es el mismo
assert.deepEqual(delMismoModelo(cat, ['DEM_1-Z']).map(p => p.id), [1, 2]); // DEM_10 es otro modelo; un color, una vez
assert.deepEqual(delMismoModelo(cat, ['PICPS_GE_6000']), []);

console.log('ok');
