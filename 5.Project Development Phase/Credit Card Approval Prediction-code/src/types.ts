export interface ApplicantProfile {
  gender: 'F' | 'M';
  ownCar: 'Y' | 'N';
  ownRealty: 'Y' | 'N';
  children: number;
  income: number;
  incomeType: string;
  education: string;
  familyStatus: string;
  housingType: string;
  ageYears: number;
  employedYears: number;
  occupation: string;
  familyMembers: number;
}

export interface PredictionResult {
  approved: boolean;
  confidence: number;
  riskFactor: number;
  reasons: string[];
}

export interface ModelMetrics {
  name: string;
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  rocAuc: number;
  description: string;
}

export interface CodeFile {
  name: string;
  path: string;
  language: string;
  content: string;
}
