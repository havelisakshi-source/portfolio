/* ===================== CONTACT LINKS ===================== */
export const links = {
  email: 'havelisakshi@gmail.com',
  github: 'https://github.com/havelisakshi-source',
  linkedin: 'https://in.linkedin.com/in/sakshi-tegwal-6387b0357',
};

/* ===================== PHOTO ===================== */
export const about = {
  photo: '/sakshi.jpg', // file lives in /public/sakshi.jpg
  fallback: 'https://avatars.githubusercontent.com/u/231819283?v=4', // shown if photo is missing
};

/* ===================== CHAPTERS (nav + side index) ===================== */
export const chapters = [
  { id: 'hero',     num: '01', label: 'HELLO' },
  { id: 'about',    num: '02', label: 'MINDSET' },
  { id: 'skills',   num: '03', label: 'STACK' },
  { id: 'projects', num: '04', label: 'WORK' },
  { id: 'journey',  num: '05', label: 'JOURNEY' },
  { id: 'contact',  num: '06', label: 'CONTACT' },
];

/* ===================== STAT COUNTERS ===================== */
export const stats = [
  { value: 9,  suffix: '+',   label: 'Projects built' },
  { value: 10, suffix: '',    label: 'Public repositories' },
  { value: 3,  suffix: '',    label: 'AI certifications' },
  { value: 3,  suffix: ' mo', label: 'Industry experience' },
];

/* ===================== MINDSET ===================== */
export const principles = [
  'Ground answers in real data',
  'Guardrails are a feature',
  'Small pieces, clear contracts',
  'Evaluate before you scale',
];

export const workflow = [
  { stage: '01', title: 'FRAME',    line: 'Pin down the real problem, the users and what a correct answer looks like.', output: 'Problem brief' },
  { stage: '02', title: 'DESIGN',   line: 'Choose the architecture: retrieval, agents, tools and where the guardrails sit.', output: 'System plan' },
  { stage: '03', title: 'BUILD',    line: 'Implement in small, testable modules with clean APIs between them.', output: 'Working pipeline' },
  { stage: '04', title: 'EVALUATE', line: 'Test against real queries and edge cases; measure accuracy and latency.', output: 'Eval results' },
  { stage: '05', title: 'SHIP',     line: 'Containerise, deploy and keep iterating on what users actually hit.', output: 'Live system' },
];

/* ===================== STACK ===================== */
export const toolkit = [
  {
    module: '01', title: 'LLMs & Agents',
    desc: 'Orchestrating language models into reliable multi-step systems.',
    items: [
      ['LangGraph', 'Multi-agent DAG orchestration'],
      ['LangChain', 'Chains, tools & retrievers'],
      ['Groq / OpenAI', 'Fast inference & structured output'],
      ['LlamaGuard', 'Safety & moderation layer'],
    ],
  },
  {
    module: '02', title: 'Vision, Retrieval & ML',
    desc: 'Grounding models in real knowledge and seeing the real world.',
    items: [
      ['RAG Pipelines', 'Chunking, embeddings, retrieval'],
      ['Qdrant / FAISS', 'Vector search & long-term memory'],
      ['YOLOv8 / OpenCV', 'Real-time object detection'],
      ['PyTorch / HuggingFace', 'Deep learning & open models'],
    ],
  },
  {
    module: '03', title: 'Engineering',
    desc: 'Turning prototypes into services people can use.',
    items: [
      ['Python & FastAPI', 'APIs & backend services'],
      ['Docker / Kubernetes', 'Containers & deployment'],
      ['React & Three.js', 'Interactive frontends'],
      ['PX4 · MAVSDK · Gazebo', 'Autonomous drone simulation'],
    ],
  },
];

export const marquee = ['LANGGRAPH', 'RAG', 'YOLOV8', 'AGENTS', 'FASTAPI', 'QDRANT', 'PX4', 'PYTORCH', 'DOCKER', 'THREE.JS'];

