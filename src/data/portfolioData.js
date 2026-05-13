export const personal = {
  name: "Nirmalkumar Kadam",
  shortName: "Nirmal Kadam",
  initials: "NK",
  title: "Technical Consulting Engineer @ Cisco",
  email: "nirmalkadam2002@gmail.com",
  phone: "+91-9552665260",
  location: "Bengaluru, India",
  linkedin: "https://linkedin.com/in/nirmalkadam",
  github: "https://github.com/Nirmalkadam",
  bio: "Network & Software Engineer bridging enterprise infrastructure and full-stack development. Currently at Cisco Systems, working with global enterprise customers on complex routing, switching, and security challenges while building AI-powered automation tools.",
  roles: [
    "Network Engineer",
    "Software Engineer",
    "Cloud Architect",
    "Full Stack Developer",
    "Cisco TCE",
  ],
}

export const stats = [
  { label: "Current Employer", value: "Cisco", icon: "🏢" },
  { label: "Networking", value: "CCNA", icon: "🌐" },
  { label: "Cloud", value: "4× AWS", icon: "☁️" },
  { label: "Degree", value: "B.Tech CS", icon: "🎓" },
]

export const networkSkills = [
  { name: "Routing & Switching", level: 92, icon: "🔀" },
  { name: "VLANs & Trunking", level: 90, icon: "🔗" },
  { name: "TCP/IP & DHCP", level: 88, icon: "📡" },
  { name: "Cisco IOS / IOS-XE", level: 88, icon: "⚙️" },
  { name: "Network Security", level: 82, icon: "🛡️" },
  { name: "Wireshark & Log Analysis", level: 80, icon: "🔍" },
  { name: "Root Cause Analysis", level: 85, icon: "🧠" },
  { name: "StackWise / Catalyst", level: 83, icon: "📦" },
]

export const softwareSkills = [
  { name: "Python", level: 88, icon: "🐍" },
  { name: "React.js", level: 82, icon: "⚛️" },
  { name: "REST APIs", level: 85, icon: "🔌" },
  { name: "AWS (EC2/VPC/Lambda)", level: 83, icon: "☁️" },
  { name: "SQL / NoSQL", level: 78, icon: "🗄️" },
  { name: "JavaScript", level: 80, icon: "✨" },
  { name: "Linux / Bash", level: 78, icon: "🐧" },
  { name: "Generative AI / LLMs", level: 75, icon: "🤖" },
]

export const networkTags = ["Cisco IOS", "IOS-XE", "Wireshark", "Packet Tracer", "StackWise", "Catalyst 9000", "IPv4/IPv6", "STP", "OSPF", "EIGRP", "VPN", "ROMMON"]
export const softwareTags = ["Python", "React.js", "JavaScript", "SQL", "PHP", "Java", "Bash", "Django", "AWS EC2", "Lambda", "S3", "IAM", "CI/CD", "GenAI", "Machine Learning"]

export const experience = [
  {
    company: "Cisco Systems",
    role: "Technical Consulting Engineer Trainee",
    period: "Aug 2025 – Present",
    location: "Bengaluru, India",
    type: "Full-time",
    color: "#22d3ee",
    logoColor: "#00bceb",
    points: [
      "Provide technical consulting & support to global enterprise customers across Routing, Switching, Security, and VLAN domains.",
      "Conduct deep-dive root cause analysis with engineering teams for complex network outages.",
      "Built AI-powered Webex bot (Intelligent TAC Case Analyzer) — reduced manual case analysis time by 40% and avg. resolution time by 30%.",
    ],
  },
  {
    company: "Aadi Technology",
    role: "Software Developer Intern",
    period: "Jan 2024 – Jul 2024",
    location: "Remote",
    type: "Internship",
    color: "#4ade80",
    logoColor: "#22c55e",
    points: [
      "Developed and maintained RESTful APIs for a delivery-based web application using React.js and SQL.",
      "Optimized database queries to significantly improve retrieval performance.",
      "Implemented unit testing frameworks, reducing production bugs and improving maintainability.",
    ],
  },
  {
    company: "AB Software Solution",
    role: "Software Developer Intern",
    period: "Dec 2022 – Feb 2023",
    location: "Remote",
    type: "Internship",
    color: "#a78bfa",
    logoColor: "#8b5cf6",
    points: [
      "Built and optimized frontend UI components using PHP and CodeIgniter.",
      "Contributed to backend logic and feature delivery in an Agile/Scrum environment.",
    ],
  },
]

