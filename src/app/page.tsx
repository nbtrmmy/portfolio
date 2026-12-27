import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Playground } from "@/components/Playground";
import { SelectedWorks } from "@/components/SelectedWorks";

export default function Page() {
  return (
    <div className="mx-auto max-w-[1440px] border-line min-[1440px]:border-x">
      <Header />
      <main>
        <Hero />
        <SelectedWorks />
        <Playground />
      </main>
      <Footer />
    </div>
  );
}