/* ===================== FEATURED CASE STUDIES ===================== */
export const featured = [
  {
    category: 'Robotics · Computer Vision',
    status: 'Working in Simulation',
    title: 'Autonomous Surveillance Drone',
    subtitle: 'AI patrol drone with live detection and a mission-control dashboard',
    repo: 'autonomous-surveillance-drone',
    problem: 'Manual surveillance and search operations are slow, risky and need a pilot on the controls the whole time.',
    solution: 'An end-to-end autonomous drone built in PX4 SITL and Gazebo: MAVSDK-Python flies multi-waypoint patrols with return-to-launch, a live camera feed runs YOLOv8 person and fire/smoke detection, and a FastAPI dashboard shows the feed, GPS-tagged alerts and an interactive mission map.',
    contributions: [
      'Autonomous flight: health-check arming retries, waypoint patrol, return-to-launch and landing',
      'Live Gazebo camera stream over RTP/ffmpeg with real-time YOLOv8 detection',
      'GPS-tagged alerts with confidence threshold and de-duplication',
      'FastAPI dashboard with a Leaflet mission planner, live drone marker and mission status',
      'Safety logic: geofencing, low-battery return-to-home and health monitoring',
    ],
    stack: ['PX4 SITL', 'Gazebo', 'MAVSDK-Python', 'YOLOv8', 'FastAPI', 'Docker', 'Leaflet.js'],
    pattern: 'Async flight loop + background vision thread sharing live GPS state',
    github: 'https://github.com/havelisakshi-source/autonomous-surveillance-drone',
    video: '/projects/drone.mp4', // put the demo video in /public/projects/drone.mp4
    image: null,
  },
  {
    category: 'Multi-Agent Systems',
    status: 'In Development',
    title: 'Agentic Mesh',
    subtitle: 'Enterprise Agentic Mesh & Emotional Persona System',
    repo: 'agentic-mesh',
    problem: 'Single-prompt chatbots lose context between sessions, cannot split complex work across specialised skills, and ship without a dedicated safety layer.',
    solution: 'A LangGraph DAG routes each request through specialised agents, with long-term memory in Qdrant, an emotion-aware persona layer and LlamaGuard checking inputs and outputs — containerised with Docker and orchestrated on Kubernetes.',
    contributions: [
      'Designed the agent graph and routing logic in LangGraph',
      'Built persistent memory retrieval on Qdrant',
      'Added LlamaGuard moderation on every input and output',
      'Containerised services with Docker and Kubernetes manifests',
    ],
    stack: ['LangGraph', 'Qdrant', 'LlamaGuard', 'Docker', 'Kubernetes'],
    pattern: 'DAG agent orchestration · vector memory · guardrail middleware',
    github: null, // add the repo link when it's public
    video: null,
    image: null,
  },
  {
    category: 'FinTech · Machine Learning',
    status: 'Phase 1 Complete',
    title: 'Titan Platform',
    subtitle: 'AI-powered NIFTY 50 trading screener',
    repo: 'titan-platform',
    problem: 'Retail traders juggle charts and indicators by hand and rarely get a clear, risk-aware signal for each stock.',
    solution: 'A Python screener for NIFTY 50 stocks that combines technical-indicator rules with a trained ML model to produce BUY / SELL / HOLD signals with a confidence score, target, stop-loss and expected profit for a given capital — with a dashboard and backtesting.',
    contributions: [
      'Signal engine combining technical rules with an ML model',
      'Confidence score, target and stop-loss for every signal',
      'Backtesting to measure strategy performance',
      'Interactive dashboard for scanning the index',
      'Roadmap: risk management, live WebSocket data and broker API',
    ],
    stack: ['Python', 'Machine Learning', 'Technical Indicators', 'Backtesting', 'Market Data API'],
    pattern: 'Rules + ML ensemble · backtest-first development',
    github: 'https://github.com/havelisakshi-source/titan-platform',
    video: null,
    image: null, // e.g. '/projects/titan.png'
  },
  {
    category: 'Retrieval-Augmented Generation',
    status: 'Repository',
    title: 'RAG Document QA',
    subtitle: 'Ask questions, get answers grounded in your documents',
    repo: 'rag-document-qa',
    problem: 'Finding a specific answer inside long PDFs and documents means slow, manual searching.',
    solution: 'A RAG system that chunks and embeds uploaded documents into a vector index, retrieves the most relevant passages for each question and has an LLM answer using only that retrieved context.',
    contributions: [
      'Document ingestion, chunking and embedding pipeline',
      'Semantic retrieval over a vector index',
      'LLM answers grounded in the retrieved context',
      'Web interface for uploading documents and asking questions',
    ],
    stack: ['RAG', 'Embeddings', 'Vector Search', 'LLM', 'JavaScript'],
    pattern: 'Ingest → embed → retrieve → generate',
    github: 'https://github.com/havelisakshi-source/rag-document-qa',
    video: null,
    image: null, // e.g. '/projects/rag.png'
  },
];

