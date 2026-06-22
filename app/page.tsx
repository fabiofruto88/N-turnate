import { Cobertura } from "@/components/portgate/cobertura";
import { CtaFinal } from "@/components/portgate/cta-final";
import { DemoModalProvider } from "@/components/portgate/demo-modal";
import { Estadisticas } from "@/components/portgate/estadisticas";
import { Flujo } from "@/components/portgate/flujo";
import { Footer } from "@/components/portgate/footer";
import { Hero } from "@/components/portgate/hero";
import { Navbar } from "@/components/portgate/navbar";
import { ParaQuien } from "@/components/portgate/para-quien";
import { Problema } from "@/components/portgate/problema";

export default function Page() {
  return (
    <DemoModalProvider>
      <Navbar />
      <main>
        <Hero />
        <Problema />
        <Flujo />
        <Estadisticas />
        <ParaQuien />
        <Cobertura />
        <CtaFinal />
      </main>
      <Footer />
    </DemoModalProvider>
  );
}
