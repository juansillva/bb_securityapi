import 'dotenv/config';
import { GoogleGenAI } from '@google/genai';

console.log(
	'GEMINI_API_KEY:',
	process.env.GEMINI_API_KEY
		? 'CARREGADA'
		: 'UNDEFINED'
);

const ai = new GoogleGenAI({
	apiKey: process.env.GEMINI_API_KEY!
});

async function teste() {
	try {

		const response =
			await ai.models.generateContent({
				model: 'gemini-2.5-flash',
				contents: 'Olá'
			});

		console.log(
			response.text
		);

	} catch (error) {

		console.error(
			error
		);

	}
}

teste();