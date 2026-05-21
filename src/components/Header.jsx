const pageTitles = {
  dashboard: {
    title: 'Dashboard',
    sub: 'ImobPro · Visão Geral',
    action: '+ Novo Imóvel',
  },
  venda: {
    title: 'Imóveis à Venda',
    sub: 'ImobPro · Carteira de Vendas',
    action: '+ Cadastrar Imóvel',
  },
  locacao: {
    title: 'Imóveis para Locação',
    sub: 'ImobPro · Carteira de Locação',
    action: '+ Cadastrar Imóvel',
  },
  admin: {
    title: 'Administração de Imóveis',
    sub: 'ImobPro · Portfólios',
    action: '+ Novo Portfólio',
  },
  clientes: {
    title: 'Gestão de Clientes',
    sub: 'ImobPro · CRM · 127 clientes',
    action: '+ Novo Cliente',
  },
  pipeline: {
    title: 'Pipeline de Vendas',
    sub: 'ImobPro · Follow-up · Funil',
    action: '+ Novo Lead',
  },
  agenda: {
    title: 'Agenda & Follow-up',
    sub: 'ImobPro · Compromissos',
    action: '+ Compromisso',
  },
  contratos: {
    title: 'Contratos',
    sub: 'ImobPro · Gestão de Contratos',
    action: '+ Novo Contrato',
  },
};

export default function Header({ current }) {
  const cfg = pageTitles[current] || pageTitles.dashboard;
  return (
    <header
      style={{
        height: 56,
        background: 'white',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 24px',
        gap: 16,
        flexShrink: 0,
        position: 'sticky',
        top: 0,
        zIndex: 10,
      }}
    >
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--navy)' }}>
          {cfg.title}
        </div>
        <div style={{ fontSize: 12, color: 'var(--text3)' }}>{cfg.sub}</div>
      </div>
      <button
        className="btn btn-outline btn-sm"
        onClick={() => alert('🔔 3 notificações novas')}
      >
        🔔 Alertas{' '}
        <span
          style={{
            background: '#e74c3c',
            color: 'white',
            borderRadius: 10,
            padding: '1px 5px',
            fontSize: 10,
          }}
        >
          3
        </span>
      </button>
      <button
        className="btn btn-primary btn-sm"
        onClick={() => alert(cfg.action)}
      >
        {cfg.action}
      </button>
    </header>
  );
}
