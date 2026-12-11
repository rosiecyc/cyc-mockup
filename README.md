# CYC Member Hub: prototype

Live preview (GitHub Pages): the `index.html` at the root of this repo is the built, self-contained prototype.

Everything in the prototype is sample or placeholder content and nothing is sent or stored on a server.

- `index.html`: the built page that GitHub Pages serves. Replace it after rebuilding.
- `source/`: the editable project (React + Tailwind + Vite). Content lives in `source/src/data.js`. See `source/IMPLEMENTATION_NOTES.md`.

To rebuild:

```bash
cd source
npm install
npm run build        # writes source/dist/index.html
cp dist/index.html ../index.html
```
