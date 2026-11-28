// Proceso aparte del editor para la búsqueda por imagen. Usa el motor del buscador de material de Ruptive (carpeta
// buscador/, MIT) con su mismo entorno (~/.mente-ai/buscar-material): mismas dependencias, mismo modelo SigLIP 2.
// Recibe pedidos por IPC y devuelve huellas (vectores normalizados de 768 números):
//   { id, tipo: 'texto', textos: [..] }    → Float32Array con n x 768
//   { id, tipo: 'imagenes', rutas: [..] }  → Float32Array con n x 768 (las que fallan quedan en cero)
//   { id, tipo: 'info' }                   → { dim, vision, texto }
// onnxruntime aborta con un error ruidoso si el proceso sale normal con el modelo cargado: se sale en seco.
process.env.BUSCAR_SIN_HILO = '1';
const path = require('path');
const MOTOR = path.join(__dirname, '..', 'buscador', 'motor');
const modelo = require(path.join(MOTOR, 'modelo.cjs'));
const medios = require(path.join(MOTOR, 'medios.cjs'));

function irse() {
  try { process.kill(process.pid, 'SIGKILL'); } catch {}
  process.exit(0);
}
process.on('disconnect', irse);

const LOTE = 16;
async function imagenes(rutas) {
  const out = new Float32Array(rutas.length * modelo.DIM);
  for (let i = 0; i < rutas.length; i += LOTE) {
    const tramo = rutas.slice(i, i + LOTE);
    const tensores = [], donde = [];
    for (let k = 0; k < tramo.length; k++) {
      try { tensores.push(await medios.tensorDeImagen(tramo[k])); donde.push(i + k); } catch {}
    }
    if (!tensores.length) continue;
    const vs = await modelo.vectoresDeImagenes(tensores);
    vs.forEach((v, j) => out.set(v, donde[j] * modelo.DIM));
  }
  return out;
}

async function textos(lista) {
  const out = new Float32Array(lista.length * modelo.DIM);
  for (let i = 0; i < lista.length; i++) out.set(await modelo.vectorDeTexto(lista[i]), i * modelo.DIM);
  return out;
}

process.on('message', async (m) => {
  try {
    let out;
    if (m.tipo === 'info') out = { dim: modelo.DIM, vision: modelo.DTYPE_VISION, texto: modelo.DTYPE_TEXTO, modelo: modelo.MODELO };
    else if (m.tipo === 'calentar') { await modelo.texto(); await modelo.vision(); out = true; }
    else if (m.tipo === 'texto') out = await textos(m.textos);
    else if (m.tipo === 'imagenes') out = await imagenes(m.rutas);
    else throw new Error('pedido desconocido: ' + m.tipo);
    process.send({ id: m.id, out });
  } catch (e) {
    process.send({ id: m.id, error: String((e && e.message) || e).slice(0, 400) });
  }
});
