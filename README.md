# Portfolio website

The source of **[jeffg025.github.io](https://jeffg025.github.io/)**, my portfolio in English and Spanish: seven projects you can open and try, each with its problem, solution and result.

![I build software that shows where its answers come from](estatico/compartir-en.png)

## Decisions worth explaining

- **It never shows a dead link.** Before publishing, `pnpm enlaces` opens every demo, repository and case study. Whatever doesn't exist or is still empty is left out, and a site that is down for a moment keeps its last known state. It runs again every Monday.
- **Both languages give the same figures.** A test compares the numbers in the English and Spanish texts, so a result can't be updated in only one of them.
- **Exhibits instead of screenshots, where possible.** Vera's and FutBot's conversations, CryptoMind's bars and Hojaldre's circles are HTML and SVG drawn from recorded data: sharp, readable on a phone, and open to a screen reader. The real screenshots have their own crop for phones.
- **No framework.** Node runs the TypeScript directly and writes static HTML. Each page is about 12 KB compressed, plus one font file and images that load as you scroll. The only scripts are the theme button and the line that remembers your choice.

## Run it

You need Node 24.11 or later and pnpm.

```
pnpm install
pnpm dev
```

Open http://localhost:5240. It hides whatever isn't online yet; set the environment variable `ENLACES=todos` to see every link.

| Command | What it does |
| --- | --- |
| `pnpm test` | Checks the generated pages: anchors, files, image descriptions, languages, private data and weight |
| `pnpm enlaces` | Opens every link and saves which ones work |
| `pnpm build` | Writes the site to `dist/` |

## Change it

| What | Where |
| --- | --- |
| Texts | `contenido/en.ts` and `contenido/es.ts` |
| Projects, links and address | `contenido/proyectos.ts` |
| Recorded data in the exhibits | `contenido/datos.ts` |
| CV files, icons and images | `estatico/` |
| Photo | Save it as `estatico/foto.jpg` (square, about 400 px) and it appears above the title |

A push to `main` tests, builds and publishes the site with GitHub Actions.

**Stack:** TypeScript, Node and plain CSS. The code is written in Spanish. The typeface is [Schibsted Grotesk](https://github.com/schibsted/schibsted-grotesk), under the SIL Open Font License.
