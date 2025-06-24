import {ActionReducerMapBuilder, PayloadAction} from '@reduxjs/toolkit';

import {AuthState} from './@types';
import {loginAction, registerUserAction} from './action';

export const authExtraReducers = (
  builder: ActionReducerMapBuilder<AuthState>,
) => {
  builder.addCase(loginAction.pending, (state, action) => {});
  builder.addCase(loginAction.fulfilled, (state, action) => {
    console.log('state, action', state, action);
    state.token = action.payload;
  });
  builder.addCase(loginAction.rejected, (state, action) => {
    state.token = '';
  });
  builder.addCase(registerUserAction.pending, (state, action) => {});
  builder.addCase(registerUserAction.fulfilled, (state, action) => {
    console.log('state, action', state, action);
    state.token = action.payload;
  });
  builder.addCase(registerUserAction.rejected, (state, action) => {
    state.token = '';
  });
};
