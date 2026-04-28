import type { Course } from '../../types/course';

export const marketResearchCourse: Course = {
  id: 'copilot-learning-platform-market-research',
  title: 'Market Research: GitHub Copilot Learning Platforms',
  description:
    'A detailed research report comparing the major platforms that teach GitHub Copilot, including positioning, strengths, risks, and buying guidance.',
  icon: '📊',
  difficulty: 'Intermediate',
  duration: '45 min read',
  tags: ['Market Research', 'GitHub Copilot', 'L&D Strategy', 'Vendor Evaluation'],
  lessons: [
    {
      id: 'market-landscape',
      title: 'Market landscape and demand signals',
      description: 'Why GitHub Copilot education is expanding and how the market is segmented.',
      duration: '10 min',
      steps: [
        {
          id: 'landscape-summary',
          title: 'Executive summary',
          content:
            'The market for GitHub Copilot education is maturing from “intro tutorials” into role-based enablement.\n\nDemand is strongest in organizations that have already licensed Copilot and now need measurable adoption, secure usage patterns, and workflow-specific coaching.\n\nThe most successful providers combine three things: current product coverage, practical labs, and learning paths tailored to developers, team leads, and platform owners.',
        },
        {
          id: 'landscape-drivers',
          title: 'Primary demand drivers',
          content:
            'Four factors are driving course demand:\n• Enterprise Copilot rollouts now require onboarding at scale.\n• Teams need prompt patterns tied to real engineering workflows.\n• Leaders want guidance on governance, compliance, and ROI.\n• Learners expect frequent updates as Copilot Chat, agent experiences, CLI workflows, and review features evolve quickly.',
        },
        {
          id: 'landscape-segments',
          title: 'Market segments',
          content:
            'The market currently breaks into four segments:\n• Official ecosystem training: GitHub Learn/Skills and Microsoft Learn.\n• Subscription libraries: Pluralsight, LinkedIn Learning, O’Reilly.\n• Marketplace courses: Coursera and Udemy.\n• Bespoke enterprise enablement: consultancies, private workshops, and partner-led training.\n\nOfficial providers usually win on freshness; enterprise libraries win on structured rollout support; marketplaces win on breadth and affordability.',
        },
      ],
    },
    {
      id: 'platform-benchmarks',
      title: 'Platform-by-platform benchmark',
      description: 'How the leading Copilot learning platforms compare in practice.',
      duration: '15 min',
      steps: [
        {
          id: 'benchmark-official',
          title: 'Official learning ecosystems',
          content:
            'GitHub Learn/Skills and Microsoft Learn are the strongest sources for baseline confidence.\n\nGitHub Learn is best for official product framing, guided exercises, and staying aligned with current feature terminology. Microsoft Learn adds more enterprise implementation context, especially for administrators, security stakeholders, and organizations already invested in Microsoft tooling.\n\nWeakness: both can feel narrower than broader vendor-neutral research, and some advanced teams will want deeper scenario labs after the fundamentals.',
        },
        {
          id: 'benchmark-enterprise',
          title: 'Enterprise upskilling platforms',
          content:
            'Pluralsight, LinkedIn Learning, and O’Reilly serve organizations that need scalable enablement beyond a single tutorial.\n\nPluralsight stands out for structured paths, team analytics, and technical-audience fit. LinkedIn Learning is strongest for fast professional upskilling and executive-friendly course packaging. O’Reilly differentiates with live learning, books, and broader AI-for-engineering context.\n\nWeakness: freshness depends on instructor update cadence, and some offerings are lighter on interactive IDE-based labs than official training.',
        },
        {
          id: 'benchmark-marketplace',
          title: 'Marketplace course providers',
          content:
            'Coursera and Udemy compete on accessibility and breadth.\n\nCoursera is useful when buyers want certificates, guided structure, and university- or vendor-backed framing. Udemy offers the largest variety of practical Copilot courses, often including niche use cases such as test generation, documentation, and prompt engineering.\n\nWeakness: quality varies more by instructor, and buyers must actively check update dates to avoid stale feature coverage.',
        },
        {
          id: 'benchmark-niche',
          title: 'Specialist and custom providers',
          content:
            'DataCamp and custom enterprise providers play narrower but valuable roles.\n\nDataCamp is most compelling for data and Python-heavy teams that want browser-based practice. Private training providers are strongest when organizations need custom repositories, governance workshops, and role-specific change management.\n\nWeakness: specialist providers rarely cover the whole market, while bespoke engagements can be expensive and less reusable outside the original client scope.',
        },
      ],
    },
    {
      id: 'buyer-evaluation',
      title: 'Buyer evaluation criteria',
      description: 'What to measure when selecting a Copilot content partner.',
      duration: '10 min',
      steps: [
        {
          id: 'criteria-content',
          title: 'Content quality and relevance',
          content:
            'Use the following criteria to compare vendors:\n• Feature freshness: are Copilot Chat, review workflows, agents, and CLI scenarios included?\n• Hands-on depth: do learners practice realistic tasks or just watch demos?\n• Role coverage: are there tracks for engineers, leads, admins, and executives?\n• Governance: is there explicit coverage of responsible use, privacy, and policy guardrails?',
        },
        {
          id: 'criteria-commercial',
          title: 'Commercial and operational fit',
          content:
            'Commercial fit matters as much as course quality.\n\nAssess whether the platform supports seat management, learning analytics, SSO, enterprise procurement, and integration with existing L&D systems. Subscription libraries often simplify procurement, while custom training providers win when internal workflows are too specialized for catalog content.',
        },
        {
          id: 'criteria-risks',
          title: 'Key risks and gaps',
          content:
            'The largest buyer risks are stale content, shallow labs, and poor translation into actual team behavior.\n\nA course can score well on branding yet still fail to move adoption if it does not cover repository-specific prompting, review workflows, secure usage norms, and measurement after launch. Buyers should validate how often the provider refreshes lessons and whether examples match the languages and workflows used by their teams.',
        },
      ],
    },
    {
      id: 'recommendations',
      title: 'Recommendations and 12-month outlook',
      description: 'Which platform mix to choose for different audiences and what to expect next.',
      duration: '10 min',
      steps: [
        {
          id: 'recommendation-audiences',
          title: 'Best-fit recommendations by audience',
          content:
            'Recommended platform mix:\n• Individual developers: start with GitHub Learn or Microsoft Learn, then add Udemy or Coursera for broader examples.\n• Engineering managers: combine official training with LinkedIn Learning or O’Reilly for adoption strategy and leadership context.\n• Enterprise enablement teams: prioritize Pluralsight or custom providers when analytics, governance, and rollout scale matter.\n• Data-focused teams: supplement with DataCamp if Copilot usage centers on notebooks, Python, or analytics workflows.',
        },
        {
          id: 'recommendation-outlook',
          title: '12-month market outlook',
          content:
            'Over the next 12 months, the strongest providers will shift from generic “AI coding assistant” content toward workflow-level enablement.\n\nExpect more lessons focused on code review, agentic development, repository context, evaluation of AI output, and organizational policy. Platforms that cannot refresh quickly will lose ground to official ecosystems and premium enterprise training vendors.',
        },
        {
          id: 'recommendation-action-plan',
          title: 'Practical action plan',
          content:
            'A pragmatic buying motion looks like this:\n1. Use official content to establish a shared baseline.\n2. Pilot one external provider with a small engineering group.\n3. Measure time-to-first-use, weekly active usage, and qualitative confidence.\n4. Add role-based or bespoke training only after identifying real workflow gaps.\n\nThis staged approach limits spending while still giving teams a clear path from awareness to durable adoption.',
        },
      ],
    },
  ],
};

export const allCourses: Course[] = [marketResearchCourse];
