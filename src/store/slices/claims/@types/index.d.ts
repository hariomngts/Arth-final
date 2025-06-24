export interface ClaimDataModal {
  claimId?: string;
  reason?: string;
  name?: string;
  phoneNo?: string;
  description?: string;
  claimStatus?: string;
  documents?: Array<ClaimDocumentDataModal>;
  startDate?: string | null;
  endDate?: string | null;
  createDate?: string | null;
  updateDate?: string | null;
}

export interface PostClaimsRequestModal {
  reason: string;
  name: string;
  phoneNo: string;
  description: string;
  user: {
    userId: string;
  };
  documents: Array<{documentId: string}>;
}

export interface ClaimDocumentDataModal {
  documentId: string | undefined;
  documentName: string | undefined;
  documentS3Url: string;
  createDate: string;
  updateDate: string;
  bio: string;
  githubUrl: string;
}

export interface UpdatePolicyFormActionType {
  name: string;
  usernameId: string;
  dob: string;
  bio: string;
}
