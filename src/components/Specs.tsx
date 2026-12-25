import type { ReactNode } from "react";
import { baths, beds } from "../lib/format";
import { BathtubIcon, BedIcon, BlueprintIcon } from "./icons";

const Spec = ({ icon, children }: { icon: ReactNode; children: ReactNode }) => (
  <li className="flex items-center gap-2 text-sm leading-none">
    {icon}
    {children}
  </li>
);

export const Specs = ({ bed, bath, size, className = "text-mist" }: { bed: number; bath: number; size: number; className?: string }) => (
  <ul className={`flex flex-wrap gap-x-6 gap-y-2 ${className}`}>
    <Spec icon={<BedIcon />}>{beds(bed)}</Spec>
    <Spec icon={<BathtubIcon />}>{baths(bath)}</Spec>
    <Spec icon={<BlueprintIcon />}>{size} m²</Spec>
  </ul>
);
