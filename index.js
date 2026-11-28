/* import { GoogleGenAI } from '@google/genai'

const ai = new GoogleGenAI({
    apiKey: import.meta.env.VITE_GEMINI_API_KEY
})

const models = await ai.models.list()
for await (const model of models) {
    console.log(model.name)
}

const response = await ai.models.generateContent({
    model: 'PASTE_MODEL_NAME_HERE',
    contents: 'Who invented the television?',
    config: {
        systemInstruction: 'You are a helpful general knowledge expert'
    }
})

console.log(response.text) */
/* import { GoogleGenAI } from '@google/genai'

const ai = new GoogleGenAI({
    apiKey: import.meta.env.VITE_GEMINI_API_KEY
})

const response = await ai.models.generateContent({
    model: 'gemini-3.5-flash-lite',
    contents: [
        {
            role: 'user',
            parts: [{ text: 'television' }]
        },
    ],
    config: {
        systemInstruction: 'you are a rap genious. when given a topic, create a five line rap'
    }
})

console.log(response.text) */

import { GoogleGenAI } from "@google/genai"
const ai = new GoogleGenAI({
    apiKey: import.meta.env.VITE_GEMINI_API_KEY
})



const inputEl = document.getElementById('input-el')
const btn = document.getElementById('btn')
btn.addEventListener('click', async() => {
    const valuee = inputEl.value
    const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash-lite',
            contents: [
        {
            role: 'user',
            parts: [{ text: `${valuee}` }]
        },
    ],
    config:{
        systemInstruction: 'you are a heealpful assistant that explains things in a language so that a 10 yar old can understand'
    }
    })
    console.log(response.text)
})

