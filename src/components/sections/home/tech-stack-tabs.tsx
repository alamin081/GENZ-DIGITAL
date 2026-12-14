"use client";

import { useState } from "react";
import Image from "next/image";

export interface TechLogoEntry {
  readonly name: string;
  readonly logo: string;
}

export interface TechSectorTab {
  readonly id: string;
  readonly label: string;
  readonly items: readonly TechLogoEntry[];
}

interface TechStackTabsProps {
  readonly tabs: readonly TechSectorTab[];
}

export function TechStackTabs({ tabs }: TechStackTabsProps) {
  const [activeId, setActiveId] = useState<string>(tabs[0]?.id ?? "");
  const activeTab = tabs.find((tab) => tab.id === activeId) ?? tabs[0];

  if (!activeTab) return null;

  return (
    <div className="tech-tabs-card">
      {/* Top Sector Filter Tab Bar */}
      <div
        role="tablist"
        aria-label="Technology sectors"
        className="tech-tabs-bar"
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              id={`tech-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`tech-panel-${tab.id}`}
              onClick={() => setActiveId(tab.id)}
              className="tech-tab-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Logo & Name Grid Panel */}
      <div
        key={activeTab.id}
        id={`tech-panel-${activeTab.id}`}
        role="tabpanel"
        aria-labelledby={`tech-tab-${activeTab.id}`}
        className="tech-tabs-panel"
      >
        <ul className="tech-logo-grid">
          {activeTab.items.map((item) => (
            <li key={item.name} className="tech-logo-item">
              <div className="tech-logo-media">
                <Image
                  src={item.logo}
                  alt={item.name}
                  width={64}
                  height={64}
                  unoptimized
                  className="tech-logo-img"
                />
              </div>
              <span className="tech-logo-label">{item.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
