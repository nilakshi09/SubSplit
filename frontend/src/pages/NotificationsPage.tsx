import { useEffect } from 'react';
import { AppHeader } from '../components/layout/AppHeader';
import { NotificationList } from '../components/notifications/NotificationList';
import { useNotifications } from '../hooks/useNotifications';
import { PageWrapper } from '../components/layout/PageWrapper';

export function NotificationsPage() {
  const { fetchNotifications } = useNotifications();

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  return (
    <PageWrapper>
      <div className="min-h-screen app-bg">
        <AppHeader />
        <main className="mx-auto max-w-3xl px-6 pb-24 pt-8 md:pb-12">
          <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-2 shadow-[0_1px_2px_rgba(16,24,40,0.04)] sm:p-4">
            <NotificationList />
          </div>
        </main>
      </div>
    </PageWrapper>
  );
}
