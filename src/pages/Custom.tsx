import { Grid, Column, Theme, Tile } from '@carbon/react';
import ProcessInstanceCard from '../components/ProcessInstanceCard';
import ProcessTimeline, { TimelineStep } from '../components/ProcessTimeline';

const instances = [
  {
    id: 'pi-2032841', name: 'Order fulfillment', version: 'v12',
    status: 'completed' as const, startedAt: '12:04', duration: '00:42', owner: 'Team Sales',
  },
  {
    id: 'pi-2032839', name: 'Loan approval', version: 'v3',
    status: 'incident' as const, startedAt: '11:51', duration: '13:08', owner: 'Team Risk',
  },
  {
    id: 'pi-2032838', name: 'Invoice processing', version: 'v22',
    status: 'running' as const, startedAt: '12:18', duration: '02:11', owner: 'Team Finance',
  },
];

const steps: TimelineStep[] = [
  { id: 's1', label: 'Order received',       detail: 'REST API · /orders',          time: '12:04:01', status: 'done' },
  { id: 's2', label: 'Validate inventory',   detail: 'Service task · stock-service', time: '12:04:03', status: 'done' },
  { id: 's3', label: 'Charge payment',       detail: 'Service task · payments',     time: '12:04:09', status: 'done' },
  { id: 's4', label: 'Reserve shipment',     detail: 'Service task · logistics',    time: '12:04:14', status: 'active' },
  { id: 's5', label: 'Notify customer',      detail: 'Send task · email',                              status: 'pending' },
  { id: 's6', label: 'Order completed',      detail: 'End event',                                       status: 'pending' },
];

export default function Custom() {
  return (
    <div>
      <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.25rem' }}>Custom components</h1>
      <p style={{ color: '#455160', marginBottom: '1.5rem', maxWidth: 720 }}>
        Two strategies for building Camunda-specific UI on top of Carbon: <strong>compose primitives</strong> and{' '}
        <strong>build from scratch with Carbon tokens</strong>. Both inherit theming and dark mode for free.
      </p>

      <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.75rem' }}>
        1. Composed from Carbon primitives
      </h2>
      <p style={{ color: '#455160', marginBottom: '1rem', maxWidth: 720 }}>
        <code>ProcessInstanceCard</code> is built from <code>ClickableTile</code>, <code>Tag</code>, <code>Stack</code>,
        and Carbon icons — no custom CSS. Hover, focus, and theme switches come from Carbon.
      </p>
      <Grid narrow style={{ marginBottom: '2.5rem' }}>
        {instances.map((i) => (
          <Column key={i.id} sm={4} md={4} lg={5}>
            <ProcessInstanceCard {...i} onClick={() => {}} />
          </Column>
        ))}
      </Grid>

      <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.75rem' }}>
        2. Built from scratch with Carbon tokens
      </h2>
      <p style={{ color: '#455160', marginBottom: '1rem', maxWidth: 720 }}>
        <code>ProcessTimeline</code> uses custom DOM but pulls every color, spacing, and type rule from Carbon&apos;s
        Sass tokens. The right panel renders the same component inside a <code>g100</code> dark theme — colors and
        contrast adapt automatically.
      </p>
      <Grid narrow>
        <Column sm={4} md={8} lg={8}>
          <ProcessTimeline title="Order fulfillment · pi-2032841" steps={steps} />
        </Column>
        <Column sm={4} md={8} lg={8}>
          <Theme theme="g100">
            <Tile style={{ padding: 0, background: 'transparent' }}>
              <ProcessTimeline title="Same component, g100 theme" steps={steps} />
            </Tile>
          </Theme>
        </Column>
      </Grid>
    </div>
  );
}
