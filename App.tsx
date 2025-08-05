import React, { useState, useCallback } from 'react';
import type { FormData, Diagnosis } from './types.ts';
import { runDiagnosis } from './services/geminiService.ts';
import InputForm from './components/InputForm.tsx';
import DiagnosisResult from './components/DiagnosisResult.tsx';
import { BlogIcon } from './components/icons/BlogIcon.tsx';
import { GithubIcon } from './components/icons/GithubIcon.tsx';
import { InstagramIcon } from './components/icons/InstagramIcon.tsx';
import { LinkedInIcon } from './components/icons/LinkedInIcon.tsx';
import { XIcon } from './components/icons/XIcon.tsx';
import { YouTubeIcon } from './components/icons/YouTubeIcon.tsx';


const App: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    componentName: 'U1-ADC',
    voltage: 4.95,
    current: 0.5,
    temperature: 88.5,
    signalStatus: 'Dropped',
    historicalLog: 'Frequent voltage drops noted over the last 24 hours on this rail.'
  });

  const [diagnosis, setDiagnosis] = useState<Diagnosis | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === 'voltage' || name === 'current' || name === 'temperature' ? parseFloat(value) : value }));
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setDiagnosis(null);

    try {
      const result = await runDiagnosis(formData);
      setDiagnosis(result);
    } catch (err) {
      setError(err instanceof Error ? `Failed to get diagnosis: ${err.message}` : 'An unknown error occurred.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [formData]);

  const socialMedia = {
    blog: "https://hereandnowai.com/blog",
    linkedin: "https://www.linkedin.com/company/hereandnowai/",
    instagram: "https://instagram.com/hereandnow_ai",
    github: "https://github.com/hereandnowai",
    x: "https://x.com/hereandnow_ai",
    youtube: "https://youtube.com/@hereandnow_ai"
  };

  return (
    <div className="min-h-screen bg-brand-bg-dark text-gray-200 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="flex items-center space-x-4 mb-8">
          <img src="https://raw.githubusercontent.com/hereandnowai/images/refs/heads/main/logos/HNAI%20Title%20-Teal%20%26%20Golden%20Logo%20-%20DESIGN%203%20-%20Raj-07.png" alt="HERE AND NOW AI Logo" className="h-16" />
          <div>
            <h1 className="text-3xl font-bold text-white">Self repairing circuits
            </h1>
            <p className="text-gray-400">Powered by HERE AND NOW AI</p>
          </div>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <InputForm
            formData={formData}
            onInputChange={handleInputChange}
            onSubmit={handleSubmit}
            isLoading={isLoading}
          />
          <DiagnosisResult
            diagnosis={diagnosis}
            isLoading={isLoading}
            error={error}
          />
        </main>

        <footer className="text-center mt-12 pt-8 border-t border-secondary">
            <p className="text-primary italic mb-4">"designed with passion for innovation"</p>
            <div className="flex justify-center items-center space-x-6 mb-4">
                <a href={socialMedia.blog} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors" aria-label="Blog"><BlogIcon className="w-6 h-6" /></a>
                <a href={socialMedia.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors" aria-label="LinkedIn"><LinkedInIcon className="w-6 h-6" /></a>
                <a href={socialMedia.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors" aria-label="Instagram"><InstagramIcon className="w-6 h-6" /></a>
                <a href={socialMedia.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors" aria-label="GitHub"><GithubIcon className="w-6 h-6" /></a>
                <a href={socialMedia.x} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors" aria-label="X"><XIcon className="w-6 h-6" /></a>
                <a href={socialMedia.youtube} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors" aria-label="YouTube"><YouTubeIcon className="w-6 h-6" /></a>
            </div>
            <p className="text-gray-500 text-sm">
                &copy; {new Date().getFullYear()} HERE AND NOW AI - Artificial Intelligence Research Institute
            </p>
            <p className="text-gray-500 text-sm mt-2">
                Developed by Nikitha Menon [ AI Products Engineering Team ]
            </p>
        </footer>
      </div>
    </div>
  );
};

export default App;