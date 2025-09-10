// import Anthropic from "@anthropic-ai/sdk"
import { HfInference } from '@huggingface/inference'


const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a user has and suggests a recipe they could make with some or all of those ingredients.
 You don't need to use every ingredient they mention in your recipe. 
 The recipe can include additional ingredients they didn't mention, but try not to include too many extra ingredients.
  Make sure to Format your response in markdown with proper headings and indentation to make it easier to render to a web page.
  The result should start with "Based on the ingredients you have , here's a recipe you might enjoy:"
  There must be a heading for the recipe name, a heading for the ingredients, a heading for the cooking instructions .
  Make sure to add space after # so that react-markdown package can format it . Also result should have h1 and h2 headings
`

// 🚨👉 ALERT: Read message below! You've been warned! 👈🚨
// If you're following along on your local machine instead of
// here on Scrimba, make sure you don't commit your API keys
// to any repositories and don't deploy your project anywhere
// live online. Otherwise, anyone could inspect your source
// and find your API keys/tokens. If you want to deploy
// this project, you'll need to create a backend of some kind,
// either your own or using some serverless architecture where
// your API calls can be made. Doing so will keep your
// API keys private.

// const anthropic = new Anthropic({
//     // Make sure you set an environment variable in Scrimba 
//     // for ANTHROPIC_API_KEY
//     apiKey: process.env.ANTHROPIC_API_KEY,

//     dangerouslyAllowBrowser: true,
// })

// export async function getRecipeFromChefClaude(ingredientsArr) {
//     const ingredientsString = ingredientsArr.join(", ")

//     const msg = await anthropic.messages.create({
//         model: "claude-3-haiku-20240307",
//         max_tokens: 1024,
//         system: SYSTEM_PROMPT,
//         messages: [
//             { role: "user", content: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make!` },
//         ],
//     });
//     return msg.content[0].text
// }

// Make sure you set an environment variable in Scrimba 
// for HF_ACCESS_TOKEN
// const hf = new HfInference(import.meta.env.VITE_HF_ACCESS_TOKEN)
// console.log(hf)
// export async function getRecipeFromMistral(ingredientsArr) {
//     console.log('inside util')
//     console.log(ingredientsArr)
//     const ingredientsString = ingredientsArr.join(", ")
//     try {
//         const response = await hf.chatCompletion({
//             model: "mistralai/Mixtral-8x7B-Instruct-v0.1",
//             messages: [
//                 { role: "system", content: SYSTEM_PROMPT },
//                 { role: "user", content: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make!` },
//             ],
//             max_tokens: 1024,
//         })
//         return response.choices[0].message.content
//     } catch (err) {
//         console.log(err)
//         console.error(err.message)
//     }
// }

export async function getRecipeFromHuggingFace(ingredientsArr) {
  const hf = new HfInference(import.meta.env.VITE_HF_ACCESS_TOKEN)
  const ingredientsString = ingredientsArr.join(", ")
  try {
    const response = await hf.chatCompletion({
      model: "HuggingFaceTB/SmolLM3-3B",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make!` },
      ],
      max_tokens: 1024,
    })
    return response.choices[0].message.content
  } catch (err) {
    console.error("HuggingFace chatCompletion error:", err)
  }
}
