import 'dotenv/config';
import { prisma, pool } from '../src/config/db.js';
import type { Difficulty } from '../generated/prisma/client.js';

const subjectsData = [
  { name: 'DSA', slug: 'dsa', description: 'Arrays, Trees, Graphs, Dynamic Programming, and Complexity Analysis' },
  { name: 'System Design', slug: 'system-design', description: 'Scalability, Caching, Sharding, Load Balancing, and Microservices' },
  { name: 'DBMS', slug: 'dbms', description: 'SQL, Normalization, Indexing, ACID Transactions, and Concurrency' },
  { name: 'Operating Systems', slug: 'operating-systems', description: 'Processes, Threads, Deadlocks, Scheduling, and Virtual Memory' },
  { name: 'Computer Networks', slug: 'computer-networks', description: 'TCP/IP, HTTP/HTTPS, DNS, OSI Model, and Load Balancers' },
  { name: 'OOP', slug: 'oop', description: 'SOLID Principles, Design Patterns, Inheritance, and Polymorphism' },
  { name: 'Behavioral & HR', slug: 'behavioral-hr', description: 'STAR Method, Leadership Principles, Conflict Resolution, and Culture Fit' },
];

const companiesData: Array<{
  name: string;
  slug: string;
  industry: string;
  description: string;
  hiringProcess: string;
  rolesOffered: string[];
  avgPackageRange: string;
  difficultyLevel: Difficulty;
  isFeatured: boolean;
}> = [
  {
    name: 'Google',
    slug: 'google',
    industry: 'Cloud & Search',
    description: 'Focuses heavily on algorithmic problem solving, optimal time/space complexity, and scalable system architecture.',
    hiringProcess: 'Online Assessment → 3 Technical DSA Rounds → Googleyness & Leadership Round',
    rolesOffered: ['Software Engineer (L3)', 'STEP / SWE Intern'],
    avgPackageRange: '30 - 55 LPA',
    difficultyLevel: 'HARD',
    isFeatured: true,
  },
  {
    name: 'Amazon',
    slug: 'amazon',
    industry: 'E-Commerce & Cloud',
    description: 'Evaluates DSA fundamentals, Low-Level Design, and strong alignment with Amazon Leadership Principles.',
    hiringProcess: 'Online Assessment + Work Style → 2 Technical Rounds → Bar Raiser Round',
    rolesOffered: ['SDE-1', 'SDE Intern', 'Cloud Support Associate'],
    avgPackageRange: '24 - 45 LPA',
    difficultyLevel: 'MEDIUM',
    isFeatured: true,
  },
  {
    name: 'Microsoft',
    slug: 'microsoft',
    industry: 'Enterprise Software & AI',
    description: 'Balanced assessment across DSA, Core CS (OS/DBMS), clean object-oriented coding, and collaborative design.',
    hiringProcess: 'Codility OA → 2 Technical Interviews → AA (As Appropriate) Round',
    rolesOffered: ['Software Engineer (L59/L60)', 'Explore / SWE Intern'],
    avgPackageRange: '26 - 48 LPA',
    difficultyLevel: 'MEDIUM',
    isFeatured: true,
  },
  {
    name: 'Flipkart',
    slug: 'flipkart',
    industry: 'E-Commerce',
    description: 'Known for practical machine coding rounds, high-throughput backend design, and problem solving.',
    hiringProcess: 'Online Coding → Machine Coding Round → Problem Solving & Design → Hiring Manager',
    rolesOffered: ['SDE-1', 'Backend Engineer'],
    avgPackageRange: '22 - 36 LPA',
    difficultyLevel: 'HARD',
    isFeatured: true,
  },
  {
    name: 'Goldman Sachs',
    slug: 'goldman-sachs',
    industry: 'FinTech & Investment Banking',
    description: 'Tests mathematical aptitude, data structures, concurrency, DBMS, and financial domain problem solving.',
    hiringProcess: 'Aptitude + Coding OA → 2-3 Technical Rounds → VP / HR Round',
    rolesOffered: ['Summer Analyst', 'Engineering Analyst'],
    avgPackageRange: '20 - 32 LPA',
    difficultyLevel: 'MEDIUM',
    isFeatured: true,
  },
  {
    name: 'TCS Digital / Prime',
    slug: 'tcs',
    industry: 'IT Services & Consulting',
    description: 'Campus placement staple emphasizing programming fundamentals, SQL/DBMS, OOP, and communication.',
    hiringProcess: 'TCS NQT (Aptitude + Coding) → Technical Interview → Managerial & HR Round',
    rolesOffered: ['Ninja', 'Digital', 'Prime'],
    avgPackageRange: '7 - 11.5 LPA',
    difficultyLevel: 'EASY',
    isFeatured: true,
  },
];

