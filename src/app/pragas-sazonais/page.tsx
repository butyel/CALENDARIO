import type { Metadata } from "next";
import {
  pragasUrbanas,
  ESTACOES,
  mesesDePico,
  mesesDeAlta,
} from "@/lib/pragasUrbanas";
import { MONTH_NAMES_SHORT } from "@/lib/types";

export const metadata: Metadata = {
  title: "Calendário Sazonal de Pragas Urbanas",
  description:
    "Calendário sazonal de pragas urbanas: saiba quando baratas, mosquitos, cupins, ratos, escorpiões e outras pragas estão mais ativas em cada estação e previna infestações.",
};

const intensityColor = [
  "bg-zinc-100 text-zinc-400",
  "bg-amber-100 text-amber-700",
  "bg-orange-300 text-orange-900",
  "bg-red-500 text-white",
];

const seasonStyles = [
  {
    band: "bg-amber-50 text-amber-800 border-amber-200",
    chip: "bg-amber-100 text-amber-800",
    dot: "bg-amber-500",
  },
  {
    band: "bg-orange-50 text-orange-800 border-orange-200",
    chip: "bg-orange-100 text-orange-800",
    dot: "bg-orange-500",
  },
  {
    band: "bg-sky-50 text-sky-800 border-sky-200",
    chip: "bg-sky-100 text-sky-800",
    dot: "bg-sky-500",
  },
  {
    band: "bg-emerald-50 text-emerald-800 border-emerald-200",
    chip: "bg-emerald-100 text-emerald-800",
    dot: "bg-emerald-500",
  },
];

const grupoLabels: Record<string, string> = {
  inseto: "Inseto",
  roedor: "Roedor",
  aracnideo: "Aracnídeo",
  ave: "Ave",
  mamifero: "Mamífero",
};

function topPragas(seasonMonths: number[]) {
  return pragasUrbanas
    .map((praga) => ({
      praga,
      score: Math.max(...seasonMonths.map((m) => praga.intensidade[m - 1])),
    }))
    .filter((item) => item.score >= 2)
    .sort((a, b) => b.score - a.score);
}

