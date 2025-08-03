import {createAsyncThunk} from '@reduxjs/toolkit';
import {getMedia, loginApi} from 'apiServices/modules/authApi';
import {
  addExtraCharges,
  addResumeDetails,
  cancelPlan,
  createOrder,
  deleteCategory,
  deleteProject,
  deleteQualification,
  deleteSkill,
  getAllUserPlans,
  getExtraCharges,
  getInvoiceStatusDetail,
  getSpecificSubscription,
  getSubscribedPlans,
  getUserApi,
  getUserNotificaions,
  getUserResume,
  paymentHistory,
  setUserBasicDetailApi,
  updatePassword,
  updatePaymentStatus,
  updatePolicyForm,
  updateUserData,
  updateUserResume,
} from 'apiServices/modules/userApi';
import {showErrorToast} from 'components/Toast';

import {SetUserBasicDetailType, UpdatePolicyFormActionType} from './@types';

const GET_USER_ACTION_TYPE = 'user/getUser';
interface ParamsType {
  userId: string | undefined;
}
interface updateUserType {
  email: string | undefined;
  gender?: string;
  name?: string;
  dob?: string;
  bio?: string;
  githubUrl?: string;
}

const getUserAction = createAsyncThunk(
  GET_USER_ACTION_TYPE,
  async (
    args: {
      params: ParamsType;
      success: (res: any) => void;
      failure: (err: string) => void;
    },
    thunkAPI,
  ) => {
    console.log('args', args);
    try {
      const res = await getUserApi(args?.params);
      console.log('res get user details', res.data.data);
      // thunkAPI.dispatch(setUser({ ...res?.user, isGuest: false }));
      if (res?.data) {
        args?.success(res?.data?.data);
        return thunkAPI.fulfillWithValue({
          user: res?.data?.data,
        });
      }
      throw new Error('Something went wrong');
    } catch (error: any) {
      args?.failure(error);
      thunkAPI.rejectWithValue(error?.message);
      throw new Error(error?.message);
    }
  },
);
const updateUserDataAction = createAsyncThunk(
  'user/updateUser',
  async (
    args: {
      params: updateUserType;
      success: (res: any) => void;
      failure: (err: string) => void;
    },
    thunkAPI,
  ) => {
    console.log('args', args);
    try {
      const res = await updateUserData(args?.params);
      console.log('res', res);
      // thunkAPI.dispatch(setUser({ ...res?.user, isGuest: false }));
      if (res?.data) {
        args?.success(res?.data);
        return thunkAPI.fulfillWithValue({
          user: res?.data,
        });
      }
      throw new Error('Something went wrong');
    } catch (error: any) {
      args?.failure(error);
      thunkAPI.rejectWithValue(error?.message);
      throw new Error(error?.message);
    }
  },
);
const setUserBasicDetailAction = createAsyncThunk(
  'user/setUserBasicDetail',
  async (
    args: {
      params: SetUserBasicDetailType;
      success: (res: any) => void;
      failure: (err: string) => void;
    },
    thunkAPI,
  ) => {
    console.log('args', args);
    try {
      const res = await setUserBasicDetailApi(args?.params);
      console.log('res', res);
      // thunkAPI.dispatch(setUser({ ...res?.user, isGuest: false }));
      if (res?.data) {
        args?.success(res?.data);
        return;
      }
      showErrorToast({label: 'Error', description: 'Something went wrong'});
      throw new Error('Something went wrong');
    } catch (error: any) {
      showErrorToast({
        label: 'Error',
        description: error?.response?.data || error?.message,
      });
      throw new Error(error?.message);
    }
  },
);
const updatePolicyFormAction = createAsyncThunk(
  'user/updatePolicyFormAction',
  async (
    args: {
      params: Object;
      success: (res: any) => void;
      failure: (err: string) => void;
    },
    thunkAPI,
  ) => {
    console.log('args', args);
    try {
      const res = await updatePolicyForm(args?.params);
      console.log('res', res);
      // thunkAPI.dispatch(setUser({ ...res?.user, isGuest: false }));
      if (res?.data) {
        args?.success(res?.data);
        return;
      }
      throw new Error('Something went wrong');
    } catch (error: any) {
      throw new Error(error?.message);
    }
  },
);

