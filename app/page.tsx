'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FormEvent, useEffect, useState } from 'react';
import CodeEditor from './components/CodeEditor';

type LeaderboardEntry = {
  name: string;
  xp: number;
  streak: number;
  badge: string;
};

const missions = [
  {
    title: 'AI Bootcamp',
    category: 'AI',
    difficulty: 'Beginner',
    xp: 120,
    description: 'Train your agent instincts and reason through real AI challenges.',
  },
  {
    title: 'FAANG Interview Lab',
    category: 'Interview Prep',
    difficulty: 'Advanced',
    xp: 600,
    description: 'Practice realistic FAANG-style questions across product, systems, and leadership conversations.',
  },
  {
    title: 'ML Lab',
    category: 'Machine Learning',
    difficulty: 'Intermediate',
    xp: 240,
    description: 'Explore supervised learning, evaluation, and the model patterns behind prediction.',
  },
  {
    title: 'Data Mine',
    category: 'Data Mining',
    difficulty: 'Advanced',
    xp: 500,
    description: 'Uncover hidden relationships and patterns in large, noisy datasets.',
  },
  {
    title: 'Structure Station',
    category: 'Data Structures',
    difficulty: 'Intermediate',
    xp: 360,
    description: 'Choose the right structure under pressure: queues, trees, graphs, and the costs behind each choice.',
  },
  {
    title: 'DBMS Dossier',
    category: 'DBMS',
    difficulty: 'Beginner',
    xp: 150,
    description: 'Manage schemas, relationships, and efficient storage with database fundamentals.',
  },
  {
    title: 'SQL Query Lab',
    category: 'SQL',
    difficulty: 'Intermediate',
    xp: 320,
    description: 'Practice joins, aggregates, window functions, and query performance.',
  },
  {
    title: 'Kernel Quest',
    category: 'Operating Systems',
    difficulty: 'Intermediate',
    xp: 300,
    description: 'Understand scheduling, memory, and process control inside the operating system.',
  },
  {
    title: 'Mobile Launchpad',
    category: 'Mobile Development',
    difficulty: 'Intermediate',
    xp: 340,
    description: 'Build reliable native apps with Kotlin, coroutines, Swift, and SwiftUI.',
  },
  {
    title: 'Frontend Flow',
    category: 'Frontend Development',
    difficulty: 'Beginner',
    xp: 180,
    description: 'Craft accessible interfaces, responsive layouts, and reliable user interactions.',
  },
  {
    title: 'TypeScript Type Lab',
    category: 'TypeScript',
    difficulty: 'Intermediate',
    xp: 300,
    description: 'Master inference, unions, generics, and exhaustive type-safe application patterns.',
  },
  {
    title: 'System Forge',
    category: 'System Design',
    difficulty: 'Advanced',
    xp: 520,
    description: 'Design scalable, resilient systems that handle growth and real-world traffic.',
  },
  {
    title: 'Cipher Vault',
    category: 'Cryptography',
    difficulty: 'Advanced',
    xp: 540,
    description: 'Explore hashes, encryption, and the secrets behind secure communication.',
  },
  {
    title: 'Cloud Command',
    category: 'Cloud Computing',
    difficulty: 'Intermediate',
    xp: 360,
    description: 'Use autoscaling, aware infrastructure, and cloud-native thinking to handle demand spikes.',
  },
  {
    title: 'DevOps Drift',
    category: 'DevOps',
    difficulty: 'Intermediate',
    xp: 330,
    description: 'Tighten feedback loops with observability, deployment safety, and service health checks.',
  },
  {
    title: 'Platform Pulse',
    category: 'Platform Engineering',
    difficulty: 'Advanced',
    xp: 540,
    description: 'Build internal platforms that remove toil and standardize production-grade developer workflows.',
  },
  {
    title: 'Product Launch Lab',
    category: 'Product Strategy',
    difficulty: 'Beginner',
    xp: 210,
    description: 'Prioritize real user value, measurable outcomes, and roadmap decisions with confidence.',
  },
  {
    title: 'Signal Shield',
    category: 'Security Operations',
    difficulty: 'Advanced',
    xp: 550,
    description: 'Triage risk, tune detections, and keep alert quality high when the environment is fast-moving.',
  },
  {
    title: 'Architecture Analyzers',
    category: 'Computer Architecture',
    difficulty: 'Advanced',
    xp: 560,
    description: 'Discover how a computer is organized and designed.',
  },
  {
    title: 'Cyber Evangelists',
    category: 'Cybersecurity',
    difficulty: 'Advanced',
    xp: 580,
    description: 'Find out how to protect your computers from attacks.',
  },
  {
    title: 'Tech Devs',
    category: 'Software Engineering',
    difficulty: 'Advanced',
    xp: 580,
    description: 'Design and write programs for computers and other devices.',
  },
  {
    title: 'Redistributed',
    category: 'Distributed Systems',
    difficulty: 'Advanced',
    xp: 580,
    description: 'Collection of independent computers and devices that work together over a network.',
  },
  {
    title: 'Networking Nerds',
    category: 'Computer Networking',
    difficulty: 'Advanced',
    xp: 580,
    description: 'System of interconnected computing devices that communicate and share resources with one another.',
  },
  {
    title: 'Object-Oriented',
    category: 'OOP',
    difficulty: 'Advanced',
    xp: 580,
    description: 'Organizing complex programs by breaking them into objects.',
  },
];

const careerPaths = [
  {
    title: 'Frontend Engineer',
    description: 'Build user-facing products with strong interaction design and product intuition.',
    focus: 'UI systems',
    category: 'Frontend Development',
    skills: ['HTML, CSS, and JavaScript fundamentals', 'React component architecture', 'Accessibility and responsive layouts', 'Performance and UI test strategy'],
  },
  {
    title: 'Backend Engineer',
    description: 'Design APIs, secure data flows, and reliable services that power production apps.',
    focus: 'Core services',
    category: 'Software Engineering',
    skills: ['API design and REST patterns', 'Database modeling and SQL', 'Authentication and authorization', 'Observability and service reliability'],
  },
  {
    title: 'Full-Stack Engineer',
    description: 'Connect interfaces and infrastructure so products ship end to end with solid tradeoffs.',
    focus: 'Product delivery',
    category: 'System Design',
    skills: ['Frontend and backend integration', 'Deployment and environment management', 'Caching and persistence choices', 'Feature ownership across the stack'],
  },
  {
    title: 'Data & AI Engineer',
    description: 'Turn data into models, pipelines, and trustworthy product experiences.',
    focus: 'Data + models',
    category: 'AI',
    skills: ['Python and data analysis workflows', 'Machine learning foundations', 'Feature pipelines and evaluation', 'Responsible AI and deployment patterns'],
  },
  {
    title: 'IT Support Specialist',
    description: 'Keep people and systems productive through reliable support and sound IT operations.',
    focus: 'IT operations',
    category: 'Computer Networking',
    skills: ['Troubleshoot operating systems and hardware', 'Configure networks and resolve connectivity issues', 'Manage user accounts and permissions', 'Automate routine tasks with scripting'],
  },
  {
    title: 'Cybersecurity Analyst',
    description: 'Protect systems and data by identifying risks and strengthening security practices.',
    focus: 'Security',
    category: 'Cybersecurity',
    skills: ['Recognize common threats and vulnerabilities', 'Apply identity and access controls', 'Monitor logs and investigate security alerts', 'Support incident response and recovery'],
  },
  {
    title: 'Web Developer',
    description: 'Build accessible, responsive websites and interactive experiences for real users.',
    focus: 'Web development',
    category: 'Frontend Development',
    skills: ['Write semantic HTML and modern CSS', 'Build interactive features with JavaScript', 'Create responsive and accessible interfaces', 'Connect user interfaces to APIs and test behavior'],
  },
];

const learningPaths = [
  {
    title: 'Software Engineering Foundations',
    description: 'Build core coding habits, then move into structures and engineering practice.',
    level: 'Beginner to advanced',
    modules: [
      { title: 'Think in objects', category: 'OOP', skill: 'Model code with reusable components' },
      { title: 'Choose the right structure', category: 'Data Structures', skill: 'Compare common structures and tradeoffs' },
      { title: 'Ship maintainable software', category: 'Software Engineering', skill: 'Apply engineering practices to real systems' },
    ],
  },
  {
    title: 'AI & Data',
    description: 'Progress from AI concepts through learning methods and data discovery.',
    level: 'Beginner to advanced',
    modules: [
      { title: 'Explore artificial intelligence', category: 'AI', skill: 'Understand agents and AI fundamentals' },
      { title: 'Learn from data', category: 'Machine Learning', skill: 'Reason about models and evaluation' },
      { title: 'Find useful patterns', category: 'Data Mining', skill: 'Discover structure in complex datasets' },
    ],
  },
  {
    title: 'Production Systems',
    description: 'Learn how connected services work before designing for scale.',
    level: 'Progressive track',
    modules: [
      { title: 'Connect the network', category: 'Computer Networking', skill: 'Understand protocols and communication' },
      { title: 'Coordinate distributed services', category: 'Distributed Systems', skill: 'Reason about coordination and reliability' },
      { title: 'Design for scale', category: 'System Design', skill: 'Plan resilient, scalable architectures' },
    ],
  },
];

const industryTrends = [
  {
    title: 'AI agents move from demos to workflows',
    category: 'AI',
    tag: 'AI engineering',
    detail: 'Tool use, evaluation, and guardrails are becoming essential skills for building dependable agent systems.',
  },
  {
    title: 'Retrieval keeps AI connected to trusted knowledge',
    category: 'Machine Learning',
    tag: 'Applied AI',
    detail: 'Retrieval-augmented generation makes data preparation, search quality, and evaluation practical areas to learn.',
  },
  {
    title: 'Platform engineering puts developer experience first',
    category: 'Software Engineering',
    tag: 'Cloud & platform',
    detail: 'Teams are investing in reliable internal platforms that make delivery safer and easier to repeat.',
  },
];

type InterviewQuestion = {
  id: string;
  mission: string;
  question: string;
  idealAnswer: string;
  checklist: string[];
  keywords: string[];
  language?: CodingLanguage;
  difficulty?: 'Easy' | 'Medium' | 'Hard';
  acceptance?: string;
  complexity?: {
    time: string;
    space: string;
    notes: string;
  };
  tags?: string[];
  hint?: string;
  starterCode?: string;
  examples?: { input: string; output: string }[];
};

const codingLanguages = ['HTML', 'CSS', 'PHP', 'Python', 'JavaScript', 'Java', 'C++', 'C#', 'Kotlin', 'R', 'SQL'] as const;
type CodingLanguage = (typeof codingLanguages)[number];
type CodingStarterVariants = Partial<Record<CodingLanguage, string>>;

type InterviewResult = {
  score: number;
  label: string;
  feedback: string;
  answer: string;
};

type SubmissionHistoryItem = {
  id: string;
  submittedAt: string;
  elapsedSeconds: number;
  score: number;
  code: string;
};

type ExecutionResult = {
  status: string;
  stdout: string;
  stderr: string;
  compileOutput: string;
  time: string | null;
  memory: number | null;
};

type FocusTask = {
  id: string;
  text: string;
  done: boolean;
};

type JournalEntry = {
  id: string;
  title: string;
  body: string;
  createdAt: string;
};

type StudySession = {
  id: string;
  focus: string;
  durationMinutes: number;
  completedAt: string;
};

const studyFlashcards = [
  {
    prompt: 'What is the best first move when a system is slowing down under load?',
    answer: 'Measure the bottleneck first, then optimize the hottest path with fewer high-cost calls and tighter data boundaries.',
    hint: 'Start with evidence, not guesses.',
  },
  {
    prompt: 'How do you keep a learning routine sustainable over months?',
    answer: 'Use a small daily plan, review weak concepts consistently, and track streaks without turning study into a penalty loop.',
    hint: 'Consistency beats intensity.',
  },
  {
    prompt: 'Why do strong interview answers talk about tradeoffs?',
    answer: 'Tradeoffs show judgment: you can explain constraints, assumptions, and the reason a design choice is good enough for the scenario.',
    hint: 'Good answers are reasoned, not absolute.',
  },
];

