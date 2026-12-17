import { panorama } from "./panorama";

export type ImpactMetric = {
  id: string;
  label: string;
  value: number;
  icon: "municipalities" | "impacts" | "actions" | "axes" | "workshops" | "training";
};

// Totais consolidados do panorama oficial, sem somar os balanços de cada eixo
// ou ambiente. O preenchimento das páginas não interfere nestes resultados.
export const impact = {
  period: panorama.period,
  metrics: [
    { id: "direct-impacts", label: "Impactos diretos", value: panorama.totals.directImpacts, icon: "impacts" },
    { id: "actions", label: "Ações realizadas", value: panorama.totals.actions, icon: "actions" },
    { id: "municipalities", label: "Municípios alcançados", value: panorama.totals.municipalities, icon: "municipalities" },
    { id: "strategic-axes", label: "Eixos estratégicos", value: panorama.totals.axes, icon: "axes" },
    { id: "training-actions", label: "Ações de formação", value: panorama.trainingActions, icon: "training" },
    { id: "workshops", label: "Oficinas e aulas", value: panorama.actionTypes[0].value, icon: "workshops" },
  ] satisfies ImpactMetric[],
};