const addResumeDetailsAction = createAsyncThunk(
  'user/addResumeDetailsAction',
  async (
    args: {
      params: Object;
      success: (res: any) => void;
      failure: (err: string) => void;
    },
    thunkAPI,
  ) => {
    console.log('args', args);
    try {
      const res = await addResumeDetails(args?.params);
      console.log('res', res);
      // thunkAPI.dispatch(setUser({ ...res?.user, isGuest: false }));
      if (res?.data) {
        args?.success(res?.data);
        return;
      }
      throw new Error('Something went wrong');
    } catch (error: any) {
      throw new Error(error?.message);
    }
  },
);

const getUserResumeAction = createAsyncThunk(
  'user/getUserResumeAction',
  async (
    args: {
      params: Object;
      success: (res: any) => void;
      failure: (err: string) => void;
    },
    thunkAPI,
  ) => {
    console.log('args', args);
    try {
      const res = await getUserResume(args?.params);
      console.log('res', res);
      // thunkAPI.dispatch(setUser({ ...res?.user, isGuest: false }));
      if (res?.data) {
        args?.success(res?.data?.data);
        return thunkAPI.fulfillWithValue(res?.data?.data);
      }
      throw new Error('Something went wrong');
    } catch (error: any) {
      throw new Error(error?.message);
    }
  },
);

const updateResumeDetailsAction = createAsyncThunk(
  'user/updateResumeDetailsAction',
  async (
    args: {
      params: Object;
      success: (res: any) => void;
      failure: (err: string) => void;
    },
    thunkAPI,
  ) => {
    console.log('args', args);
    try {
      const res = await updateUserResume(args?.params);
      console.log('res', res);
      // thunkAPI.dispatch(setUser({ ...res?.user, isGuest: false }));
      if (res?.data) {
        args?.success(res?.data);
        return;
      }
      throw new Error('Something went wrong');
    } catch (error: any) {
      throw new Error(error?.message);
    }
  },
);
const getUserNotificaionsAction = createAsyncThunk(
  'user/getUserNotificaionsAction',
  async (
    args: {
      params: Object;
      success: (res: any) => void;
      failure: (err: string) => void;
    },
    thunkAPI,
  ) => {
    console.log('args', args);
    try {
      const res = await getUserNotificaions(args?.params);
      console.log('res', res);
      // thunkAPI.dispatch(setUser({ ...res?.user, isGuest: false }));
      if (res?.data) {
        args?.success(res?.data.data);
        return thunkAPI.fulfillWithValue(res?.data.data);
      }
      throw new Error('Something went wrong');
    } catch (error: any) {
      throw new Error(error?.message);
    }
  },
);

const getAllUserPlansAction = createAsyncThunk(
  'user/getAllUserPlansAction',
  async (
    args: {
      params: {
        userId: string | undefined;
      };
    },
    thunkAPI,
  ) => {
    console.log('args hey man', args);
    try {
      const res = await getAllUserPlans(args?.params);
      console.log('res Hariom', res?.data?.data);
      
      // thunkAPI.dispatch(setUser({ ...res?.user, isGuest: false }));
      if (res?.data) {
        return thunkAPI.fulfillWithValue(res?.data?.data?.planInformations);
      }
      throw new Error('Something went wrong');
    } catch (error: any) {
      throw new Error(error?.message);
    }
  },
);

const getSubscriptionPlansAction = createAsyncThunk(
  'user/getSubscriptionAction',
  async (
    args: {
      params: {
        userId: string | undefined;
      };
    },
    thunkAPI,
  ) => {
    console.log('args', args);
    try {
      const res = await getSubscribedPlans(args?.params);
      console.log('res', res);
      // thunkAPI.dispatch(setUser({ ...res?.user, isGuest: false }));
      if (res?.data) {
        return thunkAPI.fulfillWithValue(res?.data);
      }
      throw new Error('Something went wrong');
    } catch (error: any) {
      throw new Error(error?.message);
    }
  },
);

