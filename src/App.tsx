import { Route, Routes } from 'react-router-dom';
import Shell from './components/Shell';
import Dashboard from './pages/Dashboard';
import Processes from './pages/Processes';
import Tasks from './pages/Tasks';
import Components from './pages/Components';
import Custom from './pages/Custom';

export default function App() {
  return (
    <Shell>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/processes" element={<Processes />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/components" element={<Components />} />
        <Route path="/custom" element={<Custom />} />
      </Routes>
    </Shell>
  );
}
