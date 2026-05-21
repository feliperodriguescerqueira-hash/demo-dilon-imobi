import KpiCard from '../ui/KpiCard';
import Badge from '../ui/Badge';
import { contratosData } from '../../data/data';

export default function Contratos() {
  return (
    <div style={{ padding: 24 }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3,1fr)',
          gap: 16,
          marginBottom: 20,
        }}
      >
        <KpiCard
          label="Contratos Ativos"
          value="34"
          sub="Locação: 28 · Venda: 6"
          accent="var(--green)"
        />
        <KpiCard
          label="Vencendo em 30 dias"
          value="3"
          sub="Ação imediata necessária"
          accent="var(--orange)"
        />
        <KpiCard
          label="Receita Contratada"
          value="R$ 123,6k"
          sub="Mensal recorrente"
          accent="var(--gold)"
        />
      </div>

      <div className="card">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 16,
          }}
        >
          <div className="card-title" style={{ marginBottom: 0 }}>
            📄 Contratos Recentes
          </div>
          <button className="btn btn-primary btn-sm">+ Novo Contrato</button>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>Código</th>
                <th>Tipo</th>
                <th>Imóvel</th>
                <th>Cliente</th>
                <th>Valor</th>
                <th>Vigência</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {contratosData.map((c) => (
                <tr key={c.cod}>
                  <td style={{ fontWeight: 700, color: 'var(--navy)' }}>
                    {c.cod}
                  </td>
                  <td>
                    <Badge
                      label={c.tipo}
                      type={c.tipo === 'Venda' ? 'badge-blue' : 'badge-gold'}
                    />
                  </td>
                  <td style={{ fontSize: 12 }}>{c.imovel}</td>
                  <td>{c.cliente}</td>
                  <td style={{ fontWeight: 700, color: 'var(--green)' }}>
                    {c.valor}
                  </td>
                  <td style={{ fontSize: 12, color: 'var(--text2)' }}>
                    {c.inicio}
                    {c.fim !== '–' ? ` → ${c.fim}` : ''}
                  </td>
                  <td>
                    <Badge label={c.status} />
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <button className="action-btn">📄</button>
                      <button className="action-btn">🔄</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
