import importedPhotos from "./action-photos.json";
import type { GalleryPhoto } from "./gallery-types";

export type ActionPhoto = GalleryPhoto & {
  sourceRow: number;
  sourceRows: number[];
  sourceAxis: string;
  actionTitle: string;
  width: number;
  height: number;
};

export const actionPhotos: Record<string, readonly ActionPhoto[]> = importedPhotos;

export function getActionPhotos(axisId: string): readonly ActionPhoto[] {
  return actionPhotos[axisId] ?? [];
}
