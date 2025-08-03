export interface UserType {
  dob?: string;
  githubUrl?: string;
  bio?: string;
  name?: string;
  email?: string;
  phoneNumber?: string;
  image?: string;
  userId?: string;
  usernameId?: string;
  policies?: {};
  myPlans?: any[];
  subscriptions?: any[];
  gender?: string | null;
  resumeDetails?: any;
  notification?: any;
  documents?: any;
  registerFlag?: string | null;
}

export interface SetUserBasicDetailType {
  email: string | undefined;
  phoneNumber: string | undefined;
  name: string;
  usernameId: string;
  dob: string;
  bio: string;
  githubUrl: string;
}
export interface UpdatePolicyFormActionType {
  name: string;
  usernameId: string;
  dob: string;
  bio: string;
}
