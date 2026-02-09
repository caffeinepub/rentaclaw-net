import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import VpsComparisonTable from '@/components/marketing/VpsComparisonTable';
import Faq from '@/components/marketing/Faq';

export default function MarketingPage() {
  const taglines = [
    'Deploy AI Assistants in Seconds, Not Hours',
    'Blockchain-Backed Security for Your OpenClaw Instances',
    'Zero-Maintenance AI Hosting on the Internet Computer',
    'One Click. Infinite Scale. Unbreakable Security.',
    'The Future of AI Assistant Hosting is Decentralized',
    'OpenClaw Hosting Without the Ops Burden',
    'Secure, Scalable, Serverless AI on ICP',
  ];

  const featureHighlights = [
    {
      title: 'Instant Deployment',
      description:
        'Click "Deploy" and your OpenClaw instance is live in under 60 seconds. No server provisioning, no configuration files, no DevOps expertise required.',
    },
    {
      title: 'Fortress-Grade Security',
      description:
        'Built on Internet Computer blockchain with no SSH access, tamper-proof logs, and hardware-isolated secrets. Security is not an add-on—it\'s the foundation.',
    },
    {
      title: 'True Auto-Scaling',
      description:
        'ICP canisters scale automatically from zero to millions of requests. Pay only for actual compute cycles used, not idle capacity.',
    },
    {
      title: 'Zero Maintenance',
      description:
        'Automatic OpenClaw version upgrades, security patches, and infrastructure updates. Your assistant stays current without any action from you.',
    },
    {
      title: 'Skill Marketplace',
      description:
        'Browse and install pre-built skills with one click. Extend your assistant\'s capabilities without writing code.',
    },
    {
      title: 'Transparent Analytics',
      description:
        'Real-time usage metrics, cost tracking, and performance insights. Know exactly what you\'re paying for and why.',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Copy */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <Badge variant="secondary" className="mb-2">
                Marketing Copy & Messaging
              </Badge>
              <h1 className="text-5xl font-bold">RentAClaw.net Marketing Assets</h1>
              <p className="text-xl text-muted-foreground">
                Professional copy, taglines, and messaging for the RentAClaw platform
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tagline Options */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-3xl font-bold">Tagline Options</h2>
            <div className="grid gap-4">
              {taglines.map((tagline, index) => (
                <Card key={index}>
                  <CardContent className="pt-6">
                    <p className="text-lg font-medium">{tagline}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-3xl font-bold">Feature Highlights</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {featureHighlights.map((feature) => (
                <Card key={feature.title}>
                  <CardHeader>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Security Messaging */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-3xl font-bold">Trust & Security Messaging</h2>
            <Card>
              <CardHeader>
                <CardTitle>Why Blockchain Matters for AI Hosting</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <p>
                  <strong className="text-foreground">Immutable Audit Trails:</strong> Every action, configuration change, and API call is recorded on-chain. Logs cannot be altered or deleted, providing complete transparency for compliance and debugging.
                </p>
                <p>
                  <strong className="text-foreground">No Root Access Attack Vector:</strong> Traditional VPS hosting requires SSH and root access, creating a massive security liability. RentAClaw eliminates this entirely—there is no SSH, no shell, no way for attackers to gain privileged access.
                </p>
                <p>
                  <strong className="text-foreground">Hardware-Isolated Secrets:</strong> Your API keys and credentials are stored in encrypted vaults with hardware-level isolation. Even RentAClaw administrators cannot access your secrets.
                </p>
                <p>
                  <strong className="text-foreground">Self-Healing Infrastructure:</strong> ICP's consensus protocol automatically detects and recovers from node failures. Your assistant stays online even during infrastructure issues.
                </p>
                <p>
                  <strong className="text-foreground">Verifiable Execution:</strong> All compute happens in tamper-proof canisters. You can cryptographically verify that your code is running exactly as deployed, with no modifications.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* VPS Comparison */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold">RentAClaw vs Traditional VPS Hosting</h2>
              <p className="text-lg text-muted-foreground">
                See how blockchain-backed hosting compares to conventional cloud providers
              </p>
            </div>
            <VpsComparisonTable />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-3xl font-bold text-center">Frequently Asked Questions</h2>
            <Faq />
          </div>
        </div>
      </section>
    </div>
  );
}
