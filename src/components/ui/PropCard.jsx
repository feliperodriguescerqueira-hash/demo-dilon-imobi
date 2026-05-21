import Badge from './Badge';

const bgColors = {
  Disponível: '#e8f5ee',
  Alugado: '#e8f0fd',
  'Visita Agendada': '#e8f0fd',
  Proposta: '#fdf0e8',
  Reservado: '#fef5e4',
};

export default function PropCard({ imovel }) {
  const {
    emoji,
    tipo,
    title,
    bairro,
    cidade,
    preco,
    area,
    qts,
    banheiros,
    vagas,
    status,
    corretor,
    cod,
  } = imovel;
  return (
    <div
      className="prop-card"
      style={{
        background: 'white',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'all .15s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '';
        e.currentTarget.style.transform = '';
      }}
    >
      <div
        style={{
          height: 140,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 42,
          background: bgColors[status] || '#f5f5f5',
          position: 'relative',
        }}
      >
        {emoji}
        <div style={{ position: 'absolute', top: 10, left: 10 }}>
          <Badge label={tipo} type="badge-gray" />
        </div>
        <div style={{ position: 'absolute', top: 10, right: 10 }}>
          <Badge label={status} />
        </div>
      </div>
      <div style={{ padding: 14 }}>
        <div
          style={{
            fontSize: 18,
            fontWeight: 700,
            color: 'var(--navy)',
            marginBottom: 4,
          }}
        >
          {preco}
        </div>
        <div style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 6 }}>
          📍 {bairro}, {cidade}
        </div>
        <div
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: 'var(--navy)',
            marginBottom: 8,
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: 'flex',
            gap: 12,
            fontSize: 12,
            color: 'var(--text2)',
            marginBottom: 10,
          }}
        >
          {qts > 0 && <span>🛏️ {qts}</span>}
          {banheiros > 0 && <span>🚿 {banheiros}</span>}
          <span>📐 {area}</span>
          {vagas > 0 && <span>🚗 {vagas}</span>}
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: 10,
            borderTop: '1px solid var(--border)',
            fontSize: 11,
            color: 'var(--text3)',
          }}
        >
          <span>{cod}</span>
          <span>👤 {corretor}</span>
        </div>
      </div>
    </div>
  );
}
