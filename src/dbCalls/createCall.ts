import { PutCommand, PutCommandOutput } from "@aws-sdk/lib-dynamodb";
import { docClient } from "./dbClient";

export const putItem = async (
  tableName: string,
  item: Record<string, any>
): Promise<PutCommandOutput> => {
  const command = new PutCommand({
    TableName: tableName,
    Item: item
  });

  return docClient.send(command);
};
