"use client";

import { useEffect } from "react";

/* Two third-party chat widgets share the bottom-right corner. Both default to
   ~20px from the right, so one covers the other. Layout wanted:

     [WhatsApp]  ...............................  [Zanderio] [Railway]

   The Railway webchat keeps its default spot in the corner. Zanderio renders
   inside an open shadow root on #zanderio-widget-host, which page CSS can't
   reach, so we inject a <style> into that shadow root once it exists. */

const HOST_ID = "zanderio-widget-host";
const STYLE_ID = "portfolio-zanderio-placement";

// Railway launcher: 50px wide at right:20px. Zanderio's sits 14px to its left.
const ZANDERIO_CSS = `
  /* Floating launcher only: the panel's own "Close chat" button is nested deeper. */
  #zanderio-root > button { right: 84px !important; bottom: 17px !important; }
  /* Pop-up teaser message that sits above the launcher. */
  #zanderio-root > [role="button"] { right: 84px !important; }
`;

function placeZanderio(): boolean {
  const root = document.getElementById(HOST_ID)?.shadowRoot;
  if (!root) return false;
  if (!root.getElementById(STYLE_ID)) {
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = ZANDERIO_CSS;
    root.appendChild(style);
  }
  return true;
}

export default function ChatWidgetPlacement() {
  useEffect(() => {
    if (placeZanderio()) return;
    // The widget script loads lazily, so wait for it to add its host to <body>.
    const observer = new MutationObserver(() => {
      if (placeZanderio()) observer.disconnect();
    });
    observer.observe(document.body, { childList: true });
    return () => observer.disconnect();
  }, []);

  return null;
}
