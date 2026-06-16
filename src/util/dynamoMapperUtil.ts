import { CourseOffering } from "../types/courseOffering";
import { Registration } from "../types/registration";
import { AddCourseOfferingBody, RegisterBody } from "../types/request";
import { PK_PREFIX, SK_PREFIX } from "../shared/dynamoConstant";
import { RegistrationStatus, CourseStatus } from "../shared/statusConstant";
import { generateCourseOfferingId, generateRegistrationId } from "./idGeneratorUtil";

export const toCourseOfferingItem = (body: AddCourseOfferingBody): CourseOffering => {
  const courseId = generateCourseOfferingId(body.course_name, body.instructor_name);
  return {
    PK: `${PK_PREFIX.OFFERING}${courseId}`,
    SK: SK_PREFIX.METADATA,
    course_id: courseId,
    course_name: body.course_name.toUpperCase(),
    instructor: body.instructor_name.toUpperCase(),
    start_date: body.start_date,
    min_employees: body.min_employees,
    max_employees: body.max_employees,
    registered_count: 0,
    allotted: false,
    status: CourseStatus.ACTIVE
  };
};

export const toRegistrationItem = (
  body: RegisterBody,
  courseId: string,
  status: RegistrationStatus
): Registration => {
  const registrationId = generateRegistrationId(body.employee_name, courseId);
  return {
    PK: `${PK_PREFIX.OFFERING}${courseId}`,
    SK: `${SK_PREFIX.REGISTRATION}${registrationId}`,
    registration_id: registrationId,
    course_id: courseId,
    employee_name: body.employee_name.toUpperCase(),
    email: body.email.toUpperCase(),
    status: status,
    cancelled: false
  };
};
