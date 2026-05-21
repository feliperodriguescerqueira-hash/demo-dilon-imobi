import KpiCard from '../ui/KpiCard';
import { pipelineStages } from '../../data/data';

const priColors = { alta: '#e74c3c', media: '#e67e22', baixa: '#95a5a6' };

export default function Pipeline() {
  return (
    <div style={{ padding: 24 }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4,1fr)',
          gap: 12,
          marginBottom: 20,
        }}
      >
        <KpiCard
          label="Em Prospecção"
          value="8"
          sub="Potencial R$ 2,1M"
          accent="var(--gold)"
        />
        <KpiCard
          label="Em Negociação"
          value="5"
          sub="Potencial R$ 4,8M"
          accent="#1a4a8a"
        />
        <KpiCard
          label="Fechados (mês)"
          value="3"
          sub="Total R$ 3,2M"
          accent="var(--green)"
        />
        <KpiCard
          label="Conversão"
          value="38%"
          sub="Meta: 40%"
          accent="#8a1a1a"
        />
      </div>

      <div className="pipeline">
        {pipelineStages.map((stage) => (
          <div key={stage.id} className="pipeline-col">
            <div className="pipeline-header">
              <span style={{ color: stage.color }}>{stage.label}</span>
              <span className="pipeline-count">{stage.cards.length}</span>
            </div>
            <div className="pipeline-items">
              {stage.cards.map((c, i) => (
                <div
                  key={i}
                  className="pipeline-card"
                  onClick={() => alert(`${c.nome}\n${c.interesse}`)}
                >
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: 'var(--navy)',
                      marginBottom: 3,
                    }}
                  >
                    {c.nome}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: 'var(--text3)',
                      marginBottom: 6,
                    }}
                  >
                    {c.interesse}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <span style={{ fontSize: 10, color: 'var(--text3)' }}>
                      🕐 {c.data}
                    </span>
                    <div
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: priColors[c.pri],
                      }}
                    />
                  </div>
                </div>
              ))}
              <div
                style={{
                  textAlign: 'center',
                  marginTop: 'auto',
                  paddingTop: 8,
                }}
              >
                <button className="action-btn">+ Adicionar</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: 12,
          display: 'flex',
          gap: 12,
          fontSize: 11,
          color: 'var(--text3)',
        }}
      >
        {Object.entries(priColors).map(([k, v]) => (
          <div
            key={k}
            style={{ display: 'flex', alignItems: 'center', gap: 4 }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: v,
              }}
            />
            {k.charAt(0).toUpperCase() + k.slice(1)} prioridade
          </div>
        ))}
      </div>
    </div>
  );
}
