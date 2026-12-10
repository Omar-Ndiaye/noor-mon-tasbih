import { ArrowRight, BookOpen, Flame, Sparkles } from "lucide-react";
import { Invocation, NoorState, PageId } from "../types";
import { goalProgress, todayKey } from "../utils/calculations";
import { translate } from "../utils/i18n";

interface HomeProps {
  state: NoorState;
  invocations: Invocation[];
  onNavigate: (page: PageId) => void;
  onSelectInvocation: (id: string) => void;
}

export function Home({
  state,
  invocations,
  onNavigate,
  onSelectInvocation,
}: HomeProps) {
  const language = state.preferences.language;
  const t = (key: Parameters<typeof translate>[1]) => translate(language, key);
  const today = state.dailyCounts[todayKey()] ?? 0;
  const last = invocations.find(
    (invocation) =>
      invocation.id ===
      Object.entries(state.invocationUsage).sort((a, b) => b[1] - a[1])[0]?.[0],
  );
  const recommended = invocations.filter((invocation) =>
    ["subhanallah", "astaghfirullah", "allahumma-salli"].includes(invocation.id),
  );

  return (
    <div className="page home-page">
      <header className="page-header home-header">
        <div>
          <p className="eyebrow">NOOR · MON TASBIH</p>
          <h1>{t("greeting")}</h1>
          <p>{t("greetingText")}</p>
        </div>
        <div className="bismillah">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
      </header>

      <section className="hero-card">
        <div className="hero-copy">
          <span className="hero-label">
            <Sparkles size={16} /> {t("today")}
          </span>
          <strong>{today.toLocaleString(language === "ar" ? "ar" : "fr-FR")}</strong>
          <p>invocations effectuées aujourd’hui</p>
          <button
            className="button-primary"
            onClick={() => onNavigate("tasbih")}
          >
            {t("quickStart")} <ArrowRight size={18} />
          </button>
        </div>
        <div className="hero-orbit">
          <span className="orbit-one" />
          <span className="orbit-two" />
          <span className="orbit-center">ﷲ</span>
        </div>
      </section>

      <section className="metrics-grid">
        <article className="metric-card">
          <span className="metric-icon"><Flame size={20} /></span>
          <div>
            <small>{t("total")}</small>
            <strong>{state.totalCount.toLocaleString()}</strong>
          </div>
        </article>
        <article className="metric-card">
          <span className="metric-icon"><BookOpen size={20} /></span>
          <div>
            <small>{t("last")}</small>
            <strong>{last?.name ?? "—"}</strong>
          </div>
        </article>
        <article className="metric-card goal-card">
          <div>
            <small>{t("dailyGoal")}</small>
            <strong>
              {today} / {state.preferences.dailyGoal}
            </strong>
          </div>
          <div className="progress-track">
            <span
              style={{
                width: `${goalProgress(today, state.preferences.dailyGoal)}%`,
              }}
            />
          </div>
        </article>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <p className="eyebrow">À PORTER AVEC VOUS</p>
            <h2>{t("recommended")}</h2>
          </div>
          <button
            className="link-button"
            onClick={() => onNavigate("invocations")}
          >
            Voir toutes les invocations <ArrowRight size={16} />
          </button>
        </div>
        <div className="invocation-cards">
          {recommended.map((invocation) => (
            <button
              key={invocation.id}
              className="invocation-card"
              onClick={() => {
                onSelectInvocation(invocation.id);
                onNavigate("tasbih");
              }}
            >
              <span className="card-arabic" lang="ar" dir="rtl">
                {invocation.arabic}
              </span>
              <strong>{invocation.name}</strong>
              <small>{invocation.translation}</small>
              <span className="card-arrow"><ArrowRight size={17} /></span>
            </button>
          ))}
        </div>
      </section>

      <blockquote className="quote-card">
        <span>“</span>
        <p>{t("quote")}</p>
        <small>{t("quoteSource")}</small>
      </blockquote>
    </div>
  );
}
