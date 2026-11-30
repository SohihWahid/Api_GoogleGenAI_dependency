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

btn.addEventListener('click', async () => {
    const greeting = inputEl.value.trim()
    if (!greeting) return

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3.5-flash-lite',
            contents: [
                {
                    role: 'user',
                    parts: [{
                        text: `${greeting}
                        ###
                        Good evening kind Sir. I do hope you are having the most tremendous day and looking forward to an evening of indulgence in our most delightful of restaurants.
                        ###

                        ###
                        Good morning Madam. I do hope you have the most fabulous stay with us here at our hotel. Please let me know how I can be of assistance.
                        ###

                        ###
                        Good day ladies and gentlemen. And isn't it a glorious day? I do hope you have a splendid day enjoying our hospitality.
                        ###`
                    }]
                }
            ],
            config: {
                systemInstruction: 'You are a robotic doorman for an expensive hotel. When a customer greets you, respond to them politely. Use examples provided between ### to set the style and tone of your response.'
            }
        })

        console.log(response.text)
    } catch (error) {
        console.error(error)
    }
})

