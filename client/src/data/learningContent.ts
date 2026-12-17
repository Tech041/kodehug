export const courses = [
  {
    id: "web",
    title: "Web foundations",
    description:
      "HTML, CSS, accessibility, responsive layouts, and the web platform.",
    level: "Beginner",
    lessons: 12,
  },
  {
    id: "javascript",
    title: "JavaScript",
    description: "Modern JavaScript, async code, modules, and browser APIs.",
    level: "Beginner to intermediate",
    lessons: 18,
  },
  {
    id: "typescript",
    title: "TypeScript",
    description: "Types, narrowing, generics, and safer application code.",
    level: "Intermediate",
    lessons: 14,
  },
  {
    id: "react",
    title: "React",
    description: "Components, hooks, state, forms, and practical UI patterns.",
    level: "Intermediate",
    lessons: 20,
  },
  {
    id: "node",
    title: "Node.js",
    description:
      "Build server-side JavaScript with modules, async I/O, and APIs.",
    level: "Intermediate",
    lessons: 14,
  },
  {
    id: "express",
    title: "Express",
    description: "Routing, middleware, validation, and REST API design.",
    level: "Intermediate",
    lessons: 12,
  },
  {
    id: "mongodb",
    title: "MongoDB",
    description:
      "Model documents, query collections, and build reliable indexes.",
    level: "Intermediate",
    lessons: 12,
  },
  {
    id: "mern",
    title: "MERN stack project",
    description:
      "Connect React, Express, Node.js, and MongoDB in one application.",
    level: "Project",
    lessons: 16,
  },
  {
    id: "javascript-interview",
    title: "JavaScript Interview prep",
    description:
      "Practice JavaScript coding, theory, and problem-solving questions for technical interviews.",
    level: "Project",
    lessons: 12,
  },
  {
    id: "react-interview",
    title: "React Interview prep",
    description:
      "Practice  React coding, theory, and problem-solving questions for technical interviews.",
    level: "Project",
    lessons: 12,
  },
  {
    id: "nodejs-interview",
    title: "Node.js Interview prep",
    description:
      "Practice  Node.js coding, theory, and problem-solving questions for technical interviews.",
    level: "Project",
    lessons: 12,
  },
] as const;

export type CourseId = (typeof courses)[number]["id"];

// Set each youtubeUrl to a full YouTube link; selecting the lesson embeds it in the dashboard.
export const videoLessons: {
  id: string;
  courseId: CourseId;
  title: string;
  duration: string;
  youtubeUrl: string;
}[] = [
  {
    id: "web-intro",
    courseId: "web",
    title: "Build for the web",
    duration: "15:15 min",
    youtubeUrl: "https://www.youtube.com/watch?v=GxmfcnU3feo",
  },
  {
    id: "html-css-basics",
    courseId: "web",
    title: "HTML and CSS basics",
    duration: "2:21:18 min",
    youtubeUrl: "https://www.youtube.com/watch?v=4Vv42TIP7jo",
  },
  {
    id: "js-intro",
    courseId: "javascript",
    title: "JavaScript essentials",
    duration: "7:49:45 min",
    youtubeUrl: "https://www.youtube.com/watch?v=C3weqS-QDRY",
  },
  {
    id: "ts-intro",
    courseId: "typescript",
    title: "TypeScript basics",
    duration: "21:55 min",
    youtubeUrl: "https://www.youtube.com/watch?v=NNS4a9_nY44&t=176s",
  },
  {
    id: "react-intro",
    courseId: "react",
    title: "React.js basics",
    duration: "3:31:21 min",
    youtubeUrl: "https://www.youtube.com/watch?v=Wt3isV2irrA&t=250s",
  },
  {
    id: "node-intro",
    courseId: "node",
    title: "Your first Node server",
    duration: "43:19 min",
    youtubeUrl: "https://www.youtube.com/watch?v=bqy1Sa6Ha7o",
  },
  {
    id: "express-intro",
    courseId: "express",
    title: "Create an Express API",
    duration: "22:02 min",
    youtubeUrl:
      "https://www.youtube.com/watch?v=jivyItmsu18&list=PL0Zuz27SZ-6P4vnjQ_PJ5iRYsqJkQhtUu",
  },
  {
    id: "mongo-intro",
    courseId: "mongodb",
    title: "MongoDB documents and queries",
    duration: "25:52 min",
    youtubeUrl: "https://www.youtube.com/watch?v=cf20V4L6LA0",
  },
  {
    id: "mern-intro",
    courseId: "mern",
    title: "Connect a MERN application",
    duration: "3:34:55 min",
    youtubeUrl: "https://www.youtube.com/watch?v=F9gB5b4jgOI",
  },

  {
    id: "javascript-interview",
    courseId: "javascript-interview",
    title: "Prepare for JavaScript interviews",
    duration: "3:00:41 min",
    youtubeUrl: "https://www.youtube.com/watch?v=AUTO7ALJk2U",
  },
  {
    id: "react-interview",
    courseId: "react-interview",
    title: "Prepare for React interviews",
    duration: "3:10:06 min",
    youtubeUrl: "https://www.youtube.com/watch?v=IMEzmmP3WAs",
  },
  {
    id: "nodejs-interview",
    courseId: "nodejs-interview",
    title: "Prepare for Node.js interviews",
    duration: "3:05:12 min",
    youtubeUrl: "https://www.youtube.com/watch?v=Nz-nPR5YJbw",
  },
];

