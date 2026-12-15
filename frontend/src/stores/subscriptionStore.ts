import { create } from 'zustand';
import { api } from '../lib/api';
import { useNotificationStore } from './notificationStore';

export interface Subscription {
  id: string;
  service_name: string;
  service_icon: string;
  amount: number;
  currency: string;
  frequency: string;
  status: 'pending' | 'active' | 'archived' | 'cancelled';
  confidence: number;
  last_charged_at: string | null;
  next_expected: string | null;
  charge_count: number;
  created_at: string;
}

export interface ScanResult {
  detected: number; // newly added to Pending Review
  alreadyTracked: number; // found in Gmail but already in the user's list
  totalProcessed: number;
  // New charges recorded for subscriptions the user already has (one per email)
  chargesRecorded: { serviceName: string; amount: number; currency: string }[];
}

export function scanResultMessage(result: ScanResult): string {
  const parts: string[] = [];
  const charges = result.chargesRecorded ?? [];

  if (charges.length > 0) {
    const names = charges.map((c) => c.serviceName).join(', ');
    parts.push(`${names} charge${charges.length !== 1 ? 's' : ''} recorded.`);
  }
  if (result.detected > 0) {
    parts.push(
      `Found ${result.detected} new subscription${result.detected !== 1 ? 's' : ''}! Review ${result.detected !== 1 ? 'them' : 'it'} in Pending Review.`,
    );
  }
  if (parts.length > 0) return parts.join(' ');

  if (result.alreadyTracked > 0) {
    return `No new charges — ${result.alreadyTracked} subscription${result.alreadyTracked !== 1 ? 's' : ''} already up to date.`;
  }
  return 'No subscription emails found.';
}

interface SubscriptionState {
  subscriptions: Subscription[];
  pending: Subscription[];
  isLoading: boolean;
  isScanning: boolean;
  fetchSubscriptions: () => Promise<void>;
  fetchPending: () => Promise<void>;
  scanInbox: () => Promise<ScanResult>;
  confirmSubscription: (id: string) => Promise<void>;
  dismissSubscription: (id: string) => Promise<void>;
}

export const useSubscriptionStore = create<SubscriptionState>((set, get) => ({
  subscriptions: [],
  pending: [],
  isLoading: false,
  isScanning: false,

  fetchSubscriptions: async () => {
    set({ isLoading: true });
    try {
      const data = await api.get<{ subscriptions: Subscription[] }>('/api/subscriptions');
      set({ subscriptions: data.subscriptions, isLoading: false });
    } catch {
      set({ isLoading: false });
    }
  },

  fetchPending: async () => {
    try {
      const data = await api.get<{ pending: Subscription[] }>('/api/subscriptions/pending');
      set({ pending: data.pending });
    } catch {
      // Silently fail — the UI will just show no pending items
    }
  },

  scanInbox: async () => {
    set({ isScanning: true });
    try {
      const data = await api.post<ScanResult>('/api/subscriptions/scan');
      // A recorded charge creates a notification — show it in the bell right away
      useNotificationStore.getState().fetchNotifications();
      await get().fetchPending();
      await get().fetchSubscriptions();
      set({ isScanning: false });
      return data;
    } catch {
      set({ isScanning: false });
      throw new Error('Scan failed');
    }
  },

  confirmSubscription: async (id: string) => {
    await api.post(`/api/subscriptions/${id}/confirm`);
    await get().fetchPending();
    await get().fetchSubscriptions();
  },

  dismissSubscription: async (id: string) => {
    await api.delete(`/api/subscriptions/${id}`);
    set((state) => ({ pending: state.pending.filter((p) => p.id !== id) }));
  },
}));
