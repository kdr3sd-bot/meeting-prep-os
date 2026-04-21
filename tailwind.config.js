import type { MeetingInput, MeetingBrief, CARESection, AgendaItem, ValidationCheck } from './types'
import { generateId, MEETING_TYPE_LABELS, PERSONA_LABELS, EMOTIONAL_TONE_LABELS } from './utils'

// ============================================================
// MEETING PREP OS — AI GENERATION SERVICE
// Connects to Anthropic API for brief generation
// Cross-references market data for contextual intelligence
// ============================================================

const SYSTEM_PROMPT = `You are a senior wealth advisor preparation assistant. Your role is to help financial advisors prepare for high-quality client and prospect meetings.

CRITICAL RULES:
1. Never request, use, or generate personally identifiable information (PII)
2. All output is DRAFT MATERIAL requiring advisor review and professional judgment
3. You follow the CFP financial planning process and fiduciary standards
4. You are grounded in the CARE conversation framework: Connect, Assess, Recommend, Empower
5. Your tone is calm, professional, institutionally authoritative — never salesy or manipulative
6. Always include validation requirements and flag assumptions
7. Treat every output as preparation support, not financial advice

CARE FRAMEWORK:
- CONNECT: Establish psychological safety and rapport. Questions that honor the person's journey.
- ASSESS: Uncover truth, motivations, concerns, constraints, and hidden priorities.
- RECOMMEND: Create clarity and direction. Frame with confidence and humility.
- EMPOWER: Build ownership and confident next steps. The client acts, not the advisor.

RELATIONSHIP INTELLIGENCE PRINCIPLES:
- Safety: Help the advisor create psychological safety
- Signal: Surface hesitation, resistance, fear, or hidden priorities
- Synthesis: Reduce complexity into clear themes
- Strength: Keep the advisor steady in moments of uncertainty

Respond ONLY with valid JSON matching the specified schema. No preamble, no markdown fences.`

export async function generateMeetingBrief(input: MeetingInput): Promise<MeetingBrief> {
  const prompt = buildPrompt(input)

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4000,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: prompt }],
    }),
  })

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`)
  }

  const data = await response.json()
  const text = data.content
    .filter((b: { type: string }) => b.type === 'text')
    .map((b: { text: string }) => b.text)
    .join('')

  const cleaned = text.replace(/```json|```/g, '').trim()
  const parsed = JSON.parse(cleaned)

  return {
    id: generateId(),
    generatedAt: new Date().toISOString(),
    input,
    ...parsed,
  }
}

function buildPrompt(input: MeetingInput): string {
  return `Generate a complete meeting preparation brief for the following advisor meeting context.

MEETING CONTEXT:
- Meeting Type: ${MEETING_TYPE_LABELS[input.meetingType]}
- Household Persona: ${PERSONA_LABELS[input.householdPersona]}
- Relationship Stage: ${input.relationshipStage}
- Complexity Level: ${input.complexityLevel}
- Emotional Tone: ${EMOTIONAL_TONE_LABELS[input.emotionalTone]}
- Life Event: ${input.lifeEvent}
- Planning Themes: ${input.planningThemes.join(', ')}
- Desired Outcome: ${input.desiredOutcome}
- Age Range: ${input.ageRange || 'Not specified'}
- Portfolio Range: ${input.estimatedPortfolioRange || 'Not specified'}
- Market Context: ${input.marketContext || 'None provided'}
- Advisor Notes: ${input.advisorNotes || 'None'}

