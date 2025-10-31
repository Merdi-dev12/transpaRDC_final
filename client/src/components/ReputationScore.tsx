import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, Award } from "lucide-react";

interface ReputationScoreProps {
  score?: number;
}

export default function ReputationScore({ score = 87 }: ReputationScoreProps) {
  // TODO: Remove mock functionality - Replace with real reputation score from API
  
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return "Excellente";
    if (score >= 60) return "Bonne";
    return "À améliorer";
  };

  return (
    <Card data-testid="card-reputation-score">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium" data-testid="text-reputation-title">
          Score de réputation
        </CardTitle>
        <Award className="w-4 h-4 text-muted-foreground" />
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-end gap-2">
          <div className={`text-5xl font-bold ${getScoreColor(score)}`} data-testid="text-score-value">
            {score}
          </div>
          <div className="text-muted-foreground pb-2">/100</div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Évaluation</span>
            <span className={`font-medium ${getScoreColor(score)}`} data-testid="text-score-label">
              {getScoreLabel(score)}
            </span>
          </div>
          <Progress value={score} className="h-2" data-testid="progress-reputation" />
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground pt-2 border-t">
          <TrendingUp className="w-4 h-4 text-green-600" />
          <span data-testid="text-score-trend">+5 points ce mois-ci</span>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Livraisons à temps</p>
            <p className="text-2xl font-semibold" data-testid="text-deliveries">94%</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Qualité produits</p>
            <p className="text-2xl font-semibold" data-testid="text-quality">91%</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
