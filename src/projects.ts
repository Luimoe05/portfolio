export interface Project {
  slug: string;
  name: string;
  category: string;
  summary: string;
  image: string;
  imageType: 'screenshot' | 'artwork';
  alt: string;
  source: string;
  live: string | null;
  role: string;
  context: string;
  stack: string[];
  problem: string;
  decisions: [title: string, body: string][];
  outcome: string;
  flow: string[];
  imageCaption: string;
}

export const projects: Project[] = [
  {
    slug: 'repo-ai', name: 'RepoAI', category: 'AI developer tool',
    summary: 'I built RepoAI to answer questions about unfamiliar GitHub repositories using the source code.',
    image: '/assets/repo-ai.jpg', imageType: 'screenshot',
    alt: 'RepoAI homepage with a GitHub repository input and the prompt: Ask it questions instead.',
    source: 'https://github.com/Luimoe05/repo-ai', live: 'https://repo-ai-six.vercel.app/',
    role: 'Full-stack development', context: 'Independent project',
    stack: ['React', 'TypeScript', 'FastAPI', 'OpenAI', 'Pinecone', 'Tree-sitter'],
    problem: 'Finding where a feature lives can mean searching an unfamiliar repository file by file.',
    decisions: [
      ['Parse code as code.', 'Tree-sitter breaks repositories into language-aware chunks, giving retrieval more structure than arbitrary blocks of text.'],
      ['Find the relevant context.', 'OpenAI embeddings and Pinecone vector storage connect a natural-language question to semantically related source code.'],
      ['Connect the whole workflow.', 'FastAPI exposes ingestion and query endpoints to the React and TypeScript frontend. I deployed the frontend on Vercel and the API on Render, with SlowAPI rate limiting and Pydantic-based environment configuration.']
    ],
    outcome: 'I shipped a tool that takes a GitHub URL and answers questions using relevant passages from the code.',
    flow: ['GitHub repository', 'Tree-sitter parsing', 'Pinecone retrieval', 'Grounded answer'],
    imageCaption: 'The live RepoAI homepage, captured October 2026.'
  },
  {
    slug: 'codifica', name: 'Codifica', category: 'Browser-based learning',
    summary: 'I built a multilingual coding tutor and cut its response time by 35%.',
    image: '/assets/codifica.webp', imageType: 'artwork',
    alt: 'Codifica’s original iridescent purple C project artwork.',
    source: 'https://github.com/FTLSunstack/FTLCapstone', live: null,
    role: 'Software engineering intern', context: 'Salesforce FTL · 2025',
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'CodeMirror', 'Judge0', 'Gemini'],
    problem: 'For Spanish-speaking learners, setting up a local editor and finding help in their language can both get in the way of writing a first program.',
    decisions: [
      ['Run code without local setup.', 'A CodeMirror editor connects to Judge0 for sandboxed execution, supporting at least three programming languages directly in the browser.'],
      ['Make help multilingual.', 'A Gemini-powered tutor provides code explanations and learning support in the user’s language.'],
      ['Iterate with real feedback.', 'Feedback from 30+ users informed the experience. I refined API call patterns and prompt structure to improve the AI assistant’s response time.']
    ],
    outcome: 'Working with Heiryn Hernandez Rojas and Joanna Echeverri Porras, I helped ship a browser-based coding environment in ten weeks. I built its multilingual tutor and cut its response time by 35%.',
    flow: ['Write in the browser', 'Run with Judge0', 'Ask the AI tutor', 'Learn in your language'],
    imageCaption: 'Original Codifica project artwork from the team repository. The former deployment is no longer available.'
  },
  {
    slug: 'creators-fiu', name: 'CreatorsFIU', category: 'Student marketplace',
    summary: 'I built the homepage, sign-in, and cross-device sync for FIU’s student marketplace.',
    image: '/assets/creators-fiu.jpg', imageType: 'screenshot',
    alt: 'CreatorsFIU homepage featuring its blue and gold wordmark, marketplace search, and palm tree artwork.',
    source: 'https://github.com/CreatorsFIU-initBuild/demoDAY', live: null,
    role: 'Frontend & authentication', context: 'INIT Build · FIU',
    stack: ['React', 'Tailwind CSS', 'Firebase', 'MongoDB', 'Node.js', 'Express'],
    problem: 'FIU students needed a place to discover and exchange what their classmates make.',
    decisions: [
      ['Start with a clear entry point.', 'The React and Tailwind CSS homepage introduces the marketplace and gives students a direct path to search and explore.'],
      ['Keep identity consistent.', 'Firebase-backed authentication and cross-device synchronization support a continuous experience across devices.'],
      ['Give the team a shared scope.', '20+ user stories translated the marketplace idea into concrete development work and helped guide the team’s sprints.']
    ],
    outcome: 'Our seven-person team launched the marketplace at INIT Demo Day. I built the responsive homepage, sign-in, and cross-device sync.',
    flow: ['Discover the marketplace', 'Sign in with Firebase', 'Sync across devices', 'Connect with students'],
    imageCaption: 'The CreatorsFIU homepage image published in the project repository.'
  }
];
