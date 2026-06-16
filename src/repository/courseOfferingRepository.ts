import { putItem } from "../dbCalls/createCall";
import { getItem } from "../dbCalls/fetchCall";
import { updateItem } from "../dbCalls/updateCall";
import { DYNAMO_TABLE_NAME, PK_PREFIX, SK_PREFIX } from "../shared/dynamoConstant";
import { CourseOffering } from "../types/courseOffering";
import { isCourseOffering } from "../util/validatorUtil";

export const createCourseOffering = async (offering: CourseOffering): Promise<void> => {
  await putItem(DYNAMO_TABLE_NAME, offering);
};

export const getCourseOfferingById = async (courseId: string): Promise<CourseOffering | null> => {
  const result = await getItem(DYNAMO_TABLE_NAME, {
    PK: `${PK_PREFIX.OFFERING}${courseId}`,
    SK: SK_PREFIX.METADATA
  });

  if (result.Item && isCourseOffering(result.Item)) {
    return result.Item;
  }
  return null;
};

export const updateCourseOfferingAllotted = async (courseId: string, allotted: boolean): Promise<void> => {
  await updateItem(
    DYNAMO_TABLE_NAME,
    {
      PK: `${PK_PREFIX.OFFERING}${courseId}`,
      SK: SK_PREFIX.METADATA
    },
    "SET allotted = :allotted",
    { ":allotted": allotted }
  );
};

export const updateCourseOfferingStatus = async (courseId: string, status: string): Promise<void> => {
  await updateItem(
    DYNAMO_TABLE_NAME,
    {
      PK: `${PK_PREFIX.OFFERING}${courseId}`,
      SK: SK_PREFIX.METADATA
    },
    "SET #s = :status",
    { ":status": status },
    { "#s": "status" }
  );
};

export const incrementRegisteredCount = async (courseId: string): Promise<void> => {
  await updateItem(
    DYNAMO_TABLE_NAME,
    {
      PK: `${PK_PREFIX.OFFERING}${courseId}`,
      SK: SK_PREFIX.METADATA
    },
    "SET registered_count = registered_count + :inc",
    { ":inc": 1 }
  );
};

export const decrementRegisteredCount = async (courseId: string): Promise<void> => {
  await updateItem(
    DYNAMO_TABLE_NAME,
    {
      PK: `${PK_PREFIX.OFFERING}${courseId}`,
      SK: SK_PREFIX.METADATA
    },
    "SET registered_count = registered_count - :dec",
    { ":dec": 1 }
  );
};
