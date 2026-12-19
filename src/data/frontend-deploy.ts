import type {
  ConfigSnippet,
  EmergencyCommand,
  FailureScenario,
  PipelineStep,
  ToolPackageItem,
} from "@/data/vps-cicd";

export const FRONTEND_PIPELINE_STEPS: PipelineStep[] = [
  {
    step: "01",
    title: "Git Push to main",
    actor: "Developer -> GitHub",
    description:
      "Push React/Vite or Next.js frontend changes to main. GitHub Actions starts the frontend CI/CD workflow.",
    onFailure:
      "Feature branches only run PR preview checks; production site stays untouched.",
  },
  {
    step: "02",
    title: "Typecheck, Lint & Production Build",
    actor: "GitHub Runner",
    description:
      "Runs npm ci, tsc -b, ESLint/oxlint, and vite build (or next build) to verify zero compile or bundle errors.",
    onFailure:
      "Build fails in CI — broken bundle is never uploaded to VPS or CDN.",
  },
  {
    step: "03",
    title: "Inject Build-Time Env & Optimize Assets",
    actor: "GitHub Actions",
    description:
      "Injects VITE_API_URL / NEXT_PUBLIC_API_URL from GitHub Secrets, generates hashed JS/CSS chunks, and compresses with Gzip/Brotli.",
    onFailure:
      "Missing required env vars fail the build step before deployment begins.",
  },
  {
    step: "04",
    title: "Atomic dist/ Upload (rsync / Releases)",
    actor: "GitHub -> VPS / Vercel / Cloudflare",
    description:
      "Uploads dist/ into /var/www/frontend/releases/<sha> via rsync over SSH (or pushes immutable deployment to Vercel/Cloudflare).",
    onFailure:
      "Current live dist/ symlink continues serving users with zero interruption.",
  },
  {
    step: "05",
    title: "Symlink Switch & Cache Control",
    actor: "Nginx / CDN",
    description:
      "Flips /var/www/frontend/current -> new release. Serves hashed /assets/* with 1-year cache and index.html with no-cache.",
    onFailure:
      "Proper Cache-Control prevents users from getting stuck on stale index.html.",
  },
  {
    step: "06",
    title: "Live Smoke Check & Auto-Rollback",
    actor: "HTTP 200 Probe",
    description:
      "Verifies https://yourdomain.com returns 200 OK and contains root mount HTML; prunes old releases (>5).",
    onFailure:
      "If smoke check fails, symlink flips back to previous dist/ release automatically.",
  },
];

export const FRONTEND_TOOLS_PACKAGES: ToolPackageItem[] = [
  {
    name: "GitHub Actions + rsync",
    category: "CI/CD",
    required: "Essential",
    purpose:
      "Builds dist/ on GitHub runner (saving VPS RAM) and syncs static files over SSH to /var/www/frontend/releases/<sha>.",
    installCmd: "uses: easingthemes/ssh-deploy@main",
  },
  {
    name: "Nginx (Static + SPA Fallback)",
    category: "Reverse Proxy & SSL",
    required: "Essential",
    purpose:
      "Serves React dist/ directly at blazing speed with try_files $uri /index.html and Brotli/Gzip compression.",
    installCmd: "sudo apt update && sudo apt install -y nginx",
  },
  {
    name: "Certbot (Let's Encrypt SSL)",
    category: "Reverse Proxy & SSL",
    required: "Essential",
    purpose:
      "Free HTTPS SSL certificates for your frontend domain with automatic renewal.",
    installCmd: "sudo apt install -y certbot python3-certbot-nginx",
  },
  {
    name: "Cloudflare Workers / Pages + Wrangler",
    category: "CI/CD",
    required: "Essential",
    purpose:
      "Direct GitHub-to-Cloudflare auto-deploy across 300+ edge locations with free SSL, PR previews, and 1-click rollback.",
    installCmd: "npm install -g wrangler && npx wrangler pages deploy dist --project-name=my-frontend",
  },
  {
    name: "Cloudflare Zero Trust (Access + Tunnel)",
    category: "Security",
    required: "Essential",
    purpose:
      "Protects staging/admin URLs with SSO/OTP login and connects Cloudflare Edge to your VPS origin via encrypted Tunnel without exposing raw VPS IP.",
    installCmd: "curl -L https://pkg.cloudflare.com/cloudflare-main.gpg | sudo tee /usr/share/keyrings/cloudflare-main.gpg && sudo apt install -y cloudflared",
  },
  {
    name: "TanStack Query (@tanstack/react-query)",
    category: "CI/CD",
    required: "Essential",
    purpose:
      "Smart client-side API caching, request deduplication, and staleTime control so the frontend never spams your backend on every re-render.",
    installCmd: "npm install @tanstack/react-query",
  },
  {
    name: "Vercel / Netlify (Alternative)",
    category: "CI/CD",
    required: "Alternative",
    purpose:
      "Zero-config managed Edge CDN for React/Next.js with instant PR previews and rollbacks.",
    installCmd: "npm install -g vercel && vercel --prod",
  },
  {
    name: "PM2 (Only for Next.js SSR)",
    category: "Process Manager",
    required: "Recommended",
    purpose:
      "If deploying Next.js with SSR/API routes on VPS instead of static SPA, PM2 keeps next start running 24/7.",
    installCmd: "pm2 start npm --name frontend -- start",
  },
  {
    name: "Sentry Browser SDK",
    category: "Monitoring & Logs",
    required: "Recommended",
    purpose:
      "Captures client-side React runtime errors, chunk load failures, and source-mapped stack traces.",
    installCmd: "npm install @sentry/react",
  },
];

