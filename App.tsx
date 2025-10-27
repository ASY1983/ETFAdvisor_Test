import React, { useState } from 'react';
import Disclaimer from './components/Disclaimer';
import Questionnaire from './components/Questionnaire';
import Recommendation from './components/Recommendation';
import LoadingSpinner from './components/LoadingSpinner';
import { getETFRecommendations } from './services/geminiService';
import type { ETF, UserProfile, Answer } from './types';

type AppState = 'disclaimer' | 'questionnaire' | 'loading' | 'results' | 'error';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('disclaimer');
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [recommendations, setRecommendations] = useState<ETF[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleDisclaimerAccept = () => {
    setAppState('questionnaire');
  };

  const handleQuestionnaireSubmit = async (submittedAnswers: Answer[]) => {
    setAnswers(submittedAnswers);
    setAppState('loading');
    try {
      const userProfile: UserProfile = {
        timeHorizon: submittedAnswers.find(a => a.questionId === 'timeHorizon')?.value || 'Not specified',
        riskTolerance: submittedAnswers.find(a => a.questionId === 'riskTolerance')?.value || 'Not specified',
        financialGoals: submittedAnswers.find(a => a.questionId === 'financialGoals')?.value || 'Not specified',
        valuesAlignment: submittedAnswers.find(a => a.questionId === 'valuesAlignment')?.value || 'Not specified',
        experience: submittedAnswers.find(a => a.questionId === 'experience')?.value || 'Not specified',
      };

      const result = await getETFRecommendations(userProfile);
      setRecommendations(result);
      setAppState('results');
    } catch (err) {
      console.error(err);
      setError('Sorry, we encountered an issue generating your recommendations. Please try again later.');
      setAppState('error');
    }
  };


  const handleReset = () => {
    setAnswers([]);
    setRecommendations(null);
    setError(null);
    setAppState('questionnaire');
  };

  const renderContent = () => {
    switch (appState) {
      case 'disclaimer':
        return <Disclaimer onAccept={handleDisclaimerAccept} />;
      case 'questionnaire':
        return <Questionnaire onSubmit={handleQuestionnaireSubmit} />;
      case 'loading':
        return <div className="flex flex-col items-center justify-center min-h-screen">
                 <LoadingSpinner />
                 <p className="mt-4 text-gray-600 animate-pulse">Analyzing your profile...</p>
               </div>;
      case 'results':
        return recommendations && <Recommendation recommendations={recommendations} answers={answers} onReset={handleReset} />;
      case 'error':
        return <div className="flex flex-col items-center justify-center min-h-screen text-center p-4">
                  <h2 className="text-2xl font-bold text-red-600 mb-4">An Error Occurred</h2>
                  <p className="text-gray-700 mb-6">{error}</p>
                  <button onClick={handleReset} className="bg-teal-700 text-white font-semibold py-2 px-6 rounded-lg shadow-md hover:bg-teal-800 transition-colors">
                    Try Again
                  </button>
               </div>;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 sm:p-6 md:p-8">
      <main className="w-full max-w-5xl mx-auto">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;