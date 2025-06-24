import {privateApi} from 'apiServices/apiServices';
import ENDPOINTS from 'apiServices/endpoints';

const {UserApi, resume} = ENDPOINTS;
const getUserApi = async (body: any) => {
  return await privateApi.get<any>(`${UserApi.getUsers}?userId=${body.userId}`);
};

const setUserBasicDetailApi = async (body: any) => {
  return await privateApi.post<any>(UserApi.setBasicDetail, body);
};

const updatePolicyForm = async (body: any) => {
  const {flag, ...rest} = body;
  return await privateApi.post<any>(UserApi.updatePolicyForm(flag), rest);
};
const updateUserData = async (body: any) => {
  console.log('body', body);
  return await privateApi.post<any>(UserApi.updateUser, body);
};
const updatePassword = async (body: any) => {
  console.log('body', body);
  return await privateApi.post<any>(UserApi.updatePassword, body);
};

const addResumeDetails = async (body: any) => {
  console.log('body', body);
  return await privateApi.post<any>(UserApi.addResumeDetails, body);
};
const getUserResume = async (body: any) => {
  return await privateApi.post<any>(UserApi.getResumeDetails, body);
};

const deleteCategory = async (body: any) => {
  console.log('body', body);
  return await privateApi.delete<any>(resume.deleteCategory, {data: body});
};
const deleteSkill = async (body: any) => {
  console.log('body', body);
  return await privateApi.delete<any>(resume.deleteSkill, {data: body});
};
const deleteProject = async (body: any) => {
  console.log('body', body);
  return await privateApi.delete<any>(resume.deleteProject, {data: body});
};
const deleteQualification = async (body: any) => {
  console.log('body', body);
  return await privateApi.delete<any>(resume.deleteQualification, {data: body});
};
const updateUserResume = async (body: any) => {
  console.log('body', body);
  return await privateApi.post<any>(UserApi.updateResumeDetails, body);
};

const getUserNotificaions = async (body: any) => {
  return await privateApi.get<any>(
    `${UserApi.getUserNotificaions}?userId=${body.userId}`,
  );
};

const getAllUserPlans = async (body: any) => {
  return await privateApi.get<any>(
    `${UserApi.getUserPlans}?userId=${body.userId}`,
  );
};
const getSubscribedPlans = async (body: any) => {
  return await privateApi.get<any>(
    `${UserApi.getSubscriptionPlan}?userId=${body.userId}`,
  );
};
const getSpecificSubscription = async (body: any) => {
  return await privateApi.get<any>(
    `${UserApi.getSpecificSubscriptionAllMonthDetail}?subscriptionTableId=${body.subscriptionTableId}`,
  );
};
const getInvoiceStatusDetail = async (body: any) => {
  return await privateApi.get<any>(
    `${UserApi.getInvoiceStatus}?subscriptionTableId=${body.subscriptionTableId}&status=${body.status}`,
  );
};
const getExtraCharges = async (body: any) => {
  return await privateApi.get<any>(
    `${UserApi.getExtraCharges}?subscriptionTableId=${body.subscriptionTableId}`,
  );
};
const paymentHistory = async (body: any) => {
  return await privateApi.get<any>(
    `${UserApi.getPaymentHistory}?userId=${body.userId}&page=${body.page}&limit=${body.limit}`,
  );
};
const createOrder = async (body: any) => {
  return await privateApi.post<any>(UserApi.createOrder, body);
};
const updatePaymentStatus = async (body: any) => {
  return await privateApi.post<any>(UserApi.updatePaymentStatus, body);
};

const addExtraCharges = async (body: any) => {
  return await privateApi.post<any>(UserApi.addExtraCharges, body);
};

const cancelPlan = async (body: any) => {
  return await privateApi.get<any>(
    `${UserApi.cancelPlan}?subscriptionTableId=${body.subscriptionTableId}`,
  );
};
export {
  getUserApi,
  deleteCategory,
  deleteSkill,
  deleteProject,
  deleteQualification,
  addExtraCharges,
  cancelPlan,
  createOrder,
  getUserResume,
  paymentHistory,
  updateUserData,
  updatePassword,
  getAllUserPlans,
  getExtraCharges,
  updatePolicyForm,
  addResumeDetails,
  updateUserResume,
  getSubscribedPlans,
  getUserNotificaions,
  updatePaymentStatus,
  setUserBasicDetailApi,
  getInvoiceStatusDetail,
  getSpecificSubscription,
};
