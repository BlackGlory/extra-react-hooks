# extra-react-hooks
## Install
```sh
npm install --save extra-react-hooks
# or
yarn add extra-react-hooks
```

## API
```ts
interface IOptionState {
  selected: boolean
}
```

### useToggle
```ts
function useToggle(initialState: boolean = false): [on: boolean, toggle: () => void]
```

### useSingleSelection
```ts
function useSingleSelection<T>(
  options: NonEmptyArray<T>
, defaultSelectedIndex: number
): {
  selectedIndex: number
  optionStates: IOptionState[]
  select: (index: number) => void
}
```

### useMultipleSelection
```ts
function useMultipleSelection<T>(
  options: NonEmptyArray<T>
, defaultSelectedIndexes: number[] = []
): {
  selectedIndexes: number[]
  optionStates: IOptionState[]
  toggle: (index: number) => void
  select: (index: number) => void
  unselect: (index: number) => void
}
```

### useMount
```ts
function useMount(effect: EffectCallback): void
```

### useMountAsync
```ts
function useMountAsync(effect: (signal: AbortSignal) => PromiseLike<void>): void
```

### useUnmount
```ts
function useUnmount(effect: () => void): void 
```

### useEffectAsync
```ts
function useEffectAsync(
  effect: (signal: AbortSignal) => PromiseLike<void>
, deps?: React.DependencyList
): void
```

### useAbortableCallback
```ts
function useAbortableCallback<Args extends unknown[], Result>(
  callback: (...args: [...args: Args, signal: AbortSignal]) => PromiseLike<Result>
, deps?: React.DependencyList
): (...args: [...args: Args, signal: AbortSignal | Falsy]) => Promise<Result>
```

### useUpdateEffect
```ts
function useUpdateEffect(
  effect: EffectCallback
, deps?: React.DependencyList
): void
```

### useUpdateLayoutEffect
```ts
function useUpdateLayoutEffect(
  effect: EffectCallback
, deps?: React.DependencyList
): void
```

### useStateCycle
```ts
function useStateCycle<T>(
  orderedStates: NonEmptyArray<T>
, initialStateIndex: number = 0
): [state: T, next: () => void]
```

### useIsMounted
```ts
function useIsMounted(): () => boolean
```

### useIsFirstRender
```ts
function useIsFirstRender(): () => boolean
```

### useIncrement
```ts
function useIncrement(
  initialValue: number
): [value: number, increment: (step?: number) => void, reset: () => void]
```

### useResizeObserver
```ts
function useResizeObserver(
  callback: ResizeObserverCallback
, refs: Array<RefObject<HTMLElement | null | undefined>>
, deps?: React.DependencyList
): void
```

### useIntersectionObserver
```ts
function useIntersectionObserver(
  callback: IntersectionObserverCallback
, options: IntersectionObserverInit | undefined
, refs: Array<RefObject<HTMLElement | null | undefined>>
, deps?: React.DependencyList
): void
function useIntersectionObserver(
  callback: IntersectionObserverCallback
, refs: Array<RefObject<HTMLElement | null | undefined>>
, deps?: React.DependencyList
): void
```

### useStep
```ts
function useStep<T>(
  steps: NonEmptyArray<T>
, initialStepIndex: number = 0
): [currentStep: T, next: () => void, previous: () => void]
```

### useForceUpdate
```ts
function useForceUpdate(): () => void
```

### useFiniteStateMachine
```ts
function useFiniteStateMachine<
  State extends string | number | symbol
, Event extends string | number | symbol
>(
  schema: IFiniteStateMachineSchema<State, Event>
, initialState: State
): ObservableFiniteStateMachine<State, Event>
```

The `ObservableFiniteStateMachine` comes from [extra-fsm].

[extra-fsm]: https://www.npmjs.com/package/extra-fsm

### useRenderCounter
```ts
function useRenderCounter(): number
```

### useIIFE
```ts
function useIIFE(
  iife: (() => () => void)
      | (() => void)
, deps?: React.DependencyList
): void
```

[If you don't need an effect], then you probably need an IIFE.

[If you don't need an effect]: https://react.dev/learn/you-might-not-need-an-effect

### useIIFEAsync
```ts
function useIIFEAsync(
  iife: (signal: AbortSignal) => PromiseLike<void>
, deps?: React.DependencyList
): void
```

### useMemoWithCleanup
```ts
function useMemoWithCleanup<T>(
  factory: () => T
, cleanup: (value: T) => void
, deps?: React.DependencyList
): T
```

### useGetSet
```ts
function useGetSet<T>(
  initialValue: T
): [get: () => T, set: (value: T) => void]
```

### useIsomorphicLayoutEffect
```ts
function useIsomorphicLayoutEffect(
  effect: EffectCallback
, deps?: React.DependencyList
): void
```

### useDebounce
```ts
function useDebounce<Args extends unknown[]>(
  fn: (...args: Args) => void
, timeout: number
, deps?: React.DependencyList
): (...args: Args) => void
```

### useNumberInput
```ts
function useNumberInput(params: {
  value: number
  lazy?: boolean

  onChange(value: number, isEnd: boolean): void
}): {
  getInputProps(): Required<Pick<
    React.ComponentPropsWithoutRef<'input'>
  , 'type'
  | 'step'
  | 'value'
  | 'onChange'
  | 'onBlur'
  >>
}
```

### useMediaQuery
```ts
function useMediaQuery(query: string): boolean
```

### useDerivedState
```ts
function useDerivedState<T>(value: T): [
  derivedState: T
, setDerivedState: (newDerivedState: T) => void
]
```

### usePromise
```ts
function usePromise<T>(promise: PromiseLike<T>): T | undefined
```

Similar to `use(promise)`,
but it also works in environments without `<Suspense>` or server components.
Errors thrown can be caught by error boundaries.

### Strict Context
```ts
type StrictContext<T> = Context<T | typeof dummy>

function createStrictContext<T>(): StrictContext<T>
function useStrictContext<T>(context: StrictContext<T>): T
```
