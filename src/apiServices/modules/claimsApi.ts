import {privateApi} from 'apiServices/apiServices';
import ENDPOINTS from 'apiServices/endpoints';
import {PostClaimsRequestModal} from 'store/slices/claims/@types';
const {claims} = ENDPOINTS;
export const postClaimRequest = async (body: PostClaimsRequestModal) => {
  return privateApi.post<any>(claims.postClaimRequest, body);
};
export const getClaimsRequest = async (params: {userID: string}) => {
  return privateApi.post<any>(claims.getClaimRequest, params);
};
export const getCurrentClaim = async (params: {userID: string}) => {
  return privateApi.post<any>(claims.getCurrentClaim, params);
};
export const updateClaim = async (body: any) => {
  return privateApi.post<any>(claims.updateClaim, body);
};
export const updateClaimStatus = async (body: any) => {
  return privateApi.post<any>(claims.updateClaimStatus, body);
};
