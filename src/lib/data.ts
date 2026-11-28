export const profile = {
  name: "Suyesha Lamne",
  title: "AI Engineer · BI Engineer · Data Engineer",
  tagline:
    "I turn messy data and manual workflows into AI agents, BI dashboards, and pipelines people actually trust.",
  email: "suyeshalamne@gmail.com",
  github: "https://github.com/SuyeshaLamne",
  linkedin: "https://www.linkedin.com/in/suyesha-lamne/",
  location: "Remote · United States",
  roles: [
    "AI Engineer",
    "BI Engineer",
    "Data Engineer",
    "Data Analyst",
    "Analytics Automation",
  ],
};

export const about = {
  story: [
    "I started on the analytics side of the business — building reports, cleaning data, answering \"why did this number move\" questions. That work taught me that most organizations don't have a data problem, they have a trust problem: too many manual steps between a system of record and a decision-maker.",
    "Since then I've moved steadily up the stack — from dashboards, to the pipelines that feed them, to the AI agents that now automate the reporting itself. At Crayola I get to work across that whole span in one role: building AI agents, automating BI workflows, and keeping the reporting layer honest.",
    "What motivates me is closing the gap between raw data and a confident decision — and doing it in a way a non-technical stakeholder can actually verify. I care less about using the newest tool and more about whether the pipeline, dashboard, or agent I built still makes sense to someone else at 2am when it breaks.",
  ],
  motivations: [
    "Making AI agents that do real, checkable work — not demos",
    "Cutting the distance between a raw table and a trusted KPI",
    "Automation that removes toil without removing accountability",
  ],
  goals:
    "I'm working toward senior AI/data engineering roles where I can own the full path from raw pipeline to production AI agent to the dashboard a VP actually opens.",
  philosophy:
    "Ship the boring, reliable version first. Instrument everything. Let the data — and the person reading the dashboard — tell you if it's actually working.",
  uniqueness:
    "Most people specialize in BI, or data engineering, or AI — I've deliberately built real, hands-on depth in all three, which means I can take a workflow from a slow manual report to an automated AI-assisted pipeline end to end.",
};

export type ExperienceEntry = {
  company: string;
  role: string;
  duration: string;
  location: string;
  current?: boolean;
  summary: string;
  responsibilities: string[];
  tech: string[];
};

export const experience: ExperienceEntry[] = [
  {
    company: "Crayola",
    role: "AI Engineer",
    duration: "Dec 2025 — Present",
    location: "Remote",
    current: true,
    summary:
      "Building AI agents and automation that sit directly on top of Crayola's BI and analytics workflows, reducing manual reporting effort and supporting faster decision-making.",
    responsibilities: [
      "Design and build AI agents for internal workflow automation using Azure AI Foundry and the OpenAI API",
      "Create prompt-engineered AI solutions for real business use cases across analytics teams",
      "Support Power BI dashboard development and KPI reporting for stakeholders",
      "Automate manual, repetitive reporting steps with Python",
    ],
    tech: [
      "Python",
      "Power BI",
      "SQL",
      "OpenAI API",
      "Azure AI Foundry",
      "Microsoft Azure",
      "Copilot",
      "Prompt Engineering",
    ],
  },
  {
    company: "Humanitarians AI",
    role: "Data Engineer",
    duration: "Jul 2025 — Jan 2026",
    location: "Boston, MA",
    summary:
      "Built and maintained AI agents and LLM-powered pipelines that automated repetitive workflows across humanitarian data initiatives, cutting manual intervention in data collection and reporting.",
    responsibilities: [
      "Developed and maintained AI agents using prompt engineering techniques to automate repetitive workflows and improve operational efficiency across humanitarian data initiatives",
      "Designed and tested LLM-powered pipelines to streamline data processing, accessibility, and cross-functional integration",
      "Engineered agentic workflows that reduced manual intervention in data collection and reporting processes",
    ],
    tech: ["AI Agents", "LLMs", "Prompt Engineering", "Workflow Automation", "Python"],
  },
  {
    company: "London ESG Analytics",
    role: "Data Analyst Intern",
    duration: "Jun 2024 — Aug 2024",
    location: "Boston, MA",
    summary:
      "Standardized and validated analytics datasets across reporting environments and partnered with the analytics team on operational analysis and process redesign to improve data quality and productivity.",
    responsibilities: [
      "Standardized and validated analytics datasets across 3 reporting environments using Python, SQL, and data profiling techniques, cutting down output errors by 25% and improving data quality reliability",
      "Collaborated with 2 analysts to conduct operational data analysis and create enterprise growth strategies, redesigning front desk processes to increase employee productivity by 50% across support functions",
    ],
    tech: ["Python", "SQL", "Data Profiling", "Data Validation"],
  },
  {
    company: "Tata Consultancy Services",
    role: "Analyst",
    duration: "Jul 2020 — Aug 2023",
    location: "Mumbai, Maharashtra, India",
    summary:
      "Owned data modeling, ETL, and reporting workflows for enterprise clients, building dashboards and automated reports while ensuring data accuracy through validation and compliance checks.",
    responsibilities: [
      "Designed and optimized data models, ETL workflows, and reporting processes to improve data accuracy, efficiency, and availability for business insights",
      "Built interactive dashboards and automated reports to track key performance indicators (KPIs), financial metrics, and workforce trends for stakeholders",
      "Conducted data validation, auditing, and compliance checks on large datasets to ensure reliability, accuracy, and quality in analytics workflows",
      "Partnered with cross-functional teams to provide actionable insights through data analysis, forecasting, and process optimization",
    ],
    tech: ["SQL", "ETL", "Data Modeling", "Dashboards", "Data Validation", "Forecasting"],
  },
];

