import { Component, ElementRef, inject, signal, ViewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';

interface Principle {
  title: string;
  icon: string;
  description: string;
}

interface SectorStory {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  icon: string;
  image: string;
  imageAlt: string;
  outcome?: string;
  outcomeLabel?: string;
  paragraphs: string[];
}

interface Capability {
  title: string;
  icon: string;
  enables: string;
  value: string;
}

interface LeaderOutcome {
  role: string;
  icon: string;
  value: string;
}

@Component({
  selector: 'app-enterprise-agentic-ai-action',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './enterprise-agentic-ai-action.html',
  styleUrl: './enterprise-agentic-ai-action.css',
})
export class EnterpriseAgenticAiAction {
  private readonly route = inject(ActivatedRoute);
  @ViewChild('articleIndex', { static: true })
  private readonly articleIndex!: ElementRef<HTMLElement>;

  readonly activeFragment = toSignal(this.route.fragment, {
    initialValue: this.route.snapshot.fragment,
  });
  readonly showBackToMenu = signal(false);
  readonly activeSectorId = signal('telecom');
  readonly isSectorExpanded = signal(false);

  readonly navigation = [
    { id: 'opportunity', label: 'The opportunity' },
    { id: 'approach', label: 'Our approach' },
    { id: 'industries', label: 'Across industries' },
    { id: 'capabilities', label: 'What sets us apart' },
    { id: 'business-case', label: 'The business case' },
    { id: 'getting-started', label: 'Where to begin' },
  ];

  readonly heroSummary =
    'EverLume Solutions is helping enterprises move beyond traditional automation and put AI to work across their business operations. Our Enterprise Agentic AI solutions enable AI agents to understand business situations, work across multiple systems, coordinate with people and other agents, and take action to achieve defined outcomes.';

  readonly outcomes = [
    { value: '48%', label: 'faster ticket resolution', sector: 'Telecom' },
    { value: '3.4x', label: 'faster claims turnaround', sector: 'Healthcare' },
    { value: '62%', label: 'lower manual review effort', sector: 'Banking' },
    { value: '31%', label: 'reduction in downtime', sector: 'Manufacturing' },
  ];

  readonly introduction = [
    'The focus is on solving real business problems. Whether it is resolving a network issue, processing a healthcare claim, identifying a potential fraud, managing a customer order or preventing equipment downtime, our approach is to bring intelligence directly into the workflows where it can make a difference.',
    'We work across telecom, healthcare, banking, retail and manufacturing, helping organizations make their operations more responsive, efficient and reliable.',
  ];

  readonly opportunity = [
    'Most enterprises today have invested heavily in technology, automation and data. Yet, a significant part of their daily work remains fragmented across CRM, ERP, billing, service assurance, workforce management, customer channels and legacy applications.',
    'The problem is not a lack of technology. It is the difficulty of getting these systems to work together.',
    'Every handoff between systems or teams creates an opportunity for delays, errors and loss of context. Employees spend considerable time gathering information, checking data, following up and coordinating actions that should ideally happen as part of a connected workflow.',
    'This is where Agentic AI can make a meaningful difference.',
    'Unlike conventional automation, which follows predefined rules, AI agents can interpret a business event, gather the relevant information, assess the situation and determine the next appropriate action. They can then interact with enterprise systems, coordinate with other agents or teams, and move the process forward.',
    'Generative AI has made it easier to understand information and create content. Agentic AI takes this a step further by using that intelligence to carry out work.',
    'The real opportunity is to bring reasoning, automation and enterprise integration together in a way that improves business outcomes without compromising control.',
  ];

  readonly principles: Principle[] = [
    {
      title: 'Intelligent decision-making',
      icon: 'ph-brain',
      description:
        'Agents analyze events, identify patterns, correlate information from different sources and determine the most appropriate course of action.',
    },
    {
      title: 'End-to-end orchestration',
      icon: 'ph-arrows-left-right',
      description:
        'Agents coordinate activities across systems and teams, helping eliminate the silos that often exist between customer service, operations, finance and field teams.',
    },
    {
      title: 'Human oversight',
      icon: 'ph-user-focus',
      description:
        'Routine activities can be handled autonomously within defined policies. Cases involving complexity, risk or customer sensitivity are routed to the appropriate person, with the necessary information already available.',
    },
    {
      title: 'Trust and accountability',
      icon: 'ph-shield-check',
      description:
        'Decisions and actions are governed through appropriate controls, audit trails and human review. This is particularly important in industries where accuracy, security and compliance are critical.',
    },
  ];

  readonly dataFoundation =
    'A reliable AI solution also depends on the quality of the underlying data. Our data engineering and integration capabilities help bring together fragmented information, improve data quality and establish the foundation required for dependable AI-driven decisions.';

  readonly sectors: SectorStory[] = [
    {
      id: 'telecom',
      number: '01',
      shortTitle: 'Telecom',
      title: 'Telecom: Moving from Alerts to Resolutions',
      icon: 'ph-broadcast',
      image: 'Images/image_021.jpg',
      imageAlt: 'Business performance dashboards used to monitor operational data',
      outcome: '48%',
      outcomeLabel: 'faster ticket resolution',
      paragraphs: [
        'Telecom operations provide a strong example of where Agentic AI can create immediate value.',
        'A single network disruption can affect thousands of customers and involve customer care, network operations, field engineers, service assurance and billing teams. In many organizations, these teams work through separate systems, making it difficult to get a complete picture of an incident.',
        'EverLume has worked on bringing customer care, service operations and network management together through an enterprise-grade Agentic AI platform.',
        'Specialized agents monitor customer interactions, network events and service requests. They classify incidents, correlate related events, identify possible root causes and coordinate the steps required for resolution.',
        'Consider a customer reporting a network outage.',
        "An AI agent can check whether the complaint is linked to a wider network issue, review relevant alarms, verify the customer's account and service entitlement, create or update a ticket, and initiate the appropriate response. If field support is required, it can coordinate the dispatch and keep the customer informed.",
        'For a major incident, the agent can assemble the relevant information and escalate it to the Network Operations Centre.',
        'Routine requests such as service activation, plan changes, billing queries and common technical issues can also be handled within defined policies. More complex cases are passed to the appropriate team with the background already captured.',
        'In its telecom use cases, EverLume reports 48% faster ticket resolution, along with improvements in incident detection, triage, first-contact resolution and customer satisfaction.',
        'The larger benefit is a more coordinated operating environment, where teams spend less time managing handoffs and more time resolving issues.',
      ],
    },
    {
      id: 'healthcare',
      number: '02',
      shortTitle: 'Healthcare',
      title: 'Healthcare: Improving Care Operations and Revenue Cycle Performance',
      icon: 'ph-first-aid-kit',
      image: 'Images/image_044.jpg',
      imageAlt: 'Healthcare professional using a mobile device to coordinate care information',
      outcome: '3.4x',
      outcomeLabel: 'faster claims turnaround',
      paragraphs: [
        'Healthcare organizations face a growing administrative burden across claims processing, medical coding, prior authorization, denials management, documentation and compliance review.',
        'These processes involve large volumes of information, multiple systems and frequent coordination between teams. They are also areas where delays and errors can have a direct impact on both patient experience and financial performance.',
        'EverLume applies Agentic AI to these workflows, combining automation with the expertise of healthcare and revenue cycle professionals.',
        'For example, an agent handling a claim can extract the required information, check whether the documentation is complete, identify potential coding or billing issues, retrieve relevant payer guidelines and prepare the next action.',
        'If the claim requires additional documentation or involves a complex exception, it can be routed to a qualified reviewer along with the information needed to make a decision.',
        'The objective is not to replace clinicians or experienced revenue cycle professionals. It is to reduce the repetitive work that consumes their time and allow them to focus on quality, exceptions, compliance and patient-related priorities.',
        'EverLume reports 3.4x faster claims turnaround in its healthcare use cases, demonstrating the potential of AI-led orchestration to improve cycle times while retaining appropriate human oversight.',
      ],
    },
    {
      id: 'banking',
      number: '03',
      shortTitle: 'Banking',
      title: 'Banking: Better Decisions with Greater Transparency',
      icon: 'ph-bank',
      image: 'Images/banking-slider-02.jpg',
      imageAlt: 'Customer entering a PIN at an automated teller machine',
      outcome: '62%',
      outcomeLabel: 'lower manual review effort',
      paragraphs: [
        'In banking and financial services, speed is important, but it cannot come at the expense of accountability.',
        'Fraud detection, underwriting and compliance processes require information from multiple sources and decisions that can be reviewed and explained.',
        'EverLume supports these workflows by connecting AI-driven decision support with core banking systems and established risk and compliance processes.',
        'When a transaction is flagged for review, an agent can gather customer and account information, assess relevant risk signals, retrieve applicable policies and determine whether further verification is required.',
        'It can initiate a case and route it to the appropriate fraud or compliance team, ensuring that the investigator has the relevant context from the outset.',
        'Where decisions affect customer funds, credit or regulatory exposure, the process retains appropriate human review and a clear audit trail.',
        'EverLume reports 62% lower manual review effort in its banking workflows.',
        'This is not about removing accountability from financial decisions. It is about reducing the time spent on routine investigation so that experienced professionals can concentrate on the cases that genuinely require their judgment.',
      ],
    },
    {
      id: 'retail',
      number: '04',
      shortTitle: 'Retail',
      title: 'Retail: Creating a More Connected Customer Experience',
      icon: 'ph-shopping-bag',
      image: 'Images/image_036.jpg',
      imageAlt: 'Customer completing a purchase with a retail associate',
      paragraphs: [
        'Retailers need to coordinate inventory, order management, fulfilment, customer service and communication across multiple channels.',
        'Customers expect quick and consistent responses, regardless of whether they interact through a website, contact centre, mobile application or physical store.',
        'Agentic AI can help bring these activities together.',
        'Imagine a high-value customer contacting support because an order has been delayed.',
        'An agent can retrieve the order details, check inventory and fulfilment status, identify the reason for the delay and review the customer’s service entitlement.',
        'It can then recommend an appropriate resolution, update the CRM and communicate the next steps to the customer.',
        'Where permitted by policy, it may also initiate a replacement or refund. If the situation involves a significant customer relationship or a supply-chain constraint, it can escalate the case to a human representative.',
        'The result is a more consistent customer experience, fewer repeat contacts and less time spent coordinating across departments.',
        'For EverLume, the objective is simple: make every customer interaction an opportunity to build trust and deliver a better experience.',
      ],
    },
    {
      id: 'manufacturing',
      number: '05',
      shortTitle: 'Manufacturing',
      title: 'Manufacturing: Building More Resilient Operations',
      icon: 'ph-factory',
      image: 'Images/image_049.jpg',
      imageAlt: 'Engineer working with equipment on a manufacturing production line',
      outcome: '31%',
      outcomeLabel: 'reduction in downtime',
      paragraphs: [
        'Manufacturers operate in an environment where unplanned downtime, quality issues and poor production planning can have a direct impact on cost, delivery commitments and customer satisfaction.',
        'EverLume applies Agentic AI to areas such as predictive maintenance, quality assurance and adaptive production planning.',
        'Agents can monitor equipment and production data, identify unusual patterns, assess the likelihood of a problem and recommend appropriate maintenance actions.',
        'They can also check spare-part availability, coordinate maintenance schedules and update planning systems to minimize disruption.',
        'In quality assurance, agents can bring together inspection results, production parameters and supplier information to help identify the likely causes of defects and recommend corrective action.',
        'EverLume reports 31% reduction in downtime in its manufacturing use cases.',
        'Beyond the immediate savings, this approach helps manufacturers respond more effectively to changing operating conditions and build greater resilience into their production processes.',
      ],
    },
  ];

  readonly capabilities: Capability[] = [
    {
      title: 'Agentic AI orchestration',
      icon: 'ph-share-network',
      enables: 'Agents reason, coordinate and execute across enterprise systems.',
      value: 'Faster resolution and reduced manual effort',
    },
    {
      title: 'Enterprise integration',
      icon: 'ph-plugs-connected',
      enables: 'Connects CRM, billing, OSS/BSS, service assurance and workforce systems.',
      value: 'Connected workflows across business functions',
    },
    {
      title: 'Data engineering',
      icon: 'ph-database',
      enables: 'Creates unified, governed and analytics-ready data.',
      value: 'More reliable AI decisions',
    },
    {
      title: 'Cybersecurity',
      icon: 'ph-shield-check',
      enables: 'Supports secure architecture, threat detection, identity management and compliance.',
      value: 'Greater confidence in enterprise AI adoption',
    },
    {
      title: 'Human-in-the-loop design',
      icon: 'ph-user-check',
      enables: 'Enables governed autonomy with escalation for complex cases.',
      value: 'Quality, accountability and enterprise trust',
    },
  ];

  readonly capabilitiesSummary = [
    'EverLume brings these capabilities together through its experience in AI, cloud engineering, data services, cybersecurity and digital product engineering.',
    'Our approach is to work with the technology and systems that enterprises already have, integrating AI into their existing operations wherever practical.',
    'This allows organizations to move forward without having to replace their entire technology landscape.',
  ];

  readonly businessCaseIntroduction =
    'For business leaders, Agentic AI is ultimately about improving the way work gets done.';

  readonly leaders: LeaderOutcome[] = [
    {
      role: 'CEO',
      icon: 'ph-compass-tool',
      value: 'For a CEO, it creates an opportunity to improve operating leverage and deliver more with existing resources.',
    },
    {
      role: 'COO',
      icon: 'ph-gear-six',
      value: 'For a COO, it helps remove bottlenecks across customer service, operations, field teams and supply chains.',
    },
    {
      role: 'CIO',
      icon: 'ph-cpu',
      value: 'For a CIO, it offers a practical way to modernize existing systems and make them more useful without disrupting critical operations.',
    },
    {
      role: 'CDO',
      icon: 'ph-chart-line-up',
      value: 'For a CDO, it creates an opportunity to turn fragmented data into a reliable foundation for intelligent decision-making.',
    },
    {
      role: 'CFO',
      icon: 'ph-chart-pie-slice',
      value: 'For a CFO, the value lies in measurable improvements in productivity, cycle time, cost to serve, revenue leakage and operational efficiency.',
    },
  ];

  readonly businessCaseConclusion =
    'The common thread is that AI becomes part of the execution process rather than remaining a tool that employees use separately from their daily work.';

  readonly gettingStarted = [
    'The best way to introduce Agentic AI is to start with a business process where the problem is clearly understood and the results can be measured.',
    'High-volume workflows with frequent handoffs, repetitive decisions and well-defined escalation rules are often good candidates.',
    'Examples include telecom incident management, healthcare claims processing, banking fraud investigations, retail customer service and manufacturing maintenance.',
    'EverLume works with clients to identify the right opportunity, understand the existing workflow, connect the relevant systems and establish the governance required for deployment.',
    'Specialized agents are then introduced in a controlled manner, with clear measures of success.',
  ];

  readonly gettingStartedDetails = [
    'These may include resolution time, first-contact resolution, manual review effort, claims turnaround, customer satisfaction, downtime or cost to serve.',
  ];

  readonly gettingStartedEmphasis =
    'The emphasis is on demonstrating measurable business value rather than deploying AI for its own sake.';

  readonly conclusion = [
    'Enterprise Agentic AI is becoming a practical way for organizations to address some of their most persistent operational challenges.',
    'It offers the ability to connect systems, coordinate work, resolve routine issues and bring the right information to people when decisions require human judgment.',
    'At EverLume Solutions, we combine AI expertise with the engineering, data and security capabilities needed to make this work in real enterprise environments.',
    'Our focus is on helping businesses move beyond experimentation and build AI-enabled operations that are faster, more connected and more resilient.',
    'We believe the next phase of enterprise AI will be defined not by how well AI answers questions, but by how effectively it helps organizations get things done.',
  ];

  selectSector(sectorId: string): void {
    if (this.activeSectorId() !== sectorId) {
      this.isSectorExpanded.set(false);
    }

    this.activeSectorId.set(sectorId);
  }

  toggleSectorStory(): void {
    this.isSectorExpanded.update(expanded => !expanded);
  }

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
