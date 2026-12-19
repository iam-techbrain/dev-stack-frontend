export interface PipelineStep {
  step: string;
  title: string;
  actor: string;
  description: string;
  onFailure: string;
}

export interface ToolPackageItem {
  name: string;
  category:
    | "CI/CD"
    | "Process Manager"
    | "Reverse Proxy & SSL"
    | "Security"
    | "Monitoring & Logs";
  required: "Essential" | "Recommended" | "Alternative";
  purpose: string;
  installCmd: string;
}

export interface FailureScenario {
  id: string;
  title: string;
  symptom: string;
  severity: "Critical" | "High" | "Medium";
  autoHandling: string;
  preventionSteps: string[];
  recoveryCommand: string;
}

export interface EmergencyCommand {
  label: string;
  command: string;
  whenToUse: string;
}

export interface ConfigSnippet {
  id: string;
  title: string;
  filename: string;
  badge: string;
  description: string;
  code: string;
}

export const VPS_PIPELINE_STEPS: PipelineStep[] = [
  {
    step: "01",
    title: "Git Push to main",
    actor: "Developer -> GitHub",
    description:
      "You push tested backend code to the main branch. GitHub Actions automatically triggers the deploy workflow.",
    onFailure: "If push is to a feature branch, production deploy does not trigger.",
  },
  {
    step: "02",
    title: "CI Quality Gate (Lint, Test, Build)",
    actor: "GitHub Runner",
    description:
      "Runs npm ci, TypeScript/lint checks, unit/integration tests, and builds the bundle before touching your VPS.",
    onFailure:
      "Workflow stops immediately. Broken code never reaches the VPS — live backend stays 100% safe.",
  },
  {
    step: "03",
    title: "SSH & Atomic Release Upload",
    actor: "GitHub -> VPS (/releases/<sha>)",
    description:
      "Connects over SSH (ed25519 key) and creates a fresh timestamped folder /var/www/backend/releases/<commit> without overwriting the running app.",
    onFailure:
      "If SSH or upload fails, the currently running release in /current continues serving traffic normally.",
  },
  {
    step: "04",
    title: "Install Deps, Link .env & Backup DB",
    actor: "VPS Deploy Script",
    description:
      "Installs production packages (npm ci --omit=dev), symlinks shared/.env, takes a pre-migration DB dump, and runs migrations.",
    onFailure:
      "If npm ci or DB migration fails, script aborts before switching traffic and keeps the old release live.",
  },
  {
    step: "05",
    title: "Zero-Downtime Symlink & PM2 Reload",
    actor: "VPS (PM2 Cluster)",
    description:
      "Points /var/www/backend/current to the new release and executes pm2 reload so new workers boot before old ones exit.",
    onFailure:
      "Existing workers drain active HTTP requests gracefully — zero dropped connections or 502 errors.",
  },
  {
    step: "06",
    title: "Health Check & Auto-Rollback",
    actor: "VPS /health Probe",
    description:
      "Polls http://127.0.0.1:4000/health (checks process + DB). If 200 OK, old releases (>5) are pruned and deploy succeeds.",
    onFailure:
      "If /health fails after retries, deploy.sh automatically repoints current -> previous release, reloads PM2, and fires a failure alert.",
  },
];

