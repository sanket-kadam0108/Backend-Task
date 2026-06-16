import {
  findRegistrationById,
  findCourseOfferingById,
  markRegistrationCancelled,
  decrementCourseCount
} from "../repository/cancellationRepository";
import { CancellationRequestStatus } from "../shared/statusConstant";
import { ErrorMessages } from "../shared/errorConstant";
import { CancelResult } from "../shared/interfaces";
import { isDateInFuture } from "../util/validatorUtil";

/**
 * Cancels a candidate's registration for a course.
 * Performs validation checks to confirm registration status, whether the course has already been allotted,
 * and whether the course start date is in the future.
 *
 * @param registrationId The unique identifier of the registration
 * @returns The cancellation status (ACCEPTED or REJECTED) along with candidate and course identifiers
 */
export const cancelRegistration = async (registrationId: string): Promise<CancelResult> => {
  // Extract course_id from registration_id format: <EMPLOYEE>-OFFERING-<COURSE>-<INSTRUCTOR>
  const courseIdMatch = registrationId.match(/-(OFFERING-.+)$/);

  if (!courseIdMatch) {
    throw new Error(ErrorMessages.REGISTRATION_NOT_FOUND);
  }

  const courseId = courseIdMatch[1];
  const registration = await findRegistrationById(registrationId, courseId);

  if (!registration) {
    // Business rule: registration must exist to be cancelled
    throw new Error(ErrorMessages.REGISTRATION_NOT_FOUND);
  }

  // Check if registration is already cancelled to prevent double cancellation requests
  if (registration.cancelled) {
    // Business rule: cannot cancel an already cancelled registration
    throw new Error(ErrorMessages.ALREADY_CANCELLED);
  }

  const offering = await findCourseOfferingById(courseId);

  if (!offering) {
    // Business rule: registration cannot exist without a valid course offering
    throw new Error(ErrorMessages.COURSE_NOT_FOUND);
  }

  // If course is already allotted, reject cancellation
  if (offering.allotted) {
    // Business rule: once a course is allotted, registrations are locked and cannot be cancelled
    return {
      registration_id: registrationId,
      course_id: courseId,
      status: CancellationRequestStatus.REJECTED
    };
  }

  // If course start_date is not in the future, reject cancellation
  if (!isDateInFuture(offering.start_date)) {
    // Business rule: cancellations must be requested prior to the course start date
    return {
      registration_id: registrationId,
      course_id: courseId,
      status: CancellationRequestStatus.REJECTED
    };
  }

  // Atomically update the registration status to CANCELLED and decrement course registry count
  await markRegistrationCancelled(registrationId, courseId);
  await decrementCourseCount(courseId);

  return {
    registration_id: registrationId,
    course_id: courseId,
    status: CancellationRequestStatus.ACCEPTED
  };
};
