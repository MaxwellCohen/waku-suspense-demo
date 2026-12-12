// Types for the experimental store API in the PR build (not in @types/react yet).
import 'react';

declare module 'react' {
  interface ReactStore<T, A = T> {
    update(action: A): void;
  }
  function unstable_createStore<T>(initialValue: T): ReactStore<T>;
  function unstable_createStore<T, A>(initialValue: T, reducer: (value: T, action: A) => T): ReactStore<T, A>;
  function use<T>(store: ReactStore<T, any>): T;
}
