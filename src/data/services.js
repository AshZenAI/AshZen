// Shared service catalogue — used by the nav mega-menu (Header) and the "What we do" section (Services).
// Each item: t = title, s = short subtitle (dropdown), d = one-line description (cards), g = glyph key.

export const glyphs = {
  bot: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2m16 0h2m-7-1v2m-6-2v2"/></g>',
  workflow: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/></g>',
  'message-square': '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/>',
  'message-circle': '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092a10 10 0 1 0-4.777-4.719"/>',
  'code-xml': '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m18 16l4-4l-4-4M6 8l-4 4l4 4m8.5-12l-5 16"/>',
  cloud: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9"/>',
  users: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/></g>',
  'shopping-cart': '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></g>',
  server: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><path d="M6 6h.01M6 18h.01"/></g>',
  component: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0zm-13.239 0a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0zm6.619 6.619a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0zm0-13.238a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z"/>',
  globe: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20a14.5 14.5 0 0 0 0-20M2 12h20"/></g>',
  'tablet-smartphone': '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="10" height="14" x="3" y="8" rx="2"/><path d="M5 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2h-2.4M8 18h.01"/></g>',
  palette: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 22a1 1 0 0 1 0-20a10 9 0 0 1 10 9a5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/></g>',
  image: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15l-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></g>',
  video: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m16 13l5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect width="14" height="12" x="2" y="6" rx="2"/></g>',
  'flask-conical': '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2M6.453 15h11.094M8.5 2h7"/>',
  database: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></g>',
  'chart-column': '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3v16a2 2 0 0 0 2 2h16m-3-4V9m-5 8V5M8 17v-3"/>',
  cctv: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16.75 12h3.632a1 1 0 0 1 .894 1.447l-2.034 4.069a1 1 0 0 1-1.708.134l-2.124-2.97m1.696-5.627a1 1 0 0 1 .447 1.341l-3.106 6.211a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.92 2.92 0 0 1 3.92-1.3zM2 19h3.76a2 2 0 0 0 1.8-1.1L9 15m-7 6v-4m5-8h.01"/>',
};

