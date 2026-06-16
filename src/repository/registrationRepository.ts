import { putItem } from "../dbCalls/createCall";
import { getItem, queryItems } from "../dbCalls/fetchCall";
import { updateItem } from "../dbCalls/updateCall";
import { DYNAMO_TABLE_NAME, PK_PREFIX, SK_PREFIX } from "../shared/dynamoConstant";
import { Registration } from "../types/registration";
import { isRegistration } from "../util/validatorUtil";

export const createRegistration = async (registration: Registration): Promise<void> => {
  await putItem(DYNAMO_TABLE_NAME, registration);
};

export const getRegistrationById = async (
  registrationId: string,
  courseId: string
): Promise<Registration | null> => {
  const result = await getItem(DYNAMO_TABLE_NAME, {
    PK: `${PK_PREFIX.OFFERING}${courseId}`,
    SK: `${SK_PREFIX.REGISTRATION}${registrationId}`
  });

  if (result.Item && isRegistration(result.Item)) {
    return result.Item;
  }
  return null;
};

export const getRegistrationsByCourse = async (courseId: string): Promise<Registration[]> => {
  const result = await queryItems(
    DYNAMO_TABLE_NAME,
    `${PK_PREFIX.OFFERING}${courseId}`,
    SK_PREFIX.REGISTRATION
  );

  const items = result.Items || [];
  return items.filter(isRegistration);
};

export const updateRegistrationStatus = async (
  registrationId: string,
  courseId: string,
  status: string
): Promise<void> => {
  await updateItem(
    DYNAMO_TABLE_NAME,
    {
      PK: `${PK_PREFIX.OFFERING}${courseId}`,
      SK: `${SK_PREFIX.REGISTRATION}${registrationId}`
    },
    "SET #s = :status",
    { ":status": status },
    { "#s": "status" }
  );
};

export const cancelRegistration = async (
  registrationId: string,
  courseId: string
): Promise<void> => {
  await updateItem(
    DYNAMO_TABLE_NAME,
    {
      PK: `${PK_PREFIX.OFFERING}${courseId}`,
      SK: `${SK_PREFIX.REGISTRATION}${registrationId}`
    },
    "SET cancelled = :cancelled, #s = :status",
    { ":cancelled": true, ":status": "CANCEL_ACCEPTED" },
    { "#s": "status" }
  );
};
