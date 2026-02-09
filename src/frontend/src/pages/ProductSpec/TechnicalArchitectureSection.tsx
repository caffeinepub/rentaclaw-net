import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { productSpecContent } from '@/content/productSpecSeed';

export default function TechnicalArchitectureSection() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-3xl">Technical Architecture</CardTitle>
        <CardDescription>
          System design, components, and data flows
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        {/* Architecture Description */}
        <div className="prose-spec">
          <div dangerouslySetInnerHTML={{ __html: productSpecContent.architecture.content }} />
        </div>

        {/* Architecture Diagram */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold">System Architecture Diagram</h3>
            <Badge variant="outline">Conceptual Design</Badge>
          </div>
          <div className="rounded-lg border border-border overflow-hidden bg-muted/30">
            <img
              src="/assets/generated/rentaClaw-architecture-diagram.dim_1600x900.png"
              alt="RentAClaw Technical Architecture Diagram showing ICP canisters, controller, UI, secrets vault, gateway routing, and logging pipeline"
              className="w-full h-auto"
            />
          </div>
          <p className="text-sm text-muted-foreground">
            The architecture diagram illustrates the major components and data flows in the RentAClaw platform,
            from deployment through configuration, routing, logging, and automatic upgrades.
          </p>
        </div>

        {/* Component Details */}
        <div className="grid md:grid-cols-2 gap-4">
          {[
            {
              title: 'Compute Canisters',
              description: 'Run OpenClaw instances with automatic scaling and isolation',
            },
            {
              title: 'Controller Canister',
              description: 'Orchestrates deployments, upgrades, and resource allocation',
            },
            {
              title: 'UI Canister',
              description: 'Serves the dashboard and configuration interface',
            },
            {
              title: 'Secrets Vault',
              description: 'Hardware-isolated encrypted storage for API keys and credentials',
            },
            {
              title: 'Gateway Routing',
              description: 'Routes AI requests to configured providers with failover',
            },
            {
              title: 'Logging Pipeline',
              description: 'Tamper-proof on-chain logs and analytics aggregation',
            },
          ].map((component) => (
            <Card key={component.title} className="border-border/50">
              <CardHeader>
                <CardTitle className="text-base">{component.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{component.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