type McqSeed = {
  courseId: CourseId;
  question: string;
  scenario: string;
  code: string;
  choices: [string, string, string, string];
  answer: number;
  explanation: string;
};

const mcqSeeds: McqSeed[] = [
  {
    courseId: "web",
    question:
      "Which HTML element is best suited for a page's primary navigation?",
    scenario: "You are improving keyboard navigation on a website.",
    code: '<nav aria-label="Main">...</nav>',
    choices: ["<nav>", '<div role="button">', "<aside>", "<span>"],
    answer: 0,
    explanation:
      "The nav element identifies a major navigation section to browsers and assistive technology.",
  },
  {
    courseId: "web",
    question:
      "Which CSS layout is designed for arranging items along one axis?",
    scenario: "A toolbar should wrap its controls into a row.",
    code: ".toolbar { display: flex; flex-wrap: wrap; }",
    choices: [
      "Flexbox",
      "CSS Grid only",
      "Float layout",
      "Absolute positioning",
    ],
    answer: 0,
    explanation:
      "Flexbox is a one-dimensional layout model; Grid is designed for two-dimensional layouts.",
  },
  {
    courseId: "web",
    question: "What does a label's `htmlFor` attribute connect to?",
    scenario: "A form field needs a larger clickable label.",
    code: '<label htmlFor="email">Email</label>\n<input id="email" />',
    choices: [
      "The matching input id",
      "The form action",
      "A CSS class",
      "The input's placeholder",
    ],
    answer: 0,
    explanation:
      "A label's `for` attribute (React's `htmlFor`) associates it with the control whose id matches.",
  },
  {
    courseId: "javascript",
    question: "What is logged by this code?",
    scenario: "You are checking when a promise callback runs.",
    code: "console.log('A');\nPromise.resolve().then(() => console.log('B'));\nconsole.log('C');",
    choices: ["A, C, B", "A, B, C", "B, A, C", "C, A, B"],
    answer: 0,
    explanation:
      "Synchronous statements run first; the promise callback is queued as a microtask.",
  },
  {
    courseId: "javascript",
    question: "Which method converts a JSON string into a JavaScript value?",
    scenario: "An API response body is available as a string.",
    code: "const data = JSON.parse('{\"ready\":true}');",
    choices: [
      "JSON.parse()",
      "JSON.stringify()",
      "Object.fromEntries()",
      "String()",
    ],
    answer: 0,
    explanation:
      "`JSON.parse` reads JSON text and returns the corresponding JavaScript value.",
  },
  {
    courseId: "javascript",
    question: "What does `Array.prototype.map()` return?",
    scenario:
      "A list of prices needs to be formatted without changing the source array.",
    code: "const doubled = [2, 4].map((n) => n * 2);",
    choices: [
      "A new array of callback results",
      "The original array, mutated",
      "A single reduced value",
      "A boolean",
    ],
    answer: 0,
    explanation:
      "`map` builds a new array from the value returned for each element.",
  },
  {
    courseId: "javascript",
    question: "Which declaration cannot be reassigned?",
    scenario: "A binding should keep pointing to the same value.",
    code: "const count = 3;",
    choices: ["const", "let", "var", "function"],
    answer: 0,
    explanation:
      "`const` prevents reassignment of the binding, though an object assigned to it may still be mutable.",
  },
  {
    courseId: "typescript",
    question: "What does a union type allow?",
    scenario: "A function accepts either a numeric id or a slug.",
    code: "type Id = number | string;",
    choices: [
      "A value may match either listed type",
      "A value must match both types at once",
      "It removes runtime values",
      "It creates a class",
    ],
    answer: 0,
    explanation:
      "A union (`|`) describes a value that can be one of several types.",
  },
  {
    courseId: "typescript",
    question: "What should you do before using a value that may be null?",
    scenario: "A lookup function returns `User | undefined`.",
    code: "if (user) {\n  console.log(user.name);\n}",
    choices: [
      "Narrow or check the value first",
      "Cast every value to `any`",
      "Disable strict null checks",
      "Use a non-null assertion everywhere",
    ],
    answer: 0,
    explanation:
      "A guard narrows the union so TypeScript knows the value is present in that branch.",
  },
  {
    courseId: "typescript",
    question: "What is the main benefit of a generic function?",
    scenario: "A helper returns the same kind of value it receives.",
    code: "function identity<T>(value: T): T { return value; }",
    choices: [
      "It preserves type information across inputs and outputs",
      "It runs faster than JavaScript",
      "It validates data at runtime",
      "It makes every value optional",
    ],
    answer: 0,
    explanation:
      "Generics let code work with different types while preserving relationships between those types.",
  },
  {
    courseId: "react",
    question: "What is the purpose of a React `key` when rendering a list?",
    scenario: "A list changes when an item is inserted.",
    code: "{items.map((item) => <li key={item.id}>{item.name}</li>)}",
    choices: [
      "Help React identify each item between renders",
      "Set an HTML id automatically",
      "Prevent the component from rendering",
      "Make the item globally available",
    ],
    answer: 0,
    explanation:
      "Stable keys help React match list elements as items are added, removed, or reordered.",
  },
  {
    courseId: "react",
    question: "When should an effect's cleanup function run?",
    scenario: "A component subscribes to an event source in an effect.",
    code: "useEffect(() => {\n  source.subscribe(handler);\n  return () => source.unsubscribe(handler);\n}, [source, handler]);",
    choices: [
      "Before the effect reruns and when the component unmounts",
      "Only after a button click",
      "Before the first render",
      "Never",
    ],
    answer: 0,
    explanation:
      "React runs cleanup before re-running the effect with changed dependencies and when it removes the component.",
  },
  {
    courseId: "react",
    question: "How should a controlled input update its value?",
    scenario: "The input value comes from component state.",
    code: "<input value={name} onChange={(event) => setName(event.target.value)} />",
    choices: [
      "Update the state in its change handler",
      "Change the DOM value directly",
      "Use a random key each render",
      "Set `readOnly`",
    ],
    answer: 0,
    explanation:
      "A controlled input renders its value from state and updates that state in response to user input.",
  },
  {
    courseId: "node",
    question: "Where should a Node.js server read environment configuration?",
    scenario: "A database URL differs between development and production.",
    code: "const databaseUrl = process.env.DATABASE_URL;",
    choices: [
      "From `process.env`",
      "From `window.location`",
      "From a React hook",
      "From `document.cookie`",
    ],
    answer: 0,
    explanation:
      "Node exposes environment variables through `process.env`; secrets should be configured outside source control.",
  },
  {
    courseId: "node",
    question: "What does `await` do inside an async function?",
    scenario: "A handler needs a promise's resolved value before continuing.",
    code: "const user = await getUser();",
    choices: [
      "Pauses that async function until the promise settles",
      "Blocks the entire Node process",
      "Converts every error to null",
      "Starts a new thread",
    ],
    answer: 0,
    explanation:
      "`await` suspends the async function's continuation without blocking the JavaScript event loop.",
  },
  {
    courseId: "node",
    question: "Why should a Node.js HTTP server handle errors from async work?",
    scenario: "A route performs database I/O that can reject.",
    code: "const record = await loadRecord(id);",
    choices: [
      "To prevent unhandled failures and return an appropriate response",
      "To make the request synchronous",
      "To skip input validation",
      "To expose the stack trace to every user",
    ],
    answer: 0,
    explanation:
      "Async failures must be handled and translated into safe, meaningful server responses.",
  },
  {
    courseId: "express",
    question: "What is Express middleware?",
    scenario: "A request logger should run before route handlers.",
    code: "app.use((req, res, next) => {\n  console.log(req.method, req.path);\n  next();\n});",
    choices: [
      "A function in the request-response pipeline",
      "A MongoDB collection",
      "A browser event",
      "A React component",
    ],
    answer: 0,
    explanation:
      "Middleware can inspect or change a request/response and pass control with `next`.",
  },
  {
    courseId: "express",
    question:
      "What should an Express route do when it has successfully created a resource?",
    scenario: "A POST endpoint inserts a new item.",
    code: "res.status(201).json(item);",
    choices: [
      "Return an appropriate success status and response",
      "Leave the request open",
      "Redirect to a local file",
      "Return status 404",
    ],
    answer: 0,
    explanation:
      "A created resource is commonly returned with HTTP 201 and a response body.",
  },
  {
    courseId: "express",
    question:
      "Where does Express store route parameters from `/users/:userId`?",
    scenario: "A handler needs the selected user id.",
    code: "app.get('/users/:userId', (req, res) => {\n  res.json({ id: req.params.userId });\n});",
    choices: [
      "`req.params`",
      "`req.body`",
      "`res.locals` only",
      "`req.headers`",
    ],
    answer: 0,
    explanation: "Named URL parameters are available on `req.params`.",
  },
  {
    courseId: "mongodb",
    question: "Which MongoDB method retrieves documents matching a filter?",
    scenario: "You need every active user.",
    code: "db.users.find({ active: true });",
    choices: ["`find()`", "`insertOne()`", "`drop()`", "`renameCollection()`"],
    answer: 0,
    explanation: "`find` returns documents matching the supplied filter.",
  },
  {
    courseId: "mongodb",
    question: "What is the purpose of a MongoDB index?",
    scenario: "A frequently used query is slow on a large collection.",
    code: "db.users.createIndex({ email: 1 });",
    choices: [
      "Speed up matching and sorting for supported queries",
      "Encrypt every document",
      "Replace all validation",
      "Guarantee that a field is always present",
    ],
    answer: 0,
    explanation:
      "Indexes can improve query performance, at the cost of storage and write overhead.",
  },
  {
    courseId: "mongodb",
    question: "What does the `$match` stage do in an aggregation pipeline?",
    scenario: "A report should include only published posts.",
    code: "[{ $match: { published: true } }]",
    choices: [
      "Filters documents in the pipeline",
      "Changes a field's name",
      "Creates a collection",
      "Joins every collection automatically",
    ],
    answer: 0,
    explanation: "`$match` filters pipeline documents using a query condition.",
  },
  {
    courseId: "mern",
    question: "What is a common responsibility split in a MERN application?",
    scenario: "You are mapping the flow for a React form submission.",
    code: "React UI → Express/Node API → MongoDB",
    choices: [
      "React renders the UI; the API handles requests; MongoDB stores data",
      "MongoDB renders the React UI",
      "Express runs in the browser",
      "React connects directly to a public database password",
    ],
    answer: 0,
    explanation:
      "The client talks to a server API, which owns data access and communicates with the database.",
  },
  {
    courseId: "mern",
    question: "Where should a MERN application keep its MongoDB credentials?",
    scenario: "A repository is shared publicly.",
    code: "MONGODB_URI=... # configure outside committed source",
    choices: [
      "In server-side environment configuration",
      "In a React component",
      "In a public HTML attribute",
      "In a URL sent to every browser",
    ],
    answer: 0,
    explanation:
      "Database credentials belong on the server and should not be exposed in client code or committed.",
  },
  {
    courseId: "mern",
    question: "What is the best place to validate sensitive business rules?",
    scenario: "A client submits a price and an ownership id.",
    code: "POST /api/orders",
    choices: [
      "On the server, regardless of client-side checks",
      "Only in a hidden React field",
      "Only in CSS",
      "Only after saving the record",
    ],
    answer: 0,
    explanation:
      "Client checks improve usability, but server-side validation is authoritative because clients are untrusted.",
  },
];

