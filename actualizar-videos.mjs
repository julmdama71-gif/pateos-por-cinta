// Uso: node actualizar-videos.mjs
// Lee la carpeta videos/<codigo>/<angulo>.mp4 (y los enlaces de enlaces.json) y escribe videos.js.
import {readdirSync, readFileSync, writeFileSync, statSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('.', import.meta.url)));
const ANGULOS = ['frente', 'derecha', 'izquierda', 'atras'];
const videos = {};
for (const codigo of readdirSync('videos', {withFileTypes: true}).filter(d => d.isDirectory()).map(d => d.name)) {
  for (const archivo of readdirSync('videos/' + codigo)) {
    const m = archivo.match(/^(.+)\.(mp4|webm)$/i);
    if (!m || !ANGULOS.includes(m[1])) { console.warn('Ignorado (nombre no reconocido):', codigo + '/' + archivo); continue; }
    const ruta = `videos/${codigo}/${archivo}`;
    if (statSync(ruta).size > 25e6) console.warn('Muy pesado (más de 25 MB):', ruta);
    (videos[codigo] ??= {})[m[1]] = ruta;
  }
}
for (const [codigo, angulos] of Object.entries(JSON.parse(readFileSync('enlaces.json', 'utf8'))))
  videos[codigo] = {...videos[codigo], ...angulos};
writeFileSync('videos.js', '/* Generado por actualizar-videos.mjs: no editar a mano. */\nconst VIDEOS = ' + JSON.stringify(videos, null, 1) + ';\n');
console.log('Elementos con video:', Object.keys(videos).length);
