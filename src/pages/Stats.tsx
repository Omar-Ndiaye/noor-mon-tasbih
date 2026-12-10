import { Award, CalendarDays, TrendingUp } from "lucide-react";
import { Invocation, NoorState } from "../types";
import { getWeekKeys, todayKey } from "../utils/calculations";
import { translate } from "../utils/i18n";

interface StatsProps {
  state: NoorState;
  invocations: Invocation[];
}

export function Stats({ state, invocations }: StatsProps) {
  const language = state.preferences.language;
  const t = (key: Parameters<typeof translate>[1]) => translate(language, key);
  const weekKeys = getWeekKeys();
  const weekValues = weekKeys.map((key) => state.dailyCounts[key] ?? 0);
  const maxWeek = Math.max(...weekValues, 1);
  const today = state.dailyCounts[todayKey()] ?? 0;
  const usage = Object.entries(state.invocationUsage)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
  const achievements = state.history.filter(
    (session) => session.count >= session.goal,
  ).length;

  return (
    <div className="page">
      <header className="page-header compact-header">
        <div>
          <p className="eyebrow">SUIVI PERSONNEL</p>
          <h1>{t("stats")}</h1>
          <p>Une lecture douce de votre progression, sans comparaison.</p>
        </div>
      </header>

      <section className="stats-summary">
        <article>
          <span><CalendarDays size={20} /></span>
          <small>{t("today")}</small>
          <strong>{today}</strong>
        </article>
        <article>
          <span><TrendingUp size={20} /></span>
          <small>{t("week")}</small>
          <strong>{weekValues.reduce((sum, value) => sum + value, 0)}</strong>
        </article>
        <article>
          <span><Award size={20} /></span>
          <small>{t("achievements")}</small>
          <strong>{achievements}</strong>
        </article>
      </section>

      <section className="stats-layout">
        <article className="chart-card">
          <h2>{t("week")}</h2>
          <div className="bar-chart">
            {weekKeys.map((key, index) => (
              <div key={key} className="bar-column">
                <span
                  className="bar"
                  style={{
                    height: `${Math.max(8, (weekValues[index] / maxWeek) * 100)}%`,
                  }}
                />
                <small>
                  {new Date(`${key}T12:00:00`).toLocaleDateString(
                    language === "ar" ? "ar" : "fr-FR",
                    { weekday: "short" },
                  )}
                </small>
              </div>
            ))}
          </div>
        </article>

        <article className="usage-card">
          <h2>{t("mostUsed")}</h2>
          {usage.length === 0 && <p>Aucune statistique pour le moment.</p>}
          {usage.map(([id, count], index) => {
            const invocation = invocations.find((item) => item.id === id);
            return (
              <div className="usage-row" key={id}>
                <span>{index + 1}</span>
                <div>
                  <strong>{invocation?.name ?? "Invocation"}</strong>
                  <small>{invocation?.translation}</small>
                </div>
                <b>{count}</b>
              </div>
            );
          })}
        </article>
      </section>

      <section className="history-card">
        <h2>{t("history")}</h2>
        {state.history.length === 0 && (
          <p>Vos sessions apparaîtront ici après vos premiers comptages.</p>
        )}
        {[...state.history]
          .reverse()
          .slice(0, 8)
          .map((session) => {
            const invocation = invocations.find(
              (item) => item.id === session.invocationId,
            );
            return (
              <div className="history-row" key={session.id}>
                <div>
                  <strong>{invocation?.name ?? "Invocation"}</strong>
                  <small>
                    {new Date(session.startedAt).toLocaleDateString(
                      language === "ar" ? "ar" : "fr-FR",
                      {
                        day: "numeric",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      },
                    )}
                  </small>
                </div>
                <span>{session.count} comptes</span>
              </div>
            );
          })}
      </section>
    </div>
  );
}
