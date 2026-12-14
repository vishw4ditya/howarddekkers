import { useCallback, useMemo, useRef, useState } from 'react';
import { ROUTES, ROUTE_TITLES } from './config';
import { siteData } from './data/siteData';
import { useToast } from './hooks/useToast';
import { useViewportHeight } from './hooks/useViewportHeight';
import { AppShell } from './components/layout/AppShell';
import { ToastContainer } from './components/ui/ToastContainer';
import { CallConfirmSheet } from './components/sheets/CallConfirmSheet';
import { ContactFormSheet } from './components/sheets/ContactFormSheet';
import { VideoSheet } from './components/sheets/VideoSheet';
import { AboutScreen } from './screens/AboutScreen';
import { ChatScreen } from './screens/ChatScreen';
import { ContactScreen } from './screens/ContactScreen';
import { HomeScreen } from './screens/HomeScreen';
import { MenuScreen } from './screens/MenuScreen';
import { NotificationsScreen } from './screens/NotificationsScreen';
import { PodcastsScreen } from './screens/PodcastsScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { ProgramScreen } from './screens/ProgramScreen';
import { SplashScreen } from './screens/SplashScreen';
import { TestimonialsScreen } from './screens/TestimonialsScreen';
import { WebinarScreen } from './screens/WebinarScreen';

const DEFAULT_USER_PROFILE = {
  firstName: 'Michael',
  lastName: 'Miller',
  email: 'michael.miller@example.com',
  mobile: '',
};

const INITIAL_CHAT_MESSAGES = [
  {
    id: 'admin-welcome',
    sender: 'admin',
    text: `${siteData.contact.heading} ${siteData.contact.subheading}`,
    time: 'Now',
  },
];

function formatNowTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function buildAdminReply(messageText) {
  const q = messageText.toLowerCase();
  if (q.includes('webinar') || q.includes('training')) {
    return `${siteData.webinar.title} ${siteData.webinar.description}`;
  }
  if (q.includes('program') || q.includes('course')) {
    return `${siteData.program.subtitle} — ${siteData.program.points[0]} You can tap Program on Home or use Contact Form to ${siteData.program.ctaLabel}`;
  }
  if (q.includes('zoom') || q.includes('call') || q.includes('book') || q.includes('schedule')) {
    return `${siteData.contact.zoomCard.title}: ${siteData.contact.zoomCard.description} Call ${siteData.contact.phone} or tap Contact Form above.`;
  }
  return `Thanks for reaching out! You can also connect directly via ${siteData.contact.email} or call ${siteData.contact.phone}.`;
}

