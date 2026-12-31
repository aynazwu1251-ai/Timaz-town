sh build.sh && sed -n '/^<script>$/,/^<\/script>$/p' index.html | sed '1d;$d' > /tmp/g.js && node --check /tmp/g.js && node smoke.js 2>&1 | tail -30
