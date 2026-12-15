// Single source of truth for all content from howarddekkers.com.
// All text, links, video IDs, image URLs, phone, and email are verbatim from the site.

export const siteData = {
  brand: {
    name: 'Howard Dekkers',
    tagline: 'School of Success',
    fullTitle: 'Howard Dekkers – School of Success',
    logoWhite: 'https://howarddekkers.com/wp-content/uploads/2021/05/Howard-White-Logo-1.png',
    copyright: '© 2026 Howard Dekkers',
  },

  contact: {
    heading: 'How Can I Help?',
    subheading: 'Get in touch and let Howard know what you need:',
    email: 'howard@howarddekkers.com',
    phone: '954-263-4972',
    phoneHref: 'tel:9542634972',
    emailHref: 'mailto:howard@howarddekkers.com',
    zoomCard: {
      title: 'Schedule a Zoom Call',
      description:
        'Request a call with Howard Dekkers to find more about how you can become financially free…',
      ctaLabel: 'Book a Call Now',
    },
    webinarCard: {
      title: 'Join Howard’s Free 1/2 Hour Training',
      description:
        'Are you looking for more information about Howard’s Webinar? Don’t waste any more time and join now here…',
      ctaLabel: 'Watch our Free Webinar',
    },
  },

  legalLinks: [
    {
      id: 'terms',
      label: 'Terms of Service',
      url: 'https://www.hd-sos.com/terms-of-service',
    },
    {
      id: 'privacy',
      label: 'Privacy Policy',
      url: 'https://www.hd-sos.com/privacy-policy',
    },
  ],

  splash: {
    headline: 'Financial Literacy is the key to financial freedom',
    ctaLabel: 'GET IN TOUCH! START YOUR FINANCIAL FREEDOM PLAN',
    heroImage: 'https://howarddekkers.com/wp-content/uploads/2021/06/IMG_0922.jpg',
  },

  home: {
    heroPanelImage: 'https://howarddekkers.com/wp-content/uploads/2021/06/IMG_0897.jpg',
    heroBannerQuote: 'Achieve financial freedom',
    informationSlides: [
      {
        id: 'info-1',
        headline: 'Financial Literacy is the key to financial freedom',
        subline: null,
        image: 'https://howarddekkers.com/wp-content/uploads/2021/06/IMG_0922.jpg',
        imageAlt: 'Howard Dekkers speaking on financial freedom',
      },
      {
        id: 'info-2',
        headline: 'When you think of rags to riches Howard Dekkers is the perfect example.',
        subline: null,
        image: 'https://howarddekkers.com/wp-content/uploads/2021/09/cbc20-1-738x1024.jpg',
        imageAlt: 'Howard Dekkers portrait',
      },
      {
        id: 'info-3',
        headline: 'Watch our Free Webinar. 1/2 Hour Free Training.',
        subline: null,
        image: 'https://howarddekkers.com/wp-content/uploads/2021/06/IMG_0891-1024x683.jpg',
        imageAlt: 'Howard Dekkers Free Webinar 1/2 Hour Free Training',
      },
    ],
    courses: [
      {
        id: 'program',
        title: 'The Financial Freedom is Within Your Reach Program',
        image: 'https://howarddekkers.com/wp-content/uploads/2021/09/Howard-Program-MockUp.jpg',
        imageAlt: 'The Financial Freedom is Within Your Reach Program',
        route: 'program',
      },
      {
        id: 'webinar',
        title: 'Free Webinar – 1/2 Hour Free Training',
        image: 'https://howarddekkers.com/wp-content/uploads/2021/06/IMG_0891-1024x683.jpg',
        imageAlt: 'Free Webinar – 1/2 Hour Free Training',
        route: 'webinar',
      },
    ],
    homeStory:
      'From an average lower middle class family in Detroit, to becoming a self made millionaire whose single passion is to help others achieve their part of the American dream. Howard Dekkers spent his youth avoiding education until circumstances made him realize that education was the smart choice.',
    homeQuote:
      "Howard's goal… …is to empower everyone who has the willingness and drive to change their lives. Through education and support. Howard wants you to be able to do what he's done and live the life of your dreams.",
  },

  about: {
    title: "Hi, I'm Howard Dekkers",
    subtitle: 'Thank you for stopping by!',
    photo: 'https://howarddekkers.com/wp-content/uploads/2021/09/cbc20-1-738x1024.jpg',
    photoAlt: 'Howard Dekkers',
    paragraphs: [
      'I grew up in a middle-income family. My father worked in a factory and provided an amazing life for our family. He never earned more than $35,000 a year throughout his entire life. At the end of each day of long hours at the factory, he would come home it seemed, always in a bad mood. He always talked about opening a business, but just never got there. His excuse to himself, and me, was he had a family of 7 to provide for, so the risk was too steep.',
      'My father, who never graduated from high school, did however develop a plan that would eventually make him a multi-millionaire, all with that factory job! He developed a plan, stuck to the plan throughout his earning years and today is a multimillionaire earning $85,000 a year without working!',
      'I learned the plan from my dad to achieve financial freedom and want to share the very same information with you. I am now using this amazing technique to help others achieve financial freedom so they can one day do what they want, when they want, and how they want.',
      // SOURCE TYPO: "play it forward" appears verbatim on howarddekkers.com/about/
      'I was no different than you, other than I had a dad who taught me many years ago what I needed to do. It is now my turn to play it forward and teach all those who want to secure their future with Financial Freedom.',
      // SOURCE TYPO: "Everyone" capitalized mid-sentence verbatim on howarddekkers.com/about/
      'I believe that Everyone would love to be financially free. I want to help those that are willing to do something about it.',
      'If this story motivates you to do better or if it hits a chord with you, reach out and let me know. I now have a course specifically designed to give you the answers you are looking for and a plan for your financial freedom.',
      // SOURCE TYPO: "families" missing apostrophe verbatim on howarddekkers.com/about/
      'If you are ready to make a change in your life that will solidify your families future, sign up for the course and let me help you make great things happen so that one day you too can do what you want, when you want, and how you want.',
      'Take action today and create the future of your dreams!',
    ],
    closing: 'Thank you,',
    signature: 'Howard Dekkers',
  },

  program: {
    title: 'Financial Freedom Is Within Your Reach',
    subtitle: 'The Financial Freedom is Within Your Reach Program',
    image: 'https://howarddekkers.com/wp-content/uploads/2021/09/Howard-Program-MockUp.jpg',
    imageAlt: 'The Financial Freedom is Within Your Reach Program',
    ctaLabel: 'Find out more!',
    contactCtaLabel: 'Contact us for details',
    whoItIsFor:
      'Designed for Average Americans ready to step out of the paycheck-to-paycheck cycle and build a practical plan for financial freedom—even without a high income.',
    formatNote:
      'Preview the core approach in the Free 1/2 Hour Training webinar. Full course schedule, pricing, and member access details are shared directly when you contact Howard.',
    points: [
      'The #1 Law you MUST break if you ever hope to achieve financial freedom.',
      'The 2 critical steps to building wealth and financial freedom.',
      'The guiding financial freedom principles, tools, concepts, and strategies I learned from my dad and have perfected over the years.',
      'How to determine your EXACT “Financial Freedom” target.',
      'The TRUTH about earning A LOT of money and why it is not necessary for financial freedom.',
      'The financially deadly pitfalls you must AVOID at all costs.',
      'Insider secrets on where others in their financial freedom run are investing their money.',
      'Money management secrets made simple…',
      'And much more!',
    ],
    modules: [
      {
        id: 'mod-1',
        title: '1. Mindset & Core Principles',
        topics: [
          'The #1 Law you MUST break if you ever hope to achieve financial freedom.',
          'The TRUTH about earning A LOT of money and why it is not necessary for financial freedom.',
          'The guiding financial freedom principles, tools, concepts, and strategies I learned from my dad and have perfected over the years.',
        ],
      },
      {
        id: 'mod-2',
        title: '2. Your Target & Pitfalls to Avoid',
        topics: [
          'The 2 critical steps to building wealth and financial freedom.',
          'How to determine your EXACT “Financial Freedom” target.',
          'The financially deadly pitfalls you must AVOID at all costs.',
        ],
      },
      {
        id: 'mod-3',
        title: '3. Investing & Simple Money Management',
        topics: [
          'Insider secrets on where others in their financial freedom run are investing their money.',
          'Money management secrets made simple…',
          'And much more!',
        ],
      },
    ],
  },

  programsArea: {
    activeProgram: {
      id: 'active-financial-freedom',
      title: 'The Financial Freedom is Within Your Reach Program',
      status: 'Available now',
      description: 'Core principles, target setting, and simple money management.',
      usefulFor: 'Stepping out of the paycheck-to-paycheck cycle.',
    },
    proposedPrograms: [
      {
        id: 'budgeting-basics',
        title: 'Budgeting Basics',
        status: 'Coming soon',
        description: 'Simple habits for tracking everyday income and spending.',
        usefulFor: 'Managing monthly cash flow.',
      },
      {
        id: 'debt-payoff-plan',
        title: 'Debt Payoff Plan',
        status: 'Coming soon',
        description: 'Avoiding costly pitfalls with a steady payoff approach.',
        usefulFor: 'Reducing balances over time.',
      },
      {
        id: 'emergency-fund-builder',
        title: 'Emergency Fund Builder',
        status: 'Coming soon',
        description: 'Setting aside a reserve for unexpected expenses.',
        usefulFor: 'Building day-to-day stability.',
      },
      {
        id: 'investing-foundations',
        title: 'Investing Foundations',
        status: 'Coming soon',
        description: 'Introductory concepts for putting savings to work.',
        usefulFor: 'Learning long-term basics.',
      },
      {
        id: 'retirement-readiness',
        title: 'Retirement Readiness',
        status: 'Coming soon',
        description: 'Consistent planning habits across your earning years.',
        usefulFor: 'Planning income beyond a job.',
      },
      {
        id: 'small-business-money-basics',
        title: 'Small Business Money Basics',
        status: 'Coming soon',
        description: 'Balancing business cash flow, risk, and personal goals.',
        usefulFor: 'Small-business owners.',
      },
      {
        id: 'financial-freedom-roadmap',
        title: 'Financial Freedom Roadmap',
        status: 'Coming soon',
        description: 'Defining your target and two core wealth steps.',
        usefulFor: 'Mapping a long-term plan.',
      },
    ],
  },

  webinar: {
    title: 'Watch our Free Webinar. 1/2 Hour Free Training.',
    description:
      'Click below to watch a ½ hour Free Training which may change your life and help you to start planning your Financial Freedom',
    ctaLabel: 'Watch our Free Webinar',
    vimeoId: '562965427',
    vimeoEmbedUrl: 'https://player.vimeo.com/video/562965427?h=5aa62449bb',
    posterImage: 'https://howarddekkers.com/wp-content/uploads/2021/06/IMG_0891-1024x683.jpg',
    posterAlt: 'Howard Dekkers Free Webinar 1/2 Hour Free Training',
  },

  testimonials: {
    heading: 'See What Students Are Saying About Howard:',
    videos: [
      { id: '534028777', label: 'Student testimonial 1' },
      { id: '534028729', label: 'Student testimonial 2' },
      { id: '534028665', label: 'Student testimonial 3' },
      { id: '534028586', label: 'Student testimonial 4' },
      { id: '534028547', label: 'Student testimonial 5' },
      { id: '507205092', label: 'Student testimonial 6' },
      { id: '507205048', label: 'Student testimonial 7' },
      { id: '507205075', label: 'Student testimonial 8' },
      { id: '545694321', label: 'Student testimonial 9' },
    ],
  },

  podcasts: [
    {
      id: 1,
      title: 'Build Wealth today to have a life full of freedom',
      host: 'Anthony King',
      show: 'Personal Financial Strategy Podcast',
      vimeoId: '690305713',
      hostUrl: 'https://personalfinancialstrategy.com/',
    },
    {
      id: 2,
      title: 'Real success is defined by your actions!',
      host: 'Nitzan Mosery',
      show: 'The Traveling Investor Podcast',
      vimeoId: '691075833',
      hostUrl: 'https://traveling-investor.com/',
    },
    {
      id: 3,
      title: 'Plan Your Life In Order To Get Unique Results',
      host: 'Todd Christensen',
      show: 'Money Fit Podcast',
      vimeoId: '690293832',
      hostUrl: 'https://moneyfit.org/',
    },
    {
      id: 4,
      // SOURCE TYPO: "Weatlh" appears verbatim on howarddekkers.com
      title: 'How To Build & Manage Real Weatlh',
      host: 'Tobi Ojekunle',
      show: 'Mirror Talk Podcast',
      vimeoId: '670738093',
      hostUrl: 'https://mirrortalkpodcast.com/',
    },
    {
      id: 5,
      title: 'The Hidden Power Of Accumulating Wealth',
      host: 'Sharifah Hardie',
      // SOURCE TYPO: "Roud" appears verbatim on howarddekkers.com
      show: 'Roud Table Talk Show',
      vimeoId: '669607839',
      hostUrl: 'https://www.asksharifah.com/the-round-table-talk-show/',
    },
    {
      id: 6,
      // SOURCE TYPO: "Weatlh" appears verbatim on howarddekkers.com
      title: 'How To Build & Manage Real Weatlh',
      host: 'Cavan & Andrew',
      // SOURCE TYPO: "Neighbordhood" appears verbatim on howarddekkers.com
      show: 'The Neighbordhood Money Podcast',
      vimeoId: '662320655',
      hostUrl: 'https://neighborhoodmoney.buzzsprout.com/',
    },
    {
      id: 7,
      title: 'Financial Freedom Is The Vehicle To Your Success',
      host: 'John Odibo',
      show: 'Talk Cash or Don’t Speak Podcast',
      vimeoId: '662182963',
      hostUrl: 'https://anchor.fm/talkcashordontspeak',
    },
    {
      id: 8,
      title: 'Start Now With Your Financial Freedom Plan',
      host: 'Gabriel Denis',
      show: 'The Balance Effect Podcast',
      vimeoId: '659102158',
      hostUrl: 'https://anchor.fm/thebalanceeffectpod',
    },
    {
      id: 9,
      title: 'Financial Freedom Is The Key To Your Dream Life',
      host: 'Jim James',
      show: 'The UnNoticed Entrepreneur Podcast',
      vimeoId: '657950235',
      hostUrl: 'https://eastwestpr.com/',
    },
    {
      id: 10,
      title: 'Financial Freedom As A Way Of Living!',
      host: 'Vince Carter',
      show: 'CFO At Home',
      vimeoId: '657941777',
      hostUrl: 'https://www.thecfoathome.com/',
    },
    {
      id: 11,
      title: 'The Best Tools For Your Financial Freedom',
      host: 'Anthane Richie',
      show: 'Rich State Of Mind',
      vimeoId: '647011337',
      hostUrl: 'https://richstateofmind.com/',
    },
    {
      id: 12,
      title: 'The Formula To Be Financially Free',
      host: 'Hank Seitz',
      show: 'Dr. Hank Show',
      vimeoId: '644036401',
      hostUrl: 'https://drhankseitz.com/',
    },
    {
      id: 13,
      title: 'The Path To Financial Freedom',
      host: 'Ella Catherine',
      show: 'Better Self & Better Networth',
      vimeoId: '644064498',
      hostUrl: 'http://www.forbetterselfandnetworth.com/',
    },
    {
      id: 14,
      title: 'Start To Develop A Unique Future',
      host: 'Rosemarie Francis',
      show: 'Solomoms! Talk Podcast',
      vimeoId: '644023378',
      hostUrl: 'https://www.solomoms-talk.com/podcast',
    },
    {
      id: 15,
      title: 'Build Wealth With What you Have',
      host: 'Phil Salter',
      show: 'No Better Time Podcast',
      vimeoId: '626727675',
      hostUrl: 'https://nobettertimepodcast.wordpress.com/',
    },
    {
      id: 16,
      title: 'Strategies For Financial Freedom',
      host: 'Emmet Ferguson',
      show: 'Strategic Possibilities Podcast',
      vimeoId: '626797235',
      hostUrl: 'https://anchor.fm/strategic-possibilities',
    },
  ],

  contactForm: {
    heading: 'Contact Form',
    fields: {
      firstName: 'First Name',
      lastName: 'Last Name',
      email: 'Email',
      mobile: 'Mobile Number',
      preferredMethod: 'Preferred Contact Method',
      preferredTime: 'Preferred Time Window',
      message: 'How can Howard help you?',
      consent: 'By selecting this you agree to our Privacy Policy and Cookie Policy',
    },
    preferredMethods: ['Zoom Call', 'Phone Call', 'Email'],
    preferredTimes: [
      'Morning (9 AM – 12 PM)',
      'Afternoon (12 PM – 4 PM)',
      'Evening (4 PM – 7 PM)',
      'Flexible / Any Time',
    ],
    submitLabel: "Let's talk",
  },

  faq: [
    {
      id: 'faq-income',
      question: 'Do I need a high income to work toward financial freedom?',
      answer:
        'No. The program emphasizes why earning a lot of money is not necessary—Howard’s father earned no more than $35,000 a year in a factory and still built multi-millionaire financial freedom by following a consistent plan.',
    },
    {
      id: 'faq-preview',
      question: 'How can I preview the approach before reaching out?',
      answer:
        'You can watch the Free 1/2 Hour Training webinar, review the 9 student testimonial videos, or watch Howard’s 16 podcast interviews right inside this app.',
    },
    {
      id: 'faq-details',
      question: 'Where can I get program pricing, schedule, or enrollment details?',
      answer:
        'Pricing and member course access are not listed publicly in this app. Contact us for details via the request form, email howard@howarddekkers.com, or call 954-263-4972.',
    },
    {
      id: 'faq-planner',
      question: 'Is the Financial Freedom Planner financial advice?',
      answer:
        'No. The planner provides a simplified educational illustration based on your inputs and stated assumptions—it is not personalized financial, tax, or investment advice.',
    },
  ],

  notifications: [
    {
      id: 'notif-webinar',
      title: 'Watch our Free Webinar. 1/2 Hour Free Training.',
      description:
        'Click below to watch a ½ hour Free Training which may change your life and help you to start planning your Financial Freedom',
      route: 'webinar',
      unread: true,
    },
    {
      id: 'notif-program',
      title: 'The Financial Freedom is Within Your Reach Program',
      description: 'Financial Freedom Is Within Your Reach',
      route: 'program',
      unread: true,
    },
    {
      id: 'notif-zoom',
      title: 'Schedule a Zoom Call',
      description:
        'Request a call with Howard Dekkers to find more about how you can become financially free…',
      route: 'contact',
      unread: true,
    },
    {
      id: 'notif-testimonials',
      title: 'See What Students Are Saying About Howard:',
      description: '9 student testimonial videos available.',
      route: 'testimonials',
      unread: false,
    },
    {
      id: 'notif-podcasts',
      title: 'Interviews & Collaborations',
      description: '16 podcast interviews and collaborations available.',
      route: 'podcasts',
      unread: false,
    },
  ],
};
