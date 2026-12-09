import { Component, ElementRef, inject, signal, ViewChild } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';

interface ArticleStage {
  id: string;
  number: string;
  title: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
  callout?: string;
  closing?: string;
}

@Component({
  selector: 'app-enterprise-agentic-ai',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './enterprise-agentic-ai.html',
  styleUrl: './enterprise-agentic-ai.css',
})
export class EnterpriseAgenticAi {
  private readonly route = inject(ActivatedRoute);
  @ViewChild('articleContents', { static: true })
  private readonly articleContents!: ElementRef<HTMLElement>;

  readonly activeFragment = toSignal(this.route.fragment, {
    initialValue: this.route.snapshot.fragment,
  });
  readonly showBackToMenu = signal(false);

  readonly introduction = [
    'Most enterprises have spent the past couple of years experimenting with AI. Teams have explored copilots, tested intelligent assistants and identified opportunities to automate routine activities.',
    'The question now is what all this experimentation will actually change.',
    'In 2027, the focus needs to shift from demonstrations to business results. Can AI help resolve customer issues faster? Can it reduce the effort involved in running operations? Can it improve service reliability, reduce costs and give employees more time to focus on work that requires experience and judgment?',
    'These are the questions that will determine whether enterprise AI investments deliver lasting value.',
    'At EverLume Solutions, we see this as the next phase of AI adoption. Our capabilities across engineering, cloud, data, automation and AI are focused on helping enterprises integrate intelligent solutions into their existing business processes.',
    'The objective is not to introduce AI for its own sake. It is to make AI a practical part of how work gets done, with the right controls and accountability in place.',
  ];

  readonly stages: ArticleStage[] = [
    {
      id: 'stage-one',
      number: '01',
      title: 'Start with a Business Problem, Not a Model',
      image: 'Images/image_027.jpg',
      imageAlt: 'Business team working together to identify an operational challenge',
      paragraphs: [
        'The first step in any successful AI initiative is to identify a business problem that is worth solving.',
        'Where does work get delayed? Which processes involve too many handoffs? Where are experienced employees spending time collecting information, checking records or following up with other teams before they can make a decision?',
        'There are plenty of examples across industries. A telecom operator may want to improve incident resolution. A bank may want to reduce the effort involved in reviewing cases. A healthcare organization may be looking to improve claims processing or prior authorization. A manufacturer may want to reduce equipment downtime.',
        'These are the kinds of operational challenges where Agentic AI can make a meaningful difference.',
        'For every proposed deployment, we believe the starting point should be a clear business charter. It should identify the workflow, the business owner, the current performance and the results expected from the initiative.',
        'For customer service, this could mean measuring resolution time, repeat contacts, cost per case and customer satisfaction. For operations, it might involve backlog, downtime, exception rates and service-level performance.',
        'A pilot should not be considered successful simply because an AI agent can complete a task in a controlled environment. It should demonstrate that the business process can be improved in a measurable way.',
      ],
    },
    {
      id: 'stage-two',
      number: '02',
      title: 'Give AI Access to the Right Information',
      image: 'Images/image_037.jpg',
      imageAlt: 'Enterprise data center infrastructure connecting business information',
      paragraphs: [
        'One of the biggest challenges in moving AI from a pilot to production is the quality and availability of enterprise information.',
        'A demonstration may work well with a carefully selected document or a clean dataset. Real business operations are rarely that straightforward. Information is spread across applications, records may not always agree, policies change and access to sensitive data must be controlled.',
        'An AI agent can only make reliable decisions if it has access to the right information and understands which sources it should rely on.',
        "EverLume's data services capabilities address these challenges through data integration, data-quality management, master data, metadata management, APIs and governance.",
        'For an enterprise AI deployment, these capabilities provide the foundation for connecting agents to business systems and relevant knowledge sources.',
        'The objective is not to give AI access to everything. It is to ensure that each workflow has access to the information it needs, subject to appropriate security and access controls.',
        'This is an important step in moving from an isolated AI application to something that can be trusted in day-to-day operations.',
      ],
    },
    {
      id: 'stage-three',
      number: '03',
      title: 'Move Beyond Answers and Get Work Done',
      image: 'Images/image_034.jpg',
      imageAlt: 'A service robot illustrating AI-assisted work in the real world',
      paragraphs: [
        'There is a significant difference between an AI assistant that answers a question and an AI workflow that helps resolve a business issue.',
        'Take the example of a telecom customer reporting a service interruption.',
        'A conventional assistant might provide troubleshooting instructions or explain the likely cause of the problem.',
        "An agentic workflow can take the process further. It can check the customer's service details, correlate the complaint with network events, identify whether the issue is part of a larger incident, create or update a ticket and coordinate the next steps.",
        'If the problem requires a field visit or intervention from the network operations team, the agent can initiate the appropriate workflow and provide the team with the information already gathered.',
        "EverLume's telecom capabilities are designed around this kind of integration, connecting customer relationship management, billing, network operations, service assurance and workforce systems.",
        'The value comes from reducing the number of manual handoffs and helping the issue move towards resolution.',
      ],
      callout:
        'A well-written AI response may improve the customer interaction. A correctly identified incident, coordinated action and timely resolution improve the actual customer experience.',
      closing: 'That is where the business value of Agentic AI lies.',
    },
    {
      id: 'stage-four',
      number: '04',
      title: 'Introduce Autonomy Carefully',
      image: 'Images/image_022.jpg',
      imageAlt: 'Abstract cybersecurity code representing controls and oversight',
      paragraphs: [
        'Enterprise AI does not need unlimited autonomy to be useful.',
        'In fact, giving an AI agent too much authority too early can create unnecessary risk.',
        "A routine customer enquiry is very different from a network configuration change or a decision that affects a customer's account. Each workflow needs its own permissions, approval requirements and escalation rules.",
        'Our recommended approach is to introduce autonomy in stages.',
        'Initially, the agent can analyze information and recommend actions. Once its performance has been validated, it can be allowed to initiate actions with human approval. Autonomous execution can then be introduced for specific activities where the results are consistent and the risks are understood.',
        "EverLume's telecom architecture includes capabilities such as configurable business rules, role-based approvals, audit trails, monitoring and escalation for critical decisions.",
        'These controls are important because trust in enterprise AI must be earned through consistent performance.',
        'For every workflow, the organization should be clear about what the agent can access, what it can change, when it must seek approval and who is responsible when something goes wrong.',
        'The objective is to give AI enough freedom to improve productivity without losing control of the process.',
      ],
    },
    {
      id: 'stage-five',
      number: '05',
      title: 'Make the Business Case Measurable',
      image: 'Images/image_019.jpg',
      imageAlt: 'Operational metrics and analytics displayed on a business dashboard',
      paragraphs: [
        'One of the mistakes organizations can make is assuming that faster task completion automatically translates into financial savings.',
        'It does not.',
        'Time saved by automation creates value only when the organization can use that capacity effectively. The financial benefits may come from reduced operating costs, higher productivity, improved service levels, lower error rates or the ability to handle more business without increasing headcount.',
        'This is why the business case for Agentic AI needs to go beyond technical performance.',
        'Along with accuracy, completion rates and the number of human interventions, organizations should measure cost per completed workflow, capacity released, customer outcomes and the total cost of running the solution.',
        'The cost of AI infrastructure, integration, monitoring, human review and ongoing support should all be included.',
        'The results should be compared against a reliable baseline, not simply against the number of interactions handled by an AI agent.',
      ],
      callout:
        'This discipline will become increasingly important as organizations expand their AI investments. Gartner has forecast that more than 40% of agentic AI projects could be cancelled by the end of 2027 because of cost, unclear business value or inadequate risk controls.',
      closing:
        'The message is clear: AI adoption needs to be supported by a credible business case and a realistic understanding of the effort required to operate it.',
    },
    {
      id: 'stage-six',
      number: '06',
      title: 'Expand What Works',
      image: 'Images/image_016.jpg',
      imageAlt: 'A team collaborating around connected devices and shared information',
      paragraphs: [
        'Once an AI-enabled workflow has demonstrated measurable value, the next step is to extend the approach to other parts of the business.',
        'There is no need to start from scratch each time.',
        'The organization can reuse proven integrations, security controls, evaluation methods, monitoring mechanisms and escalation processes. At the same time, each new workflow will need to account for its own business rules, operating requirements and risk profile.',
        'For example, a telecom operator that has successfully deployed AI for incident triage may extend the solution to provisioning, customer service or field-service coordination.',
        'A property management organization could build on an initial service-request workflow to include resident communication, complaint handling and maintenance coordination.',
        'The objective should be to develop a consistent way of deploying and managing AI across the enterprise, rather than creating a collection of disconnected agents.',
        "EverLume's capabilities across cloud engineering, managed services, automation and digital product engineering support this broader approach, helping organizations manage the transition from initial deployment to ongoing operations.",
      ],
    },
  ];

