export interface AddCourseOfferingBody {
  course_name: string;
  instructor_name: string;
  start_date: string;
  min_employees: number;
  max_employees: number;
}

export interface RegisterBody {
  employee_name: string;
  email: string;
}
