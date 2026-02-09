import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Shield,
  Zap,
  Lock,
  TrendingUp,
  Boxes,
  RefreshCw,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

export default function HomePage() {
  const features = [
    {
      icon: Zap,
      title: 'One-Click Deployment',
      description: 'Deploy OpenClaw AI assistants instantly with automated canister setup and configuration.',
    },
    {
      icon: Shield,
      title: 'Secure by Default',
      description: 'No SSH, no root access. Tamper-proof logs and encrypted secrets built on ICP blockchain.',
    },
    {
      icon: Boxes,
      title: 'Auto-Scaling',
      description: 'ICP canisters scale automatically based on demand. Pay only for what you use.',
    },
    {
      icon: RefreshCw,
      title: 'Zero Maintenance',
      description: 'Automatic OpenClaw version upgrades and self-healing infrastructure.',
    },
    {
      icon: Lock,
      title: 'Tamper-Proof Logs',
      description: 'Blockchain-backed audit trails ensure complete transparency and accountability.',
    },
    {
      icon: TrendingUp,
      title: 'Cost Efficient',
      description: 'Decentralized compute economics deliver predictable pricing without hidden fees.',
    },
  ];

  const stats = [
    { label: 'Deployment Time', value: '<60s' },
    { label: 'Uptime SLA', value: '99.9%' },
    { label: 'Security Incidents', value: '0' },
    { label: 'Cost Savings', value: '40%' },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden hero-gradient">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="container relative py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="mb-2">
                  Powered by Internet Computer
                </Badge>
                <h1 className="text-5xl lg:text-6xl font-bold tracking-tight">
                  Deploy OpenClaw AI Assistants in{' '}
                  <span className="text-primary">One Click</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Secure, blockchain-backed hosting for your AI assistants. No servers to manage, no
                  security headaches, no surprise bills.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8" asChild>
                  <Link to="/product-spec">
                    View Product Spec
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8" asChild>
                  <Link to="/pricing">See Pricing</Link>
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8">
                {stats.map((stat) => (
                  <div key={stat.label} className="space-y-1">
                    <div className="text-3xl font-bold text-primary">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="relative aspect-square rounded-2xl overflow-hidden border border-border/50 bg-card shadow-2xl">
                <img
                  src="/assets/generated/rentaClaw-hero-bg.dim_1920x1080.png"
                  alt="RentAClaw Platform Architecture"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/20 rounded-full blur-3xl" />
              <div className="absolute -top-6 -left-6 w-48 h-48 bg-secondary/20 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-muted/30">
        <div className="container">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-bold">Why RentAClaw?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Traditional VPS hosting wasn't built for AI workloads. We leverage the Internet Computer to
              deliver a superior experience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} className="border-border/50 hover:border-primary/50 transition-colors">
                  <CardHeader>
                    <div className="p-3 rounded-lg bg-primary/10 w-fit mb-4">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/assets/generated/rentaClaw-mascot.dim_1024x1024.png"
                alt="RentAClaw Mascot"
                className="w-full max-w-md mx-auto rounded-2xl"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl font-bold">Built on Blockchain. Secured by Design.</h2>
              <p className="text-lg text-muted-foreground">
                Unlike traditional VPS providers, RentAClaw runs on the Internet Computer blockchain,
                providing inherent security advantages that can't be replicated with conventional cloud
                infrastructure.
              </p>
              <ul className="space-y-4">
                {[
                  'No SSH or root access - eliminates entire attack vectors',
                  'Tamper-proof audit logs stored on-chain',
                  'Encrypted secrets vault with hardware-level isolation',
                  'Automatic security updates without downtime',
                  'Self-healing infrastructure with 99.9% uptime',
                ].map((item) => (
                  <li key={item} className="flex items-start space-x-3">
                    <CheckCircle2 className="h-6 w-6 text-secondary flex-shrink-0 mt-0.5" />
                    <span className="text-base">{item}</span>
                  </li>
                ))}
              </ul>
              <Button size="lg" variant="outline" asChild>
                <Link to="/product-spec">
                  Learn About Our Security Model
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary/5">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-4xl font-bold">Ready to Deploy Your AI Assistant?</h2>
            <p className="text-xl text-muted-foreground">
              Join developers, startups, and enterprises who trust RentAClaw for secure, scalable OpenClaw
              hosting.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8">
                Start Free Trial
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8" asChild>
                <Link to="/pricing">View Pricing Plans</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
