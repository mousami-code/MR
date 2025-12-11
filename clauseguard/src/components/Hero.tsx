'use client';

import { motion } from 'framer-motion';
import { Shield, Sparkles, Zap, Lock, ChevronRight } from 'lucide-react';

interface HeroProps {
  onGetStarted: () => void;
}

export default function Hero({ onGetStarted }: HeroProps) {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 bg-pattern overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--gold)]/5 rounded-full blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[var(--gold)]/3 rounded-full blur-3xl"
          animate={{
            x: [0, -30, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--gold)]/10 border border-[var(--gold)]/30 mb-8"
        >
          <Sparkles className="w-4 h-4 text-[var(--gold)]" />
          <span className="text-sm text-[var(--gold)] font-medium">
            AI-Powered Contract Protection
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold mb-6"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          <span className="text-white">Stop Signing</span>
          <br />
          <span className="text-gradient">Dangerous Contracts</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed"
        >
          Upload any contract. Our AI instantly identifies risky clauses, 
          explains them in plain English, and suggests fair counter-proposals.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <button
            onClick={onGetStarted}
            className="group flex items-center gap-2 px-8 py-4 rounded-xl btn-gold text-lg font-semibold"
          >
            <Shield className="w-5 h-5" />
            Analyze Your Contract
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <p className="text-sm text-gray-500">
            Free • No signup required • Your data stays private
          </p>
        </motion.div>

        {/* Feature cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <FeatureCard
            icon={<Zap className="w-6 h-6" />}
            title="Instant Analysis"
            description="Get results in seconds, not hours. Our AI scans every clause."
          />
          <FeatureCard
            icon={<Shield className="w-6 h-6" />}
            title="Risk Detection"
            description="Identify hidden auto-renewals, liability traps, and unfair terms."
          />
          <FeatureCard
            icon={<Lock className="w-6 h-6" />}
            title="100% Private"
            description="Your contracts never touch our servers. Runs entirely client-side."
          />
        </motion.div>
      </div>

      {/* Floating shield icon */}
      <motion.div
        className="absolute bottom-10 right-10 hidden lg:block"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[var(--gold)] to-[var(--gold-dark)] p-1 glow-gold-intense rotate-12">
          <div className="w-full h-full rounded-xl bg-[var(--background)] flex items-center justify-center">
            <Shield className="w-12 h-12 text-[var(--gold)] shield-icon" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function FeatureCard({ 
  icon, 
  title, 
  description 
}: { 
  icon: React.ReactNode; 
  title: string; 
  description: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="p-6 rounded-2xl bg-[var(--slate)]/50 border border-[var(--slate-border)] backdrop-blur-sm card-hover"
    >
      <div className="w-12 h-12 rounded-xl bg-[var(--gold)]/10 flex items-center justify-center mb-4 text-[var(--gold)]">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-gray-400 text-sm">{description}</p>
    </motion.div>
  );
}