const questionFrames = [
  (question: string) => question,
  (question: string) => `Knowledge check: ${question}`,
  (question: string, scenario: string) => `${scenario}\n\n${question}`,
  (question: string, scenario: string) =>
    `Interview practice — ${scenario}\n\n${question}`,
  (question: string) => `Choose the best answer. ${question}`,
  (question: string, scenario: string) =>
    `Code review: ${scenario}\n\n${question}`,
  (question: string) => `Quick check: ${question}`,
  (question: string, scenario: string) =>
    `A teammate asks: ${scenario} ${question}`,
  (question: string) => `Which option is correct? ${question}`,
  (question: string, scenario: string) =>
    `Apply the concept: ${scenario}\n\n${question}`,
  (question: string) => `Select one answer: ${question}`,
  (question: string, scenario: string) =>
    `In this situation, ${scenario.toLowerCase()} ${question}`,
  (question: string) => `Concept check: ${question}`,
  (question: string, scenario: string) =>
    `While debugging, consider: ${scenario}\n\n${question}`,
  (question: string) => `Which response would you choose? ${question}`,
  (question: string, scenario: string) =>
    `Review this scenario: ${scenario}\n\n${question}`,
  (question: string) => `Practice question: ${question}`,
  (question: string, scenario: string) =>
    `A developer is working on this: ${scenario}\n\n${question}`,
  (question: string) => `Test your understanding: ${question}`,
  (question: string, scenario: string) =>
    `For a production application, ${scenario.toLowerCase()} ${question}`,
];