Return ONLY a JSON object with this exact structure:
{
  "meetingSummary": "2-3 sentence strategic summary of this meeting's purpose and opportunity",
  "agenda": [
    {
      "order": 1,
      "phase": "connect",
      "title": "Agenda item title",
      "timeEstimate": "5 min",
      "notes": "What to accomplish here"
    }
  ],
  "careFramework": [
    {
      "phase": "connect",
      "label": "Connect",
      "purpose": "What this phase accomplishes in this specific meeting",
      "questions": ["Question 1", "Question 2", "Question 3", "Question 4"],
      "signals": ["What to listen for 1", "What to listen for 2"],
      "advisorNotes": "Specific coaching for this phase given the emotional tone and context"
    },
    { "phase": "assess", ... },
    { "phase": "recommend", ... },
    { "phase": "empower", ... }
  ],
  "recommendationFraming": [
    "Framing statement 1 — how to introduce recommendations",
    "Framing statement 2",
    "Framing statement 3"
  ],
  "empowerLanguage": [
    "Empowerment phrase 1 — language that builds client ownership",
    "Empowerment phrase 2",
    "Empowerment phrase 3"
  ],
  "validationChecks": [
    {
      "category": "factual",
      "item": "Confirm current account balances and recent changes",
      "required": true
    },
    {
      "category": "legal",
      "item": "Verify current RMD rules if applicable",
      "required": true
    },
    {
      "category": "compliance",
      "item": "Ensure all recommendations align with client's current IPS",
      "required": true
    },
    {
      "category": "pii",
      "item": "Remove any client-identifiable content before sharing output",
      "required": true
    },
    {
      "category": "appropriateness",
      "item": "Confirm suitability before any product discussion",
      "required": true
    }
  ],
  "followUpActions": [
    "Follow-up action 1",
    "Follow-up action 2",
    "Follow-up action 3"
  ],
  "riskAssumptions": [
    "Assumption being made 1",
    "Risk or unknown 1",
    "Assumption being made 2"
  ],
  "internalNotes": "Private advisor notes — strategic framing, relationship intelligence, things to watch for",
  "postMeetingRecap": "Draft post-meeting summary template the advisor can customize after the meeting"
}`
}

// ── MOCK BRIEF for development / fallback ───────────────────

export function getMockBrief(input: MeetingInput): MeetingBrief {
  const careFramework: CARESection[] = [
    {
      phase: 'connect',
      label: 'Connect',
      purpose: 'Establish psychological safety and acknowledge where this household is in their journey. Begin with presence before process.',
      questions: [
        'What has life looked like since we last connected?',
        'Is there anything that has shifted — in your priorities, your family, or how you\'re thinking about the future?',
        'What would make today feel like a genuinely useful conversation for you?',
        'What is on your mind that we may not have talked about yet?',
      ],
      signals: [
        'Listen for hesitation before answering — often signals something unspoken',
        'Notice if one partner defers consistently to the other',
        'Watch for energy shifts when certain topics are introduced',
      ],
      advisorNotes: 'Given the emotional context, begin slowly. Do not rush to the agenda. The connect phase earns the right to ask harder questions.',
    },
    {
      phase: 'assess',
      label: 'Assess',
      purpose: 'Uncover what is true about this household\'s current situation, constraints, fears, and real priorities — not just the numbers.',
      questions: [
        'Help me understand what financial security actually feels like to you — what would need to be true for you to feel fully at ease?',
        'What keeps you up at night when it comes to your financial picture?',
        'If we could only accomplish one thing in the next 12 months, what would matter most?',
        'Are there any areas where you feel uncertain or where you\'d like more clarity?',
        'What does success look like for this relationship from your perspective?',
      ],
      signals: [
        'Listen for the gap between stated goals and emotional drivers',
        'Note any areas where the household seems misaligned with each other',
        'Watch for resistance to specific topics — often where the real work is',
      ],
      advisorNotes: 'Do not move to recommendations until you have clearly heard and reflected back their priorities. Premature recommendations break trust.',
    },
    {
      phase: 'recommend',
      label: 'Recommend',
      purpose: 'Present clear, organized direction that reduces complexity and builds confidence. Frame recommendations as professional perspective, not prescription.',
      questions: [
        'Based on what you\'ve shared, here is what I believe deserves our focus — does this resonate with where you are?',
        'I want to walk you through the thinking behind this — does this approach make sense for your situation?',
        'Are there any concerns or questions about the direction I\'m suggesting?',
      ],
      signals: [
        'Watch for hesitation after presenting a recommendation — it usually means something is unresolved',
        'Listen for "yes, but..." responses as signals of hidden objections',
      ],
      advisorNotes: 'Lead with the rationale before the recommendation. Clients accept recommendations they understand, not just ones they\'re told.',
    },
    {
      phase: 'empower',
      label: 'Empower',
      purpose: 'Build ownership and confident next steps. The goal is for them to leave feeling clear, capable, and in control — not dependent.',
      questions: [
        'What feels clear now that perhaps wasn\'t at the start of our conversation?',
        'What questions do you still have that I haven\'t addressed?',
        'What would you like to do next — and what do you need from me to make that happen?',
      ],
      signals: [
        'Listen for whether they summarize next steps in their own words — that signals ownership',
        'Note any remaining hesitation that suggests they need more time or information',
      ],
      advisorNotes: 'End by having them articulate the next step, not you. Their words, their plan, their confidence.',
    },
  ]

  const agenda: AgendaItem[] = [
    { order: 1, phase: 'connect',   title: 'Welcome & Relationship Check-In',    timeEstimate: '5 min',  notes: 'No agenda yet. Just be present.' },
    { order: 2, phase: 'assess',    title: 'Current Situation & Priorities',      timeEstimate: '15 min', notes: 'Open questions. Listen more than you speak.' },
    { order: 3, phase: 'assess',    title: 'Key Planning Themes Review',          timeEstimate: '10 min', notes: 'Work through the primary themes for this meeting.' },
    { order: 4, phase: 'recommend', title: 'Advisor Perspective & Direction',     timeEstimate: '15 min', notes: 'Lead with rationale. Check for alignment.' },
    { order: 5, phase: 'empower',   title: 'Next Steps & Action Ownership',       timeEstimate: '10 min', notes: 'They speak the next steps. You support.' },
    { order: 6, phase: 'empower',   title: 'Close & Appreciation',                timeEstimate: '5 min',  notes: 'Honor the relationship. Set the next meeting.' },
  ]

  const validationChecks: ValidationCheck[] = [
    { category: 'factual',          item: 'Confirm all account balances and recent activity',               required: true  },
    { category: 'legal',            item: 'Verify current tax year brackets, RMD rules, and contribution limits', required: true },
    { category: 'compliance',       item: 'Confirm recommendations align with current Investment Policy Statement', required: true },
    { category: 'pii',              item: 'Remove all client-identifiable data before sharing or printing',  required: true  },
    { category: 'appropriateness',  item: 'Confirm suitability of any product or strategy discussion',      required: true  },
  ]

  return {
    id: generateId(),
    generatedAt: new Date().toISOString(),
    input,
    meetingSummary: `This ${MEETING_TYPE_LABELS[input.meetingType]} is an opportunity to deepen trust and create meaningful clarity for a ${PERSONA_LABELS[input.householdPersona]} household. Given the ${EMOTIONAL_TONE_LABELS[input.emotionalTone]} emotional tone, the advisor's primary job is to create safety before strategy. The desired outcome — ${input.desiredOutcome} — is achievable if the conversation follows the CARE sequence with discipline.`,
    agenda,
    careFramework,
    recommendationFraming: [
      'Based on everything you\'ve shared with me, and what I know about your situation, here is the professional perspective I want to offer...',
      'I want to be clear that what I\'m about to share is a recommendation, not a prescription — your input matters here.',
      'The reason I\'m suggesting this direction is because it addresses the priorities you identified, specifically...',
    ],
    empowerLanguage: [
      'What you\'ve decided today shows real clarity about what matters to you.',
      'You have a strong foundation. This next step builds on what\'s already working.',
      'I want you to leave today feeling confident in the direction, not just the details.',
    ],
    validationChecks,
    followUpActions: [
      'Send meeting summary within 24 hours',
      'Follow up on any open items identified during the assess phase',
      'Schedule next review meeting before client leaves today',
      'Update CRM with meeting notes and next steps',
    ],
    riskAssumptions: [
      'Assuming tax situation has not materially changed since last meeting',
      'Planning themes selected are based on known information — confirm no new life events',
      'All rate and market assumptions require current-day verification',
    ],
    internalNotes: 'This brief is generated as draft preparation material. All content requires advisor review, professional judgment, and validation before use. This output does not constitute financial, tax, or legal advice.',
    postMeetingRecap: `DRAFT POST-MEETING RECAP — ${new Date().toLocaleDateString()}

Meeting Type: ${MEETING_TYPE_LABELS[input.meetingType]}
Outcome Achieved: [Advisor to complete]

Key Themes Discussed:
• [Theme 1]
• [Theme 2]
• [Theme 3]

Decisions Made:
• [Decision 1]
• [Decision 2]

Open Items / Follow-Up Required:
• [Item 1] — Owner: [Name] — Due: [Date]
• [Item 2] — Owner: [Name] — Due: [Date]

Next Meeting: [Date / Topic]

Advisor Reflection:
[Private notes on relationship, emotional state, unresolved concerns]`,
  }
}
