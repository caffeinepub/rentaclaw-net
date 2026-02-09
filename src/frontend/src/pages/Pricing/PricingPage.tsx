import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2 } from 'lucide-react';
import PricingTable from '@/components/pricing/PricingTable';

export default function PricingPage() {
  const tiers = [
    {
      name: 'Starter',
      price: '$29',
      period: '/month',
      description: 'Perfect for individual developers and small projects',
      features: [
        '1 OpenClaw instance',
        'Basic model routing (3 providers)',
        'Standard UI dashboard',
        '10GB storage',
        '100K API calls/month',
        'Community support',
        'Basic analytics',
      ],
      cta: 'Start Free Trial',
      highlighted: false,
    },
    {
      name: 'Pro',
      price: '$99',
      period: '/month',
      description: 'For growing teams and production workloads',
      features: [
        '5 OpenClaw instances',
        'Full model routing (unlimited providers)',
        'Advanced UI with custom branding',
        '50GB storage',
        '1M API calls/month',
        'Skill marketplace access',
        'Priority scaling',
        'Email support',
        'Advanced analytics & logs',
      ],
      cta: 'Start Free Trial',
      highlighted: true,
    },
    {
      name: 'Business',
      price: '$299',
      period: '/month',
      description: 'For teams requiring advanced features and control',
      features: [
        '15 OpenClaw instances',
        'Full model routing + custom gateways',
        'White-label UI',
        '200GB storage',
        '5M API calls/month',
        'Team access controls (10 users)',
        'Audit logs & compliance reports',
        'Custom integrations',
        'Priority support (4hr SLA)',
        'Dedicated account manager',
      ],
      cta: 'Contact Sales',
      highlighted: false,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      description: 'Unlimited scale with dedicated infrastructure',
      features: [
        'Unlimited OpenClaw instances',
        'Dedicated ICP subnet',
        'Custom SLAs (99.99% uptime)',
        'Unlimited storage',
        'Unlimited API calls',
        'Unlimited team members',
        'White-labeling & custom domains',
        'On-premise deployment options',
        'Custom security policies',
        '24/7 phone support (1hr SLA)',
        'Quarterly business reviews',
      ],
      cta: 'Contact Sales',
      highlighted: false,
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h1 className="text-5xl font-bold">Simple, Transparent Pricing</h1>
            <p className="text-xl text-muted-foreground">
              Choose the plan that fits your needs. All plans include core security features and automatic
              scaling.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tiers.map((tier) => (
              <Card
                key={tier.name}
                className={`relative flex flex-col ${
                  tier.highlighted
                    ? 'border-primary shadow-lg scale-105 lg:scale-110'
                    : 'border-border/50'
                }`}
              >
                {tier.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-2xl">{tier.name}</CardTitle>
                  <CardDescription className="text-sm">{tier.description}</CardDescription>
                  <div className="pt-4">
                    <span className="text-4xl font-bold">{tier.price}</span>
                    <span className="text-muted-foreground">{tier.period}</span>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <ul className="space-y-3 flex-1 mb-6">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start space-x-2">
                        <CheckCircle2 className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={
                      tier.highlighted
                        ? 'w-full bg-primary hover:bg-primary/90'
                        : 'w-full'
                    }
                    variant={tier.highlighted ? 'default' : 'outline'}
                  >
                    {tier.cta}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Table */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="mb-12 text-center space-y-4">
            <h2 className="text-3xl font-bold">Detailed Feature Comparison</h2>
            <p className="text-lg text-muted-foreground">
              See exactly what's included in each plan
            </p>
          </div>
          <PricingTable />
        </div>
      </section>

      {/* Cost Drivers */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold">Understanding Decentralized Compute Economics</h2>
              <p className="text-lg text-muted-foreground">
                Our pricing is based on actual resource consumption on the Internet Computer
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>What Drives Cost</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Canister compute cycles</span>
                    <Badge variant="outline">~40%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Storage (per GB/month)</span>
                    <Badge variant="outline">~25%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">API routing & gateway</span>
                    <Badge variant="outline">~20%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Logs & analytics pipeline</span>
                    <Badge variant="outline">~10%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Platform overhead</span>
                    <Badge variant="outline">~5%</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Why ICP is Cost-Effective</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <p>
                    <strong>No hidden fees:</strong> Unlike AWS/GCP, you don't pay for bandwidth, load
                    balancers, or NAT gateways.
                  </p>
                  <p>
                    <strong>Predictable pricing:</strong> Canister cycles are stable and not subject to
                    market volatility.
                  </p>
                  <p>
                    <strong>Efficient scaling:</strong> Pay only for active compute. Idle canisters cost
                    almost nothing.
                  </p>
                  <p>
                    <strong>No ops overhead:</strong> Zero cost for server management, security patches, or
                    monitoring tools.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl font-bold text-center">Pricing FAQ</h2>
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Can I change plans anytime?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Yes, you can upgrade or downgrade at any time. Changes take effect immediately, and
                    we'll prorate your billing.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">What happens if I exceed my API call limit?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    We'll notify you at 80% usage. Overages are billed at $0.10 per 1,000 additional calls.
                    You can also upgrade to avoid overage fees.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Is there a free trial?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Yes! All paid plans include a 14-day free trial with full access to features. No credit
                    card required.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
