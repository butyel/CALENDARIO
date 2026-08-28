import type { Metadata } from "next";
import HomeCalendar from "@/components/HomeCalendar";
import HomeExplorer from "@/components/HomeExplorer";
import HowItWorks from "@/components/HowItWorks";
import NotJustCalendar from "@/components/NotJustCalendar";
import AgencyCTA from "@/components/AgencyCTA";

export const metadata: Metadata = {
  title: "Radar de Datas — Encontre sua próxima oportunidade de conteúdo",
  description:
    "Calendário de datas comemorativas e feriados do Brasil com todas as oportunidades de conteúdo para o seu negócio. Explore por segmento e transforme cada data em campanha e vendas.",
};

export default function Home() {
  return (
    <>
      <section className="bg-gradient-to-b from-emerald-50/60 via-white to-white pb-10">
        <div className="mx-auto max-w-7xl px-4 pt-20 pb-6 sm:px-6 sm:pt-24 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl">
              Calendário de{" "}
              <span className="text-emerald-600">datas comemorativas</span>
            </h1>
            <p className="mt-4 text-base text-zinc-500 sm:text-lg">
              Todos os feriados e datas que importam para o seu negócio em
              2026, com ideias de conteúdo e campanha.
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-5xl">
            <HomeCalendar />
          </div>
        </div>
      </section>

      <section className="bg-white pb-4">
        <div className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              Encontre oportunidades para o seu{" "}
              <span className="text-emerald-600">segmento</span>
            </h2>
            <p className="mt-3 text-base text-zinc-500">
              Filtre por profissão, período e canal para ver quais datas geram
              mais resultado para você.
            </p>
          </div>
        </div>
        <HomeExplorer />
      </section>

      <HowItWorks />
      <NotJustCalendar />
      <AgencyCTA variant="inline" />
    </>
  );
}