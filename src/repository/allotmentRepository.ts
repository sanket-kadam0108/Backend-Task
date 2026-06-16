import { updateRegistrationStatus, getRegistrationsByCourse } from "./registrationRepository";
import { updateCourseOfferingAllotted, updateCourseOfferingStatus } from "./courseOfferingRepository";
import { RegistrationStatus, CourseStatus } from "../shared/statusConstant";
import { Registration } from "../types/registration";

export const confirmAllRegistrations = async (
  courseId: string,
  registrations: Registration[]
): Promise<void> => {
  const nonCancelledRegistrations = registrations.filter((reg) => !reg.cancelled);

  for (const reg of nonCancelledRegistrations) {
    await updateRegistrationStatus(reg.registration_id, courseId, RegistrationStatus.CONFIRMED);
  }
};

export const markCourseAllotted = async (courseId: string): Promise<void> => {
  await updateCourseOfferingAllotted(courseId, true);
};

export const markCourseCanceled = async (courseId: string): Promise<void> => {
  await updateCourseOfferingStatus(courseId, CourseStatus.CANCELED);
};

export const getAllRegistrationsForCourse = async (courseId: string): Promise<Registration[]> => {
  return getRegistrationsByCourse(courseId);
};
