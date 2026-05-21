import Badge from '../ui/Badge';
import { clientesData } from '../../data/data';

export default function Clientes() {
  return (
    <div style={{ padding: 24 }}>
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
            👥 Base de Clientes{' '}
            <span style={{ fontWeight: 400, color: 'var(--text3)' }}>
              ({clientesData.length})
            </span>
          </div>
          <button className="btn btn-primary btn-sm">+ Novo Cliente</button>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Tipo</th>
                <th>Interesse</th>
                <th>Orçamento</th>
                <th>Etapa</th>
                <th>Último Contato</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {clientesData.map((c) => (
                <tr key={c.id}>
                  <td>
                    <div style={{ fontWeight: 600, color: 'var(--navy)' }}>
                      {c.nome}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--text3)' }}>
                      {c.email}
                    </div>
                  </td>
                  <td>
                    <Badge label={c.tipo} type="badge-blue" />
                  </td>
                  <td style={{ fontSize: 12, maxWidth: 160 }}>{c.interesse}</td>
                  <td style={{ fontWeight: 600 }}>{c.orcamento}</td>
                  <td>
                    <Badge label={c.etapa} />
                  </td>
                  <td style={{ fontSize: 12, color: 'var(--text2)' }}>
                    {c.ultimoContato}
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <button
                        className="action-btn"
                        onClick={() => alert(`Follow-up: ${c.nome}`)}
                      >
                        📞
                      </button>
                      <button
                        className="action-btn"
                        onClick={() => alert(`Histórico: ${c.nome}`)}
                      >
                        🕐
                      </button>
                      <button
                        className="action-btn"
                        onClick={() => alert(`Editar: ${c.nome}`)}
                      >
                        ✏️
                      </button>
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