/* ===================== MORE BUILDS (compact cards) ===================== */
export const moreProjects = [
  {
    category: 'Real-time AI · Multimodal', status: 'In Development',
    title: 'Digital Human Pipeline',
    desc: 'Interactive talking head: streaming LLM, Faster-Whisper speech-to-text, Kokoro TTS and TensorRT-optimised Wav2Lip lip-sync over WebSockets, targeting 60fps output.',
    stack: ['Faster-Whisper', 'Kokoro TTS', 'Wav2Lip', 'WebSockets'],
    github: 'https://github.com/havelisakshi-source/digital-human-pipeline',
  },
  {
    category: 'LLM Tooling', status: 'Built',
    title: 'Conversational Workflow Builder',
    desc: 'Describe an automation in plain language and get workflow JSON plus a Mermaid diagram — FastAPI and LangGraph on Groq, with a Streamlit UI.',
    stack: ['FastAPI', 'LangGraph', 'Groq', 'Streamlit'],
    github: null,
  },
  {
    category: 'RAG', status: 'Built',
    title: 'Support Docs Copilot',
    desc: 'Answers questions from uploaded files, scraped documentation sites and GitHub repositories, grounded in the retrieved sources.',
    stack: ['Python', 'LangChain', 'Vector DB'],
    github: null,
  },
  {
    category: 'Full-Stack Web', status: 'Built',
    title: 'Abencivo Biotech',
    desc: 'Pharma company website: React 19 + Vite frontend, Express + SQLite backend, admin panel and department-based enquiry routing by email, with GSAP animations.',
    stack: ['React', 'Express', 'SQLite', 'GSAP'],
    github: 'https://github.com/havelisakshi-source/abencivo-frontend',
  },
  {
    category: 'Agentic AI', status: 'Completed',
    title: 'Multimodal AI Assistant',
    desc: 'Agentic assistant with tool use, dual OpenAI and HuggingFace backends and a Gradio interface — around 1,400 lines of Python.',
    stack: ['Python', 'OpenAI', 'HuggingFace', 'Gradio'],
    github: null,
  },
];

/* ===================== JOURNEY ===================== */
// adjust years / wording so they match your real timeline
export const journey = [
  {
    period: '2023', tag: 'EPOCH 01', title: 'Into Computer Science',
    role: 'B.Tech · Himalayan Institute of Engineering & Technology',
    text: 'Started my B.Tech and built foundations in Python, data science and machine learning.',
    chips: ['Python', 'Data Science', 'ML Basics'],
  },
  {
    period: '2024 – 2025', tag: 'EPOCH 02', title: 'Going deep on Generative AI',
    role: 'Self-directed builder',
    text: 'Moved into LLMs, RAG, computer vision and vector search, and earned certifications from be10x, Future Finders and AI for Techies.',
    chips: ['LLMs', 'RAG', 'YOLOv8', 'HuggingFace'],
  },
  {
    period: '2026', tag: 'EPOCH 03', title: 'Industry & ambitious builds',
    role: 'Inphora Pvt. Limited',
    text: 'Working in industry while shipping larger systems: an autonomous surveillance drone, a multi-agent mesh and an AI trading screener.',
    chips: ['LangGraph', 'PX4', 'FastAPI', 'Docker'],
  },
  {
    period: '2027 →', tag: 'NEXT', title: 'Graduating & open to work',
    role: 'Seeking a 6-month AI/ML internship',
    text: 'Looking for a team where I can ship production GenAI features and keep learning fast.',
    chips: ['GenAI', 'Agents', 'RAG'],
  },
];