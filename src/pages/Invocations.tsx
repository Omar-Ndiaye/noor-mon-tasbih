import { Heart, Plus, Search, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { Invocation, InvocationCategory, NoorState } from "../types";
import { categoryLabels } from "../data/invocations";
import { translate } from "../utils/i18n";

interface InvocationsProps {
  state: NoorState;
  invocations: Invocation[];
  onSelectInvocation: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onAddCustom: (invocation: Invocation) => void;
}

export function Invocations({
  state,
  invocations,
  onSelectInvocation,
  onToggleFavorite,
  onAddCustom,
}: InvocationsProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<InvocationCategory | "all">("all");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [showCustom, setShowCustom] = useState(false);
  const [custom, setCustom] = useState({
    name: "",
    arabic: "",
    transliteration: "",
    translation: "",
    meaning: "",
  });
  const language = state.preferences.language;
  const t = (key: Parameters<typeof translate>[1]) => translate(language, key);

  const filtered = useMemo(
    () =>
      invocations.filter((invocation) => {
        const search = `${invocation.name} ${invocation.arabic} ${invocation.transliteration} ${invocation.translation}`.toLowerCase();
        return (
          search.includes(query.toLowerCase()) &&
          (category === "all" || invocation.category === category) &&
          (!favoritesOnly || state.favorites.includes(invocation.id))
        );
      }),
    [category, favoritesOnly, invocations, query, state.favorites],
  );

  const submitCustom = (event: React.FormEvent) => {
    event.preventDefault();
    if (!custom.name.trim() || !custom.arabic.trim()) return;
    onAddCustom({
      id: `custom-${crypto.randomUUID()}`,
      name: custom.name.trim(),
      arabic: custom.arabic.trim(),
      transliteration: custom.transliteration.trim(),
      translation: custom.translation.trim(),
      meaning: custom.meaning.trim(),
      category: "custom",
      source: "Créée par l’utilisateur",
      sourceType: "general",
      custom: true,
    });
    setCustom({
      name: "",
      arabic: "",
      transliteration: "",
      translation: "",
      meaning: "",
    });
    setShowCustom(false);
  };

  return (
    <div className="page">
      <header className="page-header compact-header">
        <div>
          <p className="eyebrow">BIBLIOTHÈQUE AUTHENTIQUE</p>
          <h1>{t("invocations")}</h1>
          <p>Explorez, recherchez et choisissez votre invocation.</p>
        </div>
        <button className="button-primary" onClick={() => setShowCustom(true)}>
          <Plus size={18} /> {t("custom")}
        </button>
      </header>

      <section className="library-toolbar">
        <label className="search-field">
          <Search size={19} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("search")}
          />
        </label>
        <button
          className={favoritesOnly ? "filter-button active" : "filter-button"}
          onClick={() => setFavoritesOnly((value) => !value)}
        >
          <Heart size={17} /> {t("favorites")}
        </button>
      </section>

      <div className="category-tabs">
        <button
          className={category === "all" ? "active" : ""}
          onClick={() => setCategory("all")}
        >
          {t("all")}
        </button>
        {(Object.keys(categoryLabels) as InvocationCategory[])
          .filter((key) => key !== "custom" || state.customInvocations.length)
          .map((key) => (
            <button
              key={key}
              className={category === key ? "active" : ""}
              onClick={() => setCategory(key)}
            >
              {categoryLabels[key]}
            </button>
          ))}
      </div>

      <div className="library-grid">
        {filtered.map((invocation) => (
          <article key={invocation.id} className="library-card">
            <div className="library-card-top">
              <span className="source-pill">{invocation.sourceType}</span>
              <button
                className={
                  state.favorites.includes(invocation.id)
                    ? "favorite-button active"
                    : "favorite-button"
                }
                onClick={() => onToggleFavorite(invocation.id)}
                aria-label="Ajouter aux favoris"
              >
                <Heart size={19} />
              </button>
            </div>
            <h2>{invocation.name}</h2>
            <p className="arabic-text" lang="ar" dir="rtl">
              {invocation.arabic}
            </p>
            <p className="transliteration">{invocation.transliteration}</p>
            <p className="translation">{invocation.translation}</p>
            <p className="meaning">{invocation.meaning}</p>
            <small className="source">{invocation.source}</small>
            {invocation.suggestedRepeat && (
              <span className="repeat-badge">
                Répétition rapportée : {invocation.suggestedRepeat}
              </span>
            )}
            <button
              className="button-secondary full"
              onClick={() => onSelectInvocation(invocation.id)}
            >
              <Sparkles size={17} /> Commencer le Tasbih
            </button>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="empty-state">
          <Search size={32} />
          <h2>Aucune invocation trouvée</h2>
          <p>Essayez un autre mot ou une autre catégorie.</p>
        </div>
      )}

      {showCustom && (
        <div className="dialog-backdrop" onMouseDown={() => setShowCustom(false)}>
          <form
            className="dialog-card custom-form"
            onSubmit={submitCustom}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <h2>{t("custom")}</h2>
            <p>Ajoutez une invocation personnelle. Vérifiez toujours sa formulation.</p>
            <input
              required
              placeholder="Nom"
              value={custom.name}
              onChange={(event) =>
                setCustom({ ...custom, name: event.target.value })
              }
            />
            <input
              required
              dir="rtl"
              lang="ar"
              placeholder="Texte arabe"
              value={custom.arabic}
              onChange={(event) =>
                setCustom({ ...custom, arabic: event.target.value })
              }
            />
            <input
              placeholder="Translittération"
              value={custom.transliteration}
              onChange={(event) =>
                setCustom({ ...custom, transliteration: event.target.value })
              }
            />
            <input
              placeholder="Traduction"
              value={custom.translation}
              onChange={(event) =>
                setCustom({ ...custom, translation: event.target.value })
              }
            />
            <textarea
              placeholder="Signification ou note personnelle"
              value={custom.meaning}
              onChange={(event) =>
                setCustom({ ...custom, meaning: event.target.value })
              }
            />
            <button className="button-primary" type="submit">
              {t("addCustom")}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
