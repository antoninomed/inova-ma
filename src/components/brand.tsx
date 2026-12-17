import Link from "next/link";
import { officialBrands } from "@/content/brands";
import { OfficialMark } from "./official-mark";

export function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link
      href="/#inicio"
      className={`brand${footer ? " brand-footer" : ""}`}
      aria-label="Inova Maranhão — início"
    >
      <OfficialMark asset={officialBrands.inova} preload={!footer} />
    </Link>
  );
}
