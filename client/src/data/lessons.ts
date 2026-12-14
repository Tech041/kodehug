export type LessonTopicId =
  | "html"
  | "css"
  | "tailwind"
  | "javascript"
  | "typescript"
  | "react"
  | "node"
  | "express"
  | "mongodb"
  | "mongoose"
  | "mern";

export const MAX_LESSONS = 1000;

export type Lesson = {
  id: string;
  number: number;
  topicId: LessonTopicId;
  title: string;
  level: string;
  duration: string;
  definition: string;
  explanation: string;
  objective: string;
  challenge: string;
  language: string;
  code: string;
};

type LessonModule = {
  title: string;
  explanation: string;
  language: string;
  code: string;
};

type TopicCurriculum = {
  id: LessonTopicId;
  title: string;
  description: string;
  modules: LessonModule[];
};

const practiceScenarios = [
  {
    label: "a learner profile",
    heading: "Learner profile",
    description: "A focused space to track learning progress.",
    item: "profile",
    plural: "profiles",
    field: "displayName",
    value: "Amina",
    route: "/api/profiles",
    component: "ProfileCard",
    variable: "profile",
    selector: ".profile-card",
    color: "#0f766e",
    spacing: "1.5rem",
    tag: "article",
    text: "Meet your learning goals",
    utility: "rounded-2xl bg-teal-700 p-6 text-white",
    method: "find",
    status: "active",
  },
  {
    label: "a course catalogue",
    heading: "Course catalogue",
    description: "Explore practical courses at your own pace.",
    item: "course",
    plural: "courses",
    field: "title",
    value: "Build with React",
    route: "/api/courses",
    component: "CourseCard",
    variable: "course",
    selector: ".course-card",
    color: "#2563eb",
    spacing: "2rem",
    tag: "section",
    text: "Browse the latest courses",
    utility: "rounded-xl bg-blue-600 p-5 text-white",
    method: "findOne",
    status: "published",
  },
  {
    label: "a project showcase",
    heading: "Project showcase",
    description: "Share a small project and the idea behind it.",
    item: "project",
    plural: "projects",
    field: "name",
    value: "Study Buddy",
    route: "/api/projects",
    component: "ProjectCard",
    variable: "project",
    selector: ".project-card",
    color: "#7c3aed",
    spacing: "1rem",
    tag: "article",
    text: "Made by our community",
    utility: "rounded-3xl bg-violet-700 p-4 text-white",
    method: "find",
    status: "featured",
  },
  {
    label: "a task tracker",
    heading: "Task tracker",
    description: "Turn a large goal into a clear next step.",
    item: "task",
    plural: "tasks",
    field: "title",
    value: "Finish the API lesson",
    route: "/api/tasks",
    component: "TaskCard",
    variable: "task",
    selector: ".task-card",
    color: "#ca8a04",
    spacing: "0.75rem",
    tag: "li",
    text: "One step at a time",
    utility: "rounded-lg bg-amber-500 p-3 text-ink",
    method: "find",
    status: "todo",
  },
  {
    label: "a reading list",
    heading: "Reading list",
    description: "Save useful references for your next study session.",
    item: "resource",
    plural: "resources",
    field: "title",
    value: "JavaScript handbook",
    route: "/api/resources",
    component: "ResourceCard",
    variable: "resource",
    selector: ".resource-card",
    color: "#db2777",
    spacing: "1.25rem",
    tag: "article",
    text: "Keep helpful links close",
    utility: "rounded-2xl bg-pink-600 p-5 text-white",
    method: "find",
    status: "saved",
  },
  {
    label: "a community event",
    heading: "Community event",
    description: "Bring people together to build and share.",
    item: "event",
    plural: "events",
    field: "title",
    value: "Weekend code club",
    route: "/api/events",
    component: "EventCard",
    variable: "event",
    selector: ".event-card",
    color: "#ea580c",
    spacing: "1.75rem",
    tag: "section",
    text: "Learn together this weekend",
    utility: "rounded-2xl bg-orange-600 p-6 text-white",
    method: "find",
    status: "upcoming",
  },
  {
    label: "a feedback form",
    heading: "Share feedback",
    description: "A short note can make the next version better.",
    item: "feedback",
    plural: "feedback",
    field: "message",
    value: "The example made this click.",
    route: "/api/feedback",
    component: "FeedbackForm",
    variable: "feedback",
    selector: ".feedback-panel",
    color: "#0891b2",
    spacing: "1rem",
    tag: "form",
    text: "Tell us what you think",
    utility: "rounded-xl bg-cyan-700 p-5 text-white",
    method: "find",
    status: "received",
  },
  {
    label: "a saved bookmark",
    heading: "Saved bookmark",
    description: "Keep a useful page ready for later.",
    item: "bookmark",
    plural: "bookmarks",
    field: "url",
    value: "https://developer.mozilla.org",
    route: "/api/bookmarks",
    component: "BookmarkCard",
    variable: "bookmark",
    selector: ".bookmark-card",
    color: "#16a34a",
    spacing: "1.5rem",
    tag: "article",
    text: "Return to this guide",
    utility: "rounded-2xl bg-green-700 p-5 text-white",
    method: "find",
    status: "saved",
  },
  {
    label: "a study session",
    heading: "Study session",
    description: "Set a small target and make time to practise.",
    item: "session",
    plural: "sessions",
    field: "topic",
    value: "Accessible forms",
    route: "/api/sessions",
    component: "SessionCard",
    variable: "session",
    selector: ".session-card",
    color: "#4f46e5",
    spacing: "2.25rem",
    tag: "section",
    text: "Make time to practise",
    utility: "rounded-3xl bg-indigo-700 p-6 text-white",
    method: "find",
    status: "scheduled",
  },
] as const;