export const FRONTEND_FAILURE_SCENARIOS: FailureScenario[] = [
  {
    id: "fe-build-fail",
    title: "1. TypeScript / Vite Build Fails in CI",
    symptom: "Unused import, type mismatch, or missing Vite env variable.",
    severity: "Medium",
    autoHandling:
      "GitHub Actions stops at npm run build. Existing live frontend on VPS/CDN stays 100% online.",
    preventionSteps: [
      "Always run tsc -b && vite build before uploading dist/.",
      "Build on GitHub Actions instead of a 1GB RAM VPS so Vite never OOM-crashes the server.",
    ],
    recoveryCommand: "npm run build",
  },
  {
    id: "fe-404-refresh",
    title: "2. 404 Not Found on Page Refresh (SPA Routing Bug)",
    symptom: "Clicking links works, but refreshing /vps-cicd or /dashboard returns Nginx 404.",
    severity: "High",
    autoHandling:
      "Nginx try_files $uri $uri/ /index.html; falls back to index.html so React Router handles the route.",
    preventionSteps: [
      "Always include try_files $uri $uri/ /index.html; in your Nginx location / block.",
    ],
    recoveryCommand: "sudo nginx -t && sudo systemctl reload nginx",
  },
  {
    id: "fe-stale-cache",
    title: "3. Blank White Screen / ChunkLoadError After Deploy",
    symptom: "Browser cached old index.html pointing to deleted JS chunk hashes.",
    severity: "Critical",
    autoHandling:
      "Setting Cache-Control: no-cache on index.html and immutable 1-year cache on /assets/* prevents stale chunk references.",
    preventionSteps: [
      "Never cache index.html aggressively — always serve with no-cache, no-store, must-revalidate.",
      "Add an ErrorBoundary that reloads once on dynamic import chunk errors.",
    ],
    recoveryCommand:
      "ln -sfn /var/www/frontend/releases/$(ls -1t /var/www/frontend/releases | sed -n '2p') /var/www/frontend/current",
  },
  {
    id: "fe-cors-api",
    title: "4. Frontend Loads, But API Calls Fail (CORS / Mixed Content)",
    symptom: "HTTPS frontend blocked from calling HTTP backend, or CORS origin rejected.",
    severity: "High",
    autoHandling:
      "Serve both frontend (yourdomain.com) and backend (api.yourdomain.com) over HTTPS via Certbot SSL and whitelist the frontend origin in backend CORS.",
    preventionSteps: [
      "Never mix HTTPS frontend with HTTP backend IP.",
      "Verify VITE_API_URL in GitHub Secrets matches your HTTPS API domain.",
    ],
    recoveryCommand: "curl -I https://api.yourdomain.com/health",
  },
];

export const FRONTEND_EMERGENCY_COMMANDS: EmergencyCommand[] = [
  {
    label: "Instant Frontend Rollback (VPS)",
    command:
      "cd /var/www/frontend && ln -sfn $(ls -dt releases/* | sed -n '2p') current",
    whenToUse: "Immediately revert dist/ to the previous working release.",
  },
  {
    label: "Check Nginx Config & Error Logs",
    command: "sudo nginx -t && sudo tail -n 50 /var/log/nginx/error.log",
    whenToUse: "Diagnose 404, 500, or SSL issues on static frontend.",
  },
  {
    label: "Verify Cache Headers on index.html",
    command: "curl -I https://yourdomain.com/index.html",
    whenToUse: "Confirm index.html has Cache-Control: no-cache.",
  },
  {
    label: "Cloudflare Pages CLI Deploy & Rollback",
    command: "npx wrangler pages deployment list --project-name=my-frontend",
    whenToUse: "List all Cloudflare Pages deployments to inspect or rollback.",
  },
  {
    label: "Renew SSL Certificate (VPS)",
    command: "sudo certbot renew --dry-run",
    whenToUse: "Verify HTTPS SSL auto-renewal is working on VPS.",
  },
];

