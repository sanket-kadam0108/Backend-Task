import { UpdateCommand, UpdateCommandOutput } from "@aws-sdk/lib-dynamodb";
import { docClient } from "./dbClient";

export const updateItem = async (
  tableName: string,
  key: Record<string, string>,
  updateExpression: string,
  expressionAttributeValues: Record<string, unknown>,
  expressionAttributeNames?: Record<string, string>
): Promise<UpdateCommandOutput> => {
  const command = new UpdateCommand({
    TableName: tableName,
    Key: key,
    UpdateExpression: updateExpression,
    ExpressionAttributeValues: expressionAttributeValues,
    ...(expressionAttributeNames && { ExpressionAttributeNames: expressionAttributeNames }),
    ReturnValues: "ALL_NEW"
  });

  return docClient.send(command);
};
