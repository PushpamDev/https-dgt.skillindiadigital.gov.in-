/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

export interface AssessmentRow {
  sno: number;
  title: string;
  maxMarks: number;
  minPassMarks: number;
  marksSecured: number;
}

export interface StudentResult {
  name: string;
  rollNo: string;
  tradeName: string;
  fatherOrGuardian: string;
  nsqfLevel: number | string;
  dob: string; // ISO or display-ready string
  examMonthYear: string;
  itiNameAndAddress: string;
  resultDate: string;
  resultStatus: "Pass" | "Fail" | "Absent" | "Withheld" | string;
  rows: AssessmentRow[];
  // Optional fields for richer layout
  tradeCode?: string;
  admissionYear?: string;
  itiCode?: string;
  shift?: string;
  eligibleToReappear?: string;
  unit?: string;
  examCenterAddress?: string;
}
