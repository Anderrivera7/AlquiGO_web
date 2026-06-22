import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/SectionHeader";
import { REGISTRO_PRESTADOR_PATH } from "@/lib/constants";

const benefits = [
  "Publicación gratuita",
  "Pagos seguros",
  "Gestión sencilla",
];

export function ProviderCTA() {
  return (
    <Section id="prestadores" background="white">
      <div className="mx-auto max-w-2xl rounded-xl border border-gray-border bg-turquoise-light p-8 text-center sm:p-10">
        <h2 className="text-2xl font-bold text-gray-heading sm:text-3xl">
          ¿Tienes productos sin usar?
        </h2>
        <p className="mt-3 text-gray-text">
          Regístrate como prestador en Lima y genera ingresos alquilando tus
          artículos.
        </p>
        <ul className="mt-6 flex flex-wrap justify-center gap-4" role="list">
          {benefits.map((item) => (
            <li key={item} className="flex items-center gap-2 text-sm font-medium text-gray-heading">
              <Check className="h-4 w-4 text-turquoise" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Button variant="primary" size="lg" href={REGISTRO_PRESTADOR_PATH}>
            Registrarme como prestador
          </Button>
        </div>
      </div>
    </Section>
  );
}
