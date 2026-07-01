import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        {/*
          Próximas seções entram aqui, na ordem definida pelo design system:
          <Services />
          <Testimonials />
          <CTA />
          <Contact />
        */}
      </main>
      <Footer />
    </>
  );
}
