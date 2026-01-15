
export interface InspectionFailure {
  id: string;
  category: string;
  title: string;
  description: string;
  standardSolution: string;
}

export interface UserInfo {
  name: string;
  phone: string;
  licenseNumber: string;
}

export interface InspectionResult {
  userInfo: UserInfo;
  failures: InspectionFailure[];
  aiAdvice: string;
  timestamp: string;
}

export enum AppStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  RESULT = 'RESULT',
  SENT = 'SENT'
}