async function main() {
  console.log('Seeding PrepAI database...');

  const subjectMap: Record<string, string> = {};
  for (const s of subjectsData) {
    const record = await prisma.subject.upsert({
      where: { slug: s.slug },
      update: s,
      create: s,
    });
    subjectMap[s.slug] = record.id;
  }

  const companyMap: Record<string, string> = {};
  for (const c of companiesData) {
    const record = await prisma.company.upsert({
      where: { slug: c.slug },
      update: c,
      create: c,
    });
    companyMap[c.slug] = record.id;
  }

  const sampleQuestions: Array<{
    title: string;
    slug: string;
    prompt: string;
    hints: string;
    difficulty: Difficulty;
    subjectSlug: string;
    companySlugs: string[];
    referenceAnswer: string;
    evaluationCriteria: Array<{ name: string; weight: number; description: string }>;
  }> = [
    {
      title: 'Design a URL Shortener (TinyURL)',
      slug: 'design-url-shortener',
      prompt: 'Design a scalable URL shortening service like TinyURL. Discuss API design, database schema, short-code generation, caching, and handling high read-to-write ratios.',
      hints: 'Consider Base62 encoding, hash collisions, Redis caching, and 301 vs 302 redirects.',
      difficulty: 'MEDIUM',
      subjectSlug: 'system-design',
      companySlugs: ['google', 'amazon', 'flipkart'],
      referenceAnswer: 'A scalable URL shortener uses Base62 encoding over a distributed unique ID (Snowflake/KGS) or MD5 hash prefix with collision checks, a NoSQL/SQL store for mapping, Redis cache for 80/20 hot URLs, and 302 redirects for analytics.',
      evaluationCriteria: [
        { name: 'API & Data Model', weight: 25, description: 'Defines POST/GET endpoints and clean mapping schema' },
        { name: 'Key Generation', weight: 25, description: 'Explains Base62 / KGS / collision handling' },
        { name: 'Scalability & Caching', weight: 30, description: 'Covers read-heavy caching, sharding, and rate limiting' },
        { name: 'Trade-offs', weight: 20, description: 'Discusses 301 vs 302 redirects and analytics' },
      ],
    },
    {
      title: 'ACID Properties & Isolation Levels in DBMS',
      slug: 'acid-properties-isolation-levels',
      prompt: 'Explain ACID properties in relational databases and how different SQL isolation levels prevent dirty reads, non-repeatable reads, and phantom reads.',
      hints: 'Compare Read Uncommitted, Read Committed, Repeatable Read, and Serializable.',
      difficulty: 'EASY',
      subjectSlug: 'dbms',
      companySlugs: ['microsoft', 'goldman-sachs', 'tcs'],
      referenceAnswer: 'ACID stands for Atomicity, Consistency, Isolation, and Durability. Isolation levels trade concurrency for consistency: Read Committed prevents dirty reads, Repeatable Read prevents non-repeatable reads, and Serializable prevents phantom reads.',
      evaluationCriteria: [
        { name: 'ACID Definitions', weight: 40, description: 'Accurately defines all four ACID properties' },
        { name: 'Read Anomalies', weight: 30, description: 'Explains dirty, non-repeatable, and phantom reads' },
        { name: 'Isolation Levels', weight: 30, description: 'Maps SQL isolation levels to prevented anomalies' },
      ],
    },
    {
      title: 'LRU Cache Implementation',
      slug: 'lru-cache-implementation',
      prompt: 'Explain how to design and implement an LRU (Least Recently Used) Cache with O(1) time complexity for both get(key) and put(key, value) operations.',
      hints: 'Combine a HashMap with a Doubly Linked List.',
      difficulty: 'MEDIUM',
      subjectSlug: 'dsa',
      companySlugs: ['google', 'amazon', 'microsoft', 'flipkart'],
      referenceAnswer: 'Use a HashMap mapping keys to nodes in a Doubly Linked List. On get(), move the node to the head. On put(), insert at head or update and move to head; if capacity is exceeded, evict the tail node and delete its key from the HashMap.',
      evaluationCriteria: [
        { name: 'Data Structures', weight: 35, description: 'Identifies HashMap + Doubly Linked List' },
        { name: 'O(1) Operations', weight: 35, description: 'Explains get and put pointer updates in O(1)' },
        { name: 'Edge Cases', weight: 30, description: 'Handles capacity=1, existing key updates, and eviction' },
      ],
    },
  ];

  for (const q of sampleQuestions) {
    const question = await prisma.question.upsert({
      where: { slug: q.slug },
      update: {
        title: q.title,
        prompt: q.prompt,
        hints: q.hints,
        difficulty: q.difficulty,
        subjectId: subjectMap[q.subjectSlug],
        referenceAnswer: q.referenceAnswer,
        evaluationCriteria: q.evaluationCriteria,
      },
      create: {
        title: q.title,
        slug: q.slug,
        prompt: q.prompt,
        hints: q.hints,
        difficulty: q.difficulty,
        subjectId: subjectMap[q.subjectSlug],
        referenceAnswer: q.referenceAnswer,
        evaluationCriteria: q.evaluationCriteria,
      },
    });

    for (const cSlug of q.companySlugs) {
      await prisma.companyQuestion.upsert({
        where: {
          companyId_questionId: {
            companyId: companyMap[cSlug],
            questionId: question.id,
          },
        },
        update: { frequency: 'High' },
        create: {
          companyId: companyMap[cSlug],
          questionId: question.id,
          frequency: 'High',
        },
      });
    }
  }

  console.log('Seed completed successfully.');
}

main()
  .catch((e) => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });

