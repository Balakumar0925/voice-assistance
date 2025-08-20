import { pipeline, env } from "@xenova/transformers";

env.allowLocalModels = false;
env.allowRemoteModels = true;
env.remoteModelsBaseUrl = "https://huggingface.co/Xenova/flan-t5-small/resolve/main/";

async function run() {
  const gen = await pipeline("text2text-generation", "Xenova/flan-t5-small");
  const output = await gen("Hello world");
  console.log(output);
}
run();