import { Moon, RotateCcw, Sun, Volume2, Vibrate } from "lucide-react";
import { useState } from "react";
import { NoorState } from "../types";
import { translate } from "../utils/i18n";
import { ConfirmDialog } from "../components/ConfirmDialog";

interface SettingsProps {
  state: NoorState;
  onUpdatePreferences: (patch: Partial<NoorState["preferences"]>) => void;
  onResetAll: () => void;
}

export function Settings({
  state,
  onUpdatePreferences,
  onResetAll,
}: SettingsProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const language = state.preferences.language;
  const t = (key: Parameters<typeof translate>[1]) => translate(language, key);

  return (
    <div className="page settings-page">
      <header className="page-header compact-header">
        <div>
          <p className="eyebrow">ADAPTER NOOR À VOUS</p>
          <h1>{t("settings")}</h1>
        </div>
      </header>

      <section className="settings-stack">
        <article className="settings-card">
          <h2>{t("theme")}</h2>
          <div className="segmented">
            <button
              className={
                state.preferences.theme === "light" ? "active" : ""
              }
              onClick={() => onUpdatePreferences({ theme: "light" })}
            >
              <Sun size={18} /> Clair
            </button>
            <button
              className={state.preferences.theme === "dark" ? "active" : ""}
              onClick={() => onUpdatePreferences({ theme: "dark" })}
            >
              <Moon size={18} /> Sombre
            </button>
          </div>
        </article>

        <article className="settings-card">
          <h2>{t("language")}</h2>
          <div className="segmented">
            <button
              className={language === "fr" ? "active" : ""}
              onClick={() => onUpdatePreferences({ language: "fr" })}
            >
              Français
            </button>
            <button
              className={language === "ar" ? "active" : ""}
              onClick={() => onUpdatePreferences({ language: "ar" })}
            >
              العربية
            </button>
          </div>
        </article>

        <article className="settings-card setting-row">
          <div>
            <span className="setting-icon"><Volume2 size={20} /></span>
            <div>
              <h2>{t("sound")}</h2>
              <p>Un son discret à chaque incrément.</p>
            </div>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={state.preferences.sound}
              onChange={(event) =>
                onUpdatePreferences({ sound: event.target.checked })
              }
            />
            <span />
          </label>
        </article>

        <article className="settings-card setting-row">
          <div>
            <span className="setting-icon"><Vibrate size={20} /></span>
            <div>
              <h2>{t("vibration")}</h2>
              <p>Retour haptique sur les appareils compatibles.</p>
            </div>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={state.preferences.vibration}
              onChange={(event) =>
                onUpdatePreferences({ vibration: event.target.checked })
              }
            />
            <span />
          </label>
        </article>

        <article className="settings-card">
          <h2>{t("arabicSize")}</h2>
          <input
            className="range"
            type="range"
            min="30"
            max="58"
            value={state.preferences.arabicSize}
            onChange={(event) =>
              onUpdatePreferences({ arabicSize: Number(event.target.value) })
            }
          />
          <div className="range-label">
            <span>أَ</span>
            <strong>{state.preferences.arabicSize}px</strong>
            <span>أَ</span>
          </div>
        </article>

        <article className="settings-card">
          <h2>{t("dailyGoal")}</h2>
          <div className="goal-input">
            <input
              type="number"
              min="1"
              value={state.preferences.dailyGoal}
              onChange={(event) =>
                onUpdatePreferences({
                  dailyGoal: Math.max(1, Number(event.target.value)),
                })
              }
            />
            <span>invocations</span>
          </div>
        </article>

        <article className="settings-card danger-card">
          <div>
            <span className="setting-icon"><RotateCcw size={20} /></span>
            <div>
              <h2>{t("resetData")}</h2>
              <p>{t("resetConfirm")}</p>
            </div>
          </div>
          <button
            className="button-danger"
            onClick={() => setConfirmReset(true)}
          >
            Réinitialiser
          </button>
        </article>
      </section>

      <ConfirmDialog
        open={confirmReset}
        title="Réinitialiser toutes les données ?"
        message={t("resetConfirm")}
        confirmLabel="Tout réinitialiser"
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => {
          onResetAll();
          setConfirmReset(false);
        }}
      />
    </div>
  );
}
