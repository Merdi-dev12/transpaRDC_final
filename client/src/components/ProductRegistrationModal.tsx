import { useState, useEffect, useRef } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import QRCode from "qrcode";
import { Download, Copy, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ProductRegistrationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function ProductRegistrationModal({ open, onOpenChange }: ProductRegistrationModalProps) {
  const { toast } = useToast();
  const [step, setStep] = useState<"form" | "qrcode">("form");
  const [productId, setProductId] = useState("");
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    supplier: "",
    quantity: "",
  });

  const categories = [
    "Électronique",
    "Alimentation",
    "Textile",
    "Pharmaceutique",
    "Automobile",
    "Construction",
  ];

  const generateProductId = () => {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `PRD-${timestamp}-${random}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Product registered:", formData);
    
    // TODO: Remove mock functionality - Generate real product ID from backend
    const newProductId = generateProductId();
    setProductId(newProductId);

    // Generate QR code
    try {
      const qrDataUrl = await QRCode.toDataURL(newProductId, {
        width: 300,
        margin: 2,
        color: {
          dark: "#000000",
          light: "#FFFFFF",
        },
      });
      setQrCodeDataUrl(qrDataUrl);
      setStep("qrcode");
    } catch (err) {
      console.error("Error generating QR code:", err);
      toast({
        title: "Erreur",
        description: "Impossible de générer le QR code",
        variant: "destructive",
      });
    }
  };

  const handleDownloadQR = () => {
    const link = document.createElement("a");
    link.download = `qrcode-${productId}.png`;
    link.href = qrCodeDataUrl;
    link.click();
    
    toast({
      title: "QR Code téléchargé",
      description: `Le code QR pour ${productId} a été téléchargé`,
    });
  };

  const handleCopyId = async () => {
    await navigator.clipboard.writeText(productId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    
    toast({
      title: "ID copié",
      description: "L'identifiant produit a été copié dans le presse-papiers",
    });
  };

  const handleClose = () => {
    setStep("form");
    setFormData({ name: "", category: "", supplier: "", quantity: "" });
    setProductId("");
    setQrCodeDataUrl("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl" data-testid="modal-product-registration">
        <DialogHeader>
          <DialogTitle data-testid="text-modal-title">
            {step === "form" ? "Enregistrer un nouveau produit" : "QR Code généré"}
          </DialogTitle>
        </DialogHeader>

        {step === "form" ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="productName">Nom du produit *</Label>
                <Input
                  id="productName"
                  placeholder="Ex: Smartphone XYZ"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  data-testid="input-product-name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Catégorie *</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData({ ...formData, category: value })}
                  required
                >
                  <SelectTrigger id="category" data-testid="select-category">
                    <SelectValue placeholder="Sélectionner" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="supplier">Fournisseur *</Label>
                <Input
                  id="supplier"
                  placeholder="Ex: Société ABC"
                  value={formData.supplier}
                  onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
                  required
                  data-testid="input-supplier"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="quantity">Quantité *</Label>
                <Input
                  id="quantity"
                  type="number"
                  min="1"
                  placeholder="Ex: 100"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  required
                  data-testid="input-quantity"
                />
              </div>
            </div>

            <div className="flex gap-3 justify-end">
              <Button type="button" variant="outline" onClick={handleClose} data-testid="button-cancel">
                Annuler
              </Button>
              <Button type="submit" data-testid="button-generate-qr">
                Générer QR Code
              </Button>
            </div>
          </form>
        ) : (
          <div className="space-y-6">
            <div className="bg-card p-8 rounded-xl border flex flex-col items-center gap-6">
              <img
                src={qrCodeDataUrl}
                alt="QR Code"
                className="w-64 h-64"
                data-testid="img-qrcode"
              />
              
              <div className="w-full space-y-3">
                <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                  <code className="font-mono text-sm" data-testid="text-product-id">
                    {productId}
                  </code>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={handleCopyId}
                    data-testid="button-copy-id"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </Button>
                </div>

                <Button
                  className="w-full"
                  onClick={handleDownloadQR}
                  data-testid="button-download-qr"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Télécharger le QR Code
                </Button>
              </div>
            </div>

            <div className="bg-muted/50 p-4 rounded-lg">
              <p className="text-sm text-muted-foreground">
                <strong>Produit :</strong> {formData.name} • <strong>Fournisseur :</strong> {formData.supplier}
              </p>
            </div>

            <div className="flex gap-3 justify-end">
              <Button onClick={handleClose} data-testid="button-close-modal">
                Terminer
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
