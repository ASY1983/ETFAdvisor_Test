import React from 'react';
import { ShieldCheckIcon } from './Icons';

interface DisclaimerProps {
  onAccept: () => void;
}

const Disclaimer: React.FC<DisclaimerProps> = ({ onAccept }) => {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200 p-6 md:p-10 max-w-2xl mx-auto text-center animate-fade-in">
      <div className="flex justify-center mb-4">
        <ShieldCheckIcon className="w-16 h-16 text-teal-700" />
      </div>
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Welcome to ETF Advisor</h1>
      <p className="text-gray-600 mb-6">
        Before we begin, please read this important information.
      </p>
      <div className="bg-teal-50 border-l-4 border-teal-500 text-teal-900 p-4 rounded-lg text-left space-y-3 mb-8">
        <p className="font-semibold">For Educational Purposes Only</p>
        <p>
          The information and ETF examples provided by this application are for educational and illustrative purposes only.
        </p>
        <p className="font-semibold">Not Financial Advice</p>
        <p>
          This tool does not constitute financial, investment, legal, or tax advice. You should consult with a qualified professional before making any investment decisions.
        </p>
        <p className="font-semibold">No Guarantees</p>
        <p>
          Past performance is not indicative of future results. All investments carry risk.
        </p>
      </div>
      <button
        onClick={onAccept}
        className="w-full bg-teal-700 text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:bg-teal-800 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-opacity-50"
      >
        I Understand and Accept
      </button>
    </div>
  );
};

export default Disclaimer;