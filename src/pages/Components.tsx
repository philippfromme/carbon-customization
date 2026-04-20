import {
  Tile, Button, Tag, TextInput, Dropdown, Toggle, ProgressBar,
  InlineNotification, CodeSnippet, Stack,
} from '@carbon/react';

export default function Components() {
  return (
    <div>
      <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.25rem' }}>Component showcase</h1>
      <p style={{ color: '#455160', marginBottom: '1.5rem' }}>
        Carbon components rendered with Camunda's brand tokens, fonts, and accents.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
        <Tile style={{ padding: '1.25rem' }}>
          <h3 style={{ marginBottom: '1rem' }}>Buttons</h3>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <Button kind="primary">Primary</Button>
            <Button kind="secondary">Secondary</Button>
            <Button kind="tertiary">Tertiary</Button>
            <Button kind="ghost">Ghost</Button>
            <Button kind="danger">Danger</Button>
          </div>
        </Tile>

        <Tile style={{ padding: '1.25rem' }}>
          <h3 style={{ marginBottom: '1rem' }}>Tags</h3>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <Tag type="red">Critical</Tag>
            <Tag type="magenta">Warning</Tag>
            <Tag type="green">Healthy</Tag>
            <Tag type="blue">Info</Tag>
            <Tag type="warm-gray">Draft</Tag>
          </div>
        </Tile>

        <Tile style={{ padding: '1.25rem' }}>
          <h3 style={{ marginBottom: '1rem' }}>Inputs</h3>
          <Stack gap={5}>
            <TextInput id="proc-name" labelText="Process name" placeholder="order-fulfillment" />
            <Dropdown
              id="env"
              titleText="Environment"
              label="Production"
              items={['Production', 'Staging', 'Development']}
            />
            <Toggle id="autoscale" labelText="Auto-scale workers" defaultToggled />
          </Stack>
        </Tile>

        <Tile style={{ padding: '1.25rem' }}>
          <h3 style={{ marginBottom: '1rem' }}>Progress &amp; feedback</h3>
          <Stack gap={5}>
            <ProgressBar label="Deployment" value={68} max={100} helperText="68% complete" />
            <InlineNotification
              kind="success"
              title="Deployed"
              subtitle="Process v12 is now live in Production."
              hideCloseButton
            />
            <CodeSnippet type="single">
              {'zbctl deploy resource order-fulfillment.bpmn'}
            </CodeSnippet>
          </Stack>
        </Tile>
      </div>

      <Tile style={{ padding: '1.25rem', marginTop: '1rem' }}>
        <h3 style={{ marginBottom: '0.75rem' }}>Typography</h3>
        <p style={{ color: '#455160', marginBottom: '1rem' }}>
          Body text uses <strong>Inter</strong>, code uses <strong>JetBrains Mono</strong> — overriding Carbon's default IBM Plex.
        </p>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 700 }}>The quick brown fox</h1>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 600 }}>jumps over the lazy dog</h2>
        <p style={{ fontSize: '1rem' }}>0123456789 — Camunda orchestrates every process.</p>
        <code>const orchestrate = (process) =&gt; process.run();</code>
      </Tile>
    </div>
  );
}
