import type { UserProfile, ETF } from '../types';

export const getETFRecommendations = async (userProfile: UserProfile): Promise<ETF[]> => {
  try {
    // The API call is now directed to our own backend function.
    const response = await fetch('/.netlify/functions/get-recommendations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userProfile),
    });

    if (!response.ok) {
      // If the server responded with an error, throw an error to be caught by the App component.
      const errorBody = await response.json();
      throw new Error(errorBody.error || `Request failed with status ${response.status}`);
    }

    const recommendations: ETF[] = await response.json();

    if (!Array.isArray(recommendations) || recommendations.length !== 3) {
      throw new Error("Invalid response format from our function.");
    }

    return recommendations;

  } catch (error) {
    console.error("Error fetching ETF recommendations from serverless function:", error);
    // Re-throw the error so it can be handled by the UI.
    throw new Error("Failed to get recommendations.");
  }
};
