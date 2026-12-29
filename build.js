/**
 * build.js — reconstruit dist/index.html à partir de index.html
 * Usage : node build.js   (avec `terser` installé — voir package.json)
 */
const fs = require('fs');
const path = require('path');
const terser = require('terser');

function minifyHtml(h) {
  const parts = h.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>)/);
  return parts.map(part => {
    if (part.startsWith('<script') || part.startsWith('<style')) return part;
    part = part.replace(/<!--[\s\S]*?-->/g, '');
    part = part.replace(/\s+/g, ' ');
    part = part.replace(/>\s+</g, '><').replace(/\s+>/g, '>').replace(/<\s+/g, '<');
    return part;
  }).join('').trim();
}

function minifyCss(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{}:;,>()])\s*/g, '$1')
    .replace(/;}/g, '}')
    .replace(/^\s*|\s*$/g, '');
}

async function main() {
  const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

  // CSS
  const cssMatch = html.match(/<style[^>]*>([\s\S]*?)<\/style>/);
  let out = html;
  if (cssMatch) out = out.slice(0, cssMatch.index) + '<style>' + minifyCss(cssMatch[1]) + '</style>' + out.slice(cssMatch.index + cssMatch[0].length);

  // JS — concaténation puis minification terser
  const scripts = [...out.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]);
  const jsSrc = scripts.join('\n');
  const min = await terser.minify(jsSrc, { compress: true, mangle: true, format: { comments: false } });
  out = out.replace(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g, () => '<script>' + min.code + '</script>');

  // HTML collapse
  out = minifyHtml(out);

  const distDir = path.join(__dirname, 'dist');
  fs.mkdirSync(distDir, { recursive: true });
  fs.writeFileSync(path.join(distDir, 'index.html'), out);
  console.log('dist/index.html reconstruit —', out.length, 'caractères');
}

main().catch(err => { console.error('❌', err.message || err); process.exit(1); });
