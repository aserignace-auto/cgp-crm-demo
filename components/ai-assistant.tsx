"use client";
import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, ArrowUp, Bot } from "lucide-react";
import { cn, formatEur } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { clients } from "@/lib/data/clients";
import { contrats } from "@/lib/data/contrats";
import { rdvs, rdvUpcoming } from "@/lib/data/rdv";
import { alertes } from "@/lib/data/alertes";
import { prospects } from "@/lib/data/pipeline";

interface AIAssistantProps {
  open: boolean;
  onClose: () => void;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  cards?: Array<{ titre: string; valeur: string; sub?: string }>;
}

const SUGGESTED_QUERIES = [
  "Quels clients dois-je relancer cette semaine ?",
  "Qui sont mes 3 plus gros clients ?",
  "Toutes les opportunités IA détectées",
  "Mes RDV de demain",
  "Quels KYC sont à renouveler ?",
  "Combien de commissions ce mois-ci ?",
];

function generateAnswer(query: string): ChatMessage {
  const q = query.toLowerCase();

  // Top clients
  if (q.includes("plus gros") || q.includes("top client") || q.includes("plus important")) {
    const top = [...clients].sort((a, b) => b.encours_total - a.encours_total).slice(0, 3);
    return {
      role: "assistant",
      content: `Voici vos 3 clients les plus importants en termes d'encours :`,
      cards: top.map((c) => ({
        titre: `${c.civilite} ${c.prenom} ${c.nom}`,
        valeur: formatEur(c.encours_total),
        sub: `${c.segment} · ${c.adresse.ville}`,
      })),
    };
  }

  // KYC
  if (q.includes("kyc")) {
    const kycRenew = clients.filter(
      (c) => c.conformite.kyc_statut === "À renouveler" || c.conformite.kyc_statut === "Expiré"
    );
    return {
      role: "assistant",
      content: `${kycRenew.length} client(s) ont leur KYC à renouveler. Action obligatoire pour rester conforme ACPR :`,
      cards: kycRenew.map((c) => ({
        titre: `${c.civilite} ${c.prenom} ${c.nom}`,
        valeur: c.conformite.kyc_statut,
        sub: `Validité jusqu'au ${new Date(c.conformite.kyc_date_echeance).toLocaleDateString("fr-FR")}`,
      })),
    };
  }

  // Opportunités
  if (q.includes("opportunit") || q.includes("ia détect")) {
    const opps = clients.flatMap((c) =>
      (c.opportunites ?? []).map((o) => ({
        titre: `${c.prenom} ${c.nom} — ${o.type}`,
        valeur: formatEur(o.gain_estime),
        sub: o.titre,
      }))
    );
    const total = opps.reduce(
      (sum, o) => sum + (parseInt(o.valeur.replace(/\s| |€/g, "")) || 0),
      0
    );
    return {
      role: "assistant",
      content: `J'ai détecté ${opps.length} opportunités sur vos clients, pour un gain estimé total de ${formatEur(
        total
      )}. Les plus prioritaires :`,
      cards: opps.slice(0, 6),
    };
  }

  // RDV demain / cette semaine
  if (q.includes("rdv") || q.includes("rendez")) {
    const upcoming = rdvUpcoming().slice(0, 5);
    return {
      role: "assistant",
      content: `Vos ${upcoming.length} prochains RDV :`,
      cards: upcoming.map((r) => {
        const c = clients.find((cl) => cl.id === r.client_id);
        return {
          titre: c ? `${c.prenom} ${c.nom}` : "—",
          valeur: new Date(r.date).toLocaleDateString("fr-FR", {
            weekday: "short",
            day: "2-digit",
            month: "short",
          }),
          sub: `${r.type} · ${r.lieu}`,
        };
      }),
    };
  }

  // Relances
  if (q.includes("relance") || q.includes("recontact")) {
    const aRelancer = clients.filter((c) => {
      const lastRDV = rdvs
        .filter((r) => r.client_id === c.id && r.statut === "Réalisé")
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
      if (!lastRDV) return false;
      const daysSince = Math.round(
        (Date.now() - new Date(lastRDV.date).getTime()) / (1000 * 60 * 60 * 24)
      );
      return daysSince > 90;
    });
    return {
      role: "assistant",
      content: `${aRelancer.length} clients n'ont pas eu de point depuis +90 jours. Je vous suggère de les contacter en priorité :`,
      cards: aRelancer.slice(0, 5).map((c) => ({
        titre: `${c.prenom} ${c.nom}`,
        valeur: formatEur(c.encours_total),
        sub: c.segment,
      })),
    };
  }

  // Commissions
  if (q.includes("commission") || q.includes("rétrocession") || q.includes("retrocession")) {
    const totalAnn = clients.reduce((s, c) => s + c.retrocessions_annuelles, 0);
    const mois = Math.round(totalAnn / 12);
    return {
      role: "assistant",
      content: `**Commissions totales :**\n\n• Annuel cabinet : ${formatEur(
        totalAnn
      )}\n• Moyenne mensuelle : ${formatEur(mois)}\n• Top contributeur : Henri Vauthier (${formatEur(
        31200
      )}/an)`,
    };
  }

  // Encours / total
  if (q.includes("encours") || q.includes("total cabinet")) {
    const total = clients.reduce((s, c) => s + c.encours_total, 0);
    const moyenne = Math.round(total / clients.length);
    return {
      role: "assistant",
      content: `**Encours total cabinet : ${formatEur(total)}**\n\n• ${clients.length} clients actifs\n• Encours moyen / client : ${formatEur(
        moyenne
      )}\n• ${contrats.length} contrats sous gestion`,
    };
  }

  // Pipeline
  if (q.includes("pipeline") || q.includes("prospect")) {
    const total = prospects.reduce((s, p) => s + (p.encours_estime ?? 0), 0);
    return {
      role: "assistant",
      content: `**Pipeline commercial :**\n\n• ${prospects.length} prospects actifs\n• Encours pipeline estimé : ${formatEur(
        total
      )}\n• En signature : ${prospects.filter((p) => p.stage === "Signature").length}\n\nLes prospects les plus avancés sont en phase Signature avec une valeur cumulée de ${formatEur(
        prospects.filter((p) => p.stage === "Signature").reduce((s, p) => s + (p.encours_estime ?? 0), 0)
      )}.`,
    };
  }

  // Alertes
  if (q.includes("alerte") || q.includes("urgent")) {
    const haute = alertes.filter((a) => a.priorite === "Haute").length;
    return {
      role: "assistant",
      content: `**${alertes.length} alertes ouvertes** dont **${haute} en priorité haute**. Les sujets les plus urgents :`,
      cards: alertes
        .filter((a) => a.priorite === "Haute")
        .slice(0, 5)
        .map((a) => ({
          titre: a.client_nom ?? "Cabinet",
          valeur: a.type,
          sub: a.titre,
        })),
    };
  }

  // Rapport adéquation
  if (q.includes("rapport") || q.includes("génère") || q.includes("genere")) {
    return {
      role: "assistant",
      content: `Je peux générer instantanément les documents suivants pour n'importe quel client :\n\n• **Rapport d'adéquation MIF2** (préretrouvé depuis le profil + objectifs + horizon)\n• **DER** (Document d'Entrée en Relation)\n• **Note de conseil personnalisée**\n• **Synthèse trimestrielle** (avec graphiques)\n\nCliquez sur un client puis sur "Générer document IA" pour le voir en action.`,
    };
  }

  // Default
  return {
    role: "assistant",
    content: `Je suis votre copilote patrimonial. Je peux vous aider sur :\n\n• **Analyser** vos clients (encours, performance, conformité)\n• **Détecter** des opportunités fiscales et patrimoniales\n• **Générer** des documents (rapport d'adéquation, DER, synthèses)\n• **Préparer** vos RDV et organiser vos relances\n• **Simuler** des stratégies (donation, démembrement, IFI)\n\nEssayez l'une des suggestions ci-dessous ou demandez ce que vous voulez.`,
  };
}

