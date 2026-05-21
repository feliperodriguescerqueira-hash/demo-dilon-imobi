import KpiCard from '../ui/KpiCard';
import Badge from '../ui/Badge';

const portfolios = [
  {
    imovel: 'Edifício Pinheiros Tower',
    qts: 24,
    tipo: 'Residencial',
    proprietario: 'Construtora Delta',
    repasse: 'R$ 48.000/mês',
    status: 'Regular',
  },
  {
    imovel: 'Condomínio Primavera',
    qts: 12,
    tipo: 'Residencial',
    proprietario: 'João Alves',
    repasse: 'R$ 22.800/mês',
    status: 'Regular',
  },
  {
    imovel: 'Park Commerce Center',
    qts: 8,
    tipo: 'Comercial',
    proprietario: 'Fundo Imobiliário XP',
    repasse: 'R$ 38.400/mês',
    status: 'Inadimplência',
  },
  {
    imovel: 'Residencial Vista Verde',
    qts: 6,
    tipo: 'Residencial',
    proprietario: 'Família Souza',
    repasse: 'R$ 14.400/mês',
    status: 'Regular',
  },
];

export default function Admin() {
  return (
    <div style={{ padding: 24 }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3,1fr)',
          gap: 16,
          marginBottom: 24,
        }}
      >
        <KpiCard
          label="Imóveis Administrados"
          value="50"
          sub="4 portfólios ativos"
          accent="var(--gold)"
        />
        <KpiCard
          label="Repasse Total"
          value="R$ 123,6k"
          sub="Mensal líquido"
          accent="var(--green)"
        />
        <KpiCard
          label="Inadimplência"
          value="2"
          sub="R$ 4.800 em aberto"
          accent="var(--red)"
        />
      </div>

      <div className="card">
        <div className="card-title">🏢 Portfólios sob Gestão</div>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>Empreendimento</th>
                <th>Unidades</th>
                <th>Tipo</th>
                <th>Proprietário</th>
                <th>Repasse</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {portfolios.map((p, i) => (
                <tr key={i}>
                  <td>
                    <b>{p.imovel}</b>
                  </td>
                  <td>{p.qts} unids.</td>
                  <td>{p.tipo}</td>
                  <td>{p.proprietario}</td>
                  <td style={{ fontWeight: 700, color: 'var(--green)' }}>
                    {p.repasse}
                  </td>
                  <td>
                    <Badge
                      label={p.status}
                      type={
                        p.status === 'Regular' ? 'badge-green' : 'badge-red'
                      }
                    />
                  </td>
                  <td>
                    <button className="action-btn">📊 Relatório</button>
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
