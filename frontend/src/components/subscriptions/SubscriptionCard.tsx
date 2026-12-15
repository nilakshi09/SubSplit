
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
    semi_annual: 'Every 6 months',
    unknown: 'Monthly',
    weekly: 'Weekly',
  };
  return map[frequency?.toLowerCase()] || frequency;
}

function frequencySuffix(frequency: string): string {
  const map: Record<string, string> = { annual: 'per year', yearly: 'per year', quarterly: 'per quarter', semi_annual: 'per 6 months', weekly: 'per week' };
  return map[frequency?.toLowerCase()] || 'per month';
}

function formatDate(dateStr: string | null): string {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

// Premium SVG logos for popular services
const SERVICE_LOGOS: Record<string, { svg: string; bg: string }> = {
  'Netflix': {
    bg: '#E50914',
    svg: `<svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
      <path d="M5.398 0v.006c3.028 8.556 5.37 15.175 8.348 23.596 2.344.058 4.85.398 6.854.398-2.977-8.152-5.059-13.947-8.294-23.99-2.344-.06-4.507-.01-6.908-.01zm6.306 0c2.978 8.052 5.017 13.876 8.273 23.99H24c-3.25-9.152-5.28-15.01-8.4-23.99H11.7zm-9.298.01c-.029 9.5-.017 18.62-.017 23.99h6.61V0H2.402z"/>
    </svg>`
  },
  'Spotify': {
    bg: '#1DB954',
    svg: `<svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
    </svg>`
  },
  'YouTube Premium': {
    bg: '#FF0000',
    svg: `<svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
      <path d="M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/>
    </svg>`
  },
  'Amazon Prime': {
    bg: '#00A8E1',
    svg: `<svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
      <path d="M13.958 10.09c0 1.232.029 2.256-.591 3.351-.502.891-1.301 1.438-2.186 1.438-1.214 0-1.922-.924-1.922-2.292 0-2.692 2.415-3.182 4.699-3.182v.685zm3.186 7.705c-.209.189-.512.201-.745.074-1.052-.872-1.238-1.276-1.814-2.106-1.734 1.767-2.962 2.297-5.209 2.297-2.66 0-4.731-1.641-4.731-4.925 0-2.565 1.391-4.309 3.37-5.164 1.715-.754 4.11-.891 5.942-1.095v-.41c0-.753.06-1.642-.384-2.294-.384-.578-1.124-.816-1.774-.816-1.205 0-2.277.618-2.54 1.897-.054.285-.261.567-.549.582l-3.061-.333c-.259-.056-.548-.266-.472-.66C5.973 2.43 8.884 1.5 11.505 1.5c1.339 0 3.088.356 4.144 1.37 1.339 1.251 1.209 2.921 1.209 4.739v4.293c0 1.291.534 1.857 1.036 2.554.178.249.217.546-.009.73l-2.741 2.609zm3.513 1.786c-3.432 2.832-8.41 4.337-12.698 4.337-6.008 0-11.41-2.22-15.498-5.915-.321-.29-.033-.685.352-.46 4.413 2.567 9.871 4.113 15.504 4.113 3.801 0 7.981-.789 11.831-2.42.581-.248 1.067.381.509.345zm1.44-2.588c-.437-.561-2.897-.265-4.003-.134-.336.041-.387-.252-.085-.463 1.959-1.375 5.175-.979 5.552-.519.376.464-.098 3.681-1.937 5.215-.283.236-.55.11-.425-.2.414-1.031 1.342-3.341.898-3.899z"/>
    </svg>`
  },
  'ChatGPT Plus': {
    bg: '#10a37f',
    svg: `<svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.843-3.369 2.02-1.168a.076.076 0 0 1 .071 0l4.83 2.786a4.494 4.494 0 0 1-.676 8.105v-5.683a.79.79 0 0 0-.402-.671zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5z"/>
    </svg>`
  },
  'Apple/iCloud': {
    bg: '#555555',
    svg: `<svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/>
    </svg>`
  },
  'Microsoft 365': {
    bg: '#D83B01',
    svg: `<svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 0h11.377v11.372H0zm12.623 0H24v11.372H12.623zM0 12.623h11.377V24H0zm12.623 0H24V24H12.623z"/>
    </svg>`
  },
  'Notion': {
    bg: '#191919',
    svg: `<svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
      <path d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z"/>
    </svg>`
  },
  'Figma': {
    bg: '#F24E1E',
    svg: `<svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
      <path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.026-4.49 4.515-4.49c2.489 0 4.515 2.014 4.515 4.49S10.661 24 8.172 24zm0-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.019 3.019 3.019c1.665 0 3.019-1.355 3.019-3.019s-1.354-3.019-3.019-3.019zm7.856-0.471c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49 4.49 2.014 4.49 4.49-2.014 4.49-4.49 4.49zm0-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019 3.019-1.355 3.019-3.019-1.354-3.019-3.019-3.019z"/>
    </svg>`
  },
  'Zoom': {
    bg: '#2D8CFF',
    svg: `<svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 12c0 6.627-5.373 12-12 12S0 18.627 0 12 5.373 0 12 0s12 5.373 12 12zm-6.465-3.294c-.37 0-2.94 1.822-2.94 1.822V8.706c0-.37-.3-.67-.67-.67H6.818c-.37 0-.67.3-.67.67v6.606c0 .37.3.67.67.67h7.107c.37 0 .67-.3.67-.67v-1.822s2.57 1.822 2.94 1.822c.148 0 .265-.117.265-.265V9.012c0-.148-.117-.306-.265-.306z"/>
    </svg>`
  },
  'Slack': {
    bg: '#4A154B',
    svg: `<svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
      <path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zm1.271 0a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zm0 1.271a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zm10.122 2.521a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zm-1.268 0a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zm-2.523 10.122a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zm0-1.268a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z"/>
    </svg>`
  },
  'GitHub': {
    bg: '#24292e',
    svg: `<svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
    </svg>`
  },
  'LinkedIn Premium': {
    bg: '#0077B5',
    svg: `<svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>`
  },
  'Dropbox': {
    bg: '#0061FF',
    svg: `<svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 1.8L0 5.4l6 3.6 6-3.6L6 1.8zm12 0l-6 3.6 6 3.6 6-3.6-6-3.6zM0 12.6l6 3.6 6-3.6-6-3.6-6 3.6zm18-3.6l-6 3.6 6 3.6 6-3.6-6-3.6zM6 17.4l6 3.6 6-3.6-6-3.6-6 3.6z"/>
    </svg>`
  },
};

export function getServiceLogo(serviceName: string) {
  if (SERVICE_LOGOS[serviceName]) return SERVICE_LOGOS[serviceName];
  const key = Object.keys(SERVICE_LOGOS).find(k =>
    serviceName.toLowerCase().includes(k.toLowerCase()) ||
    k.toLowerCase().includes(serviceName.toLowerCase())
  );
  if (key) return SERVICE_LOGOS[key];
  return {
    bg: 'linear-gradient(135deg, #4ADE80 0%, #22c55e 100%)',
    svg: null as string | null
  };
}

export function SubscriptionCard({ subscription, mode, onConfirm, onDismiss }: SubscriptionCardProps) {
  const { id, service_name, amount, currency, frequency, confidence, last_charged_at, next_expected } =
    subscription;
  const logo = getServiceLogo(service_name);
  const pct = Math.round((confidence ?? 0) * 100);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="group relative h-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-[#4ADE80]/40 hover:shadow-[0_18px_40px_-18px_rgba(34,197,94,0.35)]"
    >
      <span className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#4ADE80] via-[#22c55e] to-[#4ADE80] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Top row: logo + name + amount */}
      <div className="relative flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3.5">
          <div
            className="flex h-12 w-12 flex-shrink-0 items-center justify-center overflow-hidden rounded-2xl shadow-md transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
            style={{ background: logo.bg }}
          >
            {logo.svg ? (
              <div className="h-7 w-7" dangerouslySetInnerHTML={{ __html: logo.svg }} />
            ) : (
              <span className="text-lg font-bold text-white">{service_name.charAt(0).toUpperCase()}</span>
            )}
          </div>
          <div className="min-w-0">
            <h3 className="truncate text-[15px] font-semibold tracking-tight text-[#2D3748]">{service_name}</h3>
            <span className="mt-1 inline-block rounded-full bg-[#F0FDF4] px-2 py-0.5 text-[11px] font-medium text-[#16a34a] ring-1 ring-[#BBF7D0]">
              {formatFrequency(frequency)}
            </span>
          </div>
        </div>
        <div className="flex-shrink-0 text-right">
          <span className="block text-lg font-bold tracking-tight text-[#2D3748] tabular-nums">
            {formatCurrency(Number(amount), currency)}
          </span>
          <span className="text-[11px] text-[#A0AEC0]">{frequencySuffix(frequency)}</span>
        </div>
      </div>

      {/* Pending mode: confidence + actions */}
      {mode === 'pending' && (
        <div className="relative mt-4 space-y-3 border-t border-[#EEF2F0] pt-4">
          <div className="flex items-center gap-2">
            <span className="w-20 flex-shrink-0 text-[11px] font-medium text-[#718096]">Confidence</span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#F0F2F0]">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className={`h-full rounded-full ${
                  confidence >= 0.8 ? 'bg-[#4ADE80]' : confidence >= 0.5 ? 'bg-amber-400' : 'bg-red-400'
                }`}
              />
            </div>
            <span className="w-8 text-right text-[11px] font-medium text-[#718096] tabular-nums">{pct}%</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onConfirm?.(id);
              }}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#4ADE80] to-[#22c55e] px-3 py-2 text-xs font-semibold text-white shadow-sm shadow-[#4ADE80]/30 transition-all hover:shadow-md hover:shadow-[#4ADE80]/40 active:scale-[0.98]"
            >
              <Check className="h-3.5 w-3.5" />
              Confirm
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDismiss?.(id);
              }}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-semibold text-[#718096] transition-all hover:border-red-200 hover:bg-red-50 hover:text-red-500 active:scale-[0.98]"
            >
              <X className="h-3.5 w-3.5" />
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Active mode: dates */}
      {mode === 'active' && (
        <div className="relative mt-4 flex flex-wrap items-center gap-2 border-t border-[#EEF2F0] pt-4 text-[11px] font-medium text-[#718096]">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F9F7] px-2.5 py-1 ring-1 ring-[#E2E8F0]">
            <Calendar className="h-3 w-3 text-[#16a34a]" />
            {last_charged_at ? `Last charged ${formatDate(last_charged_at)}` : 'Not charged yet'}
          </span>
          {next_expected && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F9F7] px-2.5 py-1 ring-1 ring-[#E2E8F0]">
              <RefreshCw className="h-3 w-3 text-[#16a34a]" />
              Next {formatDate(next_expected)}
            </span>
          )}
        </div>
      )}
    </motion.div>
  );
}