const createOrderAction = createAsyncThunk(
  'user/createOrderAction',
  async (
    args: {
      params: {
        user: {userId: string | undefined};
        amount: string;
        period: string;
        totalCount: string;
      };
    },
    thunkAPI,
  ) => {
    console.log('args', args);
    try {
      const res = await createOrder(args?.params);
      console.log('res', res);
      if (res?.data) {
        return thunkAPI.fulfillWithValue(res?.data);
      }
      throw new Error('Something went wrong');
    } catch (error: any) {
      throw new Error(error?.message);
    }
  },
);

const updatePaymentStatusAction = createAsyncThunk(
  'user/updatePaymentStatusAction',
  async (
    args: {
      params: {
        user: {userId: string | undefined};
        subscriptionId: string | undefined;
        customerName: string | undefined;
        planName: string;
        fullClaimAmount: string;
      };
    },
    thunkAPI,
  ) => {
    console.log('args', args);
    try {
      const res = await updatePaymentStatus(args?.params);
      console.log('res', res);
      if (res?.data) {
        return thunkAPI.fulfillWithValue(res?.data);
      }
      throw new Error('Something went wrong');
    } catch (error: any) {
      throw new Error(error?.message);
    }
  },
);

const getSpecificSubscriptionAction = createAsyncThunk(
  'user/getSpecificSubscriptionAction',
  async (
    args: {
      // user: {userId: string | undefined};
      subscriptionTableId: string | undefined;
    },
    thunkAPI,
  ) => {
    console.log('args', args);
    try {
      const res = await getSpecificSubscription(args);
      console.log('res', res);
      if (res?.data) {
        return thunkAPI.fulfillWithValue(res?.data);
      }
      throw new Error('Something went wrong');
    } catch (error: any) {
      throw new Error(error?.message);
    }
  },
);

const getInvoiceStatusDetailAction = createAsyncThunk(
  'user/getInvoiceStatusDetailAction',
  async (
    args: {
      status: string | undefined;
      subscriptionTableId: string | undefined;
    },
    thunkAPI,
  ) => {
    console.log('args', args);
    try {
      const res = await getInvoiceStatusDetail(args);
      console.log('res', res);
      if (res?.data) {
        return thunkAPI.fulfillWithValue(res?.data);
      }
      throw new Error('Something went wrong');
    } catch (error: any) {
      throw new Error(error?.message);
    }
  },
);

const getExtraChargesAction = createAsyncThunk(
  'user/getExtraChargesAction',
  async (args: {}, thunkAPI) => {
    console.log('args', args);
    try {
      const res = await getExtraCharges(args);
      console.log('res', res);
      if (res?.data) {
        return thunkAPI.fulfillWithValue(res?.data);
      }
      throw new Error('Something went wrong');
    } catch (error: any) {
      throw new Error(error?.message);
    }
  },
);

const getPaymentHistoryAction = createAsyncThunk(
  'user/getPaymentHistoryAction',
  async (
    args: {
      userId: string | undefined;
      page: string | undefined;
      limit: string | undefined;
    },
    thunkAPI,
  ) => {
    console.log('args', args);
    try {
      const res = await paymentHistory(args);
      console.log('res', res);
      if (res?.data) {
        return thunkAPI.fulfillWithValue(res?.data);
      }
      throw new Error('Something went wrong');
    } catch (error: any) {
      throw new Error(error?.message);
    }
  },
);

const updatePasswordAction = createAsyncThunk(
  'user/updatePasswordAction',
  async (args: any, thunkAPI) => {
    try {
      const res = await updatePassword(args);
      console.log('res', res);
      if (res?.data) {
        return thunkAPI.fulfillWithValue(res?.data);
      }
      throw new Error('Something went wrong');
    } catch (error: any) {
      console.log(error);
      showErrorToast({
        label: error?.response?.data,
        description: error?.response?.data,
      });
      return thunkAPI.rejectWithValue(error?.message);
    }
  },
);

const addExtraChargesAction = createAsyncThunk(
  'user/addExtraChargesAction',
  async (args: any, thunkAPI) => {
    try {
      const res = await addExtraCharges(args);
      console.log('res', res);
      if (res?.data) {
        return thunkAPI.fulfillWithValue(res?.data);
      }
      throw new Error('Something went wrong');
    } catch (error: any) {
      console.log(error);
      showErrorToast({
        label: error?.response?.data,
        description: error?.response?.data,
      });
      return thunkAPI.rejectWithValue(error?.message);
    }
  },
);

