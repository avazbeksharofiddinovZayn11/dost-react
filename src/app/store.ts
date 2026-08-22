import { configureStore, ThunkAction, Action } from '@reduxjs/toolkit';
type CounterState = { value: number };

const counterReducer = (
  state: CounterState = { value: 0 },
  action: Action & { payload?: number },
): CounterState => {
  switch (action.type) {
    case 'counter/increment':
      return { value: state.value + 1 };
    case 'counter/decrement':
      return { value: state.value - 1 };
    case 'counter/incrementByAmount':
      return { value: state.value + (action.payload ?? 0) };
    default:
      return state;
  }
};

export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;
