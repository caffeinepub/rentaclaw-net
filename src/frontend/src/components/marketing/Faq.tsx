import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export default function Faq() {
  const faqs = [
    {
      question: 'What is the Internet Computer (ICP)?',
      answer:
        'The Internet Computer is a blockchain network that extends the functionality of the public internet to host backend software, transforming it into a global compute platform. Unlike traditional blockchains focused on cryptocurrency, ICP is designed to host full-stack applications with web-speed performance and unlimited scalability.',
    },
    {
      question: 'How is RentAClaw more secure than traditional VPS hosting?',
      answer:
        'RentAClaw eliminates entire attack vectors by design. There is no SSH access, no root privileges, and no way for attackers to gain shell access. All code runs in tamper-proof canisters with hardware-level isolation. Logs are stored immutably on-chain, making them impossible to alter. Secrets are encrypted and isolated at the hardware level, inaccessible even to platform administrators.',
    },
    {
      question: 'What happens if an ICP node goes down?',
      answer:
        'ICP uses a Byzantine Fault Tolerant consensus protocol across multiple nodes in a subnet. If a node fails, the subnet continues operating without interruption. Your OpenClaw instance remains online with zero downtime. This self-healing architecture is built into the protocol—no manual intervention required.',
    },
    {
      question: 'Can I migrate my existing OpenClaw instance to RentAClaw?',
      answer:
        'Yes! We provide migration tools and support to help you move existing OpenClaw configurations to RentAClaw. Most migrations complete in under an hour. Our team can assist with complex setups or custom integrations.',
    },
    {
      question: 'How does pricing compare to AWS/DigitalOcean?',
      answer:
        'RentAClaw is typically 30-50% cheaper than equivalent AWS/DigitalOcean setups when you factor in all costs. Traditional VPS requires paying for idle capacity, bandwidth, load balancers, and monitoring tools. RentAClaw charges only for actual compute cycles used, with no hidden fees. Plus, you save on DevOps time since there\'s zero server management.',
    },
    {
      question: 'What AI providers and models are supported?',
      answer:
        'RentAClaw supports all major AI providers through our gateway layer: OpenAI, Anthropic, Google (Gemini), Cohere, Together AI, OpenRouter, Cloudflare Workers AI, and Vercel AI. You can route requests across multiple providers for redundancy and cost optimization. Custom provider integrations are available on Business and Enterprise plans.',
    },
    {
      question: 'Can I use my own domain name?',
      answer:
        'Yes! All plans support custom domains. You can point your domain to your RentAClaw instance using a simple CNAME record. SSL certificates are automatically provisioned and renewed. White-label options (removing RentAClaw branding) are available on Business and Enterprise plans.',
    },
    {
      question: 'What happens to my data if I cancel?',
      answer:
        'You can export all your data (configurations, logs, analytics) at any time through the dashboard or API. After cancellation, your data is retained for 30 days, giving you time to migrate. After 30 days, all data is permanently deleted. We never hold your data hostage—you own it completely.',
    },
    {
      question: 'Is there a service level agreement (SLA)?',
      answer:
        'Yes. Pro and Business plans include a 99.9% uptime SLA. Enterprise plans offer custom SLAs up to 99.99% with dedicated subnets. If we fail to meet the SLA, you receive service credits automatically. Our actual uptime typically exceeds 99.95% due to ICP\'s self-healing architecture.',
    },
    {
      question: 'How do I get started?',
      answer:
        'Sign up for a free 14-day trial (no credit card required). Click "Deploy OpenClaw" in the dashboard, and your instance will be live in under 60 seconds. Add your AI provider API keys, configure your assistant, and you\'re ready to go. Our documentation and support team are available if you need help.',
    },
  ];

  return (
    <Accordion type="single" collapsible className="w-full">
      {faqs.map((faq, index) => (
        <AccordionItem key={index} value={`item-${index}`}>
          <AccordionTrigger className="text-left font-semibold">
            {faq.question}
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground">
            {faq.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
