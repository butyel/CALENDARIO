import type { Metadata } from "next";
import HomeExplorer from "@/components/HomeExplorer";
import HowItWorks from "@/components/HowItWorks";
import NotJustCalendar from "@/components/NotJustCalendar";
import AgencyCTA from "@/components/AgencyCTA";

export const metadata: Metadata = {
  title: "Radar de Datas — Encontre sua próxima oportunidade de conteúdo",
  description:
    "Descubra datas comemorativas, comerciais e sazonais que realmente fazem sentido para o seu negócio e transforme cada oportunidade em conteúdo, campanha e vendas.",
};

export default function Home() {
  return (
    <>
      <section className="bg-gradient-to-b from-emerald-50/60 via-white to-white pb-8">
        <div className="mx-auto max-w-7xl px-4 pt-20 pb-12 sm:px-6 sm:pt-24 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl">
              Encontre sua próxima oportunidade de{" "}
              <span className="text-emerald-600">conteúdo.</span>
            </h1>
            <p className="mt-4 text-base text-zinc-500 sm:text-lg">
              Descubra quais datas realmente importam para o seu negócio.
            </p>
          </div>
          <HomeExplorer />
        </div>
      </section>

      <HowItWorks />
      <NotJustCalendar />
      <AgencyCTA variant="inline" />
    </>
  );
}