// App configuration: routes, layout breakpoints, and timing constants.

export const ROUTES = {
  SPLASH: 'splash',
  HOME: 'home',
  ABOUT: 'about',
  PROGRAM: 'program',
  PROGRAMS: 'programs',
  WEBINAR: 'webinar',
  TESTIMONIALS: 'testimonials',
  PODCASTS: 'podcasts',
  CONTACT: 'contact',
  CHAT: 'chat',
  MENU: 'menu',
  NOTIFICATIONS: 'notifications',
  PROFILE: 'profile',
  PLANNER: 'planner',
  FAQS: 'faqs',
  LOGIN: 'login',
  REGISTER: 'register',
};

export const ROUTE_TITLES = {
  [ROUTES.SPLASH]: 'Howard Dekkers',
  [ROUTES.HOME]: 'Home',
  [ROUTES.ABOUT]: 'About Howard',
  [ROUTES.PROGRAM]: 'Program',
  [ROUTES.PROGRAMS]: 'Programs',
  [ROUTES.WEBINAR]: 'Free Webinar',
  [ROUTES.TESTIMONIALS]: 'Testimonials',
  [ROUTES.PODCASTS]: 'Interviews',
  [ROUTES.CONTACT]: 'Contact',
  [ROUTES.CHAT]: "Let's talk",
  [ROUTES.MENU]: 'Menu',
  [ROUTES.NOTIFICATIONS]: 'Notifications',
  [ROUTES.PROFILE]: 'Profile',
  [ROUTES.PLANNER]: 'Freedom Planner',
  [ROUTES.FAQS]: 'FAQs',
  [ROUTES.LOGIN]: 'Log in',
  [ROUTES.REGISTER]: 'Register',
};

export const DESKTOP_FRAME = {
  WIDTH: 390,
  HEIGHT: 844,
  BEZEL_VERTICAL: 54,
  MAX_SCALE: 0.88,
  VERTICAL_PADDING: 40,
};

export const BREAKPOINTS = {
  TABLET: 768,
  DESKTOP: 1025,
};

export const TOAST_DURATION_MS = 3800;
