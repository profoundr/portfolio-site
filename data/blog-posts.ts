export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "callout"; label: string; text: string };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  company: string;
  category: string;
  tags: string[];
  highlight?: { value: string; label: string };
  content: BlogBlock[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "offline-first-collaborative-editor",
    title: "Building an offline-first collaborative editor",
    excerpt:
      "How I built a multi-user document editor for dBrief that keeps working without a connection, using TipTap, Replicache and IndexedDB.",
    company: "Solutrean Holding / dBrief",
    category: "Real-time collaboration",
    tags: ["TipTap", "Replicache", "IndexedDB", "Supabase", "Framer Motion"],
    highlight: { value: "Offline", label: "editing keeps working without a connection" },
    content: [
      {
        type: "p",
        text: "dBrief is a tool journalists use to run interviews with subject matter experts. At its core is a shared document that interviewers and interviewees both work in. Those people are often on the move, on flaky connections, so the editor had to keep working when the network didn't.",
      },
      { type: "h2", text: "The stack" },
      {
        type: "ul",
        items: [
          "TipTap for the rich-text editor",
          "Replicache for sync and multi-user conflict resolution",
          "IndexedDB for on-device storage",
          "Supabase as the backend",
          "Framer Motion for the interface animation",
        ],
      },
      { type: "h2", text: "Local first, network second" },
      {
        type: "p",
        text: "Every edit is written to IndexedDB on the user's device before anything touches the network. The editor reads from and writes to that local copy, so typing feels instant and nothing is lost if the connection drops halfway through a sentence. When the connection comes back, the changes that piled up are sent to the server.",
      },
      { type: "h2", text: "Sync: debounced push, polled pull" },
      {
        type: "p",
        text: "Sending every keystroke to the server would be wasteful, so local changes are collected and pushed in debounced batches. Updates from other users are pulled in by polling. Replicache sits in the middle: it tracks which local mutations the server has confirmed, rebases pending ones on top of new server state, and resolves conflicts when two people change the same document.",
      },
      {
        type: "callout",
        label: "Why Replicache",
        text: "Writing conflict resolution by hand is where most collaborative editors go wrong. Replicache's client-side mutation and rebase model gave me multi-user editing that stays consistent without building that machinery from scratch.",
      },
      { type: "h2", text: "Role-based permissions" },
      {
        type: "p",
        text: "Not everyone in a document should be able to do the same things. Interviewers can edit the document and leave comments. Interviewees can only comment. The editor enforces this so each role sees the controls that fit what they're allowed to do.",
      },
      { type: "h2", text: "Not breaking old documents" },
      {
        type: "p",
        text: "The document format changed as the product grew, but documents created under earlier structures still had to open. I built in backward compatibility so older documents load correctly in the new editor, and users never hit a document that suddenly fails to open after an update.",
      },
      { type: "h2", text: "What I took away" },
      {
        type: "ul",
        items: [
          "Treat the local database as the source of truth for the UI and the network as a background job.",
          "Batch writes and let a proven sync engine own conflict resolution.",
          "Plan for document format changes from day one, because they will happen.",
        ],
      },
    ],
  },
  {
    slug: "rendering-500k-row-tables-in-a-chat-window",
    title: "Rendering 500K-row tables in a chat window",
    excerpt:
      "Long AI chat histories with huge data responses were freezing the UI at Astrico AI. Virtualization and IndexedDB pagination fixed it without touching the backend.",
    company: "Astrico AI",
    category: "Frontend performance",
    tags: ["React", "Virtualization", "IndexedDB", "SSE"],
    highlight: { value: "~110%", label: "boost in frontend component performance" },
    content: [
      {
        type: "p",
        text: "Astrico AI's chat interface answers questions with data, and some of those answers are large. A single response could stream in a table of around 500,000 rows. Combine a few of those with a long conversation and the page slowed to a crawl.",
      },
      { type: "h2", text: "The problem" },
      {
        type: "ul",
        items: [
          "Long chat histories meant thousands of DOM nodes rendered at once, most of them off screen.",
          "Tables of about 500K rows arrived over Server-Sent Events (SSE).",
          "The API had no pagination, so the entire dataset was held in React memory.",
        ],
      },
      {
        type: "p",
        text: "Changing the backend to paginate wasn't an option, so the fix had to happen entirely in the frontend.",
      },
      { type: "h2", text: "Fix 1: virtualize the message list" },
      {
        type: "p",
        text: "Most of a long conversation is off screen at any moment. I virtualized the chat window so only the messages currently visible are rendered, and the rest are created as the user scrolls to them. The DOM stays small no matter how long the conversation gets.",
      },
      { type: "h2", text: "Fix 2: move table data out of React and into IndexedDB" },
      {
        type: "p",
        text: "Virtualization fixed the DOM, but the data itself was still sitting in React state. When a table arrives over SSE, I now store it in IndexedDB under a hash ID instead of keeping it in memory. The table component holds only that ID and reads just the rows for the page being shown.",
      },
      {
        type: "callout",
        label: "No backend change",
        text: "IndexedDB effectively became a client-side paginated API. The server still sends the full dataset once, and the browser serves it back one page at a time.",
      },
      { type: "h2", text: "The result" },
      {
        type: "ul",
        items: [
          "Much lower React memory use, since large tables no longer live in component state.",
          "Much less DOM overhead, since only visible messages and the current page of rows are rendered.",
          "About a 110% boost in frontend component performance.",
        ],
      },
      { type: "h2", text: "What I took away" },
      {
        type: "p",
        text: "When the backend can't change, the browser has more storage and more options than people expect. Keeping large payloads out of React state and rendering only what's on screen goes a long way.",
      },
    ],
  },
  {
    slug: "reusable-map-widget-for-healthcare-sites",
    title: "A reusable map and location search widget, shipped to 20+ sites",
    excerpt:
      "How I built Eleven21's geospatial search widget with React, Redux, Google Maps and Algolia, and packaged it to run across more than 20 production healthcare sites.",
    company: "Eleven21",
    category: "Product engineering",
    tags: ["React", "Redux", "Node.js", "Google Maps API", "Algolia"],
    highlight: { value: "20+", label: "production healthcare sites" },
    content: [
      {
        type: "p",
        text: "Healthcare organizations with many locations all need the same thing on their websites: a fast way for patients to find the nearest clinic that offers what they need. At Eleven21 I built a map and location search widget for this, designed from the start as one product rather than a one-off feature.",
      },
      { type: "h2", text: "The stack" },
      {
        type: "ul",
        items: [
          "React with Redux for the widget and its state",
          "Node.js APIs behind it",
          "Google Maps API for the map",
          "Algolia for search",
        ],
      },
      { type: "h2", text: "Features" },
      {
        type: "ul",
        items: [
          "Geospatial search, so patients can search around a place or their current position.",
          "Distance-based ranking, so the nearest locations come first.",
          "Advanced filtering, so results can be narrowed to the services or criteria a patient cares about.",
        ],
      },
      {
        type: "p",
        text: "Redux kept the search query, filters, results and map state in one place, so the list and the map always agree about what's being shown.",
      },
      { type: "h2", text: "Built once, deployed everywhere" },
      {
        type: "p",
        text: "The real goal was reuse. Instead of rebuilding a locator for every client, the widget was built as a reusable product and deployed across more than 20 production healthcare sites. A fix or a new feature in the widget reaches all of them.",
      },
      {
        type: "callout",
        label: "Why it mattered",
        text: "Shipping the same widget to 20+ live sites meant it had to be dependable and configurable, not tuned for one client. That shaped how I structured the state, the API layer and the search setup.",
      },
      { type: "h2", text: "What I took away" },
      {
        type: "p",
        text: "If several clients need the same feature, build it as a product. The extra effort up front pays off every time it goes onto another site.",
      },
    ],
  },
];

export function getPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function readingTime(post: BlogPost) {
  const words = post.content
    .map((block) =>
      block.type === "ul" ? block.items.join(" ") : block.text
    )
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}
