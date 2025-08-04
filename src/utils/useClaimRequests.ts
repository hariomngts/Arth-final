import { useCallback, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { showErrorToast } from "components/Toast";
import type { AppDispatch } from "store";
import { getClaimRequestAction } from "store/slices/claims/action";

export const useClaimRequests = (userId: string | null) => {
  const dispatch: AppDispatch = useDispatch();
  const [claimList, setClaimList] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchClaims = useCallback(() => {
    if (!userId) return;

    setLoading(true);
    dispatch(
      getClaimRequestAction({
        params: { userId, page: 0, size: 10, sort: "startDate" },
        success: (res: any) => {
          setClaimList(res ?? []);
        },
        failure: (err: any) => {
          // showErrorToast({
          //   label: "Failed to load claim history",
          //   description: err?.message ?? "Please try again later",
          // });
        },
      })
    ).finally(() => setLoading(false));
  }, [dispatch, userId]);

  useEffect(() => {
    fetchClaims();
  }, [fetchClaims]);

  return { claimList, loading, fetchClaims };
};
