import React from "react";
import ReactDOM from "react-dom/client";
import { registerSW } from "virtual:pwa-register";
import App from "./App";
import "./index.css";

let updateServiceWorker: (reloadPage?: boolean) => Promise<void> =
  () => Promise.resolve();

updateServiceWorker = registerSW({
  immediate: true,
  onNeedRefresh() {
    if (
      window.confirm(
        "Une nouvelle version de NOOR est disponible. Voulez-vous la charger maintenant ?",
      )
    ) {
      updateServiceWorker(true);
    }
  },
});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
