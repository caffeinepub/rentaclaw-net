export const productSpecContent = {
  vision: {
    sections: [
      {
        title: 'What is RentAClaw.net?',
        content: `<p>RentAClaw.net is a one-click deployment platform for OpenClaw AI assistants, built on the Dfinity Internet Computer (ICP) blockchain. It eliminates the complexity, security risks, and operational overhead of traditional VPS hosting by leveraging ICP's tamper-proof canister architecture.</p>
        <p>Unlike conventional cloud providers that require server management, security hardening, and constant monitoring, RentAClaw provides a secure-by-default platform where developers can deploy production-ready AI assistants in under 60 seconds.</p>`,
      },
      {
        title: 'Why RentAClaw Exists',
        content: `<p>Traditional VPS hosting (DigitalOcean, Hetzner, AWS) was designed for general-purpose compute, not AI workloads. Developers face:</p>
        <ul>
          <li><strong>Security complexity:</strong> SSH access, root privileges, and manual security patches create attack vectors</li>
          <li><strong>Operational burden:</strong> Server provisioning, monitoring, scaling, and maintenance consume valuable time</li>
          <li><strong>Cost unpredictability:</strong> Hidden fees for bandwidth, load balancers, and idle capacity</li>
          <li><strong>Compliance challenges:</strong> Mutable logs and lack of audit trails make regulatory compliance difficult</li>
        </ul>
        <p>RentAClaw solves these problems by moving AI assistant hosting to a blockchain-backed platform with built-in security, automatic scaling, and zero maintenance.</p>`,
      },
      {
        title: 'Core Value Proposition',
        content: `<ul>
          <li><strong>Deploy in 60 seconds:</strong> No server setup, no configuration files, no DevOps expertise required</li>
          <li><strong>Secure by design:</strong> No SSH/root access, tamper-proof logs, hardware-isolated secrets</li>
          <li><strong>Zero maintenance:</strong> Automatic upgrades, security patches, and self-healing infrastructure</li>
          <li><strong>Predictable pricing:</strong> Pay only for actual compute cycles used, no hidden fees</li>
          <li><strong>Compliance-ready:</strong> Immutable audit trails and encrypted secrets vault</li>
        </ul>`,
      },
      {
        title: 'Differentiation from Traditional VPS',
        content: `<p><strong>Access Model:</strong> RentAClaw has no SSH or root access. This eliminates entire classes of attacks (privilege escalation, lateral movement, credential theft) that plague traditional VPS hosting.</p>
        <p><strong>Isolation:</strong> ICP canisters provide stronger isolation than VMs or containers. Each canister runs in a separate WebAssembly sandbox with cryptographic boundaries.</p>
        <p><strong>Log Integrity:</strong> Logs are stored on-chain and cannot be altered or deleted, even by administrators. Traditional VPS logs are mutable files that can be tampered with.</p>
        <p><strong>Scaling:</strong> ICP canisters scale automatically based on demand. No manual provisioning, no capacity planning, no over-provisioning waste.</p>
        <p><strong>Upgrades:</strong> OpenClaw versions are upgraded automatically with zero downtime. Traditional VPS requires manual updates and service restarts.</p>`,
      },
      {
        title: 'Why Dfinity ICP is Uniquely Suited',
        content: `<p>The Internet Computer blockchain provides capabilities that traditional cloud infrastructure cannot replicate:</p>
        <ul>
          <li><strong>Tamper-proof execution:</strong> All code runs in verifiable canisters with cryptographic proof of correctness</li>
          <li><strong>Decentralized consensus:</strong> Byzantine Fault Tolerant protocol ensures 99.9%+ uptime without single points of failure</li>
          <li><strong>On-chain storage:</strong> Data and logs are stored immutably across multiple nodes</li>
          <li><strong>Native identity:</strong> Internet Identity provides secure, privacy-preserving authentication without passwords</li>
          <li><strong>Cost efficiency:</strong> Reverse gas model means users pay for compute, not transactions</li>
        </ul>`,
      },
      {
        title: 'Target Customer Segments',
        content: `<ul>
          <li><strong>Developers:</strong> Individual developers building AI-powered applications who want to focus on features, not infrastructure</li>
          <li><strong>Startups:</strong> Early-stage companies that need production-grade hosting without hiring DevOps engineers</li>
          <li><strong>Solopreneurs:</strong> Solo founders and consultants deploying AI assistants for clients</li>
          <li><strong>Automation Agencies:</strong> Agencies managing multiple client AI deployments with centralized billing and management</li>
          <li><strong>AI-Ops Teams:</strong> Enterprise teams running internal AI assistants for customer support, data analysis, or workflow automation</li>
        </ul>`,
      },
    ],
  },
  features: {
    sections: [
      {
        title: 'One-Click OpenClaw Installation',
        content: `<p><strong>What the user does:</strong> Clicks "Deploy OpenClaw" button in the dashboard.</p>
        <p><strong>What the platform does:</strong> Provisions a new ICP canister, installs the latest OpenClaw version, applies default configuration, runs health checks, and returns a live endpoint—all in under 60 seconds.</p>
        <p><strong>What is configurable:</strong> OpenClaw version (latest stable or specific version), canister subnet (standard or high-performance), initial memory allocation, and default model routing rules.</p>`,
      },
      {
        title: 'Secure-by-Default Architecture',
        content: `<p><strong>No SSH/Root Access:</strong> There is no shell access to canisters. All configuration happens through the web dashboard or API. This eliminates privilege escalation, lateral movement, and credential theft attacks.</p>
        <p><strong>Tamper-Proof Logs:</strong> All logs are written to on-chain storage and cannot be altered or deleted. Every API call, configuration change, and error is permanently recorded with cryptographic timestamps.</p>
        <p><strong>Encrypted Secrets:</strong> API keys and credentials are stored in a hardware-isolated secrets vault. Secrets are encrypted at rest and in transit, and are never exposed in logs or error messages.</p>
        <p><strong>Unauthorized Access Prevention:</strong> Canister access is controlled by Internet Identity. Only authorized principals can view or modify configurations. All access attempts are logged.</p>`,
      },
      {
        title: 'Beautiful Configuration UI',
        content: `<p>The dashboard provides a clean, intuitive interface for managing all aspects of your OpenClaw instances:</p>
        <ul>
          <li><strong>Models & Providers:</strong> Configure routing rules for OpenAI, Anthropic, Google, Cohere, and custom providers. Set fallback chains and load balancing.</li>
          <li><strong>API Keys:</strong> Securely add and manage provider API keys. Keys are masked in the UI and stored encrypted.</li>
          <li><strong>Skills:</strong> Browse the skill marketplace and install capabilities with one click. View installed skills and their configurations.</li>
          <li><strong>Logs:</strong> Real-time log streaming with filtering, search, and export. View request/response pairs, errors, and performance metrics.</li>
          <li><strong>Agents:</strong> Configure agent personalities, system prompts, and behavior rules. Test agents in the built-in playground.</li>
        </ul>`,
      },
      {
        title: 'Auto-Scaling OpenClaw Instances',
        content: `<p><strong>How it works:</strong> ICP canisters automatically scale compute resources based on incoming request volume. When load increases, the canister allocates more cycles. When load decreases, resources are released.</p>
        <p><strong>What the user configures:</strong> Minimum and maximum scaling thresholds, scaling triggers (request rate, latency, error rate), and cost limits.</p>
        <p><strong>Cost model:</strong> You pay only for actual compute cycles consumed. Idle canisters cost almost nothing (~$0.01/month). Scaling is instant and transparent.</p>`,
      },
      {
        title: 'Zero-Maintenance Updates',
        content: `<p><strong>Automatic OpenClaw upgrades:</strong> When a new OpenClaw version is released, RentAClaw automatically tests it in a staging environment, then rolls it out to production canisters with zero downtime.</p>
        <p><strong>Security patches:</strong> Critical security updates are applied immediately. Non-critical updates are batched and applied during low-traffic windows.</p>
        <p><strong>User control:</strong> Users can opt out of automatic upgrades and manually approve updates. Version pinning is available for production workloads that require stability.</p>`,
      },
      {
        title: 'Integrated AI Gateway Support',
        content: `<p>RentAClaw includes native support for major AI gateways and providers:</p>
        <ul>
          <li><strong>Cloudflare Workers AI:</strong> Route requests through Cloudflare's edge network for low-latency inference</li>
          <li><strong>Vercel AI SDK:</strong> Integrate with Vercel's AI toolkit for streaming responses and function calling</li>
          <li><strong>Together AI:</strong> Access open-source models (Llama, Mistral) with competitive pricing</li>
          <li><strong>OpenRouter:</strong> Unified API for 100+ models with automatic failover and cost optimization</li>
        </ul>
        <p><strong>Configuration:</strong> Add gateway credentials in the dashboard. Set routing rules (e.g., "use OpenRouter for Llama, OpenAI for GPT-4"). Configure fallback chains for reliability.</p>`,
      },
      {
        title: 'Skill Marketplace',
        content: `<p><strong>What it is:</strong> A curated library of pre-built OpenClaw skills that extend your assistant's capabilities.</p>
        <p><strong>How it works:</strong> Browse skills by category (data analysis, web scraping, integrations, etc.). Click "Install" and the skill is deployed to your canister instantly.</p>
        <p><strong>Examples:</strong> Google Calendar integration, web search, PDF parsing, image generation, database queries, Slack notifications.</p>
        <p><strong>Roadmap:</strong> Skill revenue sharing (developers earn when their skills are used), custom skill publishing, and skill versioning.</p>`,
      },
      {
        title: 'Team Access & Audit Logs',
        content: `<p><strong>Team Access:</strong> Invite team members with role-based permissions (admin, developer, viewer). Control who can deploy, configure, or view instances.</p>
        <p><strong>Audit Logs:</strong> Every action is logged with user identity, timestamp, and details. View who deployed what, when, and why. Export logs for compliance reporting.</p>
        <p><strong>Compliance:</strong> Audit logs are tamper-proof and stored on-chain. Meet SOC 2, GDPR, and HIPAA requirements with built-in logging.</p>`,
      },
      {
        title: 'Webhook & Messaging Integrations',
        content: `<p>Connect your OpenClaw assistant to external services:</p>
        <ul>
          <li><strong>Discord:</strong> Deploy a bot that responds to messages in your server</li>
          <li><strong>Telegram:</strong> Create a Telegram bot with natural language understanding</li>
          <li><strong>WhatsApp:</strong> Integrate with WhatsApp Business API for customer support</li>
          <li><strong>Slack:</strong> Add an AI assistant to your Slack workspace</li>
        </ul>
        <p><strong>Configuration:</strong> Add webhook URLs and authentication tokens in the dashboard. Configure message routing, rate limiting, and response formatting.</p>`,
      },
      {
        title: 'Usage Analytics & Cost Tracking',
        content: `<p><strong>Real-time metrics:</strong> View request volume, latency, error rates, and token usage in the dashboard.</p>
        <p><strong>Cost breakdown:</strong> See exactly what you're paying for: compute cycles, storage, API calls, and gateway fees. Export cost reports for accounting.</p>
        <p><strong>Alerts:</strong> Set budget alerts and usage thresholds. Get notified when costs exceed limits or error rates spike.</p>
        <p><strong>Optimization:</strong> Identify expensive queries, optimize model routing, and reduce costs with built-in recommendations.</p>`,
      },
    ],
  },
  security: {
    sections: [
      {
        title: 'Canister Isolation vs Linux VMs',
        content: `<p>ICP canisters provide stronger isolation than traditional VMs or containers:</p>
        <ul>
          <li><strong>WebAssembly sandboxing:</strong> Each canister runs in a separate Wasm sandbox with no shared memory or file system access</li>
          <li><strong>Cryptographic boundaries:</strong> Canister-to-canister communication is authenticated and encrypted</li>
          <li><strong>No kernel access:</strong> Canisters cannot access the underlying OS or hardware, eliminating kernel exploits</li>
          <li><strong>Deterministic execution:</strong> All code execution is deterministic and verifiable, preventing non-deterministic attacks</li>
        </ul>
        <p>In contrast, VMs share a kernel (in the case of containers) or hypervisor (in the case of VMs), creating potential escape vectors.</p>`,
      },
      {
        title: 'Secrets Storage & Encryption',
        content: `<p><strong>Storage:</strong> Secrets are stored in a dedicated secrets vault canister with hardware-level isolation. The vault is separate from compute canisters and has restricted access.</p>
        <p><strong>Encryption:</strong> Secrets are encrypted at rest using AES-256-GCM with keys derived from ICP's threshold cryptography. Secrets are encrypted in transit using TLS 1.3.</p>
        <p><strong>Access control:</strong> Only authorized canisters can request secrets, and all access is logged. Secrets are never exposed in logs, error messages, or API responses.</p>
        <p><strong>Rotation:</strong> Secrets can be rotated without downtime. Old secrets are retained for 30 days to allow for graceful migration.</p>`,
      },
      {
        title: 'Unauthorized Access Prevention',
        content: `<p><strong>Internet Identity:</strong> All access is authenticated via Internet Identity, a privacy-preserving authentication system with no passwords or email addresses.</p>
        <p><strong>Principal-based access:</strong> Every user and canister has a unique cryptographic principal. Access control lists (ACLs) define who can perform what actions.</p>
        <p><strong>No backdoors:</strong> There is no "admin override" or "root access" to canisters. Even RentAClaw administrators cannot access user data or secrets.</p>
        <p><strong>Rate limiting:</strong> API endpoints are rate-limited to prevent brute-force attacks and DDoS attempts.</p>`,
      },
      {
        title: 'Tamper-Proof Logs',
        content: `<p><strong>On-chain storage:</strong> Logs are written to ICP's replicated state, which is stored across multiple nodes in a subnet. Logs cannot be altered or deleted without consensus.</p>
        <p><strong>Cryptographic timestamps:</strong> Each log entry includes a cryptographic timestamp from the ICP consensus protocol, proving when the event occurred.</p>
        <p><strong>Immutability:</strong> Once written, logs are immutable. Even if a canister is compromised, historical logs remain intact.</p>
        <p><strong>Compliance:</strong> Tamper-proof logs meet regulatory requirements for audit trails (SOC 2, GDPR, HIPAA).</p>`,
      },
      {
        title: 'High Availability & Self-Healing',
        content: `<p><strong>Byzantine Fault Tolerance:</strong> ICP uses a BFT consensus protocol that tolerates up to 1/3 of nodes being malicious or offline. Your canister stays online even during node failures.</p>
        <p><strong>Automatic failover:</strong> If a node crashes, the subnet automatically redistributes load to healthy nodes. No manual intervention required.</p>
        <p><strong>Self-healing:</strong> Failed nodes are detected and replaced automatically. Canisters are migrated to healthy nodes without downtime.</p>
        <p><strong>Uptime SLA:</strong> RentAClaw guarantees 99.9% uptime (Pro/Business) or 99.99% (Enterprise). Actual uptime typically exceeds 99.95%.</p>`,
      },
    ],
  },
  pricing: {
    content: `<p>RentAClaw offers four pricing tiers designed to scale with your needs. All plans include core security features (encrypted secrets, tamper-proof logs, automatic scaling) and zero-maintenance updates.</p>
    <p>Pricing is based on actual resource consumption on the Internet Computer: compute cycles (~40%), storage (~25%), API routing (~20%), logs/analytics (~10%), and platform overhead (~5%).</p>
    <p>Unlike traditional VPS providers, there are no hidden fees for bandwidth, load balancers, or idle capacity. You pay only for what you use.</p>
    <p>For detailed pricing information, feature comparison, and cost drivers, visit the <a href="/pricing" class="text-primary hover:underline">Pricing page</a>.</p>`,
  },
  architecture: {
    content: `<h3>System Components</h3>
    <p>The RentAClaw platform consists of six major components:</p>
    <ul>
      <li><strong>Compute Canisters:</strong> Run OpenClaw instances with automatic scaling and isolation. Each user deployment gets a dedicated canister.</li>
      <li><strong>Controller Canister:</strong> Orchestrates deployments, upgrades, and resource allocation. Manages the lifecycle of compute canisters.</li>
      <li><strong>UI Canister:</strong> Serves the web dashboard and configuration interface. Handles user authentication and API requests.</li>
      <li><strong>Secrets Vault:</strong> Hardware-isolated encrypted storage for API keys and credentials. Separate from compute canisters for security.</li>
      <li><strong>Gateway Routing Layer:</strong> Routes AI requests to configured providers (OpenAI, Anthropic, etc.) with failover and load balancing.</li>
      <li><strong>Logging & Analytics Pipeline:</strong> Collects logs from all canisters, stores them on-chain, and aggregates metrics for the dashboard.</li>
    </ul>
    
    <h3>Data Flows</h3>
    <p><strong>Deploy:</strong> User clicks "Deploy" → UI canister sends request to controller → Controller provisions compute canister → OpenClaw installed → Health checks run → Endpoint returned to user.</p>
    <p><strong>Configure:</strong> User adds API key → UI canister encrypts key → Key stored in secrets vault → Compute canister granted access to key → Key used for AI requests.</p>
    <p><strong>Route:</strong> User sends query → Compute canister receives request → Gateway routing layer selects provider → Request forwarded to provider → Response returned to user.</p>
    <p><strong>Log/Metrics:</strong> All canisters emit logs → Logs written to on-chain storage → Analytics pipeline aggregates metrics → Dashboard displays real-time data.</p>
    <p><strong>Upgrade:</strong> New OpenClaw version released → Controller tests in staging → Controller upgrades compute canisters one-by-one → Zero downtime rollout.</p>`,
  },
  marketing: {
    content: `<p>For complete marketing assets including homepage hero copy, tagline options, feature highlights, trust & security messaging, VPS comparison table, and FAQ, visit the <a href="/marketing" class="text-primary hover:underline">Marketing page</a>.</p>
    <p>Key messaging pillars:</p>
    <ul>
      <li><strong>Speed:</strong> Deploy in 60 seconds, not hours</li>
      <li><strong>Security:</strong> Blockchain-backed, tamper-proof, no SSH</li>
      <li><strong>Simplicity:</strong> Zero maintenance, automatic scaling</li>
      <li><strong>Cost:</strong> Transparent pricing, no hidden fees</li>
    </ul>`,
  },
  uiConcepts: {
    content: `<p>For detailed UI wireframes, component breakdowns, and design system documentation, visit the <a href="/visual-concepts" class="text-primary hover:underline">Visual Concepts page</a>.</p>
    <p>The RentAClaw dashboard is designed with a security-focused aesthetic: dark neutral base, amber/emerald accents, clean typography, and generous whitespace. All UI concepts maintain a one-click deployment and secure-by-default posture (no SSH/root access UX).</p>`,
  },
};
