'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  AlertTriangle, 
  ChevronDown, 
  Copy, 
  Check,
  Shield,
  FileText,
  Lightbulb,
  TrendingDown
} from 'lucide-react';
import { RiskyClause, RiskLevel } from '@/types';

interface RiskCardProps {
  clause: RiskyClause;
  index: number;
}

const RISK_CONFIG: Record<RiskLevel, { 
  color: string; 
  bgColor: string; 
  borderColor: string;
  label: string;
  icon: React.ReactNode;
}> = {
  critical: {
    color: 'text-red-400',
    bgColor: 'bg-red-500/10',
    borderColor: 'border-red-500/30',
    label: 'CRITICAL',
    icon: <AlertTriangle className="w-4 h-4" />,
  },
  high: {
    color: 'text-orange-400',
    bgColor: 'bg-orange-500/10',
    borderColor: 'border-orange-500/30',
    label: 'HIGH RISK',
    icon: <AlertTriangle className="w-4 h-4" />,
  },
  medium: {
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-500/10',
    borderColor: 'border-yellow-500/30',
    label: 'MEDIUM',
    icon: <Shield className="w-4 h-4" />,
  },
  low: {
    color: 'text-green-400',
    bgColor: 'bg-green-500/10',
    borderColor: 'border-green-500/30',
    label: 'LOW',
    icon: <Check className="w-4 h-4" />,
  },
};

const CATEGORY_LABELS: Record<string, string> = {
  'auto-renewal': 'Auto-Renewal',
  'termination': 'Termination',
  'liability': 'Liability',
  'indemnification': 'Indemnification',
  'intellectual-property': 'IP Rights',
  'confidentiality': 'Confidentiality',
  'payment-terms': 'Payment Terms',
  'penalty': 'Penalties',
  'non-compete': 'Non-Compete',
  'jurisdiction': 'Jurisdiction',
  'force-majeure': 'Force Majeure',
  'data-privacy': 'Data Privacy',
  'warranty': 'Warranty',
  'limitation-of-liability': 'Liability Cap',
  'assignment': 'Assignment',
  'other': 'Other',
};

export default function RiskCard({ clause, index }: RiskCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const risk = RISK_CONFIG[clause.riskLevel];

  const copyCounterProposal = async () => {
    await navigator.clipboard.writeText(clause.counterProposal);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`
        rounded-2xl border overflow-hidden card-hover
        ${risk.bgColor} ${risk.borderColor}
      `}
    >
      {/* Header - Always Visible */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-5 flex items-start justify-between text-left"
      >
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className={`
              inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold
              ${risk.bgColor} ${risk.color}
            `}>
              {risk.icon}
              {risk.label}
            </span>
            <span className="text-xs text-gray-500 px-2 py-1 rounded-full bg-[var(--slate-light)]">
              {CATEGORY_LABELS[clause.category] || clause.category}
            </span>
          </div>
          
          <p className="text-white font-medium line-clamp-2">
            &ldquo;{clause.text.slice(0, 150)}...&rdquo;
          </p>
        </div>

        <ChevronDown 
          className={`
            w-5 h-5 text-gray-400 ml-4 flex-shrink-0 transition-transform
            ${isExpanded ? 'rotate-180' : ''}
          `}
        />
      </button>

      {/* Expanded Content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 space-y-4 border-t border-white/5">
              {/* Full Clause Text */}
              <div className="pt-4">
                <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                  <FileText className="w-4 h-4" />
                  <span>Original Clause</span>
                </div>
                <div className="p-4 rounded-xl bg-[var(--slate)] border border-[var(--slate-border)]">
                  <p className="text-gray-300 text-sm leading-relaxed italic">
                    &ldquo;{clause.text}&rdquo;
                  </p>
                </div>
              </div>

              {/* Risk Explanation */}
              <div>
                <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Why This Is Risky</span>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {clause.explanation}
                </p>
              </div>

              {/* Business Impact */}
              <div>
                <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                  <TrendingDown className="w-4 h-4" />
                  <span>Business Impact</span>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {clause.businessImpact}
                </p>
              </div>

              {/* Counter-Proposal */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 text-sm text-[var(--gold)]">
                    <Lightbulb className="w-4 h-4" />
                    <span>Suggested Counter-Proposal</span>
                  </div>
                  <button
                    onClick={copyCounterProposal}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--gold)]/10 text-[var(--gold)] text-xs font-medium hover:bg-[var(--gold)]/20 transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <div className="p-4 rounded-xl bg-[var(--gold)]/5 border border-[var(--gold)]/20">
                  <p className="text-[var(--gold-light)] text-sm leading-relaxed">
                    &ldquo;{clause.counterProposal}&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