export const VPS_TOOLS_PACKAGES: ToolPackageItem[] = [
  {
    name: "GitHub Actions",
    category: "CI/CD",
    required: "Essential",
    purpose:
      "Runs automated tests, build checks, and triggers SSH deployment on every push to main.",
    installCmd: ".github/workflows/deploy.yml (Built into GitHub)",
  },
  {
    name: "appleboy/ssh-action (or rsync)",
    category: "CI/CD",
    required: "Essential",
    purpose:
      "Connects GitHub runner to your VPS using SSH private key stored in GitHub Secrets.",
    installCmd: "uses: appleboy/ssh-action@v1.2.0",
  },
  {
    name: "PM2 Process Manager",
    category: "Process Manager",
    required: "Essential",
    purpose:
      "Keeps your backend running 24/7, auto-restarts on crash, enables cluster mode & zero-downtime pm2 reload.",
    installCmd: "npm install -g pm2 && pm2 startup",
  },
  {
    name: "pm2-logrotate",
    category: "Process Manager",
    required: "Essential",
    purpose:
      "Automatically rotates and compresses PM2 logs so logs never fill up your VPS SSD.",
    installCmd: "pm2 install pm2-logrotate",
  },
  {
    name: "Docker + Docker Compose",
    category: "Process Manager",
    required: "Alternative",
    purpose:
      "Alternative to PM2: packages runtime + OS libs into immutable images with restart: unless-stopped and healthchecks.",
    installCmd: "sudo apt install -y docker.io docker-compose-v2",
  },
  {
    name: "Caddy Reverse Proxy (Caddyfile)",
    category: "Reverse Proxy & SSL",
    required: "Essential",
    purpose:
      "Routes domains to healthy Blue-Green Docker containers with automatic HTTPS SSL and zero-downtime config reload (caddy reload).",
    installCmd: "sudo apt install -y caddy",
  },
  {
    name: "Nginx (Alternative Proxy)",
    category: "Reverse Proxy & SSL",
    required: "Essential",
    purpose:
      "Acts as reverse proxy on ports 80/443 forwarding api.yourdomain.com to internal 127.0.0.1:4000 with gzip & timeouts.",
    installCmd: "sudo apt update && sudo apt install -y nginx",
  },
  {
    name: "Certbot (Let's Encrypt)",
    category: "Reverse Proxy & SSL",
    required: "Essential",
    purpose:
      "Issues free HTTPS SSL certificates for your backend API domain and auto-renews every 90 days.",
    installCmd: "sudo apt install -y certbot python3-certbot-nginx",
  },
  {
    name: "Cloudflare Zero Trust (cloudflared Tunnel)",
    category: "Security",
    required: "Essential",
    purpose:
      "Exposes your VPS backend securely through an encrypted Cloudflare Tunnel — zero open ports or raw VPS IP exposed, with Zero Trust Access policies.",
    installCmd: "sudo apt install -y cloudflared && cloudflared tunnel login",
  },
  {
    name: "Redis + Rate Limiter (express-rate-limit)",
    category: "Process Manager",
    required: "Essential",
    purpose:
      "Caches frequent API responses (Cache-Aside) so backend does not hit the DB on every call, and enforces distributed API rate limiting.",
    installCmd: "sudo apt install -y redis-server && npm install ioredis express-rate-limit rate-limit-redis",
  },
  {
    name: "BullMQ (Redis-Backed Job & Email Queue)",
    category: "Process Manager",
    required: "Essential",
    purpose:
      "Handles async email sending (OTP, invoices, deploy failure alerts) and background jobs with automatic retries & dead-letter queues.",
    installCmd: "npm install bullmq nodemailer",
  },
  {
    name: "Redpanda (Kafka-Compatible Event Streaming)",
    category: "CI/CD",
    required: "Recommended",
    purpose:
      "High-throughput event broker for calling multiple downstream APIs/microservices asynchronously without blocking the main backend.",
    installCmd: "docker run -d --name=redpanda -p 9092:9092 docker.redpanda.com/redpandadata/redpanda:latest redpanda start --smp 1",
  },
  {
    name: "UFW Firewall & Fail2ban",
    category: "Security",
    required: "Essential",
    purpose:
      "UFW blocks all ports except 22, 80, 443. Fail2ban auto-bans IPs attempting SSH brute-force attacks.",
    installCmd: "sudo apt install -y ufw fail2ban && sudo ufw allow OpenSSH && sudo ufw allow 'Nginx Full' && sudo ufw enable",
  },
  {
    name: "Uptime Kuma / Better Stack",
    category: "Monitoring & Logs",
    required: "Recommended",
    purpose:
      "Pings your /health endpoint every 60 seconds and sends instant Telegram, Discord, Slack, or Email alerts if down.",
    installCmd: "docker run -d --restart=always -p 3001:3001 -v uptime-kuma:/app/data louislam/uptime-kuma:1",
  },
  {
    name: "Sentry + Pino Logger",
    category: "Monitoring & Logs",
    required: "Recommended",
    purpose:
      "Captures exact runtime stack traces, unhandled exceptions, and structured JSON logs in production.",
    installCmd: "npm install @sentry/node pino pino-pretty",
  },
];

