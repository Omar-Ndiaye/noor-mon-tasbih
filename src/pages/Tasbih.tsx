import { AnimatePresence, motion } from "framer-motion";
import {
  Maximize2,
  RotateCcw,
  Undo2,
  Volume2,
  VolumeX,
  Vibrate,
  VibrateOff,
} from "lucide-react";
import { useState } from "react";
import { Invocation, NoorState } from "../types";
import { goalProgress } from "../utils/calculations";
import { translate } from "../utils/i18n";
import { ConfirmDialog } from "../components/ConfirmDialog";

interface TasbihProps {
  state: NoorState;
  invocations: Invocation[];
  onIncrement: () => void;
  onUndo: () => void;
  onReset: () => void;
  onSelectInvocation: (id: string) => void;
  onSetGoal: (goal: number) => void;
  onToggleContinue: () => void;
  onUpdatePreferences: (patch: Partial<NoorState["preferences"]>) => void;
}

export function Tasbih({
  state,
  invocations,
  onIncrement,
  onUndo,
  onReset,
  onSelectInvocation,
  onSetGoal,
  onToggleContinue,
  onUpdatePreferences,
}: TasbihProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [customGoal, setCustomGoal] = useState("");
  const language = state.preferences.language;
  const t = (key: Parameters<typeof translate>[1]) => translate(language, key);
  const invocation =
    invocations.find((item) => item.id === state.selectedInvocationId) ??
    invocations[0];
  const progress = goalProgress(state.currentCount, state.goal);
  const reached = state.currentCount >= state.goal;

  const playTone = () => {
    if (!state.preferences.sound) return;
    const AudioContextClass =
      window.AudioContext ??
      (window as typeof window & {
        webkitAudioContext?: typeof AudioContext;
      }).webkitAudioContext;
    if (!AudioContextClass) return;
    const context = new AudioContextClass();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.frequency.value = 540;
    gain.gain.setValueAtTime(0.035, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.08);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.08);
  };

  const increment = () => {
    onIncrement();
    playTone();
    if (state.preferences.vibration && navigator.vibrate) navigator.vibrate(12);
  };

  const fullscreen = async () => {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  };

  const applyCustomGoal = () => {
    const value = Number(customGoal);
    if (Number.isInteger(value) && value > 0) onSetGoal(value);
  };

  return (
    <div className="page tasbih-page">
      <header className="page-header compact-header">
        <div>
          <p className="eyebrow">CENTRE DE CONCENTRATION</p>
          <h1>{t("tasbih")}</h1>
        </div>
        <div className="header-actions">
          <button
            className="icon-button"
            onClick={() =>
              onUpdatePreferences({ sound: !state.preferences.sound })
            }
            aria-label={t("sound")}
          >
            {state.preferences.sound ? <Volume2 /> : <VolumeX />}
          </button>
          <button
            className="icon-button"
            onClick={() =>
              onUpdatePreferences({
                vibration: !state.preferences.vibration,
              })
            }
            aria-label={t("vibration")}
          >
            {state.preferences.vibration ? <Vibrate /> : <VibrateOff />}
          </button>
          <button
            className="icon-button"
            onClick={fullscreen}
            aria-label={t("fullscreen")}
          >
            <Maximize2 />
          </button>
        </div>
      </header>

      <section className="tasbih-layout">
        <div className="tasbih-main">
          <label className="invocation-select">
            <span>Invocation sélectionnée</span>
            <select
              value={state.selectedInvocationId}
              onChange={(event) => onSelectInvocation(event.target.value)}
            >
              {invocations.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>

          <div className="invocation-content">
            <span className="source-pill">{invocation.sourceType}</span>
            <h2>{invocation.name}</h2>
            <p
              className="arabic-text"
              lang="ar"
              dir="rtl"
              style={{ fontSize: state.preferences.arabicSize }}
            >
              {invocation.arabic}
            </p>
            <p className="transliteration">{invocation.transliteration}</p>
            <p className="translation">{invocation.translation}</p>
          </div>

          <div className="counter-zone">
            <AnimatePresence mode="popLayout">
              <motion.strong
                key={state.currentCount}
                initial={{ opacity: 0.4, scale: 0.82, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.15 }}
                transition={{ duration: 0.16 }}
              >
                {state.currentCount.toLocaleString()}
              </motion.strong>
            </AnimatePresence>
            <span>{t("count")}</span>
            <div className="counter-progress">
              <span style={{ width: `${progress}%` }} />
            </div>
            <small>
              {state.currentCount} / {state.goal}
            </small>
            {reached && (
              <motion.div
                className="goal-reached"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
              >
                ✓ {t("reached")}
              </motion.div>
            )}
          </div>

          <motion.button
            className="counter-button"
            whileTap={{ scale: 0.94 }}
            onClick={increment}
            disabled={reached && !state.continueAfterGoal}
            aria-label="Incrémenter le compteur"
          >
            <span>+</span>
            <small>TOUCHER POUR COMPTER</small>
          </motion.button>

          <div className="counter-actions">
            <button onClick={onUndo} disabled={state.currentCount === 0}>
              <Undo2 size={18} /> {t("undo")}
            </button>
            <button onClick={() => setConfirmReset(true)}>
              <RotateCcw size={18} /> {t("reset")}
            </button>
          </div>
        </div>

        <aside className="goal-panel">
          <p className="eyebrow">PERSONNALISER</p>
          <h3>{t("goal")}</h3>
          <div className="goal-options">
            {[33, 99, 100, 1000].map((goal) => (
              <button
                key={goal}
                className={state.goal === goal ? "selected" : ""}
                onClick={() => onSetGoal(goal)}
              >
                {goal}
              </button>
            ))}
          </div>
          <div className="custom-goal">
            <input
              type="number"
              min="1"
              placeholder="Nombre libre"
              value={customGoal}
              onChange={(event) => setCustomGoal(event.target.value)}
            />
            <button onClick={applyCustomGoal}>OK</button>
          </div>
          <label className="toggle-row">
            <span>{t("continue")}</span>
            <input
              type="checkbox"
              checked={state.continueAfterGoal}
              onChange={onToggleContinue}
            />
          </label>
          <div className="goal-info">
            <span>OBJECTIF ACTUEL</span>
            <strong>{state.goal}</strong>
          </div>
        </aside>
      </section>

      <ConfirmDialog
        open={confirmReset}
        title="Réinitialiser le compteur ?"
        message="Le compteur actuel sera remis à zéro."
        confirmLabel="Réinitialiser"
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => {
          onReset();
          setConfirmReset(false);
        }}
      />
    </div>
  );
}
