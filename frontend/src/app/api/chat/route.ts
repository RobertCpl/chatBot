import dotenv from "dotenv";
import { createOpenAI } from "@ai-sdk/openai";
import { convertToModelMessages, streamText, UIMessage } from "ai";

dotenv.config({ path: "../.env" });
const {OPENAI_PROJECT_API_KEY} = process.env

const openai = createOpenAI({
    apiKey: OPENAI_PROJECT_API_KEY
})

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: openai("gpt-4.1"),
    system: "You are a helpful assistant.",
    messages: convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse();
}
