import React, { useState } from 'react';
import type { ETF, Answer, PerformanceData } from '../types';
import { CircleCheckIcon, GoalIcon, HeartIcon, RiskIcon, TimeIcon, AcademicCapIcon, XMarkIcon, ArrowUpRightOnSquareIcon, ChartBarIcon, TagIcon, GlobeAltIcon } from './Icons';

interface RecommendationProps {
  recommendations: ETF[];
  answers: Answer[];
  onReset: () => void;
}

const getIconForQuestion = (questionId: string) => {
    switch(questionId) {
        case 'timeHorizon': return <TimeIcon className="w-6 h-6 text-teal-700"/>;
        case 'riskTolerance': return <RiskIcon className="w-6 h-6 text-teal-700"/>;
        case 'financialGoals': return <GoalIcon className="w-6 h-6 text-teal-700"/>;
        case 'valuesAlignment': return <HeartIcon className="w-6 h-6 text-teal-700"/>;
        case 'experience': return <AcademicCapIcon className="w-6 h-6 text-teal-700"/>;
        default: return <CircleCheckIcon className="w-6 h-6 text-teal-700"/>
    }
}

const ProfileSummaryModal: React.FC<{ answers: Answer[], onClose: () => void }> = ({ answers, onClose }) => {
  return (
    <div 
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 md:p-8 relative animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition-colors" aria-label="Close profile summary">
          <XMarkIcon className="w-6 h-6" />
        </button>
        <h3 className="text-2xl font-bold text-gray-800 mb-6">Your Profile Summary</h3>
        <div className="space-y-4 w-full text-left">
          {answers.map(answer => (
             <div key={answer.questionId} className="flex items-start space-x-4 p-3 bg-gray-50 rounded-lg">
                 <div className="flex-shrink-0 mt-1">{getIconForQuestion(answer.questionId)}</div>
                 <div>
                   <p className="font-semibold text-gray-700">{answer.questionText}</p>
                   <p className="text-gray-600">{answer.answerText}</p>
                 </div>
             </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const PerformanceChart: React.FC<{ data: PerformanceData, benchmarkName: string }> = ({ data, benchmarkName }) => {
  const periods = ['1Y', '3Y', '5Y', '10Y'] as const;
  const [hoveredBar, setHoveredBar] = useState<{ period: string; type: 'etf' | 'benchmark' } | null>(null);

  const allValues = [
    ...Object.values(data.etf),
    ...Object.values(data.benchmark),
  ].filter((v): v is number => typeof v === 'number');
  
  const maxAbsValue = Math.max(...allValues.map(v => Math.abs(v)), 10);

  const BarRow = ({ label, value, color, onMouseEnter, onMouseLeave, isHovered }: { 
    label: string, 
    value: number | null, 
    color: string,
    onMouseEnter: () => void,
    onMouseLeave: () => void,
    isHovered: boolean,
  }) => {
    const isNegative = value !== null && value < 0;
    const barWidth = value !== null ? (Math.abs(value) / maxAbsValue) * 100 : 0;

    return (
      <div 
        className={`grid grid-cols-[3.5rem_1fr_3.5rem] items-center gap-3 text-sm p-1 rounded-md transition-colors relative ${isHovered ? 'bg-gray-200/80' : ''}`}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        {isHovered && value !== null && (
          <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 px-2 py-1 bg-gray-800 text-white text-xs font-bold rounded shadow-lg z-10 whitespace-nowrap pointer-events-none">
            {value.toFixed(1)}%
          </div>
        )}

        <span className="font-medium text-gray-600 text-left">{label}</span>

        <div className="grid grid-cols-2 h-2.5 rounded-full bg-gray-200/70">
          <div className="flex justify-end">
            {isNegative && (
              <div className="bg-red-500 h-full rounded-l-full" style={{ width: `${barWidth}%` }}></div>
            )}
          </div>
          <div className="flex justify-start">
            {!isNegative && value !== null && (
              <div className={`${color} h-full rounded-r-full`} style={{ width: `${barWidth}%` }}></div>
            )}
          </div>
        </div>
        
        {value !== null ? (
           <span className={`font-mono font-semibold text-right ${isNegative ? 'text-red-600' : 'text-gray-800'}`}>
            {value.toFixed(1)}%
          </span>
        ) : (
          <span className="font-mono text-gray-400 text-right">N/A</span>
        )}
      </div>
    );
  };

  return (
    <div className="bg-gray-50/70 p-4 rounded-lg border border-gray-200">
      <h4 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <ChartBarIcon className="w-5 h-5"/> Annualized Returns
      </h4>
      <div className="space-y-6">
        {periods.map(period => (
          <div key={period}>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{period}</p>
            <div className="space-y-2">
              <BarRow 
                label="ETF" 
                value={data.etf[period]} 
                color="bg-teal-600"
                isHovered={hoveredBar?.period === period && hoveredBar?.type === 'etf'}
                onMouseEnter={() => setHoveredBar({ period, type: 'etf' })}
                onMouseLeave={() => setHoveredBar(null)}
              />
              <BarRow 
                label="Bench." 
                value={data.benchmark[period]} 
                color="bg-gray-400"
                isHovered={hoveredBar?.period === period && hoveredBar?.type === 'benchmark'}
                onMouseEnter={() => setHoveredBar({ period, type: 'benchmark' })}
                onMouseLeave={() => setHoveredBar(null)}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-gray-400 mt-4 text-center">Benchmark: {benchmarkName}</p>
    </div>
  );
};

const InfoBadge: React.FC<{ icon: React.ReactNode, text: string, className?: string }> = ({ icon, text, className = 'bg-gray-100 text-gray-800' }) => (
  <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full ${className}`}>
    {icon}
    {text}
  </span>
);

const ETFCard: React.FC<{ etf: ETF }> = ({ etf }) => {
  const riskColorClasses = {
    Low: 'bg-green-100 text-green-800',
    Moderate: 'bg-yellow-100 text-yellow-800',
    High: 'bg-orange-100 text-orange-800',
    Speculative: 'bg-red-100 text-red-800',
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200 transition-all duration-300 hover:border-gray-300">
      {/* Header */}
      <div className="border-b border-gray-200 pb-4 mb-4">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
          <h2 className="text-2xl font-bold text-gray-900">{etf.name}</h2>
          <span className="bg-gray-200 text-teal-800 text-sm font-bold px-3 py-1 rounded-full flex-shrink-0">{etf.ticker}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <InfoBadge text={`${etf.riskProfile} Risk`} icon={<RiskIcon className="w-3 h-3"/>} className={riskColorClasses[etf.riskProfile] || 'bg-gray-100 text-gray-800'}/>
          <InfoBadge text={etf.expenseRatio} icon={<TagIcon className="w-3 h-3"/>}/>
          <InfoBadge text={etf.domicile} icon={<GlobeAltIcon className="w-3 h-3"/>}/>
        </div>
      </div>
      
      <p className="text-gray-600 mb-6">{etf.description}</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Simplified Proposition */}
        <div className="space-y-4">
          {[etf.simplifiedProposition.heading1, etf.simplifiedProposition.heading2].map((heading, index) => (
            <div key={index}>
              <h4 className="font-semibold text-gray-800 mb-2">{heading}</h4>
              <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                {/* FIX: The dynamic property access could resolve to a string, which doesn't have a .map method. Cast to string[] to ensure type safety. */}
                {(etf.simplifiedProposition[`points${index + 1}` as keyof typeof etf.simplifiedProposition] as string[]).map((point: string, pIndex: number) => (
                  <li key={pIndex}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Performance & Link */}
        <div className="space-y-4">
          <PerformanceChart data={etf.performance} benchmarkName={etf.benchmarkName} />
           <a 
            href={etf.officialLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-teal-50 text-teal-800 font-semibold py-2 px-4 rounded-lg border border-teal-200 hover:bg-teal-100 hover:border-teal-300 transition-colors flex items-center justify-center gap-2"
          >
            Learn More <ArrowUpRightOnSquareIcon className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  )
}


const Recommendation: React.FC<RecommendationProps> = ({ recommendations, answers, onReset }) => {
  const [isProfileVisible, setIsProfileVisible] = useState(false);

  return (
    <div className="p-4 md:p-8 animate-fade-in-up">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Your Investment Recommendations</h1>
        <p className="max-w-3xl mx-auto text-lg text-gray-600">
          Here are educational examples of ETFs tailored to your investment profile and value-investing principles.
        </p>
      </div>

      <div className="max-w-4xl mx-auto space-y-8 mb-12">
        {recommendations.map((etf) => (
          <ETFCard key={etf.ticker} etf={etf} />
        ))}
      </div>

      <div className="text-center mt-10">
        <div className="flex flex-col items-center gap-4">
          <button
            onClick={onReset}
            className="bg-teal-700 text-white font-semibold py-3 px-8 rounded-lg shadow-md hover:bg-teal-800 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-opacity-50"
          >
            Start Over
          </button>
          <button 
            onClick={() => setIsProfileVisible(true)}
            className="font-semibold text-teal-700 hover:text-teal-800 hover:underline transition-colors"
          >
            View My Profile Summary
          </button>
        </div>
        <p className="text-xs text-gray-400 mt-6 max-w-md mx-auto">Remember: This is for educational purposes only and is not financial advice. Consult a professional before investing.</p>
      </div>

      {isProfileVisible && <ProfileSummaryModal answers={answers} onClose={() => setIsProfileVisible(false)} />}
    </div>
  );
};

export default Recommendation;
