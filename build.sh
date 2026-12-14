set -e
node_modules/.bin/esbuild main.js --bundle --minify --outfile=out.js
(cat shell.html; echo '<script>/*'; cat node_modules/three/LICENSE;echo '*/';cat out.js; echo '</script></html>') > index.html