  readonly roadmap = [
    'Establish the business baseline and select a clearly defined workflow.',
    'Validate data access, system integration, permissions and exception handling.',
    'Deploy the solution with appropriate supervision and measure its performance in live operations.',
    'Expand only when the business results, operating costs and governance arrangements justify doing so.',
  ];

  readonly journeyParagraphs = [
    "EverLume's published telecom case study provides an example of the kind of outcome this approach can deliver. The company reports deploying an Agentic AI platform connecting customer care, service operations and network management, with improvements in resolution times, first-contact resolution, team workload and service reliability.",
    'These are company-reported results and should not be taken as a guarantee of similar outcomes in every enterprise.',
    'The broader lesson is that successful AI adoption depends on connecting business workflows, integrating the right systems and maintaining clear operational accountability.',
  ];

  readonly conclusion = [
    'The next phase of enterprise AI will be defined by what organizations achieve with it, not by how many pilots they run.',
    'The opportunity is to build AI-enabled workflows that employees can rely on, business leaders can measure and technology teams can manage securely.',
    'EverLume Solutions brings together AI, engineering, data, automation and security capabilities to help enterprises make that transition.',
    'The starting point does not need to be ambitious or complicated. Identify one important business process. Understand how it works today. Establish the baseline. Define what AI can and cannot do. Measure the results and build on what proves successful.',
    'That is how enterprises can move from AI experimentation to operational outcomes.',
    'And that is the opportunity for 2027: making AI a practical, accountable and valuable part of everyday business operations.',
  ];

  onSectionNavigationClick(): void {
    this.showBackToMenu.set(true);
  }

  returnToNavigationMenu(): void {
    this.showBackToMenu.set(false);
    this.articleContents.nativeElement.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
      block: 'start',
    });
  }
}
