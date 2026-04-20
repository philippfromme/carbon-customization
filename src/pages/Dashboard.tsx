import { Grid, Column, Tile, ClickableTile, Tag, Button } from '@carbon/react';
import { ArrowRight, CheckmarkFilled, WarningFilled, Time } from '@carbon/icons-react';

const stats = [
  { label: 'Active processes', value: '1,284', tone: 'orange' },
  { label: 'Completed today', value: '326', tone: 'green' },
  { label: 'Incidents', value: '7', tone: 'red' },
  { label: 'Avg. duration', value: '4m 12s', tone: 'navy' },
];

export default function Dashboard() {
  return (
    <div>
      <header style={{ marginBottom: '2rem' }}>
        <Tag type="warm-gray" size="sm">Live</Tag>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 700, margin: '0.5rem 0 0.25rem' }}>
          Welcome back to <span style={{ color: 'var(--cam-orange)' }}>Camunda</span>
        </h1>
        <p style={{ color: '#455160', fontSize: '1rem', maxWidth: 640 }}>
          Orchestrate every process across people, systems, and devices. Built with IBM Carbon, themed for Camunda.
        </p>
      </header>

      <Grid narrow style={{ marginBottom: '2rem' }}>
        {stats.map((s) => (
          <Column key={s.label} sm={2} md={2} lg={4}>
            <Tile style={{ padding: '1.25rem', borderTop: `3px solid ${toneColor(s.tone)}` }}>
              <div style={{ color: '#455160', fontSize: '0.875rem' }}>{s.label}</div>
              <div style={{ fontSize: '2rem', fontWeight: 700, marginTop: '0.5rem' }}>{s.value}</div>
            </Tile>
          </Column>
        ))}
      </Grid>

      <Grid narrow>
        <Column sm={4} md={4} lg={8}>
          <Tile style={{ padding: '1.5rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Recent process instances</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {recent.map((r) => (
                <li
                  key={r.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.75rem 0',
                    borderBottom: '1px solid #E1E6EB',
                  }}
                >
                  <StatusIcon status={r.status} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 500 }}>{r.name}</div>
                    <div style={{ color: '#8A95A1', fontSize: '0.8125rem' }}>{r.id} · {r.when}</div>
                  </div>
                  <Tag type={r.status === 'ok' ? 'green' : r.status === 'warn' ? 'magenta' : 'gray'} size="sm">
                    {r.status === 'ok' ? 'Completed' : r.status === 'warn' ? 'Incident' : 'Running'}
                  </Tag>
                </li>
              ))}
            </ul>
            <Button kind="ghost" renderIcon={ArrowRight} style={{ marginTop: '1rem' }}>
              View all instances
            </Button>
          </Tile>
        </Column>

        <Column sm={4} md={4} lg={8}>
          <Grid narrow>
            {quickActions.map((a) => (
              <Column key={a.title} sm={4} md={4} lg={8}>
                <ClickableTile style={{ padding: '1.25rem', height: '100%' }}>
                  <h4 style={{ marginBottom: '0.5rem' }}>{a.title}</h4>
                  <p style={{ color: '#455160', fontSize: '0.875rem' }}>{a.body}</p>
                </ClickableTile>
              </Column>
            ))}
          </Grid>
        </Column>
      </Grid>
    </div>
  );
}

function toneColor(t: string) {
  return t === 'orange' ? 'var(--cam-orange)'
    : t === 'green' ? '#10B981'
    : t === 'red' ? '#EF4444'
    : 'var(--cam-navy-700)';
}

function StatusIcon({ status }: { status: string }) {
  if (status === 'ok') return <CheckmarkFilled style={{ color: '#10B981' }} />;
  if (status === 'warn') return <WarningFilled style={{ color: '#EF4444' }} />;
  return <Time style={{ color: 'var(--cam-orange)' }} />;
}

const recent = [
  { id: 'pi-2032841', name: 'Order fulfillment',     status: 'ok',   when: '2 min ago' },
  { id: 'pi-2032840', name: 'Customer onboarding',   status: 'run',  when: '4 min ago' },
  { id: 'pi-2032839', name: 'Loan approval',         status: 'warn', when: '12 min ago' },
  { id: 'pi-2032838', name: 'Invoice processing',    status: 'ok',   when: '18 min ago' },
  { id: 'pi-2032837', name: 'Shipment routing',      status: 'run',  when: '24 min ago' },
];

const quickActions = [
  { title: 'Deploy a process',   body: 'Upload a BPMN diagram and start orchestrating in seconds.' },
  { title: 'Open Web Modeler',   body: 'Design BPMN, DMN, and Forms collaboratively in the cloud.' },
  { title: 'Inspect incidents',  body: 'Resolve failures fast with full context and audit trails.' },
  { title: 'Connector catalog',  body: 'Connect to REST, Kafka, Slack, AWS, and 100+ integrations.' },
];
