/* ==========================================================================
   SITE CONTENT — EDIT YOUR INFORMATION HERE
   --------------------------------------------------------------------------
   Almost everything you see on the website comes from this one file.
   Change the text between the quotes, save, and the website updates.

   • Fields marked  // TODO  are placeholders waiting for your real details.
   • Leave a link as ""  (empty) to hide that button or social icon.
   • Images go in  /public/images/ . Reference them like "/images/profile.jpg".
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. PERSONAL DETAILS
   -------------------------------------------------------------------------- */
export const profile = {
  fullName: 'Christian Ivan Pronuevo',
  shortName: 'Christian Ivan',
  initials: 'CI',
  location: 'Bulacan, Philippines',
  // Shown under your name in the hero and footer
  roles: [
    'Virtual Assistant',
    'Digital Operations Specialist',
    'Website Developer',
    'AI Tools Specialist',
  ],
  // Your photo. Put a square-ish image (at least 800×1000px) in /public/images/
  // and set e.g. photo: '/images/profile.jpg'. Leave "" to show the placeholder.
  photo: '/images/profile.webp', // circular portrait (transparent corners)
  photoAlt: 'Portrait of Christian Ivan Pronuevo',
  // Optional: link to a PDF resume in /public (e.g. '/Christian-Ivan-Resume.pdf')
  resumeUrl: '', // TODO: add your resume PDF (button hides while empty)
}

/* --------------------------------------------------------------------------
   2. CONTACT & SOCIAL LINKS   (empty "" = hidden on the site)
   -------------------------------------------------------------------------- */
export const contact = {
  email: 'christianivanpronuevova@gmail.com', // professional email
  linkedin: '', // TODO: full URL, e.g. 'https://www.linkedin.com/in/your-name'
  upwork: '', // TODO: full URL to your Upwork profile
  facebook: '', // TODO: full URL to your professional Facebook page
  // Add any other profiles here (OnlineJobs.ph, GitHub, Telegram, etc.)
  others: [
    // { label: 'OnlineJobs.ph', url: 'https://...' },
    // { label: 'Telegram', url: 'https://t.me/yourname' },
  ],
  // OPTIONAL form service. If empty, the contact form opens the visitor's
  // email app with the message pre-filled (needs `email` above).
  // To receive messages directly, create a free form at formspree.io and set
  // VITE_FORM_ENDPOINT in Vercel (see README). You can also paste it here.
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT || '',
}

/* --------------------------------------------------------------------------
   3. HERO (first screen)
   -------------------------------------------------------------------------- */
export const hero = {
  eyebrow: 'Remote digital professional · Bulacan, Philippines',
  headline:
    'Your Reliable Partner in Digital Operations, Website Development & Business Support.',
  // The words below get the accent colour inside the headline
  highlight: 'Digital Operations',
  intro:
    "I'm Christian Ivan, a remote digital professional helping businesses stay organized, improve their workflows, and build their online presence through virtual assistance, digital operations, website development, and AI-powered solutions.",
  // Small facts shown under the buttons. Keep them true — no invented numbers.
  facts: [
    { label: 'Remote experience', value: 'Nearly 3 years' },
    { label: 'Focus', value: 'Operations + Web' },
    { label: 'Based in', value: 'Philippines' },
  ],
}

/* --------------------------------------------------------------------------
   4. ABOUT
   -------------------------------------------------------------------------- */
export const about = {
  title: 'Organized systems, careful work, and a builder’s curiosity.',
  paragraphs: [
    'For nearly three years I have worked remotely in digital operations, content management, administrative support, and lead generation. My day-to-day has involved keeping large volumes of digital content organized, tracked, uploaded, and quality-checked so that teams can rely on what they find.',
    'I have supported both lead generation and content teams: researching prospects, collecting and organizing lead data, fulfilling content requests, and maintaining structured folders in Google Drive and Dropbox. I am comfortable with repetitive, detail-heavy workflows, following standard operating procedures, and juggling multiple responsibilities without losing accuracy.',
    'Alongside operations work, I build websites. Using AI-assisted tools such as Claude and ChatGPT together with React, Vite, and Tailwind CSS, I create clean, responsive sites for small businesses and individuals. My first business website was for a nail salon, Nail Alchemy, and I keep growing this skill with every project.',
  ],
  highlights: [
    'Nearly 3 years of remote work',
    'Supported remote content & lead generation teams',
    'High-volume digital asset organization',
    'Hands-on, AI-assisted website development',
    'Strong attention to detail and SOPs',
    'Clear, reliable team communication',
  ],
}

