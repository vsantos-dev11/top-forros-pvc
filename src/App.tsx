import { useRef, useState } from 'react';
import { LogoDefs } from './components/ui/Logo';
import { Header } from './components/sections/Header';
import { Hero } from './components/sections/Hero';
import { Diferenciais } from './components/sections/Diferenciais';
import { Servicos } from './components/sections/Servicos';
import { Comparativo } from './components/sections/Comparativo';
import { Projetos, Lightbox } from './components/sections/Projetos';
import { Depoimentos } from './components/sections/Depoimentos';
import { Sobre } from './components/sections/Sobre';
import { Faq } from './components/sections/Faq';
import { Cta } from './components/sections/Cta';
import { Footer } from './components/sections/Footer';
import { WhatsAppFloat } from './components/ui/WhatsAppFloat';
import { useReveal } from './hooks/useReveal';

export default function App() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const ctaRef = useRef<HTMLElement>(null);
  useReveal();

  return (
    <>
      <LogoDefs />
      <Header />
      <main style={{ paddingTop: 72 }}>
        <Hero />
        <Diferenciais />
        <Servicos onOpenProject={setLightbox} />
        <Comparativo />
        <Projetos onOpen={setLightbox} />
        <Depoimentos />
        <Sobre />
        <Faq />
        <Cta ref={ctaRef} />
      </main>
      <Footer />
      <WhatsAppFloat hideWhen={ctaRef} />
      <Lightbox index={lightbox} onClose={() => setLightbox(null)} onChange={setLightbox} />
    </>
  );
}
