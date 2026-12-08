# Local technology icons

The profile README and portfolio use checked-in SVG icons from [Devicon v2.17.0](https://github.com/devicons/devicon/tree/v2.17.0), commit `54cfe13ac10eaa1ef817a343ab0a9437eb3c2e08`. Assets live in `public/icons/`; the upstream [MIT license](../../public/icons/LICENSE) is included alongside them. Brand marks remain the property of their respective owners.

Use relative `public/icons/…` paths in the GitHub README and `/icons/…` paths in the website. Website technology icons accompany text labels and use empty alt text to avoid duplicate announcements. README icons have meaningful alt text for image failures and standalone links. Do not replace them with runtime requests to an icon generator.

`lib/toolbox.mjs` owns tool names and icon mappings. Update the README with `npm run profile:sync`; `npm run profile:check` verifies alignment. The full toolbox appears on About, while the homepage/illustration retain a nine-tool selection. Project media is separate from technology icons; see the [content authoring contract](../content/authoring.md).

Downloaded SVGs were checked for an SVG element, scripts, foreign objects, and external URL references before inclusion. REST APIs, Prettier, and FlutterFlow use text labels; no unrelated brand mark is substituted.
