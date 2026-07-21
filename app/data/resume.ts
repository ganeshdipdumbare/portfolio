export interface Certification {
  name: string;
  issuer: string;
  date: string;
  id?: string;
}

export const resumeData = {
  personalInfo: {
    name: "Ganeshdip Dumbare",
    title: "Senior Software Engineer",
    tagline: "Building scalable microservices and robust backend systems.",
    location: "Berlin, Germany",
    email: "ganeshdip.dumbare@gmail.com",
    linkedin: "https://www.linkedin.com/in/ganeshdip-dumbare",
    summary: "Experienced Senior Backend Developer with over 8 years of experience in software development and blockchain technology. Expert in API development, microservices architecture, SSO/SAML authentication, Docker, Kubernetes, and smart contract development. Recognized for reducing server downtime by proactively monitoring system health and addressing issues promptly, and improving code quality by implementing unit tests and conducting thorough code reviews.",
  },
  experience: [
    {
      company: "Qonto",
      role: "Senior Backend Developer",
      period: "07/2024 – Present",
      location: "Berlin",
      description: [
        "Working on E-invoicing product, microservices written in Golang",
        "Created AI agent to fix production bugs which resulted into solving quicker and without any manual intervention for some generic cases, reduced time to fix by more than 75%",
        "Designed and developed E-invoicing solution for France, Italy, Germany and Spain using the third-party implementation as well as Peppol implementation",
        "Conducted thorough code reviews that promoted high-quality software development practices amongst team members",
        "Worked on automation to make use of AI for code reviews using Cursor IDE and also GitHub Copilot PR reviewer to speed up reviews and reduce code review time by more than 50%",
        "Onboarded new joiners and standardized process for the same"
      ]
    },
    {
      company: "Nord Security",
      role: "Senior Backend Developer",
      period: "06/2023 – 06/2024",
      location: "Berlin, Germany",
      description: [
        "Worked on NordAccount product, implemented authentication of VPN users, microservices written in Golang.",
        "Worked on passwordless authentication which reduced average user login time by more than 50%",
        "Designed and built microservices architecture, enabling better scalability and flexibility within application ecosystem",
        "Worked in passwordless authentication which helped users signing using biometrics to ease use of VPN",
        "Analyzed system requirements alongside project stakeholders, translating those needs into actionable development tasks for team",
        "Conducted thorough code reviews that promoted high-quality software development practices amongst team members",
        "Reduced server downtime by proactively monitoring system health and addressing issues promptly"
      ]
    },
    {
      company: "Solsten",
      role: "Backend Engineer",
      period: "03/2021 – 05/2022",
      location: "Berlin, Germany",
      description: [
        "Worked on Traits and Frequency products used in analyzing psychological traits of players. Microservices written in Golang.",
        "Worked on SSO SAML authentication which allowed customers logging in time reduced by 100% with their own identity provider",
        "Collaborated with cross-functional teams like product management and QA to ensure seamless delivery of high-quality products",
        "Collaborated with frontend developers to design and implement seamless APIs, improving overall product functionality",
        "Deployed applications using containerization technologies such as Docker and Kubernetes, ensuring consistent runtime environments across development, testing, and production stages",
        "Ensured proper documentation of codebase, making it easier for other developers to understand and maintain system"
      ]
    },
    {
      company: "McMakler",
      role: "Backend Engineer",
      period: "04/2019 – 12/2020",
      location: "Berlin, Germany",
      description: [
        "Worked on Immoforce product used by real estate brokers to handle real estate sale end to end consists of ads, leads and sale. Microservices written in Golang.",
        "Worked on email parser to parse applications for real estate which removed manual application creation in system and saved more than 10% of time of in-house real estate brokers",
        "Migrated legacy monolithic applications to modern architectures, minimizing technical debt while maximizing stability and performance improvements",
        "Collaborated with frontend developers to design and implement seamless APIs, improving overall product functionality",
        "Improved code quality by implementing unit tests and conducting thorough code reviews, reducing bug occurrence rates",
        "Evaluated and developed new tools and technologies to help achieve company-level goals using Uber Cadence for service orchestration"
      ]
    },
    {
      company: "Konfidio",
      role: "Blockchain Developer",
      period: "09/2018 – 02/2019",
      location: "Berlin, Germany",
      description: [
        "Improved efficiency for enterprises using Konfidio Contract Solutions product, resulting in a 30% reduction in contract processing time. Smart contracts written in Solidity deployed to private Ethereum cluster.",
        "Developed smart contracts for various applications, streamlining business processes and reducing costs",
        "Setup GitLab pipelines for automated tests and deployment of code changes in PR resulting saving more than 10% of developers time",
        "Analyzed system requirements and designed customized blockchain architectures tailored to specific use cases",
        "Collaborated with cross-functional teams to integrate blockchain technology into existing systems, improving overall efficiency",
        "Participated in industry conferences as speaker or panelist, sharing insights on recent developments in field of blockchain technology"
      ]
    },
    {
      company: "BTM Blockchain Technology HUB",
      role: "Blockchain Developer",
      period: "04/2018 – 09/2018",
      location: "Cyberjaya, Malaysia",
      description: [
        "Worked on building blockchain products for clients mainly on blockchain platform. Smart contracts written in Solidity deployed to private Ethereum cluster.",
        "Worked on automating deployment of smart contract using Truffle and Genache results in 5% reduction in development time",
        "Assisted clients in understanding benefits of adopting blockchain technology within their organizations through presentations and workshops",
        "Developed smart contracts for various applications, streamlining business processes and reducing costs",
        "Mentored junior developers on best practices in coding and software design principles related to blockchain development",
        "Tested and validated blockchain solutions to ensure reliability and accuracy in real-world applications"
      ]
    },
    {
      company: "Cerillion Technologies",
      role: "Programmer Analyst",
      period: "07/2017 – 04/2018",
      location: "Pune, India",
      description: [
        "Worked on Telecom billing software used by Airtel and BTC. Worked on services written in C.",
        "Worked on refactoring report generation process to reduce time by around 15%",
        "Designed, developed and optimized code quality through regular peer reviews, resulting in fewer defects and easier maintenance",
        "Improved software efficiency by identifying and resolving programming errors in existing systems",
        "Increased application reliability by conducting thorough testing and debugging activities prior to deployment",
        "Facilitated knowledge transfer amongst team members by creating comprehensive technical documentation for developed solutions"
      ]
    },
    {
      company: "Amdocs",
      role: "Software Developer",
      period: "10/2014 – 07/2017",
      location: "Pune, India",
      description: [
        "Worked on Ensemble CRM product used by customer service representative of T-Mobile US and Bell Canada. Worked on services written in C.",
        "Collaborated with cross-functional teams to deliver high-quality products on tight deadlines",
        "Contributed to positive team environment through effective communication, problem-solving, and collaboration skills",
        "Created comprehensive documentation detailing software functionality for future reference or maintenance purposes",
        "Worked on support call and handled more than 80% of client's issues",
        "Designed customized solutions for proposals to potential customers"
      ]
    }
  ],
  education: [
    {
      degree: "Bachelor Of Engineering",
      institution: "Sinhgad College Of Engineering",
      location: "Pune, India",
      year: "04/2014"
    },
    {
      degree: "Higher Secondary School",
      institution: "Jawahar Navodaya Vidyalaya",
      location: "Nashik, India",
      year: "03/2010"
    }
  ],
  skills: {
    languages: ["Golang", "C", "Solidity", "REST", "gRPC", "GraphQL"],
    technologies: ["Postgres", "MySQL", "MongoDB", "Redis", "Memcached", "Kafka", "Docker", "Kubernetes", "Helm", "Nomad", "AWS", "GCP", "GKE", "ECS"],
    practices: ["Microservices", "DDD", "Clean Code", "Scrum", "JIRA", "Confluence", "CI/CD", "ArgoCD", "GitHub Actions", "Terraform"],
    monitoring: ["NewRelic", "Grafana", "Prometheus", "Jaeger", "Elastic"]
  },
  certifications: [
    {
      name: "Agentic AI",
      issuer: "DeepLearning.AI",
      date: "11/2025",
      id: "Skills: Agents, AI"
    },
    {
      name: "Large Language Models: Application through Production",
      issuer: "edX",
      date: "03/2024",
      id: "ID: afd9bd5892624d8c9df7aebf4b2486cd"
    },
    {
      name: "Domain Driven Design Made Easy",
      issuer: "Educative",
      date: "01/2023",
      id: "ID: k5m3gACX78GnwynlYUkOnPGBQyQGsn"
    },
    {
      name: "Pragmatic System Design",
      issuer: "Udemy",
      date: "07/2022",
      id: "ID: UC-419150cb-4eb2-44cc-82b4-7471a59d69b9"
    },
    {
      name: "Microservices: Designing Highly Scalable Systems",
      issuer: "Udemy",
      date: "07/2022",
      id: "ID: UC-0526207a-d7e3-48ac-9221-59b2fab5aeee"
    },
    {
      name: "Ultimate Kubernetes",
      issuer: "Udemy",
      date: "07/2022",
      id: "ID: UC-ae678fdf-e684-4172-be67-c3aad9e44fd5"
    },
    {
      name: "Programming with Google Go",
      issuer: "University of California, Irvine",
      date: "05/2020",
      id: "ID: MPW82DUCG8F8"
    },
    {
      name: "Kubernetes for the Absolute Beginners - Hands-on",
      issuer: "KodeKloud",
      date: "03/2019",
      id: "ID: cert_mmnhtgyq"
    },
    {
      name: "Certified Blockchain Developer",
      issuer: "Blockchain Council",
      date: "12/2017",
      id: "ID: 11100219"
    },
    {
      name: "IBM Blockchain Essentials",
      issuer: "IBM",
      date: "12/2017",
      id: "Verified Credential"
    }
  ],

  interests: ["Running", "Cycling", "Hiking"]
};

