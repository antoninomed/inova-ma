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
  return (
    <ul className="edu-activity-grid" aria-label="Oficinas">
      {education.activities.map((activity) => {
        const Icon = icons[activity.icon];
        return (
          <li className="edu-activity-card" key={activity.id}>
            <span className="edu-activity-icon">
              <Icon size={17} strokeWidth={1.6} aria-hidden="true" />
            </span>
            {activity.title}
          </li>
        );
      })}
    </ul>
  );
}
