import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface AboutPerson {
  name: string;
  title?: string;
  image?: string;
  paragraphs: string[];
}

interface AboutTab {
  id: string;
  label: string;
  icon: string;
  paragraphs: string[];
  personName?: string;
  personTitle?: string;
  personImage?: string;
  people?: AboutPerson[];
}

@Component({
  selector: 'app-about-us',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about-us.html',
  styleUrl: './about-us.css',
})
export class AboutUs {
  readonly activeIndex = signal(0);

  readonly tabs: AboutTab[] = [
    {
      id: 'founder',
      label: 'Founders',
      icon: 'ph-users-three',
      paragraphs: [],
      people: [
        {
          name: 'Sartaj Rekhi',
          title: 'Chairman',
          image: 'Images/Sartaj.jpg',
          paragraphs: [
            'A young, dynamic, and visionary serial entrepreneur, Sartaj Rekhi brings a proven track record of building, scaling, and transforming technology businesses. Combining entrepreneurial drive with strategic discipline and a deep understanding of evolving markets, he has consistently delivered sustainable growth and long-term value.',
            'As a Founder and business leader, Sartaj successfully guided a technology company through its public listing and IPO, and subsequently led its expansion to more than USD 200 million in revenue, significantly strengthening its market position.',
            'His leadership style combines empathy and inclusiveness with a strong focus on execution and measurable outcomes.',
            'As the Founder of EverLume Solutions, Sartaj brings together entrepreneurial experience, public-market insight, technology expertise, and a strong commitment to responsible innovation.',
            'Sartaj is a graduate from American River College and San Jose State University and has also completed advanced management programs from UC Berkeley. In his free time, he loves traveling and watching boxing.',
          ],
        },
        {
          name: 'Amrita Rekhi',
          title: 'Director',
          image: 'Images/Amrita.png',
          paragraphs: [
            'Amrita Rekhi brings a global perspective, a passion for learning, and a people-focused approach to business. Her background spans education, leadership, research, and technology-enabled environments, giving her a distinctive perspective on organizational growth and transformation.',
            'Drawing on her diverse professional experience, Amrita brings an understanding of how organizations evolve, adapt, and navigate changing business environments. She has a strong interest in the intersection of people and technology and believes that sustainable growth is driven by innovation, adaptability, and continuous learning.',
            'Amrita holds a Post Graduate Diploma in Management with a specialization in Marketing and a Master’s degree from the University of West Florida. She is actively engaged in research exploring technology integration and its impact on professional environments. In her free time, Amrita enjoys traveling, hiking, exploring different cultures, and spending time with her family.',
          ],
        },
      ],
    },
    {
      id: 'management',
      label: 'Management Team',
      icon: 'ph-briefcase',
      paragraphs: [],
      people: [
        {
          name: 'Sidhartha Dubey',
          title: 'CEO',
          image: 'Images/ceo_Sidhartha_dubey.jpg',
          paragraphs: [
            'A seasoned technology and transformation leader, Sidhartha brings over two decades of experience managing global engagements and leading complex, multi-location transformation initiatives across industries, geographies, and diverse technology stacks. Sidhartha has worked closely with clients to develop technology strategies that optimize IT spend, modernize legacy environments, and build scalable, future-ready technology foundations. His expertise spans AI adoption, automation, digital transformation, technology modernization, and large-scale operational change—enabling organizations to improve efficiency, agility, and business outcomes while maximizing the value of their technology investments.',
            'A strong believer in people-centric transformation, Sidhartha recognizes that sustainable change is ultimately driven by engaged and empowered people. He focuses on creating environments that encourage participation, collaboration, innovation, and employee satisfaction, ensuring that transformation delivers value not only for the business and its customers but also for the people who drive it.',
            'Known for combining strategic vision with execution discipline, Sidhartha brings a pragmatic and collaborative approach to transformation—helping organizations simplify complexity, embrace AI and automation, optimize technology investments, and build high-performing, future-ready enterprises.',
            'Sidhartha completed his graduation from Delhi University and the AMP program from IIM- Bangalore. Sidhartha is an avid reader, equally fascinated by Darśana Śāstra and western philosophy, and spends his free time oscillating from Radhakrishnan to Wittgenstein',
          ],
        },
       
      {
          name: 'Debraj Ganguly',
          title: 'Chief Revenue Officer',
          image: 'Images/Debraj.png',
          paragraphs: [
            'Debraj brings over 25 years of experience building businesses, growing strategic accounts, and leading technology and business transformation engagements across the United States. His career spans portfolio management, global consulting, business acquisition, growth and M&A strategy.',
            'Having held leadership positions at R Systems, Tech Mahindra, Cognizant, and UST, Debraj has built a healthcare practice from the ground up, secured large-scale strategic engagements, turned around underperforming businesses, and led global teams of over 300 professionals. He has worked extensively with leading Health Plans and Care Delivery Systems, combining commercial acumen with delivery expertise to build enduring client partnerships.',
            'Debraj is passionate about thought leadership in the economics of technology adoption and the evolving role of AI in enterprise operations. He enjoys challenging conventional business models and exploring how emerging technologies can reshape service delivery and create competitive advantage.',
            'As Chief Revenue Officer at Everlume Solutions, Debraj leads growth strategy, sales, marketing, strategic alliances, and client engagement, with a focus on building a differentiated market presence and a scalable, profitable business.',
            'An alumnus of IIT Kharagpur and IIM Calcutta, Debraj has also completed an executive program in AI Business Strategy at Johns Hopkins University. Based in Northern California, he is an avid tennis player with a keen interest in clinical medicine and geopolitics, and an active advocate of scientific skepticism, rational inquiry, and evidence-based thinking.',
          ],
        },
         {
          name: 'Sanjeev Sethi',
          title: 'CFO',
          image: 'Images/SanjeevSethi.jpg',
          paragraphs: [
            'Sanjeev is a senior finance leader and Chartered Accountant with around 40 years of extensive experience across industry and consulting organizations. Over the course of his distinguished career, he has advised and led organizations across a broad spectrum of corporate finance, fund raising, IPOs, investor relations, financial management, accounting, audit, and direct and indirect taxation.',
            'With deep expertise in financial strategy, corporate governance, regulatory compliance, and stakeholder management, Sanjeev brings a strong commercial perspective to business leadership. His experience in managing complex financial matters and capital-market initiatives enables him to provide strategic financial stewardship while supporting sustainable growth, operational excellence, and long-term enterprise value creation.',
            'As CFO, Sanjeev plays a key role in strengthening the company\'s financial foundation, supporting strategic growth initiatives, and ensuring sound financial governance.',
          ],
        },
        {
          name: 'Mantosh Singh',
          title: 'Senior Vice President, Data & AI',
          image: 'Images/Mantoshsingh.jpeg',
          paragraphs: [
            'Mantosh Singh is Senior Vice President, Data and AI at Everlume Solutions, where he leads enterprise data modernization, production agentic AI, and strategic partner growth. With more than 20 years of technology leadership, he works with C-suite executives to move AI programs out of pilot mode and into measurable P&L impact. Previously, he led AI product growth at Element Fleet Management, delivering DigiAdvisorTM, which cut repair times by 52% and won 2026 Autotech Breakthrough awards.',
            'He led a global, multi-talented organization of more than 200 accomplished professionals, uniting data scientists, AI engineers, and analytics specialists across North America, Europe, and India. His teams helped over 250 organizations, including more than 80 financial institutions, alongside major enterprises in telecom, utilities, and travel. As product owner for Anagram, an interaction analytics framework spanning speech, chat, email, and social data, he led its commercialization and delivery, growing the offering to $2M ARR. He also founded one of India\'s first dedicated speech analytics teams for Nexidia (later acquired by NICE) and built a GenAI, LLM, and NLP Center of Excellence. Analyzing more than 2 billion customer interactions annually, his teams delivered an AI model automating 180 million call dispositions and saving roughly 1 million hours a year.',
            'Based in the Greater Toronto Area, Mantosh advises and speaks to North American CEOs, CIOs, CTOs, and COOs on production agentic AI, enterprise governance, and AI scale economics. He earned a Master of Computer Applications from Madurai Kamaraj University, completed the Executive Management Development Program at IIM Lucknow, and holds PMP and Six Sigma Green Belt certifications.',
          ],
        },
        {
          name: 'Vikram Jolly',
          title: 'Vice President, Tech Infra',
          image: 'Images/VikramJolly.jpg',
          paragraphs: [
            'Vikram Jolly is a seasoned technology leader with 25+ years of experience driving enterprise technology strategy, transformation, and operations across IT Infrastructure, Cybersecurity, Networks, Data Centers, Service Delivery, and Digital Transformation.',
            'He brings a strong business-oriented approach to technology leadership, with a focus on building secure, resilient, scalable, and high-performing technology environments that enable business growth and operational excellence. His experience spans technology transformation, IT governance, cybersecurity, service delivery, and the development of high-performing, customer-centric teams.',
            'An alumnus of the University of Delhi and IIM Lucknow, Vikram combines deep technology expertise with strong business and management acumen, enabling him to align technology investments with broader organizational priorities.',
            'He is particularly passionate about Cybersecurity, AI-led transformation, Digital Infrastructure, and Enterprise Technology, and believes that sustainable technology leadership lies at the intersection of People, Process, Technology, and Business.',
          ],
        },
      ],
    },
    {
      id: 'our-approach',
      label: 'What We Do',
      icon: 'ph-compass',
      paragraphs: [
        'Our service portfolio is designed to support the full lifecycle of digital transformation. We help clients discover opportunities, design solutions, build platforms, automate processes, manage operations, and apply AI where it can create real advantage.',
        'Our capabilities include digital product engineering, cloud engineering, managed services, automation as a service, data services, and AI services. We also support agentic AI solutions across specific industry workflows — helping organizations move beyond task automation toward intelligent orchestration and decision support.',
        'For each engagement, we focus on solving the right problem first. Then we apply the right mix of engineering, data, cloud, and AI to deliver a solution that is scalable, efficient, and aligned with business goals.',
      ],
    },
    {
      id: 'our-approach-method',
      label: 'Our Approach',
      icon: 'ph-map-trifold',
      paragraphs: [
        'We take a structured but flexible approach to every project. We start by understanding the business context, operational challenges, user needs, and technology environment. From there, we shape a solution that balances short-term impact with long-term sustainability.',
        'We believe strong solutions come from combining thoughtful design with disciplined execution. That includes clear roadmaps, modern architecture, secure delivery, and ongoing support after launch. It also means keeping governance, monitoring, and human oversight in place where it matters most.',
        'Our clients value us because we help reduce complexity without reducing ambition. We bring clarity to complicated environments and help organizations move from fragmented processes to coordinated, intelligent operations.',
      ],
    },
    {
      id: 'our-strengths',
      label: 'Our Strengths',
      icon: 'ph-medal',
      paragraphs: [
        'We are experienced in building solutions that work across industries with demanding operational needs. Our offerings are especially relevant for sectors such as healthcare, banking, telecom, property operations, retail, and manufacturing — where scale, compliance, responsiveness, and reliability are essential.',
        'In healthcare, we support areas such as revenue cycle management, human-in-the-loop controls, and governance-focused AI use cases. In banking, we help with fraud detection, case triage, customer service, and compliance workflows. In telecom, we enable network operations, customer support, and field service coordination. In property operations, we support service requests, resident communications, move-in and move-out workflows, complaint handling, and operational orchestration. In retail and manufacturing, we help with inventory, customer experience, maintenance, quality, planning, and operational automation.',
        'This industry perspective matters because every organization faces different workflows, risks, and priorities. We do not apply a one-size-fits-all model. Instead, we adapt our services to the realities of the domain, the maturity of the client, and the outcomes that matter most.',
      ],
    },
    {
      id: 'why-clients',
      label: 'Why Clients Work With Us',
      icon: 'ph-handshake',
      paragraphs: [
        'Clients come to us when they need a partner who can connect strategy to execution. They want solutions that are not only technically strong, but also operationally useful and business-aligned.',
        'They also value our ability to work across disciplines. A strong digital solution often requires product thinking, cloud infrastructure, data readiness, automation logic, AI capability, and support services all working together. We bring those pieces together in a coordinated way.',
        'Most importantly, we focus on outcomes that can be felt in the business — faster turnaround times, lower operational overhead, better customer service, stronger control, improved resilience. These are the kinds of results our services are designed to deliver.',
      ],
    },
    {
      id: 'our-commitment',
      label: 'Our Commitment',
      icon: 'ph-seal-check',
      paragraphs: [
        'We are committed to building solutions that create lasting value. That means designing for reliability, scalability, security, and maintainability from the start. It also means staying engaged after launch to support optimization and continuous improvement.',
        'As businesses face rising complexity, changing customer expectations, and growing pressure to do more with less, they need partners who can help them adapt. We help organizations do exactly that through services that combine engineering excellence with operational intelligence.',
        'Our mission is simple: help clients transform the way they work with digital services that are practical, powerful, and built for the future.',
      ],
    },
  ];

  setTab(index: number): void {
    this.activeIndex.set(index);
  }
}