/* --------------------------------------------------------------------------
   5. SERVICES
   icon = any icon name from https://lucide.dev/icons (PascalCase)
   featured: true  → shown larger
   -------------------------------------------------------------------------- */
export const services = [
  {
    icon: 'Code2',
    title: 'Website Development',
    description:
      'Creating modern business websites, personal portfolios, landing pages, and responsive websites.',
    details: [
      'Business and portfolio websites',
      'Landing pages for offers and services',
      'Mobile-friendly, responsive layouts',
      'Deployment preparation on Vercel',
    ],
    featured: true,
    link: '#web-development',
  },
  {
    icon: 'Briefcase',
    title: 'Virtual Assistance',
    description:
      'Administrative support, task coordination, file management, and daily operational assistance.',
    details: ['Inbox and task coordination', 'Data entry and documentation', 'File and folder management', 'Daily operational support'],
  },
  {
    icon: 'Target',
    title: 'Lead Generation',
    description:
      'Online research, prospect identification, data collection, and lead organization.',
    details: ['Prospect research', 'Contact data collection', 'Spreadsheet organization', 'Lead list cleanup and tracking'],
  },
  {
    icon: 'Workflow',
    title: 'Digital Operations',
    description:
      'Workflow coordination, documentation, content tracking, and digital organization.',
    details: ['Following and documenting SOPs', 'Content and task tracking', 'Workflow coordination', 'Structured digital systems'],
  },
  {
    icon: 'FolderKanban',
    title: 'Content Management',
    description:
      'Content organization, asset management, uploading, scheduling, and quality checking.',
    details: ['Digital asset management', 'Uploading and scheduling', 'Quality checking', 'Google Drive & Dropbox organization'],
  },
  {
    icon: 'AtSign',
    title: 'Social Media Management',
    description:
      'Instagram account assistance, content coordination, and social media organization.',
    details: ['Instagram account assistance', 'Content coordination', 'Posting schedules', 'Organized content libraries'],
  },
  {
    icon: 'Sparkles',
    title: 'AI-Assisted Solutions',
    description:
      'Using Claude, ChatGPT, and AI prompting to assist with website creation, research, productivity, and digital workflows.',
    details: ['Prompting for research and writing', 'AI-assisted website building', 'Workflow and productivity support', 'Content structuring'],
  },
]

/* --------------------------------------------------------------------------
   6. WEBSITE DEVELOPMENT SECTION
   -------------------------------------------------------------------------- */
export const webDev = {
  title: 'Turning Ideas Into Professional Websites.',
  intro:
    'I help small businesses, freelancers, and individuals establish a clear, professional online presence. From planning the page structure to preparing it for launch, I combine AI-assisted development with careful attention to layout, content, and mobile experience.',
  capabilities: [
    'Business websites',
    'Portfolio websites',
    'Landing pages',
    'Responsive website design',
    'Website layout customization',
    'Service and product presentation',
    'Website content structuring',
    'AI-assisted development',
    'Website testing',
    'Deployment preparation',
  ],
  tools: ['Claude', 'ChatGPT', 'React', 'Vite', 'Tailwind CSS', 'HTML', 'CSS', 'JavaScript', 'Vercel'],
  cta: 'Need a Website for Your Business? Let’s Build It.',
}

/* --------------------------------------------------------------------------
   7. SKILLS (no percentages — just honest lists)
   -------------------------------------------------------------------------- */
