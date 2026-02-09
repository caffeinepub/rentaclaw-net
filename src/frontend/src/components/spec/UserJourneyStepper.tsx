import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2 } from 'lucide-react';

export default function UserJourneyStepper() {
  const steps = [
    {
      number: 1,
      title: 'User Signs Up',
      userAction: 'User creates an account using Internet Identity (decentralized auth)',
      platformAction: 'Platform provisions user workspace and initializes secure vault',
    },
    {
      number: 2,
      title: 'Click "Deploy OpenClaw"',
      userAction: 'User clicks the "Deploy OpenClaw" button in the dashboard',
      platformAction: 'Controller canister receives deployment request and allocates resources',
    },
    {
      number: 3,
      title: 'Canister Created',
      userAction: 'User sees real-time deployment progress in the UI',
      platformAction: 'New compute canister is instantiated on ICP subnet with isolated environment',
    },
    {
      number: 4,
      title: 'OpenClaw Auto-Configures',
      userAction: 'User waits ~30 seconds while setup completes',
      platformAction:
        'OpenClaw is installed, default configuration applied, and health checks run automatically',
    },
    {
      number: 5,
      title: 'User Enters Provider Keys',
      userAction: 'User adds API keys for OpenAI, Anthropic, or other AI providers via secure form',
      platformAction: 'Keys are encrypted and stored in hardware-isolated secrets vault',
    },
    {
      number: 6,
      title: 'User Launches Assistant',
      userAction: 'User tests the assistant with a sample query in the dashboard playground',
      platformAction: 'Gateway routes request to configured provider and returns response',
    },
    {
      number: 7,
      title: 'User Scales or Installs Skills',
      userAction: 'User browses skill marketplace and installs additional capabilities with one click',
      platformAction: 'Skills are deployed to the canister and integrated into the assistant automatically',
    },
  ];

  return (
    <div className="space-y-6">
      <p className="text-muted-foreground">
        The complete onboarding flow from signup to production-ready assistant in under 5 minutes.
      </p>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-border" />

        {/* Steps */}
        <div className="space-y-8">
          {steps.map((step, index) => (
            <div key={step.number} className="relative flex gap-6">
              {/* Step number */}
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg z-10">
                {step.number}
              </div>

              {/* Step content */}
              <Card className="flex-1 border-border/50">
                <CardContent className="pt-6 space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <h4 className="text-lg font-semibold">{step.title}</h4>
                    {index === steps.length - 1 && (
                      <Badge variant="secondary" className="flex-shrink-0">
                        <CheckCircle2 className="h-3 w-3 mr-1" />
                        Complete
                      </Badge>
                    )}
                  </div>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="font-medium text-foreground">User: </span>
                      <span className="text-muted-foreground">{step.userAction}</span>
                    </div>
                    <div>
                      <span className="font-medium text-foreground">Platform: </span>
                      <span className="text-muted-foreground">{step.platformAction}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
