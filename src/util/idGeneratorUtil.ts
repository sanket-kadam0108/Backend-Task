export const generateCourseOfferingId = (courseName: string, instructorName: string): string => {
  return `OFFERING-${courseName.toUpperCase()}-${instructorName.toUpperCase()}`;
};

export const generateRegistrationId = (employeeName: string, courseOfferingId: string): string => {
  return `${employeeName.toUpperCase()}-${courseOfferingId}`;
};
