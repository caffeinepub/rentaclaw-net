import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import TechnicalArchitectureSection from './TechnicalArchitectureSection';
import UserJourneyStepper from '@/components/spec/UserJourneyStepper';
import Roadmap from '@/components/spec/Roadmap';
import { productSpecContent } from '@/content/productSpecSeed';

export default function ProductSpecPage() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <Badge variant="secondary" className="mb-2">
              Product Specification
            </Badge>
            <h1 className="text-5xl font-bold">RentAClaw.net Product Specification</h1>
            <p className="text-xl text-muted-foreground">
              Complete technical and business specification for investors, customers, and engineers
            </p>
          </div>
        </div>
      </section>

      {/* Tabbed Content */}
      <section className="py-16">
        <div className="container">
          <Tabs defaultValue="vision" className="w-full">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Sidebar Navigation */}
              <div className="lg:w-64 flex-shrink-0">
                <div className="sticky top-24">
                  <ScrollArea className="h-[calc(100vh-12rem)]">
                    <TabsList className="flex flex-col h-auto w-full space-y-1 bg-transparent">
                      <TabsTrigger value="vision" className="w-full justify-start">
                        Vision & Positioning
                      </TabsTrigger>
                      <TabsTrigger value="features" className="w-full justify-start">
                        Core Features
                      </TabsTrigger>
                      <TabsTrigger value="security" className="w-full justify-start">
                        Security Model
                      </TabsTrigger>
                      <TabsTrigger value="pricing" className="w-full justify-start">
                        Pricing Plans
                      </TabsTrigger>
                      <TabsTrigger value="architecture" className="w-full justify-start">
                        Technical Architecture
                      </TabsTrigger>
                      <TabsTrigger value="journey" className="w-full justify-start">
                        User Journey
                      </TabsTrigger>
                      <TabsTrigger value="marketing" className="w-full justify-start">
                        Marketing Copy
                      </TabsTrigger>
                      <TabsTrigger value="ui-concepts" className="w-full justify-start">
                        Visual/UI Concepts
                      </TabsTrigger>
                      <TabsTrigger value="roadmap" className="w-full justify-start">
                        Future Roadmap
                      </TabsTrigger>
                    </TabsList>
                  </ScrollArea>
                </div>
              </div>

              {/* Content Area */}
              <div className="flex-1 min-w-0">
                <TabsContent value="vision" className="mt-0">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-3xl">Product Vision & Positioning</CardTitle>
                      <CardDescription>
                        What RentAClaw.net is and why it exists
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="prose-spec space-y-6">
                      {productSpecContent.vision.sections.map((section, idx) => (
                        <div key={idx}>
                          <h3>{section.title}</h3>
                          <div dangerouslySetInnerHTML={{ __html: section.content }} />
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="features" className="mt-0">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-3xl">Core Features</CardTitle>
                      <CardDescription>
                        Detailed feature descriptions and capabilities
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="prose-spec space-y-8">
                      {productSpecContent.features.sections.map((section, idx) => (
                        <div key={idx}>
                          <h3>{section.title}</h3>
                          <div dangerouslySetInnerHTML={{ __html: section.content }} />
                          {idx < productSpecContent.features.sections.length - 1 && (
                            <Separator className="mt-6" />
                          )}
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="security" className="mt-0">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-3xl">Security Model</CardTitle>
                      <CardDescription>
                        How RentAClaw ensures security and reliability
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="prose-spec space-y-6">
                      {productSpecContent.security.sections.map((section, idx) => (
                        <div key={idx}>
                          <h3>{section.title}</h3>
                          <div dangerouslySetInnerHTML={{ __html: section.content }} />
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="pricing" className="mt-0">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-3xl">Pricing Plans</CardTitle>
                      <CardDescription>
                        Four tiers with clear value differentiation
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="prose-spec">
                      <p className="mb-6">
                        For detailed pricing information and feature comparison, visit the{' '}
                        <a href="/pricing" className="text-primary hover:underline">
                          Pricing page
                        </a>
                        .
                      </p>
                      <div dangerouslySetInnerHTML={{ __html: productSpecContent.pricing.content }} />
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="architecture" className="mt-0">
                  <TechnicalArchitectureSection />
                </TabsContent>

                <TabsContent value="journey" className="mt-0">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-3xl">User Journey</CardTitle>
                      <CardDescription>
                        End-to-end onboarding and deployment flow
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <UserJourneyStepper />
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="marketing" className="mt-0">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-3xl">Marketing Copy</CardTitle>
                      <CardDescription>
                        Messaging, taglines, and positioning
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="prose-spec">
                      <p className="mb-6">
                        For complete marketing assets including taglines, feature highlights, trust messaging,
                        VPS comparison, and FAQ, visit the{' '}
                        <a href="/marketing" className="text-primary hover:underline">
                          Marketing page
                        </a>
                        .
                      </p>
                      <div dangerouslySetInnerHTML={{ __html: productSpecContent.marketing.content }} />
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="ui-concepts" className="mt-0">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-3xl">Visual/UI Concepts</CardTitle>
                      <CardDescription>
                        Dashboard and interface design concepts
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="prose-spec">
                      <p className="mb-6">
                        For detailed UI wireframes and component breakdowns, visit the{' '}
                        <a href="/visual-concepts" className="text-primary hover:underline">
                          Visual Concepts page
                        </a>
                        .
                      </p>
                      <div dangerouslySetInnerHTML={{ __html: productSpecContent.uiConcepts.content }} />
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="roadmap" className="mt-0">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-3xl">Future Roadmap</CardTitle>
                      <CardDescription>
                        Planned features and enhancements
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Roadmap />
                    </CardContent>
                  </Card>
                </TabsContent>
              </div>
            </div>
          </Tabs>
        </div>
      </section>
    </div>
  );
}
