import {privateApi} from 'apiServices/apiServices';
import ENDPOINTS from 'apiServices/endpoints';

const {DetailFormApi} = ENDPOINTS;
const getSectorApi = async (param: any) => {
  return await privateApi.get<any>(DetailFormApi.getSectors, {
    params: {search: param},
  });
};
const getCompanyApi = async (param: {
  search: string;
  sector: string | undefined;
}) => {
  return await privateApi.get<any>(
    `${DetailFormApi.getCompanies}?search=${param.search}&sector=${param.sector}`,
  );
};
const getPositionApi = async (param: {
  search: string;
  sector: string | undefined;
}) => {
  return await privateApi.get<any>(
    `${DetailFormApi.getPositions}?search=${param.search}&sector=${param.sector}`,
  );
};

export {getSectorApi, getCompanyApi, getPositionApi};
