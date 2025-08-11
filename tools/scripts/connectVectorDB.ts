import dotenv from "dotenv";
import { DataAPIClient } from "@datastax/astra-db-ts";

dotenv.config({ path: "../.env" });
const { DB_ASTRA_ENDPOINT, DB_ASTRA_TOKEN, DB_ASTRA_COLLECTION_NAME } = process.env;

export function connectToDataBase() {
  if (!DB_ASTRA_ENDPOINT || !DB_ASTRA_TOKEN || !DB_ASTRA_COLLECTION_NAME) {
    throw new Error("Endpoint,Token, Collection needed ");
  }
  const client = new DataAPIClient();
  const dataBase = client.db(DB_ASTRA_ENDPOINT, {
    token: DB_ASTRA_TOKEN,
  });
  // Przy tworzeniu kolekcji ustawiamy nazwe kolekcji oraz dane do embedding
  const collection = dataBase.createCollection(DB_ASTRA_COLLECTION_NAME, {
    vector: {
      dimension: 1536, // doczytac o co chodzi
      metric: "dot_product",
    },
  });
  return dataBase;
}
