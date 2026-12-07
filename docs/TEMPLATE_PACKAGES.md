# Template packages for the Sketchfront Astro starter

The Astro starter owns content loading, routing, metadata, forms, and the default renderers. An optional
template package supplies layout components, contracts for those components, and a stylesheet. The
included Yoga Studio and Yoga Retreat designs both read the existing yoga snapshot. Sketchfront supplies color and font settings, light or dark mode, navigation, and business content.
Packages decide how to use those design inputs. They own the layout, backgrounds, decorative SVGs,
and motion. Keep decorative SVGs out of the accessibility tree and respect reduced motion.

| Selection | What the preview shows |
| --- | --- |
| `default` | Original Astro starter presentation |
| `./templates/yoga-studio` | Split hero with an arched photo, photo-led services, editorial Blog and Workshops, FAQ sidebar and entry layout |
| `./templates/yoga-retreat` | Full-width photo cover, a spacious service grid, centered page banners, and a row-based Blog and Workshops index |

## Preview the same content in two designs

In two shells at the root of the Astro starter, run these commands. A shell override affects only
that process. Use `SKETCHFRONT_SNAPSHOT` to preview a different website through the same command.

```sh
SKETCHFRONT_TEMPLATE=./templates/yoga-studio npm run dev -- --port 4324
SKETCHFRONT_TEMPLATE=./templates/yoga-retreat npm run dev -- --port 4325 --ignore-lock
```

Open [Yoga Studio](http://localhost:4324/) and [Yoga Retreat](http://localhost:4325/). Compare
`/blog/`, `/workshops/`, and `/faq/` as well as the homepage. For a production-shaped preview, build
with `SKETCHFRONT_TEMPLATE` set and use `npm run preview`. For side-by-side static builds, give
each build its own `--outDir` and pass the same directory to its preview command. Use
`--ignore-lock` on a second preview process.

## Gym & Fitness Studio templates

Use a gym snapshot to compare these packages. Both support full-width entry details, local palette
overrides, and the header appearance control. Training Floor uses a track-inspired hero, a class grid,
and schedule rows. Movement Lab uses an orbit illustration, alternating service rows, and a schedule grid.
Vivid uses a dark campaign hero with warm accents, original athlete artwork, and CMS highlights.

```sh
SKETCHFRONT_TEMPLATE=./templates/gym-training-floor npm run dev -- --port 4326
SKETCHFRONT_TEMPLATE=./templates/gym-movement-lab npm run dev -- --port 4327 --ignore-lock
SKETCHFRONT_TEMPLATE=./templates/gym-vivid npm run dev -- --port 4328 --ignore-lock
```

Compare `/`, `/classes/`, `/schedule/`, `/gallery/`, and an entry from each collection.
Use the package commands below to pack or copy either design by substituting its directory name.

## Keep a selection in your project

Add a `sketchfront.template.json` in the project root. Astro dev reloads the selection when the file changes. For static output,
build again or use the build watcher below.

```json
{
  "template": "./templates/yoga-studio"
}
```

Astro uses the starter components and styles in `src/` in any of these cases:

- `sketchfront.template.json` does not exist.
- The file exists and omits the `template` key, for example when it contains only `theme` overrides.
- The file sets `"template": "default"`.

Use a package name or path to select another design. The shell variable `SKETCHFRONT_TEMPLATE`
takes precedence over the file. Production resolves the selection during each build.

## Override the CMS palette locally

Add an optional `theme` object to the same selection file.

```json
{
  "template": "./templates/yoga-retreat",
  "theme": {
    "primary": "#315C4C",
    "secondary": "#C58B68",
    "baseBackground": "light"
  }
}
```

Set any of `primary`, `secondary`, `accent`, `neutralGray`, `success`, `warning`, or `error` with
a three- or six-digit hex color. Set `baseBackground` to `light` or `dark`. Each omitted value comes
from the CMS. The local overrides apply to whichever Astro template is selected, including the
starter default. Templates decide how to use the palette in their own backgrounds, text, and controls.
The config watcher reloads the dev preview, and the build watcher regenerates the static output.
The header appearance control lets a visitor use Light, Dark, or Site default. It remembers the
choice in the browser and leaves the configured palette in effect.

## Rebuild on changes

Run `npm run build:watch` to build immediately and rebuild when you edit the selection file, the
selected template package, or the starter's `src/` directory. Output goes to `dist/` unless you
pass a different directory with `npm run build:watch -- --outDir <directory>`. The watcher stays
running after a failed build so it can rebuild when you fix the input. Press Ctrl+C to stop.

## Install a versioned package

The bundled packages have separate source directories and independent npm versions. Package artifacts
can be shared as tarballs. From the starter root, pack a design and install it in the target Astro starter.
The second command assumes the tarball is in that starter's root.

```sh
npm pack ./templates/yoga-studio
npm install --save-exact ./sketchfront-astro-yoga-studio-1.2.1.tgz
```

Set `"template": "@sketchfront/astro-yoga-studio"` in the config. Commit the dependency, lockfile,
selection, and tarball if the project installs from a local file. A registry can also distribute the
same package by name and version once published. Use trusted template source because Astro runs
template code at build time. The package requires a Sketchfront Astro starter that supports template API 1.

## Copy template source into your project

Copy an installed package or a bundled design into a new directory within the project.

```sh
npm run template:copy -- ./templates/yoga-studio ./templates/my-yoga
```

Set `"template": "./templates/my-yoga"` and edit the copied `.astro` components, styles, or contracts.
The copy command refuses to overwrite an existing destination. Vendoring the source makes updates
to that copy your responsibility. To try the upstream package again, switch the selection back.

## Package interface

- In `package.json`, declare `sketchfront.framework` as `astro`, `sketchfront.templateApi` as `1`,
  and list the package source in `files`. The catalog metadata includes a business type and label.
- Export a default object from `template.ts` and include `styles.css`. Use the starter's `@/` aliases
  for its content helpers and shared components.
- For sections, use existing layout, variant, or type keys and provide matching section contracts.
  Selection still checks the layout before its variant and type. A starter project's exact
  `BY_LAYOUT` override takes precedence over the package, and its `BY_FAMILY` override does the same
  for collection entries. A missing package component falls back to the starter.
- Collection overrides declare their entry component and whether entries open on another page or inline.
  Banner, navigation, page, and entry overrides are optional. A page override must preserve the page's
  links, content order, and contract markers. Use the same snapshot paths and content fields as the base.
- Follow the [template guide](TEMPLATE_GUIDE.md). Build and run the route and content checks with each
  selection, including the default, using separate outputs when comparing results.


## Review a package before handing it off

Use the [complete business template review](TEMPLATE_GUIDE.md#11-designing-and-reviewing-a-complete-business-template).
Test default and package builds from the same snapshot, using separate outputs. Verify config changes on
the actual dev port and in the rebuilt static preview. Change a single palette value and verify that
the rest are inherited. Check the header appearance switcher, keyboard and mobile navigation, the
Services entry links, collection and category links, and full-width detail layouts. A spacing change
is site-wide when it modifies shared route styles. Audit every route at desktop and 360 px before
calling it done, and inspect section edges and the footer on representative routes.
