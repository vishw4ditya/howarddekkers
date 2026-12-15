// App configuration: routes, layout breakpoints, and timing constants.

export const ROUTES = {
  SPLASH: 'splash',
  HOME: 'home',
  ABOUT: 'about',
  PROGRAM: 'program',
  WEBINAR: 'webinar',
  TESTIMONIALS: 'testimonials',
  PODCASTS: 'podcasts',
  CONTACT: 'contact',
  CHAT: 'chat',
  MENU: 'menu',
  NOTIFICATIONS: 'notifications',
  PROFILE: 'profile',
  LOGIN: 'login',
  REGISTER: 'register',
};

export const ROUTE_TITLES = {
  [ROUTES.SPLASH]: 'Howard Dekkers',
  [ROUTES.HOME]: 'Home',
  [ROUTES.ABOUT]: 'About Howard',
  [ROUTES.PROGRAM]: 'Program',
  [ROUTES.WEBINAR]: 'Free Webinar',
  [ROUTES.TESTIMONIALS]: 'Testimonials',
  [ROUTES.PODCASTS]: 'Interviews & Collaborations',
  [ROUTES.CONTACT]: 'Contact',
  [ROUTES.CHAT]: "Let's talk",
  [ROUTES.MENU]: 'Menu',
  [ROUTES.NOTIFICATIONS]: 'Notifications',
  [ROUTES.PROFILE]: 'Profile',
  [ROUTES.LOGIN]: 'Log in',
  [ROUTES.REGISTER]: 'Register',
};

export const DESKTOP_FRAME = {
  WIDTH: 390,
  HEIGHT: 844,
  MAX_SCALE: 0.88,
  VERTICAL_PADDING: 40,
};

export const BREAKPOINTS = {
  TABLET: 768,
  DESKTOP: 1025,
};

export const TOAST_DURATION_MS = 3800;
