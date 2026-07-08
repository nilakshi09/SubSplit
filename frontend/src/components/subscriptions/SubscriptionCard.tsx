import React from 'react';
import { motion } from 'framer-motion';
import { Check, X, Calendar, RefreshCw } from 'lucide-react';
import type { Subscription } from '../../stores/subscriptionStore';

interface SubscriptionCardProps {
  subscription: Subscription;
  mode: 'pending' | 'active';
  onConfirm?: (id: string) => void;
  onDismiss?: (id: string) => void;
}

function formatCurrency(amount: number, currency: string): string {
  const symbols: Record<string, string> = {
    INR: '₹',
    USD: '$',
    EUR: '€',
    GBP: '£',
  };
  const symbol = symbols[currency.toUpperCase()] || currency + ' ';
  return `${symbol}${amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function formatFrequency(frequency: string): string {
  const map: Record<string, string> = {
    monthly: 'Monthly',
    annual: 'Yearly',
    yearly: 'Yearly',
    quarterly: 'Every 3 months',
    weekly: 'Weekly',
  };
  return map[frequency.toLowerCase()] || frequency;
}

function formatDate(dateStr: string | null): string {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

const SERVICE_BRANDS: Record<string, {
  bg: string;
  letter: string;
  textColor: string;
  style?: React.CSSProperties;
}> = {
  'Netflix': {
    bg: 'linear-gradient(135deg, #E50914 0%, #B20710 100%)',
    letter: 'N',
    textColor: 'white',
    style: { fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: '20px' }
  },
  'Spotify': {
    bg: 'linear-gradient(135deg, #1DB954 0%, #158a3e 100%)',
    letter: 'S',
    textColor: 'white',
    style: { fontSize: '18px', fontWeight: '900' }
  },
  'YouTube Premium': {
    bg: 'linear-gradient(135deg, #FF0000 0%, #cc0000 100%)',
    letter: '▶',
    textColor: 'white',
    style: { fontSize: '16px' }
  },
  'Amazon Prime': {
    bg: 'linear-gradient(135deg, #00A8E1 0%, #0078A8 100%)',
    letter: 'a',
    textColor: 'white',
    style: { fontFamily: 'Georgia, serif', fontSize: '22px', fontWeight: '700' }
  },
  'ChatGPT Plus': {
    bg: 'linear-gradient(135deg, #10a37f 0%, #0d8a6c 100%)',
    letter: 'G',
    textColor: 'white',
    style: { fontSize: '18px', fontWeight: '700' }
  },
  'Apple/iCloud': {
    bg: 'linear-gradient(135deg, #555555 0%, #333333 100%)',
    letter: '',
    textColor: 'white',
    style: { fontSize: '20px' }
  },
  'Google One': {
    bg: 'linear-gradient(135deg, #4285F4 0%, #34A853 50%, #EA4335 100%)',
    letter: 'G',
    textColor: 'white',
    style: { fontSize: '18px', fontWeight: '700' }
  },
  'Microsoft 365': {
    bg: 'linear-gradient(135deg, #D83B01 0%, #EA4300 100%)',
    letter: 'M',
    textColor: 'white',
    style: { fontSize: '16px', fontWeight: '900' }
  },
  'Notion': {
    bg: 'linear-gradient(135deg, #191919 0%, #333 100%)',
    letter: 'N',
    textColor: 'white',
    style: { fontSize: '18px', fontWeight: '800' }
  },
  'Figma': {
    bg: 'linear-gradient(135deg, #F24E1E 0%, #A259FF 50%, #1ABCFE 100%)',
    letter: 'F',
    textColor: 'white',
    style: { fontSize: '18px', fontWeight: '800' }
  },
  'Adobe Creative Cloud': {
    bg: 'linear-gradient(135deg, #FF0000 0%, #CC0000 100%)',
    letter: 'Cc',
    textColor: 'white',
    style: { fontSize: '14px', fontWeight: '800', letterSpacing: '-1px' }
  },
  'Disney+': {
    bg: 'linear-gradient(135deg, #0B1929 0%, #1E3A8A 100%)',
    letter: 'D+',
    textColor: 'white',
    style: { fontSize: '13px', fontWeight: '900', letterSpacing: '-0.5px' }
  },
  'Hotstar': {
    bg: 'linear-gradient(135deg, #1B74E4 0%, #0D5BBF 100%)',
    letter: 'HS',
    textColor: 'white',
    style: { fontSize: '12px', fontWeight: '800' }
  },
  'Zoom': {
    bg: 'linear-gradient(135deg, #2D8CFF 0%, #1a6fd4 100%)',
    letter: 'Z',
    textColor: 'white',
    style: { fontSize: '20px', fontWeight: '800' }
  },
  'Slack': {
    bg: 'linear-gradient(135deg, #4A154B 0%, #611f69 100%)',
    letter: 'S',
    textColor: 'white',
    style: { fontSize: '18px', fontWeight: '800' }
  },
  'GitHub': {
    bg: 'linear-gradient(135deg, #24292e 0%, #1a1e22 100%)',
    letter: 'GH',
    textColor: 'white',
    style: { fontSize: '13px', fontWeight: '800' }
  },
  'LinkedIn Premium': {
    bg: 'linear-gradient(135deg, #0077B5 0%, #005983 100%)',
    letter: 'in',
    textColor: 'white',
    style: { fontSize: '16px', fontWeight: '900', fontStyle: 'italic' }
  },
  'Canva Pro': {
    bg: 'linear-gradient(135deg, #7D2AE8 0%, #5a1eb5 100%)',
    letter: 'C',
    textColor: 'white',
    style: { fontSize: '20px', fontWeight: '800' }
  },
  'Duolingo': {
    bg: 'linear-gradient(135deg, #58CC02 0%, #40a800 100%)',
    letter: 'D',
    textColor: 'white',
    style: { fontSize: '20px', fontWeight: '800' }
  },
  'Dropbox': {
    bg: 'linear-gradient(135deg, #0061FF 0%, #0047CC 100%)',
    letter: '⬡',
    textColor: 'white',
    style: { fontSize: '18px' }
  },
};

function getServiceBrand(serviceName: string) {
  // Direct match
  if (SERVICE_BRANDS[serviceName]) return SERVICE_BRANDS[serviceName];

  // Partial match
  const key = Object.keys(SERVICE_BRANDS).find(k =>
    serviceName.toLowerCase().includes(k.toLowerCase()) ||
    k.toLowerCase().includes(serviceName.toLowerCase())
  );
  if (key) return SERVICE_BRANDS[key];

  // Default: first letter with mint gradient
  return {
    bg: 'linear-gradient(135deg, #4ADE80 0%, #22c55e 100%)',
    letter: serviceName.charAt(0).toUpperCase(),
    textColor: 'white',
    style: { fontSize: '18px', fontWeight: '700' } as React.CSSProperties,
  };
}

export function SubscriptionCard({ subscription, mode, onConfirm, onDismiss }: SubscriptionCardProps) {
  const { id, service_name, amount, currency, frequency, confidence, last_charged_at, next_expected } =
    subscription;
  const brand = getServiceBrand(service_name);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
      transition={{ duration: 0.3, ease: [0, 0, 0.2, 1] }}
      className="sub-card p-4 group"
    >
      {/* Top row: icon + name + amount */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md"
            style={{ background: brand.bg }}
          >
            <span
              className="font-bold select-none"
              style={{
                color: brand.textColor,
                lineHeight: 1,
                ...brand.style
              }}
            >
              {brand.letter}
            </span>
          </div>
          <div className="min-w-0">
            <h3 className="text-[#2D3748] font-semibold text-sm truncate">{service_name}</h3>
            <span className="inline-block mt-0.5 text-[11px] font-medium text-[#16a34a] bg-[#F0FDF4] px-2 py-0.5 rounded-full">
              {formatFrequency(frequency)}
            </span>
          </div>
        </div>
        <span className="text-[#16a34a] font-bold text-lg flex-shrink-0 ml-3 tabular-nums">
          {formatCurrency(amount, currency)}
        </span>
      </div>

      {/* Pending mode: confidence + actions */}
      {mode === 'pending' && (
        <div className="space-y-3">
          {/* Confidence bar */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-[#718096] font-medium w-20 flex-shrink-0">
              Confidence
            </span>
            <div className="flex-1 h-1.5 bg-[#F0F2F0] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.round(confidence * 100)}%` }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className={`h-full rounded-full ${
                  confidence >= 0.8
                    ? 'bg-[#4ADE80]'
                    : confidence >= 0.5
                      ? 'bg-amber-400'
                      : 'bg-red-400'
                }`}
              />
            </div>
            <span className="text-[11px] text-[#718096] font-medium w-8 text-right">
              {Math.round(confidence * 100)}%
            </span>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 pt-1">
            <button
              onClick={() => onConfirm?.(id)}
              className="flex items-center gap-1.5 bg-[#4ADE80] hover:bg-[#22c55e] text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              Confirm
            </button>
            <button
              onClick={() => onDismiss?.(id)}
              className="flex items-center gap-1.5 bg-[#F7F7F5] border border-[#E2E8F0] hover:bg-[#F1F5F4] text-[#718096] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Active mode: dates */}
      {mode === 'active' && (
        <div className="flex items-center gap-4 text-[11px] text-[#718096]">
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            <span>Last: {formatDate(last_charged_at)}</span>
          </div>
          {next_expected && (
            <div className="flex items-center gap-1">
              <RefreshCw className="w-3 h-3" />
              <span>Next: {formatDate(next_expected)}</span>
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
}
