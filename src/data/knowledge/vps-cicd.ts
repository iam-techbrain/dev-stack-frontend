import type { StackKnowledge } from "@/types/architecture";

export const vpsCicdKnowledge: StackKnowledge = {
  createdBy: "GitHub Actions + Linux / Nginx / PM2 Ecosystem",
  firstReleased: "Modern VPS DevOps Standard",
  language: "YAML + Bash + Nginx + Node/Python/Go Backend",
  usedBy: [
    "Indie SaaS Backends",
    "High-Traffic REST APIs",
    "Startups on Hetzner / DigitalOcean / AWS EC2",
    "Fintech & E-Commerce Microservices",
  ],
  originTitle: "Why Automate VPS Backend Deployment with CI/CD?",
  originStory:
    "Manually SSH-ing into a VPS, running git pull, restarting the server, and praying nothing broke is slow, error-prone, and causes downtime. A proper CI/CD pipeline turns every git push into a repeatable, tested, zero-downtime deployment with automatic health checks and instant rollback if the new release fails.",
  problemBefore:
    "Manual deployments meant broken code could reach production, running npm install in the live folder caused 502 Bad Gateway errors, logs filled up the SSD, and a bad release left the API down until someone manually fixed it.",
  howItSolved:
    "CI/CD runs tests before touching the VPS, deploys into isolated release folders, uses PM2 cluster reload for zero downtime, verifies /health automatically, and rolls back to the previous release if anything fails.",
  coreConcepts: [
    {
      title: "CI Quality Gate Before Deploy",
      summary:
        "Linting, typechecking, tests, and build run on GitHub Actions first. If any step fails, the SSH deploy step never runs.",
      analogy:
        "Like a factory quality inspection before a product is even loaded onto the delivery truck.",
    },
    {
      title: "Atomic Releases & Symlinks",
      summary:
        "Each deploy goes into /releases/<commit-sha> and only updates the /current symlink after dependencies and builds succeed.",
      analogy:
        "Like building a brand-new bridge next to the old one and switching traffic in 1 millisecond.",
    },
    {
      title: "Zero-Downtime Reload (PM2 Cluster)",
      summary:
        "pm2 reload starts new worker processes and waits for them to be ready before gracefully closing old workers on SIGTERM.",
      analogy:
        "Like changing shift guards one by one so the gate is never left unguarded.",
    },
    {
      title: "Health Check + Auto-Rollback",
      summary:
        "Right after reload, deploy.sh probes /health. If it fails, trap ERR switches current back to the previous release automatically.",
      analogy:
        "Like an airplane's automatic abort-takeoff system if an engine sensor fails.",
    },
  ],
  realWorldExampleTitle: "Real-World Scenario: Pushing a Buggy .env Key at 2 AM",
  realWorldExample:
    "Suppose a developer merges code that expects a new STRIPE_WEBHOOK_SECRET not yet added to the VPS .env. GitHub Actions builds it and uploads to /releases/a1b2c3. When PM2 reloads, the app throws a missing-env error and /health fails 5 times. deploy.sh's trap ERR immediately points current back to the previous working release, reloads PM2, and keeps your API 100% online while alerting you on Telegram.",
  codeExample: {
    title: "Zero-Downtime Health Probe & Rollback Trap",
    filename: "scripts/deploy.sh",
    code: `trap rollback ERR
ln -sfn "\$NEW_RELEASE" "\$CURRENT_LINK"
pm2 reload "\$BASE_DIR/shared/ecosystem.config.cjs" --update-env

for i in 1 2 3 4 5; do
  curl -fsS "http://127.0.0.1:4000/health" && exit 0
  sleep 3
done
rollback`,
    explanation:
      "If the new backend fails to answer /health within 15 seconds, the trap automatically restores the previous release.",
  },
  ecosystem: [
    { name: "GitHub Actions", role: "CI testing, building & SSH deployment trigger" },
    { name: "PM2 + pm2-logrotate", role: "Process supervision, clustering & log caps" },
    { name: "Nginx + Certbot", role: "Reverse proxy, gzip & free auto-renewing SSL" },
    { name: "UFW + Fail2ban", role: "Port firewall & SSH brute-force protection" },
    { name: "Uptime Kuma", role: "External /health monitoring & instant alerts" },
    { name: "Sentry + Pino", role: "Production error stack traces & structured logs" },
  ],
  commonMistakes: [
    {
      mistake: "Running git pull and npm install directly inside the live running folder.",
      fix: "Use isolated releases/<sha> folders + current symlink so live traffic is never interrupted.",
    },
    {
      mistake: "Exposing Node/FastAPI directly on port 80/443 or leaving port 4000 open in firewall.",
      fix: "Bind backend to 127.0.0.1:4000, proxy via Nginx, and block port 4000 in UFW.",
    },
    {
      mistake: "Using pm2 restart instead of pm2 reload in production.",
      fix: "pm2 reload performs rolling zero-downtime worker replacement without 502 errors.",
    },
    {
      mistake: "Never rotating logs, causing VPS disk to hit 100% and crash the database.",
      fix: "Install pm2-logrotate and prune old release folders (keep last 5).",
    },
    {
      mistake: "Running UAT and Production on the same Docker network or binding both Caddy proxies to ports 80/443.",
      fix: "Keep production/proxy on ports 80/443 and connect uat/proxy via Cloudflare Zero Trust Tunnel (no 80/443 conflict). Use separate uat_net and prod_net networks and set mem_limit: 512m / cpus: 0.5 on UAT containers so UAT never eats Production RAM.",
    },
    {
      mistake: "Exposing PostgreSQL port 5432 publicly or mixing UAT and Production tables in one database.",
      fix: "Keep PostgreSQL internal-only and bind remote DB access through Cloudflare Zero Trust Tunnel. Inside datacenter/postgres, create 2 separate databases + 2 separate users (uat_db/uat_user and prod_db/prod_user) — never mix tables.",
    },
    {
      mistake: "Force-killing the old Blue-Green container immediately or running destructive DB DROP/RENAME migrations.",
      fix: "Send SIGTERM and wait 10–30s to drain active HTTP/BullMQ/Redpanda traffic before removing the old container, and keep DB migrations backward-compatible.",
    },
  ],
  milestones: [
    { year: "Step 1", event: "Harden VPS: non-root deploy user, SSH ed25519 keys, UFW + Fail2ban" },
    { year: "Step 2", event: "Install Runtime, PM2 + pm2-logrotate, Nginx & Certbot SSL" },
    { year: "Step 3", event: "Create /var/www/backend/{releases,shared,backups} structure" },
    { year: "Step 4", event: "Add /health endpoint + ecosystem.config.cjs + deploy.sh" },
    { year: "Step 5", event: "Add .github/workflows/deploy.yml & GitHub Secrets" },
    { year: "Step 6", event: "Connect Uptime Kuma / Sentry for 24/7 failure alerts" },
  ],
  whenToUse: [
    "You host your backend on a Linux VPS (Hetzner, DigitalOcean, AWS EC2, Contabo, Linode)",
    "You want full control over costs, predictable billing, and zero cold starts",
    "You need automatic deployment on git push with built-in rollback if anything breaks",
  ],
  whenNotToUse: [
    "You want zero server maintenance and prefer managed PaaS (Render, Railway, Fly.io)",
    "You need multi-region auto-scaling across 50+ nodes (use Kubernetes/ECS instead)",
  ],
  interviewQA: [
    {
      question: "How do you achieve zero-downtime deployment on a single VPS?",
      answer:
        "Deploy into a new releases/<sha> directory, build there, switch the current symlink atomically, and run pm2 reload (cluster mode with wait_ready: true) so new workers start before old workers drain and exit.",
    },
    {
      question: "What happens if the new backend version fails right after deploy?",
      answer:
        "The deploy script polls the /health endpoint (which also pings the DB). If it fails, a bash ERR trap repoints the current symlink back to the previous release, reloads PM2, and exits non-zero to trigger a failure alert.",
    },
    {
      question: "How do you protect a VPS backend from crashing due to memory leaks or full disk?",
      answer:
        "Configure PM2 max_memory_restart to recycle leaking workers, add Linux swap space, enable pm2-logrotate to cap log size, and prune old release directories automatically.",
    },
  ],
};

export default vpsCicdKnowledge;