const cancelPlanAction = createAsyncThunk(
  'user/cancelPlanAction',
  async (args: any, thunkAPI) => {
    try {
      const res = await cancelPlan(args);
      console.log('res', res);
      if (res?.data) {
        return thunkAPI.fulfillWithValue(res?.data);
      }
      throw new Error('Something went wrong');
    } catch (error: any) {
      console.log(error);
      showErrorToast({
        label: error?.response?.data,
        description: error?.response?.data,
      });
      return thunkAPI.rejectWithValue(error?.message);
    }
  },
);

const deleteQualificationAction = createAsyncThunk(
  'user/deleteQualificationAction',
  async (args: any, thunkAPI) => {
    try {
      const res = await deleteQualification(args);
      console.log('res', res);
      if (res?.data) {
        return thunkAPI.fulfillWithValue(res?.data);
      }
      throw new Error('Something went wrong');
    } catch (error: any) {
      console.log(error);
      showErrorToast({
        label: error?.response?.data,
        description: error?.response?.data,
      });
      return thunkAPI.rejectWithValue(error?.message);
    }
  },
);

const deleteCategoryAction = createAsyncThunk(
  'user/deleteCategoryAction',
  async (args: any, thunkAPI) => {
    try {
      const res = await deleteCategory(args);
      console.log('res', res);
      if (res?.data) {
        return thunkAPI.fulfillWithValue(res?.data);
      }
      throw new Error('Something went wrong');
    } catch (error: any) {
      console.log(error);
      showErrorToast({
        label: error?.response?.data,
        description: error?.response?.data,
      });
      return thunkAPI.rejectWithValue(error?.message);
    }
  },
);

const deleteSkillAction = createAsyncThunk(
  'user/deleteSkillAction',
  async (args: any, thunkAPI) => {
    try {
      const res = await deleteSkill(args);
      console.log('res', res);
      if (res?.data) {
        return thunkAPI.fulfillWithValue(res?.data);
      }
      throw new Error('Something went wrong');
    } catch (error: any) {
      console.log(error);
      showErrorToast({
        label: error?.response?.data,
        description: error?.response?.data,
      });
      return thunkAPI.rejectWithValue(error?.message);
    }
  },
);

const deleteProjectAction = createAsyncThunk(
  'user/deleteProjectAction',
  async (args: any, thunkAPI) => {
    try {
      const res = await deleteProject(args);
      console.log('res', res);
      if (res?.data) {
        return thunkAPI.fulfillWithValue(res?.data);
      }
      throw new Error('Something went wrong');
    } catch (error: any) {
      console.log(error);
      showErrorToast({
        label: error?.response?.data,
        description: error?.response?.data,
      });
      return thunkAPI.rejectWithValue(error?.message);
    }
  },
);

const getMediaFileAction = createAsyncThunk(
  'user/getMediaFileAction',
  async (args: any, thunkAPI) => {
    try {
      const res = await getMedia(args);
      // const blob = await res.blob();

      // Optional: Save to local storage or open the file
      // console.log('File downloaded successfully!', blob);
      console.log('res', res);
      if (res?.data) {
        return thunkAPI.fulfillWithValue(res?.data);
      }
      throw new Error('Something went wrong');
    } catch (error: any) {
      console.log(error);
      showErrorToast({
        label: error?.response?.data,
        description: error?.response?.data,
      });
      return thunkAPI.rejectWithValue(error?.message);
    }
  },
);

export {
  deleteQualificationAction,
  deleteCategoryAction,
  deleteSkillAction,
  deleteProjectAction,
  getUserAction,
  setUserBasicDetailAction,
  updateUserDataAction,
  addResumeDetailsAction,
  getUserResumeAction,
  updateResumeDetailsAction,
  getUserNotificaionsAction,
  getAllUserPlansAction,
  updatePasswordAction,
  createOrderAction,
  getExtraChargesAction,
  addExtraChargesAction,
  cancelPlanAction,
  updatePaymentStatusAction,
  getSubscriptionPlansAction,
  getSpecificSubscriptionAction,
  getInvoiceStatusDetailAction,
  getPaymentHistoryAction,
  getMediaFileAction,
};
