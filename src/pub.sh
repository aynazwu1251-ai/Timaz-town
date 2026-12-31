# build, test, publish: sh pub.sh "message"
set -e
sh build.sh
sed -n '/^<script>$/,/^<\/script>$/p' index.html | sed '1d;$d' > /tmp/g.js && node --check /tmp/g.js
node -e "const fs=require('fs');let s=fs.readFileSync('smoke.js','utf8');fs.writeFileSync('smoke3.js',s.replace(\"console.log('ALL OK coins',st.coins)\`);\",()=>\"console.log('ALL OK coins',st.coins);\`+fs.readFileSync('test3.js','utf8'));\"))"
node smoke3.js > /tmp/s.log 2>&1 || { tail -20 /tmp/s.log; exit 1; }
grep -q "t3 ok" /tmp/s.log && ! grep -q "Error" /tmp/s.log || { grep -B3 -A8 Error /tmp/s.log; exit 1; }
F="$(sed -n 's/^cat \(.*\) > index.html$/\1/p' build.sh) build.sh smoke.js loadtest.js banktest.js taskt.js test3.js chk.sh pub.sh"
cp $F ../timaz-town/src/; cp index.html ../timaz-town/
cd ../timaz-town && git add -A && git commit -qm "$1

Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_012GSSU4nFRWZCkxom4nyy66" && git push -q 2>&1; git log --oneline | head -1; git status -sb | head -1
