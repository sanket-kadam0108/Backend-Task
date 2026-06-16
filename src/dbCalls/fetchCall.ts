import { GetCommand, GetCommandOutput, QueryCommand, QueryCommandOutput } from "@aws-sdk/lib-dynamodb";
import { docClient } from "./dbClient";

export const getItem = async (
  tableName: string,
  key: Record<string, string>
): Promise<GetCommandOutput> => {
  const command = new GetCommand({
    TableName: tableName,
    Key: key
  });

  return docClient.send(command);
};

export const queryItems = async (
  tableName: string,
  pk: string,
  skPrefix?: string
): Promise<QueryCommandOutput> => {
  const keyConditionExpression = skPrefix
    ? "PK = :pk AND begins_with(SK, :sk)"
    : "PK = :pk";

  const expressionAttributeValues: Record<string, string> = {
    ":pk": pk
  };

  if (skPrefix) {
    expressionAttributeValues[":sk"] = skPrefix;
  }

  const command = new QueryCommand({
    TableName: tableName,
    KeyConditionExpression: keyConditionExpression,
    ExpressionAttributeValues: expressionAttributeValues
  });

  return docClient.send(command);
};
