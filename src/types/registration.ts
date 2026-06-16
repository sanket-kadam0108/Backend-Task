import { RegistrationStatus } from "../shared/statusConstant";

export interface Registration {
  PK: string;
  SK: string;
  registration_id: string;
  course_id: string;
  employee_name: string;
  email: string;
  status: RegistrationStatus;
  cancelled: boolean;
}
