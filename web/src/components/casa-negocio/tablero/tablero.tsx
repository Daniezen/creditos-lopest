import {
  cnStateRecipes,
  cnTableroRecipes as r,
} from "@/design-system/recipes/casa-negocio";

import type {
  AccountBalance,
  Envelope,
  EquationRow,
  MonthCalendarData,
  MoneyPathData,
  NextActionData,
  StreetData,
} from "../types";
import { Envelopes } from "./envelopes";
import { MonthCalendar } from "./month-calendar";
import { MonthEquations } from "./month-equations";
import { MoneyPath } from "./money-path";
import { NextAction } from "./next-action";
import { OnTheStreet } from "./on-the-street";
import { WhereMoney } from "./where-money";

export interface TableroData {
  /** Set when nothing moved in the month: the money path shows this instead of empty bars. */
  quietMonth?: string;
  next?: NextActionData;
  moneyPath: MoneyPathData;
  calendar: MonthCalendarData;
  equations: EquationRow[];
  money: { total: number; accounts: AccountBalance[] };
  /** The business's loans; only Negocio's Tablero has them. */
  street?: StreetData;
  envelopes: Envelope[];
  envelopeNearShare?: number;
}

/** «Por dónde pasó la plata» of a month without movements: the card keeps its place, quiet. */
function QuietMonth({ text }: { text: string }) {
  return (
    <section aria-labelledby="cn-flujo" className={[r.card, r.path].join(" ")}>
      <h2 id="cn-flujo" className={r.pathTitle}>
        Por dónde pasó la plata
      </h2>
      <p className={cnStateRecipes.quiet}>{text}</p>
    </section>
  );
}

/**
 * The Tablero tab (`Main.dc.html`), composed from its presentational pieces in
 * the canvas order: money path beside the calendar, the month's equations,
 * where the money is beside what is on the street, and the envelopes (left
 * out entirely while Configuración has none). A read-only viewer gets no
 * next action and no actions in notices or detail windows.
 *
 * Negocio's Tablero sets `street` and no envelopes; Casa's has envelopes and
 * no street, so its envelopes take the place beside «Dónde está la plata».
 */
export function Tablero({
  data,
  readOnly,
  calendarOpenDay,
}: {
  data: TableroData;
  readOnly: boolean;
  calendarOpenDay?: number | null;
}) {
  return (
    <>
      {data.next && !readOnly ? <NextAction data={data.next} /> : null}
      <div className={r.row}>
        {data.quietMonth ? (
          <QuietMonth text={data.quietMonth} />
        ) : (
          <MoneyPath data={data.moneyPath} />
        )}
        <MonthCalendar
          data={data.calendar}
          readOnly={readOnly}
          defaultOpenDay={calendarOpenDay}
        />
      </div>
      <MonthEquations rows={data.equations} readOnly={readOnly} />
      <div className={r.row}>
        <WhereMoney total={data.money.total} accounts={data.money.accounts} />
        {data.street ? (
          <OnTheStreet data={data.street} />
        ) : data.envelopes.length > 0 ? (
          <Envelopes
            envelopes={data.envelopes}
            nearShare={data.envelopeNearShare}
          />
        ) : null}
      </div>
      {data.street && data.envelopes.length > 0 ? (
        <Envelopes
          envelopes={data.envelopes}
          nearShare={data.envelopeNearShare}
        />
      ) : null}
    </>
  );
}
