import { GoogleGenAI, Type } from "@google/genai";
import type { UserProfile, ETF } from '../../types';

// This is the main handler for the Netlify serverless function.
export const handler = async (event: { httpMethod: string; body: string | null; }) => {
  // Ensure the request is a POST request.
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method Not Allowed' }),
    };
  }

  try {
    // The API key is accessed from environment variables, NOT hardcoded.
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API_KEY environment variable not set.");
    }
    const ai = new GoogleGenAI({ apiKey });

    if (!event.body) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Request body is missing.' }),
      };
    }

    const userProfile: UserProfile = JSON.parse(event.body);
    
    // The prompt and schema are identical to the original frontend service.
    const prompt = `
      Role: You are an expert financial educator specializing in value investing and Exchange Traded Funds (ETFs). Your role is to provide *educational examples* of ETFs that are uniquely suited to a user's specific profile. You are NOT a financial advisor and this is not financial advice.

      User Profile:
      - Time Horizon: ${userProfile.timeHorizon}
      - Risk Tolerance: ${userProfile.riskTolerance}
      - Financial Goals: ${userProfile.financialGoals}
      - Values Alignment: ${userProfile.valuesAlignment}
      - Investment Experience: ${userProfile.experience}

      Primary Task: Your most important task is to meticulously analyze the User Profile and identify 3 distinct, publicly traded ETFs that are **uniquely suited** to it. The alignment with the user's profile is the most critical factor in your selection. Your suggestions must not be generic. For example, do not suggest the same ETFs for a young, high-risk investor and an older, risk-averse investor. The recommendations must feel personalized and tailored.

      Mandatory Filtering Criteria (CRITICAL):
      You MUST ONLY select ETFs that meet ALL of the following criteria to ensure they are suitable for a general audience:
      - Assets Under Management (AUM): Must be greater than $100 Million USD.
      - Expense Ratio: Must be below 0.75%.
      - Inception Date: The fund must be established for at least 3 years.

      Value Investing Principles (to guide your selection within the profile and filtering constraints):
      - Low Price-to-Earnings (P/E) ratio
      - Low Price-to-Book (P/B) ratio
      - Strong and consistent dividend yield
      - Stable earnings and positive free cash flow
      - Focus on financially sound companies with strong fundamentals.

      Output Format:
      Your response MUST be a valid JSON array of 3 objects. Do not include any text, markdown, or code block syntax before or after the JSON array. Each object must conform to the schema provided.

      Detailed Instructions for JSON fields:
      - ticker, name, description: Self-explanatory.
      - riskProfile: A one-word assessment (e.g., 'Low', 'Moderate', 'High') that MUST align with the user's risk tolerance.
      - benchmarkName: The name of a relevant benchmark for comparison (e.g., 'S&P 500 Index').
      - officialLink: A valid URL to the ETF's official page or prospectus.
      - expenseRatio: The fund's expense ratio as a percentage string (e.g., "0.35%").
      - domicile: The country where the fund is domiciled (e.g., "USA", "Ireland").
      - simplifiedProposition:
        - This should be concise and impactful. Only two sections.
        - heading1/points1: **Crucial Section: Profile Alignment.** The heading should be "Why it Fits Your Profile". The points must explicitly connect the ETF's strategy directly to the user's Time Horizon, Risk Tolerance, and Financial Goals.
        - heading2/points2: The heading should be "Key Features & Strategy". The points should summarize the ETF's investment strategy, its value characteristics, and its potential role in a portfolio.
        - Each 'points' array should contain 2 concise bullet points.
      - performance: Provide realistic, annualized return percentages for the ETF and its benchmark.
        - The format must be a number (e.g., 15.5 or -2.1).
        - If data for a period (e.g., 10Y for a new ETF) is not available, use the JSON value null.
    `;
    const responseSchema = {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            ticker: { type: Type.STRING },
            name: { type: Type.STRING },
            description: { type: Type.STRING },
            riskProfile: { type: Type.STRING },
            benchmarkName: { type: Type.STRING },
            officialLink: { type: Type.STRING },
            expenseRatio: { type: Type.STRING },
            domicile: { type: Type.STRING },
            simplifiedProposition: {
              type: Type.OBJECT,
              properties: {
                heading1: { type: Type.STRING },
                points1: { type: Type.ARRAY, items: { type: Type.STRING } },
                heading2: { type: Type.STRING },
                points2: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ["heading1", "points1", "heading2", "points2"]
            },
            performance: {
              type: Type.OBJECT,
              properties: {
                etf: {
                  type: Type.OBJECT,
                  properties: { '1Y': { type: Type.NUMBER }, '3Y': { type: Type.NUMBER }, '5Y': { type: Type.NUMBER }, '10Y': { type: Type.NUMBER } },
                  required: ["1Y", "3Y", "5Y", "10Y"]
                },
                benchmark: {
                  type: Type.OBJECT,
                  properties: { '1Y': { type: Type.NUMBER }, '3Y': { type: Type.NUMBER }, '5Y': { type: Type.NUMBER }, '10Y': { type: Type.NUMBER } },
                  required: ["1Y", "3Y", "5Y", "10Y"]
                },
              },
              required: ["etf", "benchmark"]
            },
          },
          required: ["ticker", "name", "description", "riskProfile", "benchmarkName", "officialLink", "expenseRatio", "domicile", "simplifiedProposition", "performance"]
        }
    };

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.7,
      }
    });

    const jsonText = response.text.trim();
    // No need to parse and re-stringify, just send the text back.
    
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
      },
      body: jsonText,
    };
  } catch (error) {
    console.error("Error in serverless function:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Failed to get recommendations from the API." }),
    };
  }
};
