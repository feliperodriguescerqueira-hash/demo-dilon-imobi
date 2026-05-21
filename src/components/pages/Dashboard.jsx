import KpiCard from '../ui/KpiCard';
import { agendaData } from '../../data/data';

export default function Dashboard({ onNavigate }) {
  return (
    <div style={{ padding: 24 }}>
      {/* KPIs */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4,1fr)',
          gap: 16,
          marginBottom: 24,
        }}
      >
        <KpiCard
          label="Imóveis Ativos"
          value="54"
          sub="24 venda · 18 locação · 12 admin"
          trend="↑ +3 este mês"
          trendUp
          icon="🏠"
          accent="var(--gold)"
        />
        <KpiCard
          label="Receita Mensal"
          value="R$ 48,2k"
          sub="Aluguéis + comissões"
          trend="↑ +12% vs anterior"
          trendUp
          icon="💰"
          accent="var(--green)"
        />
        <KpiCard
          label="Clientes Ativos"
          value="127"
          sub="43 em negociação"
          trend="↑ +8 novos este mês"
          trendUp
          icon="👥"
          accent="#1a4a8a"
        />
        <KpiCard
          label="Contratos Vigentes"
          value="38"
          sub="3 vencem em 30 dias"
          trend="⚠️ 3 para renovar"
          icon="📄"
          accent="#8a1a1a"
        />
      </div>

      {/* Mid section */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr',
          gap: 16,
          marginBottom: 24,
        }}
      >
        {/* Activity */}
        <div className="card">
          <div className="card-title">📌 Atividades Recentes</div>
          {[
            {
              dot: '✅',
              bg: '#e8f5ee',
              text: (
                <>
                  <b>Contrato assinado</b> — Casa Morumbi (L-0892) · Fam.
                  Carvalho
                </>
              ),
              time: 'Hoje às 11:00',
            },
            {
              dot: '📞',
              bg: '#e8f0fd',
              text: (
                <>
                  <b>Follow-up realizado</b> — Beatriz Souza sobre V-1043
                  (Moema)
                </>
              ),
              time: 'Hoje às 09:30',
            },
            {
              dot: '📋',
              bg: '#fef5e4',
              text: (
                <>
                  <b>Nova proposta recebida</b> — Ricardo Ferreira para Galpão
                  L-0896
                </>
              ),
              time: 'Ontem às 17:45',
            },
            {
              dot: '⚠️',
              bg: '#fdecea',
              text: (
                <>
                  <b>Contrato vencendo</b> — Apto Vila Madelena (L-0887) em 28
                  dias
                </>
              ),
              time: 'Ontem às 08:00',
            },
            {
              dot: '🏠',
              bg: '#e8f5ee',
              text: (
                <>
                  <b>Novo imóvel captado</b> — Casa em Lapa, 3 qts, R$ 980.000
                </>
              ),
              time: '2 dias atrás',
            },
            {
              dot: '🌟',
              bg: '#f5e8fd',
              text: (
                <>
                  <b>Venda concluída</b> — Casa Alphaville V-1001 · R$ 1.750.000
                </>
              ),
              time: '3 dias atrás',
            },
          ].map((a, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                gap: 12,
                padding: '12px 0',
                borderBottom: '1px solid var(--border)',
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  background: a.bg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 14,
                  flexShrink: 0,
                }}
              >
                {a.dot}
              </div>
              <div>
                <div
                  style={{
                    fontSize: 13,
                    color: 'var(--text)',
                    lineHeight: 1.4,
                  }}
                >
                  {a.text}
                </div>
                <div
                  style={{ fontSize: 11, color: 'var(--text3)', marginTop: 2 }}
                >
                  {a.time}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Metas */}
          <div className="card">
            <div className="card-title">🎯 Meta Mensal</div>
            {[
              {
                label: 'Vendas',
                val: 'R$ 3,2M / R$ 5M',
                pct: 64,
                color: 'var(--gold)',
              },
              { label: 'Locações', val: '11 / 15', pct: 73, color: '#1a4a8a' },
              {
                label: 'Captações',
                val: '7 / 10',
                pct: 70,
                color: 'var(--green)',
              },
            ].map((m) => (
              <div key={m.label} style={{ marginBottom: 12 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 4,
                    fontSize: 12,
                  }}
                >
                  <span style={{ color: 'var(--text2)' }}>{m.label}</span>
                  <span style={{ fontWeight: 700, color: 'var(--navy)' }}>
                    {m.val}
                  </span>
                </div>
                <div className="prog-bar">
                  <div
                    className="prog-fill"
                    style={{ width: `${m.pct}%`, background: m.color }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Portfolio */}
          <div className="card">
            <div className="card-title">📊 Portfolio por Tipo</div>
            {[
              { label: 'Apartamentos', val: 22, color: 'var(--gold)' },
              { label: 'Casas', val: 18, color: '#1a4a8a' },
              { label: 'Comercial', val: 9, color: 'var(--green)' },
              { label: 'Terrenos', val: 5, color: '#8a4a1a' },
            ].map((p) => (
              <div
                key={p.label}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  marginBottom: 8,
                }}
              >
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    background: p.color,
                    flexShrink: 0,
                  }}
                />
                <span style={{ fontSize: 12, color: 'var(--text2)', flex: 1 }}>
                  {p.label}
                </span>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: 'var(--navy)',
                  }}
                >
                  {p.val}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {/* Corretores */}
        <div className="card">
          <div className="card-title">🔑 Corretores — Top Performance</div>
          <table>
            <thead>
              <tr>
                <th>Corretor</th>
                <th>Vendas</th>
                <th>Locações</th>
                <th>Comissão</th>
              </tr>
            </thead>
            <tbody>
              {[
                { nome: 'Ana Lima', v: 3, l: 5, c: 'R$ 18.400' },
                { nome: 'Rafael Torres', v: 2, l: 4, c: 'R$ 14.200' },
                { nome: 'Marina Costa', v: 4, l: 1, c: 'R$ 21.000' },
                { nome: 'Carlos Mendes', v: 1, l: 3, c: 'R$ 9.800' },
              ].map((r) => (
                <tr key={r.nome}>
                  <td>
                    <b>{r.nome}</b>
                  </td>
                  <td>{r.v}</td>
                  <td>{r.l}</td>
                  <td style={{ color: 'var(--green)', fontWeight: 700 }}>
                    {r.c}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Agenda */}
        <div className="card">
          <div className="card-title">📅 Agenda de Hoje</div>
          {agendaData.slice(0, 4).map((a, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                gap: 10,
                alignItems: 'center',
                padding: '8px 0',
                borderBottom: '1px solid var(--border)',
              }}
            >
              <div style={{ flex: '0 0 45px', textAlign: 'center' }}>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: 'var(--navy)',
                  }}
                >
                  {a.hora}
                </div>
              </div>
              <div
                style={{
                  width: 3,
                  height: 32,
                  background: a.cor,
                  borderRadius: 2,
                  flexShrink: 0,
                }}
              />
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: 'var(--navy)',
                  }}
                >
                  {a.titulo}
                </div>
                <div style={{ fontSize: 11, color: 'var(--text3)' }}>
                  {a.sub}
                </div>
              </div>
              <span className="badge badge-gray" style={{ fontSize: 10 }}>
                {a.tipo}
              </span>
            </div>
          ))}
          <div style={{ marginTop: 10, textAlign: 'center' }}>
            <button
              className="btn btn-outline btn-sm"
              onClick={() => onNavigate('agenda')}
            >
              Ver agenda completa →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
