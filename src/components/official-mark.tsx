import Image from "next/image";
import { MapPin } from "lucide-react";
import { getAxisBrand, type OfficialBrandAsset } from "@/content/brands";

export function OfficialMark({
  asset,
  decorative = false,
  className,
  preload = false,
}: {
  asset: OfficialBrandAsset;
  decorative?: boolean;
  className?: string;
  preload?: boolean;
}) {
  return (
    <Image
      src={asset.src}
      width={asset.width}
      height={asset.height}
      alt={decorative ? "" : asset.alt}
      aria-hidden={decorative || undefined}
      className={className}
      preload={preload}
    />
  );
}

// Ícone de eixo padronizado: mesmo arquivo no menu, na home e no topo de cada página de eixo.
export function AxisMark({ axisId, className = "axis-official-mark" }: { axisId: string; className?: string }) {
  if (axisId === "regiao-tocantina") return <MapPin className={className} aria-hidden="true" strokeWidth={1.6} />;
  const brand = getAxisBrand(axisId);
  return brand ? (
    <OfficialMark
      asset={brand.icon}
      decorative
      className={className}
    />
  ) : null;
}
