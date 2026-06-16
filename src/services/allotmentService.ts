import { getCourseOfferingById } from "../repository/courseOfferingRepository";
import {
  confirmAllRegistrations,
  markCourseAllotted,
  markCourseCanceled,
  getAllRegistrationsForCourse
} from "../repository/allotmentRepository";
import { RegistrationStatus } from "../shared/statusConstant";
import { ErrorMessages } from "../shared/errorConstant";
import { sortByRegistrationId } from "../util/sortByIdUtil";
import { AllotmentRegistration } from "../shared/interfaces";

export const allotCourse = async (courseId: string): Promise<AllotmentRegistration[]> => {
  const offering = await getCourseOfferingById(courseId);

  if (!offering) {
    throw new Error(ErrorMessages.COURSE_NOT_FOUND);
  }

  const registrations = await getAllRegistrationsForCourse(courseId);
  const nonCancelledRegistrations = registrations.filter((reg) => !reg.cancelled);

  if (nonCancelledRegistrations.length >= offering.min_employees) {
    // Confirm all non-cancelled registrations
    await confirmAllRegistrations(courseId, registrations);
    await markCourseAllotted(courseId);

    // Update status in memory for response
    registrations.forEach((reg) => {
      if (!reg.cancelled) {
        reg.status = RegistrationStatus.CONFIRMED;
      }
    });
  } else {
    // Cancel the course
    await markCourseCanceled(courseId);

    // Update status for non-cancelled registrations
    registrations.forEach((reg) => {
      if (!reg.cancelled) {
        reg.status = RegistrationStatus.CANCELED;
      }
    });
  }

  // Sort and map to response format
  const sorted = sortByRegistrationId(registrations);

  return sorted.map((reg) => ({
    registration_id: reg.registration_id,
    email: reg.email,
    employee_name: reg.employee_name,
    course_id: offering.course_id,
    course_name: offering.course_name,
    instructor: offering.instructor,
    start_date: offering.start_date,
    status: reg.status
  }));
};