const interviewQuestions: InterviewQuestion[] = [
  {
    id: 'ai-agent-safety',
    mission: 'AI',
    question: 'How would you make an AI agent safe when it can call tools?',
    idealAnswer: 'I would limit each tool to the minimum permissions it needs, validate all inputs and outputs, log actions with IDs, add timeouts and rate limits, and require human approval for destructive or irreversible operations. I would also sandbox execution and treat tool use as an auditable workflow rather than a free-form command loop.',
    checklist: ['least privilege', 'input validation', 'human approval', 'audit trail', 'sandboxing'],
    keywords: ['permission', 'validate', 'human approval', 'audit', 'sandbox', 'rate limit', 'tool'],
  },
  {
    id: 'ml-production-drift',
    mission: 'Machine Learning',
    question: 'How do you diagnose a model that performs well in training but poorly in production?',
    idealAnswer: 'I would check for overfitting and data drift by comparing training and production distributions, label quality, and feature pipelines. Then I would validate the model against real world traffic, inspect metrics by segment, and decide whether the fix is retraining, regularization, feature engineering, or a pipeline correction.',
    checklist: ['overfitting', 'data drift', 'distribution', 'label quality', 'retraining'],
    keywords: ['overfitting', 'data drift', 'production', 'distribution', 'label', 'retrain', 'validation'],
  },
  {
    id: 'fullstack-nextjs-security',
    mission: 'Full Stack',
    question: 'How would you secure a Next.js app against XSS, CSRF, and SSRF?',
    idealAnswer: 'I would use framework protections like escaping server-rendered content, avoiding dangerouslySetInnerHTML, enforcing strict CSP, and validating cookies with secure and HttpOnly flags. For forms, I would validate CSRF tokens and use same-site cookies. For server-side fetches, I would block untrusted URLs, allow-list destinations, validate redirect targets, and never trust user-supplied URLs in outbound requests.',
    checklist: ['XSS', 'CSRF', 'SSRF', 'CSP', 'HttpOnly', 'allowlist'],
    keywords: ['xss', 'csrf', 'ssrf', 'csp', 'httponly', 'allowlist', 'redirect'],
  },
  {
    id: 'react-performance',
    mission: 'Frontend',
    question: 'How would you improve the performance of a slow React dashboard?',
    idealAnswer: 'I would start by measuring with the React profiler and browser devtools to identify the actual bottleneck. Then I would memoize heavy computations, render fewer items with virtualization, defer non-critical work, split code by route, and only fetch the data needed for the current view. I would also avoid unnecessary state updates and keep the render path lean.',
    checklist: ['profiling', 'memoization', 'virtualization', 'code splitting', 'data fetching'],
    keywords: ['react profiler', 'memo', 'virtualize', 'code splitting', 'fetch', 'render', 'bottleneck'],
  },
  {
    id: 'faang-notification-system',
    mission: 'Interview Prep',
    question: 'Design a notification system for a mobile app that sends real-time alerts to millions of users without overwhelming the backend.',
    idealAnswer: 'I would separate ingestion, fan-out, and delivery. The system would accept events through a queue, deduplicate by user and notification type, fan out to delivery workers, and use per-user streaming or polling strategies depending on device capabilities. I would also back pressure the queue, track retry budgets, and add rate limiting so a noisy user or campaign does not degrade the rest of the platform.',
    checklist: ['ingestion', 'fan-out', 'queue', 'dedupe', 'back-pressure', 'retry budget'],
    keywords: ['notifications', 'fan-out', 'queue', 'dedupe', 'rate limit', 'real-time', 'delivery'],
  },
  {
    id: 'faang-rate-limiter',
    mission: 'Interview Prep',
    question: 'Design a rate limiter that protects a public API while keeping legitimate traffic fast and fair.',
    idealAnswer: 'I would use a token-bucket or sliding-window strategy keyed by user or API key, enforced at the edge and in the application layer for defense in depth. I would allow bursts up to a configured threshold, apply per-tier quotas, and use shared storage such as Redis with time-bucketed counters. Success depends on measuring hit-rate, latency, and abuse patterns so we can adjust thresholds without introducing user-visible failures.',
    checklist: ['token bucket', 'sliding window', 'per-user quota', 'redis', 'latency', 'abuse detection'],
    keywords: ['rate limit', 'token bucket', 'redis', 'quota', 'latency', 'fairness'],
  },
  {
    id: 'faang-autocomplete',
    mission: 'Interview Prep',
    question: 'Build a debounced autocomplete that minimizes redundant API calls while retaining responsiveness as a user types.',
    idealAnswer: 'I would debounce keystrokes, cancel stale requests when newer input arrives, and keep the query state in sync with the latest user intent. The UI should show a loading state, cache recent queries, and only request the minimum set of results needed for the current prefix. I would also ensure race conditions are handled gracefully so old responses never overwrite newer results.',
    checklist: ['debounce', 'abort stale requests', 'cache', 'loading state', 'race conditions'],
    keywords: ['debounce', 'autocomplete', 'cache', 'abort controller', 'loading', 'stale response'],
  },
  {
    id: 'faang-chat-scaling',
    mission: 'Interview Prep',
    question: 'How would you design a real-time chat system that scales to millions of users without a poor experience during outbreaks of traffic?',
    idealAnswer: 'I would separate persistent message storage from live delivery. Active sessions use WebSockets or long polling, while background workers deliver notifications and enforce retries. Messages would be sharded by user or room, presence updates would be stored in a lightweight service, and connection load balancers plus a backpressure-aware queue would keep latency stable under spikes. I would also measure reconnect rates, backlog depth, and p95 latency before deciding on horizontal scale-out.',
    checklist: ['websocket', 'message storage', 'presence', 'sharding', 'backpressure', 'p95 latency'],
    keywords: ['chat', 'websocket', 'presence', 'shard', 'latency', 'backlog'],
  },
  {
    id: 'faang-behavioral-decision',
    mission: 'Interview Prep',
    question: 'Tell me about a time you had to make a critical decision with incomplete information under a tight deadline. How did you frame the tradeoffs?',
    idealAnswer: 'I would explain the situation, the constraints, the assumptions I made, and the metrics I used to choose a direction. I would emphasize alignment with stakeholders, making the decision reversible when possible, and collecting fast feedback from production or customer signals. The strongest answer shows ownership, clarity of reasoning, and the ability to communicate risks and tradeoffs without pretending certainty.',
    checklist: ['constraints', 'assumptions', 'stakeholders', 'risk tradeoff', 'feedback'],
    keywords: ['decision-making', 'tradeoff', 'stakeholder', 'uncertainty', 'ownership'],
  },
  {
    id: 'rest-vs-graphql',
    mission: 'APIs',
    question: 'When would you choose REST over GraphQL or vice versa?',
    idealAnswer: 'I choose REST for straightforward resource-based APIs, caching, and mature ecosystem tooling. I choose GraphQL when clients need flexible queries, nested data relationships, or reduced over-fetching across multiple screens. The decision depends on client complexity, cache strategy, schema governance, and whether the team is comfortable operating a more complex query layer.',
    checklist: ['REST', 'GraphQL', 'caching', 'over-fetching', 'schema'],
    keywords: ['rest', 'graphql', 'cache', 'over-fetch', 'schema', 'client'],
  },
  {
    id: 'rate-limiter',
    mission: 'Distributed Systems',
    question: 'How would you design a distributed rate limiter for a public API?',
    idealAnswer: 'I would use a centralized counter or token bucket backed by Redis, with a per-identifier key and a fixed window or sliding window strategy depending on accuracy requirements. I would include fairness, burst handling, and per-plan quotas, and I would ensure the limiter is replicated, observable, and resistant to time skew by using a consistent clock source and testable quotas.',
    checklist: ['redis', 'token bucket', 'sliding window', 'quota', 'fairness'],
    keywords: ['redis', 'token bucket', 'window', 'quota', 'distributed', 'rate limit', 'burst'],
  },
  {
    id: 'chat-scaling',
    mission: 'System Design',
    question: 'How would you design a real-time chat system that scales to millions of users?',
    idealAnswer: 'I would separate concerns into user presence, message storage, delivery, and push notifications. I would use durable storage for messages, a fan-out or stream-based delivery pattern, WebSockets for active sessions, and background workers for asynchronous notification. I would shard by user or room, add connection load balancing, and measure latency, backlog, and reconnect behavior under peak traffic.',
    checklist: ['websocket', 'message storage', 'fan-out', 'sharding', 'presence'],
    keywords: ['websocket', 'shard', 'fan-out', 'latency', 'presence', 'message', 'backlog'],
  },
  {
    id: 'database-indexing',
    mission: 'DBMS',
    question: 'An endpoint gets slow after a table grows tenfold. What do you inspect first?',
    idealAnswer: 'I would inspect the query plan and the access pattern first, because a missing index, bad join order, or an unbounded scan often explains the slowdown. After confirming the true bottleneck, I would add the most selective index that matches the filters and sort order, and then test both latency and write amplification before making a wider schema change.',
    checklist: ['query plan', 'index', 'join', 'scan', 'latency'],
    keywords: ['query plan', 'index', 'join', 'scan', 'latency', 'cardinality'],
  },
  {
    id: 'microservice-boundaries',
    mission: 'Software Engineering',
    question: 'How do you decide where to split a monolith into microservices?',
    idealAnswer: 'I would split by business capability and data ownership, not by technical convenience. The team should isolate domains with independent scaling and deployment needs, clear API contracts, and simpler failure isolation. If data or transactions are tightly coupled, it is often better to keep the components together until the domain boundaries are stable and the operational benefits outweigh the complexity.',
    checklist: ['business capability', 'ownership', 'bounded context', 'failure isolation', 'deployment'],
    keywords: ['domain', 'bounded context', 'ownership', 'deploy', 'failure isolation', 'transaction'],
  },
  {
    id: 'security-prioritization',
    mission: 'Cybersecurity',
    question: 'How would you prioritize vulnerabilities in a backlog?',
    idealAnswer: 'I would prioritize by exploitability, impact, exposure, and the presence of compensating controls, then verify fixes with a repeatable test. A low severity issue on an internet-facing service that is trivial to exploit may deserve earlier action than a high severity issue in an isolated environment. Risk scoring should always include business context and evidence, not just a CVSS label.',
    checklist: ['exploitability', 'impact', 'exposure', 'mitigations', 'verification'],
    keywords: ['exploitability', 'impact', 'exposure', 'mitigation', 'risk', 'verify'],
  },
  {
    id: 'hashing-vs-encryption',
    mission: 'Cryptography',
    question: 'Why should passwords be hashed instead of encrypted?',
    idealAnswer: 'Passwords must be verified one-way, not recovered, so a salted password hashing function such as Argon2, bcrypt, or scrypt is appropriate. Encryption is reversible and designed for secrets that the system must read later. A password hash should be slow, salted, and tuned to make brute force and offline guessing expensive while preserving the ability to compare credentials safely.',
    checklist: ['one-way', 'salt', 'slow hash', 'argon2', 'verify'],
    keywords: ['hash', 'salt', 'argon2', 'bcrypt', 'one-way', 'verify'],
  },
  {
    id: 'cache-design',
    mission: 'System Design',
    question: 'How would you design a scalable caching strategy for a high-traffic API?',
    idealAnswer: 'I would start by identifying what is expensive to compute or read and where the cache is most valuable. I would use a layered approach: in-memory caches for hot reads, CDN caching for static or semi-static responses, and a stale-while-revalidate strategy to balance freshness with latency. I would also include invalidation rules, cache key design, and observability around hit rate and latency so the policy is driven by evidence rather than guesswork.',
    checklist: ['hot reads', 'cdn', 'stale while revalidate', 'invalidation', 'hit rate'],
    keywords: ['cache', 'cdn', 'stale', 'invalidation', 'hit rate', 'latency'],
  },
  {
    id: 'oop-composition',
    mission: 'OOP',
    question: 'When is composition better than inheritance?',
    idealAnswer: 'Composition is better when behavior changes independently or when inheritance would create a rigid hierarchy that does not model the real domain. Small collaborating objects with clear interfaces make the system more flexible, easier to test, and less likely to inherit accidental behavior. Inheritance is best reserved for true subtype relationships where the base contract is stable and meaningful.',
    checklist: ['independent behavior', 'interfaces', 'flexible', 'testability', 'subtype'],
    keywords: ['composition', 'inheritance', 'interface', 'flexible', 'behaviour', 'subtype'],
  },
  {
    id: 'distributed-locks',
    mission: 'Distributed Systems',
    question: 'How would you design a distributed lock to protect a shared action without causing race conditions?',
    idealAnswer: 'I would use a lease-based lock with a unique owner ID, a short TTL, and a fencing token or monotonic counter so stale holders cannot proceed after expiry. The lock should be acquired with retries, timeouts, and idempotency checks at the business layer to avoid double processing. I would also ensure the critical path is short and that lock acquisition is observable with metrics and alerts.',
    checklist: ['lease', 'TTL', 'fencing token', 'idempotency', 'timeouts'],
    keywords: ['lease', 'ttl', 'fencing token', 'idempotent', 'lock', 'race condition', 'timeout'],
  },
  {
    id: 'sql-vs-nosql',
    mission: 'Databases',
    question: 'How do you decide whether to use a relational database or a NoSQL database for a new product?',
    idealAnswer: 'I start by modeling the access patterns and consistency needs. Relational systems are a strong fit for structured data, transactional correctness, rich joins, and complex reporting. NoSQL is better when write throughput, horizontal scaling, flexible schemas, or high-variance access patterns matter more than strict relational guarantees. In practice, I look for the strongest fit with the product’s query shape, invariants, and operational constraints before choosing a database.',
    checklist: ['transactions', 'joins', 'schema', 'scalability', 'consistency'],
    keywords: ['relational', 'nosql', 'transaction', 'joins', 'schema', 'consistency', 'scale'],
  },
  {
    id: 'event-driven-architecture',
    mission: 'System Design',
    question: 'When would you choose an event-driven architecture, and what are the trade-offs?',
    idealAnswer: 'I would choose event-driven architecture when components need loose coupling, asynchronous processing, or independent scaling. It works well for integrations, audit trails, and workflows that can tolerate eventual consistency. The trade-offs are complexity in message delivery guarantees, replay behavior, ordering, and observability. I would also ensure idempotent consumers, dead-letter handling, and clear contract versioning so the system remains manageable as it grows.',
    checklist: ['loose coupling', 'asynchronous', 'eventual consistency', 'idempotency', 'dead letter'],
    keywords: ['event-driven', 'asynchronous', 'eventual consistency', 'idempotent', 'dead letter', 'ordering', 'contract'],
  },
  {
    id: 'database-deadlock',
    mission: 'DBMS',
    question: 'How would you debug a deadlock in a database-heavy application?',
    idealAnswer: 'I would inspect the database lock and transaction logs to see which statements are waiting on which resources and whether there is a circular dependency. Then I would reduce lock scope, reorder access to resources consistently, and avoid long transactions that hold locks while doing expensive work. I would also review isolation levels, index usage, and whether any query patterns amplify contention under concurrency.',
    checklist: ['lock graph', 'transaction logs', 'deadlock', 'isolation level', 'indexing'],
    keywords: ['deadlock', 'lock', 'transaction', 'isolation', 'index', 'concurrency', 'wait'],
  },
  {
    id: 'observability',
    mission: 'DevOps',
    question: 'How do you instrument a distributed system so engineers can debug incidents quickly?',
    idealAnswer: 'I would ensure every request carries a correlation ID and that logs, traces, and metrics all share the same identifier. The system should emit structured logs, span requests across services, track key latency and error metrics, and alert on user-facing SLOs rather than just infrastructure thresholds. I also value dashboards that make dependencies explicit and runbooks that map symptoms to likely root causes so the team can move from signal to diagnosis quickly.',
    checklist: ['correlation id', 'traces', 'metrics', 'SLO', 'runbooks'],
    keywords: ['trace', 'metric', 'correlation id', 'slo', 'logs', 'observability', 'dashboard'],
  },
  {
    id: 'deployment-safety',
    mission: 'DevOps',
    question: 'How would you design a safe deployment strategy for a production service with low error tolerance?',
    idealAnswer: 'I would use progressive delivery with canary releases, automated checks, and rollback automation. The service should have health checks, synthetic monitoring, and feature flags so risky changes can be partially exposed before full rollout. I would also measure error rate, latency, and business metrics during the rollout and stop quickly if the signal diverges from expectations. The deployment process should treat rollback as a first-class operational requirement, not an emergency fallback.',
    checklist: ['canary', 'feature flags', 'rollback', 'health checks', 'monitoring'],
    keywords: ['canary', 'feature flag', 'rollback', 'health check', 'monitor', 'deploy', 'blast radius'],
  },
  {
    id: 'payment-idempotency',
    mission: 'Backend Engineering',
    question: 'A client retries a payment request after a timeout, but the first request may already have succeeded. How would you prevent charging the customer twice?',
    idealAnswer: 'I would require a client-generated idempotency key and persist it with the payment operation under a unique constraint. The key and result should be committed atomically so concurrent retries return the original outcome rather than starting a second charge. I would define a retention window, reject reuse with a different request payload, and make downstream provider calls idempotent where possible.',
    checklist: ['idempotency key', 'unique constraint', 'atomic persistence', 'concurrent retries', 'request consistency'],
    keywords: ['idempotency key', 'unique', 'atomic', 'concurrent', 'retry', 'duplicate', 'request payload'],
  },
  {
    id: 'api-authorization',
    mission: 'Backend Engineering',
    question: 'An API checks that a user is logged in, but users can still access another customer’s records by changing an ID in the URL. What would you change?',
    idealAnswer: 'Authentication only establishes who the caller is; every request also needs authorization for the specific resource and action. I would scope the database lookup by the authenticated tenant or owner, enforce role and relationship checks on the server, and avoid trusting IDs or roles supplied by the client. I would add negative tests for cross-tenant access and audit sensitive operations.',
    checklist: ['authentication vs authorization', 'resource ownership', 'tenant scoping', 'server-side checks', 'negative tests'],
    keywords: ['authentication', 'authorization', 'owner', 'tenant', 'server', 'role', 'test'],
  },
  {
    id: 'webhook-delivery',
    mission: 'Backend Engineering',
    question: 'How would you build webhook delivery that remains reliable when a customer endpoint is slow or temporarily unavailable?',
    idealAnswer: 'I would persist each event in a durable queue or outbox before acknowledging the source transaction, then deliver asynchronously with bounded exponential backoff and jitter. Delivery would be at least once, so consumers need stable event IDs and idempotent handling. I would cap retries, expose delivery status and replay controls, sign payloads, and monitor queue age and failure rates.',
    checklist: ['durable queue or outbox', 'asynchronous delivery', 'exponential backoff', 'idempotency', 'delivery monitoring'],
    keywords: ['queue', 'outbox', 'durable', 'backoff', 'retry', 'idempotent', 'event id', 'monitor'],
  },
  {
    id: 'cursor-pagination',
    mission: 'APIs',
    question: 'A feed is growing quickly and clients see duplicate or missing items while paging through it. How would you improve the pagination design?',
    idealAnswer: 'I would use cursor-based pagination over a stable, indexed ordering such as a timestamp plus a unique ID, rather than offsets that shift as rows are inserted or deleted. The cursor should encode the last-seen ordering values, and the query should use a matching composite index and a bounded page size. I would document consistency expectations and test inserts between page requests.',
    checklist: ['cursor-based pagination', 'stable ordering', 'unique tie-breaker', 'composite index', 'bounded page size'],
    keywords: ['cursor', 'stable', 'timestamp', 'unique', 'index', 'page size', 'offset', 'insert'],
  },
  {
    id: 'database-migration',
    mission: 'Databases',
    question: 'How would you safely add a required column to a large production table without taking the application offline?',
    idealAnswer: 'I would use an expand-and-contract migration. First add the nullable column without a disruptive rewrite, deploy code that writes both old and new representations, and backfill existing rows in small resumable batches. After validating completeness and updating readers, I would add the constraint in a database-supported low-locking way, then remove the old field in a later deploy. I would monitor locks, replication lag, and error rates throughout.',
    checklist: ['expand and contract', 'nullable first', 'dual write', 'batched backfill', 'monitoring'],
    keywords: ['expand', 'contract', 'nullable', 'dual write', 'backfill', 'batch', 'constraint', 'lock'],
  },
  {
    id: 'ios-arc-retain-cycles',
    mission: 'iOS Development',
    question: 'How does Swift Automatic Reference Counting work, and how would you diagnose and fix a retain cycle?',
    idealAnswer: 'ARC tracks strong references to class instances and deallocates an instance when its strong reference count reaches zero. A retain cycle occurs when objects keep each other alive through strong references, commonly when a closure strongly captures self. I would inspect the ownership graph with Xcode’s memory tools, then break the cycle with an appropriate weak or unowned reference or a capture list, choosing based on whether the reference can be absent. I would verify deinitialization and test the affected lifecycle.',
    checklist: ['strong references', 'reference count', 'retain cycle', 'weak or unowned', 'closure capture'],
    keywords: ['strong reference', 'reference count', 'retain cycle', 'weak', 'unowned', 'capture list', 'deinit'],
  },
  {
    id: 'ios-swift-concurrency',
    mission: 'iOS Development',
    question: 'How would you load data asynchronously in an iOS app while keeping UI updates safe and responsive?',
    idealAnswer: 'I would use Swift concurrency with async/await and structured child tasks where possible, and make the UI-facing model or update method MainActor-isolated. I would handle errors explicitly, cancel work when the screen or request is no longer relevant, and avoid blocking the main thread with network or CPU-heavy work. I would also define how overlapping requests are ordered so stale results do not replace newer state.',
    checklist: ['async/await', 'structured concurrency', 'MainActor', 'cancellation', 'stale results'],
    keywords: ['async', 'await', 'structured concurrency', 'mainactor', 'cancel', 'main thread', 'stale'],
  },
  {
    id: 'ios-swiftui-state',
    mission: 'iOS Development',
    question: 'How do you decide where state should live in a SwiftUI view hierarchy?',
    idealAnswer: 'I keep view-specific, short-lived state close to the view that owns it, using State for that source of truth. When a child needs to edit its parent’s value, I pass a Binding rather than creating a duplicate. For shared or longer-lived state, I use an observable model with a clear owner and inject it into the views that need it. This keeps data flow explicit and avoids conflicting copies of state.',
    checklist: ['single source of truth', '@State', '@Binding', 'observable model', 'explicit ownership'],
    keywords: ['source of truth', 'state', 'binding', 'observable', 'ownership', 'duplicate'],
  },
  {
    id: 'ios-offline-sync',
    mission: 'iOS Development',
    question: 'How would you design an iOS feature that remains useful offline and synchronizes safely when connectivity returns?',
    idealAnswer: 'I would make a local persistent store the source for immediate reads and writes, then record pending changes in an outbox or sync queue. When connectivity returns, a background-capable sync process would send idempotent operations, handle retries, and reconcile server changes using a defined conflict policy such as version checks or field-level merging. The UI should communicate sync status, and the implementation should be tested for duplicate delivery, interrupted sync, and stale data.',
    checklist: ['local persistence', 'sync queue', 'idempotent retries', 'conflict resolution', 'sync status'],
    keywords: ['offline', 'local persistence', 'queue', 'idempotent', 'retry', 'conflict', 'sync status'],
  },
  {
    id: 'graph-bfs-vs-dfs',
    mission: 'Graph Theory',
    question: 'When would you use breadth-first search instead of depth-first search, and what are their time complexities?',
    idealAnswer: 'Both traversals run in O(V + E) time with an adjacency list when they visit each reachable vertex and edge. BFS uses a FIFO queue to explore by distance from the start, so it finds a shortest path in an unweighted graph. DFS follows a path before backtracking and is useful for tasks such as reachability, cycle detection, and exploring components, but it does not generally find a shortest path.',
    checklist: ['O(V + E)', 'FIFO queue', 'unweighted shortest path', 'depth-first exploration', 'DFS does not guarantee shortest path'],
    keywords: ['bfs', 'dfs', 'queue', 'O(V + E)', 'unweighted', 'shortest path', 'backtracking'],
  },
  {
    id: 'graph-shortest-path-algorithms',
    mission: 'Graph Theory',
    question: 'How do you choose between BFS, Dijkstra’s algorithm, and Bellman-Ford for a shortest-path problem?',
    idealAnswer: 'For an unweighted graph, BFS finds shortest paths by edge count in O(V + E). For non-negative weighted edges, Dijkstra’s algorithm is appropriate and is commonly implemented with a min-priority queue. If negative edge weights are allowed, Bellman-Ford can handle them and detect reachable negative cycles, at a higher O(VE) time cost. I would verify the weight assumptions before selecting the algorithm.',
    checklist: ['BFS for unweighted graphs', 'Dijkstra for non-negative weights', 'Bellman-Ford for negative weights', 'negative-cycle detection', 'O(VE)'],
    keywords: ['bfs', 'dijkstra', 'bellman-ford', 'unweighted', 'non-negative', 'negative weights', 'negative cycle'],
  },
  {
    id: 'graph-topological-order',
    mission: 'Graph Theory',
    question: 'How would you determine a valid order for tasks with prerequisites, and what does it mean if no such order exists?',
    idealAnswer: 'I would model each task as a vertex and each prerequisite as a directed edge, then topologically sort the directed graph using Kahn’s algorithm or DFS. Kahn’s algorithm repeatedly removes zero-indegree vertices; if it cannot process every vertex, the remaining vertices include a dependency cycle and no valid order exists. With adjacency lists, the traversal takes O(V + E) time.',
    checklist: ['directed graph', 'prerequisite edges', 'topological sort', 'cycle detection', 'O(V + E)'],
    keywords: ['directed graph', 'prerequisite', 'topological sort', 'indegree', 'cycle', 'O(V + E)'],
  },
  {
    id: 'html-page-sections',
    mission: 'HTML · Coding',
    language: 'HTML',
    difficulty: 'Easy',
    acceptance: '96.2%',
    tags: ['Semantic HTML', 'Accessibility'],
    hint: 'Use semantic elements for the page structure and give the main heading an appropriate level.',
    question: 'Build a small semantic HTML profile card with a heading, a short introduction, and a link to an email address. Use a main landmark and label the link accessibly.',
    idealAnswer: `<main>
  <article>
    <h1>Jordan Lee</h1>
    <p>Frontend developer who builds accessible, responsive experiences.</p>
    <a href="mailto:jordan@example.com" aria-label="Email Jordan Lee">Contact Jordan</a>
  </article>
</main>`,
    starterCode: `<main>
  <!-- Add a profile heading, introduction, and email link. -->
</main>`,
    examples: [
      { input: 'Content', output: 'A heading, introduction paragraph, and email link inside a main landmark.' },
      { input: 'Accessibility check', output: 'The page has semantic structure and an accessible email link.' },
    ],
    checklist: ['Use semantic page elements', 'Include one clear heading', 'Add introductory text', 'Make the email link usable'],
    keywords: ['main', 'article', 'h1', 'p', 'a', 'mailto', 'aria-label'],
    complexity: {
      time: 'O(1)',
      space: 'O(1)',
      notes: 'The output size is constant for this small static document.',
    },
  },
  {
    id: 'css-responsive-card',
    mission: 'CSS · Coding',
    language: 'CSS',
    difficulty: 'Medium',
    acceptance: '91.7%',
    tags: ['Flexbox', 'Responsive Design'],
    hint: 'Use a flexible gap and let the card width shrink naturally with a media query.',
    question: 'Style a .profile-card so it is centered, responsive, and visually separated from its sibling elements. The card should become full-width on screens under 600px.',
    idealAnswer: `.profile-card {
  width: min(400px, 100%);
  margin: 24px auto;
  padding: 24px;
  border: 1px solid #ddd;
  border-radius: 12px;
  box-sizing: border-box;
}

@media (max-width: 600px) {
  .profile-card {
    width: 100%;
    margin: 16px 0;
  }
}`,
    starterCode: `.profile-card {
  /* Add responsive sizing, spacing, and a card border. */
}`,
    examples: [
      { input: 'Desktop width', output: 'The card is centered and no wider than 400px.' },
      { input: 'Width below 600px', output: 'The card uses the full available width.' },
    ],
    checklist: ['Center the card', 'Use a responsive width', 'Add spacing and border styling', 'Include a media query'],
    keywords: ['width', 'margin', 'padding', 'border-radius', 'box-sizing', 'media'],
    complexity: {
      time: 'O(1)',
      space: 'O(1)',
      notes: 'CSS is declarative and applies rules based on the rendered layout.',
    },
  },
  {
    id: 'php-format-greeting',
    mission: 'PHP · Coding',
    language: 'PHP',
    difficulty: 'Easy',
    acceptance: '94.8%',
    tags: ['Strings', 'Functions'],
    hint: 'Trim surrounding whitespace, validate the input, and escape output when rendering it in HTML.',
    question: 'Write format_greeting($name) in PHP. It should return "Hello, Ada!" for " Ada ", and "Hello, Guest!" when the name is empty. Use htmlspecialchars for returned HTML-safe text.',
    idealAnswer: `function format_greeting(string $name): string {
    $cleanName = trim($name);
    if ($cleanName === '') {
        $cleanName = 'Guest';
    }
    return 'Hello, ' . htmlspecialchars($cleanName, ENT_QUOTES, 'UTF-8') . '!';
}`,
    starterCode: `<?php
function format_greeting(string $name): string {
    // Clean the name, choose Guest for empty input, and return a safe greeting.
}
`,
    examples: [
      { input: '" Ada "', output: 'Hello, Ada!' },
      { input: '"   "', output: 'Hello, Guest!' },
    ],
    checklist: ['Trim the input', 'Use Guest for empty input', 'Escape HTML characters', 'Return the formatted greeting'],
    keywords: ['trim', 'Guest', 'htmlspecialchars', 'ENT_QUOTES', 'UTF-8'],
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      notes: 'n is the length of the name, and htmlspecialchars creates a safely encoded string.',
    },
  },
  {
    id: 'python-first-unique',
    mission: 'Python · Coding',
    language: 'Python',
    difficulty: 'Easy',
    acceptance: '98.9%',
    tags: ['Hash Map', 'Strings'],
    hint: 'Build a frequency map first, then scan the original string for the first character whose count is 1.',
    question: 'Write first_unique_index(text), returning the index of the first character that appears once, or -1 if none exists. Keep the solution O(n).',
    idealAnswer: `def first_unique_index(text: str) -> int:
    counts = {}
    for char in text:
        counts[char] = counts.get(char, 0) + 1

    for index, char in enumerate(text):
        if counts[char] == 1:
            return index
    return -1`,
    starterCode: `def first_unique_index(text: str) -> int:
    # Return the first unique character's index, or -1.
    pass`,
    examples: [
      { input: '"swiss"', output: '1' },
      { input: '"aabb"', output: '-1' },
    ],
    checklist: ['Count characters in one pass', 'Scan in original order', 'Handle no unique character', 'O(n) time'],
    keywords: ['counts', 'get', 'enumerate', 'return -1', 'O(n)'],
    complexity: {
      time: 'O(n)',
      space: 'O(k)',
      notes: 'k is the number of distinct characters stored in the frequency map.',
    },
  },
  {
    id: 'javascript-debounce',
    mission: 'JavaScript · Coding',
    language: 'JavaScript',
    difficulty: 'Medium',
    acceptance: '93.4%',
    tags: ['Closure', 'Timing'],
    hint: 'Use a closure to keep the timeout between calls and clear it before scheduling the next invocation.',
    question: 'Implement debounce(callback, delayMs). Return a function that delays invocation until calls stop for delayMs, uses only the latest arguments, and preserves the caller context.',
    idealAnswer: `function debounce(callback, delayMs) {
  let timer;
  return function (...args) {
    const context = this;
    clearTimeout(timer);
    timer = setTimeout(() => callback.apply(context, args), delayMs);
  };
}`,
    starterCode: `function debounce(callback, delayMs) {
  // Return a function that invokes callback after calls pause.
}`,
    examples: [
      { input: 'Call with "a" at 0 ms and "b" at 50 ms; delay is 100 ms.', output: 'Callback runs once around 150 ms with "b".' },
      { input: 'Call once, then wait longer than delayMs.', output: 'Callback runs once with the original context and arguments.' },
    ],
    checklist: ['Keep the timer in a closure', 'Cancel the previous timer', 'Forward the latest arguments', 'Preserve this'],
    keywords: ['closure', 'clearTimeout', 'setTimeout', 'args', 'this'],
    complexity: {
      time: 'O(1) per call, excluding the callback',
      space: 'O(1)',
      notes: 'The closure retains one timer and the latest call arguments.',
    },
  },
  {
    id: 'java-merge-intervals',
    mission: 'Java · Coding',
    language: 'Java',
    difficulty: 'Medium',
    acceptance: '89.1%',
    tags: ['Sorting', 'Intervals'],
    hint: 'Sort by the start time first, then compare the current interval with the last merged one.',
    question: 'Implement mergeIntervals(int[][] intervals). Merge overlapping intervals, return them sorted by start, and handle an empty input. Target O(n log n) time.',
    idealAnswer: `static int[][] mergeIntervals(int[][] intervals) {
    if (intervals.length == 0) return new int[0][];
    Arrays.sort(intervals, Comparator.comparingInt(interval -> interval[0]));

    List<int[]> merged = new ArrayList<>();
    for (int[] interval : intervals) {
        if (merged.isEmpty() || merged.get(merged.size() - 1)[1] < interval[0]) {
            merged.add(interval.clone());
        } else {
            int[] last = merged.get(merged.size() - 1);
            last[1] = Math.max(last[1], interval[1]);
        }
    }
    return merged.toArray(new int[merged.size()][]);
}`,
    starterCode: `static int[][] mergeIntervals(int[][] intervals) {
    // Return sorted, merged intervals.
}`,
    examples: [
      { input: '[[1,3], [2,6], [8,10], [15,18]]', output: '[[1,6], [8,10], [15,18]]' },
      { input: '[]', output: '[]' },
    ],
    checklist: ['Sort by start', 'Merge when intervals overlap', 'Keep disjoint intervals', 'Handle empty input'],
    keywords: ['Arrays.sort', 'interval', 'Math.max', 'toArray', 'empty'],
    complexity: {
      time: 'O(n log n)',
      space: 'O(n)',
      notes: 'Sorting dominates runtime; the merged output can contain all n intervals.',
    },
  },
  {
    id: 'cpp-two-sum',
    mission: 'C++ · Coding',
    language: 'C++',
    difficulty: 'Easy',
    acceptance: '95.7%',
    tags: ['Hash Map', 'Arrays'],
    hint: 'Keep a map of seen values to indices and check whether the complement has already appeared.',
    question: 'Implement twoSum(nums, target), returning the two distinct indices whose values sum to target. Assume exactly one solution and target O(n) time. Use std::vector and std::unordered_map.',
    idealAnswer: `vector<int> twoSum(const vector<int>& nums, int target) {
    unordered_map<int, int> seen;
    for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
        int needed = target - nums[i];
        auto match = seen.find(needed);
        if (match != seen.end()) return {match->second, i};
        seen[nums[i]] = i;
    }
    return {};
}`,
    starterCode: `vector<int> twoSum(const vector<int>& nums, int target) {
    // Return the two matching indices.
}`,
    examples: [
      { input: 'nums = [2, 7, 11, 15], target = 9', output: '[0, 1]' },
      { input: 'nums = [3, 2, 4], target = 6', output: '[1, 2]' },
    ],
    checklist: ['Use a hash map for seen values', 'Look up target minus current value', 'Return distinct indices', 'O(n) time'],
    keywords: ['unordered_map', 'find', 'target', 'return', 'O(n)'],
    complexity: {
      time: 'O(n) expected',
      space: 'O(n)',
      notes: 'Hash-map lookups are expected O(1); worst-case behavior depends on collisions.',
    },
  },
  {
    id: 'csharp-valid-anagram',
    mission: 'C# · Coding',
    language: 'C#',
    difficulty: 'Easy',
    acceptance: '96.1%',
    tags: ['Hash Map', 'Strings'],
    hint: 'Count characters in each string, accounting for case and whitespace exactly as provided.',
    question: 'Implement IsAnagram(string left, string right) in C#. Return true when both strings contain exactly the same character counts, and false otherwise.',
    idealAnswer: `static bool IsAnagram(string left, string right) {
    if (left.Length != right.Length) return false;

    var counts = new Dictionary<char, int>();
    foreach (char character in left) {
        counts.TryGetValue(character, out int count);
        counts[character] = count + 1;
    }

    foreach (char character in right) {
        if (!counts.TryGetValue(character, out int count)) return false;
        if (count == 1) counts.Remove(character);
        else counts[character] = count - 1;
    }
    return counts.Count == 0;
}`,
    starterCode: `static bool IsAnagram(string left, string right) {
    // Return true only when the character counts match.
}`,
    examples: [
      { input: '"listen", "silent"', output: 'true' },
      { input: '"hello", "world"', output: 'false' },
    ],
    checklist: ['Compare input lengths', 'Count left characters', 'Consume right character counts', 'Handle unmatched characters'],
    keywords: ['Dictionary', 'TryGetValue', 'foreach', 'character', 'count'],
    complexity: {
      time: 'O(n)',
      space: 'O(k)',
      notes: 'n is the string length and k is the number of distinct characters stored.',
    },
  },
  {
    id: 'kotlin-safe-run-length',
    mission: 'Kotlin · Coding',
    language: 'Kotlin',
    difficulty: 'Medium',
    acceptance: '88.4%',
    tags: ['Strings', 'Loops'],
    hint: 'Use run-length encoding to group consecutive equal characters, while preserving the original order.',
    question: 'Implement runLengthEncode(text: String): String in Kotlin. Replace consecutive repeated characters with a character followed by its count; for example, "aaabbc" becomes "a3b2c1".',
    idealAnswer: `fun runLengthEncode(text: String): String {
    if (text.isEmpty()) return ""

    val encoded = StringBuilder()
    var index = 0
    while (index < text.length) {
        val character = text[index]
        var count = 1
        while (index + count < text.length && text[index + count] == character) {
            count++
        }
        encoded.append(character).append(count)
        index += count
    }
    return encoded.toString()
}`,
    starterCode: `fun runLengthEncode(text: String): String {
    // Group consecutive characters and append their counts.
}`,
    examples: [
      { input: '"aaabbc"', output: '"a3b2c1"' },
      { input: '"x"', output: '"x1"' },
    ],
    checklist: ['Handle an empty string', 'Count consecutive runs', 'Preserve character order', 'Append one character and count per run'],
    keywords: ['isEmpty', 'StringBuilder', 'while', 'count', 'append'],
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      notes: 'n is the input length and the result is at most proportional to n.',
    },
  },
  {
    id: 'r-missing-median',
    mission: 'R · Coding',
    language: 'R',
    difficulty: 'Easy',
    acceptance: '92.6%',
    tags: ['Vectors', 'Missing Values'],
    hint: 'Remove missing values with na.rm, then call median only on the remaining numeric values.',
    question: 'Implement safe_median(values) in R. Ignore NA values and return NA_real_ when no numeric observations remain.',
    idealAnswer: `safe_median <- function(values) {
  clean_values <- values[!is.na(values)]
  if (length(clean_values) == 0) {
    return(NA_real_)
  }
  median(clean_values)
}`,
    starterCode: `safe_median <- function(values) {
  # Remove missing values and calculate the median.
}`,
    examples: [
      { input: 'c(3, NA, 1, 2)', output: '2' },
      { input: 'c(NA, NA)', output: 'NA' },
    ],
    checklist: ['Remove NA values', 'Handle an all-missing vector', 'Return a numeric missing value', 'Calculate the median'],
    keywords: ['is.na', 'length', 'NA_real_', 'median', 'vector'],
    complexity: {
      time: 'O(n log n)',
      space: 'O(n)',
      notes: 'n is the number of observations; filtering is linear and median sorting may add O(n log n).',
    },
  },
  {
    id: 'sql-customer-spend',
    mission: 'SQL · Coding',
    language: 'SQL',
    difficulty: 'Medium',
    acceptance: '86.2%',
    tags: ['SQL', 'Aggregation', 'Sorting'],
    hint: 'Join each order to its customer, aggregate by customer, then order the aggregate and limit the result.',
    question: 'Given customers(id, name) and orders(id, customer_id, total), write a PostgreSQL query returning the three customers with the highest lifetime spend. Include customer id, name, and total spend; break ties by customer id ascending.',
    idealAnswer: `SELECT
  c.id,
  c.name,
  SUM(o.total) AS lifetime_spend
FROM customers AS c
JOIN orders AS o ON o.customer_id = c.id
GROUP BY c.id, c.name
ORDER BY lifetime_spend DESC, c.id ASC
LIMIT 3;`,
    starterCode: `-- Return the top three customers by lifetime spend.
SELECT
FROM customers AS c
JOIN orders AS o ON
GROUP BY
ORDER BY
LIMIT 3;`,
    examples: [
      { input: 'customers: (1, Ada), (2, Linus); orders: (1, 1, 20), (2, 1, 5), (3, 2, 18)', output: '1 | Ada | 25; 2 | Linus | 18' },
    ],
    checklist: ['Join customers to orders', 'SUM order totals', 'Group by customer id and name', 'Sort by spend descending with a stable tie-break', 'Limit to three rows'],
    keywords: ['join', 'sum', 'group by', 'order by', 'limit'],
    complexity: {
      time: 'O(m + n log n)',
      space: 'O(g)',
      notes: 'm orders and n grouped customers; a full scan and aggregate are followed by sorting groups. Actual plans and costs vary with indexes and the database engine.',
    },
  },
  {
    id: 'sql-above-department-average',
    mission: 'SQL · Coding',
    language: 'SQL',
    difficulty: 'Hard',
    acceptance: '72.8%',
    tags: ['SQL', 'Window Functions', 'CTEs'],
    hint: 'Compute the department average with a window function so each employee row remains available for comparison.',
    question: 'Given employees(id, name, department_id, salary), write a PostgreSQL query returning each employee whose salary is above their department average. Include id, name, department_id, and salary.',
    idealAnswer: `WITH employee_averages AS (
  SELECT
    id,
    name,
    department_id,
    salary,
    AVG(salary) OVER (PARTITION BY department_id) AS department_average
  FROM employees
)
SELECT id, name, department_id, salary
FROM employee_averages
WHERE salary > department_average
ORDER BY department_id, id;`,
    starterCode: `-- Return employees earning above their department average.
WITH employee_averages AS (
  SELECT
  FROM employees
)
SELECT
FROM employee_averages
WHERE
ORDER BY department_id, id;`,
    examples: [
      { input: 'employees: (1, Ada, 10, 120), (2, Grace, 10, 100), (3, Linus, 20, 90)', output: '1 | Ada | 10 | 120' },
    ],
    checklist: ['Use AVG as a window aggregate', 'Partition the average by department', 'Keep employee rows in the CTE', 'Filter salary above the computed average'],
    keywords: ['with', 'avg', 'over', 'partition by', 'where'],
    complexity: {
      time: 'O(n) expected; may be O(n log n) if rows must be sorted by department',
      space: 'O(n) worst case for window processing',
      notes: 'The query scans employees and the engine may sort or buffer partitions. Indexes and execution plans affect the actual cost.',
    },
  },
  {
    id: 'sql-unsold-products',
    mission: 'SQL · Coding',
    language: 'SQL',
    difficulty: 'Medium',
    acceptance: '81.5%',
    tags: ['SQL', 'Joins', 'NULL'],
    hint: 'Keep every product with a LEFT JOIN and filter to rows for which no order-item match exists.',
    question: 'Given products(id, name) and order_items(product_id, quantity), write a PostgreSQL query returning products that have never appeared in an order item. Return product id and name, ordered by id.',
    idealAnswer: `SELECT p.id, p.name
FROM products AS p
LEFT JOIN order_items AS oi ON oi.product_id = p.id
WHERE oi.product_id IS NULL
ORDER BY p.id;`,
    starterCode: `-- Return products that have never been ordered.
SELECT
FROM products AS p
LEFT JOIN order_items AS oi ON
WHERE
ORDER BY p.id;`,
    examples: [
      { input: 'products: (1, Keyboard), (2, Mouse); order_items: (1, 4)', output: '2 | Mouse' },
    ],
    checklist: ['Start from all products', 'LEFT JOIN order items by product id', 'Filter unmatched rows with IS NULL', 'Return product id and name'],
    keywords: ['left join', 'product_id', 'is null', 'select', 'order by'],
    complexity: {
      time: 'O(p + i) expected with a hash join; index-dependent otherwise',
      space: 'O(i) worst case for a hash join',
      notes: 'p is products and i is order_items. The planner may choose a different join strategy based on indexes and table statistics.',
    },
  },
  {
    id: 'javascript-breadth-first-search',
    mission: 'JavaScript · Coding',
    language: 'JavaScript',
    difficulty: 'Medium',
    acceptance: '84.6%',
    tags: ['Graphs', 'BFS', 'Queues'],
    hint: 'Mark a node visited when you enqueue it, not when you dequeue it, so each node enters the queue only once.',
    question: 'Implement breadthFirstSearch(graph, start) for an adjacency-list graph. Return nodes in BFS order, visiting each reachable node once and preserving each neighbor list’s order. Return an empty array if start is not in the graph.',
    idealAnswer: `function breadthFirstSearch(graph, start) {
  if (!Object.hasOwn(graph, start)) return [];

  const visited = new Set([start]);
  const queue = [start];
  const order = [];

  for (let head = 0; head < queue.length; head += 1) {
    const node = queue[head];
    order.push(node);

    for (const neighbor of graph[node] ?? []) {
      if (visited.has(neighbor)) continue;
      visited.add(neighbor);
      queue.push(neighbor);
    }
  }

  return order;
}`,
    starterCode: `function breadthFirstSearch(graph, start) {
  // Return each reachable node once in breadth-first order.
}`,
    examples: [
      { input: 'graph = { A: [B, C], B: [D], C: [D], D: [] }, start = A', output: '[A, B, C, D]' },
      { input: 'graph = { A: [B], B: [] }, start = Z', output: '[]' },
    ],
    checklist: ['Use a FIFO queue', 'Track visited nodes', 'Mark nodes when enqueued', 'Preserve neighbor order', 'Return an empty list for a missing start'],
    keywords: ['queue', 'visited', 'push', 'shift', 'neighbor', 'return', 'breadth'],
    complexity: {
      time: 'O(V + E)',
      space: 'O(V)',
      notes: 'V is the number of reachable vertices and E is the number of edges scanned from them. A head index avoids the repeated shifting cost of Array.shift().',
    },
  },
  {
    id: 'javascript-genetic-algorithm',
    mission: 'JavaScript · Coding',
    language: 'JavaScript',
    difficulty: 'Hard',
    acceptance: '61.3%',
    tags: ['Genetic Algorithms', 'Optimization', 'Randomized'],
    hint: 'Keep the best chromosome unchanged (elitism), choose parents with a small tournament, then apply one-point crossover and bit-flip mutation.',
    question: 'Implement geneticAlgorithm(length, populationSize, generations, mutationRate) to approximately maximize the number of 1s in a fixed-length binary chromosome. Return the best chromosome as a string. Use tournament selection, one-point crossover, bit-flip mutation, and elitism. Assume length ≥ 1, populationSize ≥ 2, generations ≥ 0, and mutationRate is between 0 and 1.',
    idealAnswer: `function geneticAlgorithm(length, populationSize, generations, mutationRate) {
  const randomChromosome = () =>
    Array.from({ length }, () => (Math.random() < 0.5 ? 0 : 1));
  const fitness = (chromosome) =>
    chromosome.reduce((total, bit) => total + bit, 0);
  const tournamentSelect = (population) => {
    let best = population[Math.floor(Math.random() * population.length)];
    for (let pick = 1; pick < 3; pick += 1) {
      const candidate = population[Math.floor(Math.random() * population.length)];
      if (fitness(candidate) > fitness(best)) best = candidate;
    }
    return best;
  };

  let population = Array.from({ length: populationSize }, randomChromosome);

  for (let generation = 0; generation < generations; generation += 1) {
    const elite = population.reduce((best, chromosome) =>
      fitness(chromosome) > fitness(best) ? chromosome : best
    );
    const nextPopulation = [elite.slice()];

    while (nextPopulation.length < populationSize) {
      const firstParent = tournamentSelect(population);
      const secondParent = tournamentSelect(population);
      const crossoverPoint = Math.floor(Math.random() * length);
      const child = firstParent.map((bit, index) =>
        index < crossoverPoint ? bit : secondParent[index]
      );

      for (let index = 0; index < length; index += 1) {
        if (Math.random() < mutationRate) child[index] = 1 - child[index];
      }
      nextPopulation.push(child);
    }

    population = nextPopulation;
  }

  const best = population.reduce((currentBest, chromosome) =>
    fitness(chromosome) > fitness(currentBest) ? chromosome : currentBest
  );
  return best.join('');
}`,
    starterCode: `function geneticAlgorithm(length, populationSize, generations, mutationRate) {
  // Evolve binary chromosomes and return the best one as a string.
}`,
    examples: [
      { input: 'geneticAlgorithm(4, 20, 50, 0.01)', output: 'A binary string such as "1111" (results vary because the search is stochastic).' },
      { input: 'geneticAlgorithm(1, 10, 0, 0)', output: 'The best chromosome in the randomly initialized population.' },
    ],
    checklist: ['Initialize a population of binary chromosomes', 'Score chromosomes by number of 1s', 'Select parents with tournament selection', 'Use crossover and bit-flip mutation', 'Preserve the best chromosome with elitism'],
    keywords: ['population', 'fitness', 'tournament', 'crossover', 'mutation', 'elite', 'generation', 'random'],
    complexity: {
      time: 'O(G × P × L)',
      space: 'O(P × L)',
      notes: 'G is generations, P is population size, and L is chromosome length. Runtime excludes the cost of any more expensive fitness function.',
    },
  },
  {
    id: 'javascript-dijkstra-shortest-path',
    mission: 'JavaScript · Coding',
    language: 'JavaScript',
    difficulty: 'Hard',
    acceptance: '68.1%',
    tags: ['Graphs', 'Dijkstra', 'Shortest Path'],
    hint: 'Repeatedly settle the unvisited node with the smallest tentative distance, then relax each outgoing edge. This simple version scans all nodes to find that minimum.',
    question: 'Implement dijkstra(graph, start) for a weighted adjacency list such as { A: [{ to: "B", weight: 4 }] }. Return an object mapping every reachable node to its shortest distance from start, or an empty object if start is missing. Assume all weights are non-negative.',
    idealAnswer: `function dijkstra(graph, start) {
  if (!Object.hasOwn(graph, start)) return {};

  const distances = { [start]: 0 };
  const visited = new Set();

  while (true) {
    let current = null;
    for (const node of Object.keys(distances)) {
      if (!visited.has(node) &&
          (current === null || distances[node] < distances[current])) {
        current = node;
      }
    }
    if (current === null) break;

    visited.add(current);
    for (const edge of graph[current] ?? []) {
      const candidate = distances[current] + edge.weight;
      if (distances[edge.to] === undefined || candidate < distances[edge.to]) {
        distances[edge.to] = candidate;
      }
    }
  }

  return distances;
}`,
    starterCode: `function dijkstra(graph, start) {
  // Return the shortest distance from start to each reachable node.
}`,
    examples: [
      { input: 'graph = { A: [{to: B, weight: 4}, {to: C, weight: 1}], B: [], C: [{to: B, weight: 2}] }, start = A', output: '{ A: 0, B: 3, C: 1 }' },
      { input: 'graph = { A: [] }, start = Z', output: '{}' },
    ],
    checklist: ['Initialize the start distance to zero', 'Choose the unvisited node with minimum distance', 'Relax outgoing edges', 'Ignore unreachable nodes', 'Require non-negative weights'],
    keywords: ['distance', 'visited', 'minimum', 'relax', 'weight', 'shortest', 'non-negative'],
    complexity: {
      time: 'O(V² + E)',
      space: 'O(V)',
      notes: 'This approachable implementation scans tentative distances to select each node. A min-priority queue reduces the selection cost to O((V + E) log V) for sparse graphs.',
    },
  },
  {
    id: 'csharp-two-sum',
    mission: 'C# · Coding',
    language: 'C#',
    difficulty: 'Easy',
    acceptance: '88.1%',
    tags: ['Strings', 'Two Pointers'],
    hint: 'Move two pointers inward, skipping non-alphanumeric characters before comparing.',
    question: 'Implement IsPalindrome(string text). Return true when the text reads the same forward and backward after ignoring non-alphanumeric characters and letter case. Target O(n) time.',
    idealAnswer: `static bool IsPalindrome(string text) {
    var left = 0;
    var right = text.Length - 1;
    while (left < right) {
        while (left < right && !char.IsLetterOrDigit(text[left])) left++;
        while (left < right && !char.IsLetterOrDigit(text[right])) right--;
        if (char.ToLowerInvariant(text[left]) != char.ToLowerInvariant(text[right])) return false;
        left++;
        right--;
    }
    return true;
}`,
    starterCode: `static bool IsPalindrome(string text) {
    // Return whether text is a palindrome, ignoring punctuation and case.
}`,
    examples: [
      { input: '"A man, a plan, a canal: Panama"', output: 'true' },
      { input: '"race a car"', output: 'false' },
    ],
    checklist: ['Use left and right pointers', 'Skip non-alphanumeric characters', 'Compare without case sensitivity', 'Stop at the middle'],
    keywords: ['left', 'right', 'letterordigit', 'lowerinvariant', 'middle'],
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      notes: 'The two pointers scan inward without allocating another string.',
    },
  },
  {
    id: 'csharp-valid-parentheses',
    mission: 'C# · Coding',
    language: 'C#',
    difficulty: 'Easy',
    acceptance: '86.7%',
    tags: ['Strings', 'Prefix'],
    hint: 'Start with the first word as the candidate prefix and shorten it until every word begins with it.',
    question: 'Implement LongestCommonPrefix(string[] words). Return the longest prefix shared by every word, or an empty string when no prefix is shared. Return an empty string for an empty input array.',
    idealAnswer: `static string LongestCommonPrefix(string[] words) {
    if (words.Length == 0) return string.Empty;
    var prefix = words[0];
    foreach (var word in words) {
        while (!word.StartsWith(prefix, StringComparison.Ordinal)) {
            prefix = prefix[..^1];
            if (prefix.Length == 0) return string.Empty;
        }
    }
    return prefix;
}`,
    starterCode: `static string LongestCommonPrefix(string[] words) {
    // Return the longest prefix shared by every word.
}`,
    examples: [
      { input: '["flower", "flow", "flight"]', output: '"fl"' },
      { input: '["dog", "racecar", "car"]', output: '""' },
    ],
    checklist: ['Handle an empty input', 'Use a candidate prefix', 'Shorten the prefix until each word matches', 'Return an empty prefix when none is shared'],
    keywords: ['prefix', 'startswith', 'shorten', 'empty', 'ordinal'],
    complexity: {
      time: 'O(n × m)',
      space: 'O(1) extra',
      notes: 'n is the number of words and m is the length of the initial prefix.',
    },
  },
  {
    id: 'csharp-merge-intervals',
    mission: 'C# · Coding',
    language: 'C#',
    difficulty: 'Medium',
    acceptance: '90.3%',
    tags: ['Arrays', 'In-Place'],
    hint: 'Copy nonzero values forward in their original order, then fill the remaining positions with zero.',
    question: 'Implement MoveZeros(int[] numbers) in place. Move every zero to the end while preserving the order of nonzero values, and return the same array. Target O(n) time.',
    idealAnswer: `static int[] MoveZeros(int[] numbers) {
    var writeIndex = 0;
    foreach (var number in numbers) {
        if (number != 0) numbers[writeIndex++] = number;
    }
    while (writeIndex < numbers.Length) numbers[writeIndex++] = 0;
    return numbers;
}`,
    starterCode: `static int[] MoveZeros(int[] numbers) {
    // Move zeros to the end in place and preserve nonzero order.
}`,
    examples: [
      { input: '[0, 1, 0, 3, 12]', output: '[1, 3, 12, 0, 0]' },
      { input: '[1, 2, 3]', output: '[1, 2, 3]' },
    ],
    checklist: ['Keep the order of nonzero values', 'Write nonzero values in place', 'Fill remaining positions with zero', 'Return the input array'],
    keywords: ['writeindex', 'in place', 'nonzero', 'order', 'zero'],
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      notes: 'The array is updated in place using a single write index.',
    },
  },
  {
    id: 'kotlin-two-sum',
    mission: 'Kotlin · Coding',
    language: 'Kotlin',
    difficulty: 'Easy',
    acceptance: '90.8%',
    tags: ['Arrays', 'Dynamic Programming'],
    hint: 'At each position, decide whether to extend the previous best subarray or start a new one.',
    question: 'Implement maxSubarraySum(values: IntArray) for a non-empty array. Return the largest sum of any contiguous subarray. Target O(n) time.',
    idealAnswer: `fun maxSubarraySum(values: IntArray): Int {
    var current = values[0]
    var best = values[0]
    for (index in 1 until values.size) {
        current = maxOf(values[index], current + values[index])
        best = maxOf(best, current)
    }
    return best
}`,
    starterCode: `fun maxSubarraySum(values: IntArray): Int {
    // Return the largest sum of any contiguous subarray.
}`,
    examples: [
      { input: 'intArrayOf(-2, 1, -3, 4, -1, 2, 1, -5, 4)', output: '6' },
      { input: 'intArrayOf(-3, -1, -2)', output: '-1' },
    ],
    checklist: ['Track the best sum ending at the current position', 'Choose between extending or restarting', 'Track the overall best sum', 'Handle all-negative arrays'],
    keywords: ['current', 'best', 'maxof', 'contiguous', 'negative'],
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      notes: 'Kadane’s algorithm scans once and stores only two running sums.',
    },
  },
  {
    id: 'kotlin-valid-parentheses',
    mission: 'Kotlin · Coding',
    language: 'Kotlin',
    difficulty: 'Easy',
    acceptance: '91.6%',
    tags: ['Stack', 'Strings'],
    hint: 'Use a stack of expected closing brackets so nesting order is checked as you scan.',
    question: 'Implement isValid(text: String) for strings containing only (), [], and {}. Return true only when every bracket closes in the correct order. Target O(n) time.',
    idealAnswer: `fun isValid(text: String): Boolean {
    val expected = ArrayDeque<Char>()
    for (character in text) {
        when (character) {
            '(' -> expected.addLast(')')
            '[' -> expected.addLast(']')
            '{' -> expected.addLast('}')
            else -> {
                if (expected.isEmpty() || expected.removeLast() != character) return false
            }
        }
    }
    return expected.isEmpty()
}`,
    starterCode: `fun isValid(text: String): Boolean {
    // Return whether the brackets are balanced and correctly nested.
}`,
    examples: [
      { input: '"({[]})"', output: 'true' },
      { input: '"([)]"', output: 'false' },
    ],
    checklist: ['Use a stack', 'Push the matching closing bracket', 'Reject mismatched or extra closers', 'Check the stack is empty'],
    keywords: ['arraydeque', 'addlast', 'removelast', 'matching', 'empty'],
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      notes: 'In the worst case, the stack holds every opening bracket.',
    },
  },
  {
    id: 'kotlin-binary-search',
    mission: 'Kotlin · Coding',
    language: 'Kotlin',
    difficulty: 'Easy',
    acceptance: '89.4%',
    tags: ['Binary Search', 'Arrays'],
    hint: 'Maintain an inclusive search range and discard half of it after each comparison.',
    question: 'Implement binarySearch(values: IntArray, target: Int) for a sorted ascending array. Return the index of target or -1 if it is absent. Target O(log n) time.',
    idealAnswer: `fun binarySearch(values: IntArray, target: Int): Int {
    var left = 0
    var right = values.lastIndex
    while (left <= right) {
        val middle = left + (right - left) / 2
        when {
            values[middle] == target -> return middle
            values[middle] < target -> left = middle + 1
            else -> right = middle - 1
        }
    }
    return -1
}`,
    starterCode: `fun binarySearch(values: IntArray, target: Int): Int {
    // Return the target index, or -1 when it is absent.
}`,
    examples: [
      { input: 'values = intArrayOf(1, 3, 5, 7, 9), target = 7', output: '3' },
      { input: 'values = intArrayOf(1, 3, 5, 7, 9), target = 4', output: '-1' },
    ],
    checklist: ['Use left and right bounds', 'Compare the middle value', 'Discard half the range each step', 'Return -1 when absent'],
    keywords: ['left', 'right', 'middle', 'sorted', 'o log n'],
    complexity: {
      time: 'O(log n)',
      space: 'O(1)',
      notes: 'Each comparison halves the remaining search range.',
    },
  },
  {
    id: 'r-first-unique-index',
    mission: 'R · Coding',
    language: 'R',
    difficulty: 'Easy',
    acceptance: '88.7%',
    tags: ['Hash Map', 'Strings'],
    hint: 'Count each character once, then scan the original sequence so the first unique character stays in order.',
    question: 'Implement first_unique_index(text). Return the 1-based index of the first character that appears once, or NA_integer_ if none exists. Target O(n) time.',
    idealAnswer: `first_unique_index <- function(text) {
  characters <- strsplit(text, "", fixed = TRUE)[[1]]
  counts <- table(characters)
  for (index in seq_along(characters)) {
    if (counts[[characters[[index]]]] == 1) {
      return(as.integer(index))
    }
  }
  NA_integer_
}`,
    starterCode: `first_unique_index <- function(text) {
  # Return the 1-based index of the first unique character.
}`,
    examples: [
      { input: 'first_unique_index("swiss")', output: '2' },
      { input: 'first_unique_index("aabb")', output: 'NA_integer_' },
    ],
    checklist: ['Split the text into characters', 'Count each character', 'Scan in original order', 'Return NA_integer_ when none is unique'],
    keywords: ['strsplit', 'table', 'seq along', 'as integer', 'na integer'],
    complexity: {
      time: 'O(n)',
      space: 'O(k)',
      notes: 'k is the number of distinct characters stored in the frequency table.',
    },
  },
  {
    id: 'r-rolling-averages',
    mission: 'R · Coding',
    language: 'R',
    difficulty: 'Medium',
    acceptance: '82.1%',
    tags: ['Arrays', 'Prefix Sums'],
    hint: 'Build cumulative sums with a leading zero, then subtract prefix sums at each window boundary.',
    question: 'Implement rolling_averages(values, window) using base R. Return the mean of each consecutive window; return numeric(0) when window is larger than the input. Assume window is a positive integer. Target O(n) time.',
    idealAnswer: `rolling_averages <- function(values, window) {
  n <- length(values)
  if (window > n) return(numeric(0))

  prefix <- c(0, cumsum(values))
  starts <- seq_len(n - window + 1)
  (prefix[starts + window] - prefix[starts]) / window
}`,
    starterCode: `rolling_averages <- function(values, window) {
  # Return the mean of each consecutive window.
}`,
    examples: [
      { input: 'rolling_averages(c(1, 2, 3, 4), 2)', output: 'c(1.5, 2.5, 3.5)' },
      { input: 'rolling_averages(c(1, 2), 3)', output: 'numeric(0)' },
    ],
    checklist: ['Build cumulative sums', 'Subtract the prefix before each window', 'Divide each window sum by its width', 'Return numeric(0) for an oversized window'],
    keywords: ['cumsum', 'prefix', 'seq len', 'window', 'numeric 0'],
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      notes: 'Prefix sums make each window sum constant time after one linear pass.',
    },
  },
  {
    id: 'r-group-means',
    mission: 'R · Coding',
    language: 'R',
    difficulty: 'Easy',
    acceptance: '85.3%',
    tags: ['Data Frames', 'Aggregation'],
    hint: 'Use tapply to apply mean to each group and keep the group labels as names.',
    question: 'Implement group_means(scores, groups) using base R. Return a named numeric vector containing each group’s mean score. Assume both vectors have the same length and no missing values.',
    idealAnswer: `group_means <- function(scores, groups) {
  tapply(scores, groups, mean)
}`,
    starterCode: `group_means <- function(scores, groups) {
  # Return the mean score for each group as a named vector.
}`,
    examples: [
      { input: 'group_means(c(80, 90, 70), c("A", "A", "B"))', output: 'A = 85, B = 70' },
      { input: 'group_means(c(4, 6, 8, 10), c("x", "x", "y", "y"))', output: 'x = 5, y = 9' },
    ],
    checklist: ['Group scores by label', 'Apply mean within each group', 'Keep group labels in the result', 'Use base R'],
    keywords: ['tapply', 'scores', 'groups', 'mean', 'named vector'],
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      notes: 'Each score is assigned to one group and included in one mean calculation.',
    },
  },
];

