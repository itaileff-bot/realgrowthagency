import type { Pitch } from './types';

const INSIGHTS = 'https://www.halkinbp.com.au/insights';
const KEVIN_ARTICLE = 'https://www.halkinbp.com.au/insights/4hy242h2277r7qmuicu6eik9y4bvid';
const KATHERINE_ARTICLE = 'https://www.halkinbp.com.au/insights/zj0eazpz5j0xmluuexeb2og3d0uwz6';

const halkin: Pitch = {
  slug: 'halkin',
  leadSource: 'pitch-halkin',
  // Opened to anyone with the link at the owner's request. Still noindex and
  // disallowed in robots.txt. Delete this line to put the access gate back.
  open: true,
  recipient: {
    first: 'Kevin',
    full: 'Kevin Lewinsky',
    team: 'the Halkin Leadership Team',
    organisation: 'Halkin',
  },
  checkedOn: '11 December 2026',

  hero: {
    eyebrow: 'Prepared for Kevin Lewinsky & the Halkin Leadership Team',
    headline: 'Help growing businesses find the right Halkin adviser.',
    sub: 'Give a founder searching for an outsourced CFO a clear path from Google, LinkedIn or an AI answer to a conversation with your team.',
    byline: 'Built and managed by Real Growth Agency, a Brand Refinery company.',
    ambition:
      'A website that makes Halkin the first answer, on Google, on socials and inside ChatGPT, Perplexity, Gemini and Claude.',
  },

  findings: {
    intro:
      'Halkin is already doing real work here: named advisers publish practical Insights, and the site has a clear voice. These are the places where a visitor could be carried further. Each was checked on the public pages on 11 December 2026.',
    cards: [
      {
        id: 'insights-to-adviser',
        lead: true,
        title: 'Turn each Insight into a conversation',
        observation:
          'Halkin publishes named Insights, including Kevin Lewinsky on why monthly reviews are too slow for growing businesses and Katherine Levy on five signs a business has outgrown its finance setup. Kevin’s article opens with a client situation. On the Insights list the bylines are plain text, and the author link on an article opens a filtered list, not an adviser profile.',
        sources: [
          { label: 'Insights', url: INSIGHTS },
          { label: 'Kevin’s article', url: KEVIN_ARTICLE },
          { label: 'Katherine’s article', url: KATHERINE_ARTICLE },
        ],
        why: 'A founder who finishes the article has just recognised their own problem. Right now there is no obvious next step.',
        improvement:
          'Link each byline to an approved adviser profile, the relevant practice and a short enquiry. Keep what already works, and invite permission to develop suitable client examples into case studies. On a phone, the reader ends the article on a card that says who wrote it and how to talk to their team.',
      },
      {
        id: 'outsourced-cfo-destination',
        lead: true,
        title: 'Give the outsourced CFO search a front door',
        observation:
          'The What we do page presents outsourced accounting, tax, strategic advisory, technology and HR together, and the homepage sends visitors who want more on each practice there. There is no dedicated outsourced CFO page; CFOs are mentioned inside the outsourced accounting section.',
        sources: [{ label: 'What we do', url: 'https://www.halkinbp.com.au/what-we-do' }],
        why: 'A founder searching for an outsourced CFO needs to see that Halkin does exactly that, and what happens next.',
        improvement:
          'Inventory the existing specialist URLs first, then strengthen or create the right page, so the founder lands on one clear answer with a booking path. The demo below shows the idea.',
      },
      {
        id: 'office-address',
        lead: true,
        title: 'Make the office address read the same everywhere',
        observation:
          'The Halkin site footer lists Level 9, 140 Arthur Street, North Sydney, and the contact page body carries no address. Amaka’s adviser listing shows Suite 1302 at the same street address. Amaka also says “over 20 years” where Halkin’s homepage says “over 25 years”.',
        sources: [
          { label: 'Halkin contact page', url: 'https://www.halkinbp.com.au/contact' },
          { label: 'Amaka listing', url: 'https://amaka.com/advisors/halkin-business-partners/' },
        ],
        why: 'Mismatched details across listings make local results less reliable, and make a visitor wonder which one is right.',
        improvement:
          'Confirm the correct visitor address with Halkin, show it on the contact page, and align the listings Halkin manages. The Amaka difference is attributed to Amaka. Xero would be checked separately against its own listing.',
      },
      {
        id: 'regional-domains',
        lead: true,
        title: 'Say which site serves which visitor',
        observation:
          'The Australian footer names Halkin UK and Halkin US; I could not read where those links lead. Halkin Global’s LinkedIn page already publishes content and lists www.wearehalkin.com as its website, while the Australian site links a different LinkedIn page.',
        sources: [
          { label: 'Halkin AU', url: 'https://www.halkinbp.com.au/' },
          { label: 'Halkin Global on LinkedIn', url: 'https://au.linkedin.com/company/halkin-global' },
        ],
        why: 'A founder should not have to guess which Halkin site, or which LinkedIn audience, is the right one for them.',
        improvement:
          'Confirm which domain should receive Australian enquiries, what each regional domain is for, and who controls each. Keep the value of the existing LinkedIn audience.',
      },
      {
        id: 'about-proof',
        lead: false,
        title: 'Show the people and the proof',
        observation:
          'On the About page the team appears by first name and role, with no adviser credentials, testimonials or case studies shown. I have checked that page only, not the whole site.',
        sources: [{ label: 'About', url: 'https://www.halkinbp.com.au/about' }],
        why: 'Accounting and advisory buyers look for credentials and evidence before they call.',
        improvement:
          'Add approved adviser profiles with verified credentials and registrations, and consented case studies. Nothing is published without written sign-off.',
      },
    ],
  },

  demo: {
    title: 'Try a client question',
    label: 'A proposed website experience, shown here as an illustration',
    intro:
      'This is how a founder’s question could be answered on the new Halkin site. Tap a question. Nothing here calls an outside service, and the booking actions on this page go to Real Growth Agency.',
    defaultId: 'controller-or-cfo',
    questions: [
      {
        id: 'controller-or-cfo',
        question: 'Do we need a financial controller or an outsourced CFO?',
        answer: [
          'A financial controller keeps the books closed on time and the reports accurate. They oversee the month-end close and the reporting that comes out of it.',
          'An outsourced CFO uses those numbers to look ahead. They help leaders forecast cash, weigh hires and pricing decisions, and plan funding.',
          'Many growing businesses need a dependable close first and CFO support next. Some need both. The right answer depends on the business, which is what a first conversation is for.',
        ],
        practice: 'Outsourced accounting and CFO advisory',
        adviser: 'Approved outsourced accounting adviser profile (name and credentials added once Halkin confirms them)',
        nextStep: 'Book a conversation with the outsourced accounting team',
      },
      {
        id: 'weekly-cash',
        question: 'How do I see cash between month-end reports?',
        answer: [
          'A month-end report tells you where things stood. When a customer asks for more time to pay and payroll falls next Friday, you need to know what that change means this week.',
          'A short weekly finance review looks at cash in the bank, invoices still to be paid, and the payments coming up, so the next decision is made on current numbers.',
          'It is a small habit, not a new system, and it gives a founder a clear view between the monthly reports.',
        ],
        practice: 'Outsourced accounting, weekly finance review',
        adviser: 'Approved adviser profile for the author of the Insight on monthly reviews, where Halkin agrees',
        nextStep: 'Ask about a weekly finance review',
      },
      {
        id: 'overseas-handoffs',
        question: 'Who looks after payroll and reporting when we expand overseas?',
        answer: [
          'Expansion works best when each job has one named owner: payroll, statutory reporting, tax and the adviser who coordinates them.',
          'A simple handover map for each new market shows who does what, who the local contact is, and when the first deadlines fall.',
          'The questions to settle before the first overseas payroll are who owns it, which rules apply, and who tells you early when something changes.',
        ],
        practice: 'Strategic advisory, with the regional team for the approved market',
        adviser: 'Approved Halkin adviser profile for the relevant market, where Halkin agrees',
        nextStep: 'Plan the handover for your next market',
      },
    ],
  },

  build: {
    intro:
      'A premium Next.js site on Vercel, built around the questions your buyers actually ask. It is proposed work: nothing on a Halkin domain, profile or account is touched until you engage us.',
    stages: [
      {
        id: 'assess',
        name: 'Assess',
        when: 'Days 1 to 4',
        today:
          'A founder lands on a services overview, reads about five practices at once, and has to work out which one is theirs.',
        proposed:
          'We map your priority buyer questions to the pages that should answer them, inventory your current URLs, and benchmark comparable AU, UK and US advisory practices against the same questions.',
        delivers: [
          'URL, backlink and Insights inventory',
          'Priority buyer questions mapped to one page and one next step each',
          'Benchmark of named comparable practices, with sources',
        ],
      },
      {
        id: 'enhance',
        name: 'Enhance',
        when: 'Days 5 to 12',
        today:
          'Insights are read and then the reader leaves. Bylines do not lead to a profile, and the enquiry path is the same for every practice.',
        proposed:
          'A page per confirmed practice and real office, credentialled adviser profiles, consented case studies, an upgraded Insights hub and practice-routed enquiries, all built mobile first.',
        delivers: [
          'A page per confirmed practice and real office',
          'Credentialled adviser profiles, approved by each adviser',
          'Consented case studies',
          'An upgraded Insights hub',
          'Practice-routed enquiries to the right team',
        ],
      },
      {
        id: 'elevate',
        name: 'Elevate',
        when: 'Days 13 to 15, then monthly',
        today:
          'Nobody can say which pages, posts or listings bring in qualified enquiries.',
        proposed:
          'We launch with redirects, structured data and monitoring in place, then run a monthly programme of Insights, LinkedIn drafts and reporting that counts qualified enquiries first.',
        delivers: [
          'Launch checks, redirects and sitemap',
          'Search and AI discovery monitoring',
          'Monthly report led by qualified enquiries by practice and source',
        ],
      },
    ],
  },

  proof: {
    heading: 'We did this for ourselves first',
    intro:
      'Real Growth Agency builds on the same stack and search approach that runs our own advisory practice, Brand Refinery (CPG Advisory). Everything below can be checked in a browser today.',
    siteUrl: 'https://www.cpg-advisory.com/',
    facts: [
      '39 long-form guides are listed on the Insights page, published between 1 May and 30 November 2026.',
      'The site is a Next.js build on Vercel, with a dedicated Real Growth page for this service.',
    ],
    capture: {
      method:
        'Google results for the queries below, checked on 11 December 2026 in a signed-out browser with the United States setting. Search Console is not attached, so no clicks or impressions are shown.',
      rows: [
        { query: '“how to get into Target” CPG brand consultant', kind: 'unbranded', result: 'First result: our Target guide, dated 14 September 2026.' },
        { query: 'CPG brand consultants US retail entry', kind: 'unbranded', result: 'First organic result, below four paid ads: the homepage.' },
        { query: 'US retail market entry consultant for international CPG brands', kind: 'unbranded', result: 'First result: the About page.' },
        { query: 'Brand Refinery CPG Advisory', kind: 'branded', result: 'Our site holds the first four results; the Real Growth page is seventh.' },
        { query: '“CPG Advisory”', kind: 'branded', result: 'First result is our homepage, but an unrelated firm, cpgadvisorgroup.com, is second and a third-party profile describes a different company.' },
        { query: 'CPG consulting firm US retail', kind: 'unbranded', result: 'Not on the first page. Large consultancies hold it.' },
      ],
      supports: [
        'Specific buyer questions can win: our Target guide ranks first for its query, and the homepage and About page rank first for two broader buyer searches.',
        'The broad head term is a miss, and we show it.',
        'A name shared with another firm splits the results, which is the problem consistent titles, structured data and entity links are meant to fix.',
      ],
      doesNotSupport: [
        'Any claim about traffic, leads or revenue.',
        'Any claim about how ChatGPT, Perplexity, Gemini, Claude or Copilot answer these questions. We have not captured those yet.',
        'Any claim that results will be the same on another day or in another country.',
      ],
    },
  },

  discovery: {
    seo: 'SEO means making sure search engines can find, read and trust the right page for each buyer question.',
    geo: 'GEO, generative engine optimisation, means giving AI answer tools clear, well-sourced pages they can quote and link to.',
    journey: ['Google / AI answer', 'Practice page', 'Adviser call'],
    posts: [
      {
        id: 'company',
        label: 'Halkin company post, sample',
        approval: 'Sample for Halkin’s approval. Not published.',
        body: 'Suppose a customer asks for another month to pay and payroll falls next Friday. The last month-end report tells you where things stood. Who can show you what the change would mean for cash this week? Kevin Lewinsky explores how a short weekly finance review can help a growing business make that call.',
        link: {
          text: 'Read Kevin’s article',
          url: `${KEVIN_ARTICLE}?utm_source=linkedin&utm_medium=organic_social&utm_campaign=halkin_insights&utm_content=company_weekly_review`,
        },
      },
      {
        id: 'adviser',
        label: 'Adviser post, sample',
        approval: 'Sample for the author’s approval. Not published.',
        body: 'Before signing off on a hire, I’d want three things on one page. When does the extra salary start? Which customer payments are we counting on? Who will flag a change early enough to act? Bring one open decision to your next finance meeting and ask which number would change your mind. What would you put on that page?',
      },
    ],
    backend: [
      {
        workstream: 'Buyer searches and local discovery',
        delivers:
          'Each priority query maps to one useful destination and next step. Research examples: “outsourced CFO North Sydney”, “outsourced accounting for growing businesses”, “do we need a CFO or financial controller?”, to be confirmed with search data. Each genuine office gets its own team, services, address and contact details. Verified Google Business Profile, Bing Places, LinkedIn, Xero and established listings such as Clutch are aligned.',
      },
      {
        workstream: 'Crawling, indexing and migration',
        delivers:
          'Inventory current service pages, Insights, backlinks and landing pages. Keep valuable URLs, or map each changed one to its closest successor with a permanent redirect. Server-rendered answers, descriptive titles, crawlable links, canonical URLs and accurate sitemaps. Google Search Console and Bing Webmaster Tools verified, with indexing, 404s and traffic monitored after launch.',
      },
      {
        workstream: 'Accounting expertise and structured data',
        delivers:
          'Map the group, legal entities, offices, services and authors with stable identifiers, using Organization, AccountingService, Service, Person, BreadcrumbList and Article where the visible page supports them. Link verified designations and registrations, such as the Tax Practitioners Board entry where it applies. Describe only services Halkin confirms. A named Halkin specialist reviews jurisdiction-specific copy and dates updates.',
      },
      {
        workstream: 'International and AI discovery',
        delivers:
          'Confirm which AU, UK and US pages serve equivalent needs, then use reciprocal hreflang (en-AU, en-GB, en-US) and x-default only where a genuine fallback exists. Verify public-page access for Googlebot, Bingbot, OAI-SearchBot, PerplexityBot and Claude-SearchBot, and current Google AI inclusion settings, while respecting separately chosen model-training permissions. llms.txt is offered as a maintained experiment. Visibility is measured independently.',
      },
      {
        workstream: 'Monitoring and maintenance',
        delivers:
          'Uptime, broken-link, structured-data and Core Web Vitals checks, with a weekly SEO and GEO review and a prioritised fix list. Field data where available, lab measurements labelled. Every production change has an owner, a review and a rollback, and accounting content has a named human approver.',
      },
    ],
    calendar: [
      { week: 'Week 1', article: 'When does a growing business need a controller, an outsourced CFO, or both?', company: 'A short role-comparison carousel', adviser: 'The question to ask before hiring either role' },
      { week: 'Week 2', article: 'What should a founder review between month-end meetings? Builds on Kevin’s article with a worked example.', company: 'A weekly finance meeting checklist', adviser: 'One hiring decision that benefits from a timely cash forecast' },
      { week: 'Week 3', article: 'What should an Australian business bring to its first tax-planning meeting?', company: 'A document checklist reviewed by the tax practice', adviser: 'What makes the first conversation more productive' },
      { week: 'Week 4', article: 'Who owns payroll, reporting and adviser handoffs when a business expands overseas?', company: 'A handover map for an approved market', adviser: 'A question to settle before the first overseas payroll' },
    ],
    calendarNote:
      'One adviser-reviewed Insight, one Halkin company post and one opted-in adviser post each week: four articles and eight LinkedIn posts per four-week cycle. Real Growth Agency interviews, drafts, repurposes and reports. The named adviser checks accuracy and approves their voice. Public posting and scheduling would be part of a separately authorised engagement.',
    reportingLead:
      'The monthly report leads with qualified enquiries and confirmed discovery calls, by practice and source. We agree with Halkin what counts as qualified, who records that, and which practice owns it. We capture a baseline and report the same date range at days 30, 60 and 90, with the source, the denominator and any gaps in attribution labelled.',
    reporting: [
      {
        group: 'Web and local search',
        items: ['Branded and unbranded Google and Bing queries, impressions, clicks and landing pages', 'Eligible Business Profile interactions where available'],
      },
      {
        group: 'AI discovery',
        items: [
          'Google Search Console’s generative AI report for AI Overviews and AI Mode, and Bing Webmaster Tools for citations on supported surfaces',
          'A fixed panel of buyer questions repeated on ChatGPT Search, Perplexity, Gemini, Claude web search and Copilot, recording market, date, mode and linked URL',
          'Each check recorded as a linked citation, an unlinked mention, absence or unavailable, with the count out of the tested sample',
        ],
      },
      {
        group: 'Business response',
        items: [
          'LinkedIn post clicks and tagged visits, accepted form submissions and booking-link clicks',
          'Confirmed meetings and qualified leads where CRM or booking data allows',
          'A lead event fires once on a successful submission, and a booking event only when the booking system confirms it. Names, emails and form text stay out of analytics.',
        ],
      },
    ],
  },

  work: {
    intro:
      'Sites we have built and run. Each one is live, so you can open it and try it on your phone.',
    ids: ['famous-finds', 'a-rich-wines', 'ape-beverages', 'chef-prep-for-you', 'the-skincare-company', 'the-third-space'],
  },

  process: {
    timeline: [
      { days: 'Days 1 to 2', name: 'Discovery', detail: 'Agree access, content and approvers. Confirm the AU launch pages and migration scope.' },
      { days: 'Days 3 to 4', name: 'Benchmark', detail: 'Compare AU, UK and US advisory practices against the same buyer questions, naming the firms and sources first.' },
      { days: 'Days 5 to 12', name: 'Build', detail: 'Practice and office pages, adviser profiles, Insights hub and routed enquiries.' },
      { days: 'Days 13 to 15', name: 'Launch', detail: 'Redirects, structured data, monitoring and final checks.' },
      { days: 'After launch', name: 'Monthly growth', detail: 'Insights, LinkedIn drafts, search and AI monitoring and the monthly report.' },
    ],
    timelineNote:
      'The 15 working days run from kickoff, once access, content and approvers are agreed. Further regional work is priced and scheduled explicitly once ownership and access are confirmed.',
    investmentLabel: 'Tailored proposal',
    coreBuild: [
      'The 15-day core build for the agreed AU launch pages',
      'Redirect map, structured data and verified Search Console and Bing Webmaster Tools',
      'Practice-routed enquiry form and booking path',
    ],
    monthly: [
      'Four adviser-reviewed Insights and eight LinkedIn drafts per four-week cycle',
      'Weekly SEO and GEO review with a prioritised fix list',
      'Monthly report led by qualified enquiries, at days 30, 60 and 90',
    ],
    halkinSupplies: [
      'A practice lead to make decisions',
      'A content reviewer for accounting and tax copy',
      'Access to existing content and listings',
    ],
    investmentNote:
      'We would shape the scope with you on a call, starting with which practices and markets matter most.',
  },

  close: {
    question: 'Which practice would you most like the next enquiry to reach?',
    practices: [
      { id: 'outsourced-accounting', label: 'Outsourced accounting and CFO advisory' },
      { id: 'tax', label: 'Tax' },
      { id: 'strategic-advisory', label: 'Strategic advisory' },
      { id: 'technology', label: 'Technology and innovation' },
      { id: 'hr', label: 'HR' },
      { id: 'not-sure', label: 'Not sure yet' },
    ],
    policy:
      'Our policy: individual adviser names, credentials and non-public client case studies are never published without written consent.',
  },
};

export default halkin;
