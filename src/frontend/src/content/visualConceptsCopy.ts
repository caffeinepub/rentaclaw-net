export const visualConceptsCopy = {
  concepts: [
    {
      title: 'Dashboard Layout',
      description: 'Main overview screen showing all OpenClaw instances and system health',
      layout:
        'Three-column layout: left sidebar for navigation, center panel for instance cards, right panel for quick actions and notifications. Top bar includes search, user menu, and deployment button.',
      components: [
        'Instance cards with status indicators',
        'Quick metrics (requests/day, uptime, cost)',
        'Recent activity feed',
        'Deploy button (primary CTA)',
        'Search and filter controls',
        'Notification center',
      ],
      interactions: [
        'Click instance card to view details',
        'Hover for quick actions (restart, logs, settings)',
        'Drag to reorder instances',
        'Filter by status, region, or tag',
      ],
      securityNote:
        'No SSH/terminal access shown. All configuration happens through UI forms and toggles.',
    },
    {
      title: 'Instance List View',
      description: 'Detailed table view of all deployed OpenClaw instances',
      layout:
        'Full-width table with sortable columns. Sticky header with bulk actions. Expandable rows for inline details.',
      components: [
        'Sortable columns (name, status, region, created, cost)',
        'Status badges (running, stopped, deploying, error)',
        'Bulk action toolbar (start, stop, delete)',
        'Inline metrics (CPU, memory, requests)',
        'Quick action menu per row',
        'Pagination controls',
      ],
      interactions: [
        'Click row to expand inline details',
        'Select multiple instances for bulk actions',
        'Sort by any column',
        'Export to CSV',
      ],
      securityNote:
        'Access control indicators show who can view/edit each instance. Audit log link for compliance.',
    },
    {
      title: 'Model Routing UI',
      description: 'Configure AI provider routing, fallbacks, and load balancing',
      layout:
        'Visual flow editor with drag-and-drop nodes. Left panel for provider library, center canvas for routing rules, right panel for node configuration.',
      components: [
        'Provider nodes (OpenAI, Anthropic, Together, etc.)',
        'Routing rule nodes (if/then, load balance, fallback)',
        'Connection lines with labels',
        'Node configuration panel',
        'Test playground',
        'Save/deploy button',
      ],
      interactions: [
        'Drag providers from library to canvas',
        'Connect nodes to create routing rules',
        'Click node to configure (model, temperature, max tokens)',
        'Test routing with sample queries',
      ],
      securityNote:
        'API keys are masked in the UI. Keys are stored encrypted and never exposed in logs or error messages.',
    },
    {
      title: 'Skill Marketplace UI',
      description: 'Browse and install pre-built skills to extend OpenClaw capabilities',
      layout:
        'Grid layout with skill cards. Left sidebar for category filters, top bar for search, center grid for skills, right panel for selected skill details.',
      components: [
        'Skill cards with icon, name, description, rating',
        'Category filters (integrations, data, utilities)',
        'Search bar with autocomplete',
        'Skill detail panel (description, permissions, reviews)',
        'Install button',
        'Installed skills section',
      ],
      interactions: [
        'Click skill card to view details',
        'Filter by category or search',
        'Click "Install" to deploy skill',
        'View installed skills and uninstall',
      ],
      securityNote:
        'Skills request explicit permissions (e.g., "access to Google Calendar API"). Users approve permissions before installation.',
    },
    {
      title: 'Logs & Analytics UI',
      description: 'Real-time log streaming, search, and performance metrics',
      layout:
        'Split view: top half for log stream, bottom half for metrics charts. Left sidebar for filters, right panel for log details.',
      components: [
        'Real-time log stream with syntax highlighting',
        'Filter controls (level, time range, search)',
        'Metrics charts (requests, latency, errors, cost)',
        'Log detail panel (request/response, stack trace)',
        'Export button',
        'Refresh and pause controls',
      ],
      interactions: [
        'Click log entry to view full details',
        'Filter by log level, time range, or search term',
        'Pause stream to inspect logs',
        'Export logs to JSON or CSV',
      ],
      securityNote:
        'Logs are tamper-proof and stored on-chain. Cryptographic timestamps prove when events occurred. Secrets are never logged.',
    },
    {
      title: 'Security Settings UI',
      description: 'Manage API keys, team access, and audit logs',
      layout:
        'Tabbed interface: API Keys, Team Access, Audit Logs, Compliance. Each tab has a table or form layout with clear actions.',
      components: [
        'API Keys table (provider, masked key, created, actions)',
        'Add key form with provider dropdown',
        'Team members table (name, role, last active)',
        'Invite member form',
        'Audit log table (user, action, timestamp, details)',
        'Compliance report export',
      ],
      interactions: [
        'Add new API key with provider selection',
        'Rotate or delete existing keys',
        'Invite team members with role selection',
        'View audit log details',
        'Export compliance reports',
      ],
      securityNote:
        'API keys are masked in the UI and stored encrypted. Team access is role-based (admin, developer, viewer). Audit logs are immutable and tamper-proof.',
    },
  ],
};
