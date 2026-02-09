import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, TrendingUp, Zap } from 'lucide-react';

export default function Roadmap() {
  const roadmapItems = [
    {
      phase: 'Now',
      icon: Zap,
      color: 'text-secondary',
      items: [
        {
          title: 'Multi-Tenant Agent Clusters',
          description:
            'Deploy multiple isolated OpenClaw instances within a single canister for cost efficiency. Ideal for agencies managing multiple clients.',
          timeframe: 'Q2 2026',
        },
      ],
    },
    {
      phase: 'Next',
      icon: TrendingUp,
      color: 'text-primary',
      items: [
        {
          title: 'On-Chain Billing',
          description:
            'Native ICP token payments with automatic billing cycles. Eliminates credit card fees and enables global payments without banking infrastructure.',
          timeframe: 'Q3 2026',
        },
        {
          title: 'Skill Revenue Sharing',
          description:
            'Marketplace for developers to publish and monetize custom skills. Creators earn revenue when their skills are installed and used.',
          timeframe: 'Q3 2026',
        },
        {
          title: 'Bring-Your-Own-Model (BYOM) Support',
          description:
            'Deploy custom fine-tuned models or open-source models (Llama, Mistral) directly on ICP. Full control over model hosting and inference.',
          timeframe: 'Q4 2026',
        },
      ],
    },
    {
      phase: 'Later',
      icon: Calendar,
      color: 'text-muted-foreground',
      items: [
        {
          title: 'Autonomous Agent Scheduling',
          description:
            'Schedule assistants to run tasks automatically (daily reports, monitoring, data processing). Agents execute on-chain without external triggers.',
          timeframe: 'Q1 2027',
        },
      ],
    },
  ];

  return (
    <div className="space-y-8">
      <p className="text-muted-foreground">
        Our product roadmap is driven by customer feedback and the evolving AI landscape. All dates are
        indicative and subject to change.
      </p>

      {roadmapItems.map((phase) => {
        const Icon = phase.icon;
        return (
          <div key={phase.phase} className="space-y-4">
            <div className="flex items-center space-x-3">
              <Icon className={`h-6 w-6 ${phase.color}`} />
              <h3 className="text-2xl font-semibold">{phase.phase}</h3>
            </div>

            <div className="grid gap-4">
              {phase.items.map((item) => (
                <Card key={item.title} className="border-border/50">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <CardTitle className="text-lg">{item.title}</CardTitle>
                      <Badge variant="outline" className="flex-shrink-0">
                        {item.timeframe}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );
      })}

      <Card className="bg-muted/30 border-border/50">
        <CardContent className="pt-6">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">Note:</strong> Features listed in this roadmap are planned
            but not yet implemented. Current production capabilities are documented in the Core Features
            section. Roadmap items may change based on customer demand, technical feasibility, and market
            conditions.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