export function AIAssistant({ open, onClose }: AIAssistantProps) {
  const [messages, setMessages] = React.useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Bonjour Étienne 👋\n\nJe suis votre **assistant IA patrimonial**. J'ai analysé vos 15 clients et détecté **18 opportunités** représentant un potentiel de **820 K€** d'optimisation. Que voulez-vous explorer ?",
    },
  ]);
  const [input, setInput] = React.useState("");
  const [thinking, setThinking] = React.useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking]);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [...prev, { role: "user", content: trimmed }]);
    setInput("");
    setThinking(true);
    setTimeout(() => {
      setMessages((prev) => [...prev, generateAnswer(trimmed)]);
      setThinking(false);
    }, 700 + Math.random() * 600);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed right-0 top-0 z-50 h-screen w-full max-w-md flex flex-col bg-card border-l border-border shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 h-16 border-b border-border bg-gradient-to-r from-slate-900 to-slate-800 dark:from-slate-950 dark:to-slate-900 text-white">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-md bg-gold/20 flex items-center justify-center">
                  <Sparkles className="h-4 w-4 text-gold" />
                </div>
                <div className="leading-tight">
                  <div className="text-sm font-semibold">Assistant IA Patrimoine</div>
                  <div className="text-[10px] text-white/60 uppercase tracking-wider">
                    Copilote conseiller
                  </div>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="text-white/80 hover:text-white hover:bg-white/10" onClick={onClose}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((m, i) => (
                <Bubble key={i} message={m} />
              ))}
              {thinking && (
                <div className="flex items-start gap-2 max-w-[85%]">
                  <div className="h-7 w-7 rounded-full bg-gold/20 flex items-center justify-center shrink-0">
                    <Bot className="h-3.5 w-3.5 text-gold" />
                  </div>
                  <div className="rounded-2xl rounded-tl-sm bg-secondary px-4 py-2.5 flex gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-foreground/60 animate-pulse" />
                    <span className="h-1.5 w-1.5 rounded-full bg-foreground/60 animate-pulse" style={{ animationDelay: "0.15s" }} />
                    <span className="h-1.5 w-1.5 rounded-full bg-foreground/60 animate-pulse" style={{ animationDelay: "0.3s" }} />
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-border p-3 space-y-3 bg-card">
              {messages.length <= 2 && (
                <div className="flex flex-wrap gap-1.5">
                  {SUGGESTED_QUERIES.slice(0, 4).map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="text-[11px] rounded-full border border-border px-2.5 py-1 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  send(input);
                }}
                className="relative"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Posez votre question patrimoniale…"
                  className="w-full h-11 rounded-xl border border-input bg-background pl-4 pr-11 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="absolute right-1.5 top-1.5 h-8 w-8 rounded-lg bg-foreground text-background flex items-center justify-center disabled:opacity-30 transition-opacity"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
              </form>
              <div className="text-[10px] text-muted-foreground text-center">
                Démo : réponses contextualisées sur vos vraies données CRM (15 clients, 50 contrats).
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function Bubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";
  return (
    <div className={cn("flex items-start gap-2 max-w-[90%]", isUser && "ml-auto flex-row-reverse")}>
      {!isUser && (
        <div className="h-7 w-7 rounded-full bg-gold/20 flex items-center justify-center shrink-0">
          <Bot className="h-3.5 w-3.5 text-gold" />
        </div>
      )}
      <div
        className={cn(
          "rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
          isUser ? "bg-foreground text-background rounded-tr-sm" : "bg-secondary rounded-tl-sm"
        )}
      >
        <Markdown text={message.content} />
        {message.cards && message.cards.length > 0 && (
          <div className="mt-3 space-y-1.5">
            {message.cards.map((card, i) => (
              <div key={i} className="flex items-center justify-between gap-3 rounded-lg bg-background/80 dark:bg-background/40 px-3 py-2 border border-border">
                <div className="min-w-0">
                  <div className="text-xs font-medium truncate">{card.titre}</div>
                  {card.sub && (
                    <div className="text-[10px] text-muted-foreground truncate mt-0.5">
                      {card.sub}
                    </div>
                  )}
                </div>
                <Badge variant="gold" className="shrink-0 font-semibold">
                  {card.valeur}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Markdown({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <div className="space-y-1.5">
      {lines.map((line, i) => {
        if (!line.trim()) return <div key={i} className="h-1.5" />;
        // Bold parsing
        const parts = line.split(/(\*\*[^*]+\*\*)/g);
        return (
          <div key={i}>
            {parts.map((p, j) =>
              p.startsWith("**") && p.endsWith("**") ? (
                <strong key={j}>{p.slice(2, -2)}</strong>
              ) : (
                <span key={j}>{p}</span>
              )
            )}
          </div>
        );
      })}
    </div>
  );
}
