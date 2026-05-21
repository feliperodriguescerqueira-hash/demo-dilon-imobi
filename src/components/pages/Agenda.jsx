import { agendaData } from '../../data/data';

export default function Agenda() {
  return (
    <div style={{ padding: 24 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 20,
        }}
      >
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-outline btn-sm">← Anterior</button>
          <button
            className="btn btn-outline btn-sm"
            style={{ fontWeight: 700, color: 'var(--navy)' }}
          >
            Hoje — Qua, 21 Mai 2025
          </button>
          <button className="btn btn-outline btn-sm">Próximo →</button>
        </div>
        <button className="btn btn-primary btn-sm">+ Compromisso</button>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 12,
          marginBottom: 20,
        }}
      >
        {agendaData.map((a, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              gap: 12,
              alignItems: 'flex-start',
              padding: 12,
              background: 'white',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-sm)',
              cursor: 'pointer',
            }}
          >
            <div
              style={{
                width: 3,
                borderRadius: 2,
                alignSelf: 'stretch',
                background: a.cor,
                flexShrink: 0,
              }}
            />
            <div style={{ flex: '0 0 60px', textAlign: 'center' }}>
              <div
                style={{ fontSize: 13, fontWeight: 700, color: 'var(--navy)' }}
              >
                {a.hora}
              </div>
              <div style={{ fontSize: 10, color: 'var(--text3)' }}>
                {a.tipo}
              </div>
            </div>
            <div
              style={{
                flex: 1,
                borderLeft: '1px solid var(--border)',
                paddingLeft: 12,
              }}
            >
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: 'var(--navy)',
                  marginBottom: 2,
                }}
              >
                {a.titulo}
              </div>
              <div style={{ fontSize: 11, color: 'var(--text3)' }}>{a.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Alertas */}
      <div className="card">
        <div className="card-title">🔔 Alertas de Follow-up</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div
            style={{
              padding: 10,
              background: '#fef5e4',
              border: '1px solid #f5d28a',
              borderRadius: 'var(--radius-sm)',
              fontSize: 13,
            }}
          >
            <b>Beatriz Souza</b> — sem contato há 3 dias · V-1043 (Moema)
            <button className="action-btn" style={{ marginLeft: 8 }}>
              Ligar agora
            </button>
          </div>
          <div
            style={{
              padding: 10,
              background: '#fdecea',
              border: '1px solid #f5b8b8',
              borderRadius: 'var(--radius-sm)',
              fontSize: 13,
            }}
          >
            <b>Contrato L-0887</b> — vence em 28 dias · Apto Vila Madalena
            <button className="action-btn" style={{ marginLeft: 8 }}>
              Renovar
            </button>
          </div>
          <div
            style={{
              padding: 10,
              background: '#e8f5ee',
              border: '1px solid #9fe1cb',
              borderRadius: 'var(--radius-sm)',
              fontSize: 13,
            }}
          >
            <b>Grupo ABC</b> — lead novo em prospecção há 5 dias
            <button className="action-btn" style={{ marginLeft: 8 }}>
              Agendar reunião
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
