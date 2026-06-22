import { Button } from "@/components/ui/Button";
import { REGISTRO_PRESTADOR_PATH } from "@/lib/constants";

export function SimpleHero() {
  return (
    <section id="inicio" className="border-b border-gray-border bg-white">
      <div className="container-wide section-padding">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-medium text-turquoise">Lima, Perú</p>
          <h1 className="text-3xl font-bold leading-tight text-gray-heading sm:text-4xl lg:text-5xl">
            Alquila lo que necesitas.
            <span className="text-turquoise"> Gana con lo que no usas.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-gray-text">
            Herramientas, tecnología, equipos y más — alquiler temporal seguro
            entre personas en Lima.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button variant="primary" size="lg" href="#categorias">
              Ver categorías
            </Button>
            <Button variant="outline" size="lg" href={REGISTRO_PRESTADOR_PATH}>
              Registrarme como prestador
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
