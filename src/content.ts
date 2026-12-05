// All the words on the site live here. Edit this file to update the site.

export const profile = {
  name: "Pulkiet Ajmani",
  intro:
    "Computer Engineering student at Queen's University. I build agentic AI systems and the infrastructure that runs them, from ML pipelines to the GPUs underneath.",
  now: "Systems Design Engineer Intern at AMD in Toronto, through August 2027.",
  email: "pulajmani@gmail.com",
  phone: "+14164327632",
  phoneDisplay: "(416) 432-7632",
  resume: "/Pulkiet_Ajmani_Resume.pdf",
  photo: "/images/profile.jpg",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/pulkiet-a-764b5b293/" },
    { label: "GitHub", href: "https://github.com/PulkietAjmani" },
    { label: "X", href: "https://x.com/PulkietA" },
  ],
};

export type Role = {
  title: string;
  org: string;
  dates: string;
  place: string;
  current?: boolean;
  points: string[];
};

export const work: Role[] = [
  {
    title: "Systems Design Engineer Intern",
    org: "AMD",
    dates: "May 2026 – Aug 2027",
    place: "Toronto, ON",
    current: true,
    points: [
      "Key developer of AMD's internal agentic AI validation platform for AMD Instinct datacenter GPUs (Python, FastAPI, PostgreSQL), grown to 1,000+ users at 200% quarter-over-quarter. Supports strategic customers Meta and Anthropic alongside AMD's Applied AI team.",
      "Designed the agent development hub so non-technical users can build their own agents, plus self-hosted MCP servers connecting agents to Snowflake and internal systems, with persistent memory, multi-agent orchestration and vector search.",
      "Automated end-to-end L1/L2 triage of Jira tickets for Instinct MI450 GPUs, saving 200+ engineering days (about $240K). Covers register-dump collection, BMC/firmware/software checks (ROCm, dmesg) and IP-level diagnostics (PCIe, XGMI, HBM ECC/RAS, cache).",
      "Built an organization-wide benchmark that grades 50+ agents from 10+ teams on skill performance, tool-call efficiency, output quality (LLM-as-a-judge) and cost per run, across open-source and proprietary models.",
      "Debugged rack-level systems during NPI, tracing jobs across compute trays, logs, driver and firmware behaviour, and hardware telemetry to isolate root causes.",
    ],
  },
  {
    title: "Software & DevOps Engineer Intern",
    org: "Ericsson",
    dates: "May 2025 – Aug 2025",
    place: "Toronto, ON",
    points: [
      "Built a Python tool that standardizes and validates 300+ customer configuration documents across releases, cutting manual effort by 95% and improving delivery timelines by 10%.",
      "Supported Kubernetes and Docker deployments for Ericsson 5G Core (PCC) releases, reducing rollout time by 30%, and designed regression, load and feature test suites run through Jenkins and Helm.",
      "Built Power BI dashboards that automate 90% of fiscal reporting, with live budget, KPI and project tracking for PMO teams.",
    ],
  },
  {
    title: "Data Science Intern",
    org: "Rogers",
    dates: "May 2024 – Aug 2024",
    place: "Toronto, ON",
    points: [
      "Analyzed large datasets in SQL and processed 350+ unstructured feedback responses with AWS, leading to a 15% increase in positive camper and family feedback.",
      "Built Tableau dashboards for camp performance metrics, improving resource allocation by 20%.",
    ],
  },
];

export const teams: Role[] = [
  {
    title: "Lead Machine Learning Engineer",
    org: "QMIND, Queen's AI organization",
    dates: "Sep 2025 – Apr 2026",
    place: "Kingston, ON",
    points: [
      "Built an NFL game prediction pipeline on play-by-play data with 71% forecasting accuracy and 8% higher expected value than sportsbooks.",
      "Deployed PyTorch, scikit-learn and nflfastR models with optimized inference, cutting per-game runtime by 62% (2.1s to 0.8s).",
      "Presented the work to 150+ delegates at the Canadian Undergraduate Conference on AI (CUCAI).",
    ],
  },
  {
    title: "Software Engineer",
    org: "Queen's VEX U Robotics",
    dates: "Sep 2024 – Apr 2025",
    place: "Kingston, ON",
    points: [
      "Wrote real-time robot software for autonomous navigation and sensor integration in Rust, C++ and Python, with OpenCV object detection.",
    ],
  },
];

export const projects = [
  {
    name: "Human Activity Recognition",
    summary:
      "Classifies walking versus jumping from accelerometer data with 100% test accuracy, using engineered features (RMS, skewness, kurtosis, variance), noise reduction and logistic regression. Includes a PyQt5 desktop app that predicts from your own CSV and plots it live.",
    stack: "Python, PyQt5, pandas, scikit-learn, HDF5, Seaborn",
    href: "https://github.com/PulkietAjmani/JumpPredictor",
  },
  {
    name: "Automated Door Sensor",
    summary:
      "Real-time door monitoring app with Arduino PIR sensors and Wi-Fi alerts that reduced unauthorized entries by 40%. Normalized SQL models keep alert queries fast and status tracking live.",
    stack: "React Native, C++, Java, SQL, FastAPI, Docker, Arduino",
    href: "https://github.com/PulkietAjmani/DoorWebApp",
  },
];

export const skills = [
  {
    group: "Languages",
    items: ["Python", "C/C++", "TypeScript/JavaScript", "SQL", "Java", "Go", "Bash", "R", "Verilog/VHDL"],
  },
  {
    group: "AI and ML",
    items: ["PyTorch", "TensorFlow", "scikit-learn", "pandas", "LangGraph", "Google ADK", "MCP", "A2A", "RAG", "Claude Code & Cursor SDKs"],
  },
  {
    group: "Backend and infrastructure",
    items: ["FastAPI", "React", "Next.js", "Node.js", "Docker", "Kubernetes", "Helm", "Jenkins", "AWS", "Azure", "Linux", "Git"],
  },
  {
    group: "Data and tools",
    items: ["PostgreSQL", "MySQL", "Snowflake", "BigQuery", "Vector databases", "Grafana", "Power BI", "Tableau", "Jira"],
  },
];

export const education = {
  school: "Queen's University",
  degree: "Bachelor of Applied Science in Computer Engineering",
  extra: "Certificate in Business, Smith School of Business",
  dates: "Sep 2023 – Apr 2028",
  place: "Kingston, ON",
  coursework: [
    "Data Structures & Algorithms",
    "Operating Systems",
    "Distributed Systems",
    "Computer Architecture",
    "Computer Networks",
    "Database Management Systems",
    "Microprocessor Systems",
    "Digital Systems",
    "Data Science",
    "Object-Oriented Programming",
  ],
};
