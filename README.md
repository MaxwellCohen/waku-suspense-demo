# Suspended memo reuse demo (Waku)

This app demonstrates [MaxwellCohen/react PR #33](https://github.com/MaxwellCohen/react/pull/33), "Save suspended state so useMemo promises and memos are reused on retry". It lets a component create a promise in `useMemo` and read it with `use`. The PR is built on Seb Markbåge's resumable renders draft. The change is behind the flag `enableSuspendedMemoReuse`, which is on in the experimental channel.

## The problem

This component never finishes loading in React today:

```js
const p = useMemo(() => fetchThing(id), [id]);
const data = use(p);
```

When a component suspends, React throws away the hooks of that render. Each retry runs `useMemo` again, creates a new promise, and suspends on it again. The request is remade forever.

## What the PR changes

When a component suspends, React saves its state, and the next attempt starts from it:

- `useMemo` and `useCallback` return the saved value when their deps are equal, so the retry reads the promise it already created.
- The React Compiler memo cache is kept the same way.
- On mount, `useId`, `useState`, `useReducer` and `useRef` carry over, so a setter made while loading still works after the component appears.
- Server rendering keeps the hooks of the component it retries, including `useState` state.

The guarantee: a reused value only appears where its own deps match. A retry never shows a value it would not have computed itself.

## Read the examples

The app has 18 examples, a "Without the PR" page, a Results page (measurements with and without the PR) and a Limitations page. Each example has two columns, each with a **fetch calls** counter:

- The left column simulates stock React. It makes a new request on every retry, so its count climbs until you press Stop or it reaches 1000 calls.
- The right column runs the real PR build.

On the right, look for one request per id: each component that suspends fetches once, and never again on a retry. The example pages call out the cases that differ:

- Example 9 (hydration) makes one request on the server and one in the browser. The browser cannot reuse the server's promise. This is one of two remaining limitations (see the Limitations page).
- Example 13 (`setState` during render) makes two requests for each new id, because the memo deps change between the two render passes.
- In `pnpm dev`, client counts for `useMemo` examples read 2. See [Run](#run).

The examples cover mount, update, Transitions, `useId`, `useState` and `useCallback`, React Compiler, sibling lists, server rendering with hydration, hidden `<Activity>`, an `<Activity>` inside a hidden one, a keyed item that moves, an urgent update during a Transition, `setState` during render, chained requests, an id read from an experimental store with `use(store)`, client `cache()` dedupe, and a type-ahead search that cancels the request in flight.

## Run

Needs Node 22+ and pnpm.

```sh
pnpm install
pnpm dev                 # http://localhost:3000
pnpm build && pnpm start # production build
```

In `pnpm dev` the client counters read 2 instead of 1 for `useMemo` examples (the server count stays 1). Waku turns on StrictMode, and StrictMode calls `useMemo` functions twice in development. Use `pnpm build && pnpm start` for exact counts. The compiler example reads 1 either way.

## Notes

- `react`, `react-dom`, `react-server-dom-webpack` and `scheduler` are vendored tarballs in `vendor/react-fea0e27/`, built locally from commit `fea0e27` of the PR with the same command as the PR's preview workflow (`yarn build react/,react-dom/,scheduler/,react-server-dom-webpack/ --type=NODE,ESM_PROD -r=experimental`, then `npm pack` on each package in `build/oss-experimental`). They are referenced as `file:` paths in the `package.json` dependencies and `pnpm.overrides`. No `pkg.pr.new` build exists for this commit. Waku's peer ranges (`~19.3.1`) do not match, so pnpm prints peer warnings. Ignore them.
- The examples are server-rendered (Waku SSR) and then hydrated. Each counter shows two numbers: `client` (calls in the browser) and `server` (calls made while server-rendering; the production build does this at build time, and the server count is written into the HTML). The PR makes the server fetch once. The browser makes one request of its own (see example 9). The module-level counters exist separately on the server and the client.
- The simulated stock sides render in the browser only (`ClientOnly` in `src/lib/Harness.tsx`); on the server they would loop up to the 1000-call limit.
- React Compiler runs only on `src/examples/compiled/` (see `waku.config.ts`).
- Fetch counters are updated through the DOM, not React state. A React update per fetch would re-render the root while a component is suspended and change what the demo measures.
- The "Stock React (simulated)" side cannot run stock React. It makes a new request on every render, which is what stock React ends up doing. After 1000 calls per id, or when you press Stop, `fetchThing` returns one already-rejected promise (a `LoopLimitError`), and an error boundary shows a red box. It must be the same promise object every time: a fresh rejected promise would suspend once more on each retry. Run again resets the counters and remounts the boundary. React logs the caught error to the console. Vite's and Waku's dev overlay does not appear for it (checked in Chromium).

## Compare with stock React

Replace the PR builds with a stock experimental build. The PR is built on Seb Markbåge's resumable renders draft, merged with the in-progress experimental store (`unstable_createStore`, read with `use(store)` and changed with `store.set(value)`). Neither is in stock experimental yet, so example 16 does not run there. The draft on its own loops on these examples the same way stock React does (see the Results page):

```sh
pnpm remove react react-dom react-server-dom-webpack
# edit package.json: delete the "pnpm.overrides" block, then
pnpm add react@experimental react-dom@experimental react-server-dom-webpack@experimental
pnpm dev
```

Now the right column behaves like the left one: the counters climb and nothing renders until you press Stop. With stock React the examples never settle on their own. Restore the PR builds with `git checkout package.json pnpm-lock.yaml && pnpm install`.

## Deploy to Vercel

`vercel deploy` works with the default build command (`waku build`). Waku picks its Vercel adapter when the `VERCEL` environment variable is set and writes `.vercel/output`. Checked locally with `VERCEL=1 pnpm build`; not deployed.