export const FAILURE_SCENARIOS: FailureScenario[] = [
  {
    id: "ci-fail",
    title: "1. Code Error, Lint, or Test Fails During CI",
    symptom: "TypeScript error, syntax bug, or broken unit test pushed to main.",
    severity: "Medium",
    autoHandling:
      "GitHub Actions CI Gate fails at the test/build step and immediately cancels the deploy job. Your VPS is never touched.",
    preventionSteps: [
      "Always run typecheck, lint, and tests before the SSH deploy step in deploy.yml.",
      "Use branch protection on main so broken PRs cannot even be merged.",
    ],
    recoveryCommand: "git revert HEAD && git push origin main",
  },
  {
    id: "bad-release",
    title: "2. Deploy Succeeds, But New Backend Crashes on Startup",
    symptom: "Missing .env key, bad import, or DB connection error right after deploy.",
    severity: "Critical",
    autoHandling:
      "deploy.sh polls http://127.0.0.1:4000/health 5 times. When it fails, the script automatically repoints the current symlink back to the previous release, runs pm2 reload, and alerts you.",
    preventionSteps: [
      "Never deploy directly into a single folder — always use releases/<sha> + current symlink.",
      "Validate all required env vars at boot using Zod/envalid so invalid config fails fast during healthcheck.",
    ],
    recoveryCommand:
      "ln -sfn /var/www/backend/releases/$(ls -1t /var/www/backend/releases | sed -n '2p') /var/www/backend/current && pm2 reload ecosystem.config.cjs",
  },
  {
    id: "runtime-crash",
    title: "3. Runtime Uncaught Exception or Memory Leak (OOM)",
    symptom: "Backend crashes mid-request or RAM usage spikes until Linux OOM-kills it.",
    severity: "High",
    autoHandling:
      "PM2 detects process exit and restarts it in milliseconds (autorestart: true). max_memory_restart: '512M' proactively recycles leaking workers. Cluster mode keeps other CPU workers online.",
    preventionSteps: [
      "Set max_memory_restart, exp_backoff_restart_delay: 100, and max_restarts: 15 in ecosystem.config.cjs.",
      "Handle process.on('SIGTERM') to close DB pools and HTTP server cleanly.",
      "Add a 2GB–4GB Linux swap file on small VPS instances to prevent hard OOM freezes.",
    ],
    recoveryCommand: "pm2 logs api --err --lines 100 && pm2 monit",
  },
  {
    id: "nginx-502",
    title: "4. Nginx 502 Bad Gateway During Deploy or Port Mismatch",
    symptom: "Frontend receives 502 Bad Gateway while backend is restarting or listening on wrong port.",
    severity: "High",
    autoHandling:
      "Using pm2 reload (graceful zero-downtime reload) instead of pm2 restart boots new workers before shutting down old ones, eliminating 502s.",
    preventionSteps: [
      "Bind backend to 127.0.0.1:4000 (not public 0.0.0.0) and proxy via Nginx.",
      "Wait for process.send('ready') with wait_ready: true in PM2 so traffic only shifts when app is listening.",
    ],
    recoveryCommand:
      "pm2 status && sudo nginx -t && sudo tail -n 50 /var/log/nginx/error.log",
  },
  {
    id: "db-disk-fail",
    title: "5. DB Migration Fails or VPS Disk Hits 100%",
    symptom: "Prisma/Alembic migration errors out, or logs/Docker images fill the VPS disk.",
    severity: "Critical",
    autoHandling:
      "Pre-migration pg_dump/mysqldump runs before schema changes; failed migration aborts deploy before switching current symlink. pm2-logrotate caps log disk usage.",
    preventionSteps: [
      "Follow expand-and-contract migrations (never drop columns in the same release as code removal).",
      "Configure pm2-logrotate (max_size 50M, retain 7) and prune old releases (keep last 5).",
    ],
    recoveryCommand:
      "df -h && pm2 flush && docker system prune -f",
  },
];

