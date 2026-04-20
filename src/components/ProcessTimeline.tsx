import { CheckmarkFilled, WarningFilled, Hourglass } from '@carbon/icons-react';
import './ProcessTimeline.scss';

export interface TimelineStep {
  id: string;
  label: string;
  detail?: string;
  time?: string;
  status: 'done' | 'active' | 'pending' | 'error';
}

interface ProcessTimelineProps {
  title?: string;
  steps: TimelineStep[];
}

/**
 * From-scratch custom component.
 * Custom DOM, but every color / spacing / type rule comes from Carbon tokens
 * (see ProcessTimeline.scss). This means dark mode and theme overrides
 * propagate without any extra work.
 */
export default function ProcessTimeline({ title, steps }: ProcessTimelineProps) {
  return (
    <section className="process-timeline" aria-label={title ?? 'Process timeline'}>
      {title && <h3 className="process-timeline__title">{title}</h3>}
      <ol className="process-timeline__list">
        {steps.map((step) => (
          <li key={step.id} className="process-timeline__item">
            <span
              className={`process-timeline__marker process-timeline__marker--${step.status}`}
              aria-hidden="true"
            >
              {step.status === 'done' && <CheckmarkFilled size={12} />}
              {step.status === 'active' && <Hourglass size={12} />}
              {step.status === 'error' && <WarningFilled size={12} />}
            </span>
            <div className="process-timeline__content">
              <p className="process-timeline__step">{step.label}</p>
              {step.detail && <div className="process-timeline__detail">{step.detail}</div>}
            </div>
            {step.time && <span className="process-timeline__time">{step.time}</span>}
          </li>
        ))}
      </ol>
    </section>
  );
}
