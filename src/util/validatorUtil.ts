import { AddCourseOfferingBody, RegisterBody } from "../types/request";
import { CourseOffering } from "../types/courseOffering";
import { Registration } from "../types/registration";

// ── Regex Patterns ──────────────────────────────────────────────
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const NAME_REGEX = /^[a-zA-Z]+$/;
const DATE_REGEX = /^\d{8}$/;
const COURSE_ID_REGEX = /^OFFERING-[A-Z]+-[A-Z]+$/;
const REGISTRATION_ID_REGEX = /^[A-Z]+-OFFERING-[A-Z]+-[A-Z]+$/;

// ── Missing Field Validators ───────────────────────────────────

export const validateCourseOfferingInput = (body: Partial<AddCourseOfferingBody>): string[] => {
  const requiredFields: (keyof AddCourseOfferingBody)[] = [
    "course_name",
    "instructor_name",
    "start_date",
    "min_employees",
    "max_employees"
  ];

  const missingFields: string[] = [];

  for (const field of requiredFields) {
    if (body[field] === undefined || body[field] === null || body[field] === "") {
      missingFields.push(field);
    }
  }

  return missingFields;
};

export const validateRegistrationInput = (
  body: Partial<RegisterBody>,
  courseId: string | undefined
): string[] => {
  const missingFields: string[] = [];

  if (!body.employee_name || body.employee_name === "") {
    missingFields.push("employee_name");
  }
  if (!body.email || body.email === "") {
    missingFields.push("email");
  }
  if (!courseId || courseId === "") {
    missingFields.push("course-offering-id");
  }

  return missingFields;
};

// ── Format Validators ──────────────────────────────────────────

export const validateEmail = (email: string): string | null => {
  if (!EMAIL_REGEX.test(email)) {
    return "Invalid email format. Expected format: name@domain.com";
  }
  return null;
};

export const validateName = (name: string, fieldName: string): string | null => {
  if (!NAME_REGEX.test(name)) {
    return `${fieldName} must contain only letters (A-Z), no numbers or special characters`;
  }
  return null;
};

export const validateStartDate = (date: string): string | null => {
  if (!DATE_REGEX.test(date)) {
    return "start_date must be exactly 8 digits in DDMMYYYY format";
  }

  const day = parseInt(date.substring(0, 2), 10);
  const month = parseInt(date.substring(2, 4), 10);
  const year = parseInt(date.substring(4, 8), 10);

  if (month < 1 || month > 12) {
    return "start_date has invalid month. Must be between 01 and 12";
  }

  const daysInMonth = new Date(year, month, 0).getDate();
  if (day < 1 || day > daysInMonth) {
    return `start_date has invalid day. Day must be between 01 and ${daysInMonth} for month ${month}`;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const courseDate = new Date(year, month - 1, day);
  if (courseDate < today) {
    return "Course start date cannot be in the past.";
  }

  return null;
};

export const validateEmployeeRange = (min: number, max: number): string | null => {
  if (!Number.isInteger(min) || min < 1) {
    return "min_employees must be a positive integer (>= 1)";
  }
  if (!Number.isInteger(max) || max < 1) {
    return "max_employees must be a positive integer (>= 1)";
  }
  if (max < min) {
    return "max_employees must be greater than or equal to min_employees";
  }
  return null;
};

// ── URL Parameter Format Validators ────────────────────────────

export const validateCourseIdFormat = (courseId: string): string | null => {
  if (!COURSE_ID_REGEX.test(courseId)) {
    return "Invalid course_id format. Expected format: OFFERING-<COURSENAME>-<INSTRUCTORNAME>";
  }
  return null;
};

export const validateRegistrationIdFormat = (registrationId: string): string | null => {
  if (!REGISTRATION_ID_REGEX.test(registrationId)) {
    return "Invalid registration_id format. Expected format: <EMPLOYEENAME>-OFFERING-<COURSENAME>-<INSTRUCTORNAME>";
  }
  return null;
};

// ── Date Utility ───────────────────────────────────────────────

export const isDateInFuture = (dateStr: string): boolean => {
  const day = parseInt(dateStr.substring(0, 2), 10);
  const month = parseInt(dateStr.substring(2, 4), 10);
  const year = parseInt(dateStr.substring(4, 8), 10);

  const courseDate = new Date(year, month - 1, day);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return courseDate > today;
};

// ── Combined Format Validation ─────────────────────────────────

export const validateCourseOfferingFormat = (body: AddCourseOfferingBody): string | null => {
  const nameError = validateName(body.course_name, "course_name");
  if (nameError) return nameError;

  const instructorError = validateName(body.instructor_name, "instructor_name");
  if (instructorError) return instructorError;

  const dateError = validateStartDate(body.start_date);
  if (dateError) return dateError;

  const rangeError = validateEmployeeRange(body.min_employees, body.max_employees);
  if (rangeError) return rangeError;

  return null;
};

export const validateRegistrationFormat = (body: RegisterBody): string | null => {
  const nameError = validateName(body.employee_name, "employee_name");
  if (nameError) return nameError;

  const emailError = validateEmail(body.email);
  if (emailError) return emailError;

  return null;
};

// ── Type Guards for eliminating 'as' assertions ────────────────

export const isAddCourseOfferingBody = (body: any): body is AddCourseOfferingBody => {
  return (
    body &&
    typeof body.course_name === "string" &&
    typeof body.instructor_name === "string" &&
    typeof body.start_date === "string" &&
    typeof body.min_employees === "number" &&
    typeof body.max_employees === "number"
  );
};

export const isRegisterBody = (body: any): body is RegisterBody => {
  return (
    body &&
    typeof body.employee_name === "string" &&
    typeof body.email === "string"
  );
};

export const isCourseOffering = (item: any): item is CourseOffering => {
  return (
    item !== null &&
    typeof item === "object" &&
    typeof item.PK === "string" &&
    typeof item.SK === "string" &&
    typeof item.course_id === "string" &&
    typeof item.course_name === "string" &&
    typeof item.instructor === "string" &&
    typeof item.start_date === "string" &&
    typeof item.min_employees === "number" &&
    typeof item.max_employees === "number" &&
    typeof item.registered_count === "number" &&
    typeof item.allotted === "boolean" &&
    typeof item.status === "string"
  );
};

export const isRegistration = (item: any): item is Registration => {
  return (
    item !== null &&
    typeof item === "object" &&
    typeof item.PK === "string" &&
    typeof item.SK === "string" &&
    typeof item.registration_id === "string" &&
    typeof item.course_id === "string" &&
    typeof item.employee_name === "string" &&
    typeof item.email === "string" &&
    typeof item.status === "string" &&
    typeof item.cancelled === "boolean"
  );
};
