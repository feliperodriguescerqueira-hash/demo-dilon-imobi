const colorMap = {
  Disponível: 'badge-green',
  Alugado: 'badge-blue',
  'Visita Agendada': 'badge-blue',
  Proposta: 'badge-orange',
  'Proposta Enviada': 'badge-orange',
  Reservado: 'badge-gold',
  Ativo: 'badge-green',
  Concluído: 'badge-blue',
  Vencendo: 'badge-orange',
  Prospecção: 'badge-gray',
  'Contato Realizado': 'badge-blue',
  Negociação: 'badge-green',
  Perdido: 'badge-red',
};

export default function Badge({ label, type }) {
  const cls = type || colorMap[label] || 'badge-gray';
  return <span className={`badge ${cls}`}>{label}</span>;
}
