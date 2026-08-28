import CalendarView from "@/components/CalendarView";
import { dates } from "@/lib/dates";

export async function getYear2026(): Promise<{ year: number; dates: typeof dates }> {
  return { year: 2026, dates };
}

export default async function CalendarioPage() {
  const { year } = await getYear2026();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          Calendário de Marketing {year}
        </h1>
        <p className="mt-3 text-base text-zinc-500">
          Tenha a visão completa de todas as datas comemorativas, comerciais e
          feriados do ano. Clique em uma data para ver os detalhes e ideias de
          conteúdo.
        </p>

        <div className="mt-8 grid gap-6">
          {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => (
            <CalendarView
              key={month}
              dates={dates}
              month={month}
              year={year}
              segmentId={null}
            />
          ))}
        </div>
      </div>
    </div>
  );
}