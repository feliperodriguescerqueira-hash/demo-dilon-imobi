const navItems = [
  { page: 'dashboard', icon: '📊', label: 'Dashboard' },
  { page: 'venda', icon: '🏷️', label: 'À Venda', badge: 24, group: 'Imóveis' },
  { page: 'locacao', icon: '🔑', label: 'Locação', badge: 18 },
  { page: 'admin', icon: '🏢', label: 'Administração', badge: 12 },
  { page: 'clientes', icon: '👥', label: 'Clientes', group: 'Comercial' },
  { page: 'pipeline', icon: '📌', label: 'Pipeline', badge: 7, badgeRed: true },
  { page: 'agenda', icon: '📅', label: 'Agenda' },
  { page: 'contratos', icon: '📄', label: 'Contratos', group: 'Financeiro' },
];

export default function Sidebar({ current, onNavigate }) {
  let lastGroup = null;

  return (
    <div
      style={{
        width: 220,
        background: 'var(--navy)',
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        flexShrink: 0,
        position: 'sticky',
        top: 0,
        height: '100vh',
        overflowY: 'auto',
      }}
    >
      {/* Logo */}
      <div
        style={{
          padding: '20px 16px 16px',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 36,
              height: 36,
              background: 'var(--gold)',
              borderRadius: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 18,
            }}
          >
            🏠
          </div>
          <div>
            <div style={{ color: 'white', fontSize: 15, fontWeight: 700 }}>
              ImobPro
            </div>
            <div
              style={{
                color: 'rgba(255,255,255,0.4)',
                fontSize: 10,
                letterSpacing: '.8px',
                textTransform: 'uppercase',
              }}
            >
              Sistema Imobiliário
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ padding: '12px 8px', flex: 1 }}>
        {navItems.map((item) => {
          const showGroup = item.group && item.group !== lastGroup;
          if (item.group) lastGroup = item.group;
          return (
            <div key={item.page}>
              {showGroup && (
                <div
                  style={{
                    color: 'rgba(255,255,255,0.3)',
                    fontSize: 9,
                    fontWeight: 600,
                    letterSpacing: '1.2px',
                    textTransform: 'uppercase',
                    padding: '8px 10px 4px',
                  }}
                >
                  {item.group}
                </div>
              )}
              <div
                onClick={() => onNavigate(item.page)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '9px 12px',
                  borderRadius: 'var(--radius-sm)',
                  cursor: 'pointer',
                  marginBottom: 1,
                  color:
                    current === item.page
                      ? 'var(--gold2)'
                      : 'rgba(255,255,255,0.55)',
                  background:
                    current === item.page
                      ? 'rgba(201,150,58,0.18)'
                      : 'transparent',
                  border:
                    current === item.page
                      ? '1px solid rgba(201,150,58,0.25)'
                      : '1px solid transparent',
                  fontSize: 13,
                  fontWeight: 500,
                  transition: 'all .15s',
                }}
                onMouseEnter={(e) => {
                  if (current !== item.page)
                    e.currentTarget.style.background = 'rgba(255,255,255,0.07)';
                }}
                onMouseLeave={(e) => {
                  if (current !== item.page)
                    e.currentTarget.style.background = 'transparent';
                }}
              >
                <span style={{ width: 18, textAlign: 'center', fontSize: 16 }}>
                  {item.icon}
                </span>
                <span style={{ flex: 1 }}>{item.label}</span>
                {item.badge && (
                  <span
                    style={{
                      background: item.badgeRed ? '#e74c3c' : 'var(--gold)',
                      color: item.badgeRed ? 'white' : 'var(--navy)',
                      fontSize: 10,
                      fontWeight: 700,
                      padding: '1px 6px',
                      borderRadius: 10,
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </nav>

      {/* User */}
      <div
        style={{
          padding: '12px 8px',
          borderTop: '1px solid rgba(255,255,255,0.07)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '10px 12px',
            background: 'rgba(255,255,255,0.05)',
            borderRadius: 'var(--radius-sm)',
            cursor: 'pointer',
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: 'var(--gold)',
              color: 'var(--navy)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 12,
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            JC
          </div>
          <div>
            <div style={{ color: 'white', fontSize: 12, fontWeight: 600 }}>
              João Carlos
            </div>
            <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: 10 }}>
              Diretor Comercial
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