export const skills = [
  { category: 'Administrative', icon: 'ClipboardList', items: ['Data Entry', 'File Management', 'Documentation', 'Online Research', 'Task Coordination'] },
  { category: 'Digital Operations', icon: 'Layers', items: ['Content Management', 'Digital Asset Management', 'Content Tracking', 'File Organization', 'Quality Checking'] },
  { category: 'Marketing', icon: 'Target', items: ['Lead Generation', 'Instagram Management', 'Social Media Coordination'] },
  { category: 'Website Development', icon: 'Code2', items: ['Website Creation', 'Responsive Design', 'Landing Pages', 'React', 'Vite', 'HTML', 'CSS', 'JavaScript', 'Tailwind CSS'] },
  { category: 'AI & Productivity', icon: 'Sparkles', items: ['Claude', 'ChatGPT', 'AI Prompting', 'AI-Assisted Development', 'Workflow Assistance'] },
  { category: 'Tools', icon: 'Wrench', items: ['Google Workspace', 'Google Drive', 'Google Sheets', 'Microsoft Office & Excel', 'Dropbox', 'CapCut', 'Telegram', 'Vercel'] },
]

/* --------------------------------------------------------------------------
   8. PROJECTS
   --------------------------------------------------------------------------
   To ADD a project: copy one block { ... }, paste it at the end of the list,
   and change the details.
   • type: 'client'  → real work for a real business
           'demo'    → demonstration / sample project (shows a "Demonstration" badge)
   • image: '/images/projects/your-screenshot.jpg'  (leave "" for the designed cover)
   • cover: which designed cover to show when there is no image:
            'website' | 'folders' | 'leads' | 'ai'
   • liveUrl: the live website link (button hides while empty)
   • demo: optional built-in interactive sample shown in the details window:
            'folders' | 'leads' | 'ai'
   -------------------------------------------------------------------------- */
export const projects = [
  {
    id: 'nail-alchemy',
    title: 'Nail Alchemy Website',
    category: 'Website Development',
    type: 'client',
    summary:
      'A website project for a nail salon, designed to establish a professional online presence and showcase its services.',
    description: [
      'Nail Alchemy is a nail salon that needed a professional online presence. I worked on a website that presents the business clearly, introduces its services, and makes it easy for visitors to find their way around on any device.',
      'The site includes a hero introduction, an about section, a services menu, a filterable nail-design gallery, an appointment request form that prepares a message for the studio, and a contact section, all designed mobile-first.',
      'It was built with an AI-assisted workflow using Claude: planning the structure and content, then shaping the layout, sections, and responsive behaviour into a finished website.',
    ],
    highlights: ['Website layout', 'Business presentation', 'Responsive design', 'Service presentation', 'Navigation', 'Design gallery with filters', 'Appointment request form', 'AI-assisted website development'],
    tools: ['Claude', 'Next.js', 'React', 'Tailwind CSS', 'Responsive design'],
    // Screenshots of the site's layout. Its photos are shown as soft colour
    // blocks here; replace with real screenshots from the live site if you like.
    image: '/images/projects/nail-alchemy-desktop.webp',
    gallery: ['/images/projects/nail-alchemy-desktop.webp', '/images/projects/nail-alchemy-mobile.webp'],
    cover: 'website',
    coverLabel: 'Nail Alchemy',
    liveUrl: '', // TODO: add the live website URL
  },
  {
    id: 'content-organization',
    title: 'Digital Content Organization',
    category: 'Digital Operations',
    type: 'demo',
    summary:
      'A sample digital asset organization workflow showing folder structures, naming conventions, categorization, and asset tracking.',
    description: [
      'This demonstration shows how I approach organizing a large content library so that any team member can find, track, and reuse files quickly.',
      'It reflects the kind of structure I maintain in Google Drive and Dropbox: a predictable folder hierarchy, consistent file naming, clear status stages, and a tracker that records where every asset is in the workflow.',
    ],
    highlights: ['Folder structures', 'Content categorization', 'Digital file management', 'Asset tracking', 'Organized workflows'],
    tools: ['Google Drive', 'Dropbox', 'Google Sheets'],
    image: '',
    cover: 'folders',
    demo: 'folders',
    liveUrl: '',
  },
  {
    id: 'lead-generation',
    title: 'Lead Generation Workflow',
    category: 'Lead Generation',
    type: 'demo',
    summary:
      'A demonstration of prospect research, lead collection, and spreadsheet organization using a clean, repeatable research workflow.',
    description: [
      'This demonstration walks through a lead generation workflow: defining the target profile, researching prospects online, collecting the right data points, and organizing everything in a clean spreadsheet with status tracking.',
      'All businesses and contacts shown are fictional sample data created for this demonstration.',
    ],
    highlights: ['Prospect research', 'Lead collection', 'Spreadsheet organization', 'Data management', 'Research workflow'],
    tools: ['Google Sheets', 'Online research', 'LinkedIn', 'Business directories'],
    image: '',
    cover: 'leads',
    demo: 'leads',
    liveUrl: '',
  },
  {
    id: 'ai-website-development',
    title: 'AI-Assisted Website Development',
    category: 'AI & Technology',
    type: 'demo',
    summary:
      'How I use Claude and ChatGPT to plan, structure, build, and test websites, from first prompt to deployment-ready project.',
    description: [
      'This demonstration explains the workflow I use when building websites with AI tools. AI speeds up planning, writing, and coding, while I stay responsible for decisions, reviewing output, testing, and the final quality.',
      'This portfolio website itself was produced with this AI-assisted approach using React, Vite, and Tailwind CSS.',
    ],
    highlights: ['Website planning', 'Prompt engineering', 'Website development', 'Content structuring', 'Productivity'],
    tools: ['Claude', 'ChatGPT', 'React', 'Vite', 'Tailwind CSS', 'Vercel'],
    image: '',
    cover: 'ai',
    demo: 'ai',
    liveUrl: '',
  },
]

