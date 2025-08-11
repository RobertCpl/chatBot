import OpenAI from "openai";

export function connectOpenAI() {
  const { OPENAI_PROJECT_API_KEY } = process.env;
  const client = new OpenAI({
    apiKey: OPENAI_PROJECT_API_KEY,
  });
  console.log(client);
  return client;
}
