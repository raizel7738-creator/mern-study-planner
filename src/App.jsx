import { useState, useEffect, useContext, createContext, useReducer, useCallback } from "react";

// ============================================================
// DATA LAYER — 24-Week Curriculum
// ============================================================
const ROADMAP_DATA = [
  {
    week: 1, phase: "HTML", phaseColor: "#e8734a",
    title: "HTML Foundations",
    description: "Build the skeleton of every webpage. Learn how browsers read your code.",
    tasks: [
      "Understand what HTML is and how browsers parse it",
      "Learn basic tags: html, head, body, div, p, h1-h6",
      "Work with links, images, and navigation elements",
      "Build semantic HTML with header, main, footer, section, article",
      "Create your first webpage: a simple personal bio page",
    ],
    resources: [
      { label: "MDN HTML Docs", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
      { label: "freeCodeCamp HTML Course", url: "https://www.freecodecamp.org/learn/2022/responsive-web-design/" },
      { label: "HTML Reference", url: "https://htmlreference.io" },
    ],
    project: null,
    tip: "Don't memorize tags — understand their PURPOSE. Semantic HTML helps both browsers and developers read your code.",
  },
  {
    week: 2, phase: "HTML", phaseColor: "#e8734a",
    title: "HTML Forms & Tables",
    description: "Learn how users submit data and how to structure tabular information.",
    tasks: [
      "Build forms with input, textarea, select, and button",
      "Understand form attributes: action, method, name, id",
      "Use input types: text, email, password, number, checkbox, radio",
      "Build HTML tables with thead, tbody, tr, th, td",
      "Create a contact form and a simple data table",
    ],
    resources: [
      { label: "MDN Forms Guide", url: "https://developer.mozilla.org/en-US/docs/Learn/Forms" },
      { label: "HTML Form Validation", url: "https://developer.mozilla.org/en-US/docs/Learn/Forms/Form_validation" },
    ],
    project: null,
    tip: "Forms are how users talk to your app. Master them early — every web app uses them.",
  },
  {
    week: 3, phase: "CSS", phaseColor: "#4a9ede",
    title: "CSS Fundamentals",
    description: "Add visual style to your HTML. Learn how the browser paints your pages.",
    tasks: [
      "Understand the CSS box model (margin, border, padding, content)",
      "Learn selectors: class, id, element, pseudo-classes",
      "Style text: font-family, font-size, color, line-height",
      "Use colors: hex, rgb, hsl",
      "Position elements: static, relative, absolute, fixed",
    ],
    resources: [
      { label: "MDN CSS Docs", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
      { label: "CSS Tricks", url: "https://css-tricks.com" },
      { label: "Specificity Calculator", url: "https://specificity.keegan.st" },
    ],
    project: null,
    tip: "The box model is the most important CSS concept. Everything on a webpage is a box.",
  },
  {
    week: 4, phase: "CSS", phaseColor: "#4a9ede",
    title: "Flexbox & Grid",
    description: "Master modern CSS layout systems that power every professional website.",
    tasks: [
      "Learn Flexbox: display:flex, flex-direction, justify-content, align-items",
      "Use flex-wrap, flex-grow, flex-shrink for responsive items",
      "Learn CSS Grid: grid-template-columns, grid-template-rows",
      "Place items with grid-column, grid-row, grid-area",
      "Build a responsive card layout using both Flexbox and Grid",
    ],
    resources: [
      { label: "Flexbox Froggy (Game)", url: "https://flexboxfroggy.com" },
      { label: "Grid Garden (Game)", url: "https://cssgridgarden.com" },
      { label: "CSS Grid Guide", url: "https://css-tricks.com/snippets/css/complete-guide-grid/" },
    ],
    project: { title: "📦 Project: Responsive Portfolio Page", description: "Build a personal portfolio page with a responsive grid layout. Include a hero section, skills section, and contact form." },
    tip: "Play Flexbox Froggy — it teaches flexbox better than any tutorial in 30 minutes.",
  },
  {
    week: 5, phase: "JavaScript", phaseColor: "#f0c040",
    title: "JavaScript Basics",
    description: "JavaScript makes your pages come alive. Start with the fundamentals.",
    tasks: [
      "Understand variables: var, let, const — and when to use each",
      "Learn data types: string, number, boolean, null, undefined",
      "Write conditionals: if/else, ternary operator, switch",
      "Learn loops: for, while, for...of, for...in",
      "Write your first functions and understand scope",
    ],
    resources: [
      { label: "MDN JavaScript Guide", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide" },
      { label: "JavaScript.info", url: "https://javascript.info" },
      { label: "Eloquent JavaScript (Free Book)", url: "https://eloquentjavascript.net" },
    ],
    project: null,
    tip: "javascript.info is the best free JavaScript resource on the internet. Bookmark it.",
  },
  {
    week: 6, phase: "JavaScript", phaseColor: "#f0c040",
    title: "Arrays & Objects",
    description: "The most used data structures in JavaScript. You'll use these every single day.",
    tasks: [
      "Work with arrays: push, pop, shift, unshift, splice, slice",
      "Master array methods: map, filter, reduce, find, forEach",
      "Understand objects: key-value pairs, dot notation, bracket notation",
      "Destructuring arrays and objects",
      "Use the spread operator and rest parameters",
    ],
    resources: [
      { label: "Array Methods Cheatsheet", url: "https://javascript.info/array-methods" },
      { label: "Destructuring Guide", url: "https://javascript.info/destructuring-assignment" },
    ],
    project: null,
    tip: "map, filter, and reduce are the holy trinity of JavaScript. Master them before React.",
  },
  {
    week: 7, phase: "JavaScript", phaseColor: "#f0c040",
    title: "DOM Manipulation",
    description: "Learn to dynamically change what users see on the screen using JavaScript.",
    tasks: [
      "Select elements: querySelector, getElementById, querySelectorAll",
      "Modify content: innerHTML, textContent, value",
      "Change styles and classes: classList.add/remove/toggle",
      "Handle events: addEventListener, event object, event bubbling",
      "Build a dynamic to-do list with add/remove functionality",
    ],
    resources: [
      { label: "DOM Manipulation Guide", url: "https://javascript.info/document" },
      { label: "Event Reference", url: "https://developer.mozilla.org/en-US/docs/Web/Events" },
    ],
    project: null,
    tip: "Understanding the DOM is what separates a beginner from someone who understands how the web works.",
  },
  {
    week: 8, phase: "JavaScript", phaseColor: "#f0c040",
    title: "ES6+ Modern JavaScript",
    description: "Modern JavaScript syntax used in every professional codebase today.",
    tasks: [
      "Arrow functions and their 'this' behavior",
      "Template literals for string interpolation",
      "Default parameters and optional chaining (?.)",
      "Modules: import and export",
      "Promises: .then(), .catch(), chaining",
    ],
    resources: [
      { label: "ES6 Features Guide", url: "https://javascript.info/es-modern" },
      { label: "You Don't Know JS (Free)", url: "https://github.com/getify/You-Dont-Know-JS" },
    ],
    project: null,
    tip: "Every React codebase uses ES6+ syntax. This week is directly preparing you for React.",
  },
  {
    week: 9, phase: "JavaScript", phaseColor: "#f0c040",
    title: "Async JavaScript & APIs",
    description: "Learn how JavaScript handles time-delayed operations and external data.",
    tasks: [
      "Understand the event loop and why JS is async",
      "Use async/await syntax to write clean async code",
      "Fetch data from a public API using fetch()",
      "Handle errors with try/catch in async functions",
      "Build a weather app or movie search using a public API",
    ],
    resources: [
      { label: "Async/Await Guide", url: "https://javascript.info/async-await" },
      { label: "Public APIs List", url: "https://github.com/public-apis/public-apis" },
      { label: "JSONPlaceholder (Practice API)", url: "https://jsonplaceholder.typicode.com" },
    ],
    project: { title: "🌐 Project: API Data Explorer", description: "Build an app that fetches and displays data from a public API. Include loading states, error handling, and a search feature." },
    tip: "async/await is just syntactic sugar over Promises. Understanding Promises first makes async/await click instantly.",
  },
  {
    week: 10, phase: "React", phaseColor: "#61dafb",
    title: "React Introduction",
    description: "Your first steps into the world's most popular frontend framework.",
    tasks: [
      "Understand why React exists and what problems it solves",
      "Set up a React project with Create React App or Vite",
      "Understand components, JSX syntax, and the virtual DOM",
      "Write your first functional component",
      "Use props to pass data between components",
    ],
    resources: [
      { label: "Official React Docs (react.dev)", url: "https://react.dev" },
      { label: "Scrimba React Course", url: "https://scrimba.com/learn/learnreact" },
      { label: "Vite Setup Guide", url: "https://vitejs.dev/guide/" },
    ],
    project: null,
    tip: "Use Vite instead of Create React App. It's faster, more modern, and what the industry uses today.",
  },
  {
    week: 11, phase: "React", phaseColor: "#61dafb",
    title: "React State & Hooks",
    description: "useState and useEffect are the two most important hooks. Learn them deeply.",
    tasks: [
      "Use useState to manage component state",
      "Understand how re-renders work in React",
      "Use useEffect for side effects (API calls, timers, subscriptions)",
      "Understand the dependency array in useEffect",
      "Handle controlled form inputs with state",
    ],
    resources: [
      { label: "useState Hook Docs", url: "https://react.dev/reference/react/useState" },
      { label: "useEffect Hook Docs", url: "https://react.dev/reference/react/useEffect" },
    ],
    project: null,
    tip: "If you understand useState and useEffect deeply, you understand 80% of React. Don't rush this week.",
  },
  {
    week: 12, phase: "React", phaseColor: "#61dafb",
    title: "React Lists, Conditional Rendering & Events",
    description: "Render dynamic content and respond to user interactions.",
    tasks: [
      "Render lists with .map() and understand the key prop",
      "Conditional rendering: ternary, && operator, early return",
      "Handle events: onClick, onChange, onSubmit",
      "Lift state up to share between sibling components",
      "Build a shopping list or task manager app",
    ],
    resources: [
      { label: "Rendering Lists (React Docs)", url: "https://react.dev/learn/rendering-lists" },
      { label: "Handling Events", url: "https://react.dev/learn/responding-to-events" },
    ],
    project: null,
    tip: "The 'key' prop in lists is not just a React quirk — it's how React knows which items changed. Always use a unique ID, not the array index.",
  },
  {
    week: 13, phase: "React", phaseColor: "#61dafb",
    title: "React Router & Navigation",
    description: "Build multi-page applications with client-side routing.",
    tasks: [
      "Install and configure React Router v6",
      "Use <BrowserRouter>, <Routes>, <Route>, <Link>",
      "Navigate programmatically with useNavigate",
      "Use URL parameters with useParams",
      "Build a multi-page app with Home, About, and Detail pages",
    ],
    resources: [
      { label: "React Router Docs", url: "https://reactrouter.com" },
      { label: "React Router Tutorial", url: "https://reactrouter.com/en/main/start/tutorial" },
    ],
    project: null,
    tip: "React Router v6 is completely different from v5. Always check the version in the docs you're reading.",
  },
  {
    week: 14, phase: "React", phaseColor: "#61dafb",
    title: "Context API & Global State",
    description: "Share data across your entire app without prop drilling.",
    tasks: [
      "Understand the problem of prop drilling",
      "Create a Context with createContext",
      "Use useContext to consume context in any component",
      "Build a theme toggle using Context",
      "Manage a shopping cart with Context + useReducer",
    ],
    resources: [
      { label: "Context API Docs", url: "https://react.dev/reference/react/createContext" },
      { label: "useReducer Docs", url: "https://react.dev/reference/react/useReducer" },
    ],
    project: null,
    tip: "Context + useReducer is a lightweight alternative to Redux. Learn this before reaching for Redux.",
  },
  {
    week: 15, phase: "React", phaseColor: "#61dafb",
    title: "Custom Hooks & Advanced Patterns",
    description: "Write reusable logic with custom hooks — what separates good React devs.",
    tasks: [
      "Understand what custom hooks are and why they exist",
      "Build a useLocalStorage custom hook",
      "Build a useFetch hook for API calls",
      "Learn React.memo and useMemo for optimization",
      "Understand the useCallback hook",
    ],
    resources: [
      { label: "Custom Hooks Guide", url: "https://react.dev/learn/reusing-logic-with-custom-hooks" },
      { label: "useMemo & useCallback", url: "https://react.dev/reference/react/useMemo" },
    ],
    project: { title: "⚛️ Project: React Task Manager", description: "Build a full-featured task manager with React. Include categories, priority levels, local storage persistence, and a clean UI with Tailwind CSS." },
    tip: "If you're writing the same logic in multiple components, that's a signal to extract it into a custom hook.",
  },
  {
    week: 16, phase: "Node.js", phaseColor: "#68a063",
    title: "Node.js Fundamentals",
    description: "JavaScript now runs on the server. Welcome to the backend.",
    tasks: [
      "Understand what Node.js is and how it differs from browser JS",
      "Work with the file system using the 'fs' module",
      "Use the built-in 'path', 'os', and 'http' modules",
      "Understand npm: install packages, package.json, node_modules",
      "Build a simple HTTP server from scratch with Node's http module",
    ],
    resources: [
      { label: "Node.js Official Docs", url: "https://nodejs.org/en/docs" },
      { label: "Node.js Tutorial (W3Schools)", url: "https://www.w3schools.com/nodejs/" },
      { label: "The Odin Project: Node", url: "https://www.theodinproject.com/paths/full-stack-javascript/courses/nodejs" },
    ],
    project: null,
    tip: "Node.js is not a framework — it's a runtime. Express is the framework built on top of it.",
  },
  {
    week: 17, phase: "Express", phaseColor: "#68a063",
    title: "Express.js & REST APIs",
    description: "Build the backend APIs that your React frontend will consume.",
    tasks: [
      "Install Express and set up a basic server",
      "Understand routing: GET, POST, PUT, DELETE",
      "Use route parameters and query strings",
      "Use middleware: express.json(), cors(), custom middleware",
      "Build a complete REST API for a simple resource (e.g., books, todos)",
    ],
    resources: [
      { label: "Express.js Official Docs", url: "https://expressjs.com" },
      { label: "REST API Design Guide", url: "https://restfulapi.net" },
    ],
    project: null,
    tip: "Middleware is the heart of Express. Everything in Express is middleware — even your route handlers.",
  },
  {
    week: 18, phase: "MongoDB", phaseColor: "#4db33d",
    title: "MongoDB & Mongoose",
    description: "Store your data in a flexible, scalable NoSQL database.",
    tasks: [
      "Understand NoSQL vs SQL and when to use MongoDB",
      "Set up MongoDB Atlas (free cloud database)",
      "Connect Node.js to MongoDB using Mongoose",
      "Define Schemas and Models with Mongoose",
      "Perform CRUD operations: create, find, findById, updateOne, deleteOne",
    ],
    resources: [
      { label: "MongoDB Atlas", url: "https://www.mongodb.com/atlas" },
      { label: "Mongoose Docs", url: "https://mongoosejs.com/docs/" },
      { label: "MongoDB University (Free)", url: "https://learn.mongodb.com" },
    ],
    project: null,
    tip: "Start with MongoDB Atlas free tier. Don't install MongoDB locally — Atlas is faster to set up and closer to production.",
  },
  {
    week: 19, phase: "MongoDB", phaseColor: "#4db33d",
    title: "Full CRUD API with Database",
    description: "Combine Express and MongoDB to build a real, data-driven backend.",
    tasks: [
      "Connect your Express API to MongoDB via Mongoose",
      "Build full CRUD routes backed by a real database",
      "Use async/await with Mongoose queries",
      "Handle errors properly in async route handlers",
      "Test your API with Postman or Thunder Client",
    ],
    resources: [
      { label: "Postman Download", url: "https://www.postman.com/downloads/" },
      { label: "Thunder Client (VS Code Extension)", url: "https://www.thunderclient.com" },
    ],
    project: null,
    tip: "Test every API route in Postman BEFORE connecting to your React frontend. It saves hours of debugging.",
  },
  {
    week: 20, phase: "Express", phaseColor: "#68a063",
    title: "Authentication with JWT",
    description: "Secure your app so only the right people access the right data.",
    tasks: [
      "Understand authentication vs authorization",
      "Hash passwords with bcrypt",
      "Generate and verify JSON Web Tokens (JWT)",
      "Build register and login routes",
      "Create a protect middleware to guard private routes",
    ],
    resources: [
      { label: "JWT.io (Debugger + Docs)", url: "https://jwt.io" },
      { label: "bcrypt npm package", url: "https://www.npmjs.com/package/bcryptjs" },
      { label: "Auth Guide", url: "https://www.digitalocean.com/community/tutorials/nodejs-jwt-expressjs" },
    ],
    project: { title: "🔒 Project: Full-Stack Notes App", description: "Build a notes application with user authentication. Users can register, log in, and only see their own notes. Backend: Express + MongoDB + JWT. Frontend: React." },
    tip: "Never store plain passwords — always hash them. Never store sensitive data in JWT payload — it's readable by anyone.",
  },
  {
    week: 21, phase: "React", phaseColor: "#61dafb",
    title: "Connecting React to Your Backend",
    description: "Wire your React frontend to your Express backend. This is full-stack.",
    tasks: [
      "Use axios or fetch to call your Express API from React",
      "Store JWT tokens in localStorage or httpOnly cookies",
      "Build protected routes in React with React Router",
      "Manage auth state globally with Context",
      "Handle loading and error states for API calls",
    ],
    resources: [
      { label: "Axios Docs", url: "https://axios-http.com/docs/intro" },
      { label: "React Protected Routes", url: "https://reactrouter.com/en/main/start/faq" },
    ],
    project: null,
    tip: "Use a proxy in your Vite config during development so you don't run into CORS issues.",
  },
  {
    week: 22, phase: "MongoDB", phaseColor: "#4db33d",
    title: "Advanced Backend Features",
    description: "Level up your backend with real-world features every app needs.",
    tasks: [
      "Implement file uploads with Multer",
      "Add pagination to your API endpoints",
      "Use Mongoose populate for related data (like SQL joins)",
      "Write input validation with express-validator",
      "Add rate limiting and security headers with helmet",
    ],
    resources: [
      { label: "Multer Docs", url: "https://github.com/expressjs/multer" },
      { label: "express-validator", url: "https://express-validator.github.io/docs/" },
    ],
    project: null,
    tip: "Pagination is not optional for production apps. Always paginate any endpoint that returns a list of items.",
  },
  {
    week: 23, phase: "Deployment", phaseColor: "#a78bfa",
    title: "Deployment & DevOps Basics",
    description: "Get your apps live on the internet. This is what 'shipping' means.",
    tasks: [
      "Deploy your React frontend on Vercel (free, takes 5 minutes)",
      "Deploy your Express backend on Render.com (free tier)",
      "Set up environment variables in production",
      "Connect your deployed frontend to your deployed backend",
      "Set up a custom domain (optional)",
    ],
    resources: [
      { label: "Vercel Docs", url: "https://vercel.com/docs" },
      { label: "Render.com Docs", url: "https://render.com/docs" },
      { label: "Environment Variables Guide", url: "https://www.freecodecamp.org/news/how-to-use-node-environment-variables-with-a-dotenv-file-for-node-js-and-npm/" },
    ],
    project: null,
    tip: "Deploying on day 1 of every project (even with a blank page) means you catch deployment issues early, not at the end.",
  },
  {
    week: 24, phase: "Deployment", phaseColor: "#a78bfa",
    title: "Portfolio Projects & Job Readiness",
    description: "The finish line. Build something impressive and start applying.",
    tasks: [
      "Polish all your projects with clean UI and proper error handling",
      "Write README files for all GitHub repos",
      "Build a personal portfolio website showcasing your 3 best projects",
      "Optimize your LinkedIn and GitHub profiles",
      "Start applying to junior developer roles",
    ],
    resources: [
      { label: "GitHub Profile README Guide", url: "https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/customizing-your-profile/managing-your-profile-readme" },
      { label: "Junior Dev Job Search Guide", url: "https://www.freecodecamp.org/news/how-to-get-your-first-developer-job/" },
    ],
    project: { title: "🎓 FINAL PROJECT: Full-Stack MERN Application", description: "Build a complete MERN stack application from scratch. Ideas: Job board, Social media clone, E-commerce store, Recipe sharing platform. Must include: Auth, CRUD, deployed frontend + backend, clean UI, mobile responsive." },
    tip: "You don't need to know everything. You need to know enough to build things and learn what you don't know on the job.",
  },
];

const PHASES = ["All", "HTML", "CSS", "JavaScript", "React", "Node.js", "Express", "MongoDB", "Deployment"];

// ============================================================
// CONTEXT
// ============================================================
const PlannerContext = createContext(null);

function plannerReducer(state, action) {
  switch (action.type) {
    case "TOGGLE_TASK": {
      const key = `${action.week}-${action.taskIndex}`;
      const completed = { ...state.completed };
      completed[key] = !completed[key];
      return { ...state, completed };
    }
    case "SET_NOTE": {
      const notes = { ...state.notes, [action.week]: action.note };
      return { ...state, notes };
    }
    case "SET_THEME":
      return { ...state, theme: action.theme };
    default:
      return state;
  }
}

function PlannerProvider({ children }) {
  const [state, dispatch] = useReducer(plannerReducer, null, () => {
    try {
      const saved = localStorage.getItem("mern_planner_v1");
      return saved ? JSON.parse(saved) : { completed: {}, notes: {}, theme: "dark" };
    } catch { return { completed: {}, notes: {}, theme: "dark" }; }
  });

  useEffect(() => {
    localStorage.setItem("mern_planner_v1", JSON.stringify(state));
  }, [state]);

  const getWeekProgress = useCallback((week) => {
    const tasks = ROADMAP_DATA.find(w => w.week === week)?.tasks || [];
    const done = tasks.filter((_, i) => state.completed[`${week}-${i}`]).length;
    return tasks.length === 0 ? 0 : Math.round((done / tasks.length) * 100);
  }, [state.completed]);

  const totalProgress = useCallback(() => {
    const totalTasks = ROADMAP_DATA.reduce((sum, w) => sum + w.tasks.length, 0);
    const doneTasks = ROADMAP_DATA.reduce((sum, w) =>
      sum + w.tasks.filter((_, i) => state.completed[`${w.week}-${i}`]).length, 0);
    return totalTasks === 0 ? 0 : Math.round((doneTasks / totalTasks) * 100);
  }, [state.completed]);

  const completedWeeks = ROADMAP_DATA.filter(w => getWeekProgress(w.week) === 100).length;

  return (
    <PlannerContext.Provider value={{ state, dispatch, getWeekProgress, totalProgress, completedWeeks }}>
      {children}
    </PlannerContext.Provider>
  );
}

const usePlanner = () => useContext(PlannerContext);

// ============================================================
// STYLE ENGINE
// ============================================================
const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=DM+Sans:wght@300;400;500;600;700&display=swap');`;

function StyleSheet({ theme }) {
  const dark = theme === "dark";
  const css = `
    ${FONTS}
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { font-size: 16px; }
    body { font-family: 'DM Sans', sans-serif; background: ${dark ? "#0d1117" : "#f5f5f0"}; color: ${dark ? "#e6edf3" : "#1c1c1e"}; transition: background 0.3s, color 0.3s; }
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: ${dark ? "#30363d" : "#d0d0cc"}; border-radius: 3px; }
    .app-container { display: flex; min-height: 100vh; }
    /* SIDEBAR */
    .sidebar { width: 260px; background: ${dark ? "#161b22" : "#ffffff"}; border-right: 1px solid ${dark ? "#21262d" : "#e0e0da"}; display: flex; flex-direction: column; padding: 24px 0; position: sticky; top: 0; height: 100vh; overflow-y: auto; }
    .sidebar-logo { padding: 0 20px 24px; border-bottom: 1px solid ${dark ? "#21262d" : "#e0e0da"}; margin-bottom: 16px; }
    .logo-title { font-family: 'Space Mono', monospace; font-size: 14px; font-weight: 700; color: ${dark ? "#58a6ff" : "#0969da"}; letter-spacing: 0.05em; }
    .logo-sub { font-size: 11px; color: ${dark ? "#8b949e" : "#656d76"}; margin-top: 3px; }
    .sidebar-section { padding: 8px 12px; }
    .sidebar-label { font-size: 10px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: ${dark ? "#8b949e" : "#656d76"}; padding: 4px 8px; margin-bottom: 4px; }
    .phase-btn { display: flex; align-items: center; gap: 8px; width: 100%; padding: 7px 8px; border-radius: 6px; border: none; background: transparent; cursor: pointer; font-family: 'DM Sans', sans-serif; font-size: 13px; color: ${dark ? "#c9d1d9" : "#24292f"}; text-align: left; transition: all 0.15s; }
    .phase-btn:hover { background: ${dark ? "#21262d" : "#f0f0ea"}; }
    .phase-btn.active { background: ${dark ? "#1f3a5f" : "#dbeafe"}; color: ${dark ? "#58a6ff" : "#0969da"}; }
    .phase-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
    .sidebar-progress { padding: 16px 20px; margin-top: auto; border-top: 1px solid ${dark ? "#21262d" : "#e0e0da"}; }
    .overall-label { font-size: 11px; color: ${dark ? "#8b949e" : "#656d76"}; margin-bottom: 8px; }
    .overall-pct { font-family: 'Space Mono', monospace; font-size: 22px; font-weight: 700; color: ${dark ? "#58a6ff" : "#0969da"}; }
    .progress-track { height: 4px; background: ${dark ? "#21262d" : "#e0e0da"}; border-radius: 2px; margin-top: 8px; overflow: hidden; }
    .progress-fill { height: 100%; border-radius: 2px; transition: width 0.5s ease; }
    /* MAIN */
    .main-content { flex: 1; overflow-y: auto; min-height: 100vh; }
    /* HEADER */
    .header { padding: 20px 32px; background: ${dark ? "#161b22" : "#ffffff"}; border-bottom: 1px solid ${dark ? "#21262d" : "#e0e0da"}; display: flex; align-items: center; justify-content: space-between; position: sticky; top: 0; z-index: 10; }
    .header-title { font-family: 'Space Mono', monospace; font-size: 16px; font-weight: 700; }
    .header-actions { display: flex; align-items: center; gap: 12px; }
    .theme-btn { background: ${dark ? "#21262d" : "#f0f0ea"}; border: 1px solid ${dark ? "#30363d" : "#d0d0cc"}; color: ${dark ? "#c9d1d9" : "#24292f"}; padding: 6px 12px; border-radius: 6px; cursor: pointer; font-size: 13px; display: flex; align-items: center; gap: 6px; font-family: 'DM Sans', sans-serif; transition: all 0.15s; }
    .theme-btn:hover { background: ${dark ? "#30363d" : "#e0e0da"}; }
    /* STATS STRIP */
    .stats-strip { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; background: ${dark ? "#21262d" : "#e0e0da"}; border-bottom: 1px solid ${dark ? "#21262d" : "#e0e0da"}; }
    .stat-card { background: ${dark ? "#0d1117" : "#f5f5f0"}; padding: 20px 24px; }
    .stat-val { font-family: 'Space Mono', monospace; font-size: 28px; font-weight: 700; color: ${dark ? "#58a6ff" : "#0969da"}; }
    .stat-label { font-size: 11px; color: ${dark ? "#8b949e" : "#656d76"}; margin-top: 4px; text-transform: uppercase; letter-spacing: 0.05em; }
    /* CONTENT */
    .content-area { padding: 32px; }
    .section-header { margin-bottom: 24px; }
    .section-title { font-family: 'Space Mono', monospace; font-size: 18px; font-weight: 700; }
    .section-sub { font-size: 13px; color: ${dark ? "#8b949e" : "#656d76"}; margin-top: 6px; }
    /* WEEK CARDS */
    .weeks-grid { display: flex; flex-direction: column; gap: 16px; }
    .week-card { background: ${dark ? "#161b22" : "#ffffff"}; border: 1px solid ${dark ? "#21262d" : "#e0e0da"}; border-radius: 12px; overflow: hidden; transition: border-color 0.2s; }
    .week-card:hover { border-color: ${dark ? "#388bfd" : "#0969da"}; }
    .week-card.completed { border-color: ${dark ? "#238636" : "#1a7f37"}; }
    .week-header { padding: 18px 20px; display: flex; align-items: center; gap: 12px; cursor: pointer; user-select: none; }
    .week-num { font-family: 'Space Mono', monospace; font-size: 11px; color: ${dark ? "#8b949e" : "#656d76"}; min-width: 60px; }
    .week-info { flex: 1; }
    .week-title { font-weight: 600; font-size: 15px; }
    .week-desc { font-size: 12px; color: ${dark ? "#8b949e" : "#656d76"}; margin-top: 2px; }
    .week-right { display: flex; align-items: center; gap: 10px; }
    .phase-badge { font-size: 10px; font-weight: 700; padding: 3px 8px; border-radius: 20px; letter-spacing: 0.05em; }
    .week-pct { font-family: 'Space Mono', monospace; font-size: 12px; min-width: 36px; text-align: right; }
    .chevron { transition: transform 0.2s; font-size: 12px; color: ${dark ? "#8b949e" : "#656d76"}; }
    .chevron.open { transform: rotate(90deg); }
    .mini-progress { height: 3px; background: ${dark ? "#21262d" : "#e0e0da"}; }
    .mini-fill { height: 100%; transition: width 0.4s ease; }
    /* WEEK BODY */
    .week-body { padding: 0 20px 20px; border-top: 1px solid ${dark ? "#21262d" : "#e0e0da"}; }
    .body-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 16px; }
    @media (max-width: 700px) { .body-grid { grid-template-columns: 1fr; } .stats-strip { grid-template-columns: repeat(2,1fr); } .sidebar { display: none; } }
    .body-section-title { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: ${dark ? "#8b949e" : "#656d76"}; margin-bottom: 10px; }
    /* TASKS */
    .task-item { display: flex; align-items: flex-start; gap: 10px; padding: 7px 0; border-bottom: 1px solid ${dark ? "#21262d" : "#f0f0ea"}; }
    .task-item:last-child { border-bottom: none; }
    .task-check { width: 16px; height: 16px; accent-color: #238636; cursor: pointer; flex-shrink: 0; margin-top: 2px; }
    .task-label { font-size: 13px; line-height: 1.5; cursor: pointer; transition: color 0.15s; }
    .task-label.done { color: ${dark ? "#8b949e" : "#b0b0b0"}; text-decoration: line-through; }
    /* NOTES */
    .notes-textarea { width: 100%; background: ${dark ? "#0d1117" : "#f8f8f5"}; border: 1px solid ${dark ? "#30363d" : "#e0e0da"}; border-radius: 8px; color: ${dark ? "#c9d1d9" : "#24292f"}; font-family: 'DM Sans', sans-serif; font-size: 13px; padding: 10px; resize: vertical; min-height: 90px; transition: border-color 0.2s; outline: none; }
    .notes-textarea:focus { border-color: ${dark ? "#58a6ff" : "#0969da"}; }
    /* RESOURCES */
    .resource-link { display: flex; align-items: center; gap: 8px; padding: 7px 0; text-decoration: none; color: ${dark ? "#58a6ff" : "#0969da"}; font-size: 13px; border-bottom: 1px dashed ${dark ? "#21262d" : "#e8e8e4"}; transition: color 0.15s; }
    .resource-link:last-child { border-bottom: none; }
    .resource-link:hover { color: ${dark ? "#79c0ff" : "#0550ae"}; }
    /* PROJECT MILESTONE */
    .milestone-box { background: ${dark ? "#0e2618" : "#dafbe1"}; border: 1px solid ${dark ? "#238636" : "#a8d5b5"}; border-radius: 8px; padding: 12px; margin-top: 16px; }
    .milestone-title { font-weight: 600; font-size: 13px; color: ${dark ? "#3fb950" : "#1a7f37"}; margin-bottom: 4px; }
    .milestone-desc { font-size: 12px; color: ${dark ? "#56d364" : "#2da44e"}; line-height: 1.5; }
    /* TIP */
    .tip-box { background: ${dark ? "#191a2e" : "#f0f4ff"}; border-left: 3px solid ${dark ? "#58a6ff" : "#0969da"}; padding: 10px 14px; margin-top: 16px; border-radius: 0 8px 8px 0; }
    .tip-text { font-size: 12px; color: ${dark ? "#8b949e" : "#656d76"}; line-height: 1.6; }
    .tip-label { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: ${dark ? "#58a6ff" : "#0969da"}; margin-bottom: 4px; }
  `;
  return <style>{css}</style>;
}

// ============================================================
// PHASE COLOR MAP
// ============================================================
const PHASE_COLORS = {
  "HTML": "#e8734a", "CSS": "#4a9ede", "JavaScript": "#f0c040",
  "React": "#61dafb", "Node.js": "#68a063", "Express": "#68a063",
  "MongoDB": "#4db33d", "Deployment": "#a78bfa", "All": "#58a6ff",
};

// ============================================================
// COMPONENTS
// ============================================================
function WeekCard({ data, isOpen, onToggle }) {
  const { state, dispatch, getWeekProgress } = usePlanner();
  const pct = getWeekProgress(data.week);
  const isCompleted = pct === 100;

  return (
    <div className={`week-card ${isCompleted ? "completed" : ""}`}>
      <div className="week-header" onClick={onToggle}>
        <span className="week-num">WEEK {String(data.week).padStart(2, "0")}</span>
        <div className="week-info">
          <div className="week-title">{data.title}</div>
          <div className="week-desc">{data.description}</div>
        </div>
        <div className="week-right">
          <span className="phase-badge" style={{ background: PHASE_COLORS[data.phase] + "22", color: PHASE_COLORS[data.phase] }}>
            {data.phase}
          </span>
          <span className="week-pct" style={{ color: isCompleted ? "#3fb950" : PHASE_COLORS[data.phase] }}>
            {pct}%
          </span>
          <span className={`chevron ${isOpen ? "open" : ""}`}>▶</span>
        </div>
      </div>
      <div className="mini-progress">
        <div className="mini-fill" style={{ width: `${pct}%`, background: isCompleted ? "#238636" : PHASE_COLORS[data.phase] }} />
      </div>
      {isOpen && (
        <div className="week-body">
          <div className="body-grid">
            <div>
              <div className="body-section-title">✅ Tasks</div>
              {data.tasks.map((task, i) => {
                const key = `${data.week}-${i}`;
                const done = !!state.completed[key];
                return (
                  <div key={i} className="task-item">
                    <input type="checkbox" className="task-check" checked={done}
                      onChange={() => dispatch({ type: "TOGGLE_TASK", week: data.week, taskIndex: i })} />
                    <span className={`task-label ${done ? "done" : ""}`}
                      onClick={() => dispatch({ type: "TOGGLE_TASK", week: data.week, taskIndex: i })}>
                      {task}
                    </span>
                  </div>
                );
              })}
            </div>
            <div>
              <div className="body-section-title">📚 Resources</div>
              {data.resources.map((r, i) => (
                <a key={i} href={r.url} target="_blank" rel="noopener noreferrer" className="resource-link">
                  → {r.label}
                </a>
              ))}
              <div style={{ marginTop: "16px" }}>
                <div className="body-section-title">📝 My Notes</div>
                <textarea className="notes-textarea"
                  value={state.notes[data.week] || ""}
                  onChange={e => dispatch({ type: "SET_NOTE", week: data.week, note: e.target.value })}
                  placeholder="Write your notes, questions, or key takeaways here..." />
              </div>
            </div>
          </div>
          {data.project && (
            <div className="milestone-box">
              <div className="milestone-title">{data.project.title}</div>
              <div className="milestone-desc">{data.project.description}</div>
            </div>
          )}
          {data.tip && (
            <div className="tip-box">
              <div className="tip-label">💡 Mentor Tip</div>
              <div className="tip-text">{data.tip}</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Sidebar({ activePhase, setActivePhase }) {
  const { totalProgress, completedWeeks } = usePlanner();
  const pct = totalProgress();

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-title">{'</>'} MERN PLANNER</div>
        <div className="logo-sub">6-Month Developer Journey</div>
      </div>
      <div className="sidebar-section">
        <div className="sidebar-label">Filter by Phase</div>
        {PHASES.map(phase => (
          <button key={phase} className={`phase-btn ${activePhase === phase ? "active" : ""}`}
            onClick={() => setActivePhase(phase)}>
            <span className="phase-dot" style={{ background: PHASE_COLORS[phase] || "#8b949e" }} />
            {phase}
          </button>
        ))}
      </div>
      <div className="sidebar-progress">
        <div className="overall-label">Overall Progress</div>
        <div className="overall-pct">{pct}%</div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${pct}%`, background: "linear-gradient(90deg,#58a6ff,#3fb950)" }} />
        </div>
        <div style={{ fontSize: "11px", color: "#8b949e", marginTop: "8px" }}>{completedWeeks} / 24 weeks complete</div>
      </div>
    </aside>
  );
}

function Header({ theme, toggleTheme }) {
  return (
    <header className="header">
      <div className="header-title">📅 Weekly Roadmap</div>
      <div className="header-actions">
        <button className="theme-btn" onClick={toggleTheme}>
          {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>
    </header>
  );
}

function StatsStrip() {
  const { totalProgress, completedWeeks, state } = usePlanner();
  const totalTasks = ROADMAP_DATA.reduce((s, w) => s + w.tasks.length, 0);
  const doneTasks = Object.values(state.completed).filter(Boolean).length;
  const milestoneWeeks = ROADMAP_DATA.filter(w => w.project !== null);
  const milestoneDone = milestoneWeeks.filter(w => {
    const pct = w.tasks.filter((_, i) => state.completed[`${w.week}-${i}`]).length / w.tasks.length * 100;
    return pct === 100;
  }).length;

  const stats = [
    { val: `${totalProgress()}%`, label: "Overall Complete" },
    { val: `${completedWeeks}/24`, label: "Weeks Finished" },
    { val: `${doneTasks}/${totalTasks}`, label: "Tasks Done" },
    { val: `${milestoneDone}/5`, label: "Projects Built" },
  ];

  return (
    <div className="stats-strip">
      {stats.map((s, i) => (
        <div key={i} className="stat-card">
          <div className="stat-val">{s.val}</div>
          <div className="stat-label">{s.label}</div>
        </div>
      ))}
    </div>
  );
}

// ============================================================
// MAIN APP
// ============================================================
function App() {
  const { state, dispatch } = usePlanner();
  const [activePhase, setActivePhase] = useState("All");
  const [openWeeks, setOpenWeeks] = useState(new Set([1]));

  const theme = state.theme;
  const toggleTheme = () => dispatch({ type: "SET_THEME", theme: theme === "dark" ? "light" : "dark" });

  const toggleWeek = (week) => {
    setOpenWeeks(prev => {
      const next = new Set(prev);
      next.has(week) ? next.delete(week) : next.add(week);
      return next;
    });
  };

  const filtered = activePhase === "All"
    ? ROADMAP_DATA
    : ROADMAP_DATA.filter(w => w.phase === activePhase);

  return (
    <>
      <StyleSheet theme={theme} />
      <div className="app-container">
        <Sidebar activePhase={activePhase} setActivePhase={setActivePhase} />
        <div className="main-content">
          <Header theme={theme} toggleTheme={toggleTheme} />
          <StatsStrip />
          <div className="content-area">
            <div className="section-header">
              <div className="section-title">
                {activePhase === "All" ? "All 24 Weeks" : `${activePhase} — ${filtered.length} weeks`}
              </div>
              <div className="section-sub">
                Click any week to expand it. Check off tasks as you complete them — progress saves automatically.
              </div>
            </div>
            <div className="weeks-grid">
              {filtered.map(week => (
                <WeekCard key={week.week} data={week}
                  isOpen={openWeeks.has(week.week)}
                  onToggle={() => toggleWeek(week.week)} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default function Root() {
  return (
    <PlannerProvider>
      <App />
    </PlannerProvider>
  );
}
