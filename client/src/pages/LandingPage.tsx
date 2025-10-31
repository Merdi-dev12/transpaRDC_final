import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import { Package, Shield, QrCode, BarChart3 } from "lucide-react";

export default function LandingPage() {
  const features = [
    {
      icon: Package,
      title: "Traçabilité complète",
      description: "Suivez chaque produit de la source au consommateur avec la blockchain Hedera",
    },
    {
      icon: QrCode,
      title: "QR Code dynamique",
      description: "Générez instantanément des codes QR pour une identification unique",
    },
    {
      icon: Shield,
      title: "Sécurité maximale",
      description: "Authentification robuste et cryptage de bout en bout",
    },
    {
      icon: BarChart3,
      title: "Score de réputation",
      description: "Évaluez la fiabilité de vos fournisseurs en temps réel",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <section className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-background -z-10" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] -z-10" />
          
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-6xl font-bold tracking-tight" data-testid="text-hero-title">
                Transparence totale de votre{" "}
                <span className="text-primary">chaîne d'approvisionnement</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed" data-testid="text-hero-subtitle">
                Avec TranspaRDC, tracez chaque étape de vos produits grâce à la technologie blockchain Hedera. 
                Fiabilité, sécurité et transparence garanties.
              </p>
            </div>

            <div className="flex justify-center">
              <Link href="/auth">
                <Button size="lg" className="px-8 py-6 text-lg" data-testid="button-login">
                  Se connecter
                </Button>
              </Link>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 pt-12">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="p-6 rounded-xl bg-card border border-card-border hover-elevate"
                  data-testid={`card-feature-${index}`}
                >
                  <feature.icon className="w-10 h-10 text-primary mb-4" />
                  <h3 className="font-semibold mb-2" data-testid={`text-feature-title-${index}`}>
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground" data-testid={`text-feature-description-${index}`}>
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
