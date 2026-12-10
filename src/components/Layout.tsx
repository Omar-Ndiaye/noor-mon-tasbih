import {
  BarChart3,
  BookOpen,
  Home,
  Settings,
  Sparkles,
} from "lucide-react";
import { PageId } from "../types";
import { TranslationKey, translate } from "../utils/i18n";

interface LayoutProps {
  page: PageId;
  language: "fr" | "ar";
  onNavigate: (page: PageId) => void;
  children: React.ReactNode;
}

const navItems: Array<{
  id: PageId;
  icon: typeof Home;
  label: TranslationKey;
}> = [
  { id: "home", icon: Home, label: "home" },
  { id: "tasbih", icon: Sparkles, label: "tasbih" },
  { id: "invocations", icon: BookOpen, label: "invocations" },
  { id: "stats", icon: BarChart3, label: "stats" },
  { id: "settings", icon: Settings, label: "settings" },
];

export function Layout({
  page,
  language,
  onNavigate,
  children,
}: LayoutProps) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button
          className="brand"
          onClick={() => onNavigate("home")}
          aria-label="NOOR - Accueil"
        >
          <span className="brand-mark">ن</span>
          <span>
            <strong>NOOR</strong>
            <small>Mon Tasbih</small>
          </span>
        </button>
        <nav aria-label="Navigation principale">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={page === item.id ? "nav-item active" : "nav-item"}
                onClick={() => onNavigate(item.id)}
              >
                <Icon size={20} />
                <span>{translate(language, item.label)}</span>
              </button>
            );
          })}
        </nav>
        <div className="sidebar-note">
          <span>بِسْمِ اللَّهِ</span>
          <small>Au nom d’Allah</small>
        </div>
      </aside>

      <main className="main-content">{children}</main>

      <nav className="mobile-nav" aria-label="Navigation mobile">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={page === item.id ? "mobile-item active" : "mobile-item"}
              onClick={() => onNavigate(item.id)}
              aria-label={translate(language, item.label)}
            >
              <Icon size={21} />
              <span>{translate(language, item.label)}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