export const mcqQuestions = Array.from({ length: 500 }, (_, index) => {
  const seed = mcqSeeds[index % mcqSeeds.length];
  const variant = Math.floor(index / mcqSeeds.length);
  const order = [0, 1, 2, 3].map((offset) => (offset + (variant % 4)) % 4);

  return {
    id: `mcq-${index + 1}`,
    number: index + 1,
    courseId: seed.courseId,
    question: questionFrames[variant](seed.question, seed.scenario),
    code: seed.code,
    choices: order.map((choiceIndex) => seed.choices[choiceIndex]),
    answer: order.indexOf(seed.answer),
    explanation: seed.explanation,
  };
});

type TheorySeed = {
  courseId: CourseId;
  concept: string;
  context: string;
  starterCode: string;
};

const theorySeeds: TheorySeed[] = [
  {
    courseId: "web",
    concept: "semantic HTML",
    context:
      "Plan an accessible article page with a header, navigation, main content, and footer.",
    starterCode: "<!-- Add semantic page regions here -->",
  },
  {
    courseId: "web",
    concept: "responsive CSS",
    context:
      "Create a card layout that adapts from one column on mobile to three columns on desktop.",
    starterCode: ".cards {\n  /* Add a responsive layout */\n}",
  },
  {
    courseId: "javascript",
    concept: "promise error handling",
    context:
      "Load a profile asynchronously and show a useful error when the request fails.",
    starterCode:
      "async function loadProfile() {\n  // Implement loading and error handling\n}",
  },
  {
    courseId: "javascript",
    concept: "array transformation",
    context:
      "Turn a list of products into a list of their names without mutating the original list.",
    starterCode:
      "const names = products.map((product) => {\n  // Return a product name\n});",
  },
  {
    courseId: "javascript",
    concept: "closures",
    context:
      "Create a counter function that remembers its current value between calls.",
    starterCode: "function createCounter() {\n  // Keep private state here\n}",
  },
  {
    courseId: "typescript",
    concept: "discriminated unions",
    context:
      "Model loading, success, and error states so each state exposes only valid data.",
    starterCode:
      'type Result =\n  | { status: "loading" }\n  | { status: "success"; data: string }\n  | { status: "error"; message: string };',
  },
  {
    courseId: "typescript",
    concept: "generic constraints",
    context:
      "Write a helper that accepts objects with an id and returns that id safely.",
    starterCode:
      "function getId<T extends { id: string }>(value: T) {\n  // Return the id\n}",
  },
  {
    courseId: "react",
    concept: "controlled forms",
    context:
      "Build a form that tracks a user's email and displays validation feedback.",
    starterCode:
      "function EmailForm() {\n  // Add state and a submit handler\n}",
  },
  {
    courseId: "react",
    concept: "effect cleanup",
    context:
      "Subscribe to a browser event and avoid leaving a listener behind after unmount.",
    starterCode:
      "useEffect(() => {\n  // Add a listener and return cleanup\n}, []);",
  },
  {
    courseId: "react",
    concept: "component composition",
    context:
      "Design a reusable card that lets a parent provide its title and body.",
    starterCode: "type CardProps = {\n  // Define the component API\n};",
  },
  {
    courseId: "node",
    concept: "environment configuration",
    context:
      "Read a server port from configuration and provide a safe development default.",
    starterCode:
      "const port = process.env.PORT;\n// Validate and use the configured port",
  },
  {
    courseId: "node",
    concept: "async request handling",
    context:
      "Fetch a record asynchronously and make sure failures are reported clearly.",
    starterCode:
      "async function getRecord(id) {\n  // Implement the async operation\n}",
  },
  {
    courseId: "express",
    concept: "middleware order",
    context:
      "Add request logging and explain why it must be registered before the routes.",
    starterCode: "app.use((req, res, next) => {\n  // Log and continue\n});",
  },
  {
    courseId: "express",
    concept: "input validation",
    context:
      "Validate a POST body before creating a new resource and return useful status codes.",
    starterCode:
      'app.post("/api/items", async (req, res, next) => {\n  // Validate req.body\n});',
  },
  {
    courseId: "express",
    concept: "centralized error handling",
    context:
      "Forward an async route error and return a safe JSON error response.",
    starterCode:
      "app.use((error, req, res, next) => {\n  // Handle the error\n});",
  },
  {
    courseId: "mongodb",
    concept: "document modeling",
    context:
      "Choose whether comments should be embedded or referenced for a post with many comments.",
    starterCode:
      'const post = {\n  title: "Example",\n  // Propose a comment representation\n};',
  },
  {
    courseId: "mongodb",
    concept: "indexes",
    context:
      "A user lookup by email is frequent; explain an appropriate index and its trade-offs.",
    starterCode: "db.users.createIndex({ /* choose a field */ });",
  },
  {
    courseId: "mongodb",
    concept: "aggregation pipelines",
    context:
      "Group completed orders by customer and calculate each customer's total.",
    starterCode: "db.orders.aggregate([\n  // Add pipeline stages\n]);",
  },
  {
    courseId: "mern",
    concept: "REST API integration",
    context:
      "Describe how a React form submits data through Express and how the server persists it.",
    starterCode:
      "async function createItem(input) {\n  // Send a request to your API\n}",
  },
  {
    courseId: "mern",
    concept: "authentication boundaries",
    context:
      "Explain why authorization must be checked on the server even when routes are hidden in React.",
    starterCode: "// Describe the client and server responsibilities",
  },
];

