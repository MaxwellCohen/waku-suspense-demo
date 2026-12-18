// Types for the experimental store API in the PR build (not in @types/react yet).
import 'react';

declare module 'react' {
  interface ReactStore<T> {
    set(value: T): void;
  }
  function unstable_createStore<T>(initialValue: T): ReactStore<T>;
  function use<T>(store: ReactStore<T>): T;
}
