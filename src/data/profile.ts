export const PROFILE = {
  name: 'Prajwal Mishra',
  firstName: 'prajwal',
  initials: 'PM',
  headline: 'Software Development Engineer in Test (SDET) | Senior QA Automation Engineer',
  tagline: 'I build automation that makes software easier to trust',
  location: 'Gurugram, India',
  phone: '+91 7905395640',
  phoneHref: 'tel:+917905395640',
  email: 'mishraprajwal79@gmail.com',
  emailHref: 'mailto:mishraprajwal79@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mishraprajwal79',
  linkedinDisplay: 'linkedin.com/in/mishraprajwal79',
  github: 'https://github.com/P-mishra2123',
  githubDisplay: 'github.com/P-mishra2123',
  apiRepo: 'https://github.com/P-mishra2123/api-automation-framework',
  apiRepoDisplay: 'github.com/P-mishra2123/api-automation-framework',
  /** Paste your deployed Google Apps Script Web App URL here to log visitor inquiries into Google Sheets */
  contactSheetUrl:
    'https://script.google.com/macros/s/AKfycbyJm0f8LzHyL-OIpe_uiL2fCVtNu3oDE7JpI9zxBRh9QWnSviETGrnmr2ycWs18tVUt/exec' as string,
  /** Drop your portrait photo into /public/images/ and set this path, e.g. '/images/prajwal-portrait.png' */
  portraitUrl: `${import.meta.env.BASE_URL}images/prajwal-portrait.jpg` as string | null,
};

export const ABOUT_TEXT =
  'SDET and Senior QA Automation Engineer with 4.5+ years across enterprise Wealth Management and Cloud/Mobile platforms. I work with Python, Selenium, Robot Framework, Pytest, Appium, and AI-assisted Playwright migration via Conductor and Claude Code—turning complex workflows into reliable, scalable automation.';

export const QUICK_STATS = [
  { value: '4.5+ Yrs', label: 'QA & SDET Experience' },
  { value: 'FNZ · VVDN', label: 'Wealth & Cloud/Mobile' },
  { value: 'B.Tech IT', label: 'AKTU · 2018–2022' },
  { value: '~25%', label: 'Team Migration Share' },
];

export const EDUCATION = {
  degree: 'B.Tech in Information Technology',
  college: 'IIMT College of Engineering, Greater Noida',
  university: 'Dr. A.P.J. Abdul Kalam Technical University',
  period: '2018 – 2022',
  courses: [
    'Amazon Bedrock Getting Started',
    'Planning a Generative AI Project',
  ],
};

export const SKILL_GROUPS = [
  {
    category: 'Programming & Querying',
    items: ['Python', 'JavaScript (AI-assisted via Claude Code)', 'SQL'],
  },
  {
    category: 'UI & Mobile Automation',
    items: [
      'Selenium',
      'Playwright (via Conductor)',
      'Appium',
      'Appium Flutter Library',
      'Appium Inspector',
      'Robot Framework',
      'SeleniumLibrary',
      'Pytest',
      'Virtuoso',
      'POM',
      'Shadow DOM',
      'Custom XPath',
    ],
  },
  {
    category: 'API, Backend & Performance',
    items: ['REST API Testing', 'Postman', 'Python Requests', 'JMeter', 'Data Validation'],
  },
  {
    category: 'DevOps, Tools & Practices',
    items: [
      'Git',
      'GitHub PRs & Reviews',
      'Jenkins (CI/CD)',
      'Selenium Grid',
      'Docker',
      'Linux',
      'Jira',
      'QTest',
      'Claude Code',
      'Agile / Scrum',
      'RCA',
    ],
  },
];
