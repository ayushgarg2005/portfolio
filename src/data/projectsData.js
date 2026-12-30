export const PROJECTS_DATA = [
  {
    id: "real-time-chat",
    title: "Real-Time Chat Application",
    tagline: "Distributed Social Networking Platform",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
    status: "Production",
    description: "A distributed social platform supporting real-time messaging and presence tracking via WebSockets (ws), achieving sub-100ms message delivery times. Features asynchronous Kafka pipelines, Redis Pub/Sub horizontal scaling, and AI chatbot integration via LangChain.",
    techStack: ["Node.js", "React", "Redis", "Kafka", "PostgreSQL", "Docker"],
    github: "https://github.com/ayushgarg2005/Chat-Application",
    liveDemo: "https://github.com/ayushgarg2005/Chat-Application",
    features: [
      "Built a distributed social platform supporting real-time messaging and presence tracking via WebSockets (ws), achieving sub-100ms message delivery times.",
      "Designed an asynchronous message pipeline using Kafka to decouple data ingestion from PostgreSQL, preventing message loss during backend latency spikes.",
      "Implemented cross-server WebSocket routing and horizontal scaling via Redis Pub/Sub, alongside sliding-window rate limiting to protect API endpoints.",
      "Optimized database performance by caching frequently accessed data in Redis, eliminating N+1 query bottlenecks and heavily reducing PostgreSQL load.",
      "Integrated a Gemini 2.0 Flash AI chatbot via LangChain, utilizing Redis-backed memory for persistent conversation history across service restarts."
    ]
  },
  {
    id: "vingo-food-delivery",
    title: "Vingo Food Delivery Platform",
    tagline: "Multi-Tenant E-Commerce Ecosystem",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop",
    status: "Production",
    description: "A multi-tenant marketplace supporting custom dashboards and distinct business workflows for customers, restaurant owners, and delivery personnel. Features interactive maps, real-time order tracking, and automated media pipelines.",
    techStack: ["React", "Node.js", "MongoDB", "Redux Toolkit", "Firebase", "Socket.io", "Leaflet.js", "Cloudinary", "Multer"],
    github: "https://github.com/ayushgarg2005/Vingo-Food-Delivery",
    liveDemo: "https://vingo-food-delivery-nu.vercel.app/",
    features: [
      "Developed a multi-tenant marketplace supporting custom dashboards and distinct business workflows for customers, restaurant owners, and delivery personnel.",
      "Integrated Leaflet.js for interactive mapping, enabling location-based restaurant filtering and accurate delivery tracking interfaces.",
      "Streamlined secure multi-role user onboarding by combining Firebase OAuth with custom JWT-based authorization strategies.",
      "Managed complex frontend application state, including asynchronous cart modifications and global checkouts, utilizing Redux Toolkit.",
      "Configured an automated media upload pipeline utilizing Multer and Cloudinary for optimized storage and delivery of restaurant banners and menu assets.",
      "Integrated Socket.io to enable live order tracking, pushing real-time status updates (e.g., preparing, shipped, delivered) directly to the customer dashboard."
    ]
  },
  {
    id: "course-selling-platform",
    title: "Course-Selling Platform",
    tagline: "Full-Stack E-Commerce Application",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop",
    status: "Production",
    description: "A video course hosting platform allowing instructors to upload content and manage pricing, while providing students with a dedicated storefront for browsing and purchasing. Secured with JWT, RBAC, Zod validation, and rate limiting.",
    techStack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    github: "https://github.com/ayushgarg2005/course-web-development",
    liveDemo: "https://course-web-development.vercel.app/",
    features: [
      "Built a video course hosting platform allowing instructors to upload content and manage pricing, while providing students with a dedicated storefront for browsing and purchasing.",
      "Secured the backend architecture using JWT authentication and custom middleware to enforce strict Role-Based Access Control (RBAC) across protected API routes.",
      "Strengthened backend security by validating API requests with Zod and enforcing rate limiting on authentication routes to reduce brute-force attack risks."
    ]
  },
  {
    id: "evidentia",
    title: "Evidentia",
    tagline: "Vision-Grounded PDF Question Answering",
    image: "https://images.unsplash.com/photo-1456324504439-367cee3b3c32?q=80&w=800&auto=format&fit=crop",
    status: "Production",
    description: "A vision-grounded RAG system for asking cited questions about PDFs, including scanned pages, charts, diagrams, and figures. Built with hybrid retrieval, page-level vision, reranking, and persistent Qdrant storage.",
    techStack: ["Python", "Streamlit", "LangChain", "Qdrant", "Groq", "Docling", "PyTorch"],
    github: "https://github.com/ayushgarg2005/PDF-Chatbot",
    liveDemo: "https://github.com/ayushgarg2005/PDF-Chatbot",
    features: [
      "Built a Streamlit PDF assistant that delivers cited answers across text, tables, scanned pages, charts, diagrams, and embedded figures.",
      "Combined BGE-M3 dense vectors, BM25 sparse retrieval, RRF fusion, and cross-encoder reranking for hybrid document search.",
      "Added page-image retrieval with SigLIP and vision verification so the system only displays figures that match the user's question.",
      "Used Docling and pypdfium2 to detect text regions and vector drawings, preserving page-level evidence and exact source locations.",
      "Persisted documents, page images, chat memory, and vector collections in Qdrant, with token-budget enforcement for Groq model usage."
    ]
  },
  {
    id: "ai-video-assistant",
    title: "AI Video Assistant",
    tagline: "Video Intelligence and Q&A Platform",
    image: "https://images.unsplash.com/photo-1536240478700-b869070f9279?q=80&w=800&auto=format&fit=crop",
    status: "Production",
    description: "A Streamlit application that transcribes videos and audio, generates summaries and titles, extracts decisions and action items, and enables retrieval-augmented questions across meeting content.",
    techStack: ["Python", "Streamlit", "Whisper", "LangChain", "Groq", "FAISS"],
    github: "https://github.com/ayushgarg2005/AI-Video-Assistant",
    liveDemo: "https://github.com/ayushgarg2005/AI-Video-Assistant",
    features: [
      "Processes video and audio uploads into transcripts for meeting and lecture analysis.",
      "Generates structured summaries, titles, action items, key decisions, and follow-up questions.",
      "Provides conversational retrieval-augmented Q&A over the full extracted transcript.",
      "Builds a focused Streamlit interface for upload, progress, analysis, and chat workflows."
    ]
  },
  {
    id: "image-captioning",
    title: "Image Captioning with Attention",
    tagline: "Vision-to-Language Deep Learning Model",
    image: "https://images.unsplash.com/photo-1535378917042-10a22c95931a?q=80&w=800&auto=format&fit=crop",
    status: "Production",
    description: "An attention-based PyTorch image captioning model that combines pretrained ResNet-18 spatial features with Bahdanau attention and an LSTM decoder to generate and visualize Flickr8k captions.",
    techStack: ["Python", "PyTorch", "ResNet-18", "LSTM", "Bahdanau Attention", "Jupyter"],
    github: "https://github.com/ayushgarg2005/Image-Captioning-Model",
    liveDemo: "https://github.com/ayushgarg2005/Image-Captioning-Model",
    features: [
      "Uses pretrained ResNet-18 to retain a 49-region spatial feature grid for attention over image regions.",
      "Combines spatial features with an LSTM decoder through Bahdanau attention to generate natural-language captions.",
      "Trains on the Flickr8k dataset with teacher forcing, padding, unknown-word handling, and cross-entropy loss.",
      "Visualizes generated attention weights as 7 x 7 heatmaps for each decoded word.",
      "Provides a Colab-ready notebook that supports CUDA acceleration and automatic CPU fallback."
    ]
  }
];