export const FRONTEND_CONFIG_SNIPPETS: ConfigSnippet[] = [
  {
    id: "fe-cloudflare-actions",
    title: "Cloudflare Pages Auto-Deploy (GitHub Actions + Wrangler)",
    filename: ".github/workflows/deploy-cloudflare.yml",
    badge: "Cloudflare Pages",
    description:
      "Builds React/Vite dist/ on GitHub Actions and deploys to Cloudflare Pages global Edge CDN. Needs CLOUDFLARE_API_TOKEN & CLOUDFLARE_ACCOUNT_ID in GitHub Secrets.",
    code: `name: Deploy Frontend to Cloudflare Pages

on:
  push:
    branches: ["main"]

jobs:
  deploy:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      deployments: write
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: "22"
          cache: "npm"

      - run: npm ci
      - run: npm run build
        env:
          VITE_API_URL: \${{ secrets.VITE_API_URL }}

      - name: Publish dist/ to Cloudflare Workers / Pages
        uses: cloudflare/wrangler-action@v3
        with:
          apiToken: \${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: \${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          command: pages deploy dist --project-name=my-frontend

      - name: Send Email Alert if Deployment Fails
        if: failure()
        uses: dawidd6/action-send-mail@v3
        with:
          server_address: smtp.gmail.com
          server_port: 465
          username: \${{ secrets.SMTP_USER }}
          password: \${{ secrets.SMTP_PASS }}
          subject: "❌ Frontend Deploy Failed (\${{ github.repository }})"
          to: \${{ secrets.ALERT_EMAIL }}
          from: "CI/CD Bot <\${{ secrets.SMTP_USER }}>"
          body: "Deployment failed on commit \${{ github.sha }}. Check GitHub Actions logs immediately."`,
  },
  {
    id: "fe-tanstack-query",
    title: "TanStack Query Client Caching (Prevents Duplicate API Calls)",
    filename: "src/lib/query-client.ts",
    badge: "TanStack Query",
    description:
      "Configures staleTime, gcTime, and retry rules so React reuses cached API responses instead of calling the backend repeatedly.",
    code: `import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,       // Keep data fresh for 60s (no redundant API calls)
      gcTime: 5 * 60 * 1000,      // Keep unused cache in memory for 5 min
      retry: 2,                   // Retry failed requests twice before error UI
      refetchOnWindowFocus: false,
    },
  },
});`,
  },
  {
    id: "fe-cloudflare-redirects",
    title: "Cloudflare Pages SPA Routing & Cache Headers",
    filename: "public/_redirects + public/_headers",
    badge: "Cloudflare Config",
    description:
      "Place _redirects and _headers inside your public/ folder so Vite copies them into dist/ automatically for SPA routing and proper cache control.",
    code: `# File 1: public/_redirects (Fixes 404 on page refresh for React Router)
/*  /index.html  200

# File 2: public/_headers (Prevents blank white screen after deploy)
/index.html
  Cache-Control: no-cache, no-store, must-revalidate

/assets/*
  Cache-Control: public, max-age=31536000, immutable`,
  },
  {
    id: "fe-gh-actions",
    title: "GitHub Actions Frontend Auto-Deploy Workflow",
    filename: ".github/workflows/deploy-frontend.yml",
    badge: "CI/CD",
    description:
      "Builds dist/ on GitHub runner, uploads to a timestamped release folder on VPS, flips current symlink, and verifies HTTP 200.",
    code: `name: Deploy Frontend to VPS

on:
  push:
    branches: ["main"]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: "22"
          cache: "npm"

      - run: npm ci
      - run: npm run build
        env:
          VITE_API_URL: \${{ secrets.VITE_API_URL }}

      - name: Upload dist to VPS & Switch Release
        uses: appleboy/ssh-action@v1.2.0
        with:
          host: \${{ secrets.VPS_HOST }}
          username: \${{ secrets.VPS_USER }}
          key: \${{ secrets.VPS_SSH_KEY }}
          script: |
            mkdir -p /var/www/frontend/releases/\${{ github.sha }}
      - name: Sync dist/ via rsync
        run: |
          echo "\${{ secrets.VPS_SSH_KEY }}" > /tmp/key && chmod 600 /tmp/key
          rsync -az --delete -e "ssh -i /tmp/key -o StrictHostKeyChecking=no" dist/ \${{ secrets.VPS_USER }}@\${{ secrets.VPS_HOST }}:/var/www/frontend/releases/\${{ github.sha }}/
      - name: Activate Release & Verify
        uses: appleboy/ssh-action@v1.2.0
        with:
          host: \${{ secrets.VPS_HOST }}
          username: \${{ secrets.VPS_USER }}
          key: \${{ secrets.VPS_SSH_KEY }}
          script: |
            ln -sfn /var/www/frontend/releases/\${{ github.sha }} /var/www/frontend/current
            ls -1dt /var/www/frontend/releases/* | tail -n +6 | xargs -r rm -rf`,
  },
  {
    id: "fe-nginx",
    title: "Nginx Static SPA + Cache-Control + SSL Config",
    filename: "/etc/nginx/sites-available/frontend.conf",
    badge: "Nginx",
    description:
      "Serves React/Vite SPA with try_files fallback, immutable caching for hashed assets, and no-cache for index.html.",
    code: `server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    root /var/www/frontend/current;
    index index.html;

    # Never cache index.html so users always get latest chunks
    location = /index.html {
        add_header Cache-Control "no-cache, no-store, must-revalidate";
        try_files \$uri =404;
    }

    # Cache hashed Vite/Next assets for 1 year
    location /assets/ {
        add_header Cache-Control "public, max-age=31536000, immutable";
        try_files \$uri =404;
    }

    # SPA fallback for React Router
    location / {
        try_files \$uri \$uri/ /index.html;
    }
}`,
  },
];