export const EMERGENCY_COMMANDS: EmergencyCommand[] = [
  {
    label: "Check Live Process & CPU/RAM",
    command: "pm2 status && pm2 describe api",
    whenToUse: "First command to run when API feels slow or down.",
  },
  {
    label: "Inspect Last 100 Error Logs",
    command: "pm2 logs api --err --lines 100 --nostream",
    whenToUse: "Find exact stack trace or missing env variable causing crashes.",
  },
  {
    label: "Instant Manual Rollback",
    command:
      "cd /var/www/backend && ln -sfn $(ls -dt releases/* | sed -n '2p') current && pm2 reload ecosystem.config.cjs",
    whenToUse: "Immediately revert to the previous working release in < 2 seconds.",
  },
  {
    label: "Check Port, Disk & Memory",
    command: "ss -tulpn | grep 4000 && df -h / && free -m",
    whenToUse: "Verify backend is listening on 4000, disk is not 100% full, and RAM is healthy.",
  },
];

export const VPS_CONFIG_SNIPPETS: ConfigSnippet[] = [
  {
    id: "caddy-blue-green",
    title: "Caddyfile — Domain Routing & Blue-Green Traffic Switch",
    filename: "/srv/production/proxy/Caddyfile",
    badge: "Caddy Proxy",
    description:
      "Routes api.yourdomain.com to the active healthy Docker container port with automatic HTTPS SSL and health checks.",
    code: `api.yourdomain.com {
    reverse_proxy 127.0.0.1:4001 {
        health_uri /health
        health_interval 10s
        health_timeout 3s
    }
    encode gzip zstd
}
# Zero-downtime reload after updating upstream port:
# caddy reload --config /srv/production/proxy/Caddyfile`,
  },
  {
    id: "blue-green-docker-sh",
    title: "Blue-Green Docker Deploy Script (Health Check + Drain + Destroy Old)",
    filename: "/srv/production/container/deploy-prod.sh",
    badge: "Blue-Green Docker",
    description:
      "Starts new container on standby port, verifies /health, shifts Caddy traffic to new container, drains old connections, and removes old container.",
    code: `#!/usr/bin/env bash
set -euo pipefail

IMAGE="ghcr.io/your-org/backend:latest"
CADDYFILE="/srv/production/proxy/Caddyfile"

# Detect active port (4001 = blue, 4002 = green)
if grep -q "127.0.0.1:4001" "\$CADDYFILE"; then
  OLD_NAME="api-blue"; NEW_NAME="api-green"; NEW_PORT=4002; OLD_PORT=4001
else
  OLD_NAME="api-green"; NEW_NAME="api-blue"; NEW_PORT=4001; OLD_PORT=4002
fi

echo "🚀 Starting \$NEW_NAME on port \$NEW_PORT..."
docker pull "\$IMAGE"
docker rm -f "\$NEW_NAME" 2>/dev/null || true
docker run -d --name "\$NEW_NAME" --network datacenter_net -p 127.0.0.1:\$NEW_PORT:4000 --env-file /srv/production/.env "\$IMAGE"

echo "🩺 Waiting for /health on \$NEW_NAME..."
for i in 1 2 3 4 5 6; do
  if curl -fsS "http://127.0.0.1:\$NEW_PORT/health" > /dev/null; then
    echo "✅ \$NEW_NAME is healthy! Shifting Caddy traffic..."
    sed -i "s/127.0.0.1:\$OLD_PORT/127.0.0.1:\$NEW_PORT/g" "\$CADDYFILE"
    caddy reload --config "\$CADDYFILE"

    echo "⏳ Draining old connections & removing \$OLD_NAME..."
    sleep 10
    docker stop "\$OLD_NAME" 2>/dev/null || true
    docker rm "\$OLD_NAME" 2>/dev/null || true
    echo "🎉 Blue-Green deploy complete!"
    exit 0
  fi
  sleep 3
done

echo "❌ \$NEW_NAME failed health check! Cleaning up new container; \$OLD_NAME stays live."
docker rm -f "\$NEW_NAME" 2>/dev/null || true
exit 1`,
  },
  {
    id: "uat-prod-isolation",
    title: "UAT vs Production Isolation (Caddy + Cloudflare Zero Trust + RAM Limits + Separate DBs)",
    filename: "/srv/uat/container/docker-compose.yml & /srv/datacenter/init-dbs.sql",
    badge: "UAT + Prod Rules",
    description:
      "Production Caddy uses 80/443; UAT uses Cloudflare Zero Trust Tunnel. UAT containers have strict RAM/CPU limits. PostgreSQL stays hidden behind Zero Trust with separate uat_db/uat_user and prod_db/prod_user.",
    code: `# 1. /srv/uat/container/docker-compose.yml (UAT RAM/CPU limits so Prod never crashes)
services:
  uat-api:
    image: ghcr.io/your-org/backend:uat
    mem_limit: 512m
    cpus: 0.5
    networks:
      - uat_net
# Proxy: production/proxy uses ports 80/443; uat/proxy uses Cloudflare Zero Trust Tunnel (no 80/443 needed)

# 2. /srv/datacenter/init-dbs.sql (1 Postgres container -> 2 separate DBs & 2 separate users)
CREATE USER uat_user WITH PASSWORD 'STRONG_UAT_PASSWORD';
CREATE DATABASE uat_db OWNER uat_user;

CREATE USER prod_user WITH PASSWORD 'STRONG_PROD_PASSWORD';
CREATE DATABASE prod_db OWNER prod_user;
# Never expose 5432 publicly; bind/access Postgres remotely only via Cloudflare Zero Trust Tunnel`,
  },
  {
    id: "github-actions",
    title: "GitHub Actions Auto-Deploy Workflow",
    filename: ".github/workflows/deploy.yml",
    badge: "CI/CD",
    description:
      "Runs tests & build on GitHub first, then connects to VPS via SSH and executes the atomic deploy script.",
    code: `name: Deploy Backend to VPS

on:
  push:
    branches: ["main"]

jobs:
  test-and-build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: "22"
          cache: "npm"
      - run: npm ci
      - run: npm run lint --if-present
      - run: npm test --if-present
      - run: npm run build --if-present

  deploy:
    needs: test-and-build
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to VPS via SSH
        uses: appleboy/ssh-action@v1.2.0
        with:
          host: \${{ secrets.VPS_HOST }}
          username: \${{ secrets.VPS_USER }}
          key: \${{ secrets.VPS_SSH_KEY }}
          port: \${{ secrets.VPS_PORT || 22 }}
          script: |
            bash /var/www/backend/scripts/deploy.sh \${{ github.sha }}

      - name: Send Email Alert on Deploy Failure
        if: failure()
        uses: dawidd6/action-send-mail@v3
        with:
          server_address: smtp.gmail.com
          server_port: 465
          username: \${{ secrets.SMTP_USER }}
          password: \${{ secrets.SMTP_PASS }}
          subject: "❌ Backend VPS Deploy Failed (\${{ github.repository }})"
          to: \${{ secrets.ALERT_EMAIL }}
          from: "CI/CD Bot <\${{ secrets.SMTP_USER }}>"
          body: "Backend deploy failed & auto-rolled back on commit \${{ github.sha }}."`,
  },
  {
    id: "redis-ratelimit-cache",
    title: "Redis Cache-Aside + Distributed Rate Limiter",
    filename: "src/middlewares/rate-limit-and-cache.js",
    badge: "Redis + Rate Limit",
    description:
      "Protects backend from API spam with Redis-backed rate limiting and caches DB responses in Redis so repeated reads never hit the database.",
    code: `import Redis from "ioredis";
import rateLimit from "express-rate-limit";
import RedisStore from "rate-limit-redis";

export const redis = new Redis(process.env.REDIS_URL);

// 1. Distributed Rate Limiter (100 req / 15 min per IP)
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  store: new RedisStore({
    sendCommand: (...args) => redis.call(...args),
  }),
});

// 2. Cache-Aside Helper (Avoids repeated DB calls)
export async function getOrSetCache(key, ttlSeconds, dbFetcher) {
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);

  const freshData = await dbFetcher();
  await redis.set(key, JSON.stringify(freshData), "EX", ttlSeconds);
  return freshData;
}`,
  },
  {
    id: "bullmq-email-queue",
    title: "BullMQ Async Email Queue & Worker",
    filename: "src/queues/email.queue.js",
    badge: "BullMQ",
    description:
      "Offloads email sending (alerts, OTPs, receipts) to BullMQ with automatic exponential retries so API requests return in < 20ms.",
    code: `import { Queue, Worker } from "bullmq";
import nodemailer from "nodemailer";
import { redis } from "../middlewares/rate-limit-and-cache.js";

export const emailQueue = new Queue("email-queue", { connection: redis });

// Enqueue email from any controller/service (non-blocking)
export async function sendEmailAsync(to, subject, html) {
  await emailQueue.add(
    "send-email",
    { to, subject, html },
    { attempts: 5, backoff: { type: "exponential", delay: 3000 } }
  );
}

// Background worker processes emails reliably
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: 465,
  secure: true,
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
});

new Worker(
  "email-queue",
  async (job) => {
    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      ...job.data,
    });
  },
  { connection: redis, concurrency: 5 }
);`,
  },
  {
    id: "redpanda-multi-api",
    title: "Redpanda Event Streaming (Multi-API Fan-Out)",
    filename: "src/events/redpanda.js",
    badge: "Redpanda",
    description:
      "Publishes one domain event to Redpanda (Kafka-compatible) so multiple downstream APIs (billing, analytics, webhooks, notifications) consume it independently.",
    code: `import { Kafka } from "kafkajs";

const kafka = new Kafka({
  clientId: "backend-api",
  brokers: [process.env.REDPANDA_BROKER || "127.0.0.1:9092"],
});

export const producer = kafka.producer();

// Publish event once -> triggers multiple downstream APIs reliably
export async function publishOrderEvent(order) {
  await producer.connect();
  await producer.send({
    topic: "order.created",
    messages: [{ key: String(order.id), value: JSON.stringify(order) }],
  });
}

// Independent Consumer calls external/microservice APIs asynchronously
export async function startOrderConsumer() {
  const consumer = kafka.consumer({ groupId: "multi-api-orchestrator" });
  await consumer.connect();
  await consumer.subscribe({ topic: "order.created", fromBeginning: false });

  await consumer.run({
    eachMessage: async ({ message }) => {
      const order = JSON.parse(message.value.toString());
      await Promise.all([
        fetch("https://billing.internal/api/invoice", { method: "POST", body: JSON.stringify(order) }),
        fetch("https://analytics.internal/api/track", { method: "POST", body: JSON.stringify(order) }),
      ]);
    },
  });
}`,
  },
  {
    id: "deploy-script",
    title: "Atomic Deploy Script with Health Check & Auto-Rollback",
    filename: "scripts/deploy.sh",
    badge: "Auto-Rollback",
    description:
      "Creates an isolated release folder, installs deps, reloads PM2 with zero downtime, checks /health, and auto-rollbacks if anything fails.",
    code: `#!/usr/bin/env bash
set -euo pipefail

SHA="\${1:-\$(date +%Y%m%d%H%M%S)}"
BASE_DIR="/var/www/backend"
RELEASES_DIR="\$BASE_DIR/releases"
NEW_RELEASE="\$RELEASES_DIR/\$SHA"
CURRENT_LINK="\$BASE_DIR/current"
PREV_RELEASE="\$(readlink -f "\$CURRENT_LINK" || true)"
HEALTH_URL="http://127.0.0.1:4000/health"

rollback() {
  echo "❌ Deploy failed! Rolling back to previous release..."
  if [ -n "\$PREV_RELEASE" ] && [ -d "\$PREV_RELEASE" ]; then
    ln -sfn "\$PREV_RELEASE" "\$CURRENT_LINK"
    pm2 reload "\$BASE_DIR/shared/ecosystem.config.cjs" --update-env
    echo "✅ Rolled back to \$PREV_RELEASE"
  fi
  exit 1
}
trap rollback ERR

echo "🚀 Creating release \$NEW_RELEASE..."
git clone --depth 1 --branch main git@github.com:your-org/your-backend.git "\$NEW_RELEASE"
ln -sfn "\$BASE_DIR/shared/.env" "\$NEW_RELEASE/.env"

cd "\$NEW_RELEASE"
npm ci --omit=dev
npm run build --if-present

# Optional: Backup DB & run migrations safely
# pg_dump "\$DATABASE_URL" > "\$BASE_DIR/backups/db_\$SHA.sql"
# npx prisma migrate deploy

ln -sfn "\$NEW_RELEASE" "\$CURRENT_LINK"
pm2 reload "\$BASE_DIR/shared/ecosystem.config.cjs" --update-env

echo "🩺 Checking /health endpoint..."
for i in 1 2 3 4 5; do
  if curl -fsS "\$HEALTH_URL" > /dev/null; then
    echo "✅ Health check passed!"
    # Keep only last 5 releases to save disk space
    ls -1dt "\$RELEASES_DIR"/* | tail -n +6 | xargs -r rm -rf
    exit 0
  fi
  echo "Waiting for backend... (\$i/5)"
  sleep 3
done

echo "❌ Health check failed after 5 attempts!"
rollback`,
  },
  {
    id: "pm2-config",
    title: "PM2 Production Cluster & Crash-Guard Config",
    filename: "ecosystem.config.cjs",
    badge: "PM2",
    description:
      "Runs backend in cluster mode, auto-restarts on crash with exponential backoff, and recycles workers if RAM exceeds 512MB.",
    code: `module.exports = {
  apps: [
    {
      name: "api",
      cwd: "/var/www/backend/current",
      script: "dist/server.js",
      instances: "max",
      exec_mode: "cluster",
      autorestart: true,
      watch: false,
      max_memory_restart: "512M",
      exp_backoff_restart_delay: 100,
      max_restarts: 15,
      min_uptime: "10s",
      kill_timeout: 5000,
      wait_ready: true,
      listen_timeout: 8000,
      env_production: {
        NODE_ENV: "production",
        PORT: 4000,
      },
    },
  ],
};`,
  },
  {
    id: "nginx-conf",
    title: "Nginx Reverse Proxy + SSL Configuration",
    filename: "/etc/nginx/sites-available/api.conf",
    badge: "Nginx",
    description:
      "Routes HTTPS traffic for api.yourdomain.com to localhost:4000 with proper proxy headers and timeouts.",
    code: `server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://127.0.0.1:4000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;

        proxy_connect_timeout 10s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }
}
# After creating this file:
# sudo ln -s /etc/nginx/sites-available/api.conf /etc/nginx/sites-enabled/
# sudo nginx -t && sudo systemctl reload nginx
# sudo certbot --nginx -d api.yourdomain.com`,
  },
  {
    id: "health-route",
    title: "Deep /health Endpoint + Graceful Shutdown",
    filename: "src/routes/health.js",
    badge: "Healthcheck",
    description:
      "Verifies both the HTTP server and database connection before returning 200 OK, and handles SIGTERM cleanly during pm2 reload.",
    code: `app.get("/health", async (req, res) => {
  try {
    // Verify DB is reachable (e.g. Prisma/pg/mongoose ping)
    await db.$queryRaw\`SELECT 1\`;
    return res.status(200).json({
      status: "ok",
      uptime: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    return res.status(503).json({
      status: "unhealthy",
      error: "Database unreachable",
    });
  }
});

// Tell PM2 the app is ready to receive traffic
if (process.send) process.send("ready");

// Graceful shutdown on pm2 reload
process.on("SIGTERM", async () => {
  server.close(async () => {
    await db.$disconnect();
    process.exit(0);
  });
});`,
  },
];