// Root application managing state-based routing, local user request state, sheets, and toasts.
export default function App() {
  useViewportHeight();
  const mainRef = useRef(null);
  const { toasts, showToast, dismissToast } = useToast();

  const [history, setHistory] = useState([ROUTES.SPLASH]);
  const [userProfile, setUserProfile] = useState(DEFAULT_USER_PROFILE);
  const [chatMessages, setChatMessages] = useState(INITIAL_CHAT_MESSAGES);
  const [notifications, setNotifications] = useState(siteData.notifications);
  const chatTimersRef = useRef([]);

  // Sheet states
  const [contactSheetTitle, setContactSheetTitle] = useState(null);
  const [callSheetOpen, setCallSheetOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState(null);

  const guestName = `${userProfile.firstName} ${userProfile.lastName}`.trim();
  const currentRoute = history[history.length - 1];
  const anySheetOpen = Boolean(contactSheetTitle || callSheetOpen || activeVideo);

  const unreadCount = useMemo(
    () => notifications.filter((n) => n.unread).length,
    [notifications]
  );

  const scrollToTop = useCallback(() => {
    if (mainRef.current) {
      mainRef.current.scrollTop = 0;
    }
  }, []);

  const navigate = useCallback(
    (nextRoute) => {
      setHistory((prev) => {
        if (prev[prev.length - 1] === nextRoute) return prev;
        return [...prev, nextRoute];
      });
      scrollToTop();
    },
    [scrollToTop]
  );

  const goBack = useCallback(() => {
    setHistory((prev) => {
      if (prev.length <= 1) return [ROUTES.HOME];
      const next = prev.slice(0, -1);
      return next[next.length - 1] === ROUTES.SPLASH ? [ROUTES.HOME] : next;
    });
    scrollToTop();
  }, [scrollToTop]);

  const handleFormSubmit = useCallback(
    (data) => {
      setUserProfile({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        mobile: data.mobile,
      });
      const time = formatNowTime();
      const requestId = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setChatMessages((prev) => [
        ...prev,
        {
          id: `req-${requestId}`,
          sender: 'user',
          text: data.message,
          meta: `${data.firstName} ${data.lastName} · ${data.email} · ${data.mobile}`,
          time,
        },
        {
          id: `reply-${requestId}`,
          sender: 'admin',
          text: `Thank you, ${data.firstName}. Your request has been received. You can also reach Howard at ${siteData.contact.email} or ${siteData.contact.phone}.`,
          time,
        },
      ]);
      showToast({
        message: 'Your request has been saved.',
        variant: 'success',
      });
    },
    [showToast]
  );

  const handleSendChatMessage = useCallback((rawText) => {
    const text = rawText.trim();
    if (!text) return;
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const time = formatNowTime();
    setChatMessages((prev) => [
      ...prev,
      { id: `user-${id}`, sender: 'user', text, time },
    ]);
    const timer = setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        {
          id: `admin-${id}`,
          sender: 'admin',
          text: buildAdminReply(text),
          time: formatNowTime(),
        },
      ]);
    }, 450);
    chatTimersRef.current.push(timer);
  }, []);

  const handleMarkAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
    showToast({ message: 'All notifications marked as read.' });
  }, [showToast]);

  const handleSelectNotification = useCallback(
    (item) => {
      setNotifications((prev) =>
        prev.map((n) => (n.id === item.id ? { ...n, unread: false } : n))
      );
      if (item.route) {
        navigate(item.route);
      }
    },
    [navigate]
  );

  const handleLogout = useCallback(() => {
    chatTimersRef.current.forEach((t) => clearTimeout(t));
    chatTimersRef.current = [];
    setUserProfile(DEFAULT_USER_PROFILE);
    setChatMessages(INITIAL_CHAT_MESSAGES);
    setHistory([ROUTES.SPLASH]);
    scrollToTop();
    showToast({ message: 'Logged out.' });
  }, [scrollToTop, showToast]);

  const showHeader = currentRoute !== ROUTES.SPLASH;
  const showBack = currentRoute !== ROUTES.HOME;
  const showBottomNav = currentRoute !== ROUTES.SPLASH && !anySheetOpen;

  const renderScreen = () => {
    switch (currentRoute) {
      case ROUTES.SPLASH:
        return <SplashScreen onEnter={() => navigate(ROUTES.HOME)} />;
      case ROUTES.HOME:
        return (
          <HomeScreen
            guestName={guestName}
            onNavigate={navigate}
            onOpenZoomSheet={() => setContactSheetTitle(siteData.contact.zoomCard.title)}
            onOpenCallSheet={() => setCallSheetOpen(true)}
            onOpenVideoSheet={(podcast) => setActiveVideo(podcast)}
          />
        );
      case ROUTES.ABOUT:
        return (
          <AboutScreen
            onOpenContactSheet={() => setContactSheetTitle(siteData.contactForm.heading)}
          />
        );
      case ROUTES.PROGRAM:
        return (
          <ProgramScreen
            onOpenContactSheet={() => setContactSheetTitle(siteData.program.ctaLabel)}
          />
        );
      case ROUTES.WEBINAR:
        return (
          <WebinarScreen
            onOpenVideoSheet={(video) => setActiveVideo(video)}
            onOpenContactSheet={() => setContactSheetTitle(siteData.contact.zoomCard.title)}
          />
        );
      case ROUTES.TESTIMONIALS:
        return <TestimonialsScreen />;
      case ROUTES.PODCASTS:
        return <PodcastsScreen onOpenVideoSheet={(podcast) => setActiveVideo(podcast)} />;
      case ROUTES.CONTACT:
        return (
          <ContactScreen
            onOpenCallSheet={() => setCallSheetOpen(true)}
            onOpenZoomSheet={() => setContactSheetTitle(siteData.contact.zoomCard.title)}
            onNavigate={navigate}
          />
        );
      case ROUTES.CHAT:
        return (
          <ChatScreen
            messages={chatMessages}
            userName={guestName}
            onSendMessage={handleSendChatMessage}
          />
        );
      case ROUTES.MENU:
        return <MenuScreen onNavigate={navigate} />;
      case ROUTES.NOTIFICATIONS:
        return (
          <NotificationsScreen
            notifications={notifications}
            onMarkAllRead={handleMarkAllRead}
            onSelectNotification={handleSelectNotification}
          />
        );
      case ROUTES.PROFILE:
        return (
          <ProfileScreen
            userProfile={userProfile}
            onEditDetails={() => setContactSheetTitle(siteData.contactForm.heading)}
            onLogout={handleLogout}
          />
        );
      default:
        return (
          <HomeScreen
            guestName={guestName}
            onNavigate={navigate}
            onOpenZoomSheet={() => setContactSheetTitle(siteData.contact.zoomCard.title)}
            onOpenCallSheet={() => setCallSheetOpen(true)}
            onOpenVideoSheet={(podcast) => setActiveVideo(podcast)}
          />
        );
    }
  };

  return (
    <AppShell
      routeKey={currentRoute}
      headerTitle={ROUTE_TITLES[currentRoute] || siteData.brand.name}
      showHeader={showHeader}
      showBack={showBack}
      guestName={guestName}
      showBottomNav={showBottomNav}
      activeTab={currentRoute}
      unreadCount={unreadCount}
      onBack={goBack}
      onNavigate={navigate}
      onOpenNotifications={() => navigate(ROUTES.NOTIFICATIONS)}
      onOpenProfile={() => navigate(ROUTES.PROFILE)}
      mainRef={mainRef}
    >
      {renderScreen()}

      <ContactFormSheet
        isOpen={Boolean(contactSheetTitle)}
        title={contactSheetTitle}
        onClose={() => setContactSheetTitle(null)}
        onSubmit={handleFormSubmit}
      />

      <CallConfirmSheet
        isOpen={callSheetOpen}
        onClose={() => setCallSheetOpen(false)}
      />

      <VideoSheet
        video={activeVideo}
        onClose={() => setActiveVideo(null)}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </AppShell>
  );
}
