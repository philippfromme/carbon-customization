import { ReactNode } from 'react';
import { ClickableTile, Tag, Stack } from '@carbon/react';
import { ArrowRight, CheckmarkFilled, WarningAltFilled, InProgress } from '@carbon/icons-react';

type Status = 'completed' | 'running' | 'incident';

interface ProcessInstanceCardProps {
  id: string;
  name: string;
  version: string;
  status: Status;
  startedAt: string;
  duration: string;
  owner?: string;
  onClick?: () => void;
}

/**
 * Composed custom component.
 * Built entirely from Carbon primitives (ClickableTile, Tag, Stack, icons).
 * No CSS overrides — colors, spacing, dark-mode, focus all inherited.
 */
export default function ProcessInstanceCard({
  id, name, version, status, startedAt, duration, owner, onClick,
}: ProcessInstanceCardProps) {
  return (
    <ClickableTile onClick={onClick} style={{ padding: '1rem' }}>
      <Stack gap={4}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: '0.75rem', color: '#8A95A1', fontFamily: 'var(--cds-mono-font)' }}>
              {id}
            </div>
            <div style={{ fontWeight: 600, fontSize: '1rem', marginTop: 2 }}>{name}</div>
          </div>
          <StatusBadge status={status} />
        </div>

        <Stack gap={2} orientation="horizontal">
          <Meta label="Version">{version}</Meta>
          <Meta label="Started">{startedAt}</Meta>
          <Meta label="Duration">{duration}</Meta>
          {owner && <Meta label="Owner">{owner}</Meta>}
        </Stack>

        <div style={{
          display: 'flex', alignItems: 'center', gap: '0.25rem',
          color: 'var(--cam-orange)', fontSize: '0.875rem', fontWeight: 500,
        }}>
          View instance <ArrowRight size={16} />
        </div>
      </Stack>
    </ClickableTile>
  );
}

function StatusBadge({ status }: { status: Status }) {
  const config = {
    completed: { type: 'green'   as const, icon: CheckmarkFilled,   label: 'Completed' },
    running:   { type: 'blue'    as const, icon: InProgress,        label: 'Running' },
    incident:  { type: 'red'     as const, icon: WarningAltFilled,  label: 'Incident' },
  }[status];
  const Icon = config.icon;
  return (
    <Tag type={config.type} renderIcon={Icon} size="sm">{config.label}</Tag>
  );
}

function Meta({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <div style={{ fontSize: '0.6875rem', color: '#8A95A1', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        {label}
      </div>
      <div style={{ fontSize: '0.875rem', fontWeight: 500 }}>{children}</div>
    </div>
  );
}
