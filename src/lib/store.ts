import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { exampleApi } from '@/lib/services/api';
import counterReducer from './features/counterSlice';

const rootReducer = combineReducers({
  counter: counterReducer,
  [exampleApi.reducerPath]: exampleApi.reducer,
});

export type RootState = ReturnType<typeof rootReducer>;

// A factory, not a module-level store. On the server, a module is loaded once
// and shared by every request, so a single exported store would leak one
// visitor's state into another visitor's page. StoreProvider calls this once
// per request on the server and once per page load in the browser.
export const makeStore = (preloadedState?: Partial<RootState>) =>
  configureStore({
    reducer: rootReducer,
    preloadedState,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(exampleApi.middleware),
  });

export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore['dispatch'];