const curriculum: TopicCurriculum[] = [
  {
    id: "html",
    title: "HTML",
    description: "Structure accessible, meaningful pages with semantic markup.",
    modules: [
      { title: "Document foundations", explanation: "A valid document starts with a doctype, a language-aware root, useful metadata, and a body for visible content.", language: "HTML", code: "<!doctype html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\" />\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\n    <title>{{heading}}</title>\n  </head>\n  <body>\n    <main>\n      <h1>{{heading}}</h1>\n      <p>{{description}}</p>\n    </main>\n  </body>\n</html>" },
      { title: "Semantic landmarks", explanation: "Landmarks such as main, nav, header, and footer describe a page's structure to browsers and assistive technology.", language: "HTML", code: "<main>\n  <header>\n    <h1>{{heading}}</h1>\n  </header>\n  <{{tag}}>\n    <p>{{description}}</p>\n  </{{tag}}>\n</main>" },
      { title: "Accessible links", explanation: "A link's text should explain its destination so people can understand it out of context.", language: "HTML", code: "<nav aria-label=\"Primary navigation\">\n  <a href=\"{{route}}\">Explore {{plural}}</a>\n  <a href=\"#details\">Read about {{item}}</a>\n</nav>\n<section id=\"details\">\n  <h2>{{heading}}</h2>\n</section>" },
      { title: "Useful images", explanation: "Alternative text communicates an image's purpose; decorative images should use an empty alt value.", language: "HTML", code: "<figure>\n  <img src=\"/images/{{item}}.webp\" alt=\"{{description}}\" />\n  <figcaption>{{heading}}</figcaption>\n</figure>" },
      { title: "Labels and inputs", explanation: "Explicitly associate each label with an input id so the control is easier to identify and operate.", language: "HTML", code: "<form action=\"{{route}}\" method=\"post\">\n  <label for=\"{{field}}\">{{heading}}</label>\n  <input id=\"{{field}}\" name=\"{{field}}\" required />\n  <button type=\"submit\">Save {{item}}</button>\n</form>" },
      { title: "Form validation", explanation: "Native input types and constraints provide immediate, consistent validation before a form is submitted.", language: "HTML", code: "<form>\n  <label for=\"email\">Email address</label>\n  <input id=\"email\" name=\"email\" type=\"email\" autocomplete=\"email\" required />\n  <label for=\"{{field}}\">{{heading}}</label>\n  <input id=\"{{field}}\" name=\"{{field}}\" minlength=\"3\" required />\n  <button type=\"submit\">Continue</button>\n</form>" },
      { title: "Lists of content", explanation: "Use list elements when items belong together; the markup then conveys that relationship without styling.", language: "HTML", code: "<section aria-labelledby=\"{{item}}-heading\">\n  <h2 id=\"{{item}}-heading\">{{heading}}</h2>\n  <ul>\n    <li>{{value}}</li>\n    <li>{{description}}</li>\n  </ul>\n</section>" },
      { title: "Disclosure widgets", explanation: "The details and summary elements provide an accessible, keyboard-friendly way to reveal optional information.", language: "HTML", code: "<details>\n  <summary>About {{item}}</summary>\n  <p>{{description}}</p>\n</details>" },
      { title: "Tables with context", explanation: "Use a caption and scoped header cells when presenting genuinely tabular data, not for page layout.", language: "HTML", code: "<table>\n  <caption>{{heading}}</caption>\n  <thead><tr><th scope=\"col\">{{field}}</th><th scope=\"col\">Status</th></tr></thead>\n  <tbody><tr><td>{{value}}</td><td>{{status}}</td></tr></tbody>\n</table>" },
      { title: "Metadata and sharing", explanation: "Descriptive title and description metadata help browsers and search previews communicate what a page contains.", language: "HTML", code: "<head>\n  <title>{{heading}} | Kodehug</title>\n  <meta name=\"description\" content=\"{{description}}\" />\n  <meta property=\"og:title\" content=\"{{heading}}\" />\n</head>" },
    ],
  },
  {
    id: "css",
    title: "CSS",
    description: "Build responsive layouts and polished interfaces with modern CSS.",
    modules: [
      { title: "Selectors and cascade", explanation: "Selectors target elements, while the cascade resolves competing declarations by origin, specificity, and order.", language: "CSS", code: "{{selector}} {\n  color: {{color}};\n  font-weight: 600;\n}\n{{selector}} h2 {\n  margin-block: 0 0.5rem;\n}" },
      { title: "The box model", explanation: "Every element has content, padding, border, and margin; border-box sizing makes dimensions easier to reason about.", language: "CSS", code: "*,\n*::before,\n*::after {\n  box-sizing: border-box;\n}\n{{selector}} {\n  max-width: 32rem;\n  padding: {{spacing}};\n  border: 1px solid #dbe5e1;\n}" },
      { title: "Flexbox alignment", explanation: "Flexbox distributes items along one primary axis and is especially useful for navigation, toolbars, and card headers.", language: "CSS", code: "{{selector}} {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n}" },
      { title: "Grid layouts", explanation: "CSS Grid controls rows and columns together, making it a strong fit for responsive card collections.", language: "CSS", code: "{{selector}} {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));\n  gap: {{spacing}};\n}" },
      { title: "Responsive breakpoints", explanation: "A mobile-first media query adds layout changes only when the viewport has enough room for them.", language: "CSS", code: "{{selector}} {\n  display: grid;\n  gap: 1rem;\n}\n@media (min-width: 48rem) {\n  {{selector}} {\n    grid-template-columns: 1fr 1fr;\n    align-items: center;\n  }\n}" },
      { title: "Custom properties", explanation: "CSS custom properties let a design value be declared once and reused across related components.", language: "CSS", code: ":root {\n  --brand-color: {{color}};\n  --content-gap: {{spacing}};\n}\n{{selector}} {\n  color: var(--brand-color);\n  gap: var(--content-gap);\n}" },
      { title: "Interactive states", explanation: "Hover and focus-visible styles provide feedback while preserving a clear keyboard focus indicator.", language: "CSS", code: "{{selector}} {\n  transition: background-color 160ms ease, transform 160ms ease;\n}\n{{selector}}:hover {\n  transform: translateY(-2px);\n}\n{{selector}}:focus-visible {\n  outline: 3px solid {{color}};\n  outline-offset: 3px;\n}" },
      { title: "Typography and rhythm", explanation: "Readable line lengths, deliberate line height, and consistent spacing create visual hierarchy without clutter.", language: "CSS", code: "{{selector}} {\n  max-width: 65ch;\n  font-size: clamp(1rem, 2vw, 1.125rem);\n  line-height: 1.7;\n  margin-block: {{spacing}};\n}" },
      { title: "Transitions and motion", explanation: "Small transitions can clarify state changes; respect reduced-motion preferences for users who request less animation.", language: "CSS", code: "{{selector}} {\n  transition: opacity 180ms ease, transform 180ms ease;\n}\n@media (prefers-reduced-motion: reduce) {\n  {{selector}} {\n    transition: none;\n  }\n}" },
      { title: "Component styling", explanation: "A component class keeps styles focused and composable; avoid relying on broad element selectors for app-specific layout.", language: "CSS", code: "{{selector}} {\n  display: grid;\n  gap: 0.75rem;\n  padding: {{spacing}};\n  border-radius: 1rem;\n  background: white;\n  box-shadow: 0 12px 30px rgb(16 48 43 / 8%);\n}" },
    ],
  },
  {
    id: "tailwind",
    title: "Tailwind CSS",
    description: "Compose responsive, consistent UI directly with utility classes.",
    modules: [
      { title: "Utility-first basics", explanation: "Utility classes apply small, explicit styles in markup, making a component's spacing and hierarchy easy to scan.", language: "HTML", code: "<article class=\"{{utility}}\">\n  <p class=\"text-sm opacity-80\">{{item}}</p>\n  <h2 class=\"mt-2 text-2xl font-bold\">{{heading}}</h2>\n</article>" },
      { title: "Spacing and sizing", explanation: "Spacing utilities use a consistent scale; max-width and full-width rules help content adapt to its container.", language: "HTML", code: "<section class=\"mx-auto w-full max-w-3xl px-4 py-8\">\n  <div class=\"space-y-4\">\n    <h2 class=\"text-2xl font-semibold\">{{heading}}</h2>\n    <p class=\"leading-7 text-slate-600\">{{description}}</p>\n  </div>\n</section>" },
      { title: "Responsive layouts", explanation: "Responsive prefixes apply a utility at a breakpoint and above, keeping the base layout suitable for small screens.", language: "HTML", code: "<div class=\"grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3\">\n  <article class=\"{{utility}}\">{{heading}}</article>\n  <article class=\"{{utility}}\">{{description}}</article>\n</div>" },
      { title: "Flexbox utilities", explanation: "Flex utilities align and distribute related items; combine them with gap utilities for predictable spacing.", language: "HTML", code: "<header class=\"flex flex-wrap items-center justify-between gap-4\">\n  <h2 class=\"text-xl font-bold\">{{heading}}</h2>\n  <a class=\"font-semibold text-teal-700 underline-offset-4 hover:underline\" href=\"{{route}}\">\n    View {{plural}}\n  </a>\n</header>" },
      { title: "Grid utilities", explanation: "Grid column utilities create a clear responsive structure without maintaining separate layout stylesheets.", language: "HTML", code: "<div class=\"grid gap-5 sm:grid-cols-2\">\n  <article class=\"rounded-2xl border border-slate-200 p-5\">\n    <h3 class=\"font-semibold\">{{heading}}</h3>\n    <p class=\"mt-2 text-slate-600\">{{description}}</p>\n  </article>\n</div>" },
      { title: "Interactive variants", explanation: "State variants such as hover, focus-visible, and disabled keep interactive feedback close to the element.", language: "HTML", code: "<button class=\"rounded-xl bg-teal-700 px-5 py-3 font-semibold text-white transition hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 disabled:opacity-50\">\n  Save {{item}}\n</button>" },
      { title: "Dark mode", explanation: "Dark-mode variants let foreground, border, and surface colors switch together when the app enables dark mode.", language: "HTML", code: "<article class=\"rounded-2xl bg-white p-6 text-slate-900 dark:bg-slate-900 dark:text-white\">\n  <h2 class=\"text-xl font-bold\">{{heading}}</h2>\n  <p class=\"mt-2 text-slate-600 dark:text-slate-300\">{{description}}</p>\n</article>" },
      { title: "Accessible focus", explanation: "Visible focus rings make keyboard navigation understandable; use the same accessible emphasis as hover feedback.", language: "HTML", code: "<a class=\"inline-flex items-center rounded-lg px-3 py-2 text-teal-800 hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700\" href=\"{{route}}\">\n  Explore {{plural}}\n</a>" },
      { title: "Reusable component patterns", explanation: "Group repeated utility combinations into a component when it improves consistency and reduces copy-paste drift.", language: "HTML", code: "<article class=\"overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm\">\n  <div class=\"p-5\">\n    <p class=\"text-xs font-semibold uppercase tracking-wide text-teal-700\">{{item}}</p>\n    <h2 class=\"mt-2 text-xl font-bold\">{{heading}}</h2>\n  </div>\n</article>" },
      { title: "Arbitrary values carefully", explanation: "Arbitrary values solve an occasional design need, but design tokens and standard utilities are easier to maintain.", language: "HTML", code: "<div class=\"mx-auto max-w-[72rem] px-4\">\n  <section class=\"rounded-[1.25rem] bg-slate-50 p-6\">\n    <h2 class=\"text-[clamp(1.5rem,4vw,2.5rem)] font-bold\">{{heading}}</h2>\n  </section>\n</div>" },
    ],
  },
  {
    id: "javascript",
    title: "JavaScript",
    description: "Learn core language features, browser APIs, and asynchronous patterns.",
    modules: [
      { title: "Values and variables", explanation: "Use const for bindings that should not be reassigned and let when reassignment is part of the logic.", language: "JavaScript", code: "const {{variable}} = {\n  {{field}}: \"{{value}}\",\n  status: \"{{status}}\",\n};\n\nconsole.log({{variable}}.{{field}});" },
      { title: "Functions and parameters", explanation: "Small functions make behavior reusable; explicit parameters make dependencies visible to callers.", language: "JavaScript", code: "function format{{item}}(value) {\n  return `${value.{{field}}} ({{status}})`;\n}\n\nconst label = format{{item}}({ {{field}}: \"{{value}}\" });\nconsole.log(label);" },
      { title: "Arrays and transformations", explanation: "Array methods such as map and filter express transformations without mutating the original collection.", language: "JavaScript", code: "const {{plural}} = [\n  { {{field}}: \"{{value}}\", status: \"{{status}}\" },\n  { {{field}}: \"More {{item}}\", status: \"draft\" },\n];\n\nconst visible{{plural}} = {{plural}}.filter((entry) => entry.status !== \"draft\");\nconst labels = visible{{plural}}.map((entry) => entry.{{field}});\nconsole.log(labels);" },
      { title: "Objects and destructuring", explanation: "Destructuring pulls named values from objects and keeps code concise when passing data between functions.", language: "JavaScript", code: "const {{variable}} = {\n  {{field}}: \"{{value}}\",\n  status: \"{{status}}\",\n};\n\nconst { {{field}}: label, status } = {{variable}};\nconsole.log(`${label}: ${status}`);" },
      { title: "DOM events", explanation: "Event listeners connect user actions to behavior; query a specific element and respond to its event.", language: "JavaScript", code: "const button = document.querySelector(\"#save-{{item}}\");\n\nbutton?.addEventListener(\"click\", () => {\n  console.log(\"Saved {{item}}\");\n});" },
      { title: "Promises and async", explanation: "Async functions make promise-based workflows readable; await pauses within the function until a promise settles.", language: "JavaScript", code: "async function load{{item}}() {\n  const response = await fetch(\"{{route}}\");\n  if (!response.ok) throw new Error(\"Could not load {{plural}}\");\n  return response.json();\n}\n\nload{{item}}().then(console.log).catch(console.error);" },
      { title: "Error handling", explanation: "Handle expected failures at the boundary where you can provide useful recovery or context.", language: "JavaScript", code: "try {\n  const response = await fetch(\"{{route}}\");\n  if (!response.ok) throw new Error(`Request failed: ${response.status}`);\n  const data = await response.json();\n  console.log(data);\n} catch (error) {\n  console.error(\"Unable to load {{plural}}\", error);\n}" },
      { title: "Modules", explanation: "ES modules keep related functionality together and make dependencies explicit with import and export.", language: "JavaScript", code: "// {{item}}.js\nexport function create{{item}}(values) {\n  return { {{field}}: values.{{field}}, status: \"{{status}}\" };\n}\n\n// app.js\nimport { create{{item}} } from \"./{{item}}.js\";\nconsole.log(create{{item}}({ {{field}}: \"{{value}}\" }));" },
      { title: "Map and Set", explanation: "Map is useful for keyed lookups, while Set stores unique values without requiring object-shaped keys.", language: "JavaScript", code: "const byId = new Map();\nbyId.set(\"{{item}}-1\", { {{field}}: \"{{value}}\" });\n\nconst statuses = new Set([\"{{status}}\", \"draft\", \"{{status}}\"]);\nconsole.log(byId.get(\"{{item}}-1\"), [...statuses]);" },
      { title: "Reusable data pipeline", explanation: "A pipeline separates validation, transformation, and display so each step can be understood and tested independently.", language: "JavaScript", code: "const normalize = (value) => value.trim();\nconst isUseful = (value) => value.length > 0;\n\nconst result = [\" {{value}} \", \"   \"]\n  .map(normalize)\n  .filter(isUseful);\nconsole.log(result);" },
    ],
  },
  {
    id: "typescript",
    title: "TypeScript",
    description: "Model data precisely and catch mistakes before JavaScript runs.",
    modules: [
      { title: "Primitive types", explanation: "Annotate values when it adds clarity; TypeScript also infers straightforward initial values.", language: "TypeScript", code: "const {{variable}}: string = \"{{value}}\";\nconst isVisible: boolean = true;\nconst itemCount: number = 3;\n\nconsole.log({{variable}}, isVisible, itemCount);" },
      { title: "Object shapes", explanation: "A type alias names an object shape so it can be reused by functions and components.", language: "TypeScript", code: "type {{item}} = {\n  {{field}}: string;\n  status: \"{{status}}\" | \"draft\";\n};\n\nconst value: {{item}} = { {{field}}: \"{{value}}\", status: \"{{status}}\" };\nconsole.log(value);" },
      { title: "Interfaces", explanation: "Interfaces describe object contracts and can be extended when related data shapes share fields.", language: "TypeScript", code: "interface BaseRecord {\n  id: string;\n  createdAt: Date;\n}\n\ninterface {{item}} extends BaseRecord {\n  {{field}}: string;\n}\n\nconst record: {{item}} = { id: \"1\", createdAt: new Date(), {{field}}: \"{{value}}\" };" },
      { title: "Union types", explanation: "A union represents a value that may have one of several valid forms; narrow it before using form-specific fields.", language: "TypeScript", code: "type LoadState<T> =\n  | { status: \"loading\" }\n  | { status: \"error\"; message: string }\n  | { status: \"success\"; data: T };\n\nfunction describe(state: LoadState<string>) {\n  if (state.status === \"success\") return state.data;\n  if (state.status === \"error\") return state.message;\n  return \"Loading {{item}}...\";\n}" },
      { title: "Typed functions", explanation: "Function parameter and return types document the contract and catch incompatible calls at compile time.", language: "TypeScript", code: "function get{{item}}Label(value: { {{field}}: string }): string {\n  return `${value.{{field}}} — {{status}}`;\n}\n\nconst label = get{{item}}Label({ {{field}}: \"{{value}}\" });" },
      { title: "Generics", explanation: "Generics preserve the relationship between input and output types instead of replacing useful information with any.", language: "TypeScript", code: "function first<T>(items: T[]): T | undefined {\n  return items[0];\n}\n\nconst selected = first([{ {{field}}: \"{{value}}\" }]);\nconsole.log(selected?.{{field}});" },
      { title: "Narrowing unknown data", explanation: "Treat external data as unknown and validate its shape before trusting or using it.", language: "TypeScript", code: "function read{{item}}(input: unknown): string {\n  if (\n    typeof input === \"object\" && input !== null &&\n    \"{{field}}\" in input && typeof input.{{field}} === \"string\"\n  ) {\n    return input.{{field}};\n  }\n  throw new Error(\"Invalid {{item}} data\");\n}" },
      { title: "Utility types", explanation: "Utility types transform existing contracts, reducing duplication while keeping related types aligned.", language: "TypeScript", code: "type {{item}} = {\n  id: string;\n  {{field}}: string;\n  status: string;\n};\n\ntype Create{{item}}Input = Omit<{{item}}, \"id\">;\ntype {{item}}Preview = Pick<{{item}}, \"id\" | \"{{field}}\">;" },
      { title: "Async return types", explanation: "Promise return types describe asynchronous results and make the resolved data shape available to callers.", language: "TypeScript", code: "type {{item}} = { {{field}}: string };\n\nasync function fetch{{plural}}(): Promise<{{item}}[]> {\n  const response = await fetch(\"{{route}}\");\n  if (!response.ok) throw new Error(\"Request failed\");\n  return (await response.json()) as {{item}}[];\n}" },
      { title: "Discriminated unions", explanation: "A shared literal discriminator lets TypeScript narrow complex variants safely in a switch statement.", language: "TypeScript", code: "type Action =\n  | { type: \"save\"; id: string }\n  | { type: \"rename\"; id: string; value: string };\n\nfunction reduce(action: Action) {\n  switch (action.type) {\n    case \"save\": return `Saved ${action.id}`;\n    case \"rename\": return `${action.id}: ${action.value}`;\n  }\n}" },
    ],
  },
  {
    id: "react",
    title: "React",
    description: "Create reusable interfaces with components, props, state, and effects.",
    modules: [
      { title: "Function components", explanation: "A function component returns a description of UI; keep components focused on a clear piece of the interface.", language: "TSX", code: "type Props = { title: string; description: string };\n\nfunction {{component}}({ title, description }: Props) {\n  return (\n    <article>\n      <h2>{title}</h2>\n      <p>{description}</p>\n    </article>\n  );\n}\n\n<{{component}} title=\"{{heading}}\" description=\"{{description}}\" />" },
      { title: "Props and composition", explanation: "Props pass data from a parent, while composition lets a component accept flexible child content.", language: "TSX", code: "type CardProps = { title: string; children: React.ReactNode };\n\nfunction Card({ title, children }: CardProps) {\n  return <section className=\"card\"><h2>{title}</h2>{children}</section>;\n}\n\n<Card title=\"{{heading}}\"><p>{{description}}</p></Card>" },
      { title: "Local state", explanation: "State stores values that change over time; updating it requests a render with the latest value.", language: "TSX", code: "import { useState } from \"react\";\n\nfunction SaveButton() {\n  const [saved, setSaved] = useState(false);\n  return (\n    <button onClick={() => setSaved((value) => !value)}>\n      {saved ? \"Saved {{item}}\" : \"Save {{item}}\"}\n    </button>\n  );\n}" },
      { title: "Rendering collections", explanation: "Render collections with map and provide stable keys so React can track each item as the list changes.", language: "TSX", code: "type Item = { id: string; {{field}}: string };\n\nfunction {{component}}({ items }: { items: Item[] }) {\n  return <ul>{items.map((item) => (\n    <li key={item.id}>{item.{{field}}}</li>\n  ))}</ul>;\n}" },
      { title: "Controlled forms", explanation: "A controlled input uses React state as its value, allowing validation and submission logic to share one source of truth.", language: "TSX", code: "import { useState } from \"react\";\n\nfunction {{component}}() {\n  const [value, setValue] = useState(\"\");\n  return (\n    <form onSubmit={(event) => { event.preventDefault(); console.log(value); }}>\n      <label htmlFor=\"{{field}}\">{{heading}}</label>\n      <input id=\"{{field}}\" value={value} onChange={(event) => setValue(event.target.value)} />\n      <button disabled={!value.trim()}>Save</button>\n    </form>\n  );\n}" },
      { title: "Effects and cleanup", explanation: "Effects synchronize with external systems; return cleanup when a subscription or timer must be released.", language: "TSX", code: "import { useEffect, useState } from \"react\";\n\nfunction {{component}}() {\n  const [online, setOnline] = useState(navigator.onLine);\n  useEffect(() => {\n    const update = () => setOnline(navigator.onLine);\n    window.addEventListener(\"online\", update);\n    window.addEventListener(\"offline\", update);\n    return () => {\n      window.removeEventListener(\"online\", update);\n      window.removeEventListener(\"offline\", update);\n    };\n  }, []);\n  return <p>{{heading}}: {online ? \"online\" : \"offline\"}</p>;\n}" },
      { title: "Conditional UI", explanation: "Conditional rendering keeps the interface aligned with the current state and avoids showing irrelevant controls.", language: "TSX", code: "function {{component}}({ status }: { status: string }) {\n  if (status === \"loading\") return <p>Loading {{plural}}…</p>;\n  if (status === \"error\") return <p role=\"alert\">Could not load {{plural}}.</p>;\n  return <p>{{heading}}</p>;\n}" },
      { title: "Context for shared values", explanation: "Context shares values across a component subtree when passing props through every intermediate component would be noisy.", language: "TSX", code: "import { createContext, useContext } from \"react\";\n\nconst ThemeContext = createContext(\"light\");\nfunction {{component}}() {\n  const theme = useContext(ThemeContext);\n  return <article data-theme={theme}><h2>{{heading}}</h2></article>;\n}" },
      { title: "Reusable custom hooks", explanation: "A custom hook extracts reusable stateful behavior while following React's hook rules and naming convention.", language: "TSX", code: "import { useState } from \"react\";\n\nfunction useToggle(initialValue = false) {\n  const [value, setValue] = useState(initialValue);\n  const toggle = () => setValue((current) => !current);\n  return { value, toggle };\n}\n\nfunction {{component}}() {\n  const { value, toggle } = useToggle();\n  return <button onClick={toggle}>{value ? \"Hide\" : \"Show\"} {{item}}</button>;\n}" },
      { title: "Accessible interactions", explanation: "Native buttons and labels provide keyboard behavior by default; add accessible names and state where needed.", language: "TSX", code: "function {{component}}() {\n  return (\n    <button type=\"button\" aria-label=\"Save {{item}}\" aria-pressed={false}>\n      <span aria-hidden=\"true\">☆</span>\n      <span>Save {{item}}</span>\n    </button>\n  );\n}" },
    ],
  },
  {
    id: "node",
    title: "Node.js",
    description: "Use the JavaScript runtime for servers, scripts, and reliable tooling.",
    modules: [
      { title: "Modules and entry points", explanation: "Node's module system lets files expose focused functions and import only the dependencies they need.", language: "JavaScript", code: "// {{item}}.js\nexport function describe{{item}}(value) {\n  return `${value.{{field}}} is {{status}}`;\n}\n\n// app.js\nimport { describe{{item}} } from \"./{{item}}.js\";\nconsole.log(describe{{item}}({ {{field}}: \"{{value}}\" }));" },
      { title: "Environment configuration", explanation: "Read environment-specific configuration at runtime instead of hard-coding secrets or deployment details.", language: "JavaScript", code: "const port = Number(process.env.PORT ?? 3000);\nconst environment = process.env.NODE_ENV ?? \"development\";\n\nconsole.log(`Starting {{item}} service in ${environment} on ${port}`);" },
      { title: "HTTP server basics", explanation: "The built-in HTTP module can create a small server; production APIs commonly use a framework for routing and middleware.", language: "JavaScript", code: "import { createServer } from \"node:http\";\n\nconst server = createServer((request, response) => {\n  response.writeHead(200, { \"content-type\": \"application/json\" });\n  response.end(JSON.stringify({ message: \"{{heading}}\" }));\n});\n\nserver.listen(3000);" },
      { title: "Async file access", explanation: "Promise-based filesystem APIs avoid blocking the event loop while a file is read or written.", language: "JavaScript", code: "import { readFile } from \"node:fs/promises\";\n\nasync function read{{item}}(path) {\n  const content = await readFile(path, \"utf8\");\n  return content.trim();\n}\n\nread{{item}}(\"./{{item}}.txt\").then(console.log).catch(console.error);" },
      { title: "Path safety", explanation: "Use the path module to build platform-correct paths and resolve files relative to a known directory.", language: "JavaScript", code: "import path from \"node:path\";\nimport { fileURLToPath } from \"node:url\";\n\nconst currentFile = fileURLToPath(import.meta.url);\nconst currentDirectory = path.dirname(currentFile);\nconst dataFile = path.join(currentDirectory, \"data\", \"{{item}}.json\");\nconsole.log(dataFile);" },
      { title: "Events", explanation: "EventEmitter decouples a producer from listeners; register listeners deliberately and remove them when they are no longer needed.", language: "JavaScript", code: "import { EventEmitter } from \"node:events\";\n\nconst events = new EventEmitter();\nevents.on(\"{{item}}:created\", (value) => {\n  console.log(\"Created:\", value.{{field}});\n});\nevents.emit(\"{{item}}:created\", { {{field}}: \"{{value}}\" });" },
      { title: "Streams", explanation: "Streams process data in chunks, which is more memory-efficient than loading a large file fully into memory.", language: "JavaScript", code: "import { createReadStream } from \"node:fs\";\n\nconst stream = createReadStream(\"./{{item}}.log\", { encoding: \"utf8\" });\nstream.on(\"data\", (chunk) => process.stdout.write(chunk));\nstream.on(\"error\", (error) => console.error(\"Read failed\", error));" },
      { title: "Input validation", explanation: "Treat command-line arguments and other external input as untrusted; validate before using them in file or database operations.", language: "JavaScript", code: "function parse{{item}}Name(value) {\n  if (typeof value !== \"string\" || value.trim().length < 2) {\n    throw new TypeError(\"{{item}} name must contain at least two characters\");\n  }\n  return value.trim();\n}\nconsole.log(parse{{item}}Name(\"{{value}}\"));" },
      { title: "Graceful shutdown", explanation: "A graceful shutdown stops accepting new work and gives current work a chance to finish before the process exits.", language: "JavaScript", code: "const server = createServer((request, response) => response.end(\"ok\"));\nserver.listen(3000);\n\nprocess.on(\"SIGTERM\", () => {\n  server.close(() => {\n    console.log(\"{{item}} service stopped cleanly\");\n  });\n});" },
      { title: "Testable modules", explanation: "Keep side effects behind explicit functions so core logic can be imported and tested without starting the whole application.", language: "JavaScript", code: "export function summarize{{item}}(entries) {\n  return entries.map((entry) => entry.{{field}}).join(\", \");\n}\n\nconst sample = [{ {{field}}: \"{{value}}\" }];\nconsole.log(summarize{{item}}(sample));" },
    ],
  },
  {
    id: "express",
    title: "Express",
    description: "Design clean HTTP APIs with routes, middleware, and centralized errors.",
    modules: [
      { title: "Create an application", explanation: "An Express app composes middleware and routes; JSON parsing should be registered before handlers that read request bodies.", language: "JavaScript", code: "import express from \"express\";\n\nconst app = express();\napp.use(express.json());\napp.get(\"{{route}}\", (_request, response) => {\n  response.json({ message: \"{{heading}}\" });\n});\n\napp.listen(3000);" },
      { title: "Route parameters", explanation: "Route parameters identify a resource in the URL; validate them before querying or mutating stored data.", language: "JavaScript", code: "app.get(\"{{route}}/:id\", async (request, response) => {\n  const { id } = request.params;\n  if (!/^[a-f0-9]{24}$/i.test(id)) {\n    return response.status(400).json({ message: \"Invalid id\" });\n  }\n  response.json({ id, type: \"{{item}}\" });\n});" },
      { title: "Request body validation", explanation: "Validate a request body at the API boundary and return a clear client error before business logic runs.", language: "JavaScript", code: "app.post(\"{{route}}\", (request, response) => {\n  const { {{field}} } = request.body;\n  if (typeof {{field}} !== \"string\" || !{{field}}.trim()) {\n    return response.status(400).json({ message: \"{{field}} is required\" });\n  }\n  response.status(201).json({ {{field}}: {{field}}.trim() });\n});" },
      { title: "Middleware", explanation: "Middleware handles cross-cutting request behavior and must either end the response or pass control onward.", language: "JavaScript", code: "function requestLogger(request, _response, next) {\n  console.info(request.method, request.path);\n  next();\n}\n\napp.use(requestLogger);\napp.get(\"{{route}}\", (_request, response) => {\n  response.json({ message: \"{{heading}}\" });\n});" },
      { title: "Async route errors", explanation: "Forward asynchronous failures to centralized error middleware rather than returning an ambiguous success response.", language: "JavaScript", code: "app.get(\"{{route}}\", async (request, response, next) => {\n  try {\n    const result = await load{{item}}(request.params.id);\n    if (!result) return response.status(404).json({ message: \"{{item}} not found\" });\n    response.json(result);\n  } catch (error) {\n    next(error);\n  }\n});" },
      { title: "Central error middleware", explanation: "An error handler registered after routes gives the API one consistent place to report failures.", language: "JavaScript", code: "app.use((error, _request, response, _next) => {\n  console.error(error);\n  response.status(error.statusCode ?? 500).json({\n    success: false,\n    message: error.message ?? \"Internal server error\",\n  });\n});" },
      { title: "Router modules", explanation: "An Express Router groups related endpoints so application setup stays small and route ownership stays clear.", language: "JavaScript", code: "import { Router } from \"express\";\n\nconst {{item}}Router = Router();\n{{item}}Router.get(\"/\", list{{plural}});\n{{item}}Router.post(\"/\", create{{item}});\n\napp.use(\"{{route}}\", {{item}}Router);" },
      { title: "Status codes and responses", explanation: "Choose status codes that describe the result: 201 for creation, 204 for an empty success, and 404 for a missing resource.", language: "JavaScript", code: "app.post(\"{{route}}\", async (request, response) => {\n  const created = await create{{item}}(request.body);\n  response.status(201).json({ success: true, data: created });\n});\n\napp.delete(\"{{route}}/:id\", async (_request, response) => {\n  response.status(204).end();\n});" },
      { title: "Pagination", explanation: "Bound page size and return pagination metadata so a client can navigate large collections predictably.", language: "JavaScript", code: "app.get(\"{{route}}\", async (request, response) => {\n  const page = Math.max(1, Number(request.query.page) || 1);\n  const limit = Math.min(50, Math.max(1, Number(request.query.limit) || 10));\n  const data = await list{{plural}}({ page, limit });\n  response.json({ data, page, limit });\n});" },
      { title: "CORS and security boundaries", explanation: "Configure cross-origin access deliberately for known frontend origins and avoid exposing every API to arbitrary sites.", language: "JavaScript", code: "import cors from \"cors\";\n\napp.use(cors({\n  origin: process.env.CLIENT_ORIGIN,\n  methods: [\"GET\", \"POST\", \"PATCH\", \"DELETE\"],\n}));\napp.use(express.json({ limit: \"32kb\" }));" },
    ],
  },
  {
    id: "mongodb",
    title: "MongoDB",
    description: "Query and shape document data using MongoDB's flexible model.",
    modules: [
      { title: "Documents and collections", explanation: "MongoDB stores BSON documents in collections; model data around the access patterns your application needs.", language: "MongoDB", code: "db.{{plural}}.insertOne({\n  {{field}}: \"{{value}}\",\n  status: \"{{status}}\",\n  createdAt: new Date()\n});" },
      { title: "Find and filter", explanation: "A query document selects matching records; filters should be precise enough to avoid unintended updates or reads.", language: "MongoDB", code: "db.{{plural}}.find({\n  status: \"{{status}}\"\n}, {\n  {{field}}: 1,\n  status: 1\n});" },
      { title: "Projection and sorting", explanation: "Projection limits returned fields, and sorting provides a stable order for lists and paginated results.", language: "MongoDB", code: "db.{{plural}}\n  .find({ status: { $ne: \"archived\" } }, { {{field}}: 1, createdAt: 1 })\n  .sort({ createdAt: -1 })\n  .limit(20);" },
      { title: "Update operators", explanation: "Update operators express targeted changes without replacing the entire document.", language: "MongoDB", code: "db.{{plural}}.updateOne(\n  { {{field}}: \"{{value}}\" },\n  { $set: { status: \"{{status}}\", updatedAt: new Date() } }\n);" },
      { title: "Delete safely", explanation: "Use a specific filter when deleting and inspect the matched count so destructive operations are observable.", language: "MongoDB", code: "const result = db.{{plural}}.deleteOne({\n  {{field}}: \"{{value}}\",\n  status: \"archived\"\n});\nprint(`Deleted ${result.deletedCount} {{item}}`);" },
      { title: "Indexes", explanation: "Indexes speed up common filters and sorts but add storage and write costs, so create them for measured query patterns.", language: "MongoDB", code: "db.{{plural}}.createIndex({ {{field}}: 1 });\ndb.{{plural}}.createIndex({ status: 1, createdAt: -1 });" },
      { title: "Aggregation pipelines", explanation: "Aggregation stages transform data step by step; match early to reduce the documents processed by later stages.", language: "MongoDB", code: "db.{{plural}}.aggregate([\n  { $match: { status: \"{{status}}\" } },\n  { $group: { _id: \"$status\", count: { $sum: 1 } } },\n  { $sort: { count: -1 } }\n]);" },
      { title: "Embedded documents", explanation: "Embed data that is read and updated together; keep document size and update patterns in mind.", language: "MongoDB", code: "db.{{plural}}.insertOne({\n  {{field}}: \"{{value}}\",\n  metadata: {\n    status: \"{{status}}\",\n    source: \"dashboard\"\n  }\n});\ndb.{{plural}}.find({ \"metadata.status\": \"{{status}}\" });" },
      { title: "Array updates", explanation: "Array operators such as addToSet and positional updates help maintain embedded lists without duplicating entries.", language: "MongoDB", code: "db.{{plural}}.updateOne(\n  { {{field}}: \"{{value}}\" },\n  { $addToSet: { tags: \"{{status}}\" } }\n);\ndb.{{plural}}.find({ tags: \"{{status}}\" });" },
      { title: "Transactions and consistency", explanation: "Transactions group related writes when they must succeed or fail together; prefer atomic single-document designs when possible.", language: "MongoDB", code: "const session = db.getMongo().startSession();\nsession.startTransaction();\ntry {\n  session.getDatabase(\"app\").{{plural}}.updateOne(\n    { _id: ObjectId(\"64b000000000000000000001\") },\n    { $set: { status: \"{{status}}\" } }\n  );\n  session.commitTransaction();\n} catch (error) {\n  session.abortTransaction();\n  throw error;\n} finally {\n  session.endSession();\n}" },
    ],
  },
  {
    id: "mongoose",
    title: "Mongoose",
    description: "Define schemas and work with MongoDB through typed application models.",
    modules: [
      { title: "Connect to MongoDB", explanation: "Keep connection configuration outside source code and await the database connection before accepting requests.", language: "JavaScript", code: "import mongoose from \"mongoose\";\n\nawait mongoose.connect(process.env.MONGODB_URI);\nconsole.log(\"Connected to the {{item}} database\");" },
      { title: "Define a schema", explanation: "A schema describes document fields and their constraints, providing a consistent model boundary for your application.", language: "JavaScript", code: "import mongoose from \"mongoose\";\n\nconst {{item}}Schema = new mongoose.Schema({\n  {{field}}: { type: String, required: true, trim: true },\n  status: { type: String, default: \"{{status}}\" },\n}, { timestamps: true });" },
      { title: "Create a model", explanation: "A model exposes collection operations based on a schema; reuse the model rather than creating duplicate definitions.", language: "JavaScript", code: "const {{item}}Model = mongoose.model(\"{{item}}\", {{item}}Schema);\n\nconst created = await {{item}}Model.create({\n  {{field}}: \"{{value}}\"\n});\nconsole.log(created.id);" },
      { title: "Validate data", explanation: "Schema validators enforce important constraints close to persistence; still validate input at the API boundary for clear feedback.", language: "JavaScript", code: "const {{item}}Schema = new mongoose.Schema({\n  {{field}}: { type: String, required: true, minlength: 3, maxlength: 120 },\n});\n\nconst document = new {{item}}Model({ {{field}}: \"{{value}}\" });\nawait document.validate();" },
      { title: "findOne() and findById()", explanation: "Use findOne() for a field-based filter and findById() when you already have MongoDB's document id; either can return null.", language: "JavaScript", code: "const byStatus = await {{item}}Model.findOne({ status: \"{{status}}\" }).exec();\nconst byId = await {{item}}Model.findById(id).exec();\n\nif (!byId) {\n  throw new Error(\"{{item}} not found\");\n}" },
      { title: "Query documents", explanation: "Mongoose queries support filters, projections, and limits; select only the fields needed by the caller.", language: "JavaScript", code: "const results = await {{item}}Model\n  .find({ status: \"{{status}}\" })\n  .select(\"{{field}} status\")\n  .limit(20)\n  .lean();\nconsole.log(results);" },
      { title: "Create with save()", explanation: "Constructing a document and calling save() runs document validation and save middleware before it is persisted.", language: "JavaScript", code: "const document = new {{item}}Model({\n  {{field}}: \"{{value}}\",\n  status: \"{{status}}\",\n});\n\nconst saved = await document.save();\nconsole.log(saved.id);" },
      { title: "updateOne() and deleteOne()", explanation: "These query methods change or remove matching records and report matched, modified, or deleted counts rather than returning the document.", language: "JavaScript", code: "const update = await {{item}}Model.updateOne(\n  { {{field}}: \"{{value}}\" },\n  { $set: { status: \"{{status}}\" } },\n  { runValidators: true },\n);\nconsole.log(update.matchedCount, update.modifiedCount);\n\nconst removal = await {{item}}Model.deleteOne({ _id: id });\nconsole.log(removal.deletedCount);" },
      { title: "findOneAndUpdate()", explanation: "findOneAndUpdate() finds and changes one document; request the updated document and enable update validators when needed.", language: "JavaScript", code: "const updated = await {{item}}Model.findOneAndUpdate(\n  { _id: id },\n  { $set: { status: \"{{status}}\" } },\n  { new: true, runValidators: true },\n);\n\nif (!updated) throw new Error(\"{{item}} not found\");" },
      { title: "countDocuments() and exists()", explanation: "Use countDocuments() for a filtered count and exists() when only a yes/no check is needed.", language: "JavaScript", code: "const activeCount = await {{item}}Model.countDocuments({\n  status: \"{{status}}\",\n});\nconst hasAny = await {{item}}Model.exists({\n  {{field}}: \"{{value}}\",\n});\nconsole.log({ activeCount, hasAny: Boolean(hasAny) });" },
      { title: "Update safely", explanation: "Use update validators when applying updates and return the updated document when the next step needs it.", language: "JavaScript", code: "const updated = await {{item}}Model.findByIdAndUpdate(\n  id,\n  { $set: { status: \"{{status}}\" } },\n  { new: true, runValidators: true }\n);\nif (!updated) throw new Error(\"{{item}} not found\");" },
      { title: "insertMany()", explanation: "insertMany() efficiently inserts multiple documents; validate input first and handle duplicate-key errors explicitly.", language: "JavaScript", code: "const inserted = await {{item}}Model.insertMany([\n  { {{field}}: \"{{value}}\", status: \"{{status}}\" },\n  { {{field}}: \"Another {{item}}\", status: \"{{status}}\" },\n]);\nconsole.log(`Inserted ${inserted.length} documents`);" },
      { title: "References and population", explanation: "References model relationships between documents; populate only when the related fields are needed.", language: "JavaScript", code: "const {{item}}Schema = new mongoose.Schema({\n  {{field}}: { type: String, required: true },\n  owner: { type: mongoose.Schema.Types.ObjectId, ref: \"User\", required: true },\n});\n\nconst result = await {{item}}Model.findById(id).populate(\"owner\", \"name email\");" },
      { title: "Middleware hooks", explanation: "Schema middleware runs around document operations and is useful for cross-cutting model behavior that belongs with persistence.", language: "JavaScript", code: "{{item}}Schema.pre(\"save\", function () {\n  if (this.isModified(\"{{field}}\")) {\n    this.{{field}} = this.{{field}}.trim();\n  }\n});" },
      { title: "Indexes and uniqueness", explanation: "Schema indexes document important query patterns; unique constraints must still handle duplicate-key errors in application code.", language: "JavaScript", code: "{{item}}Schema.index({ {{field}}: 1 }, { unique: true });\n{{item}}Schema.index({ status: 1, createdAt: -1 });" },
      { title: "Lean reads and pagination", explanation: "Lean queries return plain objects for read-only paths; bounded pagination avoids loading an unbounded collection.", language: "JavaScript", code: "const page = Math.max(1, Number(request.query.page) || 1);\nconst limit = Math.min(50, Number(request.query.limit) || 10);\nconst results = await {{item}}Model.find({ status: \"{{status}}\" })\n  .sort({ createdAt: -1 })\n  .skip((page - 1) * limit)\n  .limit(limit)\n  .lean();" },
    ],
  },
  {
    id: "mern",
    title: "MERN Stack",
    description: "Connect React, Express, Node, and MongoDB into complete features.",
    modules: [
      { title: "Plan a full-stack feature", explanation: "A feature crosses clear boundaries: UI state, an HTTP contract, server validation, and persistent data.", language: "Architecture", code: "// Contract: GET {{route}}/:id\n// React asks for a resource by id.\n// Express validates the id and calls a service.\n// Mongoose reads the document from MongoDB.\n// The API returns JSON or a useful error message." },
      { title: "Build a REST resource", explanation: "Consistent resource routes make a feature predictable: collection reads and creates, while item routes read and update one record.", language: "JavaScript", code: "router.get(\"{{route}}\", list{{plural}});\nrouter.post(\"{{route}}\", create{{item}});\nrouter.get(\"{{route}}/:id\", get{{item}});\nrouter.patch(\"{{route}}/:id\", update{{item}});\nrouter.delete(\"{{route}}/:id\", delete{{item}});" },
      { title: "Validate at the API boundary", explanation: "Validate incoming data before persistence, return a 400 response for invalid input, and keep internal details out of client errors.", language: "JavaScript", code: "const create{{item}}Schema = z.object({\n  {{field}}: z.string().trim().min(2).max(120),\n});\n\nconst result = create{{item}}Schema.safeParse(request.body);\nif (!result.success) {\n  return response.status(400).json({ message: result.error.issues[0].message });\n}" },
      { title: "Persist through a model", explanation: "Keep database operations in a service or repository so route handlers focus on HTTP behavior.", language: "JavaScript", code: "async function create{{item}}(input) {\n  return {{item}}Model.create({\n    {{field}}: input.{{field}},\n    status: \"{{status}}\",\n  });\n}\n\nrouter.post(\"{{route}}\", async (request, response, next) => {\n  try {\n    response.status(201).json(await create{{item}}(request.body));\n  } catch (error) {\n    next(error);\n  }\n});" },
      { title: "Fetch data in React", explanation: "Represent loading, success, and failure explicitly so the interface tells the user what is happening.", language: "TSX", code: "const [state, setState] = useState({ status: \"loading\", data: null, error: \"\" });\n\nuseEffect(() => {\n  fetch(\"{{route}}\")\n    .then((response) => {\n      if (!response.ok) throw new Error(\"Could not load {{plural}}\");\n      return response.json();\n    })\n    .then((data) => setState({ status: \"success\", data, error: \"\" }))\n    .catch((error) => setState({ status: \"error\", data: null, error: error.message }));\n}, []);" },
      { title: "Submit a form end to end", explanation: "A complete create flow submits user input to the API, handles validation failures, and updates the UI after success.", language: "TSX", code: "async function save{{item}}(values) {\n  const response = await fetch(\"{{route}}\", {\n    method: \"POST\",\n    headers: { \"content-type\": \"application/json\" },\n    body: JSON.stringify(values),\n  });\n  const result = await response.json();\n  if (!response.ok) throw new Error(result.message ?? \"Could not save {{item}}\");\n  return result;\n}" },
      { title: "Configure the client and server", explanation: "Use environment configuration for the API origin and database URI so local, preview, and production deployments remain separate.", language: "JavaScript", code: "// client environment\nconst apiUrl = import.meta.env.VITE_API_URL;\n\n// server environment\nconst port = Number(process.env.PORT ?? 3000);\nconst databaseUrl = process.env.MONGODB_URI;\nif (!databaseUrl) throw new Error(\"MONGODB_URI is required\");" },
      { title: "Protect a route", explanation: "Authentication middleware verifies identity before a route reads private data; authorization checks what that identity may do.", language: "JavaScript", code: "function requireUser(request, response, next) {\n  if (!request.user) {\n    return response.status(401).json({ message: \"Sign in to continue\" });\n  }\n  next();\n}\n\nrouter.get(\"{{route}}\", requireUser, list{{plural}});" },
      { title: "Test the API contract", explanation: "Test status codes and response shapes so the frontend can rely on a stable contract as implementation details evolve.", language: "JavaScript", code: "const response = await request(app)\n  .post(\"{{route}}\")\n  .send({ {{field}}: \"{{value}}\" });\n\nexpect(response.status).toBe(201);\nexpect(response.body).toMatchObject({ {{field}}: \"{{value}}\" });" },
      { title: "Ship a full-stack slice", explanation: "A shippable slice includes a responsive interface, validated API, persistent data, visible failure states, and a focused test.", language: "Architecture", code: "// Finish the {{item}} slice:\n// 1. Render {{heading}} in a responsive React view.\n// 2. Submit validated input to {{route}}.\n// 3. Persist it with a Mongoose model.\n// 4. Return a clear API message on failure.\n// 5. Test the success and validation paths." },
    ],
  },
];

