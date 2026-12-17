"use client";

import { useState } from "react";
import {
  Bot,
  BrainCircuit,
  CircuitBoard,
  Code2,
  Gamepad2,
  Monitor,
  Palette,
  Printer,
} from "lucide-react";
import { education } from "@/content/educacao";

const icons = {
  robot: Bot,
  circuit: CircuitBoard,
  design: Palette,
  computer: Monitor,
  ai: BrainCircuit,
  game: Gamepad2,
  code: Code2,
  printer: Printer,
};

export function EducationActivities() {
  const [filter, setFilter] = useState("all");
  const activities = education.activities.filter(
    (activity) => filter === "all" || activity.group === filter,
  );
  return (
    <div className="edu-activities-browser">
      <div
        className="edu-activity-filters"
        role="group"
        aria-label="Filtrar atividades por tema"
      >
        {education.activityFilters.map((item) => {
          const count =
            item.id === "all"
              ? education.activities.length
              : education.activities.filter(
                  (activity) => activity.group === item.id,
                ).length;
          return (
            <button
              type="button"
              key={item.id}
              aria-pressed={filter === item.id}
              aria-controls="edu-activity-list"
              onClick={() => setFilter(item.id)}
            >
              {item.label}
              <span aria-hidden="true">{count}</span>
            </button>
          );
        })}
      </div>
      <p
        className="sr-only"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {activities.length} atividades exibidas.
      </p>
      <div id="edu-activity-list" className="edu-activity-grid">
        {activities.map((activity) => {
          const Icon = icons[activity.icon];
          return (
            <article className="edu-activity-card" key={activity.id}>
              <span className="edu-activity-icon">
                <Icon size={23} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h3>{activity.title}</h3>
              <p>{activity.description}</p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