export type ProjectCategory =
  | "AI"
  | "Data Engineering"
  | "Analytics"
  | "Dashboards"
  | "Machine Learning"
  | "Automation"
  | "Full Stack";

export type Project = {
  slug: string;
  name: string;
  categories: ProjectCategory[];
  description: string;
  problem: string;
  approach: string[];
  achievements: string[];
  tech: string[];
  link?: { label: string; href: string };
  status: string;
};

export const projects: Project[] = [
  {
    slug: "crayola-ai-agents",
    name: "AI Agents & BI Automation at Crayola",
    categories: ["AI", "Automation", "Dashboards"],
    description:
      "Professional AI agent and automation work built for Crayola's internal analytics operations.",
    problem:
      "Analytics teams were losing time to repetitive, manual reporting steps that slowed down BI delivery and KPI tracking.",
    approach: [
      "Built AI agents for internal workflow automation on Azure AI Foundry",
      "Designed prompt-based AI solutions for specific business use cases",
      "Supported Power BI dashboards and KPI reporting for stakeholders",
      "Automated manual reporting steps end-to-end with Python",
    ],
    achievements: [
      "Reduced manual reporting effort for analytics workflows",
      "Improved reporting efficiency across BI operations",
    ],
    tech: [
      "Python",
      "Power BI",
      "SQL",
      "OpenAI API",
      "Microsoft Azure",
      "Azure AI Foundry",
      "Copilot",
      "Prompt Engineering",
    ],
    status: "Professional project — details available on request",
  },
  {
    slug: "ai-resume-screener",
    name: "AI-Powered Resume Screener",
    categories: ["AI", "Machine Learning", "Full Stack"],
    description:
      "A semantic search application that matches resumes to job descriptions using embeddings and vector search.",
    problem:
      "Keyword-matching resume screening misses strong candidates whose experience is phrased differently from the job description.",
    approach: [
      "Generated resume and job-description embeddings with the OpenAI API",
      "Stored and queried vector data in Pinecone",
      "Built an interactive demo interface in Streamlit",
      "Ranked candidates by semantic similarity rather than keyword overlap",
    ],
    achievements: [
      "Improved match quality over keyword-based screening using semantic similarity",
    ],
    tech: ["OpenAI API", "Pinecone", "Streamlit", "Python"],
    link: { label: "Watch demo", href: "https://youtu.be/dMODRvqjwKE?si=Duv1dWvc19TFifhj" },
    status: "Demo available",
  },
  {
    slug: "transaction-pulse",
    name: "Transaction Pulse — Real-Time ELT Pipeline",
    categories: ["Data Engineering", "Automation", "Analytics"],
    description:
      "A real-time ELT pipeline for financial transaction processing with automated scheduling and analytics-ready reporting.",
    problem:
      "Financial transaction data needed to move from raw ingestion to analytics-ready, monitored tables without manual intervention.",
    approach: [
      "Orchestrated ingestion and transformation workflows with Apache Airflow",
      "Processed high-volume transaction data using PySpark",
      "Modeled the warehouse layer with DBT on Snowflake",
      "Built Looker dashboards to monitor pipeline health and outputs",
    ],
    achievements: [
      "Delivered a fully automated, scheduled ELT pipeline from raw data to analytics-ready tables",
    ],
    tech: ["Apache Airflow", "PySpark", "DBT", "Snowflake", "Looker"],
    status: "Private repo — link available on request",
  },
  {
    slug: "stock-optimate",
    name: "Stock Optimate",
    categories: ["Full Stack", "Analytics", "Dashboards"],
    description:
      "An interactive financial analytics web app for exploring stock metrics, financial KPIs, trends, and forecasts.",
    problem:
      "Investors needed a single interface to explore stock KPIs, trends, and forecasts instead of piecing together separate tools.",
    approach: [
      "Designed the underlying data structure in SQL Server",
      "Built a React-based front end for interactive exploration",
      "Created Power BI dashboards for financial reporting",
      "Enabled metric and forecast exploration in one interface",
    ],
    achievements: [
      "Unified stock metrics, trends, and forecasts into a single interactive application",
    ],
    tech: ["SQL Server", "React", "Power BI"],
    status: "Link available on request",
  },
  {
    slug: "bank-loan-analytics",
    name: "Bank Loan Performance Analytics",
    categories: ["Dashboards", "Analytics"],
    description:
      "An interactive dashboard analyzing borrower risk, credit grades, payment behavior, and delinquency trends.",
    problem:
      "Loan performance and borrower risk were hard to see at a glance across customer segments.",
    approach: [
      "Analyzed loan performance across customer segments in SQL",
      "Tracked borrower risk and repayment patterns",
      "Visualized funded amount, interest rate, DTI, and loan status in Tableau",
      "Surfaced patterns distinguishing healthy loans from risky ones",
    ],
    achievements: [
      "Built a segment-level view of borrower risk and repayment behavior for decision-making",
    ],
    tech: ["SQL", "Tableau"],
    link: {
      label: "View dashboard",
      href: "https://public.tableau.com/views/BankLoanReport_17431111023620/Summary?:language=en-US&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link",
    },
    status: "Live dashboard",
  },
  {
    slug: "hr-analytics",
    name: "HR Analytics Dashboard",
    categories: ["Dashboards", "Analytics"],
    description:
      "An HR dashboard visualizing employee turnover, hiring trends, workforce demographics, and planning insights.",
    problem:
      "HR needed a clear, current view of attrition and workforce trends to support planning decisions.",
    approach: [
      "Prepared and transformed workforce data in Alteryx",
      "Visualized employee attrition and hiring trends in Tableau",
      "Tracked workforce planning KPIs for HR stakeholders",
    ],
    achievements: [
      "Gave HR a single dashboard for attrition, hiring, and workforce-planning KPIs",
    ],
    tech: ["Tableau", "Alteryx"],
    link: {
      label: "View dashboard",
      href: "https://public.tableau.com/views/HRAnalyticsDashboard_17330798584100/HRAnalyticsDashboard?:language=en-US&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link",
    },
    status: "Live dashboard",
  },
];

