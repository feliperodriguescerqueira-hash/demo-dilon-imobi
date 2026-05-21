import { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Slidebar';
import Dashboard from './components/pages/Dashboard';
import Imoveis from './components/pages/Imoveis';
import Admin from './components/pages/Admin';
import Clientes from './components/pages/Clientes';
import Pipeline from './components/pages/Pipeline';
import Agenda from './components/pages/Agenda';
import Contratos from './components/pages/Contratos';
import { imoveisVenda, imoveisLocacao } from './data/data';

export default function App() {
  const [page, setPage] = useState('dashboard');

  const renderPage = () => {
    switch (page) {
      case 'dashboard':
        return <Dashboard onNavigate={setPage} />;
      case 'venda':
        return <Imoveis data={imoveisVenda} />;
      case 'locacao':
        return <Imoveis data={imoveisLocacao} />;
      case 'admin':
        return <Admin />;
      case 'clientes':
        return <Clientes />;
      case 'pipeline':
        return <Pipeline />;
      case 'agenda':
        return <Agenda />;
      case 'contratos':
        return <Contratos />;
      default:
        return <Dashboard onNavigate={setPage} />;
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar current={page} onNavigate={setPage} />
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          minWidth: 0,
          overflow: 'hidden',
        }}
      >
        <Header current={page} />
        <div style={{ flex: 1, overflowY: 'auto' }}>{renderPage()}</div>
      </div>
    </div>
  );
}
