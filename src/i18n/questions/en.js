// Astro questions (en), from the standalone question bank.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "What is an .astro component file?",
    "options": [
      "A pure client-side JavaScript class component",
      "A CSS file processed by Tailwind",
      "A component that combines a server-run frontmatter script with an HTML-like template in one file",
      "A JSON configuration file for the build"
    ],
    "correctIndex": 2,
    "explanation": "An .astro file has an optional frontmatter fence at the top and a template below it, and it renders to HTML on the server.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "What does the frontmatter fence --- do in an .astro file?",
    "options": [
      "It marks a client-side script bundle",
      "It defines a CSS custom property block",
      "It declares a web component custom element",
      "It marks TypeScript/JavaScript that runs on the server only and is not shipped to the browser"
    ],
    "correctIndex": 3,
    "explanation": "Code between the two --- fences runs once during build or request handling, so variables computed there land in the template but the code itself stays server-side.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Where can .astro component files live for reuse?",
    "options": [
      "Typically in src/components/, imported and used like HTML tags in other templates",
      "Only in the public/ folder",
      "Only inside node_modules",
      "Only as index entry points"
    ],
    "correctIndex": 0,
    "explanation": "Astro has no mandated folder, but src/components/ is the conventional home and components are imported by path.",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "components",
      "project-structure"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "How does an .astro component receive props?",
    "options": [
      "Through a React-style useProps hook",
      "Through Astro.props, commonly destructured in the frontmatter",
      "Through window.location props",
      "Only through CSS variables"
    ],
    "correctIndex": 1,
    "explanation": "Astro.props is an object of attributes passed by the parent; destructuring const { title } = Astro.props is idiomatic.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "components",
      "astro-apis"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "How do you type props of an .astro component?",
    "options": [
      "Add a propTypes object to the template",
      "Annotate each HTML attribute",
      "Use JSDoc on the closing tag",
      "Export an interface Props in the frontmatter and destructure Astro.props"
    ],
    "correctIndex": 3,
    "explanation": "Exporting interface Props gives type checking for the props the component accepts.",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "components",
      "typescript"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "What is the default content of a <slot /> when no children are passed?",
    "options": [
      "An error is thrown at build time",
      "The word slot is printed",
      "Fallback content written between the slot tags is rendered",
      "Nothing can ever be rendered"
    ],
    "correctIndex": 2,
    "explanation": "Any markup inside <slot>...</slot> acts as fallback shown when the parent passes no children.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "How does a named slot work in Astro?",
    "options": [
      "The parent uses a named import for each slot",
      "The child sets slot='name' on an element and the component renders it at <slot name='name' />",
      "The slot name must match a CSS class",
      "Named slots require client hydration"
    ],
    "correctIndex": 1,
    "explanation": "Named slots let a layout place header, footer or aside content into distinct regions.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components",
      "layouts"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "How can a component check whether a slot was provided?",
    "options": [
      "With Astro.slots.has('name') in the frontmatter",
      "With a CSS :has selector on slot",
      "With document.querySelector('slot')",
      "Slots cannot be detected"
    ],
    "correctIndex": 0,
    "explanation": "Astro.slots.has() returns a boolean so the component can conditionally render wrappers.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "components",
      "astro-apis"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "What happens to expressions {value} in .astro markup by default?",
    "options": [
      "The value is always rendered as raw HTML",
      "The value is sent to the client for hydration",
      "The value is inserted into the HTML and escaped to help prevent markup injection",
      "Expressions only work inside scripts"
    ],
    "correctIndex": 2,
    "explanation": "Astro escapes expression output; use set:html explicitly when raw HTML is intentional.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "What does the set:html directive do?",
    "options": [
      "It escapes HTML entities in a string",
      "It loads an external script file",
      "It sets the page charset",
      "It renders a string as raw HTML inside the element, without escaping"
    ],
    "correctIndex": 3,
    "explanation": "set:html opts out of escaping, so it must only be used with trusted markup due to XSS risk.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "What does <Fragment> do in an .astro template?",
    "options": [
      "It groups multiple elements without adding a wrapper element to the output",
      "It creates a shadow DOM boundary",
      "It downloads a client-side component",
      "It repeats its children 100 times"
    ],
    "correctIndex": 0,
    "explanation": "Fragment is useful in getStaticPaths results and as a slot wrapper; it emits no DOM node of its own.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components",
      "routing"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Which statement correctly describes Astro's islands architecture?",
    "options": [
      "Every component is a client island by default",
      "Pages are mostly static HTML and only interactive islands ship JavaScript to hydrate",
      "JavaScript runs only on the server",
      "The whole page is one hydration root like a SPA"
    ],
    "correctIndex": 1,
    "explanation": "Islands keep most of the page as zero-JS HTML and hydrate only the interactive components marked with client directives.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Why do plain .astro components ship no JavaScript by default?",
    "options": [
      "Because Astro forbids scripts",
      "Because they are converted to images",
      "Because the browser disables them",
      "Because they render fully on the server to plain HTML, with no client runtime needed"
    ],
    "correctIndex": 3,
    "explanation": "Without a client directive no framework code is sent, which keeps initial page weight low.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "components",
      "islands-and-hydration"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "What must happen before a React component can be used with a client directive in Astro?",
    "options": [
      "Rename it to .astro",
      "Add it to the public folder",
      "Install the React integration renderer and add it to astro.config",
      "Wrap it in a Fragment"
    ],
    "correctIndex": 2,
    "explanation": "Framework components need their integration added, e.g. @astrojs/react, before hydration directives work.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "configuration"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "What are the requirements for props passed to a hydrated framework component?",
    "options": [
      "They may contain live functions and DOM nodes",
      "They must be serializable, because they are embedded in the page HTML for the client",
      "They must be CSS variables",
      "Functions are called on the server after hydration"
    ],
    "correctIndex": 1,
    "explanation": "Island props cross the server/client boundary as serialized data, so functions and class instances cannot be passed.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration",
      "client-directives"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "What is the core purpose of Astro?",
    "options": [
      "Building content-focused sites that ship HTML by default and JavaScript only where interactivity is needed",
      "Building native mobile apps",
      "Running a database in the browser",
      "Replacing CSS for all styling"
    ],
    "correctIndex": 0,
    "explanation": "Astro is a web framework optimised for content sites, blogs, docs and marketing pages that need little or no JS.",
    "docUrl": "https://docs.astro.build/en/concepts/why-astro/",
    "topics": [
      "islands-and-hydration",
      "project-structure"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "What does client:load do?",
    "options": [
      "Hydrates only when scrolled into view",
      "Skips server rendering entirely",
      "Hydrates the component immediately when the page loads",
      "Defers hydration until the browser is idle"
    ],
    "correctIndex": 2,
    "explanation": "client:load is the eager option, suitable for a navigation menu or search box needed right away.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "What does client:idle do?",
    "options": [
      "Hydrates before any HTML is parsed",
      "Never hydrates without interaction",
      "Only works on mobile networks",
      "Hydrates the component after the browser reaches an idle period, following page load"
    ],
    "correctIndex": 3,
    "explanation": "client:idle uses requestIdleCallback so non-critical widgets do not compete with first paint.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "What does client:visible do?",
    "options": [
      "Hydrates the component when it scrolls into the viewport",
      "Hydrates when the tab becomes visible",
      "Hydrates only on hover",
      "Hydrates for screen-reader users only"
    ],
    "correctIndex": 0,
    "explanation": "client:visible observes the element with IntersectionObserver and hydrates it as it approaches view.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "What does client:media require?",
    "options": [
      "A viewport width in pixels only",
      "A media query string, and hydration happens when the query matches",
      "A user permission prompt",
      "A service worker registration"
    ],
    "correctIndex": 1,
    "explanation": "For example client:media='(max-width: 600px)' hydrates a mobile-only menu only on small screens.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "How does client:only differ from other client directives?",
    "options": [
      "It hydrates faster than client:load",
      "It renders twice, on server and client",
      "It disables accessibility",
      "It skips server rendering and renders the component only in the browser, with the framework name as its value"
    ],
    "correctIndex": 3,
    "explanation": "client:only='react' is for components that cannot be server-rendered; the HTML arrives after client JS runs.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Why is client:only usually avoided for important content?",
    "options": [
      "Because it requires a database",
      "Because it breaks routing",
      "Because the content is absent from the initial HTML, hurting SEO and first paint",
      "Because it only works in production"
    ],
    "correctIndex": 2,
    "explanation": "Skipping SSR means crawlers and first paint see nothing until JavaScript executes.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "islands-and-hydration",
      "client-directives"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Can a plain .astro component be given client:load?",
    "options": [
      "Yes, it then becomes a React component",
      "No. Client directives only apply to framework components from UI integrations",
      "Yes, Astro hydrates templates the same way",
      "Yes, if it is in src/pages"
    ],
    "correctIndex": 1,
    "explanation": "Hydration needs a client framework runtime; .astro components are already fully rendered HTML.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "components"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "What is a content collection in Astro?",
    "options": [
      "A typed, schema-validated set of content entries, usually Markdown/MDX files, queried with getCollection",
      "A folder of CSS files",
      "A database table managed by Astro",
      "A list of API endpoints"
    ],
    "correctIndex": 0,
    "explanation": "Content collections organise entries under src/content/ (new loader API) behind a defined schema.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Where are content collection schemas defined in the current Content Layer API?",
    "options": [
      "In astro.config.mjs only",
      "In each Markdown file frontmatter",
      "In src/content.config.ts using defineCollection with a loader and schema",
      "In public/content.json"
    ],
    "correctIndex": 2,
    "explanation": "src/content.config.ts exports collections built with defineCollection, a glob/file loader and a Zod schema.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "configuration"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "What does getCollection('blog') return?",
    "options": [
      "A single HTML string",
      "A database cursor",
      "Only the entry slugs",
      "A promise for an array of collection entries whose data matches the schema"
    ],
    "correctIndex": 3,
    "explanation": "getCollection fetches all entries of a collection; filter on entry.data in your code.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "What does getEntry(collection, id) do?",
    "options": [
      "Fetches one entry from a collection by its id",
      "Deletes an entry from disk",
      "Creates a new Markdown file",
      "Returns every entry sorted by date"
    ],
    "correctIndex": 0,
    "explanation": "getEntry is handy on a dynamic detail page to load the exact entry for Astro.params.slug.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "routing"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "How do you render a Markdown/MDX content entry body in Astro?",
    "options": [
      "Import the .md file as a string and print it",
      "Call render(entry) from astro:content and render its Content component",
      "Use innerHTML on entry.body everywhere",
      "Astro cannot render entry bodies"
    ],
    "correctIndex": 1,
    "explanation": "const { Content } = await render(entry) gives a component that renders the compiled markup.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "markdown-and-mdx"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "What value does the Zod schema in a content collection provide?",
    "options": [
      "Client-side form validation only",
      "Automatic database migrations",
      "CSS generation",
      "Runtime validation and TypeScript types for frontmatter/data at build time, failing on invalid entries"
    ],
    "correctIndex": 3,
    "explanation": "Schema errors surface during build, so malformed frontmatter is caught before deploy.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "typescript"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "What is the main benefit of MDX over plain Markdown in Astro?",
    "options": [
      "MDX compiles to native apps",
      "MDX removes the need for frontmatter forever",
      "MDX files can import and use .astro and framework components inside the content",
      "MDX only works without a build step"
    ],
    "correctIndex": 2,
    "explanation": "With the MDX integration, content files can embed interactive components and JSX-like expressions.",
    "docUrl": "https://docs.astro.build/en/guides/mdx/",
    "topics": [
      "markdown-and-mdx"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "What creates a route at /about in a default Astro project?",
    "options": [
      "A folder named about in public/",
      "A file src/pages/about.astro (or about.md / about.mdx)",
      "An entry in astro.config redirects only",
      "A component in src/components"
    ],
    "correctIndex": 1,
    "explanation": "Astro routing is file-based: files under src/pages map to URL paths.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "project-structure"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "What does src/pages/index.astro map to?",
    "options": [
      "The site root path /",
      "The /index route only, never /",
      "/home",
      "It is not routable"
    ],
    "correctIndex": 0,
    "explanation": "index files serve their directory path, so index.astro at the pages root is /.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "What does a dynamic route file such as src/pages/blog/[slug].astro need for SSG?",
    "options": [
      "Export a default API handler",
      "Add trailingSlash in frontmatter",
      "Export getStaticPaths returning params (and optional props) for every generated page",
      "Register it in astro.config routes"
    ],
    "correctIndex": 2,
    "explanation": "Without getStaticPaths the dynamic route cannot know which slugs to pre-render.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "data-fetching"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Inside a dynamic page, how do you read the current slug?",
    "options": [
      "Via props.slug only",
      "Via window.location.hash",
      "Via a CSS variable",
      "Via Astro.params.slug"
    ],
    "correctIndex": 3,
    "explanation": "Astro.params holds route parameters for the incoming request or generated path.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "routing"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "What does a rest parameter [...slug] match?",
    "options": [
      "Zero or more remaining path segments, including nested paths",
      "Exactly one segment, like [slug]",
      "Only query-string values",
      "A single character"
    ],
    "correctIndex": 0,
    "explanation": "Rest routes are the catch-all of Astro routing and can match an empty remainder too.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Which route wins when both a static and a dynamic route could match?",
    "options": [
      "The dynamic route always wins",
      "The static route takes priority over the dynamic one",
      "The one created first alphabetically wins arbitrarily",
      "Both render and are merged"
    ],
    "correctIndex": 1,
    "explanation": "Astro prioritises static segments, then dynamic segments, then rest parameters.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "When does fetching data in .astro frontmatter happen for a static site?",
    "options": [
      "On every visitor request",
      "In the browser after load",
      "Only when the user clicks",
      "At build time, and the result is baked into the generated HTML"
    ],
    "correctIndex": 3,
    "explanation": "Static output runs frontmatter during astro build; no per-request server code remains.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "What does top-level await in frontmatter enable?",
    "options": [
      "Client-side suspense boundaries",
      "Blocking the CSS parser",
      "Awaiting fetch() or other promises directly before rendering",
      "Lazy-loading components"
    ],
    "correctIndex": 2,
    "explanation": "Frontmatter is server module code, so await fetch(...) works at the top level.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "What is a layout in Astro?",
    "options": [
      "A CSS grid template file",
      "A reusable .astro component that wraps pages and provides shared structure such as head, header and footer via a slot",
      "A database schema",
      "A client-side router component"
    ],
    "correctIndex": 1,
    "explanation": "Layouts live e.g. in src/layouts/ and pages render inside their default slot.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "How does a page use a layout?",
    "options": [
      "Import it and wrap the page content, usually passing props such as title",
      "Add layout: to astro.config only",
      "Link it from a stylesheet",
      "Register it as a service worker"
    ],
    "correctIndex": 0,
    "explanation": "const page content becomes the layout's children and appears at its slot.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "components"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "How are styles inside an .astro <style> tag scoped?",
    "options": [
      "They apply globally to the whole site",
      "They apply only to the light theme",
      "They are scoped to the HTML written in that same component file",
      "They are sent to the server logs"
    ],
    "correctIndex": 2,
    "explanation": "Astro rewrites selectors with a per-component scope, so component styles do not leak out.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "How do you write truly global styles in Astro?",
    "options": [
      "Add !important everywhere",
      "Put styles in public/ only",
      "Global styles are impossible",
      "Use a <style is:global> block or import a global CSS file in a layout/frontmatter"
    ],
    "correctIndex": 3,
    "explanation": "is:global (or a plain imported stylesheet) opts out of scoping for rules like resets and typography.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "What is class:list used for?",
    "options": [
      "Conditionally including classes from strings, arrays and objects in one attribute",
      "Listing CSS files to import",
      "Defining a content collection",
      "Registering client directives"
    ],
    "correctIndex": 0,
    "explanation": "class:list={[ 'btn', { active: isActive }, extra ]} merges class lists declaratively.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Which component from astro:assets optimizes a local image?",
    "options": [
      "The img tag with loading=lazy alone",
      "The Image component, which resizes and converts the imported image at build time",
      "A background-image CSS rule",
      "The Picture element from React"
    ],
    "correctIndex": 1,
    "explanation": "Imported images under src/ get width/height and optimised formats through astro:assets.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Why prefer imported images from src/ over files in public/ for the Image component?",
    "options": [
      "Public images cannot be displayed",
      "Imported images are never optimised",
      "Public files require SSR",
      "Only imported assets are processed and type-checked with known dimensions; public/ files are served as-is"
    ],
    "correctIndex": 3,
    "explanation": "Astro can infer dimensions and generate responsive variants only for assets it processes at build time.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "project-structure"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "What must be configured to use remote images with the Image component?",
    "options": [
      "Nothing, any URL is optimised freely",
      "A database entry per image",
      "The remote image domain/pattern must be authorised in the images configuration",
      "Client:visible on the image"
    ],
    "correctIndex": 2,
    "explanation": "Allowing specific remote patterns prevents optimising arbitrary external URLs.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "configuration"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "What is the public/ directory for?",
    "options": [
      "Processed Astro components",
      "Static files copied/served as-is at the site root, such as favicon.svg referenced as /favicon.svg",
      "Server actions",
      "Build output cache"
    ],
    "correctIndex": 1,
    "explanation": "Files in public/ are not bundled or hashed; they are served verbatim at the root path.",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "project-structure",
      "images-and-assets"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Which folder holds the app source code, pages, components and content in a default project?",
    "options": [
      "src/, with routes under src/pages/",
      "public/ only",
      "dist/ (build output)",
      "node_modules/"
    ],
    "correctIndex": 0,
    "explanation": "src/ is the source root (configurable via srcDir); dist/ is generated and public/ is unprocessed assets.",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "project-structure"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "What is astro.config.mjs used for?",
    "options": [
      "Storing environment secrets",
      "Listing all blog posts",
      "The main configuration file created with defineConfig from astro/config",
      "Compiling CSS"
    ],
    "correctIndex": 2,
    "explanation": "Site URL, integrations, output mode, adapters and i18n settings live there.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Which files can contain Astro components and be imported like tags?",
    "options": [
      "Only .html files in public/",
      "Only JSON files",
      "CSS modules only",
      ".astro files, and framework components (.tsx/.vue/.svelte etc.) imported into them"
    ],
    "correctIndex": 3,
    "explanation": "Astro components are .astro files; framework components are imported into them after registering their integration.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components",
      "project-structure"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Given --- const title = 'Hello'; --- and <h1>{title}</h1>, what renders?",
    "options": [
      "<h1>Hello</h1>",
      "<h1>{title}</h1>",
      "Nothing, frontmatter cannot hold strings",
      "An error because expressions need React"
    ],
    "correctIndex": 0,
    "explanation": "Frontmatter variables are in scope for expressions in the template below the fence.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Given --- const items = ['a','b']; --- and {items.map(i => <li>{i}</li>)}, what is output?",
    "options": [
      "The array printed as [object Object]",
      "Two li elements containing a and b",
      "A single li containing ab",
      "An error: map is not allowed in Astro"
    ],
    "correctIndex": 1,
    "explanation": "Expressions can run any JS, and .map is the standard way to render lists in Astro.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Given --- const show = false; --- and {show && <p>Hi</p>}, what renders?",
    "options": [
      "<p>Hi</p>",
      "The text false printed visibly as a paragraph",
      "An <p> with an error",
      "Nothing"
    ],
    "correctIndex": 3,
    "explanation": "false && x evaluates to false, which Astro renders as nothing.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "Given <Card title='Docs' /> and frontmatter const { title } = Astro.props, what is title inside Card?",
    "options": [
      "undefined",
      "<Card>",
      "'Docs'",
      "The whole props object as a string"
    ],
    "correctIndex": 2,
    "explanation": "Attributes on the component tag become properties of Astro.props.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components",
      "astro-apis"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Given interface Props { count?: number } and <Counter /> with no count, how can count default to 5?",
    "options": [
      "Add count='5' automatically by Astro",
      "Destructure with a default: const { count = 5 } = Astro.props",
      "Set a CSS variable --count",
      "Astro throws for optional props always"
    ],
    "correctIndex": 1,
    "explanation": "Destructuring defaults are the idiomatic way to give props fallback values.",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "components",
      "typescript"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "Layout has <slot /> and page writes <Layout><p>Body</p></Layout>. Where does Body appear?",
    "options": [
      "Wherever the layout places its default slot",
      "At the top of <head> always",
      "Only inside a <footer>",
      "It is discarded unless named"
    ],
    "correctIndex": 0,
    "explanation": "Unnamed children go to the default slot, which the layout positions in its markup.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "components"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Layout has <slot name='header' /> and page writes <h1 slot='header'>T</h1> inside Layout. What happens?",
    "options": [
      "The h1 is duplicated in every slot",
      "Named slot content is ignored",
      "The h1 renders at the layout's header slot position",
      "An error: slot attribute is HTML-only"
    ],
    "correctIndex": 2,
    "explanation": "Child elements with a slot attribute fill matching named slots in the component.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "Component has <slot>fallback text</slot> and is used as <Note /> with no children. What renders?",
    "options": [
      "Empty output, fallback never renders",
      "The literal tag <slot>",
      "An error at build",
      "fallback text"
    ],
    "correctIndex": 3,
    "explanation": "Fallback content inside slot tags renders when no children are provided.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Given --- const html = '<b>bold</b>'; --- and <div set:html={html} />, what is inserted?",
    "options": [
      "Raw HTML that renders as bold text",
      "Escaped text &lt;b&gt;bold&lt;/b&gt;",
      "The variable name html",
      "Nothing, set:html is invalid"
    ],
    "correctIndex": 0,
    "explanation": "set:html disables escaping, so the string is parsed as markup.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "Given --- const html = '<b>bold</b>'; --- and <div>{html}</div>, what does the visitor see?",
    "options": [
      "Bold text",
      "The literal text <b>bold</b>",
      "Nothing",
      "A syntax error"
    ],
    "correctIndex": 1,
    "explanation": "Plain expressions are escaped, so tags show as text rather than markup.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Adding class:list={['card', { featured: true }, hidden && 'hidden']} with hidden=false results in which classes?",
    "options": [
      "card featured hidden",
      "Only hidden",
      "card true false",
      "card featured"
    ],
    "correctIndex": 3,
    "explanation": "Objects include keys with truthy values; false && 'hidden' contributes nothing.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "A page contains <style> h1 { color: red; } </style> in its own .astro file. Which h1 elements turn red?",
    "options": [
      "Every h1 on the site including child components",
      "Only h1 elements added by JavaScript",
      "Foundationally those in that component's own template, not child components' internal h1s",
      "No h1, Astro ignores style tags"
    ],
    "correctIndex": 2,
    "explanation": "Scoped styles are rewritten per component file and apply to markup originating in that file.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "To style a :root reset once for the whole site, which approach is correct in Astro?",
    "options": [
      "Add the reset to every component's scoped style",
      "Put the rules in a global stylesheet imported by the layout or a <style is:global> block",
      "Set is:global on the html element",
      "Astro forbids global CSS"
    ],
    "correctIndex": 1,
    "explanation": "Global CSS must opt out of scoping via is:global or a normal imported CSS file.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "layouts"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Given <Counter client:load /> for a React counter above the fold, when does it become interactive?",
    "options": [
      "Immediately after page load",
      "Only after scrolling to it",
      "After the browser is idle, possibly minutes later",
      "Never, client:load disables JS"
    ],
    "correctIndex": 0,
    "explanation": "client:load hydrates eagerly on load, ideal for above-the-fold interactive elements.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "A testimonial carousel halfway down a long page uses client:visible. When does its JS load?",
    "options": [
      "Immediately on page load",
      "Only on hover",
      "When the carousel scrolls into (or near) the viewport",
      "At build time"
    ],
    "correctIndex": 2,
    "explanation": "IntersectionObserver triggers hydration as the island approaches the viewport.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "A desktop-only toolbar uses client:media='(min-width: 1024px)'. On a phone it should:",
    "options": [
      "Hydrate immediately anyway",
      "Fail to build",
      "Render on the server only with JS forced",
      "Not hydrate until/unless the media query matches"
    ],
    "correctIndex": 3,
    "explanation": "Media-gated hydration matches or stays dormant depending on viewport at load and resize.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "<Widget client:only='react' /> in SSR output: what HTML does the server emit for Widget?",
    "options": [
      "effectively a placeholder; the component renders only in the browser",
      "Fully server-rendered Widget HTML",
      "Widget source code as text",
      "An error page"
    ],
    "correctIndex": 0,
    "explanation": "client:only skips SSR, so first paint has no Widget markup until the client bundle runs.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "islands-and-hydration"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Passing a function onClick={fn} as a prop to a hydrated React island will:",
    "options": [
      "Work exactly like props in a pure SPA",
      "Fail or be dropped, because island props must be serializable across the boundary",
      "Be executed on the server per click",
      "Be converted to a string handler name"
    ],
    "correctIndex": 1,
    "explanation": "Serialized props cannot carry functions; handle interaction inside the island instead.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "A markdown file with frontmatter --- title: Post --- is added to a blog content collection. How is title accessed?",
    "options": [
      "Via Astro.props.title automatically",
      "Via entry.frontmatter.title in the new API",
      "Via window.__title on the client",
      "Via entry.data.title after fetching the entry"
    ],
    "correctIndex": 3,
    "explanation": "Collection schemas type entry.data from frontmatter fields.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Given const posts = await getCollection('blog'); data fetched at build. Filtering drafts is done by:",
    "options": [
      "Adding ?draft=false to the URL",
      "A getCollection option {published:true} built in",
      "posts.filter(p => !p.data.draft) in frontmatter or getStaticPaths",
      "CSS display:none in production"
    ],
    "correctIndex": 2,
    "explanation": "getCollection returns all entries; filtering on entry.data fields is application code.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "In a detail page: const entry = await getEntry('blog', Astro.params.slug); const { Content } = await render(entry); What renders the body?",
    "options": [
      "entry.body printed directly as a component",
      "<Content />",
      "<slot />",
      "Astro.props.Content"
    ],
    "correctIndex": 1,
    "explanation": "render(entry) returns Content (and headings); rendering it outputs the compiled entry markup.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "markdown-and-mdx"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "getStaticPaths in blog/[slug].astro returns posts.map(p => ({ params: { slug: p.id }, props: { post: p } })). On the page:",
    "options": [
      "Astro.props.post gives that path's entry while Astro.params.slug gives its slug",
      "props is merged into Astro.params.slug",
      "getStaticPaths result is ignored at runtime",
      "Each path renders every post"
    ],
    "correctIndex": 0,
    "explanation": "Params fill the route pattern; props are forwarded to the page component.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "data-fetching"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Fetching a CMS in frontmatter: const res = await fetch(url); const data = await res.json(). This runs:",
    "options": [
      "In the browser via a service worker",
      "Only in dev mode",
      "On the server during build (static) or request (SSR), not in the visitor's browser",
      "At the moment a link is clicked"
    ],
    "correctIndex": 2,
    "explanation": "Frontmatter code is server code; visitors receive baked HTML for static output.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Which file path creates the route /blog/hello-world/ for a blog post slug hello-world?",
    "options": [
      "src/pages/blog/hello-world.html.log",
      "src/components/[slug].astro",
      "public/blog/hello-world/index.html by hand only",
      "src/pages/blog/[slug].astro with getStaticPaths returning that slug"
    ],
    "correctIndex": 3,
    "explanation": "Dynamic routes generate one page per returned params value.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "src/pages/docs/[...slug].astro visiting /docs/a/b/c: Astro.params.slug is:",
    "options": [
      "'a/b/c'",
      "['a','b','c'] as an array",
      "undefined",
      "Only 'a', the rest is query string"
    ],
    "correctIndex": 0,
    "explanation": "Rest params join the remaining segments into one path string in Astro.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "astro-apis"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Importing a layout: import Layout from '../layouts/Base.astro'; then <Layout title='Home'>...</Layout>. title is available inside Base as:",
    "options": [
      "Layout.title global",
      "Astro.props.title",
      "frontmatter.title of the page (shared scope)",
      "document.title only"
    ],
    "correctIndex": 1,
    "explanation": "Each component has its own frontmatter scope; data crosses via props.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "astro-apis"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "An .astro page imports a global sheet: import '../styles/global.css' in frontmatter. Effect:",
    "options": [
      "It becomes a scoped style for one element",
      "It is copied to public/ unprocessed",
      "It only loads after hydration",
      "The CSS is bundled and included on pages using that import"
    ],
    "correctIndex": 3,
    "explanation": "Plain CSS imports in frontmatter are processed by Astro/Vite like other assets.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "project-structure"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "Using <Image src={hero} alt='Team' /> where hero is imported from src/assets/hero.jpg, width/height props are:",
    "options": [
      "Required, otherwise build fails for local images",
      "Taken from CSS",
      "Inferred automatically from the imported image metadata",
      "Set by the browser only at runtime"
    ],
    "correctIndex": 2,
    "explanation": "astro:assets knows local image dimensions and can infer them for layout stability.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "src/assets/logo.svg is referenced from public-style path '/logo.svg' but also copied to public/. Result:",
    "options": [
      "They are bundled with a hashed name automatically",
      "public/ files serve at root and are not processed by astro:assets",
      "They must use Image to display at all",
      "They appear under /public/logo.svg only"
    ],
    "correctIndex": 1,
    "explanation": "public/ maps to the web root verbatim; src/ assets get processing and hashing.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "project-structure"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "<Picture src={hero} formats={['avif','webp']} /> generates:",
    "options": [
      "A picture element with multiple format sources so browsers pick a supported optimised variant",
      "Only a JPEG fallback, ignoring formats",
      "Pure CSS gradients",
      "A video element"
    ],
    "correctIndex": 0,
    "explanation": "Picture extends Image with several generated formats via srcset/source elements.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "In frontmatter: const links = await (await fetch(api)).json(); console.log(links.length). In a static build this log appears:",
    "options": [
      "In every visitor's browser console",
      "Only when a link is clicked",
      "In the build terminal during astro build",
      "Never, frontmatter cannot log"
    ],
    "correctIndex": 2,
    "explanation": "Build-time frontmatter runs in Node during build, so logs go to the build output.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Which import gives optimized image components?",
    "options": [
      "import { Image } from 'astro:content'",
      "import Image from 'astro:components'",
      "import { img } from 'astro:images'",
      "import { Image } from 'astro:assets'"
    ],
    "correctIndex": 3,
    "explanation": "astro:assets exports Image and Picture in current Astro.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "astro-apis"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "In an .mdx file, importing a React counter and writing <Counter client:load /> will:",
    "options": [
      "Render and hydrate the counter island inside the MDX content",
      "Fail because MDX cannot contain components",
      "Strip the client directive silently in all cases",
      "Convert it to plain text"
    ],
    "correctIndex": 0,
    "explanation": "MDX with the integration supports components and client directives like .astro pages.",
    "docUrl": "https://docs.astro.build/en/guides/mdx/",
    "topics": [
      "markdown-and-mdx",
      "client-directives"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "A .md page in src/pages/guide.md is visited at:",
    "options": [
      "It is not routable; only .astro routes",
      "/guide, rendered with the default Markdown handling / layout conventions",
      "/pages/guide",
      "/guide.md literally only"
    ],
    "correctIndex": 1,
    "explanation": "Markdown files in pages become routes just like .astro pages.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx",
      "routing"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Frontmatter in a Markdown page sets layout: ../../layouts/Blog.astro. What happens?",
    "options": [
      "The layout file is deleted",
      "Astro ignores layout in Markdown pages always",
      "The page becomes a client component",
      "The Markdown content renders inside that layout's slot"
    ],
    "correctIndex": 3,
    "explanation": "Markdown pages support a layout frontmatter property applied to their output.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "markdown-and-mdx"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "export const prerender = false in a page of a site using an SSR adapter means:",
    "options": [
      "The page is excluded from the build",
      "JavaScript is disabled on the page",
      "That page is rendered on the server per request instead of pre-rendered at build",
      "The page is rendered only in dev"
    ],
    "correctIndex": 2,
    "explanation": "Per-route prerender opt-out mixes static and server-rendered pages under SSR output.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "routing"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "SSR adapter chosen in config: adapter: node({ mode: 'standalone' }). What does it provide?",
    "options": [
      "A static CDN upload only",
      "A Node server entrypoint that serves the built SSR app",
      "A database connection",
      "Automatic client hydration for .astro files"
    ],
    "correctIndex": 1,
    "explanation": "Adapters plug Astro's server rendering into a runtime such as Node, Vercel or Cloudflare.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "configuration"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "In middleware (src/middleware.ts) calling next() after setting Astro.locals.user does what?",
    "options": [
      "Continues to the page/endpoint, with locals available to that handler",
      "Stops the request with 500",
      "Redirects to /user",
      "Writes to localStorage"
    ],
    "correctIndex": 0,
    "explanation": "Middleware wraps request handling; context.locals flows to the matched route.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "Astro.cookies.set('session', token, { path: '/', httpOnly: true }) in SSR frontmatter:",
    "options": [
      "Writes document.cookie in the browser",
      "Stores the token in localStorage",
      "Sets a cookie on the response that client JavaScript cannot read when httpOnly is true",
      "Only works in static builds per request"
    ],
    "correctIndex": 2,
    "explanation": "Server cookies are set via APIContext/Astro.cookies during request handling.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Returning Astro.redirect('/login') from a protected page frontmatter:",
    "options": [
      "Client-side history push only",
      "Renders /login inside the current page slot",
      "Throws unless output is static",
      "Sends the visitor to /login with a redirect response"
    ],
    "correctIndex": 3,
    "explanation": "Astro.redirect produces a redirect response usable in pages, endpoints and middleware contexts.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "routing"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "In an endpoint src/pages/api/time.ts exporting GET, a request to /api/time runs the handler with context containing:",
    "options": [
      "request, params, cookies, url and other APIContext values",
      "window and document",
      "Astro.props of a page",
      "Only the raw Node req, no context object"
    ],
    "correctIndex": 0,
    "explanation": "Endpoints receive an APIContext argument summarising the request.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "astro-apis"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "An endpoint returns new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } }). Client receives:",
    "options": [
      "An HTML page render of data",
      "A JSON response body with that content type",
      "A downloadable .astro file",
      "Nothing, endpoints must return HTML"
    ],
    "correctIndex": 1,
    "explanation": "Endpoints return standard Response objects, enabling JSON, text, files and more.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "A POST endpoint reads its JSON body via await context.request.json(). This requires:",
    "options": [
      "client:load on the endpoint",
      "A form with method GET",
      "Putting the endpoint in public/",
      "Server rendering for that endpoint (adapter output), as bodies do not exist at static build time"
    ],
    "correctIndex": 3,
    "explanation": "Request bodies are runtime data, so the endpoint must execute per request.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "Dynamic endpoint src/pages/api/[id].ts handling /api/42 gets the id via:",
    "options": [
      "Astro.props.id automatically in endpoints",
      "query string ?id=42 only",
      "context.params.id (or destructured { params })",
      "request.slug"
    ],
    "correctIndex": 2,
    "explanation": "Dynamic endpoint segments populate params on APIContext.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "astro-apis"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Config site: 'https://example.com' is mainly used for:",
    "options": [
      "The dev server port",
      "Generating correct absolute/canonical URLs and feeds/sitemap entries",
      "Database connection strings",
      "Selecting the CSS framework"
    ],
    "correctIndex": 1,
    "explanation": "The site option anchors absolute URL generation across the build.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Setting base: '/docs' in astro.config affects:",
    "options": [
      "The public path prefix the site is served under, so asset/page URLs carry /docs",
      "The CSS base font size",
      "The first content collection name",
      "Only the dev server hostname"
    ],
    "correctIndex": 0,
    "explanation": "base matches project-site deployments under a subpath such as GitHub Pages project folders.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "A server action defined with defineAction is normally invoked from a form by:",
    "options": [
      "POSTing to a manually invented /api/action URL with GET",
      "Calling it from a web worker",
      "Using the action in the form's action attribute in an .astro page",
      "Exporting it from public/"
    ],
    "correctIndex": 2,
    "explanation": "Astro generates the endpoint plumbing; the form posts to the action handler.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "A defineAction input schema z.object({ email: z.string().email() }) rejects an invalid email by:",
    "options": [
      "Calling the handler anyway with email undefined",
      "Crashing the whole server process",
      "Redirecting to /404 always",
      "Returning a validation error result/response before the handler runs with bad input"
    ],
    "correctIndex": 3,
    "explanation": "Action schemas validate input server-side before handler execution.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Adding the ClientRouter (view transitions) component to a layout head makes same-origin links:",
    "options": [
      "Navigate by swapping the DOM with a transition instead of full page reloads",
      "Reload the entire page from the network every click",
      "Open in a new tab",
      "Require every page to be an SPA route"
    ],
    "correctIndex": 0,
    "explanation": "The router intercepts eligible navigations and animates between pages while preserving persist elements.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Two elements share transition:name='hero' across pages. During navigation Astro:",
    "options": [
      "Duplicates both permanently",
      "Animates/morphs the first into the second as a shared-element transition",
      "Throws a duplicate-name error",
      "Only works for images in public/"
    ],
    "correctIndex": 1,
    "explanation": "Matching transition names pair elements across the old and new documents.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "What is the purpose of transition:persist on an element?",
    "options": [
      "To keep the element (and its state/DOM) across view-transition navigations instead of recreating it",
      "To persist form data to a database",
      "To make the element sticky positioned",
      "To force a full page reload"
    ],
    "correctIndex": 0,
    "explanation": "Persisted elements survive ClientRouter navigations, so e.g. a playing audio player keeps playing.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "How does Astro's view transitions router handle an unsupported browser?",
    "options": [
      "It crashes the navigation",
      "With fallback behaviour such as a plain swap without fancy animation on the fallback option",
      "It forces a download of the page",
      "It disables all links"
    ],
    "correctIndex": 1,
    "explanation": "ClientRouter supports a fallback option so older browsers still navigate, just without animated transitions.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "What is a server Action in Astro?",
    "options": [
      "A middleware function",
      "A CSS animation",
      "A static asset optimizer",
      "A typed, schema-validated server function callable from forms or client code, generated with defineAction"
    ],
    "correctIndex": 3,
    "explanation": "Actions run on the server with validated input and return serializable data or errors.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Where do server actions get defined in a typical Astro project?",
    "options": [
      "Inside public/",
      "In astro.config only",
      "In a dedicated actions module such as src/actions/index.ts, exported as a server object",
      "As client directives"
    ],
    "correctIndex": 2,
    "explanation": "Actions are TypeScript server code collected from the actions definition file.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "project-structure"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "How can a server action be called from frontend code without a form?",
    "options": [
      "Via window.fetch to a hand-written URL only",
      "Import actions from astro:actions and await the action call, handling its data/error result",
      "By dispatching a CustomEvent",
      "Only forms can ever call actions"
    ],
    "correctIndex": 1,
    "explanation": "The generated client helper posts to the action endpoint and returns parsed results.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "What does defineAction's accept option control?",
    "options": [
      "How input is parsed, e.g. JSON data versus form data",
      "Which CSS framework to use",
      "The action's route name in pages",
      "Client hydration timing"
    ],
    "correctIndex": 0,
    "explanation": "accept: 'form' parses FormData against the schema; the default expects JSON-style data.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "What kind of values can a server action handler return to the client?",
    "options": [
      "DOM nodes and live functions",
      "Unserializable class instances with methods",
      "Serializable data; errors should be thrown as ActionError for structured handling",
      "Anything never crosses the wire"
    ],
    "correctIndex": 2,
    "explanation": "Action results cross HTTP, so they must serialize like island props.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "What is an endpoint in Astro?",
    "options": [
      "A UI component with client:load",
      "A CSS utility class",
      "A build plugin",
      "A file under src/pages that exports HTTP method handlers (GET, POST, ...) returning a Response"
    ],
    "correctIndex": 3,
    "explanation": "Endpoints power APIs, feeds and webhooks from the pages directory.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Which HTTP methods can an endpoint export handlers for?",
    "options": [
      "Common methods such as GET, POST, PUT, PATCH, DELETE (and HEAD/OPTIONS paths via handlers)",
      "Only GET",
      "Only POST from forms",
      "Methods are chosen in astro.config"
    ],
    "correctIndex": 0,
    "explanation": "Exporting const POST = ... registers that method for the route.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "What does prerender mean for an endpoint in an SSR-capable site?",
    "options": [
      "Endpoints cannot be pre-rendered",
      "prerender = true builds the response at build time; false (the SSR default with an adapter) runs it per request",
      "prerender exports are client-only",
      "It selects the HTTP method"
    ],
    "correctIndex": 1,
    "explanation": "Static endpoints are great for feeds generated from build-time content.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "What is output: 'server' in astro config requiring?",
    "options": [
      "A database",
      "Client hydration for all pages",
      "Static hosting only",
      "An adapter for the target runtime, because pages render per request"
    ],
    "correctIndex": 3,
    "explanation": "Server output needs an adapter such as Node, Vercel or Cloudflare to execute requests.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "configuration"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "What is the default output mode in Astro?",
    "options": [
      "'server' with on-demand rendering",
      "'spa' client-only",
      "'static': pages pre-render at build time by default",
      "'hybrid' forced CSR"
    ],
    "correctIndex": 2,
    "explanation": "Astro defaults to static generation; SSR is opted into per site or per route.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "How do you mix static and server-rendered pages in one Astro project?",
    "options": [
      "Use two separate projects only",
      "Use server output with an adapter and set export const prerender = true on pages/endpoints that should be static",
      "Astro forbids mixing",
      "Add client static directives"
    ],
    "correctIndex": 1,
    "explanation": "Per-route prerender flags let a mostly-static site server-render only dynamic routes.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "routing"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "What is middleware in Astro?",
    "options": [
      "Server code in src/middleware.ts wrapping requests, able to redirect, rewrite or enrich context before the route runs",
      "A React higher-order component",
      "A CSS preprocessor",
      "A client-side router plugin"
    ],
    "correctIndex": 0,
    "explanation": "defineMiddleware from astro:middleware runs ahead of pages and endpoints on the server.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "What are Astro.locals used for?",
    "options": [
      "Persisting data in localStorage",
      "Storing build-time collection entries",
      "Passing per-request values from middleware to pages/endpoints/actions via context.locals",
      "Global CSS variables"
    ],
    "correctIndex": 2,
    "explanation": "Locals are request-scoped, typeable via an interface declared in env.d.ts.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "What does Astro.url contain in a page?",
    "options": [
      "Only the domain string",
      "The URL of the previous page always",
      "A CSS url() reference",
      "A URL object for the current request/page URL"
    ],
    "correctIndex": 3,
    "explanation": "Astro.url exposes pathname, search params and origin for server code.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "How do you read a query parameter in SSR frontmatter?",
    "options": [
      "Via Astro.url.searchParams.get('q')",
      "Via window.location in frontmatter",
      "Via Astro.params.query",
      "Via a content collection filter automatically"
    ],
    "correctIndex": 0,
    "explanation": "Search params live on the URL object during request handling.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "What does Astro.request represent on the server?",
    "options": [
      "A client-side fetch promise",
      "The incoming Request object, with headers, method and body streams",
      "The build-time fetch cache",
      "A DOM XMLHttpRequest"
    ],
    "correctIndex": 1,
    "explanation": "It mirrors the web-standard Request used by endpoints and SSR pages.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "What is Astro.generator?",
    "options": [
      "A random content generator",
      "The build-time image generator",
      "A server action factory",
      "A meta string identifying Astro as the generator, e.g. for <meta name='generator'>"
    ],
    "correctIndex": 3,
    "explanation": "It lets templates stamp generator metadata without hardcoding the version string.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "What does Astro.site return?",
    "options": [
      "The current visitor's IP",
      "A list of all routes",
      "The configured site URL as a URL object, if site is set in the config",
      "The adapter's server object"
    ],
    "correctIndex": 2,
    "explanation": "Site-based absolute URLs are built from this value.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "configuration"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "How does trailingSlash configuration affect generated URLs?",
    "options": [
      "It trims CSS whitespace",
      "It controls whether page URLs end with a slash, e.g. /about/ versus /about",
      "It sorts routes",
      "It changes hydration timing"
    ],
    "correctIndex": 1,
    "explanation": "'always', 'never' and 'ignore' are the trailingSlash modes.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "What does build.format: 'directory' versus 'file' change?",
    "options": [
      "Whether pages emit as folder/index.html or as flat .html files in dist",
      "The CSS output format",
      "The image format default",
      "Endpoint method names"
    ],
    "correctIndex": 0,
    "explanation": "It shapes the static output tree for different hosting rewrites.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "What is the outDir config option?",
    "options": [
      "Where source components live",
      "The cache folder for images",
      "The directory astro build writes generated output to, dist by default",
      "The server actions folder"
    ],
    "correctIndex": 2,
    "explanation": "Changing outDir only matters for custom pipelines; it must not be the source tree.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "project-structure"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "How do environment variables prefixed with PUBLIC_ behave?",
    "options": [
      "They are always secret",
      "They are deleted at build",
      "They only work in CSS",
      "They are exposed to client-side code through import.meta.env"
    ],
    "correctIndex": 3,
    "explanation": "The PUBLIC_ prefix marks values safe to embed in browser bundles.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "data-fetching"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "How are non-public environment variables treated?",
    "options": [
      "Available on the server but not sent to the browser",
      "Also embedded in client JS",
      "Shown in view-source by design",
      "Stored in localStorage automatically"
    ],
    "correctIndex": 0,
    "explanation": "Secrets must stay server-side; only prefixed variables cross to the client.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "What does the integrations array in astro.config do?",
    "options": [
      "Lists npm devDependencies to install",
      "Adds official/community integrations such as React, MDX, Tailwind support or sitemap",
      "Defines content collections",
      "Stores API keys"
    ],
    "correctIndex": 1,
    "explanation": "Integrations extend Astro with renderers, plugins and build features.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "What is the i18n option in astro.config for?",
    "options": [
      "Translating the build terminal output",
      "Automatic machine translation of content",
      "Image localisation",
      "Declaring locales and routing behaviour for multilingual sites"
    ],
    "correctIndex": 3,
    "explanation": "defaultLocale, locales and routing options drive locale-prefixed routes and helpers.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "configuration"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "With prefixDefaultLocale: true, where is the default locale served?",
    "options": [
      "At the root and also /en, duplicated routes",
      "Only on a subdomain",
      "Under its locale prefix too, e.g. /en/about is the English about page",
      "Nowhere; the default locale is unserved"
    ],
    "correctIndex": 2,
    "explanation": "Prefixing the default locale makes every language live under /<locale>/ uniformly.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "routing"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "What helper builds a localized URL in Astro i18n routing?",
    "options": [
      "Astro.cookies.getLocale()",
      "getRelativeLocaleUrl from astro:i18n",
      "window.__locale()",
      "useI18nRouter from react-router"
    ],
    "correctIndex": 1,
    "explanation": "The helper applies the configured prefix strategy for a target locale.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "astro-apis"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "What does Astro.currentLocale return?",
    "options": [
      "The locale of the current page/request in an i18n-configured site",
      "The visitor's system language always",
      "The first locale in config regardless of route",
      "undefined in all contexts by design"
    ],
    "correctIndex": 0,
    "explanation": "It reflects the matched locale for the current route.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "astro-apis"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "How is a custom 404 page provided in Astro?",
    "options": [
      "By setting errorPage in config only",
      "By a public/404.html processed by Astro",
      "By creating src/pages/404.astro",
      "Astro always uses its built-in page only"
    ],
    "correctIndex": 2,
    "explanation": "A 404.astro page is rendered for unmatched routes.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "What is a redirect declared in astro.config redirects for?",
    "options": [
      "Client-side history state",
      "Image resizing redirects",
      "Collection entry renames",
      "Mapping an old path to a new one with a status, handled by routing/hosting rules"
    ],
    "correctIndex": 3,
    "explanation": "Config redirects keep old links working after restructuring.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Which files does Astro treat as static assets not to process?",
    "options": [
      "Everything placed under public/, served/copied verbatim",
      "Everything under src/assets",
      "Only .txt files anywhere",
      "Files with is:inline"
    ],
    "correctIndex": 0,
    "explanation": "public/ bypasses the asset pipeline entirely.",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "project-structure",
      "images-and-assets"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "What is src/env.d.ts typically for in an Astro project?",
    "options": [
      "Storing API secrets",
      "Type declarations such as astro/client types and custom Locals/import.meta.env interfaces",
      "Content collection data",
      "Compiled CSS output"
    ],
    "correctIndex": 1,
    "explanation": "/// <reference types='astro/client' /> and interface declarations live here.",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "typescript",
      "project-structure"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "How is TypeScript checked across .astro files?",
    "options": [
      "Only by Vite at runtime",
      "Manually inspecting templates",
      "tsc cannot parse .astro so no checking exists",
      "With astro check, using @astrojs/check and typescript as dev dependencies"
    ],
    "correctIndex": 3,
    "explanation": "astro check type-checks frontmatter, templates and config in one command.",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "What does the Image component do with width/height for remote images?",
    "options": [
      "Always inferred perfectly like local imports",
      "Ignored completely, images cannot render",
      "They are not inferred; you should provide dimensions (or accept layout risk) for remote sources",
      "Set from the alt text"
    ],
    "correctIndex": 2,
    "explanation": "Only processed local assets carry built-in metadata like intrinsic dimensions.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "What do widths and sizes props on Image/Picture control?",
    "options": [
      "The CSS width of the container only",
      "Responsive variants: which widths to generate and the sizes hint for srcset selection",
      "Server cache TTL",
      "Alt text length"
    ],
    "correctIndex": 1,
    "explanation": "Generating multiple widths lets browsers pick an appropriately sized image.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Which Astro static-site benefit follows from build-time data fetching?",
    "options": [
      "Fast CDN serving with no runtime server cost for those pages",
      "Every visit hits an API origin",
      "Personalisation per visitor by default",
      "Client-side rendering of all data"
    ],
    "correctIndex": 0,
    "explanation": "Pages are baked once at build, so hosting is cheap static files.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "deployment"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Where would you put a <ViewTransitions />/ClientRouter component?",
    "options": [
      "In each island component",
      "In astro.config only",
      "In the layout's <head> so every page using the layout gains transitions",
      "In a CSS file"
    ],
    "correctIndex": 2,
    "explanation": "The router component must be present per page; layouts are the natural single place.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions",
      "layouts"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "What is the modern name of Astro's view transitions router component (Astro 5+)?",
    "options": [
      "RouterView from astro:router",
      "TransitionLink from astro:links",
      "SPARouter in astro:config",
      "ClientRouter from astro:transitions, replacing the former ViewTransitions name"
    ],
    "correctIndex": 3,
    "explanation": "Astro 5 renamed ViewTransitions to ClientRouter while keeping the same feature set.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "What happens on a same-origin link click when ClientRouter is active?",
    "options": [
      "Astro fetches the next page, swaps the document and animates, instead of a full reload",
      "The browser always reloads from network",
      "Navigation is blocked until JS downloads everything",
      "Only hash changes are intercepted"
    ],
    "correctIndex": 0,
    "explanation": "Client-side navigation fetches HTML and applies the transition to the new document.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Which attribute opts an individual link out of the view transitions router?",
    "options": [
      "client:reload",
      "data-astro-reload on the anchor",
      "rel='norouter'",
      "target='_self'"
    ],
    "correctIndex": 1,
    "explanation": "data-astro-reload forces a standard full navigation for that link.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "What does define:vars do on a script or style tag?",
    "options": [
      "Defines CSS custom properties globally",
      "Creates a content collection",
      "Loads a framework integration",
      "It exposes frontmatter variables to that inline script/style by serializing them in"
    ],
    "correctIndex": 3,
    "explanation": "For inline scripts, define:vars injects the listed values as variables in the browser.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components",
      "astro-apis"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "What is <script is:inline> for?",
    "options": [
      "Bundling it with all other scripts",
      "Hydrating an island",
      "Emitting the script unprocessed/unbundled, exactly as written",
      "Scoping it to a component"
    ],
    "correctIndex": 2,
    "explanation": "is:inline opts out of Astro's script processing pipeline (useful for third-party snippets).",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "By default, how does Astro handle a <script> in an .astro component?",
    "options": [
      "It is copied verbatim from public/",
      "It processes and bundles it like other assets, deduplicating repeated scripts",
      "It is executed on the server",
      "It is ignored entirely"
    ],
    "correctIndex": 1,
    "explanation": "Processed scripts are extracted, bundled and deduplicated across pages.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components",
      "configuration"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "What does <style is:inline> do?",
    "options": [
      "Outputs the style unprocessed and unscoped",
      "Scopes it to the component",
      "Minifies it mandatorily",
      "Moves it to a CSS file in public/"
    ],
    "correctIndex": 0,
    "explanation": "is:inline on style skips scoping/processing, similar to scripts.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "How do you deploy a purely static Astro site?",
    "options": [
      "You must always rent a Node server",
      "Adapters are mandatory for static",
      "Run astro build and host the dist/ output on any static host (or GitHub Pages with base set)",
      "Deployment requires SSR"
    ],
    "correctIndex": 2,
    "explanation": "Static output is plain HTML/CSS/JS files anywhere static hosting works.",
    "docUrl": "https://docs.astro.build/en/basics/deploy-your-site/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "For GitHub Pages project sites, which base setting is typical?",
    "options": [
      "base: 'https://github.com/...'",
      "No base ever works on project sites",
      "base must be the server port",
      "base matching the repository subpath, or a relative base './' depending on setup"
    ],
    "correctIndex": 3,
    "explanation": "Assets must resolve under /<repo>/, so base aligns emitted URLs with the subpath.",
    "docUrl": "https://docs.astro.build/en/basics/deploy-your-site/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "What does an SSR adapter ultimately enable?",
    "options": [
      "Running Astro's server rendering inside a specific runtime/platform (Node, Vercel, Netlify, Cloudflare, etc.)",
      "Optimising images only",
      "Generating sitemaps",
      "Hydrating .astro components"
    ],
    "correctIndex": 0,
    "explanation": "Each adapter implements the server entrypoint for its platform.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "deployment"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Which statement about build-time vs request-time frontmatter is correct?",
    "options": [
      "Static frontmatter runs in the browser",
      "Both run server code; static builds run it once at build, SSR runs it per request",
      "SSR frontmatter never runs on a server",
      "Frontmatter only exists in dev mode"
    ],
    "correctIndex": 1,
    "explanation": "The timing differs by output mode, but execution is always server-side.",
    "docUrl": "https://docs.astro.build/en/concepts/how-astro-works/",
    "topics": [
      "data-fetching",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "Given const isAdmin = true in frontmatter and {isAdmin ? <p>Admin</p> : <p>Guest</p>}, output is:",
    "options": [
      "<p>Guest</p>",
      "Both paragraphs",
      "The literal ternary code",
      "<p>Admin</p>"
    ],
    "correctIndex": 3,
    "explanation": "Ternary expressions are the usual conditional-rendering pattern in Astro templates.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "Given const n = 3 and <p>{n + 1}</p>, what shows?",
    "options": [
      "n + 1 as text",
      "3",
      "4",
      "An error: expressions cannot do math"
    ],
    "correctIndex": 2,
    "explanation": "Any JS expression can be interpolated inside braces.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Frontmatter: const { show = true } = Astro.props; template {show && 'yes'}. Called as <C show={false} /> renders:",
    "options": [
      "yes",
      "Nothing (false renders as empty)",
      "The text false",
      "An error"
    ],
    "correctIndex": 1,
    "explanation": "show=false short-circuits the && expression as before.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "A component defines Props { items: string[] } and maps items to <li>. Called with items={['x','y']}, output has:",
    "options": [
      "Two li elements, x and y",
      "One li containing 'x,y' joined unexpectedly",
      "A build error because arrays need keys in Astro templates",
      "JSON text"
    ],
    "correctIndex": 0,
    "explanation": "Astro templates happily map arrays without React-style keys.",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "components",
      "typescript"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "Layout: <aside><slot name='side' /></aside><main><slot /></main>. Page passes <p slot='side'>S</p><p>M</p>. Result:",
    "options": [
      "S and M both in main, slot attribute ignored",
      "Only M renders; named slot content dropped",
      "S inside the aside and M inside main",
      "S renders twice"
    ],
    "correctIndex": 2,
    "explanation": "Named children fill their named slots; unnamed children fill the default slot.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "Component checks Astro.slots.has('header') and renders a header wrapper only if true. Called without header slot:",
    "options": [
      "An empty header always renders",
      "Build fails",
      "The slot fallback header renders instead (if defined) regardless",
      "The wrapper is skipped"
    ],
    "correctIndex": 3,
    "explanation": "has() lets the component branch on provided content; combined with fallbacks both patterns coexist.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "components"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "Given <div class:list={['a', ['b', 'c'], { d: true, e: false }]} />, final class is:",
    "options": [
      "a b c d",
      "a [b,c] {d:true}",
      "Only c",
      "a b c d e"
    ],
    "correctIndex": 0,
    "explanation": "Nested arrays flatten and object keys with truthy values are included by class:list.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "<style is:global> body { margin: 0; } </style> in one layout: effect is:",
    "options": [
      "It applies only inside that component's fragment children",
      "The body reset applies sitewide on pages using that layout",
      "It is type-checked as TS",
      "Nothing, is:global is invalid"
    ],
    "correctIndex": 1,
    "explanation": "is:global opts the rules out of component scoping.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "layouts"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "<style> .x :global(.y) { color: red; } </style>: the :global(.y) part matches:",
    "options": [
      "Only .y inside this component",
      "Nothing, styles cannot target children",
      "The html element only",
      "Any .y element, even from child components/slotted markup"
    ],
    "correctIndex": 3,
    "explanation": ":global() escapes Astro's scoping for a specific selector.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "A page is 90% static text with one small <SearchBox client:visible /> near the bottom. Initial JS payload is:",
    "options": [
      "The full page framework bundle",
      "A React SPA bundle for the whole page",
      "Minimal: the search island hydrates only when scrolled near view",
      "All component code duplicated per island"
    ],
    "correctIndex": 2,
    "explanation": "Islands plus visible hydration keep initial JS proportional to interactivity.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration",
      "client-directives"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "Two independent React islands on one page each have their own state. They:",
    "options": [
      "Automatically share one global React tree",
      "Operate independently; state is per-island unless you share it via props/store outside",
      "Must be merged into one component to work",
      "Synchronize via Astro.props"
    ],
    "correctIndex": 1,
    "explanation": "Each island is its own hydration root with isolated state.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "Props for an island: <Chart data={points} client:load /> where points is a plain array of objects from frontmatter. This works because:",
    "options": [
      "Plain arrays/objects are serializable across the island boundary",
      "Any JS value including functions works",
      "Astro deep-clones class instances",
      "Props are read from the DOM after load"
    ],
    "correctIndex": 0,
    "explanation": "Serializable data is inlined for the client component to consume.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration",
      "data-fetching"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "Calling <TodoList client:idle /> vs client:load: the practical difference is:",
    "options": [
      "idle never hydrates",
      "load renders only on the server",
      "idle defers hydration until the browser is idle after load, load hydrates immediately",
      "idle requires scrolling"
    ],
    "correctIndex": 2,
    "explanation": "Both server-render; idle simply postpones the JS cost.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "<Popup client:media='(prefers-reduced-motion: no-preference)' /> hydrates when:",
    "options": [
      "Always, media queries are ignored",
      "Only after a click",
      "At build time",
      "The user's reduced-motion media query does not match reduce, i.e. animations allowed"
    ],
    "correctIndex": 3,
    "explanation": "Media directives evaluate arbitrary CSS media queries in the browser.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "A Svelte counter used as <Counter client:load /> fails to hydrate. Likely missing step:",
    "options": [
      "Installing and adding the Svelte integration (@astrojs/svelte) to astro.config",
      "Renaming it to .astro",
      "Adding it to public/",
      "Wrapping it in a form"
    ],
    "correctIndex": 0,
    "explanation": "Each framework needs its renderer integration registered.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "configuration"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "Content config: schema z.object({ title: z.string(), draft: z.boolean().default(false) }). An entry lacking draft gets:",
    "options": [
      "A build validation error",
      "draft = false, via the Zod default, and passes validation",
      "draft = undefined crashing filters assuming boolean",
      "The entry is silently dropped"
    ],
    "correctIndex": 1,
    "explanation": "Zod defaults apply during collection schema parsing.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Entry frontmatter has rating: 'five' but schema says rating: z.number(). Build result:",
    "options": [
      "rating becomes 5 automatically",
      "Entry renders with rating coerced silently",
      "Only a browser console warning",
      "Validation error naming the entry and field; build fails"
    ],
    "correctIndex": 3,
    "explanation": "Schema mismatch is a build-time error in content collections.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "posts.filter(p => p.data.publishedAt > new Date()).sort(...) in frontmatter sorts blog entries by:",
    "options": [
      "File system mtimes only",
      "Entry ids alphabetically regardless",
      "Their schema-typed publishedAt date fields, ascending/descending per your comparator",
      "Nothing, dates cannot be compared"
    ],
    "correctIndex": 2,
    "explanation": "Typed data fields (dates become Date objects) support normal JS sorting.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "Glob loader: glob({ pattern: '**/*.md', base: './src/data/posts' }) loads entries from:",
    "options": [
      "Only files committed to git",
      "Markdown files under src/data/posts into the collection",
      "Remote URL globs (that is a different need)",
      "CSS files only"
    ],
    "correctIndex": 1,
    "explanation": "The glob loader reads local files matching the pattern under base.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "In MDX: import Chart from '../components/Chart.jsx'; then <Chart client:visible data={[1,2]} /> in prose. Result:",
    "options": [
      "An interactive chart island embedded in the article flow",
      "Markdown parser strips unknown tags",
      "Chart must move to a .astro page",
      "client directives are invalid in MDX"
    ],
    "correctIndex": 0,
    "explanation": "MDX supports components and directives just like .astro templates.",
    "docUrl": "https://docs.astro.build/en/guides/mdx/",
    "topics": [
      "markdown-and-mdx",
      "client-directives"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "MDX file uses {frontmatter.title} style expressions? Correct modern approach is:",
    "options": [
      "Astro.props.frontmatter.title inside .mdx automatically",
      "window.frontmatter in the browser",
      "Access frontmatter values through the MDX page's props/layout chain",
      "MDX cannot reference frontmatter at all"
    ],
    "correctIndex": 2,
    "explanation": "In an MDX page, frontmatter fields are available as props to the page/layout chain.",
    "docUrl": "https://docs.astro.build/en/guides/mdx/",
    "topics": [
      "markdown-and-mdx",
      "astro-apis"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Route priority test: files about.astro, [page].astro, [...rest].astro. Request /about resolves to:",
    "options": [
      "[...rest].astro",
      "[page].astro",
      "Ambiguous; Astro picks rest",
      "about.astro (static wins)"
    ],
    "correctIndex": 3,
    "explanation": "Static segments outrank dynamic, which outrank rest parameters.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "Request /x/y/z with [page].astro and [...rest].astro present resolves to:",
    "options": [
      "[...rest].astro with Astro.params.rest = 'x/y/z'",
      "[page].astro with page='x'",
      "404, rest cannot match slashes",
      "about.astro"
    ],
    "correctIndex": 0,
    "explanation": "Only the rest route can match multiple segments.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "export async function getStaticPaths() { const res = await fetch(cms); const posts = await res.json(); return posts.map(...)} in a static build runs fetch:",
    "options": [
      "Per visitor in the browser",
      "Once at build time in Node",
      "Per island hydration",
      "Only in dev"
    ],
    "correctIndex": 1,
    "explanation": "getStaticPaths is build-time server code for static generation.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "routing"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "getStaticPaths returns [{ params: { slug: 'a' } }, { params: { slug: 'a' } }] duplicate. Result:",
    "options": [
      "Astro auto-deduplicates silently guaranteed",
      "Second entry overwrites the first page's props",
      "Build always succeeds with two identical pages linked",
      "Duplicate generated path; slugs in getStaticPaths must be unique"
    ],
    "correctIndex": 3,
    "explanation": "Duplicates are a programmer error; keep slugs unique in getStaticPaths.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "Astro.params.slug on a generated /blog/hello page from getStaticPaths props { post } and params { slug: 'hello' }:",
    "options": [
      "Astro.params.slug === post object",
      "undefined, params only exist in SSR",
      "Astro.params.slug === 'hello'",
      "Equal to the full URL"
    ],
    "correctIndex": 2,
    "explanation": "Params are available in both SSG-generated and SSR pages.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "astro-apis"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "Frontmatter import: import posts from '../data/posts.json'; then map posts. In a static build:",
    "options": [
      "Fetched again per visitor from /data/posts.json",
      "The JSON is bundled at build and baked into generated pages",
      "Sent as a separate public file automatically",
      "Invalid; JSON imports need fetch"
    ],
    "correctIndex": 1,
    "explanation": "Local imports are resolved by Vite/Astro at build time.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "Promise.all([fetch(a), fetch(b)]).then(...) pattern in frontmatter is used to:",
    "options": [
      "Fetch multiple resources concurrently instead of sequentially, then render",
      "Create client-side routes",
      "Hydrate islands in parallel",
      "Validate content schemas"
    ],
    "correctIndex": 0,
    "explanation": "Parallel awaits reduce build/request latency for independent calls.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "A static page fetches https://api.example.com/items at build; the API is down during deploy. Result:",
    "options": [
      "Visitors see an error page now; build succeeded earlier",
      "Astro caches API forever by default",
      "Build fails (or yields error/empty) and deploy does not silently ship stale data unless handled",
      "The page renders in the browser instead"
    ],
    "correctIndex": 2,
    "explanation": "Static fetching couples deploy success to API availability unless you handle failures.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "deployment"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "In SSR frontmatter: if (!Astro.cookies.has('session')) return Astro.redirect('/login'); Logged-out visitors:",
    "options": [
      "See the protected content briefly",
      "Receive a 404",
      "Have a cookie created automatically",
      "Get redirected to /login before rendering"
    ],
    "correctIndex": 3,
    "explanation": "cookies.has + redirect is a common server-side auth gate pattern.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Middleware rewrites /old to /new via context.rewrite('/new'). The visitor:",
    "options": [
      "Sees /new content at the /old URL (rewrite, not redirect)",
      "Is redirected with a 302 to /new visibly",
      "Gets a 404",
      "Loads the page twice in the browser"
    ],
    "correctIndex": 0,
    "explanation": "rewrite serves another route under the original URL.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "context.locals.role set in middleware is read in a page as:",
    "options": [
      "props.role automatically",
      "Astro.locals.role in that page's frontmatter",
      "localStorage.role",
      "A CSS variable --role"
    ],
    "correctIndex": 1,
    "explanation": "Locals flow from middleware into route handlers for the same request.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "Endpoint: export const POST = async ({ request }) => { const body = await request.json(); return Response.json({ ok: true, echo: body }) }. Calling it with JSON returns:",
    "options": [
      "An HTML error because POST needs a form",
      "405 because endpoints are GET-only",
      "A redirect to /api",
      "The same JSON echoed back under echo with ok:true"
    ],
    "correctIndex": 3,
    "explanation": "Endpoints accept request bodies and can respond with Response.json().",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "Endpoint file api/feed.xml.ts exporting GET returning XML string with Content-Type application/rss+xml serves:",
    "options": [
      "A page component named feed.xml",
      "Nothing; dots in routes are forbidden",
      "An RSS feed at /api/feed.xml generated from server data",
      "Only in client JS"
    ],
    "correctIndex": 2,
    "explanation": "Endpoints are the standard way to emit feeds, sitemaps and webhooks.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "A static endpoint (prerender = true) returning JSON from a collection:",
    "options": [
      "Runs per request on a server",
      "Generates the JSON file at build into dist at the endpoint route",
      "Requires an adapter",
      "Cannot access content collections"
    ],
    "correctIndex": 1,
    "explanation": "Pre-rendered endpoints behave like static pages for build-time data.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "Form in .astro: <form method='POST' action={actions.subscribe}> with schema email. On submit:",
    "options": [
      "Astro routes the POST to the subscribe action handler with validated input",
      "Browser navigates to a hand-written /subscribe page",
      "Action runs in the browser",
      "Nothing happens without JS frameworks"
    ],
    "correctIndex": 0,
    "explanation": "Actions are designed for progressive-enhancement forms posting to generated endpoints.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "Action handler throws new ActionError({ code: 'UNAUTHORIZED', message: 'Log in' }). A form caller checking result.error sees:",
    "options": [
      "A raw stack trace page",
      "Silent success",
      "An error with code UNAUTHORIZED and that message, not an unhandled 500 crash",
      "The exception swallowed with no signal"
    ],
    "correctIndex": 2,
    "explanation": "ActionError produces structured, handleable errors for clients.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "Client code: const { data, error } = await actions.getPost({ id: 'x' }); When handler succeeds:",
    "options": [
      "data is the raw HTTP Response",
      "error holds the post",
      "You must parse HTML manually",
      "data holds the handler's serializable return value; error undefined"
    ],
    "correctIndex": 3,
    "explanation": "The actions client returns a { data, error } result object.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "defineAction({ accept: 'form', input: schema, handler }) parsing is chosen when:",
    "options": [
      "The caller submits FormData from a <form>, so fields map onto the schema",
      "Calling from JS with typed objects (JSON is default there)",
      "GET endpoints",
      "Static builds"
    ],
    "correctIndex": 0,
    "explanation": "accept:'form' converts FormData entries according to the Zod schema.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "Header nav island uses transition:persist and the user clicks a link with ClientRouter active. The nav:",
    "options": [
      "Is recreated and closes every navigation",
      "Keeps its DOM/state (e.g. open menu) across the page swap",
      "Is removed from the new page",
      "Forces full reloads"
    ],
    "correctIndex": 1,
    "explanation": "Persisted elements are carried over during view-transition navigations.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Link with data-astro-reload clicked while ClientRouter is installed does what?",
    "options": [
      "Animate like all links",
      "Open a new tab",
      "Fail to navigate",
      "A normal full-page navigation, bypassing the router"
    ],
    "correctIndex": 3,
    "explanation": "data-astro-reload opts that anchor out of client-side routing.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "Images on /gallery and matching image on /detail share transition:name='photo-1'. Navigating:",
    "options": [
      "Both images disappear",
      "A duplicate-name error stops the build",
      "The photo animates/morphs from grid position to detail position",
      "Only text transitions are possible"
    ],
    "correctIndex": 2,
    "explanation": "Shared-element transitions pair same-named elements across documents.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions",
      "images-and-assets"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "astro.config i18n: { defaultLocale: 'en', locales: ['en','fr'], routing: { prefixDefaultLocale: false } }. The English home is at:",
    "options": [
      " /en/ and /fr/ both prefixed",
      "/ while French home is /fr/",
      "/en is home, root 404s",
      "Only /fr exists"
    ],
    "correctIndex": 1,
    "explanation": "Without prefixing the default locale, it serves at the root and others get prefixes.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "configuration"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "getRelativeLocaleUrl('fr', 'about') with prefixDefaultLocale false yields:",
    "options": [
      "/fr/about",
      "about (no prefix ever)",
      "/fr (locale only, path dropped)",
      "https://fr.example.com/about"
    ],
    "correctIndex": 0,
    "explanation": "The helper prefixes non-default locales with the given path.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "astro-apis"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "A page at /fr/about differs from /en/about mainly by:",
    "options": [
      "Astro auto-translates all text",
      "Different component files are mandatory per locale",
      "Astro.currentLocale === 'fr' vs 'en', and the content/strings your code selects per locale",
      "CSS flips automatically"
    ],
    "correctIndex": 2,
    "explanation": "Astro routes by locale; translation content is your responsibility.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "routing"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "Config: site undefined, but a component builds canonical from Astro.url. Sitemap integration needs:",
    "options": [
      "SSR adapter",
      "BASE environment only",
      "Nothing; it guesses domains",
      "A configured site URL to emit absolute URLs"
    ],
    "correctIndex": 3,
    "explanation": "Absolute URL generation requires knowing the canonical origin.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Vite config extension in astro.config (vite: { plugins: [...] }) is how you:",
    "options": [
      "Add Vite plugins such as Tailwind's Vite plugin into Astro's pipeline",
      "Replace Astro entirely",
      "Define content schemas",
      "Register routes manually"
    ],
    "correctIndex": 0,
    "explanation": "The vite key merges extra Vite plugin/option config into Astro's build.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Given <style> .btn { padding: 1rem; } </style> and <button class='btn'>Go</button> in same file, button gets:",
    "options": [
      "No styling because Astro strips style tags",
      "Padding from the scoped .btn rule in that component",
      "Padding only after hydration",
      "A global reset"
    ],
    "correctIndex": 1,
    "explanation": "Scoped styles apply to elements originating in the same component template.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "Given --- const res = await fetch(url); const data = await res.json(); --- data in template is:",
    "options": [
      "A pending promise auto-resolved by template",
      "Browser localStorage data",
      "Rendered HTML string",
      "Parsed JSON from the server fetch, available for rendering"
    ],
    "correctIndex": 3,
    "explanation": "Awaited fetch/json in frontmatter makes plain data available to expressions.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "Given getCollection sorted copy: [...posts].sort((a,b)=>a.data.title.localeCompare(b.data.title)), original posts array:",
    "options": [
      "Is also sorted in place",
      "Becomes empty",
      "Is unchanged because spread creates a copy before sorting",
      "Is mutated to strings"
    ],
    "correctIndex": 2,
    "explanation": "Copy-then-sort avoids mutating the fetched array, useful when reusing it.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "What command creates a new Astro project?",
    "options": [
      "npm init vue",
      "npx vite create-app astro",
      "astro new-server",
      "npm create astro (or pnpm create astro / yarn create astro)"
    ],
    "correctIndex": 3,
    "explanation": "The create-astro scaffolder (npm create astro@latest) sets up a starter project.",
    "docUrl": "https://docs.astro.build/en/install-and-setup/",
    "topics": [
      "project-structure",
      "configuration"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Which command runs the dev server?",
    "options": [
      "astro build --serve",
      "astro publish",
      "astro dev (via npm run dev in the starter)",
      "node src/pages/index.astro"
    ],
    "correctIndex": 2,
    "explanation": "astro dev starts the local development server with HMR.",
    "docUrl": "https://docs.astro.build/en/reference/cli-reference/",
    "topics": [
      "configuration",
      "project-structure"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Which command produces the production build?",
    "options": [
      "astro dev --prod",
      "astro build, writing output to dist/ by default",
      "astro export",
      "npm start always builds"
    ],
    "correctIndex": 1,
    "explanation": "astro build generates static output or the server bundle depending on config.",
    "docUrl": "https://docs.astro.build/en/reference/cli-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "What does astro preview do?",
    "options": [
      "Serves the built output locally to sanity-check the production bundle",
      "Runs the dev server with HMR",
      "Uploads to hosting",
      "Regenerates types only"
    ],
    "correctIndex": 0,
    "explanation": "preview is for verifying dist/ before deploying.",
    "docUrl": "https://docs.astro.build/en/reference/cli-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "What does astro check add beyond astro build?",
    "options": [
      "Image optimization passes",
      "Deployment to adapters",
      "Type checking of .astro files, frontmatter and TS via @astrojs/check",
      "Content translation"
    ],
    "correctIndex": 2,
    "explanation": "Builds transpile without full type-checking; astro check adds the type pass.",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "How are framework component props typed when passing data from .astro?",
    "options": [
      "Astro infers child props automatically from usage always",
      "Props must be declared in astro.config",
      "window props typing",
      "Normal TS props on the component; Astro.props on the .astro side and the component's own Props type are independent"
    ],
    "correctIndex": 3,
    "explanation": "Each component declares its own props contract; the caller must satisfy it.",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "typescript",
      "components"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "What is the purpose of /// <reference types='astro/client' /> in env.d.ts?",
    "options": [
      "It pulls in Astro's ambient client types for .astro files and assets like images and import.meta.env",
      "It registers a service worker",
      "It declares server actions",
      "It imports global CSS"
    ],
    "correctIndex": 0,
    "explanation": "The reference line is the standard way to get Astro types in editors/tsc.",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "typescript",
      "project-structure"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Which TypeScript strictness applies to frontmatter types?",
    "options": [
      "Frontmatter is JavaScript only, types stripped silently without checking",
      "Frontmatter is real TS: annotations, interfaces and generics work as in .ts modules",
      "Only JSDoc allowed",
      "Types are client-only"
    ],
    "correctIndex": 1,
    "explanation": "the fence accepts TS syntax and astro check validates it.",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "typescript",
      "components"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "What is the default port behaviour of astro dev?",
    "options": [
      "8080 always",
      "3000 always like React",
      "A random port you must discover from config file",
      "It serves on 4321 by default, incrementing if busy"
    ],
    "correctIndex": 3,
    "explanation": "4321 is Astro's conventional dev port.",
    "docUrl": "https://docs.astro.build/en/reference/cli-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "How is the site URL used by the official sitemap integration?",
    "options": [
      "It only sets <title>",
      "It requires SSR",
      "It prefixes every route with the configured site origin to form absolute loc entries",
      "It stores URLs in a database"
    ],
    "correctIndex": 2,
    "explanation": "Sitemaps mandate absolute URLs, hence the site option.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "What does compressHTML-like build behaviour generally aim at?",
    "options": [
      "Translating content",
      "Smaller static HTML output by trimming insignificant whitespace in generated pages",
      "Hydrating islands faster",
      "Encrypting pages"
    ],
    "correctIndex": 1,
    "explanation": "Compression options trade build CPU for smaller files; exact behaviour is config-dependent.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Which folder is generated by astro build and should not be hand-edited?",
    "options": [
      "dist/ (or the configured outDir)",
      "src/pages",
      "public",
      "src/content"
    ],
    "correctIndex": 0,
    "explanation": "dist is build output; CI/hosting regenerates it.",
    "docUrl": "https://docs.astro.build/en/basics/deploy-your-site/",
    "topics": [
      "deployment",
      "project-structure"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "What is an adapter's role at deploy time for SSR?",
    "options": [
      "It converts .astro to React",
      "It optimizes images only",
      "It packages the server rendering into the target platform's runnable format/entrypoint",
      "It replaces the content collections"
    ],
    "correctIndex": 2,
    "explanation": "Adapters bridge Astro's server runtime to Node, Vercel, Netlify, Cloudflare and similar.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "deployment"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Which output is appropriate for a blog that needs a live JSON search endpoint per request?",
    "options": [
      "Pure static with client fetch to a dead endpoint",
      "client:only on every page",
      "Public folder scripts",
      "Server output (or static + prerender=false on just the endpoint) with an adapter"
    ],
    "correctIndex": 3,
    "explanation": "Runtime endpoints need server execution; the rest of the blog can stay static.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "What does sessions (Astro server sessions) provide in current Astro, conceptually?",
    "options": [
      "Server-side session storage accessed via context, separate from cookies themselves",
      "Client localStorage sync",
      "Static generation sessions",
      "Image CDN sessions"
    ],
    "correctIndex": 0,
    "explanation": "Astro.sessions stores per-visitor server data keyed by a cookie.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Why keep secrets out of PUBLIC_ environment variables?",
    "options": [
      "They are slower",
      "PUBLIC_ values are embedded in client bundles visible to anyone",
      "They break builds",
      "They only work in dev"
    ],
    "correctIndex": 1,
    "explanation": "Anything shipped to browsers is public by definition.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "How should a CSS framework like Tailwind typically be integrated in modern Astro?",
    "options": [
      "By copying compiled CSS into src/pages",
      "Tailwind cannot work with static HTML",
      "Only via client:load on a style tag",
      "Via its Vite plugin (or the official integration) configured in astro.config, with utility classes in templates"
    ],
    "correctIndex": 3,
    "explanation": "Astro is framework-agnostic for CSS; official Tailwind setup plugs into Vite/integrations.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "configuration"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "What is CSS nesting support in Astro component styles?",
    "options": [
      "Nesting requires Sass always",
      "Astro flattens nesting manually only",
      "Modern CSS nesting works in scoped <style> blocks as authored, compiled by the CSS pipeline",
      "Nested rules are invalid"
    ],
    "correctIndex": 2,
    "explanation": "Astro passes component CSS through its styling pipeline which handles nesting per modern browser/build support.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "What is a global stylesheet's advantage over repeating scoped resets?",
    "options": [
      "It guarantees zero CSS on every page",
      "One import in a layout applies resets/typography to every page consistently",
      "It hydrates faster",
      "It is required for dark mode"
    ],
    "correctIndex": 1,
    "explanation": "Shared global CSS avoids duplication and keeps base styles uniform.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "layouts"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "How is dark mode typically implemented with Astro's theme-agnostic templates?",
    "options": [
      "With CSS media queries or a class/data-theme on <html> toggled by a small inline script, styling via CSS variables",
      "Astro has a built-in dark: directive for components",
      "Dark mode needs SSR per request",
      "Only Tailwind can do dark mode"
    ],
    "correctIndex": 0,
    "explanation": "Astro leaves theming to CSS; layouts paint variables and a script may toggle a class.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "layouts"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "What does the defer attribute / loading strategy discussion mean for images in Astro?",
    "options": [
      "All images must be eager",
      "Astro forbids lazy images",
      "Below-fold optimized images benefit from lazy loading hints while hero images should load eagerly",
      "loading is a client directive"
    ],
    "correctIndex": 2,
    "explanation": "Native loading attributes still apply to rendered img tags from Image components.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "What does fetching priority / preload style hints aim to achieve for hero images?",
    "options": [
      "Delay all fonts",
      "Disable image optimization",
      "Render the image on the server only",
      "Fetch the LCP hero image early without blocking CSS/JS"
    ],
    "correctIndex": 3,
    "explanation": "Resource hints prioritise critical images discovered late in HTML.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Which Astro feature generates responsive image variants from one source?",
    "options": [
      "Image/Picture from astro:assets with widths generating multiple resized files and srcset",
      "manual CSS background resizing",
      "public folder copies in several sizes you maintain",
      "SVGs only"
    ],
    "correctIndex": 0,
    "explanation": "astro:assets can emit several widths/formats automatically at build.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "How do SVG assets from src/ behave when imported in Astro?",
    "options": [
      "SVGs must be converted to PNG always",
      "Imported SVGs can be used as images/components depending on import form, and public SVGs are referenced directly",
      "astro:assets cannot handle SVG",
      "SVGs require SSR adapters"
    ],
    "correctIndex": 1,
    "explanation": "SVG handling depends on import path; optimised raster processing targets bitmap formats primarily.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "project-structure"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "What is the difference between a Markdown page and a content collection entry?",
    "options": [
      "They are identical concepts",
      "Collections cannot contain Markdown",
      "Pages cannot use layouts",
      "Pages in src/pages become routes directly; collection entries are data you query and render inside your own routes/layouts"
    ],
    "correctIndex": 3,
    "explanation": "Collections decouple content storage from routing, adding schemas and querying.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "markdown-and-mdx",
      "routing"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Why use content collections instead of loose Markdown files in src/pages for a blog?",
    "options": [
      "Markdown pages cannot be styled",
      "Collections render without layouts",
      "You gain schema validation, typed data, querying and separation of content from routes",
      "Pages are deprecated for blogs"
    ],
    "correctIndex": 2,
    "explanation": "Collections are the recommended blog architecture once content grows beyond trivial pages.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "What does the glob loader's generateId option do (conceptually)?",
    "options": [
      "Generates database primary keys",
      "Customises how entry ids are derived from file paths",
      "Creates random slugs at runtime",
      "Assigns collection positions alphabetically"
    ],
    "correctIndex": 1,
    "explanation": "Entry ids default from relative paths; generateId lets you reshape them.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "What is a file loader useful for?",
    "options": [
      "Loading structured data files (JSON/YAML) as a typed collection without a folder of Markdown",
      "Loading CSS frameworks",
      "Fetching remote APIs per request",
      "Hydrating islands"
    ],
    "correctIndex": 0,
    "explanation": "The file loader turns single data files into schema-validated entries.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "How are Markdown headings extracted from a rendered entry?",
    "options": [
      "Parse entry.body with regex in templates",
      "headings are only in MDX",
      "render(entry) also returns headings metadata alongside Content",
      "Astro cannot provide headings"
    ],
    "correctIndex": 2,
    "explanation": "The render result includes headings for tables of contents.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "markdown-and-mdx"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "What is the remark/rehype plugin extensibility point in Astro Markdown?",
    "options": [
      "Plugins run in the browser per click",
      "Plugins replace layouts",
      "Plugins are client directives",
      "markdown rehypePlugins/remarkPlugins config extends processing of Markdown/MDX HTML trees"
    ],
    "correctIndex": 3,
    "explanation": "Astro exposes unified/remark/rehype hooks in the Markdown configuration.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx",
      "configuration"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Which statement about <Content /> from render(entry) in .astro is correct?",
    "options": [
      "It renders compiled Markdown/MDX including embedded components per file type",
      "It prints raw Markdown source as text",
      "It requires client hydration always",
      "It only works for .md, never .mdx"
    ],
    "correctIndex": 0,
    "explanation": "render() produces the right component for the entry's file type.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "markdown-and-mdx"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "What is a realistic use for an endpoint returning text/plain?",
    "options": [
      "Rendering blog articles",
      "Health checks, robots-style responses, webhooks acknowledgements and plain-text payloads",
      "Hydrating components",
      "Styling pages"
    ],
    "correctIndex": 1,
    "explanation": "Endpoints are protocol-level responses, not just JSON APIs.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Request handling order conceptually in SSR Astro is:",
    "options": [
      "Browser JS runs first, server second",
      "Static files always preempt middleware",
      "Adapters handle requests before Astro config loads",
      "Middleware wraps the matched page/endpoint/action handler, which runs with APIContext/Astro globals"
    ],
    "correctIndex": 3,
    "explanation": "The server pipeline is middleware -> route handler.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "What does a rewrite preserve that a redirect does not?",
    "options": [
      "HTTP status 200 by making it a redirect",
      "Query strings uniquely",
      "The original URL in the address bar",
      "Cookies automatically"
    ],
    "correctIndex": 2,
    "explanation": "Rewrites serve different content under the same URL; redirects change the URL.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "routing"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "When would you choose Astro.redirect over config redirects?",
    "options": [
      "Never, config redirects cover dynamic targets",
      "When the target depends on request data such as auth state or cookies",
      "Only for image URLs",
      "When the target is a content collection"
    ],
    "correctIndex": 1,
    "explanation": "Request-time redirects can branch on cookies, headers or params; config redirects are static maps.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "routing"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Which is the correct way to read a cookie server-side?",
    "options": [
      "Astro.cookies.get('name')?.value in request-time server code",
      "document.cookie in frontmatter",
      "Astro.props.cookies",
      "localStorage in SSR"
    ],
    "correctIndex": 0,
    "explanation": "Cookies API reads request cookies and can set response cookies.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "What does Astro.cookies.delete do?",
    "options": [
      "Deletes files from disk",
      "Removes entries from a collection",
      "Expires a cookie by setting it with deletion semantics on the response",
      "Clears localStorage"
    ],
    "correctIndex": 2,
    "explanation": "Cookie deletion is issuing an expired Set-Cookie.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "In an action handler, how do you access request cookies?",
    "options": [
      "Astro.cookies global also works in actions like pages",
      "window.document.cookie server-side",
      "props.cookies",
      "Via context.cookies from the handler's second/context parameter"
    ],
    "correctIndex": 3,
    "explanation": "Action handlers receive context with request, cookies, locals and more.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "astro-apis"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "In middleware, setting a response header is done by:",
    "options": [
      "Mutating/returning the response from next() or context, e.g. response.headers.set(...)",
      "Adding a <meta> in a layout only",
      "Astro.props.headers",
      "CSS cannot set headers"
    ],
    "correctIndex": 0,
    "explanation": "Middleware can post-process the Response returned by next().",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "What is onRequest in middleware?",
    "options": [
      "A client router hook",
      "The exported function defineMiddleware wraps, invoked for each matching server request",
      "A build hook only",
      "A CSS pseudo class"
    ],
    "correctIndex": 1,
    "explanation": "export const onRequest = defineMiddleware(...) is the entrypoint.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "What does experimental or advanced config generally signal?",
    "options": [
      "Stable APIs only",
      "Deprecated removal notices",
      "Production secrets storage",
      "Features that may change between minor versions; use deliberately"
    ],
    "correctIndex": 3,
    "explanation": "Experimental flags are opt-in and unstable by definition.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "What is the role of src/content.config.ts filename in new projects versus old content/config.ts?",
    "options": [
      "Both are the same file duplicated",
      "content.config.ts is for CSS",
      "New Content Layer projects define collections in src/content.config.ts at the src root",
      "Old path is src/pages/content.ts"
    ],
    "correctIndex": 2,
    "explanation": "Astro moved collection config to src/content.config.ts with loaders.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "project-structure"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "How do you sort typed collection entries by date descending?",
    "options": [
      "Sort by entry.id always descending",
      "entries.sort((a,b) => b.data.date.getTime() - a.data.date.getTime()) using schema dates",
      "CSS order property changes array order",
      "getCollection has a sort option built in"
    ],
    "correctIndex": 1,
    "explanation": "Dates from schemas are Date objects sortable with comparators.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "What does getStaticPaths returning props enable compared with fetching inside the page?",
    "options": [
      "Data fetched once in getStaticPaths is passed per-path to the page without refetching per route code path",
      "Props are serialized to the client permanently",
      "Params become unnecessary",
      "SSR becomes required"
    ],
    "correctIndex": 0,
    "explanation": "Props pattern avoids duplicate fetching logic in each generated page.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "routing"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "What is the trade-off of SSG versus SSR for a docs site with occasional dynamic search API?",
    "options": [
      "Everything must be SSR",
      "Everything must be static",
      "Pre-render docs statically and server-render only the search endpoint for freshness",
      "Islands replace SSR endpoints"
    ],
    "correctIndex": 2,
    "explanation": "Hybrid per-route rendering matches cost to dynamism.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "deployment"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "What does adapter: vercel() style configuration imply for deployment?",
    "options": [
      "Any static host works unchanged for SSR",
      "No build output is produced",
      "Pages become client-only",
      "Astro builds functions/routes in Vercel's expected format for that adapter"
    ],
    "correctIndex": 3,
    "explanation": "Platform adapters shape output to platform conventions.",
    "docUrl": "https://docs.astro.build/en/basics/deploy-your-site/",
    "topics": [
      "deployment",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "How does Astro.env / typed env schema help (conceptually in server code)?",
    "options": [
      "Declared env vars get validated, typed access on the server instead of loosely reading import.meta.env strings",
      "It exposes secrets to browsers",
      "It replaces astro.config site",
      "It stores content"
    ],
    "correctIndex": 0,
    "explanation": "Typed env schemas validate runtime configuration at server start.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "What is a realistic reason to keep most pages static even in an SSR project?",
    "options": [
      "Static pages cannot use components",
      "Performance and cost: static pages serve from CDN without function invocations",
      "SSR forbids collections",
      "Adapters dislike static routes"
    ],
    "correctIndex": 1,
    "explanation": "Prerendered routes avoid per-request compute.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "deployment"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Which combination gives zero-JS for a page with a map embed and a counter button?",
    "options": [
      "Whole page client:only React",
      "Every component hydrated with client:load",
      "Server actions for the counter increment only",
      "Static .astro page plus the counter as a framework island with client:visible, map as plain iframe/embed markup"
    ],
    "correctIndex": 3,
    "explanation": "Only genuinely interactive pieces ship JS, on their own schedules.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration",
      "client-directives"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "What does the <slot /> fallback pattern NOT do?",
    "options": [
      "It renders fallback",
      "It accepts children",
      "It does not fetch nested data itself; it only renders provided or fallback markup",
      "It can be conditionally checked"
    ],
    "correctIndex": 2,
    "explanation": "Slots are presentation plumbing; data logic stays in frontmatter/props of the component.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components",
      "layouts"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "Given --- const user = { name: 'Ada' }; --- <p>{user.name}</p> renders:",
    "options": [
      "{user.name} literally",
      "Ada inside the paragraph",
      "An error: objects cannot be interpolated",
      "undefined because frontmatter is server-only"
    ],
    "correctIndex": 1,
    "explanation": "Nested property access in expressions works like plain JS.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "Template: {price.toFixed(2)} with price = 12.5 renders:",
    "options": [
      "12.50",
      "12.5",
      "price.toFixed(2)",
      "An error"
    ],
    "correctIndex": 0,
    "explanation": "Method calls are valid inside Astro expressions.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "{items.length === 0 ? <p>Empty</p> : <ul>{items.map(...)}</ul>} with empty items renders:",
    "options": [
      "An empty ul",
      "Both branches",
      "<p>Empty</p>",
      "false text"
    ],
    "correctIndex": 2,
    "explanation": "Ternary guards empty-state rendering elegantly.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "Frontmatter: const posts = await getCollection('blog', p => !p.data.draft); This uses:",
    "options": [
      "A SQL WHERE clause",
      "A CSS selector",
      "Astro.props filtering",
      "The filter predicate form of getCollection to exclude drafts"
    ],
    "correctIndex": 3,
    "explanation": "getCollection accepts an optional filter function over entries.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "Entry data: { title: 'T', tags: ['a','b'] }. Filtering p.data.tags.includes('a') keeps:",
    "options": [
      "Entries whose tags array contains 'a'",
      "Only entries titled a",
      "Entries with 2 tags regardless",
      "Nothing, arrays not in schemas"
    ],
    "correctIndex": 0,
    "explanation": "Array fields from schemas support includes checks.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "getStaticPaths: return posts.map(post => ({ params: { slug: post.slug }, props: { post } })). Slug field availability depends on:",
    "options": [
      "props.slug is auto-created",
      "The stable identifier your entries expose, commonly derived from entry.id by your loader",
      "Astro requires a .slug property on every entry",
      "Params must be numbers"
    ],
    "correctIndex": 1,
    "explanation": "Use whichever stable identifier your loader/entries expose, commonly id-derived slugs.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "content-collections"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "Page code: const { post } = Astro.props; <h1>{post.data.title}</h1> after getStaticPaths props { post }.",
    "options": [
      "Shows undefined always",
      "Shows the first post for every page",
      "Throws: props not allowed in SSG",
      "Shows the generated page's own post title"
    ],
    "correctIndex": 3,
    "explanation": "Props from getStaticPaths are per-generated-page data.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "astro-apis"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "Frontmatter: const url = new URL(Astro.request.url); const q = url.searchParams.get('q') ?? '' in SSR. For /search?q=astro, q is:",
    "options": [
      "'/search'",
      "undefined because searchParams is client-only",
      "'astro'",
      "The full request body"
    ],
    "correctIndex": 2,
    "explanation": "URL parsing of Astro.request.url yields query values on the server.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "Endpoint GET handler: return new Response('ok', { status: 201 }) Responds with:",
    "options": [
      "A redirect to /ok",
      "Body ok and status 201",
      "An HTML page",
      "Status ignored, always 200"
    ],
    "correctIndex": 1,
    "explanation": "Response constructor controls status and body for endpoints.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "Endpoint uses Astro.redirect('/new') inside GET for legacy path /old.ts. Requests to /old:",
    "options": [
      "Receive a redirect response to /new",
      "Render new.astro inline without status",
      "404 because endpoints cannot redirect",
      "Fetch new.astro as JSON"
    ],
    "correctIndex": 0,
    "explanation": "Redirect helpers work in endpoint contexts too.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "astro-apis"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Middleware: if (context.url.pathname.startsWith('/admin') && !context.locals.user) return context.redirect('/login'); Anonymous /admin:",
    "options": [
      "Renders admin with a warning",
      "Returns 500",
      "Redirects to /login before the admin page renders",
      "Is served from public/"
    ],
    "correctIndex": 2,
    "explanation": "Middleware guards are a standard SSR pattern.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Middleware returns next() and then sets res.headers 'X-Frame-Options: DENY'. Result:",
    "options": [
      "Header appears only in dev tools CSS",
      "Astro strips custom headers",
      "It sets a cookie instead",
      "Pages gain that security header on responses passing through middleware"
    ],
    "correctIndex": 3,
    "explanation": "Post-processing the response from next() is the header pattern.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Action: const logout = defineAction({ handler: async (_, ctx) => { ctx.cookies.delete('session', { path: '/' }); return { ok: true } } }); Calling it:",
    "options": [
      "Deletes the session cookie server-side and returns ok to the caller",
      "Clears browser localStorage",
      "Logs out of the OS",
      "Deletes a file"
    ],
    "correctIndex": 0,
    "explanation": "Handler context exposes cookies for server-side session management.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "astro-apis"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Form action result handling in page frontmatter after Astro 5 actions: const result = await actions.preview({ id }); result.error undefined and result.data present means:",
    "options": [
      "HTML was returned",
      "The action succeeded with that data",
      "The form must be resubmitted",
      "An exception will be thrown later"
    ],
    "correctIndex": 1,
    "explanation": "Actions return discriminated { data, error } results to callers.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "ClientRouter page A has <div transition:persist>counter stays 3</div>; navigates to B lacking that element. Persisted state:",
    "options": [
      "Throws a hydration error",
      "Blocks navigation permanently",
      "Duplicates on every page forever",
      "It does not carry over; with no matching persisted element on B, it is gone there"
    ],
    "correctIndex": 3,
    "explanation": "Persist carries elements present across documents; absent ones drop out naturally.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "Two pages each have transition:name='title' heading. Navigating animates:",
    "options": [
      "Both headings stacked",
      "Nothing, names must be unique site-wide statically",
      "The old heading morphing into the new one as a shared element",
      "Only images support names"
    ],
    "correctIndex": 2,
    "explanation": "Shared names pair elements across sequential documents, not simultaneously.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "Config locales ['en','fr','de'], defaultLocale 'fr', prefixDefaultLocale true. German about URL is:",
    "options": [
      "/about for German",
      "/de/about (and French is /fr/about)",
      "/fr/de/about",
      "https://de.about.example"
    ],
    "correctIndex": 1,
    "explanation": "Prefixing the default locale gives every locale its own prefix.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "configuration"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "getRelativeLocaleUrl('en', '/about') when en is default and prefixDefaultLocale false returns:",
    "options": [
      "'/about' without a locale prefix, because en is the unprefixed default locale",
      "Always '/en/about'",
      "'en/about' relative without slash guarantee",
      "An absolute URL"
    ],
    "correctIndex": 0,
    "explanation": "Default-locale URLs omit the prefix when prefixDefaultLocale is false.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "astro-apis"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "In a component: <a href={getRelativeLocaleUrl(Astro.currentLocale, 'contact')}> from /fr/team. Link target is:",
    "options": [
      "Always English contact",
      "A broken relative 'contact' path",
      "The contact page in the current French locale routing",
      "The same page"
    ],
    "correctIndex": 2,
    "explanation": "The helper maintains locale while changing the path segment.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "routing"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "Image import: import hero from '../assets/hero.png'; <Image src={hero} alt='' widths={[400,800]} sizes='100vw' /> generates:",
    "options": [
      "One PNG at original size regardless",
      "A CSS background",
      "An error: widths only for remote",
      "Responsive variants at 400 and 800 widths with a 100vw sizes hint"
    ],
    "correctIndex": 3,
    "explanation": "widths/sizes drive srcset generation for processed images.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "<Image src='/banner.jpg' /> pointing at public/banner.jpg: astro:assets processing:",
    "options": [
      "Does not process public files; dimensions must be supplied / treated as a plain served asset path",
      "Optimizes and hashes it like src imports",
      "Fails the build always",
      "Converts to AVIF automatically"
    ],
    "correctIndex": 0,
    "explanation": "Public assets bypass astro:assets processing.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "project-structure"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "Remote Image src 'https://cdn.example.com/a.jpg' without dimensions or authorisation:",
    "options": [
      "Always works with inferred size",
      "May fail validation/optimization until the pattern is allowed and dimensions handled",
      "Is downloaded into src automatically",
      "Becomes a public file"
    ],
    "correctIndex": 1,
    "explanation": "Remote patterns and explicit dimensions are the safe remote-image contract.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "configuration"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "Style: <style define:vars={{ color }}> h1 { color: var(--c) } </style> conceptually:",
    "options": [
      "CSS variables cannot come from frontmatter at all",
      "color becomes a global window variable",
      "It creates a content collection",
      "define:vars is for scripts/styles exposure; style scoping/vars usage must follow Astro's define:vars serialization rules"
    ],
    "correctIndex": 3,
    "explanation": "define:vars serializes listed frontmatter values into inline script/style contexts.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "Inline script: <script define:vars={{ apiUrl }}> fetch(apiUrl) </script> with apiUrl from frontmatter. In browser:",
    "options": [
      "apiUrl is undefined; define:vars only for CSS",
      "The script is executed on the server",
      "apiUrl is available as a JS variable injected by Astro",
      "Astro replaces it with a module import"
    ],
    "correctIndex": 2,
    "explanation": "define:vars injects serializable values into inline scripts.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components",
      "data-fetching"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "<script is:inline src='https://cdn.example.com/lib.js'></script> will:",
    "options": [
      "Be bundled into the page JS",
      "Be output verbatim without Astro bundling/processing",
      "Be executed at build time",
      "Gain client:load hydration"
    ],
    "correctIndex": 1,
    "explanation": "is:inline opts a script out of processing.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "Repeated identical processed <script> tags across many .astro components result in:",
    "options": [
      "Astro deduplication/bundling instead of N copies in output pages",
      "N inline copies guaranteed",
      "Build failure",
      "Scripts only in dev"
    ],
    "correctIndex": 0,
    "explanation": "Processed scripts are extracted and shared efficiently.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "Layout imports '../styles/global.css' and a page uses that layout. Pages not using the layout:",
    "options": [
      "Include it sitewide anyway",
      "Fail to build",
      "Do not automatically include that global sheet",
      "Get the CSS via public/"
    ],
    "correctIndex": 2,
    "explanation": "CSS imports follow the importing component's usage graph.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "layouts"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "Scoped style targets child component class .child-card defined in parent but markup lives in child. Typical outcome:",
    "options": [
      "Parent styles always penetrate shadow-like boundaries",
      "Astro errors for cross-component selectors",
      "Child markup inherits all parent CSS",
      "Parent scoped styles do not reach inside child component internals; style the child itself or use :global/slotted content originating in parent"
    ],
    "correctIndex": 3,
    "explanation": "Component encapsulation mirrors the file boundary of styles.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "Frontmatter can import TS helpers: import { formatDate } from '../lib/date'; <time>{formatDate(d)}</time> works because:",
    "options": [
      "Frontmatter is a TS module scope with normal imports",
      "Astro injects utils globally",
      "formatDate must be a client directive",
      "Helper imports belong in public/"
    ],
    "correctIndex": 0,
    "explanation": "Server TS utilities are first-class in frontmatter.",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "typescript",
      "components"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "Props typing: interface Props { variant?: 'primary' | 'secondary' } and <Btn variant='primary' />. Invalid variant value:",
    "options": [
      "Silently coerces to primary",
      "Is a type error caught by astro check / editor",
      "Becomes CSS class anyway without complaint in typed projects",
      "Throws at runtime in browser only"
    ],
    "correctIndex": 1,
    "explanation": "Literal union prop types catch invalid values statically.",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "astro.config: export default defineConfig({ site: 'https://example.com', base: '/docs' }). Sitemap loc for /about:",
    "options": [
      "https://example.com/about ignoring base wrongly",
      "/docs/about only relative (sitemap needs absolute)",
      "undefined",
      "https://example.com/docs/about (site + base applied)"
    ],
    "correctIndex": 3,
    "explanation": "Absolute sitemap URLs compose site origin and base path.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "trailingSlash: 'always', build.format: 'directory'. Route /about emits:",
    "options": [
      "dist/about.html only",
      "dist/about/index.html served only at /about without slash ever",
      "dist/about/index.html served at /about/",
      "public/about/index.html"
    ],
    "correctIndex": 2,
    "explanation": "Directory format plus always-slash produces folder index pages.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "PUBLIC_API_URL=https://api.example.com in .env, client island code reads import.meta.env.PUBLIC_API_URL and gets:",
    "options": [
      "undefined always by design",
      "The value embedded in the client bundle",
      "Only the server can read prefixed vars",
      "A runtime fetch to Astro config"
    ],
    "correctIndex": 1,
    "explanation": "Prefixed env vars are inlined for the browser at build.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "data-fetching"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "SECRET_KEY without prefix read in island client code via import.meta.env.SECRET_KEY:",
    "options": [
      "undefined in browser bundle (not exposed)",
      "The secret value, conveniently",
      "Server error page",
      "Stored in cookies"
    ],
    "correctIndex": 0,
    "explanation": "Non-prefixed vars stay server-only.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Static build with base '/blog' and <a href='/about'>. Best practice for internal links:",
    "options": [
      "Slash urls always break under a base in every setup, hardcode full domain",
      "Astro rewrites all hrefs automatically",
      "Use relative/base-aware URLs (e.g. import.meta.env.BASE_URL or relative paths) so links resolve under /blog",
      "Use client:load on links"
    ],
    "correctIndex": 2,
    "explanation": "Base-aware URL construction avoids broken subpath links.",
    "docUrl": "https://docs.astro.build/en/basics/deploy-your-site/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Deployment: static dist uploaded to Netlify with no adapter config. SSR-only endpoint file present?",
    "options": [
      "Endpoints always work everywhere",
      "Netlify auto-detects POST handlers as functions without adapter",
      "Static hosting executes TS endpoints",
      "It cannot serve dynamic responses there until an adapter/runtime is configured; static prerendered endpoints still materialise as files"
    ],
    "correctIndex": 3,
    "explanation": "Runtime behaviour needs the matching adapter/platform plumbing.",
    "docUrl": "https://docs.astro.build/en/basics/deploy-your-site/",
    "topics": [
      "deployment",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Choosing adapter node standalone and running the build output: you start:",
    "options": [
      "The generated Node server entrypoint that serves pages/endpoints per request",
      "Only static files, no process",
      "A Vite dev server in production",
      "A browser SPA shell"
    ],
    "correctIndex": 0,
    "explanation": "Standalone Node adapter emits a runnable server process.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "deployment"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "A page sets export const prerender = true while site output is 'server'. That page:",
    "options": [
      "Renders per request anyway",
      "Is pre-rendered at build and served statically by the adapter/host",
      "Is excluded from routing",
      "Requires client:only"
    ],
    "correctIndex": 1,
    "explanation": "Opt-in prerendering is the mixing mechanism in server-output projects.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "Sessions: context.session?.get('user') returns:",
    "options": [
      "localStorage value",
      "A cookie parser result always",
      "Collection entry data",
      "Per-visitor server-stored session data associated with the session cookie"
    ],
    "correctIndex": 3,
    "explanation": "Server sessions complement cookies with server-side storage.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "Content entry render headings: const { Content, headings } = await render(entry); headings used to:",
    "options": [
      "Style the h tags automatically",
      "Create routes per heading",
      "Build a table of contents from the entry's headings",
      "Replace Markdown parsing"
    ],
    "correctIndex": 2,
    "explanation": "render returns headings metadata for TOC generation.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "markdown-and-mdx"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "MDX content includes <InteractiveDemo client:load /> exported from a .tsx file. Requirement in build:",
    "options": [
      "MDX cannot embed client components",
      "Framework integration for that component's renderer must be installed/configured",
      "client directives are stripped in MDX silently",
      "Move demo to public/"
    ],
    "correctIndex": 1,
    "explanation": "MDX islands follow the same integration requirements as .astro islands.",
    "docUrl": "https://docs.astro.build/en/guides/mdx/",
    "topics": [
      "markdown-and-mdx",
      "client-directives"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Markdown page frontmatter layout points to BlogLayout.astro; rendered HTML structure:",
    "options": [
      "Markdown output inside BlogLayout's default slot with layout chrome around it",
      "Layout ignored unless Astro.props.layout set",
      "Markdown becomes the layout file",
      "Only head tags transfer"
    ],
    "correctIndex": 0,
    "explanation": "layout frontmatter wraps Markdown pages in the chosen layout.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "markdown-and-mdx"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "Dynamic detail: getEntry('blog', Astro.params.slug) returns undefined for a slug not pre-generated in SSG. Handling:",
    "options": [
      "Astro automatically 404s with your custom page for undefined entries in all cases",
      "render(undefined) succeeds with empty content",
      "Return a 404 response / Astro.redirect or render not-found UI by checking undefined",
      "getEntry throws a typed error you must catch in every case"
    ],
    "correctIndex": 2,
    "explanation": "Defensive undefined checks turn missing entries into proper 404 handling.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "routing"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "fetch in frontmatter without await: const dataPromise = fetch(url); template uses {dataPromise} directly. Result likely:",
    "options": [
      "Auto-awaited by Astro templates transparently",
      "Resolved by the browser after hydration",
      "Cached as static JSON automatically",
      "A Promise object stringified/meaningless output — await it first"
    ],
    "correctIndex": 3,
    "explanation": "Templates do not auto-await; top-level await the promise in frontmatter.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "Second page shares a Card component imported from src/components and passes different titles. Each renders:",
    "options": [
      "Independent instances with their own props inside their own pages",
      "One global Card whose title changes everywhere",
      "The first title imported wins for all",
      "Props leak between pages at runtime"
    ],
    "correctIndex": 0,
    "explanation": "Components are templates instantiated per usage with local props.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "A .astro component imports a React island and passes a Date object prop. Client receives:",
    "options": [
      "The exact Date instance with methods",
      "A serialized date/string form per serialization rules, not a live Date method set guaranteed",
      "An error always, dates are banned",
      "Server execution of Date methods per click"
    ],
    "correctIndex": 1,
    "explanation": "Island props must be serializable; rich objects degrade to serializable representations.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Island-heavy hero: <HeroDashboard client:load /> plus below-fold <Testimonials client:visible />. Initial load cost is dominated by:",
    "options": [
      "Both deferred equally",
      "Neither, islands are SSR-only",
      "All static text components",
      "Hero dashboard hydration immediately, testimonials deferred until visible"
    ],
    "correctIndex": 3,
    "explanation": "Directive choice per island controls when each JS cost lands.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "islands-and-hydration"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Endpoint in src/pages/api/search.ts with prerender=false and a server action both live. Search UI calling action vs endpoint choice:",
    "options": [
      "Actions cannot be called from client JS",
      "Endpoints cannot validate input",
      "Either works; actions give typed validated results, endpoints give raw HTTP protocol control",
      "Both must be used together per request"
    ],
    "correctIndex": 2,
    "explanation": "Pick actions for typed RPC-style calls, endpoints for generic HTTP.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "endpoints"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "astro check is run in CI on a repo with a type error in frontmatter. Expected CI result:",
    "options": [
      "Build succeeds and check warnings deploy anyway by default",
      "astro check exits non-zero and CI fails before deploy",
      "Vite fixes types at runtime",
      "Only editors show the error"
    ],
    "correctIndex": 1,
    "explanation": "Type checking is a gate you wire into CI to catch contract errors.",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Static site needs /old-page to serve /new-page content without changing URL bar. Mechanism:",
    "options": [
      "A rewrite (middleware/config/host rule) rather than a redirect",
      "client:only iframe embedding",
      "transition:persist",
      "getStaticPaths props"
    ],
    "correctIndex": 0,
    "explanation": "Rewrites map one URL onto another route's output transparently.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "ssr-and-adapters"
    ]
  }
];
