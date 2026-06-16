import { CreateTableCommand, DynamoDBClient } from "@aws-sdk/client-dynamodb";
import dotenv from "dotenv";
import tableSchema from "./tableSchema.json";

dotenv.config();

const client = new DynamoDBClient({
  region: process.env.AWS_REGION || "ap-south-1",
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || ""
  }
});

const createTable = async (): Promise<void> => {
  try {
    const command = new CreateTableCommand({
      TableName: tableSchema.TableName,
      KeySchema: tableSchema.KeySchema.map((key) => {
        if (key.KeyType !== "HASH" && key.KeyType !== "RANGE") {
          throw new Error(`Invalid KeyType: ${key.KeyType}`);
        }
        return {
          AttributeName: key.AttributeName,
          KeyType: key.KeyType
        };
      }),
      AttributeDefinitions: tableSchema.AttributeDefinitions.map((attr) => {
        if (attr.AttributeType !== "S" && attr.AttributeType !== "N" && attr.AttributeType !== "B") {
          throw new Error(`Invalid AttributeType: ${attr.AttributeType}`);
        }
        return {
          AttributeName: attr.AttributeName,
          AttributeType: attr.AttributeType
        };
      }),
      BillingMode: (() => {
        if (tableSchema.BillingMode !== "PAY_PER_REQUEST" && tableSchema.BillingMode !== "PROVISIONED") {
          throw new Error(`Invalid BillingMode: ${tableSchema.BillingMode}`);
        }
        return tableSchema.BillingMode;
      })()
    });

    const result = await client.send(command);
    console.log("Table created successfully:", result.TableDescription?.TableName);
  } catch (error) {
    if (error instanceof Error) {
      console.error("Error creating table:", error.message);
    } else {
      console.error("Error creating table:", error);
    }
  }
};

createTable();
