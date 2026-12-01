
import { Experience, Project, Publication, SkillCategory, Achievement, Certification } from './types';

export const EXPERIENCES: Experience[] = [
  {
    company: "ThoughtClan Technologies Pvt. Ltd.",
    role: "Software Developer (Data Science Team)",
    period: "Aug 2026 – Present",
    location: "Bengaluru, Karnataka",
    bullets: [
      "Automated Computer Vision & Data Pipeline: Engineered a semi-automated video annotation workflow integrating Segment Anything (SAM) and object detection pipelines to curate 10,000+ bounding box labels across 3,000+ CCTV frames, significantly reducing manual labeling overhead and resolving multi-object tracking occlusions.",
      "Industrial Telemetry & Predictive Modeling: Developed predictive time-series models for bath temperature forecasting in industrial aluminum smelting, designing diagnostic pipelines to isolate sensor drift and telemetry anomalies, alongside building REST APIs for model inference."
    ]
  },
  {
    company: "Deputy Director Office, PU Board, Bangalore South",
    role: "Project Intern (Team Leader)",
    period: "Jul 2025 – Jan 2026",
    location: "Bengaluru, Karnataka",
    bullets: [
      "Led the development of a robust, efficient Administrative Data Information System for the Deputy Director of Pre-University and all 400+ affiliated colleges on a single secure platform.",
      "Features include info exchange, chat interface, circular page, and infrastructure page."
    ],
    link: "https://ddpusouth.co.in/"
  },
  {
    company: "Indian Institute of Technology Madras (CoPhe Lab)",
    role: "Project Intern",
    period: "Jul 2025 – Dec 2025",
    location: "Chennai, Tamil Nadu",
    bullets: [
      "Developed a Dual-Policy Reinforcement Learning gating architecture for a bio-inspired autonomous navigation agent.",
      "Simulated high-fidelity models in the real-time physics engine MUJOCO."
    ],
    link: "https://github.com/spandana2004/Bio-inspired-Robotics"
  },
  {
    company: "Sasken Technologies Limited",
    role: "Technical Intern",
    period: "Jun 2025 – Jul 2025",
    location: "Bengaluru, Karnataka",
    bullets: [
      "Developed TechQABot - A Tech Community QA Bot trained with data from multiple tech communities such as Stack Overflow and Reddit.",
      "Efficiently answers questions related to Python programming."
    ],
    link: "https://github.com/spandana2004/TechQABot"
  },
  {
    company: "Appzera (OPC) Private Ltd.",
    role: "AI Intern",
    period: "Apr 2025 – Jun 2025",
    location: "Bengaluru, Karnataka",
    bullets: [
      "Developed a RAG-based chatbot for humanized university recommendation responses.",
      "Built systems to analyze user intentions and suggest universities based on courses, fees, and scholarships."
    ]
  },
  {
    company: "U R Rao Satellite Center - ISRO",
    role: "Intern",
    period: "Jan 2025 – Mar 2025",
    location: "Bengaluru, Karnataka",
    bullets: [
      "Explored quantum algorithms for phase estimation.",
      "Developed the 'Shakers' App to identify suitable shakers for testing payloads in the Vibration Lab, URSC, ISRO."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    title: "NeuroCheck",
    description: "AI-powered multi-modal screening and adaptive neuromodulation platform for epilepsy. Uses multimodal EEG, ECG, and EMG signals for automated seizure detection, with a hybrid deep learning architecture combining spatial feature extraction, channel attention, temporal sequence modeling, and ensemble learning. Includes role-based dashboards for patients and physicians with seizure forecasting, real-time monitoring, and clinical oversight.",
    tags: ["Deep Learning", "HealthTech", "Full Stack", "Signal Processing"]
  },
  {
    title: "Verbal Ability Grading System",
    description: "Designed a tool to assess and enhance verbal communication skills using speech recognition and feedback generation. Evaluates users' skills through multiple metrics and automated feedback.",
    tags: ["Speech AI", "NLP", "Python", "Grading System"],
    github: "https://github.com/spandana2004/Verbal-Ability-Grading-System",
    image: "/projects/verbal_ability.jpg"
  },
  {
    title: "Predicting Problematic Internet Usage in Youth",
    description: "Developed a predictive framework for detecting problematic internet use. Utilized multimodal physical activity data from the Healthy Brain Network dataset. Modelled the Severity Impairment Index using advanced deep learning techniques and customized neural network. Work registered for copyright.",
    tags: ["Predictive Analytics", "HealthTech", "Python"],
    link: "https://drive.google.com/file/d/1L1rfOmepOQGuzSfoAz6Xsuz3x3YGY7jh/view",
    image: "/projects/problematic_internet.jpg"
  },
  {
    title: "GreenLoop",
    description: "GreenLoop is a Smart Cloud based AI powered waste reporting and management system. GreenLoop addresses the inefficiencies in waste management by utilizing advanced technologies to streamline reporting, enhance tracking, and facilitate communication between residents and waste management authorities.",
    tags: ["Cloud", "AI", "Sustainability"],
    link: "https://cloudproject-xw8tqqs7x6t2jnyw2ug87l.streamlit.app/",
    image: "/projects/green_loop.png"
  },
  {
    title: "Fake Video Detection (DL)",
    description: "Deep Learning based system to identify manipulated video content (deepfakes) using advanced spatial-temporal feature analysis and convolutional neural networks.",
    tags: ["Deep Learning", "Computer Vision", "Security"],
    github: "https://github.com/spandana2004/Computer-Vision-Projects/tree/main/Deep-Fake-Video-Detection",
    image: "/projects/fake_video.jpg"
  },
  {
    title: "Campus Placement Patterns",
    description: "Applied ML algorithms to analyze placement data and generate career insights. Published in IJEME journal.",
    tags: ["ML", "Data Analysis", "Python"],
    github: "https://github.com/spandana2004/SBSPS-Challenge-10196-1690824000",
    image: "/projects/campus_placement.jpg"
  },
  {
    title: "Proactive Dropout Mitigation",
    description: "Full-stack Student Management System with 94% accuracy in identifying potential dropouts. Presented at IITCEE.",
    tags: ["Full Stack", "Predictive Modeling", "Education"],
    github: "https://github.com/spandana2004/Proactive-Dropout-Mitigation-of-School-Students",
    image: "/projects/school_drop.jpg"
  }
];

export const SKILLS: SkillCategory[] = [
  {
    category: "AI / Machine Learning",
    items: ["Machine Learning", "Deep Learning", "Data Science", "Computer Vision", "Reinforcement Learning", "Time-Series Forecasting", "RAG", "NLP", "LLM", "TensorFlow", "Scikit-learn", "Pandas", "NumPy"]
  },
  {
    category: "Programming",
    items: ["Python", "C", "Java"]
  },
  {
    category: "Development & Data",
    items: ["MySQL", "Android Development", "REST APIs", "MongoDB", "Streamlit", "React"]
  },
  {
    category: "DevOps",
    items: ["Azure DevOps", "Docker", "Kubernetes", "Git"]
  }
];

export const PUBLICATIONS: Publication[] = [
  {
    title: "GreenLoop: A Cloud Driven Framework for Sustainable Waste Management System",
    description: "2026 International Conference on Intelligent and Innovative Technologies in Computing, Electrical and Electronics (IITCEE), Bangalore, India, pp. 1-6. K. V. Horadi, Spandana A. P., S. P, S. Shetty, S. Sneha.",
    year: "2026",
    doi: "10.1109/IITCEE67948.2026.11394387"
  },
  {
    title: "A Review of AI-Powered Multimodal Monitoring and Neuromodulation Techniques for Epilepsy Management",
    description: "2026 IEEE 1st International Conference on Intelligent Technologies for a Sustainable and Inclusive Future (ICITSIF), Indore, India, pp. 871-877. Spandana A. P., S. P, D. D J.",
    year: "2026",
    doi: "10.1109/ICITSIF69060.2026.11608611"
  },
  {
    title: "NetAware: Activity-Based Prediction of Internet Misuse",
    description: "Indian Copyright Registered.",
    year: "2025",
    doi: "SW-17842/2025"
  },
  {
    title: "Multi-Modal Data Exploration and Analysis for Predicting Severity Impairment Index Using Actigraphy and Behavioral Metrics",
    description: "ICCTDC-2025, Hassan, India, pp. 1-5.",
    year: "2025",
    doi: "10.1109/ICCTDC64446.2025.11158835"
  },
  {
    title: "Identifying Patterns and Trends in Campus Placement Data Using Machine Learning",
    description: "International Journal of Education and Management Engineering (IJEME). Raghavendra C K, Smaran N. G., Spandana A. P., Vijay D., Vishruth M. V.",
    year: "2025",
    doi: "10.5815/ijeme.2025.01.02"
  },
  {
    title: "Soft Alert Generation for Student Dropout Mitigation and Proactive Management by Machine Learning Algorithms",
    description: "2025 International Conference on Intelligent and Innovative Technologies in Computing, Electrical and Electronics (IITCEE). S Geetha, Spandana A. P., Vijay D., Vishruth M. V.",
    year: "2025",
    doi: "10.1109/IITCEE64140.2025.10915221"
  },
  {
    title: "A Survey on the Usage of Numerous ML Models for Agriculture",
    description: "2024 International Conference on Intelligent and Innovative Technologies in Computing, Electrical and Electronics (IITCEE). Jyothi A P, Spandana A. P.",
    year: "2024",
    doi: "10.1109/IITCEE59897.2024.10467305"
  },
  {
    title: "Real-time Structural Health Monitoring System using IoT",
    description: "Book: Futuristic Trends in IoT, IIP Series. Spandana A. P., Sridevi Shetty, Shravya P, Ashwini A.",
    year: "2024",
    doi: "10.58532/V3BBIO9P10CH1"
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "Gold Medallist - Dept. Best All-Rounder",
    org: "BNM Institute of Technology",
    date: "2026",
    description: "Awarded CSE department Best All-Rounder for the Batch of 2026."
  },
  {
    title: "Academic Excellence - Dept. Topper",
    org: "BNM Institute of Technology",
    date: "2025",
    description: "Top of the department in the 1st, 2nd and 7th semesters, with a scholarship awarded."
  },
  {
    title: "Finalist - Matrix Forum University Awards",
    org: "TiE Global Summit",
    date: "2024",
    description: "Selected among the top 15 teams for the Proactive Dropout Mitigation project."
  },
  {
    title: "Runner-up - AI Hackathon",
    org: "Pantech e Learning",
    date: "2024",
    description: "AI Hackathon for the Cervical Cancer Prediction project."
  },
  {
    title: "Runner-up - IEEE Project Competition",
    org: "IEEE Bangalore Section",
    date: "2024",
    description: "8th National Level IEEE Project Competition for the Proactive Dropout Mitigation project."
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    name: "Artificial Intelligence for Economics",
    issuer: "NPTEL (IITK)",
    year: "2025",
    link: "https://drive.google.com/file/d/1rOHuKDIbH-Yc7Xl4PNM93TwOEw_BdG0H/view?usp=drive_link"
  },
  {
    name: "Ai Business Intelligence Analyst",
    issuer: "NCVET, Govt. of India",
    year: "2025",
    link: "https://drive.google.com/file/d/1FZ3k8lEpNwukic1K6LA5Edr8UJzarXVo/view"
  },
  {
    name: "Java Servlet Basics and JSP",
    issuer: "Simplilearn",
    year: "2025",
    link: "https://drive.google.com/file/d/1UiZ_KTIQZzvWJsSHpyK-9uawPZSDcLz-/view"
  },
  {
    name: "The Complete Prompt Engineering for AI Bootcamp",
    issuer: "Udemy",
    year: "2025",
    link: "https://drive.google.com/file/d/1rv97DDiYwgS4aAV9168TFwz-ETd5ufEx/view?usp=sharing"
  },
  {
    name: "Machine Learning for Engineering and Science Applications",
    issuer: "NPTEL (IIT Madras)",
    year: "2024",
    link: "https://drive.google.com/file/d/1Uc7sO2H7lMH5Tydj_cP4_sMuBGp154pi/view"
  },
  {
    name: "Android Application Development",
    issuer: "Great Learning",
    year: "2023",
    link: "https://drive.google.com/file/d/1AjaELiJhEefB3_RoFa4jRTbJH01iOuML/view"
  }
];

export const EDUCATION_HISTORY = [
  {
    school: "BNM Institute of Technology",
    degree: "B.E. in Computer Science & Engineering",
    period: "2022 – 2026",
    location: "Bengaluru, Karnataka",
    details: "9.67 CGPA"
  },
  {
    school: "Deeksha C F L PU College",
    degree: "Pre-University (PCMC)",
    period: "2020 – 2022",
    location: "Bengaluru, Karnataka",
    details: "94%"
  },
  {
    school: "S J R Kengeri Public School",
    degree: "Class X (ICSE)",
    period: "2008 – 2020",
    location: "Bengaluru, Karnataka",
    details: "95%"
  }
];
