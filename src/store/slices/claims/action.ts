import {createAsyncThunk} from '@reduxjs/toolkit';
import {
  getClaimsRequest,
  getCurrentClaim,
  postClaimRequest,
  updateClaim,
  updateClaimStatus,
} from 'apiServices/modules/claimsApi';

import {PostClaimsRequestModal} from './@types';

export const submitClaimRequest = createAsyncThunk(
  'claims/postClaimsRequest',
  async (
    args: {
      params: any;
      success: (res: any) => void;
      failure: (err: string) => void;
    },
    thunkAPI,
  ) => {
    try {
      const res = await postClaimRequest(args?.params);
      console.log('res', res);
      if (res?.data) {
        args?.success(res?.data);
        return thunkAPI.fulfillWithValue(res?.data);
      }
      throw new Error('Something went wrong');
    } catch (error: any) {
      args?.failure(error?.response?.data || error?.message);
      throw new Error(error?.response?.data || error?.message);
    }
  },
);

export const getClaimRequestAction = createAsyncThunk(
  'claims/getClaimRequestAction',
  async (args: any, thunkAPI) => {
    try {
      const res = await getClaimsRequest(args?.params);
      console.log('res', res.data.data);
      // thunkAPI.dispatch(setUser({ ...res?.user, isGuest: false }));
      if (res?.data?.data) {
        args?.success(res?.data?.data);
      }
      throw new Error('Something went wrong');
    } catch (error: any) {
      args?.failure(error?.response?.data || error?.message);
      throw new Error(error?.response?.data || error?.message);
    }
  },
);

export const getCurrentClaimAction = createAsyncThunk(
  'claims/getCurrentClaimAction',
  async (args: any, thunkAPI) => {
    try {
      const res = await getCurrentClaim(args?.params);
      console.log('res', res);
      if (res?.data) {
        args?.success(res?.data);
      }
      throw new Error('Something went wrong');
    } catch (error: any) {}
  },
);

export const updateClaimStatusAction = createAsyncThunk(
  'claims/updateClaimStatusAction',
  async (args: any, thunkAPI) => {
    try {
      const res = await updateClaimStatus(args?.params);
      console.log('res', res);
      if (res?.data) {
        args?.success(res?.data);
      }
      throw new Error('Something went wrong');
    } catch (error: any) {}
  },
);

export const updateClaimAction = createAsyncThunk(
  'claims/updateClaimAction',
  async (args: any, thunkAPI) => {
    try {
      const res = await updateClaim(args?.params);
      console.log('res', res);
      if (res?.data) {
        args?.success(res?.data);
      }
      throw new Error('Something went wrong');
    } catch (error: any) {}
  },
);
