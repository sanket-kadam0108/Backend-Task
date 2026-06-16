export const ErrorMessages = {
  INPUT_DATA_ERROR: "INPUT_DATA_ERROR",
  COURSE_FULL_ERROR: "COURSE_FULL_ERROR",
  COURSE_NOT_FOUND: "COURSE_NOT_FOUND",
  REGISTRATION_NOT_FOUND: "REGISTRATION_NOT_FOUND",
  CANNOT_REGISTER_FULL: "cannot register for course, course is full",
  COURSE_OFFERING_NOT_FOUND: "course offering not found",
  REGISTRATION_NOT_FOUND_MSG: "registration not found",
  DUPLICATE_COURSE: "DUPLICATE_COURSE",
  DUPLICATE_COURSE_MSG: "course offering already exists with this course name and instructor",
  INVALID_PARAM_FORMAT: "INVALID_PARAM_FORMAT",
  INVALID_COURSE_ID_MSG: "Invalid course_id format. Expected format: OFFERING-<COURSENAME>-<INSTRUCTORNAME>",
  INVALID_REGISTRATION_ID_MSG: "Invalid registration_id format. Expected format: <EMPLOYEENAME>-OFFERING-<COURSENAME>-<INSTRUCTORNAME>",
  ALREADY_CANCELLED: "ALREADY_CANCELLED",
  REGISTRATION_ALREADY_CANCELLED_MSG: "Candidate registration is already cancelled.",
  DUPLICATE_REGISTRATION: "DUPLICATE_REGISTRATION",
  DUPLICATE_REGISTRATION_MSG: "employee already registered for this course"
} as const;
