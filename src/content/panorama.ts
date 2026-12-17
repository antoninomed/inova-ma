import data from "./datasecti.json";
import { axes } from "./site";
const stats = data.overall;
const firstYear = stats.annual[0];
const lastYear = stats.annual[stats.annual.length - 1];
// DATASECTI tem prioridade sobre o catálogo. Conforme orientação do usuário,
// o panorama soma os registros de todas as abas, incluindo ações compartilhadas.
export const panorama = {
  period: data.period,
  totals: { actions: stats.actions, directImpacts: stats.directImpacts, axes: axes.length, municipalities: stats.municipalities, interiorMunicipalities: stats.municipalities - 1, stateMunicipalities: 217 },
  coveragePercent: Math.round(stats.municipalities / 217 * 1000) / 10,
  actionsGrowthPercent: Math.round((lastYear.actions / firstYear.actions - 1) * 1000) / 10,
  trainingActions: stats.trainingActions,
  workshopSharePercent: Math.round(stats.actionTypes[0].value / stats.actions * 1000) / 10,
  annual: stats.annual,
  peakYear: stats.annual.reduce((peak, year) => year.actions > peak.actions ? year : peak),
  actionTypes: stats.actionTypes,
};