export const projects = [
  {
    title: "Intelligent TAC Case Analyzer",
    subtitle: "AI-Powered Webex Bot",
    description: "Python-based Webex bot automating Cisco TAC support workflows. Retrieves case context, identifies similar cases, and recommends resolutions in real-time. Reduced manual analysis time by 40% and resolution time by 30%.",
    tags: ["Python", "Webex API", "REST APIs", "AI/ML"],
    icon: "🤖",
    color: "#22d3ee",
    featured: true,
    period: "Aug 2025 – Present",
  },
  {
    title: "AI-Verse",
    subtitle: "AI-Powered Developer Toolkit",
    description: "Full-stack web application with Code Generator, Bug Detection, and Interview Prep modules powered by LLM APIs. Built end-to-end with responsive design and seamless API integration.",
    tags: ["React.js", "Python", "LLM APIs", "REST"],
    icon: "⚡",
    color: "#a78bfa",
    featured: false,
    period: "2024",
    link: "https://ai-verse-4.vercel.app/",
  },
  {
    title: "StackWise Virtual Troubleshooting",
    subtitle: "Cisco Enterprise Networking",
    description: "Resolved complex stack formation issues, master election, split-brain scenarios, and stack member failures using Cisco StackWise technology. Ensured high availability and redundancy in enterprise environments.",
    tags: ["Cisco IOS", "StackWise", "Catalyst", "HA"],
    icon: "🔧",
    color: "#4ade80",
    featured: false,
    period: "2025",
  },
  {
    title: "Catalyst 9000 Lifecycle Management",
    subtitle: "Network Infrastructure",
    description: "Managed complete IOS-XE upgrade/downgrade lifecycle, ROMMON recovery, and password recovery for Cisco Catalyst 9000 series. Diagnosed hardware-level issues and restored functionality with minimal downtime.",
    tags: ["IOS-XE", "Catalyst 9000", "ROMMON", "Recovery"],
    icon: "🛡️",
    color: "#0ea5e9",
    featured: false,
    period: "2025",
  },
  {
    title: "City Guide Android App",
    subtitle: "GenAI-Powered Mobile App",
    description: "Android application with an integrated GenAI-powered chatbot that provides personalized city recommendations based on user preferences and real-time context.",
    tags: ["Java", "Android SDK", "GenAI APIs", "XML"],
    icon: "📍",
    color: "#fb923c",
    featured: false,
    period: "2023",
    link: "https://city-guide-chi.vercel.app/",
  },
  {
    title: "Siddharam Tours & Travels",
    subtitle: "Business Landing Page",
    description: "Professional landing page website built for a client in the travel industry. Features modern design, responsive layout, and engaging user experience to showcase tour packages and travel services.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    icon: "🚗",
    color: "#22c55e",
    featured: false,
    period: "2024",
    link: "https://siddharam-tours-travels.vercel.app/",
  },
  {
    title: "Veggie Market",
    subtitle: "E-commerce Platform",
    description: "Full-featured e-commerce web application for selling organic groceries and dairy products. Features secure authentication, real-time database integration, shopping cart, and responsive user interface.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Supabase", "Vite"],
    icon: "🥬",
    color: "#84cc16",
    featured: false,
    period: "2024",
    link: "https://veggie-market-satara.vercel.app/",
  },
]

export const certifications = [
  { name: "Cisco Certified Network Associate (CCNA) 200-301", issuer: "Cisco", valid: "Valid until Dec 2028", color: "#22d3ee", icon: "🌐", badge: "Expert" },
  { name: "Cisco Certified AI Technical Practitioner (810-110 AITECH)", issuer: "Cisco", valid: "Valid until May 2029", color: "#22d3ee", icon: "🤖", badge: "Practitioner" },
  { name: "Automating Networks Using Cisco Platforms 200-901 (DevNet)", issuer: "Cisco", valid: "Valid until May 2029", color: "#22d3ee", icon: "🧑‍💻", badge: "practitioner-level (Associate) certification" },
  { name: "AWS Cloud Practitioner", issuer: "Amazon Web Services", valid: "Certified", color: "#ff9900", icon: "☁️", badge: "Foundation" },
  { name: "AWS Solutions Architect", issuer: "Amazon Web Services", valid: "Certified", color: "#ff9900", icon: "☁️", badge: "Associate" },
  { name: "AWS Developer", issuer: "Amazon Web Services", valid: "Certified", color: "#ff9900", icon: "☁️", badge: "Associate" },
  { name: "AWS SysOps Admin", issuer: "Amazon Web Services", valid: "Certified", color: "#ff9900", icon: "☁️", badge: "Associate" },
  { name: "Python Programming", issuer: "Certified", valid: "Verified", color: "#4ade80", icon: "🐍", badge: "Verified" },
  { name: "Linux Fundamentals", issuer: "Certified", valid: "Verified", color: "#a78bfa", icon: "🐧", badge: "Verified" },
]
