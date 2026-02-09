import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { visualConceptsCopy } from '@/content/visualConceptsCopy';

export default function VisualConceptsPage() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <Badge variant="secondary" className="mb-2">
              UI/UX Design
            </Badge>
            <h1 className="text-5xl font-bold">Visual & UI Concepts</h1>
            <p className="text-xl text-muted-foreground">
              Dashboard layouts and interface design for the RentAClaw platform
            </p>
          </div>
        </div>
      </section>

      {/* UI Concepts */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-6xl mx-auto space-y-12">
            {visualConceptsCopy.concepts.map((concept, index) => (
              <div key={concept.title}>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl">{concept.title}</CardTitle>
                    <CardDescription>{concept.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Layout Description */}
                    <div className="prose-spec">
                      <h4>Layout & Structure</h4>
                      <p>{concept.layout}</p>
                    </div>

                    {/* Key Components */}
                    <div>
                      <h4 className="text-lg font-semibold mb-3">Key Components</h4>
                      <div className="grid md:grid-cols-2 gap-3">
                        {concept.components.map((component) => (
                          <div
                            key={component}
                            className="flex items-center space-x-2 text-sm p-3 rounded-md bg-muted/50"
                          >
                            <div className="w-2 h-2 rounded-full bg-primary" />
                            <span>{component}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Interactions */}
                    {concept.interactions && (
                      <div>
                        <h4 className="text-lg font-semibold mb-3">User Interactions</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          {concept.interactions.map((interaction) => (
                            <li key={interaction} className="flex items-start space-x-2">
                              <span className="text-primary mt-1">→</span>
                              <span>{interaction}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Security Note */}
                    {concept.securityNote && (
                      <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                        <p className="text-sm">
                          <strong className="text-foreground">Security Note:</strong>{' '}
                          <span className="text-muted-foreground">{concept.securityNote}</span>
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
                {index < visualConceptsCopy.concepts.length - 1 && <Separator className="my-12" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Design System */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-3xl font-bold text-center">Design System Principles</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Color Palette</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span>Primary (Amber)</span>
                    <div className="w-12 h-12 rounded-md bg-primary border border-border" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Secondary (Emerald)</span>
                    <div className="w-12 h-12 rounded-md bg-secondary border border-border" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Background</span>
                    <div className="w-12 h-12 rounded-md bg-background border border-border" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Muted</span>
                    <div className="w-12 h-12 rounded-md bg-muted border border-border" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Typography</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Headings</p>
                    <p className="text-2xl font-bold">System Font Stack</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Body</p>
                    <p className="text-base">Clean, readable sans-serif</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Code</p>
                    <p className="text-sm font-mono">Monospace for technical content</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Spacing & Layout</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• Consistent 8px grid system</p>
                  <p>• Generous whitespace for readability</p>
                  <p>• Responsive breakpoints (sm/md/lg/xl)</p>
                  <p>• Max content width: 1400px</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Interactive Elements</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• Rounded corners (0.5rem default)</p>
                  <p>• Subtle hover states with transitions</p>
                  <p>• Focus rings for accessibility</p>
                  <p>• Disabled states clearly indicated</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
