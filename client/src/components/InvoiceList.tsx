import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, Download } from "lucide-react";

// TODO: Remove mock functionality - Replace with real invoice data from API
const mockInvoices = [
  {
    id: "INV-2025-001",
    supplier: "Tech Solutions RDC",
    date: "2025-01-15",
    amount: "2,450,000 FC",
    status: "payée" as const,
  },
  {
    id: "INV-2025-002",
    supplier: "Agro Business Congo",
    date: "2025-01-20",
    amount: "1,200,000 FC",
    status: "en_attente" as const,
  },
  {
    id: "INV-2025-003",
    supplier: "Mining Corp Ltd",
    date: "2025-01-25",
    amount: "5,800,000 FC",
    status: "payée" as const,
  },
  {
    id: "INV-2025-004",
    supplier: "Textile Kinshasa",
    date: "2025-01-28",
    amount: "890,000 FC",
    status: "en_retard" as const,
  },
  {
    id: "INV-2025-005",
    supplier: "Pharma Distribution",
    date: "2025-01-30",
    amount: "3,150,000 FC",
    status: "en_attente" as const,
  },
];

const statusConfig = {
  payée: { label: "Payée", variant: "default" as const },
  en_attente: { label: "En attente", variant: "secondary" as const },
  en_retard: { label: "En retard", variant: "destructive" as const },
};

export default function InvoiceList() {
  const handleViewInvoice = (id: string) => {
    console.log("View invoice:", id);
    // TODO: Remove mock functionality - Implement actual invoice viewing
  };

  const handleDownloadInvoice = (id: string) => {
    console.log("Download invoice:", id);
    // TODO: Remove mock functionality - Implement actual invoice download
  };

  return (
    <div className="space-y-4" data-testid="component-invoice-list">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold" data-testid="text-invoice-title">
          Factures
        </h2>
        <Badge variant="secondary" className="text-sm" data-testid="badge-invoice-count">
          {mockInvoices.length} factures
        </Badge>
      </div>

      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead data-testid="table-head-id">N° Facture</TableHead>
              <TableHead data-testid="table-head-supplier">Fournisseur</TableHead>
              <TableHead data-testid="table-head-date">Date</TableHead>
              <TableHead data-testid="table-head-amount">Montant</TableHead>
              <TableHead data-testid="table-head-status">Statut</TableHead>
              <TableHead className="text-right" data-testid="table-head-actions">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockInvoices.map((invoice) => (
              <TableRow key={invoice.id} data-testid={`row-invoice-${invoice.id}`}>
                <TableCell className="font-mono text-sm" data-testid={`cell-id-${invoice.id}`}>
                  {invoice.id}
                </TableCell>
                <TableCell data-testid={`cell-supplier-${invoice.id}`}>
                  {invoice.supplier}
                </TableCell>
                <TableCell data-testid={`cell-date-${invoice.id}`}>
                  {new Date(invoice.date).toLocaleDateString("fr-FR")}
                </TableCell>
                <TableCell className="font-semibold" data-testid={`cell-amount-${invoice.id}`}>
                  {invoice.amount}
                </TableCell>
                <TableCell data-testid={`cell-status-${invoice.id}`}>
                  <Badge variant={statusConfig[invoice.status].variant}>
                    {statusConfig[invoice.status].label}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex gap-2 justify-end">
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => handleViewInvoice(invoice.id)}
                      data-testid={`button-view-${invoice.id}`}
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => handleDownloadInvoice(invoice.id)}
                      data-testid={`button-download-${invoice.id}`}
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
