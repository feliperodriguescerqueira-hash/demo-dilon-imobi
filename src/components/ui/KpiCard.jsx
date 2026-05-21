export default function KpiCard({ label, value, sub, trend, trendUp, icon, accent = 'var(--gold)' }) {
  return (
    <div style={{
      background: 'white', border: '1px solid var(--border)',
      borderRadius: 'var(--radius)', padding: '18px', position: 'relative', overflow: 'hidden'
    }}>
      <div style={{ position:'absolute', top:0, left:0, right:0, height:3, background: accent }} />
      <div style={{ fontSize:11, color:'var(--text3)', fontWeight:600, letterSpacing:'.5px', textTransform:'uppercase', marginBottom:6 }}>{label}</div>
      <div style={{ fontSize:26, fontWeight:700, color:'var(--navy)', marginBottom:2 }}>{value}</div>
      {sub && <div style={{ fontSize:11, color:'var(--text3)' }}>{sub}</div>}
      {trend && (
        <div style={{ fontSize:11, marginTop:6, fontWeight:600, color: trendUp ? 'var(--green)' : 'var(--red)' }}>
          {trend}
        </div>
      )}
      {icon && <span style={{ position:'absolute', right:16, top:16, fontSize:24, opacity:.12 }}>{icon}</span>}
    </div>
  )
}