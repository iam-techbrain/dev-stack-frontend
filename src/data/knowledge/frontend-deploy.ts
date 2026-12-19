import type { StackKnowledge } from "@/types/architecture";

export const frontendDeployKnowledge: StackKnowledge = {
  createdBy: "GitHub Actions + Nginx / Vercel / Cloudflare Pages",
  firstReleased: "Modern Static & Edge CI/CD",
  language: "React / Vite / Next.js + YAML + Nginx",
  usedBy: [
    "SaaS Dashboards",
    "React & Vite SPAs",
    "Next.js Web Apps",
    "High-Speed Static Sites",
  ],
  originTitle: "Why Automate Frontend Deployment with CI/CD?",
  originStory:
    "Running npm run build directly on a small VPS often crashes the server due to Vite/Webpack RAM spikes. Building the frontend on GitHub Actions and atomically syncing dist/ to Nginx (or deploying to Vercel/Cloudflare) keeps the VPS fast, safe, and zero-downtime.",
  problemBefore:
    "Building on the VPS caused OOM freezes, uploading files directly caused 404 chunk errors mid-deploy, and missing Cache-Control headers left users stuck on old cached versions.",
  howItSolved:
    "GitHub Actions compiles dist/ in the cloud, rsync uploads it into an isolated release folder, Nginx serves hashed assets with immutable caching and index.html with no-cache, and instant symlink rollback protects against bad releases.",
  coreConcepts: [
    {
      title: "Build on CI, Not on VPS",
      summary:
        "GitHub runners have 7GB+ RAM, so Vite/Next builds finish fast without ever risking your production VPS memory.",
      analogy:
        "Like assembling furniture at the factory and delivering the finished piece to the showroom.",
    },
    {
      title: "Cache-Control Split Strategy",
      summary:
        "Hashed /assets/*.js files are cached for 1 year (immutable), while index.html is never cached (no-cache).",
      analogy:
        "Like keeping a permanent library of numbered editions while always reading today's table of contents.",
    },
    {
      title: "SPA Fallback (try_files)",
      summary:
        "Nginx routes unknown paths back to /index.html so client-side React Router URLs work on browser refresh.",
      analogy:
        "Like a receptionist handing every visitor the main building directory.",
    },
  ],
  realWorldExampleTitle: "Real-World Scenario: Preventing Blank Screen After Deploy",
  realWorldExample:
    "When you push a new UI update, Vite generates new chunk hashes like index-Ab12Cd.js. Because Nginx serves index.html with no-cache and deploys into releases/<sha>/, users always fetch the matching HTML and JS chunks with zero 404s.",
  codeExample: {
    title: "Nginx SPA Cache & Fallback Rule",
    filename: "/etc/nginx/sites-available/frontend.conf",
    code: `location = /index.html {
  add_header Cache-Control "no-cache, no-store, must-revalidate";
}
location / {
  try_files $uri $uri/ /index.html;
}`,
    explanation:
      "Ensures browsers never hold stale index.html and React Router URLs never 404 on refresh.",
  },
  ecosystem: [
    { name: "GitHub Actions", role: "Runs tsc + vite build in clean CI runner" },
    { name: "Nginx", role: "High-speed static file server + gzip + SSL" },
    { name: "Certbot", role: "Free auto-renewing Let's Encrypt HTTPS" },
    { name: "Vercel / Cloudflare", role: "Managed Edge CDN alternative to VPS" },
    { name: "Sentry React", role: "Frontend crash & chunk-error monitoring" },
  ],
  commonMistakes: [
    {
      mistake: "Running npm run build directly on a 1GB VPS.",
      fix: "Build in GitHub Actions and rsync only the compiled dist/ folder.",
    },
    {
      mistake: "Forgetting try_files $uri /index.html in Nginx.",
      fix: "Add try_files fallback so refreshing sub-routes never returns 404.",
    },
    {
      mistake: "Caching index.html for 30 days, causing ChunkLoadError after deploy.",
      fix: "Serve index.html with Cache-Control: no-cache, no-store, must-revalidate.",
    },
  ],
  milestones: [
    { year: "Step 1", event: "Configure GitHub Secrets (VITE_API_URL, VPS_HOST, VPS_SSH_KEY)" },
    { year: "Step 2", event: "Add .github/workflows/deploy-frontend.yml" },
    { year: "Step 3", event: "Configure Nginx with root /var/www/frontend/current & try_files" },
    { year: "Step 4", event: "Enable HTTPS with Certbot SSL" },
  ],
  whenToUse: [
    "You want to host both Frontend and Backend on your own VPS with zero PaaS cost",
    "You want automated CI build + instant rollback on Git push",
  ],
  whenNotToUse: [
    "You prefer zero-config global Edge CDN (use Vercel or Cloudflare Pages instead)",
  ],
  interviewQA: [
    {
      question: "Why should index.html use no-cache while /assets/* uses max-age=31536000?",
      answer:
        "Assets have content hashes in their filenames so they never change for a given hash. index.html references those hashes, so if index.html is cached, users may request old deleted JS chunks.",
    },
  ],
};

export default frontendDeployKnowledge;
