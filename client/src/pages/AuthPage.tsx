import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Eye, EyeOff, Mail, Lock, Check, X } from "lucide-react";
import { SiGoogle, SiApple } from "react-icons/si";

export default function AuthPage() {
  const [, setLocation] = useLocation();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const passwordRequirements = [
    { label: "Au moins 8 caractères", test: (pwd: string) => pwd.length >= 8 },
    { label: "Une lettre majuscule", test: (pwd: string) => /[A-Z]/.test(pwd) },
    { label: "Une lettre minuscule", test: (pwd: string) => /[a-z]/.test(pwd) },
    { label: "Un chiffre", test: (pwd: string) => /\d/.test(pwd) },
    { label: "Un caractère spécial", test: (pwd: string) => /[!@#$%^&*(),.?":{}|<>]/.test(pwd) },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", { email, password, isLogin });
    // TODO: Remove mock functionality - Replace with actual authentication
    setLocation("/dashboard");
  };

  const handleOAuthLogin = (provider: string) => {
    console.log(`OAuth login with ${provider}`);
    // TODO: Remove mock functionality - Replace with actual OAuth flow
    setLocation("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-background">
      <Card className="w-full max-w-md p-8 md:p-12 shadow-2xl">
        <div className="space-y-6">
          <div className="space-y-2 text-center">
            <h1 className="text-3xl font-semibold" data-testid="text-auth-title">
              {isLogin ? "Connexion" : "Inscription"}
            </h1>
            <p className="text-muted-foreground" data-testid="text-auth-subtitle">
              {isLogin 
                ? "Accédez à votre tableau de bord TranspaRDC" 
                : "Créez votre compte TranspaRDC"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="vous@exemple.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                  required
                  data-testid="input-email"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Mot de passe</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 pr-10"
                  required
                  data-testid="input-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  data-testid="button-toggle-password"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {!isLogin && password && (
              <div className="space-y-2 p-4 bg-muted/50 rounded-lg">
                <p className="text-xs font-medium mb-2">Exigences du mot de passe :</p>
                {passwordRequirements.map((req, index) => {
                  const isValid = req.test(password);
                  return (
                    <div
                      key={index}
                      className="flex items-center gap-2 text-xs"
                      data-testid={`password-requirement-${index}`}
                    >
                      {isValid ? (
                        <Check className="w-4 h-4 text-green-600" />
                      ) : (
                        <X className="w-4 h-4 text-muted-foreground" />
                      )}
                      <span className={isValid ? "text-green-600" : "text-muted-foreground"}>
                        {req.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            <Button type="submit" className="w-full" data-testid="button-submit">
              {isLogin ? "Se connecter" : "Créer un compte"}
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-card px-2 text-muted-foreground">ou continuer avec</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button
              variant="outline"
              type="button"
              onClick={() => handleOAuthLogin("google")}
              data-testid="button-google-login"
            >
              <SiGoogle className="mr-2 w-4 h-4" />
              Google
            </Button>
            <Button
              variant="outline"
              type="button"
              onClick={() => handleOAuthLogin("apple")}
              data-testid="button-apple-login"
            >
              <SiApple className="mr-2 w-5 h-5" />
              Apple
            </Button>
          </div>

          <div className="text-center text-sm">
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-primary hover:underline"
              data-testid="button-toggle-mode"
            >
              {isLogin ? "Pas de compte ? S'inscrire" : "Déjà un compte ? Se connecter"}
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
}
