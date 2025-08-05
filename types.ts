
export interface FormData {
  componentName: string;
  voltage: number;
  current: number;
  temperature: number;
  signalStatus: 'Active' | 'Dropped' | 'Delayed' | 'Noisy' | 'Stable';
  historicalLog: string;
}

export interface Diagnosis {
  'Fault Status': 'Healthy' | 'Fault Detected';
  'Fault Type': string;
  'Explanation': string;
  'Suggested Repair Action': string;
  'Confidence Score': number;
}
