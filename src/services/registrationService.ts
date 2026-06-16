import { createRegistration } from "../repository/registrationRepository";
import { getCourseOfferingById, incrementRegisteredCount } from "../repository/courseOfferingRepository";
import { getRegistrationsByCourse } from "../repository/registrationRepository";
import { toRegistrationItem } from "../util/dynamoMapperUtil";
import { RegisterBody } from "../types/request";
import { RegistrationStatus } from "../shared/statusConstant";
import { ErrorMessages } from "../shared/errorConstant";
import { RegistrationResult } from "../shared/interfaces";

/**
 * Registers an employee for a specific course offering.
 * Performs checks to ensure the course exists, the employee is not already registered,
 * and the course has not reached its maximum capacity.
 *
 * @param courseId The unique identifier of the course offering
 * @param body Contains employee details (name, email)
 * @returns The resulting registration status and registration ID
 */
export const registerForCourse = async (
  courseId: string,
  body: RegisterBody
): Promise<RegistrationResult> => {
  // Retrieve the course offering metadata to check details and capacity
  const offering = await getCourseOfferingById(courseId);

  if (!offering) {
    // Business rule: registration is invalid if the course offering does not exist
    throw new Error(ErrorMessages.COURSE_NOT_FOUND);
  }

  // Retrieve existing registrations for the course to detect duplicates
  const existingRegistrations = await getRegistrationsByCourse(courseId);
  const duplicate = existingRegistrations.find(
    (reg) =>
      reg.employee_name === body.employee_name.toUpperCase() &&
      reg.email === body.email.toUpperCase() &&
      !reg.cancelled
  );

  if (duplicate) {
    // Business rule: employees cannot have duplicate active registrations for the same course
    throw new Error(ErrorMessages.DUPLICATE_REGISTRATION);
  }

  // Check if course has reached its maximum seats/employees limit
  if (offering.registered_count >= offering.max_employees) {
    // Business rule: refuse registration when course capacity is fully exhausted
    throw new Error(ErrorMessages.COURSE_FULL_ERROR);
  }

  // Create registration entity in DB and increment the enrolled counter on the course offering
  const registration = toRegistrationItem(body, courseId, RegistrationStatus.ACCEPTED);
  await createRegistration(registration);
  await incrementRegisteredCount(courseId);

  return {
    registration_id: registration.registration_id,
    status: RegistrationStatus.ACCEPTED
  };
};
