import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = process.env.GEMINI_API_KEY;
const modelName = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

if (!apiKey) {
  throw new Error('Please define the GEMINI_API_KEY environment variable');
}

const genAI = new GoogleGenerativeAI(apiKey);

const analysisPrompt = `You are an expert at analyzing and structuring unorganized ideas into clear, actionable plans.

Analyze the following user input and provide a structured analysis in JSON format:

USER INPUT: {userInput}

Provide your response in this exact JSON format (no markdown, just pure JSON):
{
  "goal": "The main objective or goal extracted from the input",
  "method": "The approach or methodology described",
  "steps": ["Step 1", "Step 2", "Step 3"],
  "timeline": "Timeline if present, or 'Not specified'",
  "missingElements": ["Missing element 1", "Missing element 2"],
  "simplifiedVersion": "A concise, clearer version of the input",
  "actionableSteps": ["Action 1", "Action 2", "Action 3"],
  "clarityScore": 75
}

Scoring Logic for clarityScore (0-100):
- 0-25: Very unclear, missing most critical elements
- 26-50: Partially clear, significant gaps in planning
- 51-75: Reasonably clear, some missing elements
- 76-90: Clear and well-structured
- 91-100: Excellent clarity and completeness

Base score on:
1. Goal clarity (25 points)
2. Defined execution steps (25 points)
3. Timeline presence (20 points)
4. Completeness and specificity (30 points)

Missing elements should identify gaps such as: resources, budget, risks, dependencies, stakeholders, specific metrics, timelines, or contingency plans.

Ensure actionable steps are concrete, specific, and achievable within a reasonable timeframe.`;

export async function analyzePlan(userInput) {
  try {
    const model = genAI.getGenerativeModel({ model: modelName });

    const prompt = analysisPrompt.replace('{userInput}', userInput);

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();

    // Extract JSON from response
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('No JSON found in response');
    }

    const analysis = JSON.parse(jsonMatch[0]);
    return analysis;
  } catch (error) {
    console.error('Gemini API error:', error);
    throw new Error(
      `Failed to analyze plan with model "${modelName}". Check GEMINI_API_KEY and GEMINI_MODEL.`
    );
  }
}
