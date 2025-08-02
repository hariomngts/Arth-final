import {createAsyncThunk} from '@reduxjs/toolkit';
import {formDataPostAPI} from 'apiServices/apiServices';
import {
  checkUserNameAPi,
  loginApi,
  registerUserApi,
  setFCMToken,
  uploadMedia,
} from 'apiServices/modules/authApi';
import {showErrorToast} from 'components/Toast';

import {getUserAction} from '../user/action';
import type {
  CheckUserNameDataType,
  LoginDatatype,
  RegisterUserDataType,
} from './@types';

export const LOGIN_ACTION_TYPE = 'auth/login';
export const REGISTER_USER_ACTION_TYPE = 'auth/registerUser';

const loginAction = createAsyncThunk(
  LOGIN_ACTION_TYPE,
  async (
    args: {
      params: LoginDatatype;
      success: (res: any) => void;
      failure: (err: string) => void;
    },
    thunkAPI,
  ) => {
    try {
      const res = await loginApi(args?.params);
      console.log('res', res);
      // thunkAPI.dispatch(setUser({ ...res?.user, isGuest: false }));
      if (res?.data) {
        args?.success(res?.data?.data);
        console.log('es?.data', res?.data);

        return thunkAPI.fulfillWithValue(res?.data?.data?.accessToken);
      }
      throw new Error('Something went wrong');
    } catch (error: any) {
      args?.failure(error?.response?.data || error?.message);
      thunkAPI.rejectWithValue(error?.response?.data || error?.message);
      throw new Error(error?.response?.data || error?.message);
    }
  },
);
const registerUserAction = createAsyncThunk(
  REGISTER_USER_ACTION_TYPE,
  async (
    args: {
      params: RegisterUserDataType;
      success: () => void;
      failure: (err: string) => void;
    },
    thunkAPI,
  ) => {
    try {
      console.log("Hariom Chouhan");
      
      const res = await registerUserApi(args?.params);
      console.log('res', res);
      // thunkAPI.dispatch(setUser({ ...res?.user, isGuest: false }));
      if (res?.data) {
        args?.success();
        console.log('es?.data', res?.data);

        return thunkAPI.fulfillWithValue(res?.data?.data?.accessToken);
      }
      throw new Error('Something went wrong');
    } catch (error: any) {
      args?.failure(error?.response?.data || error?.message);
      thunkAPI.rejectWithValue(error?.response?.data || error?.message);
      throw new Error(error?.response?.data || error?.message);
    }
  },
);
const checkUserNameAction = createAsyncThunk(
  'auth/checkUserName',
  async (
    args: {
      params: CheckUserNameDataType;
      success: (res: any) => void;
      failure: (err: string) => void;
    },
    thunkAPI,
  ) => {
    try {
      const res = await checkUserNameAPi(args?.params);
      console.log('res', res);
      if (res?.data) {
        args?.success(res);
        console.log('res?.data', res?.data);
      } else {
        throw new Error('Something went wrong');
      }
    } catch (error: any) {
      args?.failure(error?.response?.data || error?.message);
      thunkAPI.rejectWithValue(error?.response?.data || error?.message);
      throw new Error(error?.response?.data || error?.message);
    }
  },
);

const setFCMTokenAction = createAsyncThunk(
  'auth/setFCMTokenAction',
  async (
    args: {
      params: any;
      success: (res: any) => void;
      failure: (err: string) => void;
    },
    thunkAPI,
  ) => {
    try {
      const res = await setFCMToken(args?.params);
      console.log('res', res);
      if (res?.data) {
        args?.success(res);
        console.log('res?.data', res?.data);
      } else {
        throw new Error('Something went wrong');
      }
    } catch (error: any) {
      args?.failure(error?.response?.data || error?.message);
      thunkAPI.rejectWithValue(error?.response?.data || error?.message);
      throw new Error(error?.response?.data || error?.message);
    }
  },
);
const uploadMediaAction = createAsyncThunk(
  'auth/uploadMediaAction',
  async (
    args: {
      params: any;
      success: (res: any) => void;
      failure: (err: string) => void;
    },
    thunkAPI,
  ) => {
    try {
      const res = await uploadMedia(args?.params);
      console.log('res====>', res);
      if (res?.data) {
        args?.success(res);
        thunkAPI.fulfillWithValue(res);
      } else {
        showErrorToast({label: 'Error', description: 'Something went wrong'});
      }
    } catch (error: any) {
      console.log('error===>', error);
      showErrorToast({
        label: 'Error',
        description: error?.response?.data || error?.message,
      });
      throw new Error(error?.response?.data || error?.message);
    }
  },
);

export {
  loginAction,
  registerUserAction,
  checkUserNameAction,
  setFCMTokenAction,
  uploadMediaAction,
};
