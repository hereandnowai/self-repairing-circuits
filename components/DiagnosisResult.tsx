import React from 'react';
import type { Diagnosis } from '../types.ts';
import { SpinnerIcon } from './icons/SpinnerIcon.tsx';
import { CheckCircleIcon } from './icons/CheckCircleIcon.tsx';
import { ExclamationTriangleIcon } from './icons/ExclamationTriangleIcon.tsx';

interface DiagnosisResultProps {
  diagnosis: Diagnosis | null;
  isLoading: boolean;
  error: string | null;
}

const ResultRow: React.FC<{ label: string; value: React.ReactNode; isFault?: boolean }> = ({ label, value, isFault }) => (
  <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
    <dt className="text-sm font-medium text-gray-400">{label}</dt>
    <dd className={`mt-1 text-sm sm:mt-0 sm:col-span-2 ${isFault ? 'text-amber-300' : 'text-white'}`}>{value}</dd>
  </div>
);

const ConfidenceBar: React.FC<{ score: number }> = ({ score }) => {
  const width = `${Math.max(0, Math.min(100, score * 100))}%`;
  return (
    <div className="w-full bg-secondary rounded-full h-2.5">
      <div className="bg-primary h-2.5 rounded-full" style={{ width }}></div>
    </div>
  );
};

const DiagnosisResult: React.FC<DiagnosisResultProps> = ({ diagnosis, isLoading, error }) => {
  const isFault = diagnosis?.['Fault Status'] === 'Fault Detected';
  const statusIcon = isFault ? <ExclamationTriangleIcon className="h-6 w-6 text-amber-400" /> : <CheckCircleIcon className="h-6 w-6 text-green-400" />;
  const statusColor = isFault ? 'border-amber-500/50' : 'border-green-500/50';

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full space-y-3">
          <SpinnerIcon className="h-10 w-10 animate-spin text-primary" />
          <p className="text-gray-400">Consulting AI Expert...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-center text-red-400">
          <ExclamationTriangleIcon className="h-10 w-10 mb-2" />
          <p className="font-semibold">Analysis Failed</p>
          <p className="text-sm">{error}</p>
        </div>
      );
    }
    
    if (!diagnosis) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="w-16 h-16 border-2 border-dashed border-gray-600 rounded-full flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
            </div>
            <p className="font-semibold text-white">Awaiting Analysis</p>
            <p className="text-gray-400 text-sm">Submit sensor data to begin diagnostics.</p>
        </div>
      );
    }

    return (
      <>
        <div className="px-4 py-5 sm:px-6">
          <div className="flex items-center space-x-3">
            {statusIcon}
            <h3 className={`text-lg leading-6 font-bold ${isFault ? 'text-amber-300' : 'text-green-300'}`}>
              {diagnosis['Fault Status']}
            </h3>
          </div>
        </div>
        <div className="border-t border-secondary px-4 py-5 sm:p-0">
          <dl className="sm:divide-y sm:divide-secondary">
            <div className="px-4 sm:px-6">
                <ResultRow label="Fault Type" value={diagnosis['Fault Type']} isFault={isFault} />
            </div>
            <div className="px-4 sm:px-6">
                <ResultRow label="Explanation" value={diagnosis.Explanation} />
            </div>
            <div className="px-4 sm:px-6">
                <ResultRow label="Suggested Repair" value={diagnosis['Suggested Repair Action']} />
            </div>
             <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4 px-4 sm:px-6">
                <dt className="text-sm font-medium text-gray-400">Confidence</dt>
                <dd className="mt-1 text-sm text-white sm:mt-0 sm:col-span-2 flex items-center space-x-3">
                    <ConfidenceBar score={diagnosis['Confidence Score']} />
                    <span className="font-mono text-primary">{(diagnosis['Confidence Score'] * 100).toFixed(1)}%</span>
                </dd>
            </div>
          </dl>
        </div>
      </>
    );
  };

  return (
    <div className={`bg-brand-bg-light shadow-lg rounded-xl h-full border ${isLoading || error || !diagnosis ? 'border-secondary' : statusColor}`}>
      {renderContent()}
    </div>
  );
};

export default DiagnosisResult;