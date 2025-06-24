import {PayloadAction, createSlice} from '@reduxjs/toolkit';

import type {AuthState, TokenType} from './@types';
import {authExtraReducers} from './extraReducers';

const initialState = {
  token: '',
  fcmToken: '',
  errorStatus: 200,
  showFullLoader: false,
  isFirstInstall: true,
  showTutorial: true,
  isSocialLogin: false,
  isAppleLogin: false,
  showFilterCoach: true,
  showSortCoach: true,
  showFilterButtonCoach: true,
  profilePopUpMessage: '',
} as AuthState;

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setShowFullLoader: (
      state,
      action: PayloadAction<{showFullLoader: boolean}>,
    ) => {
      return {...state, ...action.payload};
    },
    resetToken: state => {
      state.token = '';
    },
    setTokens: (state, action: PayloadAction<string>) => {
      state.token = action.payload;
    },
    setFCMTokenToStore: (state, action: PayloadAction<string>) => {
      state.fcmToken = action.payload;
    },
    setAuthState: (state, action) => {
      return {...state, ...action?.payload};
    },
    logoutUser: () => {
      return {...initialState};
    },
  },
  extraReducers: authExtraReducers,
});

// Action creators are generated for each case reducer function
export const {
  setTokens,
  logoutUser,
  resetToken,
  setAuthState,
  setShowFullLoader,
  setFCMTokenToStore,
} = authSlice.actions;
const authReducer = authSlice.reducer;

export default authReducer;
