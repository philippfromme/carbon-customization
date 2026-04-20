import { useState } from 'react';
import {
  Tile, Tag, Button, Checkbox, TextInput, Form, FormGroup, Stack,
} from '@carbon/react';

const seed = [
  { id: 't1', title: 'Approve PO #4821',           assignee: 'You',         priority: 'High' },
  { id: 't2', title: 'Review onboarding form',     assignee: 'Team Sales',  priority: 'Medium' },
  { id: 't3', title: 'Verify shipment address',    assignee: 'You',         priority: 'Low' },
  { id: 't4', title: 'Confirm invoice #99812',     assignee: 'Team Finance',priority: 'High' },
];

export default function Tasks() {
  const [done, setDone] = useState<Record<string, boolean>>({});

  return (
    <div>
      <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.25rem' }}>Tasks</h1>
      <p style={{ color: '#455160', marginBottom: '1.5rem' }}>Human tasks awaiting action.</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <Tile style={{ padding: '1.25rem' }}>
          <h3 style={{ marginBottom: '1rem' }}>Inbox</h3>
          <Stack gap={4}>
            {seed.map((t) => (
              <div key={t.id} style={{
                display: 'flex', alignItems: 'center', gap: '0.75rem',
                padding: '0.5rem 0', borderBottom: '1px solid #E1E6EB',
              }}>
                <Checkbox
                  id={t.id}
                  labelText=""
                  checked={!!done[t.id]}
                  onChange={(_, { checked }) => setDone((d) => ({ ...d, [t.id]: checked }))}
                />
                <div style={{ flex: 1 }}>
                  <div style={{
                    fontWeight: 500,
                    textDecoration: done[t.id] ? 'line-through' : 'none',
                    color: done[t.id] ? '#8A95A1' : 'inherit',
                  }}>
                    {t.title}
                  </div>
                  <div style={{ color: '#8A95A1', fontSize: '0.8125rem' }}>{t.assignee}</div>
                </div>
                <Tag size="sm" type={t.priority === 'High' ? 'red' : t.priority === 'Medium' ? 'magenta' : 'gray'}>
                  {t.priority}
                </Tag>
              </div>
            ))}
          </Stack>
        </Tile>

        <Tile style={{ padding: '1.25rem' }}>
          <h3 style={{ marginBottom: '1rem' }}>Approve PO #4821</h3>
          <Form onSubmit={(e) => e.preventDefault()}>
            <Stack gap={5}>
              <TextInput id="vendor" labelText="Vendor" defaultValue="Acme Logistics GmbH" />
              <TextInput id="amount" labelText="Amount (EUR)" defaultValue="12,480.00" />
              <FormGroup legendText="Decision">
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <Button kind="primary">Approve</Button>
                  <Button kind="secondary">Request changes</Button>
                  <Button kind="danger--ghost">Reject</Button>
                </div>
              </FormGroup>
            </Stack>
          </Form>
        </Tile>
      </div>
    </div>
  );
}
