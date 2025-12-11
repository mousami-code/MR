'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import FileUpload from '@/components/FileUpload';
import ModelSelector from '@/components/ModelSelector';
import AnalysisResults from '@/components/AnalysisResults';
import { useContractStore } from '@/store/contractStore';
import { Contract, ContractAnalysis } from '@/types';
import { 
  Shield, 
  FileText, 
  Brain, 
  CheckCircle, 
  AlertTriangle,
  ArrowLeft,
  Loader2
} from 'lucide-react';

type AppState = 'landing' | 'upload' | 'analyzing' | 'results';

export default function Home() {
  const [appState, setAppState] = useState<AppState>('landing');
  const [currentContract, setCurrentContract] = useState<Contract | null>(null);
  const [analysis, setAnalysis] = useState<ContractAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState({ stage: '', percent: 0 });
  
  const { aiConfig } = useContractStore();
  const uploadRef = useRef<HTMLDivElement>(null);

  const handleGetStarted = () => {
    setAppState('upload');
    setTimeout(() => {
      uploadRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleFileSelect = async (contract: Contract) => {
    setCurrentContract(contract);
    setError(null);
    
    if (!aiConfig.apiKey) {
      setError('Please enter your API key to analyze contracts.');
      return;
    }

    setAppState('analyzing');
    setProgress({ stage: 'Extracting text from document...', percent: 10 });

    try {
      // Step 1: Parse the document
      const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
      const file = fileInput?.files?.[0];
      
      if (!file) {
        throw new Error('No file selected');
      }

      const formData = new FormData();
      formData.append('file', file);

      setProgress({ stage: 'Parsing document...', percent: 25 });
      
      const parseResponse = await fetch('/api/parse', {
        method: 'POST',
        body: formData,
      });

      if (!parseResponse.ok) {
        const parseError = await parseResponse.json();
        throw new Error(parseError.error || 'Failed to parse document');
      }

      const parseData = await parseResponse.json();
      setProgress({ stage: 'AI is analyzing clauses...', percent: 50 });

      // Step 2: Analyze with AI
      const analyzeResponse = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contractText: parseData.text,
          provider: aiConfig.provider,
          model: aiConfig.model,
          apiKey: aiConfig.apiKey,
        }),
      });

      setProgress({ stage: 'Generating risk report...', percent: 80 });

      if (!analyzeResponse.ok) {
        const analyzeError = await analyzeResponse.json();
        throw new Error(analyzeError.error || 'Analysis failed');
      }

      const analyzeData = await analyzeResponse.json();
      
      setProgress({ stage: 'Complete!', percent: 100 });

      // Build the full analysis object
      const fullAnalysis: ContractAnalysis = {
        id: contract.id,
        fileName: contract.fileName,
        uploadedAt: contract.uploadedAt,
        analyzedAt: new Date(),
        overallRiskScore: analyzeData.analysis.overallRiskScore,
        riskLevel: analyzeData.analysis.riskLevel,
        summary: analyzeData.analysis.summary,
        clauses: analyzeData.analysis.clauses,
        renewalDate: analyzeData.analysis.renewalDate ? new Date(analyzeData.analysis.renewalDate) : undefined,
        expirationDate: analyzeData.analysis.expirationDate ? new Date(analyzeData.analysis.expirationDate) : undefined,
        parties: analyzeData.analysis.parties,
        contractType: analyzeData.analysis.contractType,
        totalPages: 1,
        modelUsed: aiConfig.model,
      };

      setAnalysis(fullAnalysis);
      setAppState('results');

    } catch (err) {
      console.error('Analysis error:', err);
      setError(err instanceof Error ? err.message : 'An error occurred');
      setAppState('upload');
    }
  };

  const handleNewAnalysis = () => {
    setCurrentContract(null);
    setAnalysis(null);
    setError(null);
    setAppState('upload');
  };

  const handleBack = () => {
    setAppState('landing');
    setCurrentContract(null);
    setError(null);
  };

  return (
    <main className="min-h-screen bg-[var(--background)]">
      <Navbar />

      <AnimatePresence mode="wait">
        {appState === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Hero onGetStarted={handleGetStarted} />
            <FeaturesSection />
            <HowItWorksSection />
            <Footer />
          </motion.div>
        )}

        {appState === 'upload' && (
          <motion.div
            key="upload"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="min-h-screen pt-24 pb-12 px-4"
            ref={uploadRef}
          >
            <div className="max-w-4xl mx-auto">
              <button
                onClick={handleBack}
                className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to home
              </button>

              <div className="text-center mb-12">
                <h1 
                  className="text-4xl font-bold text-white mb-4"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Analyze Your Contract
                </h1>
                <p className="text-gray-400">
                  Upload your contract and let AI identify risky clauses
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-[var(--gold)]" />
                    Upload Contract
                  </h3>
                  <FileUpload 
                    onFileSelect={handleFileSelect}
                    isProcessing={false}
                  />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <Brain className="w-5 h-5 text-[var(--gold)]" />
                    AI Model Settings
                  </h3>
                  <ModelSelector />
                </div>
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-3"
                >
                  <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-red-400 font-medium">Analysis Error</p>
                    <p className="text-red-400/80 text-sm">{error}</p>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}

        {appState === 'analyzing' && (
          <motion.div
            key="analyzing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen flex items-center justify-center px-4"
          >
            <div className="text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="w-20 h-20 rounded-full border-4 border-[var(--slate-border)] border-t-[var(--gold)] mx-auto mb-8"
              />
              
              <h2 className="text-2xl font-bold text-white mb-2">
                Analyzing Contract
              </h2>
              <p className="text-gray-400 mb-8">{progress.stage}</p>

              <div className="w-80 mx-auto">
                <div className="h-2 bg-[var(--slate)] rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[var(--gold)] to-[var(--gold-light)]"
                    initial={{ width: '0%' }}
                    animate={{ width: `${progress.percent}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
                <p className="text-sm text-gray-500 mt-2">{progress.percent}% complete</p>
              </div>
            </div>
          </motion.div>
        )}

        {appState === 'results' && analysis && (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="min-h-screen pt-24 pb-12 px-4"
          >
            <AnalysisResults 
              analysis={analysis} 
              onNewAnalysis={handleNewAnalysis}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

function FeaturesSection() {
  const features = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Risk Detection Engine',
      description: 'Our AI scans for 15+ categories of risky clauses including auto-renewals, liability traps, IP transfers, and non-compete restrictions.',
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: 'Plain English Explanations',
      description: 'No legal jargon. Every flagged clause comes with a clear explanation of what it means and why it matters to your business.',
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: 'Counter-Proposal Generator',
      description: 'Get AI-suggested replacement language that protects your interests while remaining reasonable and negotiable.',
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: 'Renewal Tracking',
      description: 'Never miss a renewal deadline again. Track contract expirations and get alerts before auto-renewal kicks in.',
    },
  ];

  return (
    <section id="features" className="py-24 px-4 bg-[var(--slate)]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Powerful <span className="text-gradient">Protection</span> Features
          </motion.h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Everything you need to understand and negotiate contracts with confidence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-[var(--background)] border border-[var(--slate-border)] card-hover"
            >
              <div className="w-16 h-16 rounded-2xl bg-[var(--gold)]/10 flex items-center justify-center mb-6 text-[var(--gold)]">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    {
      number: '01',
      title: 'Upload Your Contract',
      description: 'Drag & drop your PDF or DOCX file. We support contracts up to 100 pages.',
    },
    {
      number: '02',
      title: 'AI Analyzes Every Clause',
      description: 'Our AI reads the entire document and identifies potentially risky terms.',
    },
    {
      number: '03',
      title: 'Review Flagged Risks',
      description: 'See each risky clause with explanations and suggested counter-proposals.',
    },
    {
      number: '04',
      title: 'Negotiate with Confidence',
      description: 'Use our counter-proposals to negotiate better terms with the other party.',
    },
  ];

  return (
    <section id="how-it-works" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            How It <span className="text-gradient">Works</span>
          </motion.h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            From upload to protection in under 60 seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative p-6 rounded-2xl bg-[var(--slate)] border border-[var(--slate-border)]"
            >
              <span className="text-5xl font-bold text-[var(--gold)]/20">{step.number}</span>
              <h3 className="text-lg font-semibold text-white mt-4 mb-2">{step.title}</h3>
              <p className="text-gray-400 text-sm">{step.description}</p>
              
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-[var(--gold)]/30" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 px-4 border-t border-[var(--slate-border)]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--gold)] to-[var(--gold-dark)] flex items-center justify-center">
            <Shield className="w-5 h-5 text-[var(--background)]" />
          </div>
          <span 
            className="text-xl font-bold text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            ClauseGuard
          </span>
        </div>
        
        <p className="text-gray-500 text-sm">
          Built for the AI Agents Assemble Hackathon 2024
        </p>
        
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} ClauseGuard. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
