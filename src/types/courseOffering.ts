import { CourseStatus } from "../shared/statusConstant";

export interface CourseOffering {
  PK: string;
  SK: string;
  course_id: string;
  course_name: string;
  instructor: string;
  start_date: string;
  min_employees: number;
  max_employees: number;
  registered_count: number;
  allotted: boolean;
  status: CourseStatus;
}