const normalizeText = (value: string) => value.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
const checklistStopWords = new Set(['a', 'an', 'and', 'as', 'by', 'each', 'for', 'handle', 'in', 'it', 'keep', 'of', 'or', 'return', 'the', 'to', 'use', 'using', 'when']);
const interviewQuestionIds = new Set(interviewQuestions.map((question) => question.id));
const codingQuestionIds = new Set(interviewQuestions.filter((question) => question.language).map((question) => question.id));
const isCodingLanguage = (value: unknown): value is CodingLanguage =>
  codingLanguages.some((language) => language === value);

const codingStarterVariants: Record<string, CodingStarterVariants> = {
  'python-first-unique': {
    Python: interviewQuestions.find((question) => question.id === 'python-first-unique')?.starterCode ?? '',
    JavaScript: `function firstUniqueIndex(text) {
  // Return the first unique character's index, or -1.
}`,
    Java: `static int firstUniqueIndex(String text) {
    // Return the first unique character's index, or -1.
}`,
    'C++': `int firstUniqueIndex(const std::string& text) {
    // Return the first unique character's index, or -1.
}`,
  },
  'javascript-debounce': {
    Python: `def debounce(callback, delay_ms):
    # Return a callable that invokes callback after calls pause.
    pass`,
    JavaScript: interviewQuestions.find((question) => question.id === 'javascript-debounce')?.starterCode ?? '',
    Java: `static <T> Consumer<T> debounce(Consumer<T> callback, long delayMs) {
    // Return a debounced consumer that forwards the latest value.
}`,
    'C++': `template <typename Callback>
auto debounce(Callback callback, std::chrono::milliseconds delay) {
    // Return a callable that invokes callback after calls pause.
}`,
  },
  'java-merge-intervals': {
    Python: `def merge_intervals(intervals: list[list[int]]) -> list[list[int]]:
    # Return sorted, merged intervals.
    pass`,
    JavaScript: `function mergeIntervals(intervals) {
  // Return sorted, merged intervals.
}`,
    Java: interviewQuestions.find((question) => question.id === 'java-merge-intervals')?.starterCode ?? '',
    'C++': `std::vector<std::vector<int>> mergeIntervals(std::vector<std::vector<int>>& intervals) {
    // Return sorted, merged intervals.
}`,
  },
  'cpp-two-sum': {
    Python: `def two_sum(nums: list[int], target: int) -> list[int]:
    # Return the two matching indices.
    pass`,
    JavaScript: `function twoSum(nums, target) {
  // Return the two matching indices.
}`,
    Java: `static int[] twoSum(int[] nums, int target) {
    // Return the two matching indices.
}`,
    'C++': interviewQuestions.find((question) => question.id === 'cpp-two-sum')?.starterCode ?? '',
  },
  'sql-customer-spend': {
    SQL: interviewQuestions.find((question) => question.id === 'sql-customer-spend')?.starterCode ?? '',
  },
  'sql-above-department-average': {
    SQL: interviewQuestions.find((question) => question.id === 'sql-above-department-average')?.starterCode ?? '',
  },
  'sql-unsold-products': {
    SQL: interviewQuestions.find((question) => question.id === 'sql-unsold-products')?.starterCode ?? '',
  },
  'javascript-breadth-first-search': {
    Python: `def breadth_first_search(graph: dict[str, list[str]], start: str) -> list[str]:
    # Return reachable nodes in breadth-first order.
    pass`,
    JavaScript: interviewQuestions.find((question) => question.id === 'javascript-breadth-first-search')?.starterCode ?? '',
    Java: `static List<String> breadthFirstSearch(Map<String, List<String>> graph, String start) {
    // Return reachable nodes in breadth-first order.
}`,
    'C++': `std::vector<std::string> breadthFirstSearch(
    const std::unordered_map<std::string, std::vector<std::string>>& graph,
    const std::string& start
) {
    // Return reachable nodes in breadth-first order.
}`,
  },
  'javascript-genetic-algorithm': {
    Python: `def genetic_algorithm(length: int, population_size: int, generations: int, mutation_rate: float) -> str:
    # Evolve binary chromosomes and return the best one as a string.
    pass`,
    JavaScript: interviewQuestions.find((question) => question.id === 'javascript-genetic-algorithm')?.starterCode ?? '',
    Java: `static String geneticAlgorithm(int length, int populationSize, int generations, double mutationRate) {
    // Evolve binary chromosomes and return the best one as a string.
}`,
    'C++': `std::string geneticAlgorithm(int length, int populationSize, int generations, double mutationRate) {
    // Evolve binary chromosomes and return the best one as a string.
}`,
  },
  'javascript-dijkstra-shortest-path': {
    Python: `def dijkstra(graph: dict[str, list[tuple[str, int]]], start: str) -> dict[str, int]:
    # Return shortest distances from start to each reachable node.
    pass`,
    JavaScript: interviewQuestions.find((question) => question.id === 'javascript-dijkstra-shortest-path')?.starterCode ?? '',
    Java: `static Map<String, Integer> dijkstra(
        Map<String, List<Edge>> graph,
        String start
) {
    // Return shortest distances from start to each reachable node.
}`,
    'C++': `std::unordered_map<std::string, int> dijkstra(
    const std::unordered_map<std::string, std::vector<std::pair<std::string, int>>>& graph,
    const std::string& start
) {
    // Return shortest distances from start to each reachable node.
}`,
  },
};

