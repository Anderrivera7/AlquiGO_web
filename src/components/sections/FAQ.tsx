"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/SectionHeader";
import { FAQ_ITEMS } from "@/lib/constants";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section id="faq" background="gray">
      <SectionHeader title="Preguntas frecuentes" />

      <div className="mx-auto max-w-2xl space-y-2">
        {FAQ_ITEMS.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={item.question}
              className="overflow-hidden rounded-xl border border-gray-border bg-white"
            >
              <button
                type="button"
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
              >
                <span className="font-medium text-gray-heading">{item.question}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-turquoise transition-transform ${isOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <p className="border-t border-gray-border px-5 pb-4 pt-2 text-sm leading-relaxed text-gray-text">
                  {item.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </Section>
  );
}
