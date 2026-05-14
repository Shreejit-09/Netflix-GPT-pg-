import OpenAI from "openai";
// import { groq_API_KEY } from "./constants";

const client = new OpenAI({
    apiKey: import.meta.env.VITE_GROQ_API_KEY,
    dangerouslyAllowBrowser: true,
    baseURL: "https://api.groq.com/openai/v1",
});

export default client;