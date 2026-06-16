import { getRegistrationById, cancelRegistration as cancelReg } from "./registrationRepository";
import { getCourseOfferingById } from "./courseOfferingRepository";
import { decrementRegisteredCount } from "./courseOfferingRepository";
import { Registration } from "../types/registration";
import { CourseOffering } from "../types/courseOffering";

export const findRegistrationById = async (
  registrationId: string,
  courseId: string
): Promise<Registration | null> => {
  return getRegistrationById(registrationId, courseId);
};

export const findCourseOfferingById = async (
  courseId: string
): Promise<CourseOffering | null> => {
  return getCourseOfferingById(courseId);
};

export const markRegistrationCancelled = async (
  registrationId: string,
  courseId: string
): Promise<void> => {
  await cancelReg(registrationId, courseId);
};

export const decrementCourseCount = async (courseId: string): Promise<void> => {
  await decrementRegisteredCount(courseId);
};
