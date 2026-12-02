export const examples = [
  { slug: 'basic', title: '1. Basic', blurb: 'useMemo + use on mount, inside Suspense.' },
  { slug: 'parent-child', title: '2. Parent creates, child reads', blurb: 'The promise is made one level above the component that suspends.' },
  { slug: 'transition', title: '3. Transition', blurb: 'Change the id in startTransition: no new fallback, old content stays.' },
  { slug: 'update-fallback', title: '4. Update into a fallback', blurb: 'Change the id without a transition: fallback shows, one fetch per id.' },
  { slug: 'use-id', title: '5. useId', blurb: 'The id is the same in the suspended attempt and after commit.' },
  { slug: 'state-callback', title: '6. useState + useCallback', blurb: 'A setter made in the suspended attempt still works after commit.' },
  { slug: 'compiler', title: '7. React Compiler', blurb: 'No useMemo. The compiler memoizes the fetch call.' },
  { slug: 'siblings', title: '8. Sibling list', blurb: 'Five items, each fetching, each with its own boundary.' },
  { slug: 'hydration', title: '9. Hydration', blurb: 'Server-rendered, then hydrated. The server fetches once; one client request remains.' },
  { slug: 'hidden-activity', title: '10. Hidden Activity', blurb: 'A hidden Activity with no Suspense inside fetches once and reuses it on Show.' },
  { slug: 'keyed-move', title: '11. Keyed item that moves', blurb: 'An item moves to another index while it loads: still one request.' },
] as const;
