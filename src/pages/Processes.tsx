import {
  DataTable, Table, TableHead, TableRow, TableHeader, TableBody, TableCell,
  TableContainer, TableToolbar, TableToolbarContent, TableToolbarSearch,
  Button, Tag,
} from '@carbon/react';
import { Add } from '@carbon/icons-react';

const headers = [
  { key: 'name',     header: 'Process' },
  { key: 'version',  header: 'Version' },
  { key: 'instances', header: 'Instances' },
  { key: 'incidents', header: 'Incidents' },
  { key: 'status',   header: 'Status' },
];

const rows = [
  { id: '1', name: 'Order fulfillment',   version: 'v12', instances: 412, incidents: 0, status: 'Healthy' },
  { id: '2', name: 'Customer onboarding', version: 'v8',  instances: 238, incidents: 2, status: 'Warning' },
  { id: '3', name: 'Loan approval',       version: 'v3',  instances: 91,  incidents: 5, status: 'Critical' },
  { id: '4', name: 'Invoice processing',  version: 'v22', instances: 503, incidents: 0, status: 'Healthy' },
  { id: '5', name: 'Shipment routing',    version: 'v6',  instances: 40,  incidents: 0, status: 'Healthy' },
];

export default function Processes() {
  return (
    <div>
      <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.25rem' }}>Processes</h1>
      <p style={{ color: '#455160', marginBottom: '1.5rem' }}>
        Deployed BPMN process definitions across your cluster.
      </p>

      <DataTable rows={rows} headers={headers}>
        {({ rows, headers, getHeaderProps, getRowProps, getTableProps, onInputChange }) => (
          <TableContainer>
            <TableToolbar>
              <TableToolbarContent>
                <TableToolbarSearch onChange={onInputChange as never} />
                <Button renderIcon={Add} kind="primary">Deploy process</Button>
              </TableToolbarContent>
            </TableToolbar>
            <Table {...getTableProps()}>
              <TableHead>
                <TableRow>
                  {headers.map((h) => (
                    <TableHeader {...getHeaderProps({ header: h })} key={h.key}>
                      {h.header}
                    </TableHeader>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((row) => (
                  <TableRow {...getRowProps({ row })} key={row.id}>
                    {row.cells.map((cell) => (
                      <TableCell key={cell.id}>
                        {cell.info.header === 'status' ? <StatusTag value={String(cell.value)} /> : cell.value}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </DataTable>
    </div>
  );
}

function StatusTag({ value }: { value: string }) {
  const map: Record<string, 'green' | 'magenta' | 'red'> = {
    Healthy: 'green', Warning: 'magenta', Critical: 'red',
  };
  return <Tag type={map[value] ?? 'gray'} size="sm">{value}</Tag>;
}
