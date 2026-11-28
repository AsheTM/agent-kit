---
name: verify-app
description: Check a built npm package in a real consumer app of the framework it targets (Angular, React, Next.js, Vue, Nuxt, Svelte, Solid, NestJS, Express, or plain Node in TypeScript or JavaScript), from the packed dist or from npm. Use before a release, after publishing a beta, or when the user asks to test the package in an app.
---

# Verify a package in a real app

Unit tests of the library miss problems an application sees (for example, a signal started before the wallet connects, a broken `exports` map, or a server render that throws).

1. **Target.** Follow the `setup` skill. Its framework decides the app:
   - Angular: `npx @angular/cli@<peer major> new verify-vNN --ssr --zoneless --defaults`
   - React: `npm create vite@latest verify-vNN -- --template react-ts`
   - Next.js (React with server components or SSR): `npx create-next-app@<peer major> verify-vNN --ts --app --use-npm --yes`
   - Vue: `npm create vite@latest verify-vNN -- --template vue-ts`
   - Nuxt (Vue with SSR): `npx nuxi@latest init verify-vNN`
   - Svelte: `npx sv create verify-vNN --template minimal --types ts --no-add-ons` (SvelteKit, with SSR)
   - Solid: `npm create vite@latest verify-vNN -- --template solid-ts`
   - NestJS: `npx @nestjs/cli@<peer major> new verify-vNN --package-manager npm --skip-git`
   - Express: `npm init -y`, `npm install express`, one server file with a route per feature
   - Node, TypeScript only: `npm init -y`, `npm install -D typescript @types/node`, a `tsconfig.json` with the `module` / `moduleResolution` the package targets (`nodenext`, or `bundler`)
   - Node, JavaScript only: `npm init -y`, no TypeScript, one `.mjs` (`import`) and one `.cjs` (`require`) entry if the package exports both

   Use the framework major the package supports. Reuse a test app in the scratchpad if one fits.

   **Matrix.** When the package claims to support more than one setup, verify each one that could break differently, with one app per combination:
   - module format: ESM (`import`) and CommonJS (`require`) when `exports` has both `import` and `require`
   - runtime: plain Node.js and Node.js + TypeScript
   - versions: the lowest and highest supported majors of the framework (`peerDependencies` range), of Node.js (`engines.node`, with `npx -p node@<major> node ...`) and of TypeScript (`npm install -D typescript@<major>`)
   - TypeScript settings: `moduleResolution` `nodenext` and `bundler`, when the package ships types

   Skip a combination when nothing in the package depends on it, and say so in the report. Set `npm_config_registry=https://registry.npmjs.org/` if the user's npm config points elsewhere.
2. **Package.**
   - before release: build, then `npm pack --pack-destination <scratchpad>` from `<dir>` (the `setup` skill), and `npm install ../<tgz>`
   - after publishing: `npm install <package>@next` (beta) or `@latest`
   - install the optional peers the feature needs (for example `@ngrx/signals`)
3. **Usage.** One page, route or script per feature, using only the public API as a user would. Check that imports resolve with the app's own bundler and TypeScript settings, and that types show no errors.
4. **Build.** Run the app's production build (TypeScript only: `npx tsc --noEmit`; JavaScript only: `node` each entry). If the app renders on the server (Angular SSR, Next.js, Nuxt, SvelteKit), the build must prerender or render without throwing, with default values when browser-only things (window, wallet) are missing. Check the values in the generated HTML. For a server (NestJS, Express), start it, `curl -f` each route, then stop it.
5. **Tests.** One spec covering the real flow of the feature, with the package's testing helpers if it has any (for example `provideEtherTesting()` for ng-ether: connect, values after connecting, network switch, a transaction until `confirmed`, a rejected connection). Run it with the app's test runner, once, without watch mode.
6. **Report** what passed and what failed, per combination of the matrix. A failure is a bug for the `fix` skill: do not change the library from here.
