import { afterNextRender, Component, ElementRef, signal, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';

interface HealthcareWorkflow {
  number: string;
  title: string;
  icon: string;
  introduction: string;
  steps: string[];
  outcomes: string[];
  flow: string[];
  review: string;
}

interface ContentGroup {
  title: string;
  subtitle?: string;
  icon?: string;
  items: string[];
}

@Component({
  selector: 'app-healthcare-agentic-ai-solutions',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './healthcare-agentic-ai-solutions.html',
  styleUrl: './healthcare-agentic-ai-solutions.css',
})
export class HealthcareAgenticAiSolutions {
  constructor() {
    afterNextRender(() => {
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
      if (navigation?.type === 'reload') {
        window.scrollTo(0, 0);
      }
    });
  }

  @ViewChild('articleIndex', { static: true })
  private readonly articleIndex!: ElementRef<HTMLElement>;

  readonly showBackToMenu = signal(false);

  readonly navigation = [
    { id: 'capabilities', label: 'Agent capabilities' },
    { id: 'use-cases', label: 'Use cases' },
    { id: 'coverage', label: 'RCM coverage' },
    { id: 'human-oversight', label: 'Human oversight' },
    { id: 'systems', label: 'Systems & integration' },
    { id: 'governance', label: 'Governance' },
    { id: 'who-we-serve', label: 'Who we serve' },
    { id: 'pilot', label: 'Start a pilot' },
  ];

  readonly capabilities = [
    'Read structured and unstructured data from claims, remittances, payer portals, EHRs, and supporting documents',
    'Execute repetitive revenue cycle tasks with minimal manual intervention',
    'Identify exceptions that need human review and route them to the right specialist',
    'Maintain audit trails, status updates, and workflow documentation',
    'Support compliance-focused, human-in-the-loop decision-making',
  ];

  readonly agentSteps = [
    {
      number: '1',
      title: 'Read',
      detail: 'claims, EHR, portals',
      icon: 'ph-file-text',
    },
    {
      number: '2',
      title: 'Decide',
      detail: 'apply payer rules',
      icon: 'ph-brain',
    },
    {
      number: '3',
      title: 'Act',
      detail: 'update systems',
      icon: 'ph-arrows-out-cardinal',
    },
  ];

  readonly workflows: HealthcareWorkflow[] = [
    {
      number: '01',
      title: 'Prior Authorization',
      icon: 'ph-notepad',
      introduction:
        'Prior authorization is one of the most time-consuming barriers between patient care and reimbursement. Everlume’s AI-enabled workflow reduces manual intake, documentation gathering, follow-up, and status tracking.',
      steps: [
        'Collects and validates authorization requirements by payer, procedure, diagnosis, and plan',
        'Identifies missing clinical documentation and requests follow-up from the right team',
        'Prepares and submits authorization packets using payer-specific requirements',
        'Tracks submission status and follows up on pending requests',
        'Flags urgent, complex, or high-risk cases for staff review',
        'Updates the EHR, practice management system, or RCM platform with status',
        'Handles retro auth by assembling medical-necessity packets and filing appeals',
      ],
      outcomes: [
        'Faster authorization turnaround',
        'Reduced manual touchpoints',
        'Fewer preventable authorization-related denials',
        'Improved visibility into pending authorizations',
        'More staff time for complex cases and patient-facing work',
      ],
      flow: [
        'Validate payer requirements',
        'Gather documentation',
        'Submit packet',
        'Track and follow up',
      ],
      review: 'Urgent or high-risk case review',
    },
    {
      number: '02',
      title: 'Denial Management',
      icon: 'ph-warning-circle',
      introduction:
        'Denials erode revenue and consume valuable staff time. Everlume helps organizations identify denial patterns, prioritize recoverable claims, and automate follow-up workflows.',
      steps: [
        'Ingests denial data from clearinghouses, payers, EHRs, and billing systems',
        'Classifies denials by reason code, payer, department, provider, service line, and root cause',
        'Distinguishes preventable denials from appeals needing clinical or documentation support',
        'Assembles appeal packets and identifies missing or inconsistent information',
        'Drafts appeal narratives for staff review and approval',
        'Tracks deadlines, resubmissions, and recovery outcomes, and surfaces root-cause insights',
      ],
      outcomes: [
        'Improved denial prevention and appeal prioritization',
        'Faster identification of recoverable revenue',
        'Reduced rework and duplicate follow-up',
        'Clearer insight into payer behavior and operational gaps',
        'Stronger feedback loop between front-end, mid-cycle, and back-end teams',
      ],
      flow: [
        'Ingest denials',
        'Classify by root cause',
        'Assemble appeal packet',
        'Track recovery',
      ],
      review: 'Approve appeal narrative',
    },
    {
      number: '03',
      title: 'AR Follow-Up',
      icon: 'ph-clock-counter-clockwise',
      introduction:
        'Aging accounts receivable can quietly become uncollectible revenue. Everlume helps teams work AR strategically by prioritizing accounts by balance, payer, aging, denial status, and likelihood of recovery.',
      steps: [
        'Prioritizes AR worklists using configurable business rules',
        'Identifies accounts needing payer follow-up, patient communication, documentation, or appeal',
        'Automates routine status checks and follow-up tasks',
        'Flags stalled claims, duplicate accounts, and accounts nearing timely-filing limits',
        'Coordinates handoffs between billing, coding, clinical documentation, and patient financial services',
        'Provides dashboards for AR aging, collector productivity, and recovery performance',
      ],
      outcomes: [
        'More focused AR follow-up',
        'Reduced aged AR and write-off risk',
        'Improved collector productivity',
        'Better visibility into cash-flow barriers',
        'Faster resolution of high-value accounts',
      ],
      flow: [
        'Prioritize worklist',
        'Run routine follow-ups',
        'Flag stalled accounts',
        'Report on recovery',
      ],
      review: 'Resolve high-value accounts',
    },
    {
      number: '04',
      title: 'Automated Claim Status',
      icon: 'ph-magnifying-glass',
      introduction:
        'Checking claim status manually across payer portals is slow, fragmented, and difficult to scale. Everlume monitors claims throughout the reimbursement lifecycle.',
      steps: [
        'Checks claim status across supported payer channels and portals',
        'Identifies claims that are pending, paid, denied, rejected, or requiring action',
        'Detects status changes and assigns next-step workflows automatically',
        'Flags claims with no movement, unusual delays, or missing remittance data',
        'Updates claim status in the organization’s RCM or billing platform',
        'Escalates exceptions to billing specialists when needed',
      ],
      outcomes: [
        'Reduced manual portal navigation',
        'Earlier identification of at-risk claims',
        'Improved claim follow-up coverage',
        'Faster escalation of payment delays',
        'Better operational visibility across the claims lifecycle',
      ],
      flow: [
        'Check payer portals',
        'Detect status changes',
        'Assign next step',
        'Update billing platform',
      ],
      review: 'Billing specialist handles exceptions',
    },
    {
      number: '05',
      title: 'Eligibility and Benefits Verification',
      icon: 'ph-identification-card',
      introduction:
        'Eligibility errors at the front end create avoidable denials, patient billing issues, and rework later. Everlume helps verify coverage earlier and more consistently.',
      steps: [
        'Verifies patient eligibility and active coverage before or at the time of service',
        'Retrieves deductible, copay, coinsurance, out-of-pocket status, and plan limitations where available',
        'Identifies coverage gaps, inactive policies, and potential coordination-of-benefits issues',
        'Checks service-specific coverage requirements and authorization indicators',
        'Flags discrepancies for front-desk, patient access, or financial counseling teams',
        'Documents verification results in the patient record or RCM workflow',
        'Runs coverage discovery for self-pay or unknown-insurance patients using third-party data and payer queries',
      ],
      outcomes: [
        'Fewer eligibility-related denials',
        'More accurate patient financial estimates',
        'Reduced front-end rework',
        'Improved patient financial experience',
        'Stronger handoff between scheduling, registration, and billing teams',
      ],
      flow: [
        'Verify active coverage',
        'Retrieve benefit details',
        'Detect gaps and COB issues',
        'Document in record',
      ],
      review: 'Patient access reviews discrepancies',
    },
    {
      number: '06',
      title: 'Denial Prevention (Pre-Bill)',
      icon: 'ph-shield-check',
      introduction:
        'Catch likely denials before the claim leaves your organization. Agents scrub each claim, score its denial risk, and fix or route what they find.',
      steps: [
        'Applies standard edits: NCCI PTP/MUE, LCD/NCD, bundling, frequency limits, and insurance validity',
        'Matches claims to payer- and plan-specific rules, known denial patterns, and recent policy updates',
        'Scores denial probability from historical patterns and explains the top risk factors',
        'Creates findings with rule source, severity, and recommended action',
        'Auto-corrects low-risk, high-confidence issues such as a missing modifier or wrong place of service',
        'Rescrubs, logs every change and rationale, and feeds outcomes back into the risk models',
      ],
      outcomes: [
        'Fewer preventable denials',
        'Cleaner first-pass claims',
        'Findings routed to Coding QA, CDI, Prior Auth, Billing, or Revenue Integrity',
        'Documented rationale for every edit and override',
      ],
      flow: [
        'Ingest claim and context',
        'Scrub and score denial risk',
        'Auto-fix low-risk issues',
        'Rescrub and release',
      ],
      review: 'Coder reviews ambiguous findings',
    },
    {
      number: '07',
      title: 'Cash Posting and Underpayment Detection',
      icon: 'ph-currency-dollar',
      introduction:
        'Payments only help when they’re posted correctly. Agents post 835 ERAs, reconcile them, and compare what was paid against what your contracts say should have been.',
      steps: [
        'Ingests 835 ERAs and lockbox files and matches them to claims and patient accounts',
        'Auto-posts payments, contractual adjustments, and patient responsibility',
        'Flags unmatched payments, credit balances, unexpected write-offs, and expected-versus-paid gaps',
        'Compares paid amounts to contracted fee schedules and calculates shortfalls per claim',
        'Generates payer inquiries or reconsideration requests with contract references',
        'Reconciles postings to bank deposits and produces daily or weekly cash reports',
      ],
      outcomes: [
        'Faster, more accurate posting',
        'Underpayments surfaced instead of silently absorbed',
        'Systemic payer patterns escalated to contract management',
        'Daily visibility into cash performance',
      ],
      flow: [
        'Ingest ERA and payment files',
        'Auto-post and flag exceptions',
        'Compare to fee schedules',
        'Dispute and reconcile',
      ],
      review: 'Large recoveries and unusual credit balances',
    },
    {
      number: '08',
      title: 'Charge Capture and Coding Validation',
      icon: 'ph-clipboard-text',
      introduction:
        'For high-volume service lines, revenue can be lost before the claim exists. Agents map documentation to codes, spot missing charges, and enforce payer edits before billing.',
      steps: [
        'Pulls notes, orders, and reports via FHIR/HL7 or EHR APIs',
        'Suggests CPT/HCPCS/ICD-10 codes and modifiers, checked against payer policies and client guidelines',
        'Detects missing charges such as infusions, implants, and supplies',
        'Validates each code against the clinical note and flags level or conflict discrepancies',
        'Enforces bundling, frequency, age/gender, and site-of-service edits',
        'Learns from coder decisions and downstream denials',
      ],
      outcomes: [
        'Fewer missed charges',
        'Documentation-backed coding',
        'Claims less likely to deny for coding or coverage reasons',
        'Audit-ready rationale for every override',
      ],
      flow: [
        'Ingest encounter documentation',
        'Suggest codes, find missing charges',
        'Validate and apply payer edits',
        'Release charges',
      ],
      review: 'Coder accepts, modifies, or overrides',
    },
  ];

  readonly coverage = [
    {
      area: 'Patient Access',
      capability: 'Eligibility and benefits verification, coverage-gap detection',
      value: 'Fewer front-end denials',
    },
    {
      area: 'Authorization',
      capability: 'Prior authorization intake, documentation tracking, status follow-up',
      value: 'Faster approvals and fewer delays',
    },
    {
      area: 'Claims',
      capability: 'Automated claim-status monitoring and exception routing',
      value: 'Improved follow-up coverage',
    },
    {
      area: 'Denials',
      capability: 'Denial classification, appeal preparation, and root-cause analytics',
      value: 'Higher recovery potential',
    },
    {
      area: 'AR',
      capability: 'Intelligent worklists, follow-up automation, and escalation',
      value: 'Reduced aged AR',
    },
    {
      area: 'Pre-Bill',
      capability: 'Claim scrubbing, denial-risk scoring, charge capture and coding validation',
      value: 'Cleaner claims, fewer missed charges',
    },
    {
      area: 'Cash Posting',
      capability: '835 ERA posting, reconciliation, underpayment detection',
      value: 'Accurate cash and recovered shortfalls',
    },
    {
      area: 'Operations',
      capability: 'Workflow visibility, exception management, and performance reporting',
      value: 'More scalable RCM operations',
    },
  ];

  readonly humanOversight = [
    'Automate repetitive, high-volume tasks',
    'Surface exceptions for trained RCM professionals',
    'Preserve auditability and workflow transparency',
    'Support payer-specific and client-specific business rules',
    'Enable continuous refinement as payer requirements and workflows evolve',
  ];

  readonly systemLayers: ContentGroup[] = [
    {
      title: 'Channel and Integration',
      subtitle: 'Where agents connect',
      icon: 'ph-plugs-connected',
      items: [
        'EHR / PM / RCM',
        'Clearinghouse',
        'Payer portals and APIs',
        'Client portals',
        'Email / SMS',
        'Ops tools',
      ],
    },
    {
      title: 'Agentic Execution',
      subtitle: 'Domain agents doing the work',
      icon: 'ph-robot',
      items: [
        'Eligibility and Coverage',
        'Prior Authorization',
        'Claim Scrubber and Denial Prevention',
        'Denial Management and Appeals',
        'AR Follow-Up and Claim Status',
        'Cash Posting and Underpayment',
        'Charge Capture and Coding Validation',
      ],
    },
    {
      title: 'Orchestration and Policy',
      subtitle: 'Coordination and control',
      icon: 'ph-arrows-left-right',
      items: [
        'Workflow engine',
        'Event bus',
        'Policy-as-code',
        'Routing and SLAs',
        'Human-in-the-loop gates',
      ],
    },
    {
      title: 'Data and Intelligence',
      subtitle: 'What agents know',
      icon: 'ph-database',
      items: [
        'Secure PHI data stores',
        'Document store',
        'RAG indexes',
        'Payer rules and contracts',
        'Models and analytics',
        'Audit logs',
      ],
    },
  ];

  readonly integrations: ContentGroup[] = [
    {
      title: 'EHR, PM and RCM platforms',
      icon: 'ph-first-aid-kit',
      items: [
        'FHIR, HL7, and vendor APIs',
        'Read orders, clinicals, and encounters',
        'Write back auth status, claim status, and charges',
      ],
    },
    {
      title: 'Clearinghouses',
      icon: 'ph-arrows-left-right',
      items: [
        '837 claims and 835 ERAs',
        '276/277 status and 270/271 eligibility',
        '278 authorization and 999/TA1 acknowledgments',
      ],
    },
    {
      title: 'Payer portals and APIs',
      icon: 'ph-globe',
      items: [
        'Payer APIs where available',
        'Portal automation, including MFA handling',
        'Fax and scripted phone calls where portals are unavailable',
      ],
    },
    {
      title: 'Documents and communications',
      icon: 'ph-files',
      items: [
        'Automated fax with digital cover sheets and tracking',
        'Secure email, SMS, and patient portals',
        'Secure store for clinicals, appeal letters, and EOBs',
      ],
    },
    {
      title: 'Rules, contracts and policy',
      icon: 'ph-book-open-text',
      items: [
        'Payer prior auth and claim edit rules',
        'Contracts and fee schedules',
        'Payer policies, bulletins, and client SOPs',
      ],
    },
    {
      title: 'Client portals and ops tools',
      icon: 'ph-layout',
      items: [
        'Role-based work queues with full case context',
        'Dashboards and client reporting',
        'Operations copilot for KPIs and anomalies',
      ],
    },
  ];

  readonly riskTiers = [
    {
      title: 'Low risk: auto-execute',
      icon: 'ph-check-circle',
      description: 'Routine eligibility checks and standard cash posting.',
    },
    {
      title: 'Medium risk: sampled review',
      icon: 'ph-eye',
      description: 'Agents act, and specialists review a sample after the fact.',
    },
    {
      title: 'High risk: pre-approval',
      icon: 'ph-hand',
      description:
        'Large underpayment disputes, high-value appeals, and coding overrides on complex cases need sign-off first.',
    },
  ];

  readonly safeguards: ContentGroup[] = [
    {
      title: 'Isolation',
      icon: 'ph-lock-key',
      items: [
        'Private VPC with no public ingress to PHI services',
        'Private endpoints for model inference and vector stores',
        'Separate raw PHI, de-identified analytics, and contract zones',
      ],
    },
    {
      title: 'Encryption',
      icon: 'ph-lock-key-open',
      items: [
        'TLS 1.2+ in transit',
        'AES-256 at rest, including indexes and logs',
        'HSM-backed key management with rotation',
      ],
    },
    {
      title: 'Access and minimum necessary',
      icon: 'ph-identification-card',
      items: [
        'MFA and SSO for all users',
        'Role- and attribute-based access for people and agents',
        'Agents see only the PHI fields a task needs',
      ],
    },
    {
      title: 'Audit and monitoring',
      icon: 'ph-monitor',
      items: [
        'Immutable, tamper-evident log of PHI access, agent inferences, exports, and policy decisions',
        'Retained six years or more',
        'SIEM with anomaly alerts',
      ],
    },
    {
      title: 'Vendor management',
      icon: 'ph-handshake',
      items: [
        'BAAs with every vendor that touches PHI',
        'Encryption, access, and audit capabilities verified',
      ],
    },
    {
      title: 'Model and agent registry',
      icon: 'ph-robot',
      items: [
        'Version, owner, intended use, risk tier, and performance',
        'Periodic risk analyses across the AI pipeline',
      ],
    },
  ];

  readonly audiences = [
    'Hospitals and health systems',
    'Physician groups and multi-specialty practices',
    'Ambulatory surgery centers',
    'Behavioral health providers',
    'Durable medical equipment suppliers',
    'Laboratories and diagnostic providers',
    'Federally Qualified Health Centers',
    'Community Health Centers',
    'Rural Health Clinics',
    'Critical Access Hospitals',
    'RCM companies and billing organizations',
  ];

  readonly differentiators = [
    {
      title: 'RCM-focused AI',
      description:
        'Solutions designed around real revenue cycle workflows, not generic automation.',
    },
    {
      title: 'Human-in-the-loop model',
      description:
        'AI accelerates work while specialists manage exceptions and complex decisions.',
    },
    {
      title: 'Workflow integration',
      description:
        'Designed to complement existing EHR, practice management, clearinghouse, and RCM systems.',
    },
    {
      title: 'Scalable delivery',
      description:
        'Expand capacity without proportionally increasing administrative headcount.',
    },
    {
      title: 'Actionable insight',
      description:
        'Operational data becomes prioritized worklists, denial insights, and performance visibility.',
    },
  ];

  readonly pilotSteps = [
    {
      number: '1',
      title: 'Choose a workflow',
      description:
        'Prior auth, denials, AR and claim status, eligibility, cash posting, or coding validation.',
    },
    {
      number: '2',
      title: 'Connect and configure',
      description:
        'Link your EHR, clearinghouse, and payer channels. Set your rules, risk tiers, and review gates.',
    },
    {
      number: '3',
      title: 'Run with specialists in control',
      description:
        'Agents handle the routine work. Exceptions go to your team with full context and an audit trail.',
    },
    {
      number: '4',
      title: 'Review results',
      description:
        'Compare performance to your baseline, then decide where to expand.',
    },
  ];

  onSectionNavigationClick(): void {
    this.showBackToMenu.set(true);
  }

  returnToNavigationMenu(): void {
    this.showBackToMenu.set(false);
    this.articleIndex.nativeElement.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
      block: 'start',
    });
  }
}