export default function PragasSazonaisPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-20 pb-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          Controle de pragas
        </span>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          Calendário Sazonal de Pragas Urbanas
        </h1>
        <p className="mt-3 text-base text-zinc-500 sm:text-lg">
          Quando cada praga urbana fica mais ativa no Brasil? Acompanhe a
          sazonalidade de baratas, mosquitos, cupins, ratos, escorpiões e
          outras pragas, estação a estação, e previna infestações antes do
          pico.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-zinc-500">
          {[["1", "Atividade comum"], ["2", "Alta atividade"], ["3", "Pico / alerta"]].map(
            ([nivel, label]) => (
              <span key={nivel} className="inline-flex items-center gap-1.5">
                <span
                  className={`inline-block h-3 w-3 rounded-sm ${
                    intensityColor[Number(nivel)]
                  }`}
                />
                {label}
              </span>
            ),
          )}
          <span className="text-zinc-400">
            * estações aproximadas por trimestre; o clima local altera a
            intensidade.
          </span>
        </div>
      </div>

      <section className="mx-auto mt-10 max-w-5xl rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm sm:p-6">
        <h2 className="text-xl font-bold tracking-tight text-zinc-900">
          Matriz sazonal de pragas
        </h2>
        <p className="mt-1 text-sm text-zinc-500">
          Calendário por estações com o nível de atividade de cada praga mês a
          mês.
        </p>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-center text-xs">
            <thead>
              <tr>
                <th className="w-44 p-0" />
                {ESTACOES.map((estacao, idx) => (
                  <th
                    key={estacao.nome}
                    colSpan={3}
                    className={`border border-zinc-200 px-2 py-2 text-[11px] font-bold uppercase tracking-wide ${seasonStyles[idx].band}`}
                  >
                    {estacao.nome}
                  </th>
                ))}
              </tr>
              <tr>
                <th className="w-44" />
                {MONTH_NAMES_SHORT.map((m, idx) => (
                  <th
                    key={m}
                    className={`border border-zinc-200 px-0 py-1.5 font-medium ${
                      idx < 3
                        ? "border-amber-200 bg-amber-50/50 text-amber-700"
                        : idx < 6
                          ? "border-orange-200 bg-orange-50/50 text-orange-700"
                          : idx < 9
                            ? "border-sky-200 bg-sky-50/50 text-sky-700"
                            : "border-emerald-200 bg-emerald-50/50 text-emerald-700"
                    }`}
                  >
                    {m}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pragasUrbanas.map((praga) => (
                <tr key={praga.id}>
                  <td className="border border-zinc-200 px-3 py-2 text-left">
                    <span className="font-semibold text-zinc-800">
                      {praga.nome}
                    </span>
                    <span className="ml-1.5 rounded bg-zinc-100 px-1.5 py-0.5 text-[10px] font-medium text-zinc-500">
                      {grupoLabels[praga.grupo]}
                    </span>
                  </td>
                  {praga.intensidade.map((nivel, idx) => (
                    <td
                      key={idx}
                      className={`border border-zinc-200 px-0 py-2 text-xs font-bold ${intensityColor[nivel]}`}
                      title={`${praga.nome} — ${MONTH_NAMES_SHORT[idx]}: nível ${nivel}`}
                    >
                      {nivel >= 2 ? nivel : ""}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2">
        {ESTACOES.map((estacao, idx) => {
          const style = seasonStyles[idx];
          return (
            <div
              key={estacao.nome}
              className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${style.dot}`} />
                <h3 className="text-lg font-bold text-zinc-900">
                  {estacao.nome}
                </h3>
                <span
                  className={`ml-auto rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${style.chip}`}
                >
                  {estacao.meses
                    .map((m) => MONTH_NAMES_SHORT[m - 1])
                    .join(" – ")}
                </span>
              </div>
              <p className="mt-1 text-xs text-zinc-400">
                Pragas com maior atividade nesta estação
              </p>
              <ul className="mt-3 space-y-2">
                {topPragas(estacao.meses).map(({ praga, score }) => (
                  <li
                    key={praga.id}
                    className="flex items-center justify-between rounded-lg bg-zinc-50 px-3 py-2"
                  >
                    <span className="text-sm font-medium text-zinc-700">
                      {praga.nome}
                    </span>
                    <span className="flex items-center gap-0.5">
                      {[1, 2, 3].map((n) => (
                        <span
                          key={n}
                          className={`h-2 w-2 rounded-full ${
                            score >= n ? "bg-red-500" : "bg-zinc-200"
                          }`}
                        />
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </section>

      <section className="mx-auto mt-12 max-w-5xl">
        <h2 className="text-xl font-bold tracking-tight text-zinc-900">
          Guia rápido por praga
        </h2>
        <p className="mt-1 text-sm text-zinc-500">
          Onde ficam, quando atacam e o que vigiar em cada período.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {pragasUrbanas.map((praga) => {
            const pico = mesesDePico(praga, 3);
            const alta = mesesDeAlta(praga, 2);
            return (
              <article
                key={praga.id}
                className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-zinc-900">
                      {praga.nome}
                    </h3>
                    {praga.nomeCientifico && (
                      <p className="mt-0.5 text-xs italic text-zinc-400">
                        {praga.nomeCientifico}
                      </p>
                    )}
                  </div>
                  <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-600">
                    {grupoLabels[praga.grupo]}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                  {praga.descricao}
                </p>

                <div className="mt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-400">
                    Atividade no ano
                  </p>
                  <div className="mt-1.5 grid grid-cols-12 gap-0.5">
                    {praga.intensidade.map((nivel, idx) => (
                      <span
                        key={idx}
                        className={`h-5 rounded-sm ${intensityColor[nivel]}`}
                        title={`${MONTH_NAMES_SHORT[idx]}: nível ${nivel}`}
                      />
                    ))}
                  </div>
                  <div className="mt-1 grid grid-cols-12 gap-0.5 text-center text-[9px] font-medium text-zinc-400">
                    {MONTH_NAMES_SHORT.map((m) => (
                      <span key={m}>{m[0]}</span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {alta.length > 0 && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-red-600">
                      Pico:{" "}
                      {pico.length > 0
                        ? pico.map((m) => MONTH_NAMES_SHORT[m - 1]).join(", ")
                        : alta
                            .slice(0, 4)
                            .map((m) => MONTH_NAMES_SHORT[m - 1])
                            .join(", ")}
                      {pico.length === 0 && alta.length > 4 && " +"}
                    </span>
                  )}
                  {alta.length > 4 && pico.length === 0 && (
                    <span className="text-[11px] text-zinc-400">
                      +{alta.length - 4} meses
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}