const levels = [
  "Beginner",
  "Beginner",
  "Beginner",
  "Beginner",
  "Intermediate",
  "Intermediate",
  "Intermediate",
  "Intermediate",
  "Advanced",
] as const;

const teachingStages = [
  {
    title: "Understand the idea",
    objective: "State the concept in your own words and identify when it is useful.",
    explanation:
      "Begin with the definition, then connect it to the example. Ask what problem this idea solves before memorizing syntax.",
    challenge:
      "Explain the concept aloud in one sentence and point to the line that demonstrates it.",
  },
  {
    title: "Read the code",
    objective: "Identify the inputs, the important operation, and the result.",
    explanation:
      "Read the snippet from top to bottom. Trace each value and notice how the concept changes the program or page.",
    challenge:
      "Annotate the example with the role of each important line, then describe how data moves through it.",
  },
  {
    title: "Predict the result",
    objective: "Reason about the output before running or viewing the example.",
    explanation:
      "Predict what the code will render, return, or store. Making a prediction helps reveal assumptions before you test them.",
    challenge:
      "Write down the expected result first, then run the example and compare your prediction.",
  },
  {
    title: "Make a safe change",
    objective: "Adapt one input while preserving the original behavior.",
    explanation:
      "Change one value or field at a time. Small edits make cause and effect easier to understand and debug.",
    challenge:
      "Replace the sample value with a new one and verify that the output updates as expected.",
  },
  {
    title: "Check an edge case",
    objective: "Recognize a boundary condition and handle it deliberately.",
    explanation:
      "Real programs receive empty, missing, or unexpected values. Think about the boundary before it becomes a bug.",
    challenge:
      "Try an empty or unexpected value and add a clear guard or fallback where the concept allows it.",
  },
  {
    title: "Connect the stack",
    objective: "Relate this concept to another part of the application.",
    explanation:
      "Most features combine several ideas. Connect this example to the data, interface, or API layer that would use it.",
    challenge:
      "Describe what the next layer of a full-stack feature would need from this example.",
  },
  {
    title: "Debug with evidence",
    objective: "Use the code and observed behavior to locate a likely mistake.",
    explanation:
      "Debugging starts with a clear expectation. Compare the actual result with the prediction and inspect the smallest relevant section.",
    challenge:
      "Name one likely mistake a beginner could make here and explain how you would confirm it.",
  },
  {
    title: "Build from memory",
    objective: "Recreate the core pattern without copying the complete example.",
    explanation:
      "After understanding a pattern, close the example and rebuild its essential parts. Look back only to check details.",
    challenge:
      "Create a small version of the example from memory, then compare it with the original and correct one difference.",
  },
  {
    title: "Teach it back",
    objective: "Summarize the concept and demonstrate it with a new example.",
    explanation:
      "Teaching is a strong test of understanding. A clear explanation should name the concept, show a useful example, and mention a limitation.",
    challenge:
      "Teach this idea to a classmate using a different example and one sentence about when to use it.",
  },
] as const;

