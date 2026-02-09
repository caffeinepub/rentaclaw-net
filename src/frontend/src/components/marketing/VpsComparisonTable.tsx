import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { CheckCircle2, X, AlertCircle } from 'lucide-react';

export default function VpsComparisonTable() {
  const comparisons = [
    {
      dimension: 'Access Model',
      rentaclaw: { value: 'No SSH/root access', icon: 'check', highlight: true },
      vps: { value: 'SSH + root required', icon: 'warning' },
    },
    {
      dimension: 'Isolation',
      rentaclaw: { value: 'Blockchain canister isolation', icon: 'check', highlight: true },
      vps: { value: 'VM/container isolation', icon: 'neutral' },
    },
    {
      dimension: 'Log Integrity',
      rentaclaw: { value: 'Tamper-proof on-chain logs', icon: 'check', highlight: true },
      vps: { value: 'Mutable file-based logs', icon: 'x' },
    },
    {
      dimension: 'Secret Handling',
      rentaclaw: { value: 'Hardware-isolated encrypted vault', icon: 'check', highlight: true },
      vps: { value: 'Environment variables / files', icon: 'warning' },
    },
    {
      dimension: 'Upgrade Workflow',
      rentaclaw: { value: 'Automatic zero-downtime', icon: 'check', highlight: true },
      vps: { value: 'Manual with downtime', icon: 'x' },
    },
    {
      dimension: 'Scaling Model',
      rentaclaw: { value: 'Automatic pay-per-use', icon: 'check', highlight: true },
      vps: { value: 'Manual provisioning', icon: 'x' },
    },
    {
      dimension: 'Operational Overhead',
      rentaclaw: { value: 'Zero maintenance', icon: 'check', highlight: true },
      vps: { value: 'Ongoing server management', icon: 'x' },
    },
    {
      dimension: 'Cost Predictability',
      rentaclaw: { value: 'Transparent usage-based', icon: 'check', highlight: true },
      vps: { value: 'Hidden fees (bandwidth, etc.)', icon: 'warning' },
    },
    {
      dimension: 'Security Patches',
      rentaclaw: { value: 'Automatic platform-wide', icon: 'check', highlight: true },
      vps: { value: 'Manual per-server', icon: 'x' },
    },
    {
      dimension: 'Compliance Audit',
      rentaclaw: { value: 'Built-in immutable trails', icon: 'check', highlight: true },
      vps: { value: 'Third-party tools required', icon: 'warning' },
    },
  ];

  const renderIcon = (icon: string) => {
    switch (icon) {
      case 'check':
        return <CheckCircle2 className="h-5 w-5 text-secondary" />;
      case 'x':
        return <X className="h-5 w-5 text-destructive" />;
      case 'warning':
        return <AlertCircle className="h-5 w-5 text-primary" />;
      default:
        return null;
    }
  };

  return (
    <div className="rounded-lg border border-border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="w-[250px] font-semibold">Dimension</TableHead>
            <TableHead className="font-semibold bg-primary/5">RentAClaw.net (ICP)</TableHead>
            <TableHead className="font-semibold">Traditional VPS (DO/Hetzner/AWS)</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {comparisons.map((row) => (
            <TableRow key={row.dimension}>
              <TableCell className="font-medium">{row.dimension}</TableCell>
              <TableCell className={row.rentaclaw.highlight ? 'bg-primary/5' : ''}>
                <div className="flex items-center space-x-3">
                  {renderIcon(row.rentaclaw.icon)}
                  <span className="text-sm">{row.rentaclaw.value}</span>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center space-x-3">
                  {renderIcon(row.vps.icon)}
                  <span className="text-sm text-muted-foreground">{row.vps.value}</span>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
