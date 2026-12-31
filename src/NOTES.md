# Source of the game (index.html is built from these)
- Build: `sh build.sh` inside this folder, then copy index.html to the repo root.
- Publish every finished change at once: build, run `node smoke.js`, commit, push. The server reads index.html from the repo root.
- Never push half-written code: a broken index.html breaks the live game.
