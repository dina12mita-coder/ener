import SlideLayout from "./SlideLayout";
import AnimatedText from "./AnimatedText";
import InfoCard from "./InfoCard";
import ImageCard from "./ImageCard";
import { AlertTriangle, Home, DollarSign, Users } from "lucide-react";

const SlideProblem = () => (
  <SlideLayout>
    <div className="flex flex-col md:flex-row gap-12 max-w-7xl w-full items-center">
      <div className="flex-1 space-y-6">
        <AnimatedText>
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground leading-tight">
            El problema <br />
            <span className="text-primary">energético actual</span>
          </h2>
        </AnimatedText>

        <AnimatedText delay={0.2}>
          <div className="space-y-4">
            <p className="text-lg text-muted-foreground leading-relaxed">
              La transición energética representa el cambio global hacia fuentes de energía sostenibles y limpias.
              Aunque el interés en invertir en energías renovables es mayor que nunca, existen barreras estructurales
              que impiden que la mayoría de las personas puedan participar activamente en esta evolución.
            </p>
          </div>
        </AnimatedText>

        <div className="grid grid-cols-1 gap-4 w-full">
          <InfoCard
            icon={<DollarSign />}
            title="Alto costo inicial"
            description="La infraestructura solar (paneles, inversores y montaje) requiere una inversión de capital muy elevada que muchos no pueden asumir. Además, el retorno de esta inversión suele materializarse solo a mediano o largo plazo."
            delay={0.3}
            className="w-full"
          />
          <InfoCard
            icon={<Home />}
            title="Falta de espacio"
            description="Muchos usuarios viven en apartamentos, propiedades arrendadas o espacios sin techos adecuados por orientación o estructura, lo que hace técnicamente imposible la instalación de soluciones solares individuales."
            delay={0.5}
            className="w-full"
          />
          <InfoCard
            icon={<Users />}
            title="Acceso limitado a proyectos energéticos"
            description="Los grandes proyectos de generación están reservados para corporaciones o grandes inversionistas. Las personas comunes quedan excluidas de las oportunidades de inversión en la democratización energética."
            delay={0.7}
            className="w-full"
          />
        </div>
      </div>

      <div className="flex-1 w-full h-[400px] md:h-full min-h-[500px]">
        <ImageCard
          src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=1000"
          alt="Paneles Solares"
          label="Transición Energética"
          delay={0.6}
          className="w-full h-full"
        />
      </div>
    </div>

    <AnimatedText delay={0.9} className="mt-8 w-full flex justify-center">
      <div className="flex items-center gap-4 bg-primary text-primary-foreground px-8 py-4 rounded-2xl shadow-elevated border border-primary/20 max-w-3xl">
        <AlertTriangle size={28} className="text-primary-foreground shrink-0" />
        <p className="font-bold text-lg md:text-xl text-center italic leading-tight">
          “La transición energética no solo depende de la tecnología, sino de democratizar el acceso a la inversión en energía limpia.”
        </p>
      </div>
    </AnimatedText>
  </SlideLayout>
);

export default SlideProblem;


