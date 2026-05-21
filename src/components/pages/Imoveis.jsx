import PropCard from '../ui/PropCard'

export default function Imoveis({ data }) {
  return (
    <div style={{ padding:24 }}>
      <div className="filters">
        <div className="search-box">
          <span style={{ padding:'0 10px', color:'var(--text3)' }}>🔍</span>
          <input placeholder="Buscar imóvel..." />
        </div>
        <select className="filter-select"><option>Todos os status</option><option>Disponível</option><option>Alugado/Vendido</option><option>Proposta</option></select>
        <select className="filter-select"><option>Todos os tipos</option><option>Apartamento</option><option>Casa</option><option>Sala Comercial</option></select>
        <select className="filter-select"><option>Todas as cidades</option><option>São Paulo</option><option>Rio de Janeiro</option></select>
        <button className="btn btn-outline btn-sm">Filtros avançados</button>
      </div>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:16 }}>
        <span style={{ fontSize:13, color:'var(--text2)' }}>{data.length} imóveis encontrados</span>
        <div style={{ display:'flex', gap:8 }}>
          <button className="btn btn-outline btn-sm">⊞ Grade</button>
          <button className="btn btn-outline btn-sm">☰ Lista</button>
        </div>
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:16 }}>
        {data.map(imovel => <PropCard key={imovel.id} imovel={imovel} />)}
      </div>
    </div>
  )
}