import {
  Wrench,
  Laptop,
  Camera,
  PartyPopper,
  Bike,
  Home,
  Car,
  HardHat,
} from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/SectionHeader";
import { CATEGORIES } from "@/lib/constants";

const iconMap = {
  wrench: Wrench,
  laptop: Laptop,
  camera: Camera,
  "party-popper": PartyPopper,
  bike: Bike,
  home: Home,
  car: Car,
  "hard-hat": HardHat,
};

export function CategoriesSection() {
  return (
    <Section id="categorias" background="gray">
      <SectionHeader
        title="Categorías en Lima"
        subtitle="Productos disponibles para alquilar en tu ciudad."
      />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {CATEGORIES.map((category) => {
          const Icon = iconMap[category.icon];
          return (
            <div
              key={category.name}
              className="flex flex-col items-center rounded-xl border border-gray-border bg-white p-5 text-center"
            >
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-turquoise-light">
                <Icon className="h-5 w-5 text-turquoise" aria-hidden="true" />
              </div>
              <span className="text-sm font-semibold text-gray-heading">
                {category.name}
              </span>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
