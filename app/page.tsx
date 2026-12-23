"use client";

import { useMemo, useState } from "react";
import { AiChatPopup } from "@tensorpass/aiconnect-react";
import { CATEGORIES, MENU } from "../lib/menu";
import { menuTools } from "../lib/tools";

const SYSTEM = `You are the menu assistant for DineDesk, a Pakistani restaurant.
Always call search_menu before recommending a dish, and get_menu_item for details.
Prices are in PKR. Never invent dishes, prices, or ingredients.
If a guest mentions an allergy, say clearly that the kitchen cannot guarantee
cross-contamination-free preparation and they should confirm with staff.
Keep answers short, warm, and specific: name, price, one-line reason.`;

export default function Home() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const items = useMemo(
    () => MENU.filter((m) => category === "All" || m.category === category),
    [category],
  );

  return (
    <main className="page">
      <header className="hero">
        <p className="eyebrow">DineDesk · AI Connect demo</p>
        <h1>Ask the menu. It answers.</h1>
        <p className="sub">
          The chat button (bottom right) is powered by{" "}
          <strong>TensorPass AI Connect</strong>: answers run on each
          visitor&apos;s own ChatGPT, Claude or Gemini account, search the
          real menu through tools, and cost the restaurant nothing per answer.
        </p>
        <ul className="try">
          <li>“Something spicy under Rs 800”</li>
          <li>“Vegetarian dinner for two?”</li>
          <li>“What&apos;s quick for kids?”</li>
        </ul>
      </header>

      <nav className="tabs" aria-label="Menu categories">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            className={c === category ? "tab active" : "tab"}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </nav>

      <section className="grid">
        {items.map((item) => (
          <article key={item.id} className="card">
            <div className="card-head">
              <h2>{item.name}</h2>
              <span className="price">Rs {item.price.toLocaleString()}</span>
            </div>
            <p>{item.description}</p>
            <footer>
              <span>{item.calories} kcal</span>
              <span>{item.prepMinutes} min</span>
              {item.tags.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </footer>
          </article>
        ))}
      </section>

      <footer className="foot">
        Built with Next.js + @tensorpass/aiconnect-react. Menu tools run
        in-page; no provider API key on the server.
      </footer>

      <AiChatPopup
        system={SYSTEM}
        tools={menuTools}
        title="Menu Assistant"
        intro="Hi! Tell me what you're in the mood for — spicy, light, under a budget — and I'll search the menu."
        placeholder="Ask about the menu…"
        suggestions={[
          "Something spicy under Rs 800",
          "Vegetarian dinner for two",
          "Quick options for kids",
          "Chef's specials today?",
        ]}
        toolLabels={{
          search_menu: "Searching the menu",
          get_menu_item: "Checking the dish",
        }}
        launcherLabel="Ask the menu"
      />
    </main>
  );
}
