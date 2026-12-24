import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface FleetCard {
  icon: string;
  title: string;
  description: string;
}

interface FleetCapability {
  number: string;
  icon: string;
  title: string;
  description: string;
  actions: string[];
}

interface FleetLifecycleStage extends FleetCard {
  number: string;
  phase: string;
}

interface FleetFaq {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-fleet-transportation',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './fleet-transportation.html',
  styleUrl: './fleet-transportation.css',
})
export class FleetTransportation {
  scrollToSection(event: Event, sectionId: string): void {
    event.preventDefault();

    const section = document.getElementById(sectionId);
    if (!section) {
      return;
    }

    history.replaceState(null, '', `#${sectionId}`);
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  readonly trustSignals = [
    'Business-first AI',
    'Connected enterprise systems',
    'Human-governed automation',
    'Measurable business outcomes',
  ];

  readonly frictionPoints = [
    'Fragmented fleet information across multiple platforms',
    'Manual exception handling and follow-ups',
    'Disconnected compliance and operational workflows',
    'Limited visibility into cost and utilization drivers',
    'Slow decisions across vendors, drivers and departments',
    'Insights that do not translate into timely action',
  ];

  readonly principles: FleetCard[] = [
    {
      icon: 'ph-plugs-connected',
      title: 'Connect',
      description:
        'Bring together fleet, telematics, financial, compliance and operational information in one connected environment.',
    },
    {
      icon: 'ph-brain',
      title: 'Understand',
      description:
        'Use AI to interpret operational context, identify exceptions, evaluate dependencies and surface emerging risks.',
    },
    {
      icon: 'ph-arrows-left-right',
      title: 'Orchestrate',
      description:
        'Coordinate people, workflows, vendors and enterprise applications to move operational work forward.',
    },
    {
      icon: 'ph-play-circle',
      title: 'Execute',
      description:
        'Automate approved actions, initiate workflows, update records and manage follow-ups across systems.',
    },
    {
      icon: 'ph-shield-check',
      title: 'Govern',
      description:
        'Maintain decision traceability, permissions, approval checkpoints and human accountability.',
    },
    {
      icon: 'ph-chart-line-up',
      title: 'Improve',
      description:
        'Learn from outcomes, operating patterns and performance indicators to continuously refine workflows.',
    },
  ];

  readonly lifecycle: FleetLifecycleStage[] = [
    {
      number: '01',
      phase: 'ACQUIRE',
      icon: 'ph-compass-tool',
      title: 'Strategic planning & acquisition',
      description: 'Asset specification, procurement coordination, capital planning and lifecycle cost intelligence.',
    },
    {
      number: '02',
      phase: 'OPERATE',
      icon: 'ph-steering-wheel',
      title: 'Fleet operations & utilization',
      description: 'Dispatch coordination, vehicle readiness, utilization analysis and operational visibility.',
    },
    {
      number: '03',
      phase: 'OPTIMIZE',
      icon: 'ph-wrench',
      title: 'Asset & cost management',
      description: 'Maintenance coordination, vendor workflows, fuel intelligence and asset performance.',
    },
    {
      number: '04',
      phase: 'PROTECT',
      icon: 'ph-shield-warning',
      title: 'Risk & compliance',
      description: 'Driver compliance, inspections, violations, incident management and safety workflows.',
    },
    {
      number: '05',
      phase: 'RENEW',
      icon: 'ph-arrows-clockwise',
      title: 'Replacement & remarketing',
      description: 'Lifecycle analysis, replacement planning, disposal coordination and residual value intelligence.',
    },
  ];

  readonly capabilities: FleetCapability[] = [
    {
      number: '01',
      icon: 'ph-steering-wheel',
      title: 'Fleet Operations & Utilization Agent',
      description: 'Improve asset visibility and coordinate operational decisions.',
      actions: [
        'Identify underutilized and idle assets.',
        'Analyze vehicle availability and utilization patterns.',
        'Recommend pooling, reallocation and fleet right-sizing.',
        'Coordinate vehicle readiness and dispatch exceptions.',
        'Generate management summaries and operational alerts.',
      ],
    },
    {
      number: '02',
      icon: 'ph-wrench',
      title: 'Maintenance Coordination Agent',
      description: 'Connect vehicle condition signals to maintenance workflows.',
      actions: [
        'Interpret fault codes and vehicle condition signals.',
        'Coordinate preventive maintenance schedules.',
        'Route service requests to appropriate providers.',
        'Monitor work-order status and vendor commitments.',
        'Escalate repeat issues and unresolved exceptions.',
      ],
    },
    {
      number: '03',
      icon: 'ph-shield-warning',
      title: 'Compliance & Violations Agent',
      description: 'Coordinate time-sensitive compliance and violation workflows.',
      actions: [
        'Capture and classify toll and traffic violations.',
        'Match events with vehicles, drivers and accounts.',
        'Validate supporting evidence and documentation.',
        'Coordinate review, dispute and payment workflows.',
        'Track deadlines, escalations and resolution status.',
      ],
    },
    {
      number: '04',
      icon: 'ph-gas-pump',
      title: 'Fuel & Spend Intelligence Agent',
      description: 'Bring context and control to fleet expenditure.',
      actions: [
        'Reconcile fuel transactions with vehicle activity.',
        'Identify unusual transactions and spending patterns.',
        'Flag potential misuse and policy exceptions.',
        'Analyze fuel efficiency and idle consumption.',
        'Prepare actionable spend variance reports.',
      ],
    },
    {
      number: '05',
      icon: 'ph-first-aid-kit',
      title: 'Safety & Incident Management Agent',
      description: 'Coordinate incident response and safety-related workflows.',
      actions: [
        'Capture incident notifications and supporting records.',
        'Coordinate internal teams and external stakeholders.',
        'Organize photos, video and incident documentation.',
        'Track claims, recovery actions and outstanding tasks.',
        'Surface recurring safety patterns and risk indicators.',
      ],
    },
    {
      number: '06',
      icon: 'ph-arrows-clockwise',
      title: 'Asset Lifecycle Intelligence Agent',
      description: 'Support better asset investment and disposal decisions.',
      actions: [
        'Analyze lifecycle cost and vehicle performance.',
        'Identify replacement candidates and timing.',
        'Coordinate title, condition and disposal documentation.',
        'Monitor remarketing and sale progress.',
        'Feed realized residual values into future planning.',
      ],
    },
  ];

  readonly agentFlow = [
    {
      title: 'Detect',
      description: 'Identify an exception, event or operational trigger.',
    },
    {
      title: 'Investigate',
      description: 'Gather information from connected fleet systems.',
    },
    {
      title: 'Decide',
      description: 'Evaluate policy, context, priority and available actions.',
    },
    {
      title: 'Coordinate',
      description: 'Engage teams, vendors and enterprise workflows.',
    },
    {
      title: 'Execute & verify',
      description: 'Complete permitted actions and confirm outcomes.',
    },
  ];

  readonly integrations = [
    'Fleet management systems',
    'Telematics & GPS',
    'ELD & DVIR',
    'Fuel card platforms',
    'Toll management',
    'Maintenance & CMMS',
    'ERP & finance',
    'CRM & service management',
    'Insurance & claims',
    'Yard management',
    'Auction & remarketing',
    'Data warehouses',
  ];

  readonly outcomes: FleetCard[] = [
    {
      icon: 'ph-gauge',
      title: 'Operational efficiency',
      description:
        'Reduce manual coordination, repetitive administration and time spent chasing operational exceptions.',
    },
    {
      icon: 'ph-currency-circle-dollar',
      title: 'Cost visibility & control',
      description:
        'Improve spend reconciliation, exception identification and lifecycle cost transparency.',
    },
    {
      icon: 'ph-clipboard-text',
      title: 'Compliance & risk',
      description:
        'Improve deadline management, documentation quality, workflow consistency and audit readiness.',
    },
    {
      icon: 'ph-lightning',
      title: 'Decision velocity',
      description:
        'Move from fragmented information to contextual, timely and actionable decisions.',
    },
  ];

  readonly governance: FleetCard[] = [
    {
      icon: 'ph-user-focus',
      title: 'Human in the loop',
      description:
        'Define approval requirements for financial, safety-sensitive, regulatory and other high-impact decisions.',
    },
    {
      icon: 'ph-sliders-horizontal',
      title: 'Policy-based execution',
      description:
        'Establish permitted actions, spending limits, escalation rules and workflow boundaries.',
    },
    {
      icon: 'ph-list-checks',
      title: 'Traceability & audit',
      description:
        'Record decisions, supporting information, approvals, actions and workflow outcomes.',
    },
    {
      icon: 'ph-lock-key',
      title: 'Enterprise security',
      description:
        'Apply role-based access, secure integration and appropriate data protection controls.',
    },
    {
      icon: 'ph-scales',
      title: 'Controlled autonomy',
      description:
        'Scale automation according to business risk, operational maturity and confidence thresholds.',
    },
    {
      icon: 'ph-monitor',
      title: 'Continuous monitoring',
      description:
        'Monitor workflow performance, agent behavior, exceptions and business outcomes.',
    },
  ];

  readonly deliveryStages: FleetCard[] = [
    {
      icon: 'ph-magnifying-glass',
      title: 'Discover & prioritize',
      description:
        'Understand fleet operations, systems, workflows, bottlenecks and business priorities. Identify opportunities based on value, feasibility and risk.',
    },
    {
      icon: 'ph-blueprint',
      title: 'Design & integrate',
      description:
        'Define agent responsibilities, system connectivity, data requirements, governance, approval policies and measurable success criteria.',
    },
    {
      icon: 'ph-rocket-launch',
      title: 'Deploy & optimize',
      description:
        'Implement focused workflows, validate performance, measure outcomes and expand into additional fleet processes as value is demonstrated.',
    },
  ];

  readonly faqs: FleetFaq[] = [
    {
      question: 'What is Agentic AI in fleet management?',
      answer:
        'Agentic AI uses intelligent software agents to understand operational context, coordinate multi-step workflows and execute permitted actions across fleet systems. Unlike conventional automation, agents can reason over information, manage exceptions and adapt workflows within defined boundaries.',
    },
    {
      question: 'Do we need to replace our existing fleet software?',
      answer:
        'No. Our approach is designed to work with existing fleet management, telematics, finance, compliance and operational platforms wherever suitable integration capabilities exist.',
    },
    {
      question: 'Can AI agents work across multiple systems?',
      answer:
        'Yes. Agents can coordinate information and workflows across connected applications using available APIs, integration services and approved interfaces. Integration scope is assessed during solution design.',
    },
    {
      question: 'Will AI make decisions without human approval?',
      answer:
        'Autonomy is configurable. Routine, low-risk actions may be automated within approved policies. High-impact financial, safety or regulatory decisions can require human review and explicit approval.',
    },
    {
      question: 'Can we start with a single fleet workflow?',
      answer:
        'Absolutely. A focused starting point such as toll violations, fuel reconciliation, compliance follow-ups or maintenance coordination can establish value before expanding into a broader fleet orchestration program.',
    },
    {
      question: 'How do we measure the business value?',
      answer:
        'We establish baseline metrics with your team. Depending on the workflow, these may include processing time, manual touches, exception resolution time, compliance timeliness, cost variance, workflow completion and user adoption.',
    },
  ];
}
