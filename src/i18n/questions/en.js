// Text sourced verbatim from this bank's question chunks.
// type, topics and docUrl metadata are identical across locales.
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
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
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
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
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
    "question": "Given\n\n```\nconst title = 'Hello';\n```\n\nand <h1>{title}</h1>, what renders?",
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
    "question": "Given\n\n```\nconst items = ['a','b'];\n```\n\nand {items.map(i => <li>{i}</li>)}, what is output?",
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
    "question": "Given\n\n```\nconst show = false;\n```\n\nand {show && <p>Hi</p>}, what renders?",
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
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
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
    "question": "Given\n\n```\nconst html = '<b>bold</b>';\n```\n\nand <div set:html={html} />, what is inserted?",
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
    "question": "Given\n\n```\nconst html = '<b>bold</b>';\n```\n\nand <div>{html}</div>, what does the visitor see?",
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
    "question": "A markdown file with frontmatter\n\n```\ntitle: Post\n```\n\nis added to a blog content collection. How is title accessed?",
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
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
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
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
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
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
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
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/concepts/why-astro/",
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
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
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
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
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
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "question": "Given\n\n```\nconst res = await fetch(url); const data = await res.json();\n```\n\ndata in template is:",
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
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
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
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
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
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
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
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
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
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "question": "Given\n\n```\nconst user = { name: 'Ada' };\n```\n\n<p>{user.name}</p> renders:",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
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
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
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
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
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
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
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
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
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
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Why is it safe to render {userInput} in a template when userInput contains '<script>alert(1)</script>'?",
    "options": [
      "Astro executes it in a sandbox",
      "Astro strips all angle brackets from templates",
      "Interpolated expressions are escaped as text, unlike set:html which inserts raw HTML",
      "Frontmatter automatically sanitizes strings"
    ],
    "correctIndex": 2,
    "explanation": "A normal expression is inserted as escaped text, so markup characters are shown literally. Only directives such as set:html intentionally insert raw HTML.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components",
      "astro-apis"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Why does server-rendered list markup in .astro usually need no key prop on each item?",
    "options": [
      "Astro compiles the template to HTML on the server rather than reconciling a client virtual DOM, so React-style list keys are unnecessary",
      "Astro secretly adds keys and warns about duplicates",
      "Keys are only needed for more than 100 items",
      "Every mapped element must be a web component"
    ],
    "correctIndex": 0,
    "explanation": "The map runs at render time and emits finished HTML. Keys solve client-side list reconciliation, which plain .astro rendering does not perform.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "What type is a value read from Astro.params for a route segment such as [id]?",
    "options": [
      "A number parsed automatically by Astro",
      "An object when the segment is numeric",
      "Undefined until cast by the router",
      "A string, even when the URL segment looks numeric, so convert it explicitly when doing arithmetic"
    ],
    "correctIndex": 3,
    "explanation": "URL segments are strings. Astro.params.id for /42 is '42', which matters for strict comparisons and arithmetic.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "astro-apis",
      "routing"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "What happens if .astro frontmatter throws an error while a page is being rendered?",
    "options": [
      "Astro silently renders the page without that variable",
      "The render/build fails with the error visible in the dev error overlay or build log instead of producing the page",
      "Astro retries the frontmatter on the client",
      "Only the styles are omitted"
    ],
    "correctIndex": 1,
    "explanation": "Frontmatter is ordinary server code that must complete before the template renders. An uncaught throw aborts that render or build.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Which folders have special meaning to Astro itself, as opposed to mere conventions?",
    "options": [
      "src/layouts/ and src/utils/",
      "src/pages/ (routing) and src/content/ (collections), while src/components/ and src/layouts/ are conventional locations only",
      "public/ and src/styles/",
      "src/components/ and src/pages/ only"
    ],
    "correctIndex": 1,
    "explanation": "Astro treats pages and content specially. Components and layouts can live anywhere importable; their standard folders are project conventions.",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "project-structure",
      "routing"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "How are files placed in public/ treated during the build?",
    "options": [
      "Minified and given hashed filenames automatically",
      "Imported as JavaScript modules",
      "Converted to .astro components",
      "Copied to the output verbatim at the site root without processing, hashing, or optimization"
    ],
    "correctIndex": 3,
    "explanation": "Files in public/ bypass the processing pipeline and are served as-is, which is handy for robots.txt or favicons but gives no optimization.",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "project-structure",
      "images-and-assets"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "What route does src/pages/blog/index.astro create?",
    "options": [
      "/blog, the index of the blog section",
      "/blog/index as a visible extra segment",
      "/index",
      "No route until a redirect is added"
    ],
    "correctIndex": 0,
    "explanation": "An index file represents its containing directory, so blog/index.astro is the /blog route.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "project-structure"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "How do src/pages/post/[slug].astro and src/pages/post/[slug]/index.astro relate?",
    "options": [
      "They produce different URL depths",
      "Only the nested form is allowed in Astro",
      "Both define the same /post/<slug> route, so pick one consistently for a project",
      "The nested form creates an automatic child route"
    ],
    "correctIndex": 2,
    "explanation": "A file named after the segment and that segment's index file resolve to the same URL. Using both would be a conflicting duplicate.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Can a layout import and wrap another layout in Astro?",
    "options": [
      "No, only one layout level is permitted",
      "Only in Markdown pages",
      "Only with a special config flag",
      "Yes, layouts are ordinary components, so composition and nesting layouts works like nesting any component"
    ],
    "correctIndex": 3,
    "explanation": "A layout is a component with frontmatter, props, and usually a slot. It can import a base layout and place its own slot inside that outer layout's slot.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "components"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Is src/layouts/ required by Astro for layouts to work?",
    "options": [
      "Yes, layouts outside it are ignored",
      "No, it is the conventional folder, but a layout anywhere importable works when the page imports it",
      "Yes for SSR projects only",
      "Only when using Markdown"
    ],
    "correctIndex": 1,
    "explanation": "Astro resolves layouts by import path (or a Markdown frontmatter layout path), not by scanning a mandated layouts folder.",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "layouts",
      "project-structure"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "What does it mean that islands from different frameworks can coexist on one Astro page?",
    "options": [
      "They share one React state tree",
      "They must all be converted to .astro components",
      "Each island hydrates independently with its own framework runtime, so a React widget and a Vue widget can sit side by side",
      "Only one island per page is hydrated"
    ],
    "correctIndex": 2,
    "explanation": "Islands are independent interactive regions with isolated state. Astro supports mixing framework integrations on a single page.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration",
      "client-directives"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "How does client:idle decide when to hydrate?",
    "options": [
      "It waits until the browser is idle (requestIdleCallback, with a timeout fallback) instead of hydrating immediately on load",
      "It hydrates only when the element enters the viewport",
      "It never hydrates without a click",
      "It hydrates before any HTML is parsed"
    ],
    "correctIndex": 0,
    "explanation": "client:idle defers non-critical hydration to idle periods, reducing contention with initial page rendering.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Which client directive gives the earliest hydration priority?",
    "options": [
      "client:load, which hydrates as soon as the page has loaded",
      "client:visible",
      "client:idle",
      "client:media"
    ],
    "correctIndex": 0,
    "explanation": "client:load is for above-the-fold interactive elements that should work immediately; idle and visible deliberately defer hydration.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "islands-and-hydration"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "In the Content Layer API, what does a loader do?",
    "options": [
      "Watch the dev server for file changes",
      "Render Markdown to HTML strings",
      "Populate the content store from a source (files, a glob, or a remote API), after which entries are read uniformly with getCollection/getEntry",
      "Compile content collections into React components"
    ],
    "correctIndex": 2,
    "explanation": "Loaders normalize sources into the store. Page code then queries entries without caring whether they came from disk or a CMS.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "What does reference() in a content schema provide?",
    "options": [
      "A raw HTML link inserted into the entry",
      "A typed relationship to an entry in another collection, validated against that collection's ids",
      "Automatic deletion of the referenced entry",
      "A second copy of the referenced file on disk"
    ],
    "correctIndex": 1,
    "explanation": "reference('author') types a field as pointing at an author entry, so getEntry can resolve it and typos fail validation.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "typescript"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "Why can an .mdx file embed <Counter client:load /> but a plain .md page cannot?",
    "options": [
      "Plain Markdown files are rendered only on the server and cannot resolve imports",
      "Astro forbids components in all Markdown content",
      "MDX is processed with the page pipeline, Markdown files are images",
      "MDX supports ESM imports and JSX expressions in content, while .md has no component or import support"
    ],
    "correctIndex": 3,
    "explanation": "MDX compiles content as a component-like module, so imports and client directives work. Markdown content supports markup, frontmatter, and layout only.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx",
      "client-directives"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Fetching two independent APIs with separate sequential awaits in frontmatter causes what?",
    "options": [
      "Both fetches run in parallel automatically",
      "Astro rejects the build",
      "A fetch waterfall: the second request starts only after the first finishes, adding both latencies",
      "The browser prefetches the second URL"
    ],
    "correctIndex": 2,
    "explanation": "Independent fetches can start together with Promise.all so the total wait is closer to the slower request rather than the sum of both.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "Before calling await res.json() on a build-time fetch, what check gives clearer failures?",
    "options": [
      "Assuming a 404 still returns ideal data",
      "Checking res.ok and throwing a descriptive error when the status is not successful",
      "Wrapping everything in set:html",
      "Removing the await so errors surface upstream"
    ],
    "correctIndex": 1,
    "explanation": "fetch resolves even for HTTP errors. Checking res.ok turns a silent shape problem into a clear build or runtime error naming the failing URL or status.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "configuration"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "What is required to use '<style lang=\"scss\">' in an .astro component?",
    "options": [
      "Installing the matching Sass preprocessor package so Vite can compile the scoped styles",
      "Setting output to server",
      "Only plain CSS is ever allowed",
      "Adding the style to public/"
    ],
    "correctIndex": 0,
    "explanation": "Astro processes styles through Vite. Sass (or Less/Stylus) support needs its package installed; plain CSS needs nothing extra.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "What is the difference between '<style is:global>' and ':global(...)' in a scoped style block?",
    "options": [
      "They are identical and interchangeable everywhere",
      ":global is only for media queries",
      "is:global loads the CSS remotely",
      "is:global un-scopes the whole block, while :global(...) opts out only the wrapped selector"
    ],
    "correctIndex": 3,
    "explanation": "is:global makes every rule in that style tag global. :global(selector) keeps the rest scoped and exposes only that selector.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "What does Picture's per-source media capability let you do that a single Image srcset cannot easily do?",
    "options": [
      "Serve different crops/art direction at different breakpoints by matching sources to media queries",
      "Remove the need for alt text",
      "Make remote images require no dimensions",
      "Turn the image into a component slot"
    ],
    "correctIndex": 0,
    "explanation": "Picture sources can each carry their own media condition and crop, so mobile and desktop can show differently framed art, not just resized versions.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "What constraint applies to transition:name values within one page?",
    "options": [
      "Names must be empty to animate",
      "Each name should be unique on the page, since duplicate view-transition names clash during navigation",
      "Names must match file names",
      "Only one transition name per site is allowed"
    ],
    "correctIndex": 1,
    "explanation": "The name is the shared element identity across pages. Duplicates on the same page make matching ambiguous and can break or warn during transitions.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "What does i18n routing fallback (for example fallback: { fr: 'en' }) do?",
    "options": [
      "Translates page text automatically",
      "Redirects every visitor to English",
      "Removes the default locale prefix",
      "Serves the fallback locale's page when the requested locale version is missing, instead of a 404"
    ],
    "correctIndex": 3,
    "explanation": "Fallback maps a locale to another locale's content when its own page does not exist, avoiding 404s for partially translated sites.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "routing"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Why does an action with accept: 'form' still work when JavaScript is disabled?",
    "options": [
      "It renders on the client only",
      "Forms cannot be used with actions",
      "The form POSTs to the action endpoint and Astro handles form data, validation, and redirects without client JavaScript",
      "The browser executes the handler as inline script"
    ],
    "correctIndex": 2,
    "explanation": "Form actions are progressive-enhancement friendly: the browser submits normally and the server validates and responds, with or without JS.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "Why throw ActionError with a code instead of a plain Error inside an action handler?",
    "options": [
      "Plain errors are converted to successful empty responses",
      "Astro rejects plain errors at build time",
      "ActionError carries a typed code and message back to the caller, while an unexpected plain error surfaces as a generic server error",
      "ActionError disables schema validation"
    ],
    "correctIndex": 2,
    "explanation": "ActionError codes such as UNAUTHORIZED or BAD_REQUEST let callers react precisely, for example showing 'log in' on a 401-style case.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "astro-apis"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "How does an endpoint differ from a .astro page in what it returns?",
    "options": [
      "An endpoint handler returns a Response (data, text, JSON, XML) for a request, rather than rendering a component template to HTML",
      "Endpoints always return HTML pages",
      "Endpoints cannot be routed by file path",
      "Endpoints only run in the browser"
    ],
    "correctIndex": 0,
    "explanation": "Files under src/pages that export HTTP handlers are endpoints. They shape raw responses for APIs, feeds, and downloads instead of rendering markup.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "How can one endpoint serve both JSON and HTML clients?",
    "options": [
      "By exporting two files with the same route",
      "By inspecting request headers such as Accept inside the handler and returning the matching Response content-negotiated format",
      "By setting output to server for all pages",
      "Astro automatically converts one Response to both formats"
    ],
    "correctIndex": 1,
    "explanation": "The handler receives the Request, so it can branch on headers like Accept or query parameters and return the appropriate body and Content-Type.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "astro-apis"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "What does export const prerender = false on one page do in an otherwise static Astro project?",
    "options": [
      "It deletes the page from the build",
      "It makes the page client-only",
      "It disables TypeScript checking for that page",
      "It opts that page into on-demand server rendering, which requires an adapter to serve it"
    ],
    "correctIndex": 3,
    "explanation": "Per-page prerender = false renders at request time. A purely static deployment has no server to run it, unless an adapter provides one.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "routing"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Why can two visitors receive different HTML from the same SSR page?",
    "options": [
      "Static pages are randomized per visitor",
      "Frontmatter runs per request, so it can branch on cookies, headers, user, or query data for that request",
      "Browsers rewrite server HTML arbitrarily",
      "Astro caches every SSR response globally forever"
    ],
    "correctIndex": 1,
    "explanation": "Server-rendered pages execute on each request, letting personalization and auth checks change the output per visitor.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "data-fetching"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "After changing astro.config.mjs, what usually must happen for a running dev server to pick up the change?",
    "options": [
      "Nothing, config is re-read on every request",
      "Only the changed page needs refreshing",
      "The browser must clear all cookies",
      "Restart the dev server, because Astro loads its configuration at startup"
    ],
    "correctIndex": 3,
    "explanation": "Configuration such as output, integrations, base, and i18n is read when the server starts, so restarting applies the new settings.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "What do server.host and server.port in astro.config control?",
    "options": [
      "The dev/preview server host binding and port, for example host: true to expose it on the network",
      "The production CDN domain",
      "The database connection for SSR",
      "Only the TypeScript server"
    ],
    "correctIndex": 0,
    "explanation": "These options configure the local dev and preview servers. A specific host or host: true changes whether the server is reachable beyond localhost.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "What does astro sync generate or refresh?",
    "options": [
      "The dist/ output folder",
      "Production dependencies in package.json",
      "Generated .astro type declarations (types and env/props helpers), run automatically by dev/build/check",
      "A lockfile entry for every integration"
    ],
    "correctIndex": 2,
    "explanation": "astro sync updates generated types such as content collection types so editors and astro check understand the project. It is normally run automatically.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "What happens to a type-only import such as import type { Post } from '../types' in frontmatter?",
    "options": [
      "It is shipped to the browser as a JSON module",
      "Astro renders it as a component",
      "It runs the imported file at request time",
      "The import is erased at build because it carries types only, producing no runtime code"
    ],
    "correctIndex": 3,
    "explanation": "Type-only imports exist for the checker and are fully erased by the compiler, so they cost nothing at runtime.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "What runtime does a purely static Astro deployment need?",
    "options": [
      "None beyond a static file host serving dist/, because pages and endpoints were rendered at build time",
      "A long-running Node server process",
      "An edge function for every request",
      "A database connection pool configured in astro.config"
    ],
    "correctIndex": 0,
    "explanation": "Static output is finished HTML and assets. Any static host or CDN can serve it without executing Astro code per request.",
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Why are built assets under dist/_astro safe to cache aggressively?",
    "options": [
      "Astro never changes them after the first build",
      "Their filenames contain a content hash, so a new build produces new URLs when content changes",
      "They are served only from memory",
      "Browsers ignore caching for JavaScript by default"
    ],
    "correctIndex": 1,
    "explanation": "Hashed asset names let hosts send long cache lifetimes: changed content arrives under a new URL while unchanged assets stay cached.",
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Where do React hooks belong in an Astro project?",
    "options": [
      "Inside .astro frontmatter",
      "Inside a framework component island, not in a plain .astro component, which has no client component lifecycle",
      "In a <style is:global> block",
      "In astro.config integrations"
    ],
    "correctIndex": 1,
    "explanation": ".astro components render once on the server. Hooks and client state live in the framework component that hydrates as an island.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components",
      "islands-and-hydration"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "How is a cookie value read in SSR frontmatter with the Astro.cookies API?",
    "options": [
      "Astro.cookies.get('theme')?.value returns the cookie value object value, or undefined when absent",
      "document.cookie in frontmatter",
      "Astro.params.theme",
      "localStorage.getItem('theme') on the server"
    ],
    "correctIndex": 0,
    "explanation": "Astro.cookies.get returns a cookie object whose .value is the decoded string. On the server there is no document or localStorage.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "For src/pages/docs/[...slug].astro visited at /docs with no following segment, what is Astro.params.slug?",
    "options": [
      "The empty route must 404 before the page runs",
      "An empty string always",
      "undefined, because the rest parameter matched zero segments",
      "The literal text '[...slug]'"
    ],
    "correctIndex": 2,
    "explanation": "A rest parameter can match zero segments. In that case Astro.params.slug is undefined, which pages often default with ?? ''.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "astro-apis"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "In an .mdx page, how does a frontmatter layout work?",
    "options": [
      "MDX ignores layouts entirely",
      "A layout property (or exported layout) wraps the compiled MDX content in the given .astro layout component",
      "The layout must be a React component only",
      "Layouts in MDX apply only to images"
    ],
    "correctIndex": 1,
    "explanation": "MDX pages support the same layout wrapping as Markdown pages, with the MDX output placed into the layout's slot.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx",
      "layouts"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Who does a scoped style from the component that authored slotted markup apply to?",
    "options": [
      "Only the receiving layout's own elements",
      "No elements, because slot content is unstyled",
      "Only elements inside the child component file",
      "The page component that wrote the slotted element, because scoping follows where markup is authored"
    ],
    "correctIndex": 3,
    "explanation": "Scoped styles attach to markup written in that component. Content passed into a child's slot was authored by the parent, so the parent's scoped rules style it.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components",
      "layouts"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "What does inferSize do for a remote image in the Image component?",
    "options": [
      "Downscales the original file on the CDN",
      "Guesses dimensions from the filename",
      "Fetches the remote image to infer its intrinsic width and height when they are not given, avoiding a build error",
      "Removes width/height attributes from the output"
    ],
    "correctIndex": 2,
    "explanation": "Remote images need explicit width and height unless inferSize is set, in which case Astro requests the image metadata to learn its size.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "data-fetching"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "How does ClientRouter handle scroll position on navigation?",
    "options": [
      "It always reloads the full page",
      "It scrolls to top for new navigations and restores the previous position for back/forward history entries",
      "It disables scrolling entirely",
      "Scroll is handled only by the adapter"
    ],
    "correctIndex": 1,
    "explanation": "The router mimics familiar browser behavior: fresh links start at the top while history navigation returns to where the user left that page.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions",
      "routing"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "With prefixDefaultLocale: false, how should internal locale links be built?",
    "options": [
      "Hardcode /en/ on every link",
      "Never link between locales",
      "Always use absolute production URLs",
      "Use helpers such as getRelativeLocaleUrl so the default locale stays unprefixed and other locales are prefixed correctly"
    ],
    "correctIndex": 3,
    "explanation": "Hardcoded prefixes break when the routing strategy changes. Locale helpers build URLs matching the configured prefixDefaultLocale setting.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "routing"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "What is a typical static use of a sitemap.xml.ts endpoint?",
    "options": [
      "Generating a sitemap XML response at build time from the known routes or collection entries",
      "Storing user passwords",
      "Hydrating React components",
      "Replacing the 404 page"
    ],
    "correctIndex": 0,
    "explanation": "An endpoint can return generated XML with the right Content-Type, listing prerendered URLs for crawlers on a static site.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "deployment"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "In SSR middleware, what does returning next() (or awaiting it) do?",
    "options": [
      "Ends the request with an empty response",
      "Continues to the matched page, endpoint, or action handler, optionally letting middleware inspect or modify the response",
      "Redirects to the home page",
      "Skips all later middleware and rendering permanently"
    ],
    "correctIndex": 1,
    "explanation": "next() passes control onward. Middleware that returns a Response itself short-circuits, while calling next() lets the handler produce the response.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "What does Astro's prefetch feature do for ordinary links?",
    "options": [
      "Executes linked pages' frontmatter in the browser",
      "Blocks navigation until all assets load",
      "Prefetches linked pages/assets ahead of a click (configurable via prefetch config or data-astro-prefetch) so navigation feels instant",
      "Only works on ClientRouter pages"
    ],
    "correctIndex": 2,
    "explanation": "Prefetching fetches target pages in the background before the click. It can be enabled in config or opted into per link, independently of view transitions.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Why run astro check in CI if astro build already passes?",
    "options": [
      "Build optimizes images, check does not",
      "Check deploys a preview automatically",
      "Build requires a dev server",
      "The bundler strips types without validating them, so type errors can pass a build yet fail astro check"
    ],
    "correctIndex": 3,
    "explanation": "astro build transpiles TypeScript by erasing types. astro check actually type-checks frontmatter, props, and configuration.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "What does a Node standalone adapter build produce that a static build does not?",
    "options": [
      "Only HTML files, no server code",
      "A runnable server entry (for example dist/server/entry.mjs) that must be started with Node to handle requests",
      "A mobile app package",
      "Client-only JavaScript bundles without HTML"
    ],
    "correctIndex": 1,
    "explanation": "Standalone SSR output is a server you launch. It renders pages and runs endpoints and actions on demand under Node.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "deployment",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "What does a hydrated island normally show before its JavaScript runs?",
    "options": [
      "Nothing, the server emits an empty placeholder for all islands",
      "A blank page until hydration completes",
      "Only an error message",
      "The server-rendered HTML of the framework component, which already looks correct before interactivity attaches"
    ],
    "correctIndex": 3,
    "explanation": "Framework components without client:only are server-rendered to HTML first. Hydration then attaches behavior to that existing markup.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "How many client directives can one Astro component instance carry?",
    "options": [
      "As many as you list; the last one always wins silently",
      "Exactly two, one for load and one for visibility",
      "One hydration strategy per component instance, chosen for where and when it should become interactive",
      "Client directives are only allowed on .astro components"
    ],
    "correctIndex": 2,
    "explanation": "Each usage takes a single directive such as client:load or client:visible. Picking the right one per placement avoids shipping JS earlier than needed.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "islands-and-hydration"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "Given\n\n```\nconst name = undefined;\n```\n\nand <p>{name ?? 'Guest'}</p>, what renders?",
    "options": [
      "<p>Guest</p>",
      "<p>undefined</p>",
      "<p></p> with a build error",
      "<p>null</p>"
    ],
    "correctIndex": 0,
    "explanation": "The nullish coalescing operator substitutes 'Guest' when name is undefined, and that string is rendered into the paragraph.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Given\n\n```\nconst user = null;\n```\n\nand <p>{user ? user.name : 'Anonymous'}</p>, what is shown?",
    "options": [
      "An error accessing user.name",
      "Anonymous",
      "null",
      "An empty paragraph"
    ],
    "correctIndex": 1,
    "explanation": "The ternary condition is falsy for null, so the else branch renders 'Anonymous' and user.name is never evaluated.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Frontmatter reads const { pathname } = Astro.url; and the template shows <span>{pathname}</span> on a visit to /pricing. What appears?",
    "options": [
      "https://example.com/pricing",
      "pricing without a slash",
      "/pricing",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Astro.url is a URL object and pathname is its path portion, so the visitor sees '/pricing'.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "routing"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "public/favicon.svg exists and a layout writes <link rel='icon' href='/favicon.svg' />. What does the browser request?",
    "options": [
      "A hashed asset under /_astro/",
      "/src/favicon.svg from the dev source tree",
      "Nothing, public files need JS imports first",
      "/favicon.svg, because public/ files are copied to the site root"
    ],
    "correctIndex": 3,
    "explanation": "public/ contents map to the root unchanged, so favicon.svg is served at /favicon.svg in dev and in the built output.",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "project-structure",
      "images-and-assets"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "A page at src/pages/blog/post.astro imports a layout. Which relative path reaches src/layouts/Base.astro?",
    "options": [
      "./layouts/Base.astro",
      "../../layouts/Base.astro",
      "../src/layouts/Base.astro",
      "/layouts/Base.astro as a module specifier"
    ],
    "correctIndex": 1,
    "explanation": "From src/pages/blog/, '../' reaches src/pages/ and '../../' reaches src/, then layouts/Base.astro resolves correctly.",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "project-structure",
      "layouts"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "src/pages/[lang]/index.astro contains <h1>{Astro.params.lang}</h1>. A visitor opens /fr. What renders?",
    "options": [
      "<h1>fr</h1>",
      "<h1>[lang]</h1>",
      "<h1>index</h1>",
      "A 404, because index files cannot be dynamic"
    ],
    "correctIndex": 0,
    "explanation": "The [lang] segment captures 'fr' into Astro.params.lang and the index file serves that directory route.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "getStaticPaths returns params { slug: 'Hello World' } for src/pages/blog/[slug].astro in a static build. Which URL is generated for that post?",
    "options": [
      "/blog/Hello%20World, with the space URL-encoded",
      "/blog/Hello World with a raw space in the file path",
      "/blog/hello-world automatically slugified",
      "No URL, spaces are rejected"
    ],
    "correctIndex": 0,
    "explanation": "Astro percent-encodes parameter values when building URLs, so the space becomes %20 while Astro.params.slug still receives the decoded value.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "data-fetching"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "A layout defines only <footer><slot name='footer' /></footer>, and the page passes <p slot='foot'>Bye</p> inside the layout. What happens to 'Bye'?",
    "options": [
      "It appears in the footer because names are fuzzy-matched",
      "It is not placed in any named slot, so it is dropped rather than shown in the footer",
      "It replaces the whole layout",
      "It appears in the default slot fallback"
    ],
    "correctIndex": 1,
    "explanation": "Slot assignment is by exact name. 'foot' matches no slot name, and there is no default slot in this layout to receive it.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "components"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Base layout has <main><slot /></main> and Mid (which uses Base) has <section><slot /></section>. A page writes <Mid><p>X</p></Mid>. Where does X end up?",
    "options": [
      "Outside the <main> element only",
      "In the page <head>",
      "Nowhere, nested slots are unsupported",
      "Inside the section, which is inside Base's main"
    ],
    "correctIndex": 3,
    "explanation": "Each slot forwards its children inward: the page content lands in Mid's section slot, and Mid itself is Base's slot content inside main.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "components"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "A page has two separate React <Counter /> islands with client:load. Clicking the first counter's + button three times changes the counters how?",
    "options": [
      "Both counters show 3",
      "The second counter also increments to 3",
      "Only the first island shows 3; the second keeps its own state",
      "Both reset because islands sync state"
    ],
    "correctIndex": 2,
    "explanation": "Each island owns separate component state. Interacting with one island does not change the other island's count.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "A below-the-fold React <Reviews client:load /> is far off-screen on a long page. When does its JavaScript load?",
    "options": [
      "Only when scrolled into view",
      "Never, client:load is a server directive",
      "Immediately with the initial page load, even though it is off-screen",
      "After every other island times out"
    ],
    "correctIndex": 2,
    "explanation": "client:load hydrates eagerly on page load regardless of viewport position. Waiting for visibility is exactly what client:visible adds.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "A mobile menu island uses client:media='(max-width: 600px)'. On a 1280px-wide desktop viewport, what happens?",
    "options": [
      "It does not hydrate, because the media query does not match",
      "It hydrates immediately like client:load",
      "It hydrates after 600 milliseconds",
      "It renders only a server error"
    ],
    "correctIndex": 0,
    "explanation": "client:media hydrates only while its media query matches. A wide desktop does not match max-width: 600px.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Given const author = await getEntry('authors', 'ada'); and template <p>{author.data.name}</p> where ada.md frontmatter has name: 'Ada Lovelace', what renders?",
    "options": [
      "<p>ada</p>",
      "<p>Ada Lovelace</p>",
      "<p>undefined</p>",
      "The raw Markdown file body"
    ],
    "correctIndex": 1,
    "explanation": "getEntry returns the entry whose schema-validated frontmatter is under .data, so author.data.name is 'Ada Lovelace'.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "A blog schema field author: reference('authors') holds 'ada' in a post. How is the author entry resolved in code?",
    "options": [
      "author.data is already the full author entry",
      "Passing the post slug to getEntry('blog', 'ada')",
      "Reading author.name directly off the reference",
      "const authorEntry = await getEntry(post.data.author), giving the authors entry"
    ],
    "correctIndex": 3,
    "explanation": "reference() stores a typed pointer. getEntry accepts that reference object or its collection/id and returns the full referenced entry.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "typescript"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "An .mdx post imports a React <Chart /> and uses <Chart data={[1, 2]} /> with no client directive. What does a visitor see?",
    "options": [
      "A build error because MDX cannot use components",
      "Server-rendered chart HTML that is static, because no client directive hydrates it",
      "An interactive chart hydrated by default",
      "Only the literal text '<Chart />'"
    ],
    "correctIndex": 1,
    "explanation": "Without a client directive no JavaScript island is created. The framework integration still server-renders the component's initial HTML.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx",
      "client-directives"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "An MDX file contains a fenced code block tagged jsx showing '<Counter client:load />'. Visiting the page displays:",
    "options": [
      "A hydrated counter component",
      "A build error about the duplicate directive",
      "The code text inside a <pre> block, not a live component",
      "Nothing, fences strip their content"
    ],
    "correctIndex": 2,
    "explanation": "Fenced blocks are literal code samples. MDX only compiles JSX that is outside fences as actual components.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "In frontmatter: const [a, b] = await Promise.all([fetch(urlA), fetch(urlB)]); with two 200ms APIs. The fetch phase takes approximately:",
    "options": [
      "400ms, because fetches always serialize",
      "Instantly, because fetch is mocked at build",
      "200ms, because both requests run concurrently and Promise.all awaits the pair",
      "It schedules both in the browser after load"
    ],
    "correctIndex": 2,
    "explanation": "Both fetch calls start immediately, so Promise.all resolves when the slower (~200ms) response arrives rather than after 400ms sequential.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "SSR frontmatter does: const res = await fetch(apiUrl); if (!res.ok) return new Response('Down', { status: 503 }); const data = await res.json(); When the API is down, visitors see:",
    "options": [
      "503 with body 'Down', because the page returns that response directly",
      "A successful page with empty data",
      "The API's error JSON parsed as data",
      "A client-side retry spinner forever"
    ],
    "correctIndex": 0,
    "explanation": "Returning a Response from frontmatter short-circuits page rendering with that status and body for this request only.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "A layout's scoped style says h1 { color: red; }. A page using that layout writes its own <h1>Page title</h1> as slot content. What color is the page title?",
    "options": [
      "Not red from that rule, because the h1 markup was authored in the page, outside the layout's scoped styles",
      "Red, because layout styles cascade to all descendants",
      "Red only in dark mode",
      "Blue, the Astro default"
    ],
    "correctIndex": 0,
    "explanation": "Scoped styles follow authorship: the layout's h1 rule targets h1 elements in the layout template, not slot content written by the page.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "layouts"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Given <div class:list={['btn', { active: true, hidden: false }, 'btn-primary']} />, what class attribute results?",
    "options": [
      "btn hidden btn-primary",
      "btn active hidden btn-primary",
      "btn active btn-primary",
      "btn-primary only"
    ],
    "correctIndex": 2,
    "explanation": "class:list includes strings and object keys whose values are truthy, so active is kept and hidden (false) is dropped.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "A Picture is given a source with media='(max-width: 600px)' using a cropped mobile image, plus a desktop default. On a 390px phone, the browser shows:",
    "options": [
      "The desktop default, resized",
      "A broken image because media sources need JS",
      "Both images stacked",
      "The cropped mobile image, because its media query matches the phone viewport"
    ],
    "correctIndex": 3,
    "explanation": "The browser picks the first Picture source whose media condition matches, so the phone gets the mobile crop.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Using an imported local image without width/height props: <Image src={hero} alt='Team' /> where hero is imported from src/assets. What happens?",
    "options": [
      "The build fails because dimensions are always mandatory",
      "Astro uses the intrinsic dimensions from the imported image metadata and emits correct width/height attributes",
      "Astro emits width=100% and height=100%",
      "The image is skipped entirely"
    ],
    "correctIndex": 1,
    "explanation": "Imported local images carry metadata, so Astro knows their natural size and can write width/height to prevent layout shift.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "A header counter island (state 5) is wrapped in an element with transition:persist. With ClientRouter active, the user navigates away and back. The counter shows:",
    "options": [
      "0, because navigation remounts everything",
      "A random value from the new page",
      "Still 5, because the persisted DOM and island state survive the client-side navigation",
      "Not displayed, persisted elements are removed"
    ],
    "correctIndex": 2,
    "explanation": "transition:persist carries the element (and its hydrated island state) across view-transition navigations instead of recreating it.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions",
      "islands-and-hydration"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "One page contains two different elements both with transition:name='hero'. Navigating to a page whose hero also uses that name results in:",
    "options": [
      "Both elements morph perfectly",
      "Ambiguous matching for the shared name, so the transition can warn or animate the wrong element",
      "Astro automatically renames the duplicates",
      "A full page reload is forced"
    ],
    "correctIndex": 1,
    "explanation": "Names are the cross-page identity for morphing. Duplicating one on a page makes the pairing ambiguous and unreliable.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "Config has defaultLocale 'en' with prefixDefaultLocale: false. getRelativeLocaleUrl('de', 'about') is called from any page. It returns:",
    "options": [
      "/de/about",
      "/about",
      "de/about with no leading slash in the href sense",
      "https://example.com/de/about always"
    ],
    "correctIndex": 0,
    "explanation": "German is a non-default locale so it gets its prefix, and the helper builds the root-relative /de/about path.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "routing"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "i18n locales are ['en', 'fr'] and a page at /fr/about reads Astro.currentLocale. What value does it get?",
    "options": [
      "en, always",
      "undefined on index routes",
      "/fr/about",
      "'fr', derived from the locale prefix in the URL"
    ],
    "correctIndex": 3,
    "explanation": "currentLocale reflects the locale section of the current route, so /fr/about reports 'fr'.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "astro-apis"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "A form posts to an action with input schema z.object({ email: z.string().email() }) and the visitor enters 'not-an-email'. What happens?",
    "options": [
      "The handler runs with the invalid email",
      "Validation fails before the handler, and the caller receives a validation error for email",
      "Astro silently corrects the address",
      "The browser blocks the submit as a native error only"
    ],
    "correctIndex": 1,
    "explanation": "Schema validation runs first; on failure the handler is not called and the form result carries the field error.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Client code: const result = await actions.login({ email: 'a@b.co' }); the handler returns { token: 't1' }. What is result?",
    "options": [
      "{ data: { token: 't1' } } with error undefined",
      "{ token: 't1' } at top level with no wrapper",
      "A raw HTTP Response object",
      "'' empty string on success"
    ],
    "correctIndex": 0,
    "explanation": "Calling an action from code resolves to a result object: data holds the handler's return value and error is undefined on success.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "astro-apis"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Endpoint GET does return Response.json({ ok: true }). A client fetching it receives by default:",
    "options": [
      "Status 201 and text/plain body",
      "Status 404 with JSON text",
      "An HTML page wrapping the JSON",
      "Status 200, Content-Type application/json, body '{\"ok\":true}' as JSON text"
    ],
    "correctIndex": 3,
    "explanation": "Response.json serializes the value, sets the JSON content type, and defaults to status 200 unless told otherwise.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "A POST endpoint does const form = await request.formData(); const name = form.get('name'); for a normal HTML form post. What is name?",
    "options": [
      "Always null for form posts",
      "The entire request URL",
      "The submitted 'name' field value as a string (or File for file inputs)",
      "A JSON-parsed object"
    ],
    "correctIndex": 2,
    "explanation": "request.formData() parses urlencoded or multipart bodies, and .get returns the field's value.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "data-fetching"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "An SSR page (prerender = false) renders <time>{new Date().toISOString()}</time> in frontmatter. Two requests a second apart show:",
    "options": [
      "Different timestamps, because frontmatter runs again per request",
      "The identical build-time timestamp",
      "Empty time elements on the second visit",
      "The client's local time instead"
    ],
    "correctIndex": 0,
    "explanation": "On-demand pages execute frontmatter for every request, so a freshly computed timestamp changes between visits.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "data-fetching"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "SSR middleware for /admin does: if (!context.locals.user) return context.redirect('/login'); An anonymous request to /admin gets:",
    "options": [
      "The admin page with a warning banner",
      "A 200 empty response",
      "A redirect response to /login, and the admin handler never runs",
      "A client-side router push to /login"
    ],
    "correctIndex": 2,
    "explanation": "Returning a redirect response from middleware short-circuits the request before the page handler runs.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "Config sets site: 'https://example.com' and integrations: [sitemap()]. After astro build, crawlers can fetch the sitemap at:",
    "options": [
      "/sitemap.html",
      "/robots.txt only generated output without site",
      "/wp-sitemap.xml",
      "/sitemap-index.xml, with absolute URLs built from site"
    ],
    "correctIndex": 3,
    "explanation": "The sitemap integration writes its index using the configured site URL so locations are absolute and correct for the deployment origin.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "Config has trailingSlash: 'ignore' and build.format: 'directory'. The /about route is emitted as:",
    "options": [
      "/about.html always",
      "/about/ with a forced redirect from /about",
      "/about (no trailing slash) as an error",
      "/about/ directory index output, without Astro forcing a redirect"
    ],
    "correctIndex": 3,
    "explanation": "Directory format emits about/index.html. 'ignore' means Astro does not redirect between slash variants and simply serves what was generated.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Frontmatter declares const post: { title: string } = { title: 42 }; and CI runs astro check. What is reported?",
    "options": [
      "No error, types are documentation only",
      "A runtime error in the browser",
      "A CSS warning",
      "A type error: number is not assignable to string for title"
    ],
    "correctIndex": 3,
    "explanation": "astro check type-checks frontmatter, so the mismatched assignment is flagged even though the transpiling build would strip the annotation.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "An .astro page passes tags={'a'} (a string) to a React island whose props type is { tags: string[] }. astro check reports:",
    "options": [
      "Nothing, props are untyped across frameworks",
      "A type error, because string is not assignable to string[] for the island's props",
      "Only a lint hint with no failure",
      "It converts the string to an array automatically"
    ],
    "correctIndex": 1,
    "explanation": "Framework component props are typed at the usage site. Passing a string where string[] is required is a check-time error.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript",
      "islands-and-hydration"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "A GitHub Pages project site repo is user.github.io/my-game and astro.config sets base: '/my-game'. Built asset URLs under /_astro are requested from:",
    "options": [
      "The domain root, ignoring base",
      "A random CDN path",
      "/my-game/_astro/... so assets resolve under the project subpath",
      "src/assets/... in production"
    ],
    "correctIndex": 2,
    "explanation": "The base prefixes generated asset and route URLs, matching the /<repo>/ path where a Pages project site lives.",
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "With the Node standalone adapter built, you start production with node ./dist/server/entry.mjs. Requests are then handled by:",
    "options": [
      "That Node server process rendering SSR pages and endpoints on demand",
      "astro dev with HMR",
      "The static host's file server only",
      "A browser worker"
    ],
    "correctIndex": 0,
    "explanation": "Standalone output is a runnable Node server. Launching its entry starts the process that renders pages per request.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "deployment",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "The same <Counter client:load /> island markup is included twice on one page via a shared component. Each instance behaves as:",
    "options": [
      "Two views bound to one shared state object",
      "One island; the second is deduped away",
      "A separate island with its own independent state",
      "A static image after first use"
    ],
    "correctIndex": 2,
    "explanation": "Every component usage hydrates as its own island instance. Including the component twice creates two independently stateful counters.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration",
      "components"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "A page has a hero <Search client:load /> and a footer <Newsletter client:visible />. On first paint before scrolling, the extra JS loaded is mainly for:",
    "options": [
      "The hero search island, because client:load hydrates immediately while the footer waits for visibility",
      "Both islands equally, because directives share one bundle timing",
      "Neither island, because both defer",
      "Only the footer newsletter"
    ],
    "correctIndex": 0,
    "explanation": "client:load pays its hydration cost on load. client:visible defers the footer island until it approaches the viewport.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "islands-and-hydration"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "A glob-loaded blog collection contains src/content/blog/first-post.md. For that entry, entry.id is by default:",
    "options": [
      "'src/content/blog/first-post.md'",
      "'First Post'",
      "[object Object]",
      "'first-post', derived from the file path relative to the collection base without its extension"
    ],
    "correctIndex": 3,
    "explanation": "The glob loader generates ids from the relative path (minus extension under the default generateId), making 'first-post' the lookup key.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "Frontmatter awaits fetch A (300ms) and only then starts fetch B (200ms), both in a static build. Total fetch time is about:",
    "options": [
      "300ms, the slower of the two",
      "500ms, because the awaits run sequentially",
      "200ms, because B is prefetched",
      "Unbounded, because sequential fetch deadlocks"
    ],
    "correctIndex": 1,
    "explanation": "Sequential awaits add latencies. Promise.all would overlap them; plain sequential await statements do not.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "Given\n\n```\nconst accent = 'tomato';\n```\n\nand <style define:vars={{ accent }}> h1 { color: var(--accent); } </style>, the h1 color is:",
    "options": [
      "The inherited body color, because define:vars does not reach CSS",
      "Tomato, passed server-side as the --accent CSS custom property",
      "Invalid, define:vars is script-only",
      "Red, the scoped-style default"
    ],
    "correctIndex": 1,
    "explanation": "define:vars on a style tag exposes frontmatter values as CSS variables, so var(--accent) resolves to tomato in the generated stylesheet.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Given <Picture src={hero} formats={['avif', 'webp']} /> in an AVIF-capable browser, the served image format is:",
    "options": [
      "Always the original JPEG",
      "Web scenes only, AVIF is ignored",
      "No image, formats require client JS",
      "AVIF, because the browser picks the first supported source in the generated picture element"
    ],
    "correctIndex": 3,
    "explanation": "Picture emits multiple sources; the browser selects the first format it supports, preferring AVIF here.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "A navigation link has data-astro-reload while ClientRouter is active, and the target page has a counter island starting at 0. Clicking the link:",
    "options": [
      "Forces a full document reload, resetting client state such as the counter to its initial render",
      "Swaps pages client-side like every other link",
      "Only prefetches the target",
      "Opens the target in a new tab"
    ],
    "correctIndex": 0,
    "explanation": "data-astro-reload opts that navigation out of the router, so the browser performs a normal full load and fresh island state.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "A form action handler ends with return Astro.redirect('/thanks'); after a successful no-JS form submit, the browser ends up:",
    "options": [
      "On the same form with the redirect body as text",
      "At /thanks only if JavaScript intercepts the submit",
      "Navigated to /thanks, following the redirect response from the action",
      "On a blank page because actions cannot redirect"
    ],
    "correctIndex": 2,
    "explanation": "Form actions return an HTTP response like any endpoint. A redirect response sends the browser to /thanks with or without JS.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "A dynamic endpoint src/pages/api/[id].ts exports getStaticPaths returning ids 1 and 2 and is prerendered. The static build:",
    "options": [
      "Emits /api/1 and /api/2 response files at build time",
      "Rejects getStaticPaths in endpoints",
      "Emits only /api/ as a directory listing",
      "Requires client:load to generate the files"
    ],
    "correctIndex": 0,
    "explanation": "Prerendered dynamic endpoints use getStaticPaths just like pages, producing one static response file per returned parameter set.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "routing"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "A fully prerendered static page reads Astro.locals.user to personalize a greeting. In production, locals for that page are:",
    "options": [
      "Sent from each visitor's browser automatically",
      "Available because middleware runs at build for each user",
      "Not per-request data, because there is no request at build time to populate locals from",
      "Loaded from localStorage by Astro"
    ],
    "correctIndex": 2,
    "explanation": "Prerendered pages are built once with no visitor context. Per-request locals require on-demand rendering where middleware runs per request.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "In SSR frontmatter, import.meta.env.PUBLIC_API_URL is read with PUBLIC_API_URL=https://api.example.com deployed. It evaluates to:",
    "options": [
      "undefined, because public variables are browser-only",
      "'https://api.example.com', exposed to both server and client code by design",
      "The literal text 'PUBLIC_API_URL'",
      "A function that fetches the API"
    ],
    "correctIndex": 1,
    "explanation": "PUBLIC_-prefixed variables are intentionally public: they are available in frontmatter and shipped to client bundles.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "A project with output left static (no adapter) adds a page with export const prerender = false and no other changes. astro build then:",
    "options": [
      "Silently prerenders it anyway",
      "Funnels it to a client-only route",
      "Hosts it on the static host's serverless tier automatically",
      "Requires an adapter for on-demand rendering, so the build cannot complete as a purely static site"
    ],
    "correctIndex": 3,
    "explanation": "On-demand pages need a server runtime. Without an adapter the static build has nowhere to run prerender = false pages.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "deployment",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "Values passed with define:vars to a script tag must satisfy what constraint?",
    "options": [
      "They may contain live functions and DOM nodes",
      "They are executed in the browser as server code",
      "They must be serializable values, because Astro embeds them as data in the generated inline script",
      "They can only be numbers"
    ],
    "correctIndex": 2,
    "explanation": "define:vars serializes frontmatter values into the page so client script can read them. Functions and class instances cannot cross that serialization boundary.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components",
      "astro-apis"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "In SSR frontmatter, how do you read the Host header of the incoming request?",
    "options": [
      "Astro.request.headers.get('host') returns the Host header value",
      "Astro.url.host is the only option and headers are inaccessible",
      "document.location.host inside frontmatter",
      "Astro.params.host"
    ],
    "correctIndex": 0,
    "explanation": "Astro.request is the server Request object, so its Headers API exposes host and any other request header.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "What does spreading props onto an element inside a component do, as in <article {...Astro.props}>?",
    "options": [
      "It registers a client directive",
      "It converts the element to a web component",
      "It deletes duplicate attributes",
      "It forwards every received prop as an attribute on that element"
    ],
    "correctIndex": 3,
    "explanation": "Attribute spread copies the props object onto the element, a common pattern for wrapper components that pass through attributes like class or id.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "What does a starter project's tsconfig.json typically do for Astro types?",
    "options": [
      "It replaces astro.config entirely",
      "It extends Astro's generated base tsconfig (.astro/tsconfigs/base.json) so editor tooling picks up Astro's types",
      "It disables strict mode globally",
      "It lists every component file explicitly"
    ],
    "correctIndex": 1,
    "explanation": "The generated base config carries Astro compiler options. Extending it keeps the editor and astro check aligned with the generated types.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript",
      "project-structure"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Which generated artifacts belong in .gitignore for a typical Astro project?",
    "options": [
      "src/pages/ and astro.config.mjs",
      "package.json and topics.json",
      "README.md only",
      "node_modules/, dist/, and the generated .astro/ types/cache folder"
    ],
    "correctIndex": 3,
    "explanation": "Dependencies, build output, and generated type/cache files are reproducible locally, so the starter's .gitignore excludes all three.",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "project-structure",
      "configuration"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "Can src/pages/feed.astro and src/pages/feed.ts (an endpoint) coexist as routes?",
    "options": [
      "No, both map to /feed, creating a routing conflict; a path serves one page or one endpoint",
      "Yes, .astro always wins silently",
      "Yes, the endpoint handles POST and the page GET automatically",
      "Only if one uses prerender = false"
    ],
    "correctIndex": 0,
    "explanation": "Routes are resolved by URL path. Two files producing /feed are ambiguous regardless of extension.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "endpoints"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "What problem arises from sibling dynamic routes [id].astro and [slug].astro in one folder?",
    "options": [
      "Astro merges them into one param",
      "They nest as parent and child routes",
      "Both match the same single segment, so routing is ambiguous and one shadows or conflicts with the other",
      "Dynamic segments cannot be siblings at all"
    ],
    "correctIndex": 2,
    "explanation": "Two differently named parameters at the same level match identical URLs. Astro cannot know which page a one-segment request belongs to.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "What is one benefit of putting site-wide data fetching in a layout's frontmatter?",
    "options": [
      "It runs in every visitor's browser",
      "Every page using the layout gets that frontmatter data (nav, config) without repeating the fetch per page",
      "It disables the slot",
      "It makes the layout a server action"
    ],
    "correctIndex": 1,
    "explanation": "Layout frontmatter executes wherever the layout is rendered, so shared chrome data is defined once and reused by all pages adopting the layout.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "data-fetching"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "How does a page normally supply its <title> and meta description when using a shared layout?",
    "options": [
      "By editing the layout file per page",
      "By a client-side script after load",
      "By putting text in the default slot",
      "By passing title/description props that the layout renders into its head elements"
    ],
    "correctIndex": 3,
    "explanation": "Layouts receive props like any component. Pages pass title and description, and the layout interpolates them into title and meta tags.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "components"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "Why does client:only hurt SEO and no-JS rendering for important content?",
    "options": [
      "It encrypts the HTML",
      "It requires an SSR adapter always",
      "The server emits no HTML for that component, so crawlers and no-JS visitors miss the content until/if JS runs",
      "It disables all other islands on the page"
    ],
    "correctIndex": 2,
    "explanation": "client:only skips server rendering entirely. Content that matters for indexing or first paint should hydrate a server-rendered island instead.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration",
      "client-directives"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "Which browser mechanism powers client:visible hydration timing?",
    "options": [
      "An IntersectionObserver watching the island element, hydrating when it nears or enters the viewport",
      "A fixed 2-second timer after load",
      "Window resize events only",
      "requestAnimationFrame loops"
    ],
    "correctIndex": 0,
    "explanation": "client:visible observes the element's intersection with the viewport and hydrates once it is (or is about to be) visible.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "If a client:media island's query initially does not match but starts matching after the user resizes the window, Astro:",
    "options": [
      "Hydrates it once the media query matches",
      "Never hydrates it for that page view",
      "Reloads the whole page",
      "Removes the component from the DOM"
    ],
    "correctIndex": 0,
    "explanation": "Astro listens for media query changes, so crossing into the matching range triggers hydration at that moment.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "In the Content Layer API, what identifies an entry for getEntry when using loaders?",
    "options": [
      "Only its absolute file path",
      "Its entry id (entry.id), which loaders generate or customize, replacing the older slug-based lookup",
      "Its first heading text",
      "Its database row number"
    ],
    "correctIndex": 1,
    "explanation": "Loaders assign each entry an id in the store. getEntry(collection, id) and reference() fields are expressed in those ids.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "What can a Zod schema transformation achieve in a content collection, such as z.string().transform(s => new Date(s))?",
    "options": [
      "It rewrites the source file on disk",
      "It fetches the entry again at runtime",
      "It makes the field untyped",
      "Entry data exposes a real Date object while the source frontmatter stays a string"
    ],
    "correctIndex": 3,
    "explanation": "Transforms run during validation, so consumers receive the transformed type (Date) even though authors wrote ISO strings in frontmatter.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "typescript"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "What may an .mdx file contain that a .md file may not?",
    "options": [
      "An ESM block with imports and exports at the top, plus JSX components and expressions in the body",
      "YAML frontmatter",
      "Markdown headings",
      "Images"
    ],
    "correctIndex": 0,
    "explanation": "MDX is compiled as a module, so import/export statements and inline components coexist with Markdown prose.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "In Astro's Markdown pipeline, what do remark and rehype plugins operate on respectively?",
    "options": [
      "Remark transforms CSS, rehype transforms JavaScript",
      "Both operate only on frontmatter",
      "Remark operates on the Markdown AST, rehype on the resulting HTML AST",
      "Remark runs in the browser, rehype at build"
    ],
    "correctIndex": 2,
    "explanation": "Remark plugins see the Markdown tree before HTML conversion; rehype plugins see the HTML tree afterwards, such as adding heading anchors.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx",
      "configuration"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "What is the deployment consequence of fetching required data at build time without fallbacks?",
    "options": [
      "Visitors trigger live retries automatically",
      "A data-source outage fails the build/deploy instead of serving pages, so deploys surface broken data early",
      "Astro silently uses placeholder content",
      "The CDN serves stale pages forever"
    ],
    "correctIndex": 1,
    "explanation": "Static builds bake data in. If the source is down and nothing handles the failure, the build fails rather than shipping empty pages.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "deployment"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Why parametrize a build-time CMS URL with an environment variable such as PUBLIC_CMS_URL?",
    "options": [
      "It speeds up fetch DNS",
      "Variables are rewritten by the browser",
      "It makes the CMS publicly writable",
      "Different environments (preview/production) can point the build at different data sources without editing code"
    ],
    "correctIndex": 3,
    "explanation": "The build reads env values when rendering, so staging previews can be built from draft data while production builds use live data.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "configuration"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "What happens to a component <style> block's CSS in a production Astro build?",
    "options": [
      "It is inlined as a <style> tag in public/ images",
      "It is sent to the browser only after hydration",
      "It is processed and bundled into the output CSS, with scoping applied, so styles arrive with the page without a flash",
      "It is discarded unless is:global"
    ],
    "correctIndex": 2,
    "explanation": "Astro/Vite extract and bundle component styles into CSS served with the HTML, preserving the scoped selectors.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "What does importing a *.module.css file in an Astro component give you?",
    "options": [
      "A global stylesheet included everywhere",
      "Server actions in CSS",
      "Automatic dark mode",
      "Locally scoped, hashed class names exported as an object to apply in markup"
    ],
    "correctIndex": 3,
    "explanation": "CSS Modules hash class names per file and export a mapping, preventing collisions while keeping class usage explicit in templates.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Why might a below-the-fold Image deliberately use loading='eager' or the opposite default be overridden for a hero?",
    "options": [
      "Loading attributes change image dimensions automatically",
      "Hero (LCP) images benefit from eager/high priority, while default-lazy below-fold images should not compete with first paint",
      "Lazy images are higher quality",
      "Eager loading disables optimization"
    ],
    "correctIndex": 1,
    "explanation": "Astro images default sensibly for scroll content. Critical hero images are typically marked eager so they are not deferred past first paint.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "In a generated <picture>, which source does the browser choose among several format/media sources?",
    "options": [
      "The first source whose type and media conditions it supports and matches",
      "Always the largest file",
      "The last source listed",
      "A random supported source"
    ],
    "correctIndex": 0,
    "explanation": "Picture source selection is ordered: the browser walks sources top-down and uses the first usable match.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "What default animation does a ClientRouter navigation apply to the page root?",
    "options": [
      "A full-page reload spinner",
      "No visual change is possible",
      "Only the header animates",
      "A cross-fade between the old and new pages unless elements opt into specific transitions"
    ],
    "correctIndex": 3,
    "explanation": "The router wraps navigation in a View Transition; by default the root fades between pages, with named or animated elements getting richer motion.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "What does transition:animate='slide' on an element select?",
    "options": [
      "A server-side animation worker",
      "A CSS file named slide.css",
      "A named slide animation for that element during router navigation, instead of the default fade",
      "It disables the element during transitions"
    ],
    "correctIndex": 2,
    "explanation": "transition:animate picks animation presets (none, initial, slide, fade, scale) for matched elements, overriding the default cross-fade behavior.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Astro i18n locales entries shaped as { path: 'en', codes: ['en-US', 'en-GB'] } exist to:",
    "options": [
      "Store passwords per locale",
      "Map one URL path segment to several BCP-47 locale codes it serves",
      "Disable locale routing",
      "Translate files on disk"
    ],
    "correctIndex": 1,
    "explanation": "A path like /en can serve multiple regional codes. Astro.currentLocale then resolves to the code that best matches the visitor.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "routing"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "What is the difference between i18n routing strategies such as prefix-always and prefix-other-locales?",
    "options": [
      "They change the default language of the editor",
      "They translate content files automatically",
      "Prefix-always puts a locale prefix on every locale including the default, while prefix-other-locales leaves the default locale at the root",
      "They only affect sitemap output"
    ],
    "correctIndex": 2,
    "explanation": "Routing strategy controls URL shape: /en/about for all locales versus /about for default English and /fr/about for French.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "routing"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Where do server actions conventionally get defined and exported in an Astro project?",
    "options": [
      "In src/actions/ (commonly src/actions/index.ts), exported as an actions object imported by pages and components",
      "Inside <script> tags in components",
      "Only inside astro.config.mjs integrations",
      "In public/ as static JSON"
    ],
    "correctIndex": 0,
    "explanation": "defineAction calls are collected into an actions object on the server. Pages import that object to use actions in forms or client calls.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "project-structure"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "With accept: 'form', submitted values arrive as strings. How is a numeric quantity field typically handled in the input schema?",
    "options": [
      "Astro parses all strings to numbers automatically",
      "Coerce with a schema such as z.coerce.number() so '3' becomes 3 before the handler runs",
      "Handlers receive File objects for every field",
      "Numeric fields are forbidden in form actions"
    ],
    "correctIndex": 1,
    "explanation": "FormData is string-based. Coercion in the schema converts text input to the type the handler expects, with validation errors otherwise.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "typescript"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "What does an endpoint handler's context argument provide?",
    "options": [
      "Route params, the Request, redirect/rewrite helpers, locals, and related per-request utilities",
      "Only the response body text",
      "A React props object",
      "The client-side DOM"
    ],
    "correctIndex": 0,
    "explanation": "Handlers destructure context values such as params and request instead of using Astro global-style APIs, handy for dynamic API routes.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "astro-apis"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "For an endpoint file src/pages/feed.xml.ts, what route and responsibility does it have?",
    "options": [
      "It creates /feed.xml/x child routes",
      "XML files cannot be endpoints in Astro",
      "It renders feed.xml as a component template",
      "It serves GET /feed.xml by returning an XML Response body with an XML content type"
    ],
    "correctIndex": 3,
    "explanation": "The .xml portion becomes part of the URL. The handler returns raw XML text, commonly a feed generated from collections or routes.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "routing"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "In a mostly static Astro site with an adapter, how do on-demand pages coexist with prerendered ones?",
    "options": [
      "Output must be server for every page",
      "Dynamic routes are banned in static sites",
      "Pages default to prerendered static HTML, and individual pages opt into request-time rendering with prerender = false",
      "Each page needs its own adapter"
    ],
    "correctIndex": 2,
    "explanation": "The default stays SSG. Only pages exporting prerender = false are rendered on demand by the adapter at request time.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "deployment"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Conceptually, what does Astro's built-in sessions feature store for SSR apps?",
    "options": [
      "Only client-side localStorage data",
      "Server-side key/value session data associated with a session cookie sent to the visitor",
      "Database credentials in public files",
      "Static HTML in dist/"
    ],
    "correctIndex": 1,
    "explanation": "Sessions keep per-visitor state on the server (storage-backed) and identify it with a cookie, rather than trusting data in the browser.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Where are remark/rehype Markdown plugins registered in astro.config?",
    "options": [
      "Under server.headers",
      "Inside each Markdown file's body",
      "Under markdown.remarkPlugins and markdown.rehypePlugins arrays in the config",
      "As client directives"
    ],
    "correctIndex": 2,
    "explanation": "The markdown config key feeds unified plugins into Astro's pipeline: remark plugins process Markdown, rehype plugins process the HTML tree.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "markdown-and-mdx"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "What is the image domains / remotePatterns configuration for?",
    "options": [
      "Restyling remote images",
      "Choosing the default image format",
      "Increasing image timeouts",
      "Allowlisting which remote hosts the Image component may optimize, rejecting others for security"
    ],
    "correctIndex": 3,
    "explanation": "Remote optimization is an allowlist: only configured domains or patterns may be fetched and processed, preventing arbitrary URL proxying.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "configuration",
      "images-and-assets"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "What typing benefit do generated content types give getCollection results?",
    "options": [
      "They are always any",
      "Entry data is typed from your schema, so accessing a misspelled frontmatter field is flagged by astro check",
      "They remove the need for schemas",
      "They convert entries to React props"
    ],
    "correctIndex": 1,
    "explanation": "Generated declarations tie collection names and entry data shapes to the schema, giving editor and CI checking over content access.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "typescript",
      "content-collections"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "How can src/env.d.ts be extended for custom environment variables?",
    "options": [
      "By declaring an ImportMetaEnv interface augmentation with your PUBLIC_ variables' types",
      "By adding them to topics.json",
      "By renaming astro.config",
      "Custom variables cannot be typed"
    ],
    "correctIndex": 0,
    "explanation": "Augmenting ImportMetaEnv tells TypeScript the shape of import.meta.env, so custom variables get autocompletion and type errors when misused.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "When deploying to a custom domain, why set site to the production origin?",
    "options": [
      "It enables SSR in static deploys",
      "Canonical links, sitemap locations, and absolute URLs generated by integrations use it, so they point at the real domain",
      "Browsers require it to load CSS",
      "It replaces the base path"
    ],
    "correctIndex": 1,
    "explanation": "site is the canonical origin. Sitemaps, feeds, and absolute URL helpers build correct production URLs from it instead of localhost.",
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "What operational advantage does a static dist/ build give rollbacks?",
    "options": [
      "No rollback is ever needed",
      "Databases migrate backwards automatically",
      "Redeploying the previous dist/ artifact restores the exact previous site instantly, with no server state involved",
      "Rollback requires astro dev"
    ],
    "correctIndex": 2,
    "explanation": "A static build is a self-contained artifact. Publishing the prior build directory swaps the whole site atomically on most hosts.",
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Given <input type='checkbox' checked={isOn} /> with isOn false in an .astro template, what renders?",
    "options": [
      "checked='false' as a string attribute",
      "The word false inside the tag",
      "An error, booleans are invalid attributes",
      "No checked attribute, because Astro omits boolean attributes whose value is false"
    ],
    "correctIndex": 3,
    "explanation": "Astro treats boolean attributes specially: true renders the bare attribute and false omits it, matching HTML semantics.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "What effect does import './card.css' in a component's frontmatter have, unlike its <style> block?",
    "options": [
      "The imported stylesheet is global (not scoped to the component), while <style> content is scoped",
      "It deletes component styles",
      "It executes CSS as JavaScript",
      "Imported CSS only works in public/"
    ],
    "correctIndex": 0,
    "explanation": "Plain imported CSS enters the global cascade. Scoping is a feature of <style> blocks inside .astro components.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "In SSR, what is Astro.url.origin useful for?",
    "options": [
      "Setting the database host",
      "Reading the request body",
      "Choosing a CSS preprocessor",
      "Building absolute URLs for the current origin, such as canonical links, from scheme plus host"
    ],
    "correctIndex": 3,
    "explanation": "origin combines protocol and host of the incoming URL, which is handy when a page must emit absolute links for the deployment it is serving.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "For a [...slug] page, getStaticPaths returns params { slug: 'guides/astro/start' }. What URLs does that generate?",
    "options": [
      "/guides/astro/start under the page's prefix, with slashes preserved as nested segments",
      "/guides-astro-start flattened",
      "Only /guides",
      "A 404 because params cannot contain slashes"
    ],
    "correctIndex": 0,
    "explanation": "Rest parameters accept slash-joined values, so each returned slug becomes a nested path under the route prefix.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "data-fetching"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "In an MDX file, a variable declared in the top ESM block (export const title = 'Hi') used as {title} in prose renders:",
    "options": [
      "The literal text {title}",
      "'Hi', because MDX expressions evaluate module-scope values",
      "A compile error, expressions need frontmatter",
      "The frontmatter value instead"
    ],
    "correctIndex": 1,
    "explanation": "MDX compiles the file as a module; expression holes evaluate in that scope, so exported or declared constants render into the prose.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "In a plain CSS file imported by Astro, where must @import rules appear to be valid?",
    "options": [
      "Anywhere in the file",
      "Only inside media queries",
      "At the top of the file, before other rules besides @charset/@layer statements",
      "Only in <style is:global> blocks"
    ],
    "correctIndex": 2,
    "explanation": "CSS requires @import at the start of a stylesheet. Astro bundles imported CSS through Vite, which honors normal CSS placement rules.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "configuration"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "What happens when a vector SVG from src/ is used through astro:assets Image?",
    "options": [
      "Astro rasterizes it to PNG at 3 sizes",
      "It fails because SVG is unsupported",
      "Astro passes the SVG through as a scalable vector without generating raster srcset variants",
      "It converts it to a web component"
    ],
    "correctIndex": 2,
    "explanation": "SVGs scale losslessly, so Astro serves the vector itself rather than inventing raster variants for a format that does not need resizing.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Mechanically, what does transition:name='hero' put on the element?",
    "options": [
      "A React key for reconciliation",
      "A view-transition-name matching that value, so old and new page snapshots with the same name can morph",
      "A server session id",
      "A CSS Modules class"
    ],
    "correctIndex": 1,
    "explanation": "The directive sets the CSS view-transition-name. The router pairs the departing and arriving elements sharing a name for the shared-element animation.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "What matches a visitor's best locale from their Accept-Language header in Astro i18n?",
    "options": [
      "Browsers send it only to CDN logs",
      "Nothing; locales match only by URL",
      "Astro.params.locale",
      "Astro.preferredLocale reports the best-matching configured locale for redirect or rendering decisions"
    ],
    "correctIndex": 3,
    "explanation": "preferredLocale performs negotiation against configured locales, letting an entry route redirect visitors toward their language.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "astro-apis"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "In an adapter-backed site, an endpoint with export const prerender = true behaves how?",
    "options": [
      "Its response is generated at build time and served as a static file, even though the site supports SSR elsewhere",
      "It runs on every request like prerender = false",
      "It is deleted from output",
      "It becomes a client-side service worker"
    ],
    "correctIndex": 0,
    "explanation": "prerender = true pins that endpoint to build time. The rest of the site can still render on demand where pages opt out.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "Why does the islands model keep shipped JavaScript proportional to interactive areas?",
    "options": [
      "Each island ships only the runtime and code its framework component needs, while static regions ship none, so JS cost follows interactivity rather than page size",
      "Astro bans JavaScript over a page size limit",
      "All islands share one tiny runtime regardless of framework",
      "Static HTML is served from JavaScript"
    ],
    "correctIndex": 0,
    "explanation": "Interactivity is paid for per island. A mostly informational page ships almost no JS even if it is very long.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration",
      "client-directives"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Which components can carry client directives in Astro?",
    "options": [
      "Only .astro components, because they are the islands",
      "Only HTML elements like <div>",
      "Any file, including .css",
      "Framework/UI components (for example .tsx, .jsx, .vue, .svelte), not plain .astro components"
    ],
    "correctIndex": 3,
    "explanation": "Hydration attaches a framework runtime to a UI component. Plain .astro components are server templates with no client lifecycle to hydrate.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "components"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "Given\n\n```\nconst isAdmin = false;\n```\n\nand <input type='checkbox' checked={isAdmin} readOnly />, what does the rendered input look like?",
    "options": [
      "checked='false' attribute present",
      "No checked attribute, because a false boolean value omits it",
      "checked attribute present with value false",
      "The input is removed entirely"
    ],
    "correctIndex": 1,
    "explanation": "Boolean attributes render bare when true and are omitted when false, so isAdmin false produces an unchecked checkbox input.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "Wrapper.astro has <section {...Astro.props}><slot /></section> and a page uses <Wrapper id='hero' class='banner'>Hi</Wrapper>. What renders?",
    "options": [
      "A section with the props as text content",
      "An error because Astro.props cannot spread",
      "<section id='hero' class='banner'>Hi</section>",
      "A section with no attributes, props are swallowed"
    ],
    "correctIndex": 2,
    "explanation": "Spreading Astro.props forwards caller attributes onto the section, and the slot supplies the 'Hi' children.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components",
      "astro-apis"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Frontmatter computes const origin = Astro.url.origin; on a request to https://example.com/pricing. What is origin?",
    "options": [
      "https://example.com/pricing",
      "example.com/pricing",
      "https://example.com",
      "undefined in frontmatter"
    ],
    "correctIndex": 2,
    "explanation": "URL.origin is scheme plus host, with path and query excluded.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "routing"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "A page file is renamed from src/pages/blog.astro to src/pages/news.astro, with no redirects configured. Visiting /blog now:",
    "options": [
      "404s (or the custom 404 page), while /news serves the moved page",
      "Redirects to /news automatically",
      "Serves the page at both URLs",
      "Serves src/pages/index.astro content"
    ],
    "correctIndex": 0,
    "explanation": "Routes follow file paths. Renaming moves the route; the old URL is gone unless a redirect or rewrite is added.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "project-structure",
      "routing"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Frontmatter does import faqs from '../data/faqs.json'; then renders {faqs.length} FAQs where the JSON array has 4 objects. What shows?",
    "options": [
      "An error, JSON cannot be imported in Astro",
      "4",
      "undefined",
      "The raw JSON text"
    ],
    "correctIndex": 1,
    "explanation": "Vite parses JSON imports into JavaScript values server-side, so .length reads the array length.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "project-structure",
      "data-fetching"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "src/pages/[...path].astro renders {Astro.params.path ?? 'home'} as its heading. A visitor opens /. What renders?",
    "options": [
      "A 404 because rest routes need a segment",
      "The literal text [...path]",
      "An empty heading with an error",
      "'home', because the rest parameter is undefined at the root"
    ],
    "correctIndex": 3,
    "explanation": "The catch-all matches zero segments at /, leaving params.path undefined, so the nullish fallback supplies 'home'.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Files exist: src/pages/about.astro (heading 'About us') and src/pages/[page].astro (heading from Astro.params.page). Visiting /contact renders:",
    "options": [
      "The About us heading",
      "The dynamic page with page = 'contact'",
      "A 404",
      "Both headings concatenated"
    ],
    "correctIndex": 1,
    "explanation": "No static contact.astro exists, so the dynamic [page] route matches and receives 'contact'.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "A layout renders <title>{title}</title> from Props, and a page uses the layout without passing title. The browser tab shows:",
    "options": [
      "The layout file name",
      "'undefined' as the title text",
      "The first heading of the page automatically",
      "An empty title, because the expression renders nothing for undefined"
    ],
    "correctIndex": 3,
    "explanation": "Undefined expressions render as empty text (not the word 'undefined'), so the title element ends up empty.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "components"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Outer has <div><slot name='content' /></div>. Mid renders <Outer><div slot='content'><slot /></div></Outer>. A page writes <Mid>HELLO</Mid>. HELLO appears:",
    "options": [
      "Inside the outer div's content slot, wrapped by Mid's inner div",
      "Only in <head>",
      "Nowhere, nested named slots drop default content",
      "As the Outer component tag text"
    ],
    "correctIndex": 0,
    "explanation": "Mid's default slot receives HELLO, and Mid places its default-slot wrapper into Outer's named content slot.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "components"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "A React <Price client:load /> island with price $9 is server-rendered. Before its JS loads, a slow-network visitor sees:",
    "options": [
      "The $9 price in server HTML, because the component renders on the server first",
      "A blank gap where the island will mount",
      "An error placeholder",
      "JavaScript source code as text"
    ],
    "correctIndex": 0,
    "explanation": "Islands without client:only emit real HTML from the server. Hydration later makes that markup interactive.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "A <Reviews client:visible /> sits 3000px below a long article's fold. Immediately after first paint, its state is:",
    "options": [
      "Not yet hydrated, its JS loads when scrolled near the viewport",
      "Hydrated, because visible only affects CSS",
      "Hydrated after 3000ms",
      "Server-errored because it is off-screen"
    ],
    "correctIndex": 0,
    "explanation": "client:visible waits for viewport proximity. Far below the fold, the island's JS has not been requested yet at first paint.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "<ThemePicker client:media='(prefers-color-scheme: dark)' /> on a visitor whose OS is in light mode. Hydration:",
    "options": [
      "Runs immediately regardless of media",
      "Runs only after the user clicks",
      "Does not run while the media query is unmatched, until the OS switches to dark",
      "Runs with a light-only bundle size penalty"
    ],
    "correctIndex": 2,
    "explanation": "The directive hydrates only when its media query matches. Light mode does not match prefers-color-scheme: dark.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Entries have publishedAt 2024-01-01 ('Old'), 2026-05-01 ('Newest'), 2025-01-01 ('Middle'). Frontmatter sorts descending by publishedAt and renders sorted[0].data.title. What shows?",
    "options": [
      "Old",
      "Middle",
      "Whichever file loads first",
      "Newest"
    ],
    "correctIndex": 3,
    "explanation": "Descending date order puts the 2026 entry first, so index 0 is 'Newest'.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "A detail page does const entry = await getEntry('blog', Astro.params.slug); if (!entry) return Astro.redirect('/blog'); and the slug is 'missing'. SSR visitors get:",
    "options": [
      "A crash reading entry.data",
      "A redirect response to /blog, because getEntry resolved to undefined",
      "An empty 200 page",
      "The newest blog post as fallback automatically"
    ],
    "correctIndex": 1,
    "explanation": "getEntry returns undefined for unknown ids. Returning Astro.redirect sends the per-request redirect instead of rendering.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "astro-apis"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "An MDX file starts with export const year = 2026; and prose reads 'Copyright {year}'. The rendered page shows:",
    "options": [
      "Copyright {year} literally",
      "A build error for exports in prose",
      "Copyright undefined",
      "Copyright 2026"
    ],
    "correctIndex": 3,
    "explanation": "The ESM export is in module scope, so the expression hole interpolates 2026 into the paragraph.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "A content .mdx entry imports a Vue <Faq client:visible /> and renders it mid-article via <Content />. On load, the FAQ:",
    "options": [
      "Fails because MDX content cannot hydrate",
      "Server-renders, then hydrates when scrolled into view per client:visible",
      "Hydrates eagerly, directives are ignored in MDX",
      "Renders as escaped code text"
    ],
    "correctIndex": 1,
    "explanation": "MDX compiles to a component tree, so imported framework components keep their client directives when rendered with Content.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx",
      "client-directives",
      "content-collections"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Frontmatter fetches a JSON array [{t:'A'},{t:'B'},{t:'C'}] and maps it to <li>{item.t}</li> items joined in a list. The list contains:",
    "options": [
      "A, B, and C items in order",
      "Only 'A', fetching stops at one",
      "The raw JSON string in one item",
      "Three empty items because .t is not data.t"
    ],
    "correctIndex": 0,
    "explanation": "Fetched plain JSON objects are used directly (unlike collection entries), so item.t reads each object's t field.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Promise.all([fetchSlow(), fetchFast()]) resolves in frontmatter. destructured [slowRes, fastRes] order is:",
    "options": [
      "Fast first, because it finished first",
      "Random per run",
      "Input order: slowRes is the first fetch's response even though it finished later",
      "Undefined, Promise.all drops slow results"
    ],
    "correctIndex": 2,
    "explanation": "Promise.all preserves input ordering in its results array regardless of completion order.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "typescript"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Card.astro scoped style sets .card { border: 1px solid; }. A page also has its own <div class='card'>Outside</div> outside any Card. That outside div gets:",
    "options": [
      "The border, because class names are global by name",
      "A border only in dev",
      "No border from Card's rule, because the element was not authored inside Card.astro",
      "A doubled border from both files"
    ],
    "correctIndex": 2,
    "explanation": "Scoped styles attach only to markup authored in that component, so identically named classes elsewhere are unaffected.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Given <span class:list={[['chip', 'chip-sm'], { active: true, disabled: false }]} />, the span's class is:",
    "options": [
      "chip chip-sm active",
      "chip chip-sm active disabled",
      "active only",
      "chip-sm active"
    ],
    "correctIndex": 0,
    "explanation": "Nested arrays flatten and object keys with truthy values are included, so disabled (false) is excluded.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "Given <Image src={hero} alt='' widths={[300, 600]} sizes='100vw' /> in a 320px-wide phone viewport with DPR 2, the browser most likely picks:",
    "options": [
      "The 300w candidate, because it is first",
      "The 600w candidate, because 320 CSS px at DPR 2 needs ~640 image px and 600 is the closest sufficient candidate",
      "The original full-size file untouched",
      "No srcset, sizes disables responsiveness"
    ],
    "correctIndex": 1,
    "explanation": "With sizes=100vw the slot is 320 CSS px; at DPR 2 that wants about 640 image px, so the browser chooses the 600w candidate.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Config allowlists cdn.example.com and code writes <Image src='https://cdn.example.com/a.jpg' width={800} height={400} alt='A' />. The build:",
    "options": [
      "Rejects it because remote images are banned",
      "Emits it unoptimized with a warning and no dimensions",
      "Fetches it at runtime in the browser only",
      "Optimizes it and emits width=800 height=400 attributes to prevent layout shift"
    ],
    "correctIndex": 3,
    "explanation": "An allowlisted remote image with explicit dimensions is processed like a local one and reserves the correct aspect box.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "configuration"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "On /list a thumbnail has transition:name='cover-7'; on /item/7 the large cover has the same transition:name. Clicking through with ClientRouter:",
    "options": [
      "Reloads fully and ignores names",
      "Morphs the thumbnail into the large cover via the shared view-transition-name",
      "Duplicates both images on screen",
      "Hides the cover until hover"
    ],
    "correctIndex": 1,
    "explanation": "Matching names pair the outgoing and incoming elements so the router animates one into the other.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions",
      "images-and-assets"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "With ClientRouter installed, a user clicks <a href='https://other.example/page'>. The navigation:",
    "options": [
      "Is intercepted and swapped in place",
      "Fails because cross-origin is blocked",
      "Opens an in-page modal",
      "Performs a normal full navigation away from the site"
    ],
    "correctIndex": 3,
    "explanation": "The router only enhances same-origin links. External URLs fall back to standard browser navigation.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions",
      "routing"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Config: defaultLocale 'en', prefixDefaultLocale false. On /en-root page (currentLocale 'en'), getRelativeLocaleUrl(Astro.currentLocale, 'contact') returns:",
    "options": [
      "/en/contact",
      "en/contact as a relative file path",
      "/contact",
      "https://example.com/contact"
    ],
    "correctIndex": 2,
    "explanation": "The default locale is unprefixed with this strategy, so the English contact URL is simply /contact.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "astro-apis"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "A form action handler returns { message: 'Subscribed' } and client code does const res = await actions.subscribe(data); if (res.data) show(res.data.message). On success the user sees:",
    "options": [
      "'Subscribed', read from the action result's data",
      "The handler function source",
      "An empty banner because data is hidden",
      "A full page reload required to read it"
    ],
    "correctIndex": 0,
    "explanation": "Programmatic action calls resolve to { data, error }; on success data carries the handler's returned object.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "An action handler checks ctx.locals.user and, finding none, throws new ActionError({ code: 'UNAUTHORIZED', message: 'Log in first' }). A form page inspecting the result sees:",
    "options": [
      "A successful empty result",
      "error.code 'UNAUTHORIZED' with message 'Log in first', and the handler's success logic never ran",
      "A 200 greeting",
      "Only a browser console warning"
    ],
    "correctIndex": 1,
    "explanation": "ActionError surfaces as result.error with its code and message, letting the page render a login prompt.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Endpoint code: return Response.json({ error: 'Not found' }, { status: 404 }); Client fetch checks res.status. It reads:",
    "options": [
      "200, because JSON forces success",
      "201 created",
      "404, with the JSON error body still parseable",
      "500, because error bodies become server errors"
    ],
    "correctIndex": 2,
    "explanation": "Response.json honors the status option, so clients receive a genuine 404 whose body can still be parsed as JSON.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "An endpoint handler does const q = new URL(request.url).searchParams.get('q'); for a call to /api/search?q=astro. q is:",
    "options": [
      "'search'",
      "undefined, endpoints cannot read queries",
      "The full URL string",
      "'astro', decoded from the query string"
    ],
    "correctIndex": 3,
    "explanation": "The Request URL carries the query, so searchParams.get('q') returns 'astro' for this call.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "astro-apis"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "Middleware sets context.locals.role = 'editor'. A page renders <p>{Astro.locals.role}</p>. The visitor sees:",
    "options": [
      "undefined, locals are middleware-only",
      "'editor', because locals set in middleware are readable in the page request",
      "'role'",
      "A build error, locals need a database"
    ],
    "correctIndex": 1,
    "explanation": "Middleware and handler share the same per-request locals object, so values set in onRequest are available to the page.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "In a server-output site, a page exports prerender = true and renders <time>{new Date().toISOString()}</time>. Two visitors an hour apart see:",
    "options": [
      "Their own request times",
      "Times one hour apart",
      "No time element",
      "The same build-time timestamp, because that page was rendered once at build"
    ],
    "correctIndex": 3,
    "explanation": "prerender = true pins the page to build output. Its frontmatter ran during the build, not at each visit.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "deployment"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "PUBLIC_BACKEND_URL=https://old.example is baked into a production build; the team edits .env to https://new.example and redeploys without rebuilding. Client code calling import.meta.env.PUBLIC_BACKEND_URL still uses:",
    "options": [
      "https://new.example automatically at runtime",
      "https://old.example, because env values are inlined at build time and a rebuild is required",
      "An empty string until restart of visitors' browsers",
      "The server's current process env per request"
    ],
    "correctIndex": 1,
    "explanation": "Public env values are substituted into the bundle during the build. Changing .env only takes effect on the next build.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Config sets site 'https://example.com' and base '/docs', with the sitemap integration. The /about sitemap location is:",
    "options": [
      "https://example.com/docs/about/, honoring both site and base",
      "https://example.com/about/ ignoring base",
      "/about relative",
      "https://localhost/docs/about/"
    ],
    "correctIndex": 0,
    "explanation": "Sitemap URLs are absolute from site and include the configured base path where the site is served.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "A button component declares Props { variant?: 'primary' | 'secondary' } and a page writes <Btn variant='danger' />. astro check reports:",
    "options": [
      "Nothing until runtime",
      "A CSS error only",
      "A type error: 'danger' is not assignable to 'primary' | 'secondary' for variant",
      "It auto-corrects danger to primary"
    ],
    "correctIndex": 2,
    "explanation": "Literal union prop types are checked at usage sites, so an out-of-union string fails astro check.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript",
      "components"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Layout Props declares { title: string } (required) and a page passes title={123}. What happens under astro check?",
    "options": [
      "123 is stringified silently and passes",
      "title becomes optional automatically",
      "A type error, because number is not assignable to the string prop",
      "The layout renders 123 with no diagnostics anywhere"
    ],
    "correctIndex": 2,
    "explanation": "Required string props reject numbers at check time, catching the mistake before runtime rendering coerces anything.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript",
      "layouts"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "After astro build succeeds, a developer runs npm run preview and opens /about. The server:",
    "options": [
      "Serves the built /about page from dist/ output locally",
      "Starts astro dev with HMR instead",
      "Uploads dist/ to the host",
      "Rebuilds from src/ on every request"
    ],
    "correctIndex": 0,
    "explanation": "preview serves the production output folder so you can sanity-check exactly what will be deployed.",
    "docUrl": "https://docs.astro.build/en/reference/cli-reference/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "A project uses adapter: vercel() with output 'server'. Deploying means request-time pages and endpoints run as:",
    "options": [
      "Static files only; the adapter is ignored",
      "Serverless/edge functions created by the adapter for on-demand rendering",
      "A dev server on the visitor's machine",
      "Client-side Astro workers"
    ],
    "correctIndex": 1,
    "explanation": "Platform adapters package on-demand rendering into that platform's function runtime while prerendered output stays static.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "deployment",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "A page passes a non-serializable Date object prop to a hydrated React island that expects to call date.getFullYear(). The island receives:",
    "options": [
      "The identical server Date instance",
      "A server-side database handle",
      "A function that recreates the Date on demand",
      "Not a working Date (props must be serializable), so the island breaks or warns instead of calling methods on a real Date"
    ],
    "correctIndex": 3,
    "explanation": "Island props cross a serialization boundary to the browser. Rich objects like Date instances do not survive it intact, so pass strings or timestamps and reconstruct client-side.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration",
      "client-directives"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "A <Chat client:idle /> widget's button is tapped immediately on a slow, busy page before idle hydration. The likely experience is:",
    "options": [
      "Instant response, idle means preloaded",
      "The tap does nothing yet because the island has not hydrated; it becomes interactive during a later idle period",
      "A full page reload",
      "The server renders a chat session instantly"
    ],
    "correctIndex": 1,
    "explanation": "client:idle deliberately delays hydration for non-critical widgets, trading immediate interactivity for a lighter initial load.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "islands-and-hydration"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "<Map client:only='vue' /> is used for a browser-only mapping library depending on window. Initial HTML contains:",
    "options": [
      "Fully rendered map tiles from the server",
      "The map plus hydrated controls",
      "Static HTML fallback content from Vue SSR",
      "No map HTML, because client:only skips server rendering and Vue mounts it entirely in the browser"
    ],
    "correctIndex": 3,
    "explanation": "client:only reserves rendering for the client, which is exactly right for window-dependent widgets and wrong for SEO-critical content.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "islands-and-hydration"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "A blog entry omits the required schema field title: z.string(). Building the site:",
    "options": [
      "Defaults title to the file name",
      "Omits the entry silently with no error",
      "Fails content validation, reporting which entry and field are invalid",
      "Sets title to null and renders 'null'"
    ],
    "correctIndex": 2,
    "explanation": "Required fields without defaults are validated for every entry. A missing title is a build-time schema error naming the entry.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "typescript"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "Glob loader base './src/content/blog' loads '2024/hello.md' at top level with pattern '**/*.md'. Its generated entry id is:",
    "options": [
      "'2024/hello', including the nested folder path relative to the base",
      "'hello' only, folders ignored",
      "'src/content/blog/2024/hello.md'",
      "A random UUID per build"
    ],
    "correctIndex": 0,
    "explanation": "Default glob ids preserve the path relative to the loader base (minus extension), so nested files keep their folder prefix.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "project-structure"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "An .mdx entry rendered with <Content /> imports Signoff.astro and places <Signoff /> twice. The rendered page shows:",
    "options": [
      "Two rendered Signoff blocks, because MDX component usages compile normally",
      "One block, duplicates are deduped",
      "Escaped <Signoff /> text twice",
      "A build error, .astro cannot be used in MDX"
    ],
    "correctIndex": 0,
    "explanation": "MDX treats content as a component tree, so imported Astro components render wherever they are placed in the entry.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx",
      "components",
      "content-collections"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "Build frontmatter: const res = await fetch(cms); if (!res.ok) throw new Error('CMS failed'); then uses res.json(). The CMS returns 500 during deploy. Result:",
    "options": [
      "The build succeeds with empty content",
      "Visitors see a cached old page",
      "The astro build fails with 'CMS failed' and nothing new is published",
      "The browser retries the CMS per visitor"
    ],
    "correctIndex": 2,
    "explanation": "fetch resolves on HTTP 500, so the explicit ok check throws. An uncaught throw aborts the build before broken output ships.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "deployment"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Given\n\n```\nconst theme = 'dark';\n```\n\nand <script define:vars={{ theme }}>console.log(theme);</script>, the browser console shows:",
    "options": [
      "undefined, define:vars is style-only",
      "The whole frontmatter object",
      "A reference error, theme is server-only",
      "'dark', injected as a variable by Astro into the script"
    ],
    "correctIndex": 3,
    "explanation": "define:vars on scripts emits declarations of the serialized values, so theme is 'dark' in scope in the browser script.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Given <Picture src={hero} formats={['webp']} /> visited in a browser without WebP support, the browser displays:",
    "options": [
      "A broken-image icon",
      "The original-format fallback image from the generated picture element",
      "Nothing, unsupported formats remove the image",
      "An AVIF conversion made on the fly"
    ],
    "correctIndex": 1,
    "explanation": "The generated picture keeps the original image as its fallback source, so unsupported formats degrade to the base image rather than breaking.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "A cart badge island (state 3) sits in a transition:persist header. The user hard-reloads the page (F5). The badge now shows:",
    "options": [
      "3, persisted across reloads too",
      "An error, persist forbids reloads",
      "Nothing until WebSocket reconnects",
      "The server-rendered initial value from the new document, because persist only survives client-side router navigations"
    ],
    "correctIndex": 3,
    "explanation": "transition:persist carries DOM across intercepted navigations in one document session. A real reload starts a fresh document and fresh island state.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions",
      "islands-and-hydration"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "i18n fallback maps fr to en, and /fr/pricing has no French page while /pricing (English) exists. Visiting /fr/pricing:",
    "options": [
      "404s because the French page is missing",
      "Serves the English pricing page at the /fr/pricing URL via fallback",
      "Redirects permanently to /pricing",
      "Translates the English page automatically"
    ],
    "correctIndex": 1,
    "explanation": "Fallback serves the fallback locale's content in place, so the French URL renders the English page instead of a 404.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "routing"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "A search box needs cacheable GET results other pages link to (/?q=astro style URLs), while a checkout form mutates orders. Choose:",
    "options": [
      "Endpoint for search queries, server action for the order mutation",
      "Actions for both, links cannot point at actions",
      "Endpoints for both, actions cannot validate",
      "Neither; both must be client fetches to public APIs"
    ],
    "correctIndex": 0,
    "explanation": "Shareable, cacheable reads belong in endpoints or pages; state-changing submissions with typed validation belong in actions.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "endpoints"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Site output is 'server' with a Node adapter. Route /feed.xml.ts has prerender = true, while /account has prerender = false. At runtime:",
    "options": [
      "Both render per request identically",
      "Neither is served without a browser",
      "The feed is served from build-time output while /account renders on demand per request",
      "The feed renders per request and /account is static"
    ],
    "correctIndex": 2,
    "explanation": "prerender is per-route: the feed was generated at build, and the account page executes frontmatter fresh for each authenticated request.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "endpoints"
    ]
  }
];