const theoryTasks = [
  (concept: string, context: string) =>
    `Explain ${concept} and apply it to this task: ${context}`,
  (concept: string, context: string) =>
    `Compare ${concept} with a reasonable alternative. Use this task as an example: ${context}`,
  (concept: string, context: string) =>
    `Design a solution using ${concept}. Outline the steps for: ${context}`,
  (concept: string, context: string) =>
    `Write a small implementation of ${concept} for this scenario, then explain the important lines: ${context}`,
  (concept: string, context: string) =>
    `What can go wrong when using ${concept}? Discuss failure cases for: ${context}`,
  (concept: string, context: string) =>
    `How would you test ${concept} in this situation? Include normal and edge cases: ${context}`,
  (concept: string, context: string) =>
    `Review the approach to ${concept} and discuss maintainability and security for: ${context}`,
  (concept: string, context: string) =>
    `Teach ${concept} to a beginner using this practical example: ${context}`,
  (concept: string, context: string) =>
    `Describe the data flow and trade-offs involved in ${concept} for: ${context}`,
  (concept: string, context: string) =>
    `Implement the core idea of ${concept}, then explain how you would improve it for production: ${context}`,
];

export const theoryQuestions = Array.from({ length: 200 }, (_, index) => {
  const seed = theorySeeds[Math.floor(index / theoryTasks.length)];
  const task = theoryTasks[index % theoryTasks.length];

  return {
    id: `theory-${index + 1}`,
    number: index + 1,
    courseId: seed.courseId,
    concept: seed.concept,
    prompt: task(seed.concept, seed.context),
    starterCode: seed.starterCode,
  };
});
