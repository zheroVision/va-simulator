export const scenarios = [
  {
    id: 'inbox_01',
    type: 'inbox',
    title: 'Monday Morning Flood',
    icon: '📧',
    description: '50 emails overnight. Triage in 10 min. Catch the 5 that matter.',
    timeLimit: 600,
    xpReward: 150,
    payload: {
      emails: [
        { from: 'investor@sequoia.com', subject: 'Quick question on Q3 metrics', body: 'Hi Alex, quick question on the ARR trajectory slide...', category: 'action', isKey: true },
        { from: 'noreply@datadog.com', subject: 'Your weekly infrastructure report', body: 'Weekly summary: CPU avg 34%, Memory 67%...', category: 'reference' },
        { from: 'founder@portfolioco.com', subject: 'URGENT: flight to NYC cancelled', body: 'Flight UA 2341 cancelled. Need rebook ASAP for 2pm board meeting.', category: 'action', isKey: true },
        { from: 'board@company.com', subject: 'Board deck - please review', body: 'Attached is the deck for Thursday. Please focus on slides 8-12.', category: 'action', isKey: true },
        { from: 'marketing@hubspot.com', subject: '🎃 Spooky good deals on Marketing Hub', body: 'Limited time offer: 20% off...', category: 'junk' },
        { from: 'legal@company.com', subject: 'NDA for new vendor - signature needed', body: 'Please review and sign the attached NDA for VendorX.', category: 'action' },
        { from: 'ea@partnerfirm.com', subject: 'Scheduling: Q4 sync with Sarah', body: 'Proposing Nov 14, 10am PT / 1pm ET. Let me know what works.', category: 'waiting' },
        { from: 'noreply@github.com', subject: 'Security alert: Dependabot updates', body: '3 low severity vulnerabilities detected...', category: 'reference' },
        { from: 'assistant@investor.com', subject: 'Intro: Maya Rodriguez (AI startup)', body: 'Per our conversation, introducing Maya...', category: 'action' },
        { from: 'travel@concur.com', subject: 'Itinerary: SFO → JFK Nov 12', body: 'Confirmation: UA 2341, Depart 6:00am, Arrive 2:15pm...', category: 'reference' },
        { from: 'hr@company.com', subject: 'Open enrollment ends Friday', body: 'Reminder: benefits enrollment closes Nov 15...', category: 'junk' },
        { from: 'ceo@competitor.com', subject: 'Partnership proposal', body: 'I have an idea for a strategic partnership...', category: 'junk' },
        { from: 'finance@company.com', subject: 'Expense report #EXP-2024-11-004 rejected', body: 'Missing receipt for $247.30 hotel charge.', category: 'action' },
        { from: 'noreply@linkedin.com', subject: '3 people viewed your profile', body: 'Someone at Google viewed your profile...', category: 'junk' },
        { from: 'ops@company.com', subject: 'Office closure: Veterans Day', body: 'Office closed Nov 11. Remote work optional.', category: 'reference' }
      ]
    },
    idealAnswer: {
      action: ['investor@sequoia.com', 'founder@portfolioco.com', 'board@company.com', 'legal@company.com', 'assistant@investor.com', 'finance@company.com'],
      waiting: ['ea@partnerfirm.com'],
      reference: ['noreply@datadog.com', 'travel@concur.com', 'noreply@github.com', 'ops@company.com'],
      junk: ['marketing@hubspot.com', 'hr@company.com', 'ceo@competitor.com', 'noreply@linkedin.com'],
      mustCatch: ['investor@sequoia.com', 'founder@portfolioco.com', 'board@company.com']
    }
  },
  {
    id: 'cal_01',
    type: 'calendar',
    title: 'The Double-Book Minefield',
    icon: '📅',
    description: 'Resolve 8 conflicts in 15 min. Protect focus time. Prep every meeting.',
    timeLimit: 900,
    xpReward: 200,
    payload: {
      conflicts: [
        { id: 1, title: 'Board Meeting', time: 'Nov 14, 10:00-11:30', attendees: ['Board', 'CEO', 'CFO'], prep: 'Deck slides 1-15', status: 'confirmed', conflict: false },
        { id: 2, title: 'Investor Call - Sequoia', time: 'Nov 14, 10:30-11:00', attendees: ['Partner', 'Associate'], prep: 'Metrics dashboard', status: 'tentative', conflict: true, conflictsWith: 1 },
        { id: 3, title: 'Focus Time - Strategy', time: 'Nov 14, 9:00-11:00', attendees: ['Self'], prep: 'Q4 planning doc', status: 'blocked', conflict: true, conflictsWith: 1 },
        { id: 4, title: 'Vendor Demo - Salesforce', time: 'Nov 14, 14:00-15:00', attendees: ['AE', 'SE'], prep: 'Requirements doc', status: 'confirmed', conflict: false },
        { id: 5, title: 'Team All-Hands', time: 'Nov 14, 14:00-15:00', attendees: ['All 47'], prep: 'Agenda + metrics', status: 'confirmed', conflict: true, conflictsWith: 4 },
        { id: 6, title: 'Travel: SFO→JFK', time: 'Nov 14, 6:00-14:15', attendees: ['Self'], prep: 'Flight UA2341', status: 'booked', conflict: true, conflictsWith: 1 },
        { id: 7, title: '1:1 with CTO', time: 'Nov 14, 16:00-16:30', attendees: ['CTO'], prep: 'Eng metrics', status: 'tentative', conflict: false },
        { id: 8, title: 'External: Podcast Recording', time: 'Nov 14, 16:00-17:00', attendees: ['Host'], prep: 'Talking points', status: 'tentative', conflict: true, conflictsWith: 7 }
      ]
    },
    idealAnswer: {
      keep: [1, 3, 4, 6],
      reschedule: [2, 5, 8],
      cancel: [7],
      prepRequired: [1, 2, 4, 5, 6]
    }
  },
  {
    id: 'travel_01',
    type: 'travel',
    title: 'Transatlantic Meltdown',
    icon: '✈️',
    description: 'Flight cancelled, visa expiring, hotel overbooked. Fix in 5 min.',
    timeLimit: 300,
    xpReward: 250,
    payload: {
      situation: 'Exec flies LHR → SFO tomorrow 10am for 2pm board meeting. Current itinerary:',
      issues: [
        { id: 1, type: 'flight', severity: 'critical', title: 'BA 283 LHR→SFO CANCELLED', detail: 'Aircraft mechanical. Next BA flight: 24hrs later.' },
        { id: 2, type: 'visa', severity: 'high', title: 'ESTA expires TODAY', detail: 'Exec\'s ESTA expired yesterday. Needs renewal before travel.' },
        { id: 3, type: 'hotel', severity: 'medium', title: 'Four Seasons SFO overbooked', detail: 'Reservation confirmed but hotel oversold. Walk risk high.' },
        { id: 4, type: 'meeting', severity: 'critical', title: 'Board meeting 2pm SFO', detail: 'Cannot move. Exec must be there in person.' }
      ],
      options: {
        flights: [
          { id: 'ua931', carrier: 'United', route: 'LHR→SFO', dep: '09:30', arr: '12:15', class: 'Business', cost: 4200, available: true },
          { id: 'vs41', carrier: 'Virgin', route: 'LHR→SFO', dep: '11:00', arr: '13:45', class: 'Business', cost: 3800, available: true },
          { id: 'aa135', carrier: 'American', route: 'LHR→DFW→SFO', dep: '08:15', arr: '14:30', class: 'Business', cost: 4500, available: true },
          { id: 'dl11', carrier: 'Delta', route: 'LHR→SLC→SFO', dep: '10:00', arr: '15:20', class: 'Business', cost: 3900, available: false }
        ],
        hotels: [
          { id: 'fs_sfo', name: 'Four Seasons SFO', status: 'overbooked', backup: false },
          { id: 'sh_sfo', name: 'St. Regis SFO', status: 'available', backup: true, cost: 850 },
          { id: 'rh_sfo', name: 'Ritz-Carlton SFO', status: 'available', backup: true, cost: 920 },
          { id: 'jw_sfo', name: 'JW Marriott SFO', status: 'available', backup: true, cost: 580 }
        ],
        visa: [
          { id: 'esta_urgent', type: 'ESTA Emergency', time: '2 hours', cost: 21, success: 0.95 },
          { id: 'visa_embassy', type: 'Embassy Appointment', time: '3 days', cost: 185, success: 1.0 }
        ]
      }
    },
    idealAnswer: {
      flight: 'ua931',
      hotel: 'sh_sfo',
      visa: 'esta_urgent',
      notifyBoard: true,
      bufferTime: true
    }
  },
  {
    id: 'decision_01',
    type: 'decision',
    title: 'Q4 Budget Allocation',
    icon: '📊',
    description: 'Three options. One recommendation. Exec decides in 3 min.',
    timeLimit: 180,
    xpReward: 180,
    payload: {
      context: 'Company has $2.4M unallocated Q4 budget. Board meeting Thursday needs decision.',
      options: [
        {
          id: 'A',
          title: 'Double Down on Paid Acquisition',
          summary: 'Scale Meta/Google spend 3x. Proven CAC $145, LTV $2,800.',
          pros: ['Predictable ROI', 'Fast deployment', 'Clear attribution'],
          cons: ['Diminishing returns above $500k/mo', 'Platform dependency', 'No brand building'],
          metrics: { projectedARR: 1.2, paybackMonths: 4, risk: 'Medium' }
        },
        {
          id: 'B',
          title: 'Enterprise Sales Team Expansion',
          summary: 'Hire 3 AEs + 1 SE. Target $400k ARR per rep by Q2.',
          pros: ['Higher ACV ($120k+)', 'Strategic accounts', 'Builds moat'],
          cons: ['6-9 month ramp', 'High fixed cost', 'Hiring risk'],
          metrics: { projectedARR: 2.1, paybackMonths: 9, risk: 'High' }
        },
        {
          id: 'C',
          title: 'Product-Led Growth Investment',
          summary: 'Build self-serve onboarding, free tier, viral loops.',
          pros: ['Low CAC long-term', 'Scalable', 'Competitive differentiation'],
          cons: ['Uncertain timeline', 'Engineering distraction', 'No revenue until Q2'],
          metrics: { projectedARR: 0.8, paybackMonths: 12, risk: 'Very High' }
        }
      ],
      execPrefs: 'Prefers Option A but open to B if de-risked. Hates C without technical validation.'
    },
    idealAnswer: {
      recommendation: 'A',
      rationale: 'Highest certainty, fastest payback, aligns with exec preference. B as parallel track with milestone gates. C deferred to Q1 with spike sprint.',
      conditions: ['B: Hire 1 AE first, prove ramp in 60 days', 'C: 2-week technical spike, then decide']
    }
  },
  {
    id: 'brief_01',
    type: 'brief',
    title: 'Executive Daily Brief',
    icon: '📋',
    description: 'Assemble the perfect daily brief from scattered inputs. 10 min.',
    timeLimit: 600,
    xpReward: 200,
    payload: {
      inputs: {
        calendar: [
          { time: '09:00', title: 'Focus Time - Strategy', type: 'block' },
          { time: '10:30', title: 'Board Meeting', type: 'meeting', prep: 'Deck v3', decisions: ['Q4 budget', 'CFO hire'] },
          { time: '12:00', title: 'Lunch with Investor', type: 'external', prep: 'Fund update memo' },
          { time: '14:00', title: 'Vendor Demo - Salesforce', type: 'meeting', prep: 'Requirements' },
          { time: '16:00', title: '1:1 CTO', type: 'meeting', prep: 'Eng metrics' }
        ],
        decisions: [
          { id: 'd1', title: 'Approve Q4 marketing budget: $400k', status: 'pending', owner: 'exec', deadline: 'today' },
          { id: 'd2', title: 'CFO candidate: extend offer?', status: 'pending', owner: 'exec', deadline: 'tomorrow' },
          { id: 'd3', title: 'Renew Salesforce contract (3yr)', status: 'deferred', owner: 'finance', deadline: 'next week' }
        ],
        travel: { today: false, upcoming: 'SFO Nov 14-16', timezone: 'PST' },
        emails: [
          { from: 'investor@seq.com', subject: 'Q3 metrics question', urgency: 'high' },
          { from: 'legal@co.com', subject: 'NDA signature needed', urgency: 'medium' }
        ],
        priorities: ['Board meeting prep', 'Q4 budget decision', 'Investor lunch talking points'],
        conflicts: []
      },
      idealBrief: {
        top3: ['Board meeting prep + decisions', 'Q4 budget: approve $400k marketing', 'Investor lunch: fund update + intro ask'],
        decisions: [
          { title: 'Approve Q4 marketing budget: $400k', recommendation: 'Approve - Option A from decision deck', deadline: 'Today 5pm' },
          { title: 'CFO candidate: extend offer?', recommendation: 'Extend - strong refs, cultural fit', deadline: 'Tomorrow EOD' }
        ],
        conflicts: ['None - travel buffer added for Nov 14'],
        travelNote: 'SFO trip Nov 14-16 confirmed. UA931 9:30→12:15. St. Regis backup hotel booked.',
        prepNotes: 'Board deck v3 in Drive. Salesforce requirements doc attached. Eng metrics dashboard updated.'
      }
    }
  }
];

// Generate 35 more junk emails for inbox scenario
const junkSources = [
  'noreply@amazon.com', 'noreply@slack.com', 'noreply@notion.so', 'noreply@zoom.us',
  'marketing@asana.com', 'newsletter@substack.com', 'updates@medium.com', 'team@figma.com',
  'billing@stripe.com', 'security@github.com', 'support@linear.app', 'noreply@vercel.com',
  'hello@airtable.com', 'team@miro.com', 'noreply@dropbox.com', 'updates@atlassian.com'
];
const junkSubjects = [
  'Your weekly usage report', 'New features you missed', 'Security tips for your account',
  'Invoice for October', 'Product updates', 'Community highlights', 'Tips & tricks',
  'Your subscription details', 'Feature announcement', 'Year in review'
];

for (let i = 15; i < 50; i++) {
  scenarios[0].payload.emails.push({
    from: junkSources[i % junkSources.length],
    subject: junkSubjects[i % junkSubjects.length],
    body: 'Automated message content...',
    category: 'junk'
  });
}