function renderCode(template: string, values: Record<string, string>) {
  return template.replace(
    /\{\{(\w+)\}\}/g,
    (_match, key: string) => values[key] ?? key,
  );
}

const concepts = curriculum.flatMap((topic) =>
  topic.modules.map((module, moduleIndex) => ({ topic, module, moduleIndex })),
);
const capstoneLessonCount = 10;
const coreLessonCount = MAX_LESSONS - capstoneLessonCount;
const lessonsPerConcept = Math.floor(coreLessonCount / concepts.length);
const conceptsWithExtraLesson = coreLessonCount % concepts.length;
let conceptIndex = 0;
let lessonNumber = 0;

const generatedLessons: Lesson[] = concepts.flatMap(
  ({ topic, module, moduleIndex }) => {
    const currentConceptIndex = conceptIndex++;
    const stageCount =
      lessonsPerConcept +
      (currentConceptIndex < conceptsWithExtraLesson ? 1 : 0);

    return teachingStages.slice(0, stageCount).map((stage, stageIndex) => {
      const example =
        practiceScenarios[stageIndex % practiceScenarios.length];
      lessonNumber += 1;
      return {
        id: `${topic.id}-${moduleIndex + 1}-${stageIndex + 1}`,
        number: lessonNumber,
        topicId: topic.id,
        title: `${module.title}: ${stage.title}`,
        level: levels[Math.min(stageIndex, levels.length - 1)],
        duration: `${8 + stageIndex * 2} min`,
        definition: module.explanation,
        explanation: `${stage.explanation} In this ${topic.title} example, focus on ${module.title.toLowerCase()}.`,
        objective: stage.objective,
        challenge: stage.challenge,
        language: module.language,
        code: renderCode(module.code, { ...example }),
      };
    });
  },
);

