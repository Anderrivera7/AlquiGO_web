"use client";

import { Search, Calendar, Package, Star } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/SectionHeader";
import { HOW_IT_WORKS_STEPS } from "@/lib/constants";

const iconMap = {
  search: Search,
  calendar: Calendar,
  package: Package,
  star: Star,
};

export function HowItWorks() {
  return (
    <Section id="como-funciona" background="white">
      <SectionHeader
        title="¿Cómo funciona?"
        subtitle="Cuatro pasos para alquilar en Lima."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {HOW_IT_WORKS_STEPS.map((step) => {
          const Icon = iconMap[step.icon];
          return (
            <div
              key={step.step}
              className="rounded-xl border border-gray-border p-5"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-turquoise-light">
                <Icon className="h-5 w-5 text-turquoise" aria-hidden="true" />
              </div>
              <p className="text-xs font-bold text-turquoise">Paso {step.step}</p>
              <h3 className="mt-1 font-bold text-gray-heading">{step.title}</h3>
              <p className="mt-1 text-sm text-gray-text">{step.description}</p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