const isMeaningfulCodingAnswer = (question: InterviewQuestion, response: string, language: CodingLanguage) => {
  const trimmed = response.trim();
  if (!trimmed) return false;

  const normalizedResponse = normalizeText(trimmed);
  const starterVariants = [
    getStarterCode(question, language),
    question.starterCode ?? '',
    ...Object.values(codingStarterVariants[question.id] ?? {}),
  ];
  const matchesStarter = starterVariants.some((starterCode) => {
    const normalizedStarter = normalizeText(starterCode);
    return Boolean(normalizedStarter) && normalizedResponse === normalizedStarter;
  });
  if (matchesStarter) return false;

  if (/^((?:\/\/|#|--|\*)|[^A-Za-z0-9]*$)/.test(trimmed)) return false;
  return true;
};

const getCodingLanguages = (question: InterviewQuestion) =>
  codingLanguages.filter((language) =>
    Boolean(codingStarterVariants[question.id]?.[language]) || language === question.language
  );

const getStarterCode = (question: InterviewQuestion, language: CodingLanguage) =>
  codingStarterVariants[question.id]?.[language] ?? question.starterCode ?? '';

const stripCodeComments = (source: string, language: CodingLanguage) => {
  const withoutBlockComments = source
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/<!--[\s\S]*?-->/g, '');

  if (language === 'Python' || language === 'R') {
    return withoutBlockComments.replace(/(^|\s)#.*$/gm, '$1');
  }
  if (language === 'SQL') {
    return withoutBlockComments.replace(/(^|\s)--.*$/gm, '$1');
  }
  if (language === 'PHP') {
    return withoutBlockComments.replace(/(^|\s)(?:\/\/|#).*$/gm, '$1');
  }
  if (language === 'HTML' || language === 'CSS') return withoutBlockComments;
  return withoutBlockComments.replace(/(^|\s)\/\/.*$/gm, '$1');
};

const isInterviewResult = (value: unknown): value is InterviewResult =>
  typeof value === 'object'
  && value !== null
  && 'score' in value
  && typeof value.score === 'number'
  && Number.isFinite(value.score)
  && 'label' in value
  && typeof value.label === 'string'
  && 'feedback' in value
  && typeof value.feedback === 'string'
  && 'answer' in value
  && typeof value.answer === 'string';

const evaluateInterviewAnswer = (
  question: InterviewQuestion,
  response: string,
  language: CodingLanguage,
) => {
  const trimmed = response.trim();

  if (!trimmed) {
    return {
      score: 0,
      label: 'No answer yet',
      feedback: 'Write a concrete response and mention the key decision points before evaluating it.',
      answer: question.idealAnswer,
    };
  }

  const normalizedResponse = normalizeText(trimmed);
  const starterVariants = [
    getStarterCode(question, language),
    ...Object.values(codingStarterVariants[question.id] ?? {}),
  ];
  const hasOnlyStarterCode = starterVariants.some((starterCode) => {
    const normalizedStarter = normalizeText(starterCode);
    return Boolean(normalizedStarter) && normalizedResponse === normalizedStarter;
  });
  const hasOnlyComments = question.language
    ? /^((?:\/\/|#|--|\*)|[^A-Za-z0-9]*$)/.test(trimmed)
    : false;

  if (hasOnlyStarterCode || hasOnlyComments) {
    return {
      score: 0,
      label: 'No implementation submitted',
      feedback: 'This submission does not contain a new implementation. Complete the starter code or replace it with your solution before evaluating.',
      answer: question.idealAnswer,
    };
  }

  const rubricResponse = question.language
    ? stripCodeComments(trimmed, language)
    : trimmed;
  const normalizedRubricResponse = normalizeText(rubricResponse);
  const expectedFunctionName = question.language
    ? question.question.match(/\b(?:implement|write|create|define)\s+([A-Za-z_]\w*)\s*\(/i)?.[1]
    : undefined;
  if (
    expectedFunctionName
    && !new RegExp(`\\b${expectedFunctionName}\\s*\\(`, 'i').test(rubricResponse)
  ) {
    return {
      score: 0,
      label: 'Wrong function',
      feedback: `Expected function "${expectedFunctionName}" was not found. Implement the function named in the prompt before submitting.`,
      answer: question.idealAnswer,
    };
  }

  const matchedKeywords = question.keywords.filter((keyword) =>
    normalizedRubricResponse.includes(normalizeText(keyword))
  );
  const matchedChecklist = question.checklist.filter((item) =>
    (() => {
      const terms = item
      .split(/[\s,]+/)
      .map(normalizeText)
      .filter((term) => term.length >= 3 && !checklistStopWords.has(term));
      const matchedTerms = terms.filter((term) =>
        new RegExp(`\\b${term}\\b`).test(normalizedRubricResponse)
      ).length;
      return matchedTerms >= Math.min(2, terms.length);
    })()
  );
  const keywordCoverage = question.keywords.length
    ? (matchedKeywords.length / question.keywords.length) * 100
    : 0;
  const checklistCoverage = question.checklist.length
    ? (matchedChecklist.length / question.checklist.length) * 100
    : 0;
  const hasStructure = question.language
    ? question.language === 'SQL'
      ? /\b(?:select|from|with)\b/i.test(rubricResponse)
      : /(?:\breturn\b|\bfunction\b|\bdef\b|\bfor\b|\bif\b|=>)/i.test(rubricResponse)
    : /(first|next|then|finally|because|for example|in summary|if|when)/i.test(rubricResponse);
  const completeness = (keywordCoverage * 0.7) + (checklistCoverage * 0.3);
  const hasTaskEvidence = matchedKeywords.length > 0 || matchedChecklist.length > 0;
  const score = Math.min(100, Math.round(
    completeness
      + (hasTaskEvidence && hasStructure ? 8 : 0)
      + (hasTaskEvidence && rubricResponse.length > 160 && completeness >= 40 ? 4 : 0)
  ));

  const label = question.language
    ? score >= 85 ? 'Strong rubric match' : score >= 65 ? 'Good rubric match' : 'Review the implementation'
    : score >= 85 ? 'Strong answer' : score >= 65 ? 'Solid answer' : 'Needs more depth';
  const missingPoints = question.checklist
    .filter((item) => !matchedChecklist.includes(item))
    .slice(0, 2);
  const feedback = question.language
    ? `Text-based rubric matched ${matchedKeywords.length}/${question.keywords.length} implementation signals. ${matchedKeywords.length === question.keywords.length ? 'All tracked signals are present.' : 'Compare your solution with the checklist and sample cases.'} Code is not executed; verify the sample cases yourself.`
    : matchedKeywords.length === question.keywords.length
      ? 'You covered the key pillars of a strong answer. Your response is clear and decision-oriented.'
      : `You touched ${matchedKeywords.length}/${question.keywords.length} important points. Add ${missingPoints.join(' and ')} to make the answer more complete.`;

  return {
    score: Math.round(score),
    label,
    feedback,
    answer: question.idealAnswer,
  };
};

const concepts = [
  'Variables',
  'Loops',
  'Conditionals',
  'Functions',
  'Recursion',
  'Data Structures',
  'Big-O',
  'Debugging',
];

const habitBoard = [
  { label: 'Practice streak', value: 7, total: 7, note: '7-day run' },
  { label: 'Daily challenges', value: 4, total: 5, note: '1 left today' },
  { label: 'Concept review', value: 9, total: 10, note: 'Nearly mastered' },
];

const signalStates = [
  { label: 'Pattern detected', title: 'You are ready for a systems jump.', detail: 'Your database and algorithm signals are strong enough to attempt a distributed-systems scenario.', action: 'Open systems lab', href: '/quests?category=Distributed%20Systems' },
  { label: 'Weak signal', title: 'Turn one miss into momentum.', detail: 'Reviewing one tricky concept now gives your recall a better chance than starting another easy quest.', action: 'Review missed quests', href: '/quests?mode=review' },
  { label: 'High voltage', title: 'Your streak has launch energy.', detail: 'A three-question daily run is the fastest route to the next reward checkpoint today.', action: 'Start daily run', href: '/quests?mode=daily' },
];

const challengeTopics = Array.from(new Set(
  interviewQuestions.flatMap((question) => question.tags ?? [question.mission])
)).sort();

function getLocalDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function isDailyActivity(value: unknown): value is Record<string, string[]> {
  return typeof value === 'object'
    && value !== null
    && !Array.isArray(value)
    && Object.entries(value).every(([date, questIds]) =>
      /^\d{4}-\d{2}-\d{2}$/.test(date)
      && Array.isArray(questIds)
      && questIds.every((questId) => typeof questId === 'string')
    );
}

function getCurrentStudyStreak(activity: Record<string, string[]>, today: string) {
  if (!today) return 0;

  const date = new Date(`${today}T12:00:00`);
  if (!activity[today]?.length) date.setDate(date.getDate() - 1);

  let streak = 0;
  while (activity[getLocalDateKey(date)]?.length) {
    streak += 1;
    date.setDate(date.getDate() - 1);
  }
  return streak;
}

const formatDuration = (totalSeconds: number) => {
  const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
  const seconds = (totalSeconds % 60).toString().padStart(2, '0');
  return `${minutes}:${seconds}`;
};

export default function HomePage() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [completedQuests, setCompletedQuests] = useState<string[]>([]);
  const [questCatalog, setQuestCatalog] = useState<Array<{ id: string; category: string }>>([]);
  const [dailyActivity, setDailyActivity] = useState<Record<string, string[]>>({});
  const [todayKey, setTodayKey] = useState('');
  const [dailyGoal, setDailyGoal] = useState(3);
  const [dailyGoalLoaded, setDailyGoalLoaded] = useState(false);
  const [shareStatus, setShareStatus] = useState('');
  const [apiStatus, setApiStatus] = useState('checking');
  const [signalIndex, setSignalIndex] = useState(0);
  const [leaderboardStatus, setLeaderboardStatus] = useState('');
  const [interviewAnswers, setInterviewAnswers] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      interviewQuestions
        .filter((question) => question.language && question.starterCode)
        .map((question) => [question.id, question.starterCode ?? ''])
    )
  );
  const [selectedLanguages, setSelectedLanguages] = useState<Record<string, CodingLanguage>>(() =>
    interviewQuestions.reduce<Record<string, CodingLanguage>>((languages, question) => {
      if (question.language) languages[question.id] = question.language;
      return languages;
    }, {})
  );
  const [codingDrafts, setCodingDrafts] = useState<Record<string, Partial<Record<CodingLanguage, string>>>>({});
  const [interviewResults, setInterviewResults] = useState<Record<string, InterviewResult>>({});
  const [showHints, setShowHints] = useState<Record<string, boolean>>({});
  const [savedChallenges, setSavedChallenges] = useState<Record<string, boolean>>({});
  const [selectedDifficulty, setSelectedDifficulty] = useState('All difficulties');
  const [selectedTopic, setSelectedTopic] = useState('All topics');
  const [interviewSearch, setInterviewSearch] = useState('');
  const [needsReviewOnly, setNeedsReviewOnly] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [activeTimerId, setActiveTimerId] = useState<string | null>(null);
  const [elapsedByChallenge, setElapsedByChallenge] = useState<Record<string, number>>({});
  const [submissionHistory, setSubmissionHistory] = useState<SubmissionHistoryItem[]>([]);
  const [executionInputs, setExecutionInputs] = useState<Record<string, string>>({});
  const [executionResults, setExecutionResults] = useState<Record<string, ExecutionResult>>({});
  const [executionErrors, setExecutionErrors] = useState<Record<string, string>>({});
  const [runningChallenges, setRunningChallenges] = useState<Record<string, boolean>>({});
  const [codingPracticeLoaded, setCodingPracticeLoaded] = useState(false);
  const [studyCoach, setStudyCoach] = useState({ focus: 'System Design', note: 'Keep momentum and complete a strong daily run.' });
  const [focusTasks, setFocusTasks] = useState<FocusTask[]>(() => {
    if (typeof window === 'undefined') return [
      { id: 'review-graphs', text: 'Review graph patterns', done: false },
      { id: 'solve-sql', text: 'Solve one SQL challenge', done: false },
      { id: 'systems-reflection', text: 'Write a quick systems recap', done: false },
    ];

    try {
      const savedPlan = window.localStorage.getItem('code-quest:focus-plan');
      if (savedPlan) {
        const parsedPlan = JSON.parse(savedPlan) as FocusTask[];
        if (Array.isArray(parsedPlan) && parsedPlan.length > 0) {
          return parsedPlan;
        }
      }
    } catch {
      // Ignore malformed local storage data and keep the default plan.
    }

    return [
      { id: 'review-graphs', text: 'Review graph patterns', done: false },
      { id: 'solve-sql', text: 'Solve one SQL challenge', done: false },
      { id: 'systems-reflection', text: 'Write a quick systems recap', done: false },
    ];
  });
  const [newFocusTask, setNewFocusTask] = useState('');
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [flashcardFlipped, setFlashcardFlipped] = useState(false);
  const [journalTitle, setJournalTitle] = useState('');
  const [journalBody, setJournalBody] = useState('');
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);
  const [studySessions, setStudySessions] = useState<StudySession[]>([]);
  const [studyFocus, setStudyFocus] = useState('Algorithms');
  const [sessionMinutes, setSessionMinutes] = useState(25);
  const [sessionSeconds, setSessionSeconds] = useState(25 * 60);
  const [sessionRunning, setSessionRunning] = useState(false);
  const [studyStatus, setStudyStatus] = useState('');
  const [studyShared, setStudyShared] = useState(false);

  const currentSignal = signalStates[signalIndex];
  const readiness = Math.min(96, 58 + completedQuests.length * 7);
  const filteredInterviewQuestions = interviewQuestions
    .map((question, index) => ({
      question,
      index,
      codingNumber: question.language
        ? interviewQuestions.slice(0, index).filter((previous) => Boolean(previous.language)).length + 1
        : null,
    }))
    .filter(({ question }) => {
      const difficulty = question.difficulty ?? 'Practice';
      const topics = question.tags ?? [question.mission];
      const searchText = [question.question, question.mission, ...topics].join(' ').toLowerCase();
      return (selectedDifficulty === 'All difficulties' || difficulty === selectedDifficulty)
        && (selectedTopic === 'All topics' || topics.includes(selectedTopic))
        && (!savedOnly || Boolean(savedChallenges[question.id]))
        && (!needsReviewOnly || !interviewResults[question.id] || !interviewAnswers[question.id]?.trim())
        && (!interviewSearch.trim() || searchText.includes(interviewSearch.trim().toLowerCase()));
    });
  const reviewedInterviewCount = interviewQuestions.filter((question) => {
    const result = interviewResults[question.id];
    if (!result) return false;
    if (question.language) {
      return submissionHistory.some((submission) => submission.id === question.id);
    }
    return Boolean(interviewAnswers[question.id]?.trim());
  }).length;
  const todayQuestCount = dailyActivity[todayKey]?.length ?? 0;
  const dailyGoalProgress = Math.min(100, (todayQuestCount / dailyGoal) * 100);
  const studyStreak = getCurrentStudyStreak(dailyActivity, todayKey);
  const weeklyActivity = todayKey
    ? Array.from({ length: 7 }, (_, index) => {
      const date = new Date(`${todayKey}T12:00:00`);
      date.setDate(date.getDate() - 6 + index);
      const dateKey = getLocalDateKey(date);
      return {
        dateKey,
        label: new Intl.DateTimeFormat('en', { weekday: 'short' }).format(date).slice(0, 1),
        title: date.toLocaleDateString('en', { weekday: 'long', month: 'short', day: 'numeric' }),
        count: dailyActivity[dateKey]?.length ?? 0,
      };
    })
    : [];

  useEffect(() => {
    const updateToday = () => setTodayKey(getLocalDateKey(new Date()));
    updateToday();
    const interval = window.setInterval(updateToday, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const savedProgress = window.localStorage.getItem('code-quest:progress');
    if (!savedProgress) {
      setStudyCoach({ focus: 'System Design', note: 'You are ready for a higher-difficulty systems sprint.' });
      return;
    }

    try {
      const parsed = JSON.parse(savedProgress) as {
        completedIds?: unknown;
        missedIds?: unknown;
        dailyActivity?: unknown;
      };
      const missedCount = Array.isArray(parsed.missedIds) ? parsed.missedIds.length : 0;
      if (isDailyActivity(parsed.dailyActivity)) setDailyActivity(parsed.dailyActivity);
      const focus = missedCount > 0
        ? 'Review queue'
        : 'System Design';
      const note = missedCount > 0
        ? `You have ${missedCount} missed challenge${missedCount === 1 ? '' : 's'} to revisit before the next streak push.`
        : 'Your momentum is strong. Maintain the streak and push into a harder systems challenge.';

      setStudyCoach({ focus, note });
    } catch {
      setStudyCoach({ focus: 'System Design', note: 'Your momentum is strong. Maintain the streak and push into a harder systems challenge.' });
    }
  }, [completedQuests.length]);

  useEffect(() => {
    const savedGoal = window.localStorage.getItem('code-quest:daily-goal');
    if (savedGoal !== null) {
      const parsedGoal = Number(savedGoal);
      if (Number.isInteger(parsedGoal) && parsedGoal >= 1 && parsedGoal <= 10) {
        setDailyGoal(parsedGoal);
      }
    }
    setDailyGoalLoaded(true);
  }, []);

  useEffect(() => {
    if (dailyGoalLoaded) {
      window.localStorage.setItem('code-quest:daily-goal', String(dailyGoal));
    }
  }, [dailyGoal, dailyGoalLoaded]);

  useEffect(() => {
    window.localStorage.setItem('code-quest:focus-plan', JSON.stringify(focusTasks));
  }, [focusTasks]);

  const handleInterviewEvaluation = (question: InterviewQuestion) => {
    const answer = interviewAnswers[question.id] ?? '';
    if (!answer.trim()) return;
    const language = selectedLanguages[question.id] ?? question.language ?? 'JavaScript';
    const result = evaluateInterviewAnswer(question, answer, language);
    setInterviewResults((prev) => ({ ...prev, [question.id]: result }));
  };

  const toggleHint = (questionId: string) => {
    setShowHints((prev) => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  const toggleSavedChallenge = (questionId: string) => {
    setSavedChallenges((prev) => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  const changeCodingLanguage = (question: InterviewQuestion, language: CodingLanguage) => {
    const questionId = question.id;
    const currentLanguage = selectedLanguages[questionId] ?? question.language ?? language;
    const currentAnswer = interviewAnswers[questionId] ?? getStarterCode(question, currentLanguage);
    const nextAnswer = codingDrafts[questionId]?.[language] ?? getStarterCode(question, language);

    setCodingDrafts((previous) => ({
      ...previous,
      [questionId]: { ...previous[questionId], [currentLanguage]: currentAnswer },
    }));
    setInterviewAnswers((previous) => ({ ...previous, [questionId]: nextAnswer }));
    setSelectedLanguages((previous) => ({ ...previous, [questionId]: language }));
  };

  const toggleFocusTask = (taskId: string) => {
    setFocusTasks((previous) => previous.map((task) => (
      task.id === taskId ? { ...task, done: !task.done } : task
    )));
  };

  const addFocusTask = () => {
    const trimmed = newFocusTask.trim();
    if (!trimmed) return;

    setFocusTasks((previous) => [
      ...previous,
      { id: `focus-${Date.now()}`, text: trimmed, done: false },
    ]);
    setNewFocusTask('');
  };

  const saveJournalEntry = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStudyStatus('');

    try {
      const response = await fetch('/api/study', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'journal',
          owner: 'Byte Knight',
          title: journalTitle,
          body: journalBody,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? 'Could not save the journal entry.');
      if (Array.isArray(data.journal)) setJournalEntries(data.journal);
      setStudyShared(Boolean(data.shared));
      setJournalTitle('');
      setJournalBody('');
      setStudyStatus('Journal entry saved.');
    } catch (error) {
      setStudyStatus(error instanceof Error ? error.message : 'Could not save the journal entry.');
    }
  };

  const resetStudyTimer = (minutes = sessionMinutes) => {
    setSessionRunning(false);
    setSessionSeconds(minutes * 60);
  };

  const saveStudySession = async () => {
    setStudyStatus('');

    try {
      const response = await fetch('/api/study', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'session',
          owner: 'Byte Knight',
          focus: studyFocus,
          durationMinutes: sessionMinutes,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? 'Could not save the study session.');
      if (Array.isArray(data.sessions)) setStudySessions(data.sessions);
      setStudyShared(Boolean(data.shared));
      setStudyStatus(`${sessionMinutes}-minute study session saved.`);
      resetStudyTimer(sessionMinutes);
    } catch (error) {
      setStudyStatus(error instanceof Error ? error.message : 'Could not save the study session.');
    }
  };

  const currentFlashcard = studyFlashcards[flashcardIndex % studyFlashcards.length];

  useEffect(() => {
    if (!sessionRunning) return;
    const interval = window.setInterval(() => {
      setSessionSeconds((seconds) => {
        if (seconds <= 1) {
          setSessionRunning(false);
          return 0;
        }
        return seconds - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [sessionRunning]);

  const focusRandomPrompt = () => {
    const prompt = filteredInterviewQuestions[Math.floor(Math.random() * filteredInterviewQuestions.length)];
    if (prompt) {
      document.getElementById(`interview-${prompt.question.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const submitChallengeForReview = async (question: InterviewQuestion) => {
    const language = selectedLanguages[question.id] ?? question.language ?? 'JavaScript';
    const source = interviewAnswers[question.id] ?? getStarterCode(question, language);
    if (!isMeaningfulCodingAnswer(question, source, language)) return;

    const elapsedSeconds = elapsedByChallenge[question.id] ?? 0;
    let result: InterviewResult;

    try {
      const response = await fetch('/api/judge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ questionId: question.id, language, source }),
      });
      const payload = await response.json() as Record<string, unknown>;
      if (!response.ok || typeof payload.error === 'string') {
        throw new Error(typeof payload.error === 'string' ? payload.error : 'Judging failed.');
      }
      if (
        typeof payload.score !== 'number'
        || typeof payload.label !== 'string'
        || typeof payload.feedback !== 'string'
      ) {
        throw new Error('The judge returned an invalid response.');
      }
      result = {
        score: payload.score,
        label: payload.label,
        feedback: payload.feedback,
        answer: question.idealAnswer,
      };
    } catch (error) {
      result = {
        score: 0,
        label: 'Judge unavailable',
        feedback: error instanceof Error ? error.message : 'The code judge is unavailable.',
        answer: question.idealAnswer,
      };
    }

    setInterviewResults((prev) => ({ ...prev, [question.id]: result }));
    setSubmissionHistory((previous) => [
      {
        id: question.id,
        submittedAt: new Date().toISOString(),
        elapsedSeconds,
        score: result.score,
        code: source,
      },
      ...previous,
    ].slice(0, 100));
    setActiveTimerId((activeId) => activeId === question.id ? null : activeId);
  };

  const runChallengeCode = async (question: InterviewQuestion, language: CodingLanguage, source: string) => {
    const challengeId = question.id;
    setRunningChallenges((previous) => ({ ...previous, [challengeId]: true }));
    setExecutionErrors((previous) => ({ ...previous, [challengeId]: '' }));

    try {
      const response = await fetch('/api/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language,
          source,
          stdin: executionInputs[challengeId] ?? '',
        }),
      });

      let payload: unknown;
      try {
        payload = await response.json();
      } catch {
        throw new Error('The execution service returned an invalid response.');
      }

      if (!payload || typeof payload !== 'object') {
        throw new Error('The execution service returned an invalid response.');
      }

      const result = payload as Record<string, unknown>;
      if (!response.ok) {
        throw new Error(typeof result.error === 'string' ? result.error : 'Code execution failed.');
      }

      if (
        typeof result.status !== 'string'
        || typeof result.stdout !== 'string'
        || typeof result.stderr !== 'string'
        || typeof result.compileOutput !== 'string'
        || (result.time !== null && typeof result.time !== 'string')
        || (result.memory !== null && typeof result.memory !== 'number')
      ) {
        throw new Error('The execution service returned an invalid response.');
      }

      setExecutionResults((previous) => ({
        ...previous,
        [challengeId]: {
          status: result.status as string,
          stdout: result.stdout as string,
          stderr: result.stderr as string,
          compileOutput: result.compileOutput as string,
          time: result.time as string | null,
          memory: result.memory as number | null,
        },
      }));
    } catch (error) {
      setExecutionErrors((previous) => ({
        ...previous,
        [challengeId]: error instanceof Error ? error.message : 'Code execution failed.',
      }));
    } finally {
      setRunningChallenges((previous) => ({ ...previous, [challengeId]: false }));
    }
  };

  const shareProgress = async () => {
    const shareUrl = `${window.location.origin}/?player=Byte%20Knight&cleared=${completedQuests.length}`;
    const shareData = {
      title: 'Byte Knight\'s Code Quest progress',
      text: `${completedQuests.length} quests cleared in Code Quest Academy.`,
      url: shareUrl,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        setShareStatus('Progress shared');
      } else {
        await navigator.clipboard.writeText(shareUrl);
        setShareStatus('Snapshot link copied');
      }
    } catch {
      setShareStatus('Sharing cancelled');
    }
  };

  const saveLeaderboardScore = async () => {
    setLeaderboardStatus('Saving...');

    try {
      const response = await fetch('/api/leaderboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Byte Knight',
          xp: 12_450 + completedQuests.length * 120,
          streak: 9,
          badge: completedQuests.length >= 9 ? 'Interview Ready' : 'Logic Legend',
        }),
      });

      if (!response.ok) throw new Error('Unable to save score');

      const data = await response.json();
      setLeaderboard(data.leaderboard ?? []);
      setLeaderboardStatus('Score saved');
    } catch {
      setLeaderboardStatus('Could not save score');
    }
  };

  useEffect(() => {
    const savedProgress = window.localStorage.getItem('code-quest:progress');

    if (savedProgress) {
      try {
        const parsed = JSON.parse(savedProgress) as { completedIds?: unknown; dailyActivity?: unknown };
        if (Array.isArray(parsed.completedIds)) {
          setCompletedQuests(parsed.completedIds.filter((id): id is string => typeof id === 'string'));
        }
        if (isDailyActivity(parsed.dailyActivity)) setDailyActivity(parsed.dailyActivity);
      } catch {
        window.localStorage.removeItem('code-quest:progress');
      }
    }
    fetch('/api/quests')
      .then((response) => response.json())
      .then((data) => {
        if (Array.isArray(data.quests)) {
          setQuestCatalog(data.quests
            .filter((quest: unknown): quest is { id: string; category: string } =>
              typeof quest === 'object'
              && quest !== null
              && typeof (quest as { id?: unknown }).id === 'string'
              && typeof (quest as { category?: unknown }).category === 'string'
            )
            .map((quest: { id: string; category: string }) => ({ id: quest.id, category: quest.category })));
        }
      })
      .catch(() => setQuestCatalog([]));
  }, []);

  useEffect(() => {
    const savedPractice = window.localStorage.getItem('code-quest:coding-practice');
    if (savedPractice) {
      try {
        const parsed = JSON.parse(savedPractice) as {
          savedChallenges?: unknown;
          elapsedByChallenge?: unknown;
          submissionHistory?: unknown;
          interviewAnswers?: unknown;
          interviewResults?: unknown;
          selectedLanguages?: unknown;
          codingDrafts?: unknown;
        };

        if (parsed.savedChallenges && typeof parsed.savedChallenges === 'object' && !Array.isArray(parsed.savedChallenges)) {
          setSavedChallenges(Object.fromEntries(
            Object.entries(parsed.savedChallenges).filter((entry): entry is [string, boolean] => typeof entry[1] === 'boolean')
          ));
        }
        if (parsed.elapsedByChallenge && typeof parsed.elapsedByChallenge === 'object' && !Array.isArray(parsed.elapsedByChallenge)) {
          const elapsed = Object.fromEntries(
            Object.entries(parsed.elapsedByChallenge).filter((entry): entry is [string, number] =>
              typeof entry[1] === 'number' && Number.isFinite(entry[1]) && entry[1] >= 0
            )
          );
          setElapsedByChallenge(elapsed);
        }
        if (Array.isArray(parsed.submissionHistory)) {
          setSubmissionHistory(parsed.submissionHistory.filter((item): item is SubmissionHistoryItem =>
            typeof item === 'object'
            && item !== null
            && 'id' in item
            && typeof item.id === 'string'
            && 'submittedAt' in item
            && typeof item.submittedAt === 'string'
            && 'elapsedSeconds' in item
            && typeof item.elapsedSeconds === 'number'
            && 'score' in item
            && typeof item.score === 'number'
            && 'code' in item
            && typeof item.code === 'string'
          ));
        }
        if (parsed.interviewAnswers && typeof parsed.interviewAnswers === 'object' && !Array.isArray(parsed.interviewAnswers)) {
          const answers: Record<string, string> = {};
          for (const [id, value] of Object.entries(parsed.interviewAnswers)) {
            if (interviewQuestionIds.has(id) && typeof value === 'string') answers[id] = value;
          }
          setInterviewAnswers((current) => ({ ...current, ...answers }));
        }
        if (parsed.interviewResults && typeof parsed.interviewResults === 'object' && !Array.isArray(parsed.interviewResults)) {
          const results: Record<string, InterviewResult> = {};
          for (const [id, value] of Object.entries(parsed.interviewResults)) {
            if (interviewQuestionIds.has(id) && isInterviewResult(value)) results[id] = value;
          }
          setInterviewResults(results);
        }
        if (parsed.selectedLanguages && typeof parsed.selectedLanguages === 'object' && !Array.isArray(parsed.selectedLanguages)) {
          const languages: Record<string, CodingLanguage> = {};
          for (const [id, value] of Object.entries(parsed.selectedLanguages)) {
            const question = interviewQuestions.find((candidate) => candidate.id === id);
            if (question && isCodingLanguage(value) && getCodingLanguages(question).includes(value)) {
              languages[id] = value;
            }
          }
          setSelectedLanguages((current) => ({ ...current, ...languages }));
        }
        if (parsed.codingDrafts && typeof parsed.codingDrafts === 'object' && !Array.isArray(parsed.codingDrafts)) {
          const drafts: Record<string, Partial<Record<CodingLanguage, string>>> = {};
          for (const [id, value] of Object.entries(parsed.codingDrafts)) {
            if (!codingQuestionIds.has(id) || typeof value !== 'object' || value === null || Array.isArray(value)) continue;
            const question = interviewQuestions.find((candidate) => candidate.id === id);
            if (!question) continue;
            const questionDrafts: Partial<Record<CodingLanguage, string>> = {};
            for (const [language, code] of Object.entries(value)) {
              if (
                isCodingLanguage(language)
                && getCodingLanguages(question).includes(language)
                && typeof code === 'string'
              ) {
                questionDrafts[language] = code;
              }
            }
            drafts[id] = questionDrafts;
          }
          setCodingDrafts(drafts);
        }
      } catch {
        window.localStorage.removeItem('code-quest:coding-practice');
      }
    }
    setCodingPracticeLoaded(true);
  }, []);

  useEffect(() => {
    if (codingPracticeLoaded) {
      window.localStorage.setItem('code-quest:coding-practice', JSON.stringify({
        savedChallenges,
        elapsedByChallenge,
        submissionHistory,
        interviewAnswers,
        interviewResults,
        selectedLanguages,
        codingDrafts,
      }));
    }
  }, [codingPracticeLoaded, savedChallenges, elapsedByChallenge, submissionHistory, interviewAnswers, interviewResults, selectedLanguages, codingDrafts]);

  useEffect(() => {
    if (!activeTimerId) return;

    const interval = window.setInterval(() => {
      setElapsedByChallenge((previous) => ({
        ...previous,
        [activeTimerId]: (previous[activeTimerId] ?? 0) + 1,
      }));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [activeTimerId]);

  useEffect(() => {
    fetch('/api/leaderboard')
      .then((res) => res.json())
      .then((data) => setLeaderboard(data.leaderboard ?? []))
      .catch(() => setLeaderboard([]));

    fetch('/api/status')
      .then((res) => res.json())
      .then((data) => setApiStatus(data.status === 'online' ? 'edge online' : 'degraded'))
      .catch(() => setApiStatus('unavailable'));

    fetch('/api/study?owner=Byte%20Knight')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.journal)) setJournalEntries(data.journal);
        if (Array.isArray(data.sessions)) setStudySessions(data.sessions);
        setStudyShared(Boolean(data.shared));
      })
      .catch(() => setStudyStatus('Study history is temporarily unavailable.'));
  }, []);

  return (
    <main className="page-shell">
      <nav className="top-nav" aria-label="Primary navigation">
        <Link href="/" className="brand-mark"><span className="brand-orb">CQ</span> Code Quest</Link>
        <div className="nav-links">
          <a href="#missions">Missions</a>
          <Link href="/quests">Quest board</Link>
          <Link href="/reviews">Peer reviews</Link>
          <Link href="/collaborate">Collaborate</Link>
          <span className="profile-pill"><span className="online-dot" /> Byte Knight</span>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">LEVEL UP YOUR BRAIN</p>
          <h1>Code Quest Academy</h1>
          <p className="subtitle">
            Learn computer science through quests, boss fights, and absurdly satisfying pixel-powered challenges.
          </p>

          <div className="cta-row">
            <Link href="/quests" className="primary button-link">
              Start Quest
            </Link>
            <a href="#missions" className="secondary button-link">
              View syllabus
            </a>
          </div>

          <div className="stats">
            <div>
              <strong>24k+</strong>
              <span>students</span>
            </div>
            <div>
              <strong>82%</strong>
              <span>retention</span>
            </div>
            <div>
              <strong>3x</strong>
              <span>more fun</span>
            </div>
          </div>
        </div>

        <div className="hero-panel">
          <div className="avatar-card">
            <div className="avatar-badge">LVL 14 <span>• ON A ROLL</span></div>
            <div className="avatar-coin">◉</div>
            <h3>Player: Byte Knight</h3>
            <ul>
              <li><span>XP earned</span><strong>{12_450 + completedQuests.length * 120}</strong></li>
              <li><span>Streak</span><strong>9 days</strong></li>
              <li><span>Guild</span><strong>Logic Legends</strong></li>
            </ul>
            <div className="level-progress"><span style={{ width: `${Math.min(100, 42 + completedQuests.length * 8)}%` }} /></div>
            <small className="progress-caption">{completedQuests.length} quests cleared this cycle</small>
            <button className="share-progress" onClick={shareProgress}>Share progress <span>↗</span></button>
            {shareStatus && <small className="share-status" role="status">{shareStatus}</small>}
          </div>
        </div>
      </section>

      <section className="command-bar" aria-label="Your learning progress">
        <div className="command-label"><span className="pulse-dot" /> DAILY RUN <strong>{new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' }).format(new Date())}</strong></div>
        <div className="command-stat"><span>Cycle progress</span><strong>{completedQuests.length}/12 quests</strong></div>
        <div className="command-stat"><span>API layer</span><strong className="service-status">{apiStatus}</strong></div>
        <div className="command-stat"><span>Next reward</span><strong>+500 XP <small>at 12 quests</small></strong></div>
        <Link href="/quests" className="command-action">Resume run <span>→</span></Link>
      </section>

      <section className="signal-console" aria-label="Adaptive learning signal">
        <div className="signal-orbit" aria-hidden="true"><span>{readiness}%</span><small>READY</small></div>
        <div className="signal-copy">
          <p className="eyebrow">SIGNAL SCAN / PERSONALIZED</p>
          <p className="signal-label">{currentSignal.label}</p>
          <h2>{currentSignal.title}</h2>
          <p>{currentSignal.detail}</p>
          <Link href={currentSignal.href} className="signal-action">{currentSignal.action} <span>↗</span></Link>
        </div>
        <button className="scan-button" onClick={() => setSignalIndex((index) => (index + 1) % signalStates.length)} aria-label="Scan for another learning signal">
          <span>↻</span> Scan again
        </button>
      </section>

      <section className="learning-strip">
        {concepts.map((concept) => (
          <span key={concept} className="chip">{concept}</span>
        ))}
      </section>

      <section className="career-paths" aria-labelledby="career-paths-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">CAREER GUIDE</p>
            <h2 id="career-paths-title">What skills to build for each path</h2>
          </div>
          <Link href="/quests" className="text-link">Start with the basics →</Link>
        </div>
        <p className="learning-paths-intro">Choose a path based on the kind of work you want to do, then build the fundamentals and product habits that make you effective in real teams.</p>
        <div className="career-path-grid">
          {careerPaths.map((path) => (
            <article key={path.title} className="career-path-card">
              <span className="career-focus">{path.focus}</span>
              <h3>{path.title}</h3>
              <p>{path.description}</p>
              <ul className="career-skills-list">
                {path.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
              <Link href={{ pathname: '/quests', query: { category: path.category } }} className="career-path-link">
                Practice {path.category} <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="learning-paths" aria-labelledby="learning-paths-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">GUIDED PROGRESSION</p>
            <h2 id="learning-paths-title">Learning paths</h2>
          </div>
          <Link href="/quests" className="text-link">Browse all modules →</Link>
        </div>
        <p className="learning-paths-intro">Follow a sequence from foundations to applied skills. Each module opens practice for its topic.</p>
        <div className="learning-path-grid">
          {learningPaths.map((path) => (
            <article key={path.title} className="learning-path-card">
              <div className="path-heading">
                <span className="path-level">{path.level}</span>
                <span className="path-module-count">{path.modules.length} modules</span>
              </div>
              <h3>{path.title}</h3>
              <p>{path.description}</p>
              <ol className="path-module-list">
                {path.modules.map((module, index) => (
                  <li key={module.category}>
                    <span className="path-step">{String(index + 1).padStart(2, '0')}</span>
                    <div className="path-module-copy">
                      <strong>{module.title}</strong>
                      <small>{module.skill}</small>
                    </div>
                    <Link
                      href={{ pathname: '/quests', query: { category: module.category } }}
                      aria-label={`Start ${module.title} module`}
                    >
                      →
                    </Link>
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </section>

      <section className="industry-pulse" aria-labelledby="industry-pulse-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">INDUSTRY PULSE · MONTHLY REFRESH</p>
            <h2 id="industry-pulse-title">Skills for what’s next</h2>
          </div>
          <span className="pulse-updated">Reviewed November 2026</span>
        </div>
        <p className="learning-paths-intro">A regularly reviewed snapshot of technologies shaping modern software teams, paired with a place to start learning.</p>
        <div className="industry-trend-grid">
          {industryTrends.map((trend) => (
            <article key={trend.title} className="industry-trend-card">
              <span className="trend-tag">{trend.tag}</span>
              <h3>{trend.title}</h3>
              <p>{trend.detail}</p>
              <Link href={{ pathname: '/quests', query: { category: trend.category } }}>
                Explore related practice <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="study-coach" aria-label="Adaptive study coach">
        <div>
          <p className="eyebrow">ADAPTIVE STUDY COACH</p>
          <h3>Current focus: {studyCoach.focus}</h3>
        </div>
        <p>{studyCoach.note}</p>
      </section>

      <section className="study-tools" aria-label="Daily study goal and weekly activity">
        <article className="study-tool-card">
          <div className="study-tool-heading">
            <div>
              <p className="eyebrow">DAILY TARGET</p>
              <h3>Your study goal</h3>
            </div>
            <div className="goal-stepper" aria-label="Set daily quest goal">
              <button
                type="button"
                onClick={() => setDailyGoal((goal) => Math.max(1, goal - 1))}
                disabled={dailyGoal <= 1}
                aria-label="Decrease daily quest goal"
              >−</button>
              <strong>{dailyGoal}</strong>
              <button
                type="button"
                onClick={() => setDailyGoal((goal) => Math.min(10, goal + 1))}
                disabled={dailyGoal >= 10}
                aria-label="Increase daily quest goal"
              >+</button>
            </div>
          </div>
          <p className="study-tool-description">Choose how many quests you want to clear each day.</p>
          <div
            className="daily-goal-meter"
            role="progressbar"
            aria-label="Daily quest goal progress"
            aria-valuenow={Math.min(todayQuestCount, dailyGoal)}
            aria-valuemin={0}
            aria-valuemax={dailyGoal}
          >
            <span style={{ width: `${dailyGoalProgress}%` }} />
          </div>
          <div className="daily-goal-caption" aria-live="polite">
            <strong>{todayQuestCount} / {dailyGoal} quests</strong>
            <span>{todayQuestCount >= dailyGoal ? 'Goal complete!' : `${dailyGoal - todayQuestCount} to go`}</span>
          </div>
          <Link href="/quests" className="study-tool-link">Continue studying <span>→</span></Link>
        </article>

        <article className="study-tool-card">
          <div className="study-tool-heading">
            <div>
              <p className="eyebrow">LAST 7 DAYS</p>
              <h3>Study streak</h3>
            </div>
            <span className="streak-count">{studyStreak} {studyStreak === 1 ? 'day' : 'days'}</span>
          </div>
          <p className="study-tool-description">Answer a quest correctly to keep your momentum going.</p>
          <div className="activity-week" aria-label="Quest activity over the last seven days">
            {weeklyActivity.map((day) => (
              <div
                key={day.dateKey}
                className={`activity-day ${day.count > 0 ? 'active' : ''} ${day.dateKey === todayKey ? 'today' : ''}`}
                title={`${day.title}: ${day.count} ${day.count === 1 ? 'quest' : 'quests'}`}
                aria-label={`${day.title}: ${day.count} ${day.count === 1 ? 'quest' : 'quests'}`}
                aria-current={day.dateKey === todayKey ? 'date' : undefined}
              >
                <span>{day.label}</span>
                <strong>{day.count || '·'}</strong>
              </div>
            ))}
          </div>
          <p className="activity-caption">{todayQuestCount} {todayQuestCount === 1 ? 'quest' : 'quests'} completed today</p>
        </article>
      </section>

      <section className="server-study-grid" aria-label="Server-persisted study tools">
        <motion.article
          className="server-study-card"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <div className="panel-header">
            <div>
              <p className="eyebrow">STUDY JOURNAL</p>
              <h3>Capture a learning note</h3>
            </div>
            <span className="panel-badge">{studyShared ? 'Cloud synced' : 'Server saved'}</span>
          </div>

          <form className="journal-form" onSubmit={saveJournalEntry}>
            <label>
              Title
              <input
                value={journalTitle}
                onChange={(event) => setJournalTitle(event.target.value)}
                minLength={3}
                maxLength={80}
                placeholder="What did you learn?"
                required
              />
            </label>
            <label>
              Reflection
              <textarea
                value={journalBody}
                onChange={(event) => setJournalBody(event.target.value)}
                minLength={10}
                maxLength={2000}
                placeholder="Record the key insight, mistake, or question to revisit."
                required
              />
            </label>
            <button type="submit" disabled={journalTitle.trim().length < 3 || journalBody.trim().length < 10}>
              Save journal entry
            </button>
          </form>

          <div className="journal-history" aria-label="Recent journal entries">
            {journalEntries.length === 0 ? (
              <p className="study-empty">Your saved reflections will appear here.</p>
            ) : journalEntries.slice(0, 3).map((entry) => (
              <article key={entry.id}>
                <div>
                  <strong>{entry.title}</strong>
                  <time dateTime={entry.createdAt}>{new Date(entry.createdAt).toLocaleDateString()}</time>
                </div>
                <p>{entry.body}</p>
              </article>
            ))}
          </div>
        </motion.article>

        <motion.article
          className="server-study-card"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: 'easeOut' }}
        >
          <div className="panel-header">
            <div>
              <p className="eyebrow">FOCUS SESSION</p>
              <h3>Run a timed study block</h3>
            </div>
            <span className="panel-badge panel-badge-alt">
              {studySessions.reduce((total, session) => total + session.durationMinutes, 0)} min logged
            </span>
          </div>

          <div className="session-controls">
            <label>
              Focus
              <input
                value={studyFocus}
                onChange={(event) => setStudyFocus(event.target.value)}
                maxLength={80}
              />
            </label>
            <label>
              Length
              <select
                value={sessionMinutes}
                onChange={(event) => {
                  const minutes = Number(event.target.value);
                  setSessionMinutes(minutes);
                  resetStudyTimer(minutes);
                }}
              >
                {[15, 25, 50].map((minutes) => (
                  <option key={minutes} value={minutes}>{minutes} minutes</option>
                ))}
              </select>
            </label>
          </div>

          <div className={`session-clock ${sessionRunning ? 'running' : ''}`} aria-live="polite">
            <strong>{String(Math.floor(sessionSeconds / 60)).padStart(2, '0')}:{String(sessionSeconds % 60).padStart(2, '0')}</strong>
            <span>{sessionRunning ? 'Focus in progress' : sessionSeconds === 0 ? 'Session complete' : 'Ready to focus'}</span>
          </div>

          <div className="session-actions">
            <button type="button" onClick={() => setSessionRunning((running) => !running)} disabled={sessionSeconds === 0}>
              {sessionRunning ? 'Pause' : 'Start'}
            </button>
            <button type="button" className="light-button" onClick={() => resetStudyTimer()}>Reset</button>
            <button type="button" className="light-button" onClick={saveStudySession} disabled={studyFocus.trim().length < 2}>
              Finish &amp; save
            </button>
          </div>

          {studySessions.length > 0 && (
            <div className="session-history" aria-label="Recent study sessions">
              {studySessions.slice(0, 3).map((session) => (
                <div key={session.id}>
                  <strong>{session.focus}</strong>
                  <span>{session.durationMinutes} min · {new Date(session.completedAt).toLocaleDateString()}</span>
                </div>
              ))}
            </div>
          )}
        </motion.article>
      </section>

      {studyStatus && <p className="study-status" role="status">{studyStatus}</p>}

      <section className="feature-grid" aria-label="Progress and habit features">
        <motion.article
          className="feature-panel"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <div className="panel-header">
            <div>
              <p className="eyebrow">SKILL MAP</p>
              <h3>Mastery radar</h3>
            </div>
            <span className="panel-badge">+12% this week</span>
          </div>

          <div className="mastery-list">
            {[
              { label: 'Algorithms', tone: 'cyan', categories: ['Data Structures', 'AI', 'Machine Learning', 'Data Mining'] },
              { label: 'Databases', tone: 'violet', categories: ['DBMS', 'SQL'] },
              { label: 'Systems', tone: 'gold', categories: ['System Design', 'Distributed Systems', 'Operating Systems', 'Computer Networking', 'Computer Architecture', 'Cloud Computing', 'DevOps', 'Platform Engineering'] },
              { label: 'Security', tone: 'lime', categories: ['Security Operations', 'Cybersecurity', 'Cryptography'] },
            ].map((skill) => {
              const matchingQuests = questCatalog.filter((quest) => skill.categories.includes(quest.category));
              const completedInSkill = matchingQuests.filter((quest) => completedQuests.includes(quest.id)).length;
              const value = matchingQuests.length > 0
                ? Math.round((completedInSkill / matchingQuests.length) * 100)
                : 0;

              return (
              <div key={skill.label} className="mastery-row">
                <div className="mastery-meta">
                  <span>{skill.label}</span>
                  <strong>{value}%</strong>
                </div>
                <div className="progress-bar">
                  <motion.span
                    className={`progress-fill ${skill.tone}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${value}%` }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                  />
                </div>
              </div>
              );
            })}
          </div>
        </motion.article>

        <motion.article
          className="feature-panel"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
        >
          <div className="panel-header">
            <div>
              <p className="eyebrow">STREAK ENGINE</p>
              <h3>Weekly momentum</h3>
            </div>
            <span className="panel-badge panel-badge-alt">Goal: 5/5</span>
          </div>

          <div className="habit-list">
            {habitBoard.map((habit) => (
              <div key={habit.label} className="habit-row">
                <div className="habit-topline">
                  <span>{habit.label}</span>
                  <strong>{habit.value}/{habit.total}</strong>
                </div>
                <div className="progress-bar compact">
                  <motion.span
                    className="progress-fill lime"
                    initial={{ width: 0 }}
                    animate={{ width: `${(habit.value / habit.total) * 100}%` }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                  />
                </div>
                <small>{habit.note}</small>
              </div>
            ))}
          </div>
        </motion.article>

        <motion.article
          className="feature-panel focus-plan-panel"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: 'easeOut' }}
        >
          <div className="panel-header">
            <div>
              <p className="eyebrow">FOCUS PLAN</p>
              <h3>Daily sprint board</h3>
            </div>
            <span className="panel-badge">{focusTasks.filter((task) => task.done).length}/{focusTasks.length}</span>
          </div>

          <div className="focus-plan">
            <div className="focus-input-row">
              <input
                type="text"
                value={newFocusTask}
                onChange={(event) => setNewFocusTask(event.target.value)}
                placeholder="Add a focus block"
                aria-label="Add a focus block"
              />
              <button type="button" onClick={addFocusTask}>Add</button>
            </div>

            <div className="task-list">
              {focusTasks.map((task) => (
                <label key={task.id} className={`task-item ${task.done ? 'done' : ''}`}>
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() => toggleFocusTask(task.id)}
                    aria-label={`Toggle ${task.text}`}
                  />
                  <span>{task.text}</span>
                </label>
              ))}
            </div>
          </div>
        </motion.article>

        <motion.article
          className="feature-panel"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16, ease: 'easeOut' }}
        >
          <div className="panel-header">
            <div>
              <p className="eyebrow">REVIEW DRILL</p>
              <h3>Quick concept check</h3>
            </div>
            <span className="panel-badge panel-badge-alt">Flashcard</span>
          </div>

          <div className="flashcard-container">
            <div
              className="flashcard"
              onClick={() => setFlashcardFlipped((prev) => !prev)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setFlashcardFlipped((prev) => !prev);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label="Flip flashcard"
            >
              <span className="flashcard-side-label">{flashcardFlipped ? 'Answer' : 'Prompt'}</span>
              <h4>{flashcardFlipped ? currentFlashcard.answer : currentFlashcard.prompt}</h4>
              <p>{flashcardFlipped ? currentFlashcard.hint : 'Tap to reveal the answer and reinforce the takeaway.'}</p>
            </div>

            <div className="flashcard-actions">
              <button type="button" onClick={() => setFlashcardFlipped((prev) => !prev)}>Flip</button>
              <button type="button" className="light-button" onClick={() => { setFlashcardFlipped(false); setFlashcardIndex((prev) => (prev + 1) % studyFlashcards.length); }}>Next</button>
            </div>
          </div>
        </motion.article>
      </section>

      <section className="achievement-panel" aria-label="Achievements and milestone rewards">
        <div className="panel-header">
          <div>
            <p className="eyebrow">ACHIEVEMENTS</p>
            <h3>Milestone vault</h3>
          </div>
          <span className="panel-badge panel-badge-alt">{Math.min(4, completedQuests.length + 1)} unlocked</span>
        </div>

        <div className="achievement-list">
          {[
            { title: 'First Win', unlocked: completedQuests.length >= 1, detail: 'Clear your first quest' },
            { title: 'Momentum Builder', unlocked: completedQuests.length >= 3, detail: 'Complete 3 consecutive challenge sets' },
            { title: 'Systems Scout', unlocked: completedQuests.length >= 6, detail: 'Earn a systems-focused streak' },
            { title: 'Interview Ready', unlocked: completedQuests.length >= 9, detail: 'Finish 9 missions and review the lab' },
          ].map((achievement) => (
            <div key={achievement.title} className={`achievement-item ${achievement.unlocked ? 'active' : ''}`}>
              <span className="achievement-icon">{achievement.unlocked ? '✓' : '★'}</span>
              <div>
                <strong>{achievement.title}</strong>
                <small>{achievement.detail}</small>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="missions" className="missions">
        <div className="section-heading">
          <div>
            <p className="eyebrow">ACTIVE MISSIONS</p>
            <h2>Pick your next challenge</h2>
          </div>
          <Link href="/quests" className="text-link">View all missions →</Link>
        </div>

        <div className="mission-grid">
          {missions.map((mission) => (
            <article key={mission.title} className="mission-card">
              <div className="mission-topline">
                <span className="difficulty">{mission.difficulty}</span>
                <span className="xp">+{mission.xp} XP</span>
              </div>
              <h3>{mission.title}</h3>
              <p>{mission.description}</p>
              <div className="mission-meta"><span>▰ 3 checkpoints</span><span>◷ 8 min</span></div>
              <Link
                href={{
                  pathname: '/quests',
                  query: { category: mission.category },
                }}
                className="mission-button"
              >
                Enter mission
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="feature-summary-strip" aria-label="Coding practice features">
        <div className="summary-pill">
          <span className="summary-kicker">Practice time</span>
          <strong>{formatDuration(Object.values(elapsedByChallenge).reduce((total, seconds) => total + seconds, 0))}</strong>
        </div>
        <div className="summary-pill">
          <span className="summary-kicker">Saved</span>
          <strong>{Object.values(savedChallenges).filter(Boolean).length} challenges</strong>
        </div>
        <div className="summary-pill">
          <span className="summary-kicker">Submissions</span>
          <strong>{submissionHistory.length} attempts</strong>
        </div>
        <div className="summary-pill">
          <span className="summary-kicker">Hints</span>
          <strong>{Object.values(showHints).filter(Boolean).length} opened</strong>
        </div>
      </section>

      <section id="interview-lab" className="interview-lab">
        <div className="section-heading">
          <div>
            <p className="eyebrow">INTERVIEW LAB</p>
            <h2>Answer the question, then grade your response</h2>
          </div>
          <span className="panel-badge panel-badge-alt">{interviewQuestions.length} skill drills</span>
        </div>
        <p className="interview-intro">Practice interview explanations and solve coding challenges in a syntax-aware editor. Coding submissions are run against automated test cases.</p>
        <div className="interview-progress" aria-live="polite">
          <strong>{reviewedInterviewCount}/{interviewQuestions.length}</strong>
          <span>prompts reviewed</span>
          <span className="interview-progress-track" aria-hidden="true">
            <span style={{ width: `${(reviewedInterviewCount / interviewQuestions.length) * 100}%` }} />
          </span>
          <small>Drafts save automatically on this device.</small>
        </div>
        <div className="problem-filters" aria-label="Filter coding problems">
          <label className="problem-search">
            <span>Search prompts</span>
            <input
              type="search"
              value={interviewSearch}
              onChange={(event) => setInterviewSearch(event.target.value)}
              placeholder="Try BFS, genetic algorithms, or graphs..."
            />
          </label>
          <label>
            <span>Difficulty</span>
            <select value={selectedDifficulty} onChange={(event) => setSelectedDifficulty(event.target.value)}>
              <option>All difficulties</option>
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
              <option>Practice</option>
            </select>
          </label>
          <label>
            <span>Topic</span>
            <select value={selectedTopic} onChange={(event) => setSelectedTopic(event.target.value)}>
              <option>All topics</option>
              {challengeTopics.map((topic) => <option key={topic}>{topic}</option>)}
            </select>
          </label>
          <button type="button" className={`saved-filter ${savedOnly ? 'active' : ''}`} onClick={() => setSavedOnly((current) => !current)}>
            {savedOnly ? 'Showing saved' : 'Saved only'} ({Object.values(savedChallenges).filter(Boolean).length})
          </button>
          <button type="button" className={`saved-filter ${needsReviewOnly ? 'active' : ''}`} onClick={() => setNeedsReviewOnly((current) => !current)}>
            {needsReviewOnly ? 'Needs review' : 'Not reviewed'} ({interviewQuestions.length - reviewedInterviewCount})
          </button>
          <button type="button" className="saved-filter random-prompt" onClick={focusRandomPrompt} disabled={filteredInterviewQuestions.length === 0}>
            Pick random prompt
          </button>
          <span className="filter-count">Showing {filteredInterviewQuestions.length} of {interviewQuestions.length} prompts</span>
        </div>
        <div className="interview-grid">
          {filteredInterviewQuestions.length === 0 && (
            <p className="empty-problems">No prompts match these filters. Try another search, difficulty, or topic.</p>
          )}
          {filteredInterviewQuestions.map(({ question: interview, index, codingNumber }) => {
            const result = interviewResults[interview.id];
            const editorLanguage = selectedLanguages[interview.id] ?? interview.language ?? 'JavaScript';
            const answer = interviewAnswers[interview.id] ?? getStarterCode(interview, editorLanguage);
            const availableLanguages = getCodingLanguages(interview);
            const starterCode = getStarterCode(interview, editorLanguage);
            const questionSubmissions = submissionHistory.filter((submission) => submission.id === interview.id);
            const isCodingChallenge = Boolean(interview.language);
            const hasSubmittedResult = isCodingChallenge
              ? questionSubmissions.length > 0
              : Boolean(answer.trim()) && Boolean(result);

            return (
              <article id={`interview-${interview.id}`} key={interview.id} className="interview-question-card">
                <div className="leetcode-header">
                  <div className="leetcode-title-group">
                    <span className={`leetcode-badge ${interview.difficulty?.toLowerCase() ?? 'practice'}`}>{interview.difficulty ?? 'Practice'}</span>
                    <strong>{interview.language ? `Problem ${codingNumber}` : 'Concept prompt'}</strong>
                  </div>
                  <div className="leetcode-meta">
                    <span className="acceptance-pill">{interview.acceptance ?? 'Top 90%'}</span>
                    <button type="button" className="mini-toggle" onClick={() => toggleSavedChallenge(interview.id)}>
                      {savedChallenges[interview.id] ? 'Saved' : 'Save'}
                    </button>
                  </div>
                </div>

                <div className="interview-question-header">
                  <span className="interview-number">
                    {String(isCodingChallenge ? codingNumber : index + 1).padStart(2, '0')}
                  </span>
                  <div className="interview-heading">
                    <small>{interview.language ? `${editorLanguage} · CODING CHALLENGE` : interview.mission}</small>
                    <strong>{interview.question}</strong>
                  </div>
                </div>

                {interview.tags && (
                  <div className="tag-row">
                    {interview.tags.map((tag) => (
                      <span key={tag} className="tag-pill">{tag}</span>
                    ))}
                  </div>
                )}

                {interview.hint && (
                  <div className={`hint-panel ${showHints[interview.id] ? 'open' : ''}`}>
                    <button type="button" className="hint-toggle" onClick={() => toggleHint(interview.id)}>
                      {showHints[interview.id] ? 'Hide hint' : 'Show hint'}
                    </button>
                    {showHints[interview.id] && <p>{interview.hint}</p>}
                  </div>
                )}

                {interview.starterCode && interview.examples && (
                  <div className="interview-coding-prompt">
                    <div className="interview-starter">
                      <strong>Starter code · {editorLanguage}</strong>
                      <pre><code>{starterCode}</code></pre>
                    </div>
                    <div className="interview-examples">
                      <strong>Sample cases</strong>
                      {interview.examples.map((example) => (
                        <div key={example.input}>
                          <code>{example.input}</code>
                          <span aria-hidden="true">→</span>
                          <code>{example.output}</code>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {interview.language
                  ? <>
                      <label className="interview-language-control">
                        <span>Editor language</span>
                        <select
                          value={editorLanguage}
                          onChange={(event) => {
                            if (isCodingLanguage(event.target.value) && availableLanguages.includes(event.target.value)) {
                              changeCodingLanguage(interview, event.target.value);
                            }
                          }}
                          aria-label={`Editor language for ${interview.question}`}
                        >
                          {availableLanguages.map((language) => <option key={language} value={language}>{language}</option>)}
                        </select>
                        <small>Your starter code and draft follow the selected language. Drafts are saved separately for each language.</small>
                      </label>
                      <CodeEditor
                        language={editorLanguage}
                        value={answer}
                        onChange={(value) => {
                          setInterviewAnswers((previous) => ({ ...previous, [interview.id]: value }));
                          setCodingDrafts((previous) => ({
                            ...previous,
                            [interview.id]: { ...previous[interview.id], [editorLanguage]: value },
                          }));
                        }}
                      />
                      <label className="execution-stdin">
                        <span>Standard input <small>(optional)</small></span>
                        <textarea
                          value={executionInputs[interview.id] ?? ''}
                          onChange={(event) => setExecutionInputs((previous) => ({
                            ...previous,
                            [interview.id]: event.target.value,
                          }))}
                          rows={3}
                          placeholder="Input passed to your program"
                          aria-label={`Standard input for ${interview.question}`}
                        />
                      </label>
                    </>
                  : <textarea
                      className="interview-response"
                      value={answer}
                      onChange={(event) => setInterviewAnswers((prev) => ({ ...prev, [interview.id]: event.target.value }))}
                      placeholder="Type your answer here..."
                      aria-label={`${interview.mission} interview response`}
                      rows={5}
                    />}

                <div className="interview-actions">
                  {isCodingChallenge ? (
                    <>
                      {editorLanguage !== 'HTML' && editorLanguage !== 'CSS' && (
                        <button
                          type="button"
                          className="interview-action-button"
                          onClick={() => runChallengeCode(interview, editorLanguage, answer)}
                          disabled={!answer.trim() || Boolean(runningChallenges[interview.id])}
                        >
                          {runningChallenges[interview.id] ? 'Running…' : 'Run code'}
                        </button>
                      )}
                      <button
                        type="button"
                        className="interview-action-button"
                        onClick={() => submitChallengeForReview(interview)}
                        disabled={!isMeaningfulCodingAnswer(interview, answer, editorLanguage)}
                      >
                        Submit
                      </button>
                      <div className="challenge-timer" role="group" aria-label={`${editorLanguage} challenge timer`}>
                        <span aria-live="off">{formatDuration(elapsedByChallenge[interview.id] ?? 0)}</span>
                        {activeTimerId === interview.id ? (
                          <button type="button" onClick={() => setActiveTimerId(null)}>Pause</button>
                        ) : (
                          <button type="button" onClick={() => setActiveTimerId(interview.id)}>Start timer</button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setActiveTimerId((activeId) => activeId === interview.id ? null : activeId);
                            setElapsedByChallenge((previous) => ({ ...previous, [interview.id]: 0 }));
                          }}
                        >
                          Reset
                        </button>
                      </div>
                    </>
                  ) : (
                    <button
                      type="button"
                      className="interview-action-button"
                      onClick={() => handleInterviewEvaluation(interview)}
                      disabled={!answer.trim()}
                    >
                      Evaluate answer
                    </button>
                  )}
                  <button
                    type="button"
                    className="interview-action-button secondary"
                    onClick={() => {
                      setInterviewAnswers((prev) => ({ ...prev, [interview.id]: '' }));
                      if (isCodingChallenge) {
                        setCodingDrafts((previous) => ({
                          ...previous,
                          [interview.id]: { ...previous[interview.id], [editorLanguage]: '' },
                        }));
                      }
                      setInterviewResults((prev) => {
                        const next = { ...prev };
                        delete next[interview.id];
                        return next;
                      });
                    }}
                  >
                    Clear
                  </button>
                </div>

                {isCodingChallenge && (executionResults[interview.id] || executionErrors[interview.id]) && (
                  <section className="execution-output" aria-live="polite" aria-label="Code execution result">
                    <div className="execution-output-heading">
                      <strong>{executionErrors[interview.id] ? 'Execution error' : executionResults[interview.id].status}</strong>
                      {executionResults[interview.id]?.time && <span>{executionResults[interview.id].time}s</span>}
                      {executionResults[interview.id]?.memory !== null
                        && executionResults[interview.id]?.memory !== undefined
                        && <span>{executionResults[interview.id].memory} KB</span>}
                    </div>
                    {executionErrors[interview.id] ? (
                      <pre>{executionErrors[interview.id]}</pre>
                    ) : (
                      <pre>{[
                        executionResults[interview.id].stdout,
                        executionResults[interview.id].stderr,
                        executionResults[interview.id].compileOutput,
                      ].filter(Boolean).join('\n') || '(No output)'}</pre>
                    )}
                  </section>
                )}

                {isCodingChallenge && questionSubmissions.length > 0 && (
                  <details className="submission-history">
                    <summary>Submission history ({questionSubmissions.length})</summary>
                    <ol>
                      {questionSubmissions.slice(0, 5).map((submission, submissionIndex) => (
                        <li key={`${submission.submittedAt}-${submissionIndex}`}>
                          <span>{submission.submittedAt.slice(0, 16).replace('T', ' ')} UTC</span>
                          <strong>{submission.score}% judged</strong>
                          <small>{formatDuration(submission.elapsedSeconds)} elapsed</small>
                          <pre><code>{submission.code}</code></pre>
                        </li>
                      ))}
                    </ol>
                  </details>
                )}

                {result && hasSubmittedResult && (
                  <div className={`interview-result ${result.score >= 80 ? 'success' : result.score >= 60 ? 'warning' : 'error'}`}>
                    <div className="interview-score-row">
                      <strong>{result.score}%</strong>
                      <span>{result.label}</span>
                    </div>
                    <p>{result.feedback}</p>
                    <div className="optimal-answer">
                      <strong>{interview.language ? 'Reference solution' : 'Most optimal answer'}</strong>
                      {interview.language
                        ? <>
                            <pre className="interview-reference-code"><code>{result.answer}</code></pre>
                            {interview.complexity && (
                              <div className="complexity-summary" aria-label="Reference solution complexity">
                                <strong>Complexity</strong>
                                <span>Time: {interview.complexity.time}</span>
                                <span>Space: {interview.complexity.space}</span>
                                <small>{interview.complexity.notes}</small>
                              </div>
                            )}
                          </>
                        : <p>{result.answer}</p>}
                    </div>
                  </div>
                )}

                <ul className="interview-checklist">
                  {interview.checklist.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      <section className="daily-challenge">
        <div className="daily-art"><span>DAILY</span><strong>⚡</strong><small>RUN 09</small></div>
        <div className="daily-copy">
          <p className="eyebrow">LIMITED-TIME CHALLENGE</p>
          <h2>The Cache is Lava</h2>
          <p>Architect a caching strategy before latency melts your service. Three scenarios. One clean design.</p>
          <div className="daily-rewards"><span>+350 XP</span><span>Rare badge</span><span>Ends in 08:42:16</span></div>
        </div>
        <Link href="/quests?mode=daily" className="primary button-link">Take the challenge</Link>
      </section>

      <section className="leaderboard-panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">HALL OF FAME</p>
            <h2>Global leaderboard</h2>
          </div>
          <div className="leaderboard-actions">
            <button type="button" className="leaderboard-save" onClick={saveLeaderboardScore}>Save my score</button>
            {leaderboardStatus && <small role="status">{leaderboardStatus}</small>}
          </div>
        </div>

        <div className="leaderboard-list">
          {leaderboard.map((entry, index) => (
            <div key={`${entry.name}-${index}`} className="leaderboard-row">
              <span className="leaderboard-rank">#{index + 1}</span>
              <div className="leaderboard-name-wrap">
                <strong>{entry.name}</strong>
                <small>{entry.badge}</small>
              </div>
              <span className="leaderboard-xp">{entry.xp} XP</span>
              <span className="leaderboard-streak">{entry.streak} day streak</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
