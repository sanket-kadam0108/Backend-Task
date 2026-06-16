import { createCourseOffering, getCourseOfferingById } from "../repository/courseOfferingRepository";
import { toCourseOfferingItem } from "../util/dynamoMapperUtil";
import { AddCourseOfferingBody } from "../types/request";
import { ErrorMessages } from "../shared/errorConstant";

export const addCourseOffering = async (body: AddCourseOfferingBody): Promise<{ course_id: string }> => {
  const offering = toCourseOfferingItem(body);

  // Check for duplicate course offering
  const existing = await getCourseOfferingById(offering.course_id);
  if (existing) {
    throw new Error(ErrorMessages.DUPLICATE_COURSE);
  }

  await createCourseOffering(offering);
  return { course_id: offering.course_id };
};
