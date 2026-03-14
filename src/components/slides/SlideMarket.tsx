import SlideLayout from "./SlideLayout";
import AnimatedText from "./AnimatedText";
import InfoCard from "./InfoCard";
import ImageCard from "./ImageCard";
import { TrendingUp, MapPin, Building } from "lucide-react";

const SlideMarket = () => {
  const logos = [
    "https://storage.googleapis.com/unergy-landing/allies/ventures.svg",
    "https://storage.googleapis.com/unergy-landing/allies/rutan.svg",
    "https://storage.googleapis.com/unergy-landing/allies/impactamos.svg",
    "https://storage.googleapis.com/unergy-landing/allies/impulsa.svg",
    "https://storage.googleapis.com/unergy-landing/allies/impacthub.svg",
  ];

  return (
    <SlideLayout>
      <div className="flex flex-col h-full w-full max-w-7xl mx-auto">
        <AnimatedText>
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-8">
            Mercado y <span className="text-primary">Clientes Objetivo</span>
          </h2>
        </AnimatedText>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center flex-1 min-h-0">
          <div className="grid grid-cols-1 gap-3 order-2 lg:order-1">
            <InfoCard
              icon={<TrendingUp />}
              title="Inversionistas"
              description="Personas interesadas en invertir en proyectos sostenibles que generen impacto ambiental positivo y retornos financieros. A través de la plataforma de Unergy pueden financiar proyectos de energía solar y participar en la generación de energía renovable, obteniendo rentabilidad estable mientras contribuyen a la transición energética."
              delay={0.3}
              className="p-4"
            />
            <InfoCard
              icon={<MapPin />}
              title="Propietarios de Terrenos"
              description="Dueños de terrenos rurales que tienen la oportunidad de transformar sus tierras en mini granjas solares. Unergy utiliza estos espacios para desarrollar infraestructura energética que abastece a empresas con energía limpia y renovable."
              delay={0.5}
              className="p-4"
            />
            <InfoCard
              icon={<Building />}
              title="Empresas (B2B)"
              description="Empresas con alto consumo energético que buscan reducir costos eléctricos y disminuir su huella de carbono mediante contratos de suministro de energía solar, logrando eficiencia y sostenibilidad operacional."
              delay={0.7}
              className="p-4"
            />
          </div>

          <div className="w-full h-[250px] lg:h-[350px] order-1 lg:order-2">
            <ImageCard
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800"
              alt="Mercado de Energía"
              label="Ecosistema Unergy"
              delay={0.4}
              className="w-full h-full"
            />
          </div>
        </div>

        {/* Marquee Section */}
        <div className="mt-6 text-center overflow-hidden">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
            Quienes han impulsado nuestro propósito:
          </p>
          <div className="relative flex overflow-x-hidden group">
            <div className="flex items-center space-x-16 animate-marquee py-2 whitespace-nowrap">
              {[...logos, ...logos, ...logos].map((logo, i) => (
                <img
                  key={i}
                  src={logo}
                  alt="Company Logo"
                  className="h-8 md:h-10 w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                />
              ))}
            </div>
            {/* Gradient masks for smooth fade in/out */}
            <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-background to-transparent z-10"></div>
            <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-background to-transparent z-10"></div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};

export default SlideMarket;

