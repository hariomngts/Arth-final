import {combineReducers} from '@reduxjs/toolkit';

import authReducer from './auth';
import NetworkReducer from './networkSlice';
import userReducer from './user';

const reducers = {
  authReducer,
  userReducer,
  NetworkReducer,
};

export const rootReducer = combineReducers<typeof reducers>(reducers);