export type SkillGroup = {
  name: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    name: "AI & Automation",
    skills: [
      "AI Agents",
      "OpenAI API",
      "Azure AI Foundry",
      "Prompt Engineering",
      "LLMs",
      "Semantic Search",
      "Workflow Automation",
    ],
  },
  {
    name: "Business Intelligence",
    skills: ["Power BI", "Tableau", "Looker", "Excel", "DAX", "KPI Reporting"],
  },
  {
    name: "Data Engineering",
    skills: ["Python", "SQL", "PySpark", "Apache Airflow", "DBT", "SSIS", "Alteryx"],
  },
  {
    name: "Databases & Warehousing",
    skills: ["Snowflake", "BigQuery", "SQL Server", "Oracle"],
  },
  {
    name: "Cloud & Tools",
    skills: [
      "AWS S3",
      "AWS Redshift",
      "AWS Lambda",
      "Azure Synapse",
      "Google Cloud Platform",
      "Git",
      "JIRA",
      "Streamlit",
    ],
  },
];

export const education = [
  {
    degree: "Master of Science in Information Systems",
    school: "Northeastern University",
    location: "Boston, MA",
    duration: "2023 — 2025",
    status: "Completed",
    description:
      "Graduate program focused on information systems, analytics, data management, and technology-driven business solutions.",
  },
];

export const achievements = [
  {
    title: "AI Agent Development at Enterprise Scale",
    description:
      "Designed and shipped production AI agents on Azure AI Foundry that automate real analytics workflows at Crayola.",
  },
  {
    title: "End-to-End Data Platform Ownership",
    description:
      "Built a real-time ELT pipeline (Transaction Pulse) spanning ingestion, transformation, warehousing, and monitoring.",
  },
  {
    title: "Cross-Disciplinary Depth",
    description:
      "Working, hands-on fluency across AI engineering, BI development, and data engineering — not just one lane.",
  },
  {
    title: "Graduate Degree in Information Systems",
    description: "M.S. in Information Systems, Northeastern University (2023–2025).",
  },
];

export const hobbies = [
  { name: "Painting", note: "Where I slow down and think in color instead of code." },
  { name: "Sketching", note: "Quick studies — a different kind of daily practice." },
  { name: "Digital Art", note: "Bringing the same eye for composition into design tools." },
  { name: "AI Experimentation", note: "Side projects testing what agents can and can't do yet." },
  { name: "Building AI Agents", note: "The overlap between my job and my hobby, honestly." },
  { name: "Reading", note: "Mostly on systems, product, and how good teams ship." },
];

export const testimonials = [
  {
    quote:
      "I had the pleasure of managing Suyesha during her internship at London ESG Analytics. She delivered high-impact work on complex data projects, and her Tableau and Power BI dashboards helped simplify key insights for decision-makers. Suyesha is detail-oriented, collaborative, and brings a problem-solving mindset that made her a valuable asset to the team.",
    name: "Xiaoran (Ann) Cai",
    role: "Manager, London ESG Analytics",
    link: "https://www.linkedin.com/in/xrcai/",
  },
  {
    quote:
      "I had the pleasure of working alongside Suyesha at Tata Consultancy Services, where we collaborated on several data-driven projects. She consistently brought clarity to complex problems and played a key role in streamlining reporting and improving data processes. Suyesha is a thoughtful and dependable teammate, always proactive in sharing ideas and helping others. Her attention to detail and collaborative mindset made her a great asset to our team.",
    name: "Pratik B",
    role: "Colleague, Tata Consultancy Services",
  },
];

export const nav = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Achievements", href: "#achievements" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];