/* --------------------------------------------------------------------------
   9. EXPERIENCE
   No company names or dates are invented. Fill in the TODO fields when you
   are ready; empty fields are simply not shown.
   -------------------------------------------------------------------------- */
export const experienceSummary =
  'Supporting distributed teams across content operations, lead generation, and social media, with a focus on accuracy and organized systems.'

export const experience = [
  {
    role: 'Content Manager',
    company: '', // optional — leave "" to keep the company private
    period: '', // TODO: e.g. 'Mar 2023 – Present'
    type: 'Remote · Content Team',
    responsibilities: [
      'Organized and maintained large volumes of digital files in Google Drive and Dropbox, using consistent categorization so the team could find assets quickly',
      'Managed content uploads, publishing schedules, and tracking systems to keep deliverables on time',
      'Performed quality checks and basic editing so content met standards before release',
      'Created promotional materials and prepared digital resources for team use',
      'Processed requests, maintained records, and monitored task completion with team members',
    ],
  },
  {
    role: 'Lead Generation Specialist',
    company: '',
    period: '', // TODO
    type: 'Remote · Lead Generation Team',
    responsibilities: [
      'Researched and identified qualified leads, prospects, and candidates across multiple online platforms',
      'Conducted outreach and initial communication with prospects',
      'Collected, organized, and maintained lead data; kept tracking sheets updated and monitored outreach activity',
    ],
  },
  {
    role: 'Social Media Virtual Assistant',
    company: '',
    period: '', // TODO
    type: 'Remote',
    responsibilities: [
      'Supported daily social media account management, including Instagram',
      'Prepared digital content for publishing and assisted with content scheduling',
      'Kept clear communication with the team while handling account activities',
    ],
  },
]

/* --------------------------------------------------------------------------
   10. WORK PROCESS
   -------------------------------------------------------------------------- */
export const workProcess = [
  { title: 'Understand', text: 'Understand the client’s needs, goals, and requirements.', icon: 'Compass' },
  { title: 'Plan', text: 'Organize tasks, identify tools, and establish the workflow.', icon: 'ListChecks' },
  { title: 'Execute', text: 'Complete the work with attention to detail and quality.', icon: 'Hammer' },
  { title: 'Deliver', text: 'Review the result, make necessary adjustments, and deliver the finished work.', icon: 'PackageCheck' },
]

/* --------------------------------------------------------------------------
   11. NAVIGATION (ids must match section ids)
   -------------------------------------------------------------------------- */
export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]
