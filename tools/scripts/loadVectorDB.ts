import dotenv from "dotenv";
import { connectOpenAI } from "./connectedOpenAI";
import { connectToDataBase } from "./connectVectorDB";
import { scrapePage } from "./scrapPage";
import { RecursiveCharacterTextSplitter } from "langchain/text_splitter";

dotenv.config({ path: "../.env" });

const { DB_ASTRA_COLLECTION_NAME } = process.env;

const f12025Data = ["https://pl.wikipedia.org/wiki/Formu%C5%82a_1_Sezon_2025"];

(async function loaderData() {
  if (!DB_ASTRA_COLLECTION_NAME) {
    throw new Error("Astra db name ");
  }
  const openAI = connectOpenAI();
  const collection = connectToDataBase().collection(DB_ASTRA_COLLECTION_NAME);
  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 512,
    chunkOverlap: 100,
  });
  for (const url of f12025Data) {
    const content = await scrapePage(url);
    const chunks = await splitter.splitText(content);
    for (const chunk of chunks) {
      const embedding = await openAI.embeddings.create({
        model: "text-embedding-3-small",
        input: chunk,
        encoding_format: "float",
      });
      const vector = embedding.data[0].embedding;

      // wstawiamy kazdy chunk do bazy vectorowej
      const data = await collection.insertOne({
        $vector: vector,
        text: chunk,
      });
      console.log(data);
    }
  }
})();
