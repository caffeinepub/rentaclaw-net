import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { CheckCircle2, X } from 'lucide-react';

export default function PricingTable() {
  const features = [
    {
      category: 'Core Features',
      items: [
        { name: 'OpenClaw Instances', starter: '1', pro: '5', business: '15', enterprise: 'Unlimited' },
        { name: 'Model Routing', starter: 'Basic (3)', pro: 'Full', business: 'Full + Custom', enterprise: 'Full + Custom' },
        { name: 'Storage', starter: '10GB', pro: '50GB', business: '200GB', enterprise: 'Unlimited' },
        { name: 'API Calls/Month', starter: '100K', pro: '1M', business: '5M', enterprise: 'Unlimited' },
      ],
    },
    {
      category: 'Security & Compliance',
      items: [
        { name: 'Encrypted Secrets Vault', starter: true, pro: true, business: true, enterprise: true },
        { name: 'Tamper-Proof Logs', starter: true, pro: true, business: true, enterprise: true },
        { name: 'Audit Logs', starter: false, pro: false, business: true, enterprise: true },
        { name: 'Compliance Reports', starter: false, pro: false, business: true, enterprise: true },
        { name: 'Custom Security Policies', starter: false, pro: false, business: false, enterprise: true },
      ],
    },
    {
      category: 'Integrations',
      items: [
        { name: 'AI Gateway Support', starter: true, pro: true, business: true, enterprise: true },
        { name: 'Webhook Integrations', starter: 'Basic', pro: 'Full', business: 'Full', enterprise: 'Full + Custom' },
        { name: 'Skill Marketplace', starter: false, pro: true, business: true, enterprise: true },
        { name: 'Custom Integrations', starter: false, pro: false, business: true, enterprise: true },
      ],
    },
    {
      category: 'Team & Support',
      items: [
        { name: 'Team Members', starter: '1', pro: '3', business: '10', enterprise: 'Unlimited' },
        { name: 'Support Level', starter: 'Community', pro: 'Email', business: 'Priority (4hr)', enterprise: '24/7 (1hr)' },
        { name: 'Account Manager', starter: false, pro: false, business: true, enterprise: true },
      ],
    },
  ];

  const renderCell = (value: string | boolean) => {
    if (typeof value === 'boolean') {
      return value ? (
        <CheckCircle2 className="h-5 w-5 text-secondary mx-auto" />
      ) : (
        <X className="h-5 w-5 text-muted-foreground mx-auto" />
      );
    }
    return <span className="text-sm">{value}</span>;
  };

  return (
    <div className="rounded-lg border border-border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="w-[300px] font-semibold">Feature</TableHead>
            <TableHead className="text-center font-semibold">Starter</TableHead>
            <TableHead className="text-center font-semibold bg-primary/5">Pro</TableHead>
            <TableHead className="text-center font-semibold">Business</TableHead>
            <TableHead className="text-center font-semibold">Enterprise</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {features.map((category) => (
            <>
              <TableRow key={category.category} className="bg-muted/30">
                <TableCell colSpan={5} className="font-semibold text-sm">
                  {category.category}
                </TableCell>
              </TableRow>
              {category.items.map((item) => (
                <TableRow key={item.name}>
                  <TableCell className="font-medium text-sm">{item.name}</TableCell>
                  <TableCell className="text-center">{renderCell(item.starter)}</TableCell>
                  <TableCell className="text-center bg-primary/5">{renderCell(item.pro)}</TableCell>
                  <TableCell className="text-center">{renderCell(item.business)}</TableCell>
                  <TableCell className="text-center">{renderCell(item.enterprise)}</TableCell>
                </TableRow>
              ))}
            </>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
