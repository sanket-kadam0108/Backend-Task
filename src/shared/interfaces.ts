import { RegistrationStatus, CancellationRequestStatus } from "./statusConstant";

export interface RegistrationResult {
  registration_id: string;
  status: RegistrationStatus;
}

export interface AllotmentRegistration {
  registration_id: string;
  email: string;
  employee_name: string;
  course_id: string;
  course_name: string;
  instructor: string;
  start_date: string;
  status: RegistrationStatus;
}

export interface CancelResult {
  registration_id: string;
  course_id: string;
  status: CancellationRequestStatus;
}
