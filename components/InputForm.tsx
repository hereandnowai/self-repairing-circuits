import React from 'react';
import type { FormData } from '../types.ts';
import { SpinnerIcon } from './icons/SpinnerIcon.tsx';

interface InputFormProps {
  formData: FormData;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
}

const InputField: React.FC<{ label: string; name: keyof FormData; type: string; value: string | number; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; step?: string; children?: React.ReactNode }> = ({ label, name, type, value, onChange, step }) => (
  <div>
    <label htmlFor={name} className="block text-sm font-medium text-gray-300 mb-1">
      {label}
    </label>
    <input
      id={name}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      step={step}
      className="w-full bg-secondary border border-secondary rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
      required
    />
  </div>
);

const InputForm: React.FC<InputFormProps> = ({ formData, onInputChange, onSubmit, isLoading }) => {
  return (
    <div className="bg-brand-bg-light p-6 rounded-xl shadow-lg border border-secondary">
      <h2 className="text-xl font-bold text-white mb-4">Sensor Data Input</h2>
      <form onSubmit={onSubmit} className="space-y-4">
        <InputField label="Component Name" name="componentName" type="text" value={formData.componentName} onChange={onInputChange} />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <InputField label="Voltage (V)" name="voltage" type="number" value={formData.voltage} onChange={onInputChange} step="0.01" />
          <InputField label="Current (A)" name="current" type="number" value={formData.current} onChange={onInputChange} step="0.01" />
          <InputField label="Temperature (°C)" name="temperature" type="number" value={formData.temperature} onChange={onInputChange} step="0.1" />
        </div>

        <div>
          <label htmlFor="signalStatus" className="block text-sm font-medium text-gray-300 mb-1">
            Signal Status
          </label>
          <select
            id="signalStatus"
            name="signalStatus"
            value={formData.signalStatus}
            onChange={onInputChange}
            className="w-full bg-secondary border border-secondary rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
          >
            <option>Active</option>
            <option>Stable</option>
            <option>Dropped</option>
            <option>Delayed</option>
            <option>Noisy</option>
          </select>
        </div>

        <div>
          <label htmlFor="historicalLog" className="block text-sm font-medium text-gray-300 mb-1">
            Historical Fault Log (Optional)
          </label>
          <textarea
            id="historicalLog"
            name="historicalLog"
            value={formData.historicalLog}
            onChange={onInputChange}
            rows={3}
            className="w-full bg-secondary border border-secondary rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
            placeholder="e.g., Previous overheating events, signal fluctuations..."
          />
        </div>
        
        <div className="pt-2">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center items-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-secondary bg-primary hover:bg-yellow-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-bg-light focus:ring-primary disabled:bg-secondary disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? (
              <>
                <SpinnerIcon className="animate-spin -ml-1 mr-3 h-5 w-5" />
                Analyzing...
              </>
            ) : (
              'Run Diagnosis'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default InputForm;