
import type { Question } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 'timeHorizon',
    text: "How long do you plan to keep your money invested?",
    options: [
      { text: "Less than 3 years", value: "Short-term: Focus on capital preservation and low volatility." },
      { text: "3 to 10 years", value: "Medium-term: A balance of growth and stability." },
      { text: "More than 10 years", value: "Long-term: Prioritize growth, comfortable with market fluctuations." },
    ],
  },
  {
    id: 'riskTolerance',
    text: "When the market fluctuates, how do you typically react?",
    options: [
      { text: "Sell to avoid more losses", value: "Low risk tolerance: Prefer safer, more stable investments." },
      { text: "Hold and wait for recovery", value: "Moderate risk tolerance: Can handle some downturns for potential gains." },
      { text: "See it as a buying opportunity", value: "High risk tolerance: Comfortable with volatility for higher growth potential." },
    ],
  },
  {
    id: 'financialGoals',
    text: "What is your primary goal for this investment?",
    options: [
      { text: "To preserve my capital", value: "Capital Preservation: Aim to protect the initial investment amount." },
      { text: "To generate regular income", value: "Income Generation: Seek investments that provide dividends or interest." },
      { text: "To grow my capital significantly", value: "Capital Growth: Aim for substantial appreciation over time." },
    ],
  },
  {
    id: 'valuesAlignment',
    text: "How important is it that your investments align with specific ethical or social values (ESG)?",
    options: [
      { text: "Not a primary concern", value: "Not important: Focus is purely on financial returns." },
      { text: "Somewhat important", value: "Somewhat important: Would prefer ESG-aligned funds if financial performance is comparable." },
      { text: "Very important", value: "Very important: Will prioritize ESG funds, even if it means slightly different financial outcomes." },
    ],
  },
  {
    id: 'experience',
    text: "How would you describe your investment experience?",
    options: [
      { text: "Beginner: Just starting out", value: "Beginner: Little to no experience, prefers simple and broad-market options." },
      { text: "Intermediate: I know the basics", value: "Intermediate: Understands basic concepts and has some experience." },
      { text: "Experienced: I'm confident in my choices", value: "Experienced: Deep understanding of markets and complex strategies." },
    ],
  },
];
