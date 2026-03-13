import { configureStore } from '@reduxjs/toolkit';
import uiReducer from './slices/uiSlice';
import dataReducer from './slices/dataSlice';

const store = configureStore({
  reducer: {
    ui:   uiReducer,
    data: dataReducer,
  },
});

export default store;
