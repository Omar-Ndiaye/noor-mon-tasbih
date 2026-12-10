import { useEffect, useMemo, useState } from "react";
import { Layout } from "./components/Layout";
import { invocations as baseInvocations } from "./data/invocations";
import { Home } from "./pages/Home";
import { Invocations } from "./pages/Invocations";
import { Settings } from "./pages/Settings";
import { Stats } from "./pages/Stats";
import { Tasbih } from "./pages/Tasbih";
import { Invocation, NoorState, PageId } from "./types";
import { incrementCount, todayKey, undoCount } from "./utils/calculations";
import { createInitialState, loadState, saveState } from "./utils/storage";

export default function App() {
  const [state, setState] = useState<NoorState>(loadState);
  const [page, setPage] = useState<PageId>("home");
  const allInvocations = useMemo(
    () => [...baseInvocations, ...state.customInvocations],
    [state.customInvocations],
  );

  useEffect(() => {
    saveState(state);
    document.documentElement.dataset.theme = state.preferences.theme;
    document.documentElement.lang = state.preferences.language;
    document.documentElement.dir = state.preferences.language === "ar" ? "rtl" : "ltr";
  }, [state]);

  const increment = () => {
    setState((previous) => {
      const count = incrementCount(previous.currentCount);
      const key = todayKey();
      const sessionExists = previous.history.some(
        (session) => session.id === previous.activeSessionId,
      );
      const session = {
        id: previous.activeSessionId,
        invocationId: previous.selectedInvocationId,
        startedAt: previous.activeSessionStartedAt,
        count,
        goal: previous.goal,
      };
      return {
        ...previous,
        currentCount: count,
        totalCount: previous.totalCount + 1,
        dailyCounts: {
          ...previous.dailyCounts,
          [key]: (previous.dailyCounts[key] ?? 0) + 1,
        },
        invocationUsage: {
          ...previous.invocationUsage,
          [previous.selectedInvocationId]:
            (previous.invocationUsage[previous.selectedInvocationId] ?? 0) + 1,
        },
        history: sessionExists
          ? previous.history.map((item) =>
              item.id === previous.activeSessionId ? session : item,
            )
          : [...previous.history, session],
      };
    });
  };

  const undo = () => {
    setState((previous) => {
      if (previous.currentCount === 0) return previous;
      const count = undoCount(previous.currentCount);
      const key = todayKey();
      const daily = Math.max(0, (previous.dailyCounts[key] ?? 0) - 1);
      const usage = Math.max(
        0,
        (previous.invocationUsage[previous.selectedInvocationId] ?? 0) - 1,
      );
      return {
        ...previous,
        currentCount: count,
        totalCount: Math.max(0, previous.totalCount - 1),
        dailyCounts: { ...previous.dailyCounts, [key]: daily },
        invocationUsage: {
          ...previous.invocationUsage,
          [previous.selectedInvocationId]: usage,
        },
        history: previous.history.map((session) =>
          session.id === previous.activeSessionId
            ? { ...session, count }
            : session,
        ),
      };
    });
  };

  const resetCounter = () => {
    setState((previous) => ({
      ...previous,
      currentCount: 0,
      history: previous.history.map((session) =>
        session.id === previous.activeSessionId
          ? { ...session, count: 0 }
          : session,
      ),
    }));
  };

  const selectInvocation = (id: string) => {
    setState((previous) => {
      if (previous.selectedInvocationId === id) return previous;
      return {
        ...previous,
        selectedInvocationId: id,
        currentCount: 0,
        activeSessionId: crypto.randomUUID(),
        activeSessionStartedAt: new Date().toISOString(),
      };
    });
  };

  const toggleFavorite = (id: string) => {
    setState((previous) => ({
      ...previous,
      favorites: previous.favorites.includes(id)
        ? previous.favorites.filter((favorite) => favorite !== id)
        : [...previous.favorites, id],
    }));
  };

  const addCustom = (invocation: Invocation) => {
    setState((previous) => ({
      ...previous,
      customInvocations: [...previous.customInvocations, invocation],
    }));
  };

  const updatePreferences = (
    patch: Partial<NoorState["preferences"]>,
  ) => {
    setState((previous) => ({
      ...previous,
      preferences: { ...previous.preferences, ...patch },
    }));
  };

  const resetAll = () => {
    setState(createInitialState());
  };

  const renderPage = () => {
    switch (page) {
      case "tasbih":
        return (
          <Tasbih
            state={state}
            invocations={allInvocations}
            onIncrement={increment}
            onUndo={undo}
            onReset={resetCounter}
            onSelectInvocation={selectInvocation}
            onSetGoal={(goal) =>
              setState((previous) => ({ ...previous, goal }))
            }
            onToggleContinue={() =>
              setState((previous) => ({
                ...previous,
                continueAfterGoal: !previous.continueAfterGoal,
              }))
            }
            onUpdatePreferences={updatePreferences}
          />
        );
      case "invocations":
        return (
          <Invocations
            state={state}
            invocations={allInvocations}
            onSelectInvocation={(id) => {
              selectInvocation(id);
              setPage("tasbih");
            }}
            onToggleFavorite={toggleFavorite}
            onAddCustom={addCustom}
          />
        );
      case "stats":
        return <Stats state={state} invocations={allInvocations} />;
      case "settings":
        return (
          <Settings
            state={state}
            onUpdatePreferences={updatePreferences}
            onResetAll={resetAll}
          />
        );
      default:
        return (
          <Home
            state={state}
            invocations={allInvocations}
            onNavigate={setPage}
            onSelectInvocation={selectInvocation}
          />
        );
    }
  };

  return (
    <Layout
      page={page}
      language={state.preferences.language}
      onNavigate={setPage}
    >
      {renderPage()}
    </Layout>
  );
}
