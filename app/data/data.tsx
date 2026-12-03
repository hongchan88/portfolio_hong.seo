import React, { ReactNode } from "react";

type Project = {
  timelineYear: string;
  title: string;
  imgUrl: string[];
  live?: string;
  description: ReactNode;
  stacks: string[];
  git?: string;
  leetcode?: string;
  link?: string;
};

export const projectsData: Project[] = [
  // {
  //   title: 'BecomeID',
  //   link: 'https://becomeid.netlify.app/',
  //   imgUrl:
  //     'https://res.cloudinary.com/dwbsxpk82/image/upload/v1636459640/portfolio/imeaazfuvl0v3fnilozb.png',
  //   live: 'https://becomeid.netlify.app/',
  //   info: `Developed a platform to connect individuals using unique identifiers like car plates or addresses. Built with React, Apollo, Prisma, and GraphQL for robust data handling and queries.`,
  //   stacks: ['react', 'apollo', 'prisma', 'graphql', 'netflify'],
  //   git: 'https://github.com/hongchan88/becomeID-backend',
  // },

  // Professional experience first, then personal projects.
  {
    timelineYear: "Withpoints · Current role",
    title: "Industrial Digital Twin & 3D Dashboards",
    imgUrl: [],
    description: (
      <div>
        <h4 className="font-semibold mb-1">
          Connecting industrial data with interactive web interfaces.
        </h4>
        <ul className="list-disc list-inside ml-4 space-y-1">
          <li>
            Build <strong>React</strong> and <strong>Three.js</strong> dashboards for automation systems used by <strong>automotive</strong>, <strong>shipbuilding</strong>, and <strong>welding</strong> companies, visualising measurement data, robotic systems, PLCs, and Lidar data.
          </li>
          <li>
            Bring hardware and spatial data into web-based views for monitoring and exploration.
          </li>
          <li>
            Research point-cloud processing workflows using <strong>Python</strong> tools and <strong>WPF (C#/.NET)</strong>.
          </li>
        </ul>
      </div>
    ),
    stacks: ["react", "3djs", "python", "wpf"],
  },
  {
    timelineYear: "Atelier · Previous role",
    title: "Internal Tools & Business Applications",
    imgUrl: [
      "/projects/2024-4.webp",
      "/projects/2024-3.webp",
      "/projects/2024-1.webp",
      "/projects/2024-2.webp",
    ],
    description: (
      <div>
        <h4 className="font-semibold mb-1">
          Turning operational bottlenecks into practical software.
        </h4>
        <ul className="list-disc list-inside ml-4 space-y-1">
          <li>
            Developed web applications with <strong>Next.js</strong> and <strong>TypeScript</strong>, backed by <strong>AWS AppSync</strong> and Python business logic on <strong>AWS Lambda</strong>.
          </li>
          <li>
            Built order-management tools with <strong>MySQL</strong> and <strong>Retool</strong>, alongside automated legal PDF generation and QR code labelling, cutting the time the team spent on routine work.
          </li>
          <li>
            Connected user-event data across <strong>Segment</strong>, <strong>Amplitude</strong>, <strong>GA4</strong>, and CRM systems.
          </li>
          <li>
            Investigated and resolved UI and usability issues identified during QA.
          </li>
        </ul>
      </div>
    ),
    stacks: ["nextjs", "typescript", "python", "AWS", "mysql", "retool"],
  },
  {
    timelineYear: "Freelance projects",
    title: "Workflow Automation & API Integrations",
    imgUrl: [],
    description: (
      <div>
        <h4 className="font-semibold mb-1">
          Connecting tools and reducing repetitive manual work.
        </h4>
        <ul className="list-disc list-inside ml-4 space-y-1">
          <li>
            Combined <strong>n8n</strong> and <strong>Supabase</strong> with AI to generate newsletter templates and send recurring issues automatically.
          </li>
          <li>
            Integrated the <strong>Canva API</strong> and automated <strong>eBay</strong> product uploads.
          </li>
          <li>
            Used AI coding tools during development and debugging.
          </li>
        </ul>
      </div>
    ),
    stacks: ["n8n", "supabase", "claude code", "codex"],
  },
  {
    title: "Life as a startup dev ",
    timelineYear: "2022-2025",
    description: (
      <div className="mt-6 space-y-6">
        <div>
          What the job descriptions above leave out: the front-end craft, the
          3D work, and the habits I kept up alongside a startup schedule.
        </div>

        <div>
          <h4 className="font-semibold mb-1">Front-End Development</h4>
          <div>
            Built <strong>responsive, component-based UIs</strong>, managed state, and
            integrated APIs. Worked closely with the design team in{" "}
            <strong>Figma</strong>.
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-1">3D on the Web</h4>
          <div>
            Developed a <strong>Three.js</strong> front end to display{" "}
            <strong>3D models</strong> for interactive visualisations.
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-1">Personal Side Projects</h4>
          <div>
            Steady progress through small wins:
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>
                Maintained regular <strong>GitHub commits</strong> across side projects
              </li>
              <li>
                Completed a <strong>50-day LeetCode challenge streak</strong>
              </li>
              <li>
                Launched a <strong>Figma plugin</strong> on the Figma Community
              </li>
            </ul>
          </div>
        </div>
      </div>
    ),
    imgUrl: ["/projects/commit-1.webp", "/projects/leetcode-1.webp"],
    stacks: ["javascript", "typescript", "nextjs", "scss", "3djs", "figma"],
    git: "https://github.com/hongchan88",
    leetcode: "https://leetcode.com/hongchan88/",
  },
  {
    timelineYear: "2026",
    title: "Little Devils Club",
    imgUrl: [
      "/projects/2026-littledevils-1.webp",
      "/projects/2026-littledevils-2.webp",
    ],
    live: "https://littledevils.hongseo.dev/",
    description: (
      <div>
        <h4 className="font-semibold mb-1">
          Real-time Multiplayer Strategy Games in the Browser
        </h4>
        <ul className="list-disc list-inside ml-4 space-y-1">
          <li>
            Three strategy games, playable solo or online with friends via a 6-digit code, link, or QR. No install.
          </li>
          <li>
            The server decides every move: one <strong>Cloudflare Durable Object</strong> per room validates rules, turns, and shuffles, so no player&apos;s browser can cheat.
          </li>
          <li>
            Each player receives only their own view over <strong>WebSockets</strong>, so an opponent&apos;s hidden cards never reach the other browser.
          </li>
          <li>
            One <strong>TypeScript</strong> rule engine runs in both browser and server. Room state is persisted, so matches survive closed tabs and reconnects.
          </li>
          <li>
            Server-scored daily challenge and monthly rankings stored in <strong>D1</strong>. English and Korean.
          </li>
        </ul>
      </div>
    ),
    stacks: ["react", "typescript", "vite", "cloudflare"],
  },
  {
    timelineYear: "2026",
    title: "e-Visa Photo Converter",
    imgUrl: ["/projects/2026-evisa-1.webp", "/projects/2026-evisa-2.webp"],
    live: "https://evisa-photo-converter.hongseo.dev/vn",
    description: (
      <div>
        <h4 className="font-semibold mb-1">
          Free Fix for Photos That e-Visa Portals Reject
        </h4>
        <ul className="list-disc list-inside ml-4 space-y-1">
          <li>
            Vietnam&apos;s e-visa portal rejects many phone photos with <strong>&quot;File has script tag&quot;</strong>. Phone JPEGs carry XMP metadata, which is XML text an upload scanner can flag.
          </li>
          <li>
            Rebuilds the photo as a new JPEG, strips EXIF and XMP, then <strong>re-scans the output bytes</strong> for the same strings before download.
          </li>
          <li>
            Fits each portal&apos;s size rules for <strong>Vietnam</strong>, <strong>UK ETA</strong>, <strong>Indonesia</strong>, and <strong>Cambodia</strong>, and converts iPhone <strong>HEIC</strong>.
          </li>
          <li>
            Runs <strong>entirely in the browser</strong>: photos are never uploaded. Plain JavaScript on <strong>Cloudflare Pages</strong>, with <strong>D1</strong> storing upload-result feedback.
          </li>
        </ul>
      </div>
    ),
    stacks: ["javascript", "cloudflare"],
  },
  {
    timelineYear: "2025",
    title: "CoSnap",
    imgUrl: ["/projects/2025-cosnap.webp", "/projects/2025-cosnap2.webp"],
    live: "https://co-snap.vercel.app/",
    description: (
      <div>
        <h4 className="font-semibold mb-1">
          Travel Snapshot Exchange Platform
        </h4>
        <ul className="list-disc list-inside ml-4 space-y-1">
          <li>
            Map-driven platform where travelers connect by matching destinations
            and travel dates.
          </li>
          <li>
            Implemented <strong>Airbnb-style map search</strong> with real-time
            filtering based on map bounds, zoom level, and viewport movement.
          </li>
          <li>
            Users drop <strong>route flags</strong> and send meet-up requests to
            coordinate photo sessions and connect with fellow travelers.
          </li>
          <li>
            Tech stack: <strong>React Router</strong>, <strong>Supabase</strong>{" "}
            (auth & storage),
            <strong>TailwindCSS</strong>, <strong>Leaflet</strong>.
          </li>
          <li>
            Shipped rapidly using modular patterns and AI-assisted workflows (
            <strong>Claude Code</strong>, <strong>Codex</strong>,{" "}
            <strong>Antigravity</strong>).
          </li>
        </ul>
      </div>
    ),
    stacks: [
      "antigravity",
      "claude code",
      "codex",
      "leaflet",
      "reactrouter",
      "supabase",
      "tailwind",
      "vercel",
      "typescript",
    ],
    git: "https://github.com/hongchan88/CoSnap",
  },
  {
    timelineYear: "2025",
    title: "Portfolio",
    imgUrl: ["/projects/2025-2.webp", "/projects/2025-1.webp"],
    live: "https://hongseo.dev/",
    description: (
      <div>
        <h4 className="font-semibold mb-1">Interactive Developer Portfolio</h4>
        <p>
          A personal portfolio built with <strong>Next.js</strong>, <strong>TypeScript</strong>, and <strong>Tailwind CSS</strong>, featuring 3D visuals and animation with <strong>Blender</strong>, <strong>Three.js</strong>, and <strong>GSAP</strong>.
        </p>
      </div>
    ),
    stacks: ["typescript", "nextjs", "tailwind", "blender", "3djs", "GSAP"],
  },
  {
    timelineYear: "2025",
    title: "Craftify",
    imgUrl: ["/projects/craftify-1.webp", "/projects/craftify-2.webp"],
    live: "https://craftify.hongseo.dev/",
    description: (
      <div>
        <h4 className="font-semibold mb-1">Customisable PDF Workflow Platform</h4>
        <p>
          A tool for turning reusable business-document templates into personalised PDFs. Supports custom inputs such as company names, contract durations, and AU/US document options, with instant PDF export.
        </p>
      </div>
    ),
    stacks: ["typescript", "nextjs", "tailwind"],
    git: "https://github.com/hongchan88/pdf-creator-tool-kit",
  },
  {
    title: "Figma Plugin",
    timelineYear: "2024",
    imgUrl: ["/projects/plugin-1.webp"],
    description: (
      <div>
        <h4 className="font-semibold mb-1">
          Bulk Text Swap for Figma
        </h4>
        <p>
          A plugin that replaces text across many layers at once, cutting repetitive edits in large design files. Published on the <strong>Figma Community</strong>.
        </p>
      </div>
    ),
    stacks: ["typescript", "scss"],
    git: "",
    live: "https://www.figma.com/community/plugin/1422432392194647189/textswapper",
  },

  {
    title: "Image Resizer App",
    timelineYear: "2023",
    imgUrl: ["/projects/ojwrq345s3qrmv4afqt7.webp"],
    description: (
      <div>
        <h4 className="font-semibold mb-1">
          Photo Resizing for Visa Applications
        </h4>
        <p>
          Resizes photos to meet visa upload requirements and emails the result through <strong>SendGrid</strong>. Built with <strong>Next.js</strong> and <strong>Tailwind CSS</strong>.
        </p>
      </div>
    ),
    stacks: ["nextjs", "tailwind", "sendgrid", "supabase"],
    git: "https://github.com/hongchan88/k-app",
    live: "https://kappimageresize.vercel.app/?from=resume",
  },
  {
    title: "Star Wars Movie App",
    timelineYear: "2022",
    imgUrl: ["/projects/bqevtrmvfqkocbddby0c.webp"],

    description: (
      <div>
        <h4 className="font-semibold mb-1">
          Star Wars Film Browser
        </h4>
        <p>
          A film search site built on the <strong>Star Wars API</strong> with <strong>Next.js</strong> static generation and <strong>Framer Motion</strong> animation.
        </p>
      </div>
    ),
    stacks: ["nextjs", "scss", "motionframer", "vercel"],
    git: "https://github.com/hongchan88/star-wars-api",
    live: "https://star-wars-api-hong.vercel.app/",
  },
  {
    title: "Boot Drive Thru ",
    timelineYear: "2021",
    link: "https://boot-drive-thru.netlify.app/",
    imgUrl: ["/projects/bzrhiuinz3tlqfrovjbg.webp"],

    description: (
      <div>
        <h4 className="font-semibold mb-1">
          Contactless Ordering Store
        </h4>
        <p>
          An e-commerce prototype for contactless pick-up, built during COVID-19 with <strong>React</strong>, <strong>Tailwind CSS</strong>, and <strong>Firebase</strong>.
        </p>
      </div>
    ),
    stacks: ["javascript", "react", "firebase", "tailwind", "netlify"],
    git: "https://github.com/hongchan88/driveboot",
    live: "https://boot-drive-thru.netlify.app/",
  },
  {
    title: "Netflix Noogle Search Movie",
    timelineYear: "2021",
    link: "https://netflix-noogle-search-movie.vercel.app/",
    imgUrl: ["/projects/tqrzdspkhhwyupksruv5.webp"],

    description: (
      <div>
        <h4 className="font-semibold mb-1">
          Movie Search Engine
        </h4>
        <p>
          Final project for my Web Development Diploma. Searches films by title, year, country, and director, built with <strong>Next.js</strong> and <strong>Supabase</strong>.
        </p>
      </div>
    ),

    stacks: ["nextjs", "vercel", "supabase"],
    git: "https://github.com/hongchan88/Netflix_Noogle_searchMovie",
    live: "https://netflix-noogle-search-movie.vercel.app/",
  },
  {
    title: "Simple API Service",
    timelineYear: "2021",
    link: "https://github.com/hongchan88/Simple_API_ExpressJs",
    imgUrl: ["/projects/fkdoj7cza7aol9nnpqpq.webp"],

    description: (
      <div>
        <h4 className="font-semibold mb-1">
          REST API with Node.js and Express
        </h4>
        <p>
          A small REST API structured with <strong>MVC</strong>, unit-tested with <strong>Jest</strong> and checked with <strong>Postman</strong>.
        </p>
      </div>
    ),
    stacks: ["nodejs", "expressjs", "jest", "postman"],
    git: "https://github.com/hongchan88/Simple_API_ExpressJs",
  },
];

export const stackImages = {
  javascript: {
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    desc: "JavaScript",
  },
  react: {
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    desc: "ReactJS",
  },
  firebase: {
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
    desc: "Firebase",
  },
  tailwind: {
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    desc: "Tailwind CSS",
  },
  netlify: {
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/netlify/netlify-original.svg",
    desc: "Netlify",
  },

  apollo: {
    url: "https://www.vectorlogo.zone/logos/apollographql/apollographql-icon.svg",
    desc: "Apollo",
  },
  graphql: {
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg",
    desc: "GraphQL",
  },
  prisma: {
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prisma/prisma-original.svg",
    desc: "Prisma",
  },
  nodejs: {
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    desc: "NodeJS",
  },
  expressjs: {
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original-wordmark.svg",
    desc: "Express.js",
  },
  jest: {
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jest/jest-plain.svg",
    desc: "Jest",
  },
  postman: {
    url: "https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg",
    desc: "POSTMAN",
  },
  nextjs: {
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original-wordmark.svg",
    desc: "NextJS",
  },
  neo4j: {
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/neo4j/neo4j-original-wordmark.svg",
    desc: "Neo4j",
  },
  vercel: {
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",
    desc: "Vercel",
  },
  scss: {
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg",
    desc: "SASS",
  },
  motionframer: {
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/framermotion/framermotion-original.svg",
    desc: "Motion Framer",
  },
  amplify: {
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg",
    desc: "AWS Amplify",
  },
  sendgrid: {
    url: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/sendgrid.svg",
    desc: "SendGrid",
  },
  supabase: {
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg",
    desc: "supabase",
  },

  "3djs": {
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/threejs/threejs-original.svg",
    desc: "Three.js",
  },
  AWS: {
    url: "https://www.vectorlogo.zone/logos/amazon_aws/amazon_aws-ar21.svg",
    desc: "Amazon Web Services",
  },
  GSAP: {
    url: "/projects/logo/gsap.svg",
    desc: "GreenSock Animation Platform",
  },
  blender: {
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/blender/blender-original.svg",
    desc: "Blender",
  },
  python: {
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    desc: "Python",
  },
  retool: {
    url: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/retool.svg",
    desc: "Retool",
  },
  "segment.io": {
    url: "", // Segment logo unavailable upstream; render its verified name instead.
    desc: "Segment.io",
  },
  typescript: {
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    desc: "TypeScript",
  },
  leaflet: {
    url: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/openstreetmap.svg",
    desc: "Leaflet",
  },
  "claude code": {
    url: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/anthropic.svg",
    desc: "Claude Code",
  },
  codex: {
    url: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/openai.svg",
    desc: "OpenAI Codex",
  },
  antigravity: {
    url: "/projects/logo/antigravity.png",
    desc: "Anti-Gravity",
  },
  figma: {
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
    desc: "Figma",
  },
  cloudflare: {
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cloudflare/cloudflare-original.svg",
    desc: "Cloudflare",
  },
  vite: {
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg",
    desc: "Vite",
  },
  mysql: {
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
    desc: "MySQL",
  },
  wpf: {
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg",
    desc: "WPF (C#/.NET)",
  },
  n8n: {
    url: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/n8n.svg",
    desc: "n8n",
  },
  reactrouter: {
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/reactrouter/reactrouter-original.svg",
    desc: "React Router",
  },
};

export const aboutMe = {};