const mernTopic = curriculum.find((topic) => topic.id === "mern");
if (!mernTopic) {
  throw new Error("The MERN curriculum is missing.");
}
const capstoneLessons: Lesson[] = Array.from(
  { length: capstoneLessonCount },
  (_unused, index) => {
    const module = mernTopic.modules[index];
    const scenario = practiceScenarios[index % practiceScenarios.length];
    const number = generatedLessons.length + index + 1;
    return {
      id: `mern-capstone-${index + 1}`,
      number,
      topicId: "mern",
      title: `MERN capstone ${String(index + 1).padStart(2, "0")}: ${scenario.label}`,
      level: index < 3 ? "Intermediate" : "Advanced",
      duration: `${20 + index * 2} min`,
      definition: module.explanation,
      explanation: `${module.explanation} Bring the client, API, and database together around ${scenario.label}.`,
      objective:
        "Integrate the user interface, API, server-side validation, and persistent data into one working feature.",
      challenge: `Complete the ${scenario.label} feature from its React interface through Express validation and MongoDB persistence.`,
      language: module.language,
      code: renderCode(module.code, { ...scenario }),
    };
  },
);

export const lessons: Lesson[] = [...generatedLessons, ...capstoneLessons];

export const lessonTopics = curriculum.map(({ id, title, description }) => ({
  id,
  title,
  description,
  lessonCount: lessons.filter((lesson) => lesson.topicId === id).length,
}));

export const lessonCount = lessons.length;

if (lessonCount !== MAX_LESSONS) {
  throw new Error(`Expected ${MAX_LESSONS} lessons, received ${lessonCount}.`);
}
