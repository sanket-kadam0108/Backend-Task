export const DYNAMO_TABLE_NAME = process.env.DYNAMO_TABLE_NAME || "CourseManagementTable";

export const PK_PREFIX = {
  OFFERING: "OFFERING#"
} as const;

export const SK_PREFIX = {
  METADATA: "METADATA",
  REGISTRATION: "REG#"
} as const;