export const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const categories = [
  { label: 'Data & AI', desc: 'The data foundation and intelligence behind every decision — pipelines, analysis and computer vision.', items: [
    { t: 'Data Engineering', s: 'Pipelines & warehouses', d: 'Clean, reliable pipelines, warehouses and lakehouses your data can trust.', g: 'database', points: ['ETL/ELT pipelines on Fabric, Airflow or dbt', 'Warehouses and lakehouses that stay clean and queryable', 'Monitoring and alerts so data never breaks silently'] },
    { t: 'Data Analysis', s: 'Insights & dashboards', d: 'Dashboards and analysis that turn raw data into clear decisions.', g: 'chart-column', points: ['Dashboards in Power BI, Tableau and Looker', 'Metrics, cohorts and funnels that answer real questions', 'Self-serve reporting your team can actually use'] },
    { t: 'AI Surveillance', s: 'Smart video monitoring', d: 'Computer-vision monitoring for people counting, safety and real-time alerts.', g: 'cctv', points: ['People counting and occupancy analytics', 'Safety, PPE and zone-intrusion alerts in real time', 'On-prem or cloud inference, privacy-first'] },
  ]},
  { label: 'AI & Automation', desc: 'Agents, chatbots and automation that take real work off your team — connected to the tools you already use.', items: [
    { t: 'AI Agents Development', s: 'Intelligent AI assistants', d: 'Voice, chat and sales agents that book, qualify and resolve — not just answer.', g: 'bot', points: ['Voice, chat and sales agents that take action', 'Tool use and API calls, not just answers', 'Guardrails, logging and clean human handoff'] },
    { t: 'AI Automation', s: 'Workflow automation', d: 'n8n, Make and custom pipelines that remove copy-paste work end to end.', g: 'workflow', points: ['n8n, Make and custom pipelines end to end', 'Document, email and data workflows automated', 'Integrations with the tools you already run'] },
    { t: 'AI Chatbot Development', s: 'Smart conversational bots', d: 'GPT and Claude bots trained on your docs, site and help desk.', g: 'message-square', points: ['RAG bots trained on your docs and site', 'Streamed answers with citations', 'Multi-language and themed to your brand'] },
    { t: 'WhatsApp Bot Development', s: 'WhatsApp business bots', d: 'WhatsApp bots that reply, book and sell around the clock.', g: 'message-circle', points: ['WhatsApp Business API setup and approval', 'Booking, support and sales flows', 'Broadcasts, templates and CRM sync'] },
  ]},
  { label: 'Software Development', desc: 'Custom software, SaaS and internal tools built to fit how your business actually works.', items: [
    { t: 'Custom Software', s: 'Enterprise solutions', d: 'Enterprise tools and internal systems built around your workflow.', g: 'code-xml', points: ['Internal tools and line-of-business apps', 'Built around your exact workflow', 'Clean, documented code you fully own'] },
    { t: 'SaaS Development', s: 'Cloud-based products', d: 'Multi-tenant, subscription-ready products from MVP to scale.', g: 'cloud', points: ['Multi-tenant architecture and auth', 'Subscription billing with Stripe', 'From MVP to scale, with analytics built in'] },
    { t: 'CRM Development', s: 'Customer management', d: 'Pipelines, contacts and automation tailored to your sales motion.', g: 'users', points: ['Pipelines, contacts and deal stages', 'Automation, reminders and reporting', 'Integrated with email, calendar and billing'] },
    { t: 'eCommerce Development', s: 'Online stores', d: 'Fast, conversion-focused online stores and checkouts.', g: 'shopping-cart', points: ['Fast storefronts and smooth checkouts', 'Payments, inventory and shipping', 'Headless or platform-based builds'] },
    { t: 'QA & Test Automation', s: 'Automated testing & QA', d: 'Unit, integration and end-to-end tests with CI pipelines that catch bugs early.', g: 'flask-conical', points: ['Unit, integration and end-to-end tests', 'CI pipelines that block regressions', 'Cypress, Playwright, Vitest and Jest'] },
  ]},
  { label: 'Web Development', desc: 'Fast, modern websites and web apps engineered to scale.', items: [
    { t: 'MERN Stack', s: 'MongoDB, Express, React, Node', d: 'Full-stack apps on MongoDB, Express, React and Node.', g: 'server', points: ['MongoDB, Express, React and Node', 'REST and real-time APIs', 'Scalable, componentized front ends'] },
    { t: 'Vue.js Development', s: 'Progressive web apps', d: 'Snappy progressive web apps with a Vue front end.', g: 'component', points: ['Progressive web apps with Vue 3', 'Composable, maintainable components', 'Fast loads and smooth interactions'] },
    { t: 'WordPress Development', s: 'CMS solutions', d: 'Flexible, editable CMS sites your team can run.', g: 'globe', points: ['Custom themes and editable blocks', 'Content your team controls', 'Speed, SEO and security hardening'] },
  ]},
  { label: 'Mobile Apps', desc: 'Native-quality mobile apps your customers actually keep.', items: [
    { t: 'React Native Apps', s: 'Native mobile apps', d: 'One codebase, native feel across iOS and Android.', g: 'tablet-smartphone', points: ['One codebase for iOS and Android', 'Native modules where it counts', 'Push, offline and app-store delivery'] },
  ]},
  { label: 'Design & Marketing', desc: 'Design and content that make the product clear and the brand stick.', items: [
    { t: 'UI/UX Design', s: 'User-centered design', d: 'User-centered flows, wireframes and polished interfaces.', g: 'palette', points: ['Research, user flows and wireframes', 'Design systems and prototypes', 'Polished, accessible interfaces'] },
    { t: 'Graphics Design', s: 'Visual brand assets', d: 'Visual brand assets, decks and social creative.', g: 'image', points: ['Brand assets, decks and social creative', 'Consistent visual identity', 'Export-ready for every channel'] },
    { t: 'Video Editing', s: 'Professional video production', d: 'Professional edits for ads, demos and launches.', g: 'video', points: ['Ads, demos and launch videos', 'Motion graphics and captions', 'Optimized for each platform'] },
  ]},
];
