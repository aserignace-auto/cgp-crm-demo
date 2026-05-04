"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, ArrowLeft, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Step {
  route: string;
  titre: string;
  description: string;
  highlight?: string;
}

const steps: Step[] = [
  {
    route: "/",
    titre: "Vue 360° de votre cabinet",
    description:
      "Tableau de bord temps réel : encours total cabinet, évolution sur 24 mois, répartition par classe d'actifs, top contrats. Tout ce dont vous avez besoin en un regard, comme dans Manymore ou O2S — mais avec l'IA en plus.",
    highlight: "L'IA détecte 18 opportunités de gains pour 820 K€",
  },
  {
    route: "/clients",
    titre: "Fiche client 360° enrichie par l'IA",
    description:
      "Chaque fiche regroupe : profil + foyer fiscal + patrimoine + contrats + RDV + conformité. Mais surtout, l'IA détecte automatiquement les **opportunités fiscales** sur chaque client (démembrement, donation, PER non saturé, etc.).",
    highlight: "Cliquez sur Brigitte Dubois pour voir une vraie analyse IA",
  },
  {
    route: "/patrimoine",
    titre: "Vue patrimoine consolidée cabinet",
    description:
      "Toutes les classes d'actifs de tous vos clients agrégées. Répartition par compagnie (Generali, Spirica, Suravenir...), par type, par segment. Identifiez la concentration de risque en 5 secondes.",
  },
  {
    route: "/pipeline",
    titre: "Pipeline commercial Kanban",
    description:
      "12 prospects en cours, du premier contact à la signature. Suivi du panier moyen, du taux de conversion, du chiffre d'affaires prévisionnel. Actuellement : 3,2 M€ d'encours en pipeline.",
  },
  {
    route: "/conformite",
    titre: "Conformité ACPR / AMF en temps réel",
    description:
      "KYC, DER, LCB-FT, PPE — un seul écran pour vérifier la conformité de TOUS vos clients. Les alertes rouges signalent les actions urgentes (ex : 2 KYC expirés à régulariser cette semaine).",
  },
  {
    route: "/alertes",
    titre: "Alertes intelligentes et opportunités IA",
    description:
      "L'IA scanne en continu : anniversaires fiscaux, échéances contrats, opportunités d'optimisation, RDV à programmer. 18 alertes priorisées en attente, dont 6 opportunités IA à fort gain.",
    highlight: "Vous économisez 8h/semaine avec ces alertes automatiques",
  },
  {
    route: "/simulateurs",
    titre: "Simulateurs intégrés (IFI, PER, démembrement)",
    description:
      "Faites le calcul devant le client en RDV. IFI, PER vs AV, démembrement temporaire, donation : tout est intégré, avec les barèmes 2026 à jour.",
  },
];

interface GuidedTourProps {
  open: boolean;
  onClose: () => void;
}

export function GuidedTour({ open, onClose }: GuidedTourProps) {
  const router = useRouter();
  const [step, setStep] = React.useState(0);

  React.useEffect(() => {
    if (open) {
      setStep(0);
      router.push(steps[0].route);
    }
  }, [open, router]);

  const next = () => {
    if (step < steps.length - 1) {
      const newStep = step + 1;
      setStep(newStep);
      router.push(steps[newStep].route);
    } else {
      onClose();
    }
  };
  const prev = () => {
    if (step > 0) {
      const newStep = step - 1;
      setStep(newStep);
      router.push(steps[newStep].route);
    }
  };

  const current = steps[step];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-6 right-6 z-[60] w-[420px] max-w-[calc(100vw-2rem)] rounded-xl border border-border bg-card shadow-2xl overflow-hidden"
        >
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 dark:from-gold/20 dark:to-amber-900/30 px-5 py-3 flex items-center justify-between text-white dark:text-amber-100">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-gold" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Visite guidée — étape {step + 1}/{steps.length}
              </span>
            </div>
            <button onClick={onClose} className="hover:bg-white/10 rounded-md p-1 transition-colors">
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="p-5 space-y-3">
            <h3 className="text-base font-semibold leading-tight">{current.titre}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {current.description}
            </p>
            {current.highlight && (
              <div className="rounded-lg border border-gold/30 bg-gold/5 p-3 flex items-start gap-2">
                <Sparkles className="h-3.5 w-3.5 text-gold shrink-0 mt-0.5" />
                <span className="text-xs font-medium text-amber-800 dark:text-amber-200">
                  {current.highlight}
                </span>
              </div>
            )}

            <div className="flex items-center justify-between pt-2">
              <Badge variant="outline" className="font-mono text-[10px]">
                {step + 1} / {steps.length}
              </Badge>
              <div className="flex gap-1.5">
                <Button variant="outline" size="sm" onClick={prev} disabled={step === 0}>
                  <ArrowLeft className="h-3.5 w-3.5" />
                </Button>
                <Button size="sm" onClick={next} className="gap-1.5">
                  {step === steps.length - 1 ? "Terminer" : "Suivant"}
                  {step < steps.length - 1 && <ArrowRight className="h-3.5 w-3.5" />}
                </Button>
              </div>
            </div>

            <div className="h-1 rounded-full bg-secondary overflow-hidden">
              <motion.div
                className="h-full bg-gold"
                initial={{ width: 0 }}
                animate={{ width: `${((step + 1) / steps.length) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
