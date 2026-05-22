// Filosofy — Style guide artboard

const StyleGuide = () => (
  <div className="fy" style={{ minHeight: 1080, padding: '64px 80px' }}>
    {/* Header strip */}
    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 56, paddingBottom: 24, borderBottom: '1px solid var(--rule)' }}>
      <div>
        <div style={{ fontFamily: 'var(--sans)', fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--ink-3)', marginBottom: 10 }}>
          Filosofy · Manual de Identidade
        </div>
        <h1 style={{ fontFamily: 'var(--serif)', fontSize: 56, fontWeight: 320, letterSpacing: '-0.02em' }}>
          Sistema visual
        </h1>
      </div>
      <div style={{ fontFamily: 'var(--sans)', fontSize: 12, color: 'var(--ink-3)', textAlign: 'right', lineHeight: 1.6 }}>
        v 1.0 · mai 2026<br/>
        filosofy.me
      </div>
    </div>

    {/* Logo block */}
    <div className="sg-h">Logotipo</div>
    <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr', gap: 24, marginBottom: 56 }}>
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--rule)', borderRadius: 8, padding: '64px 48px', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 240 }}>
        <Wordmark size="xl" />
      </div>
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--rule)', borderRadius: 8, padding: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 240, flexDirection: 'column', gap: 24 }}>
        <div style={{ width: 96, height: 96, border: '5px solid var(--carmim)', borderRadius: '50%' }}></div>
        <div style={{ fontFamily: 'var(--sans)', fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.14em', textTransform: 'uppercase' }}>Favicon · 32px</div>
      </div>
      <div style={{ background: '#1A1A1A', borderRadius: 8, padding: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 240 }}>
        <Wordmark size="lg" dark />
      </div>
    </div>

    {/* Caption row */}
    <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr', gap: 24, marginBottom: 56, fontFamily: 'var(--sans)', fontSize: 12, color: 'var(--ink-3)', lineHeight: 1.6 }}>
      <div>O “o” em carmim, ligeiramente maior, evoca um olhar contemplativo — e um nó num grafo de ideias.</div>
      <div>A circunferência sozinha funciona como mini-marca.</div>
      <div>Versão monocromática para fundos escuros.</div>
    </div>

    {/* Colors */}
    <div className="sg-h">Paleta</div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 28, marginBottom: 24 }}>
      {[
        { name: 'Carmim', hex: '#9B1B30', use: 'Acento único · marca', bg: '#9B1B30' },
        { name: 'Tinta', hex: '#1A1A1A', use: 'Texto principal', bg: '#1A1A1A' },
        { name: 'Papel', hex: '#FAF7F2', use: 'Fundo base', bg: '#FAF7F2', border: true },
        { name: 'Régua', hex: '#E6E1D6', use: 'Divisores', bg: '#E6E1D6', border: true },
      ].map(c => (
        <div key={c.hex} className="sg-swatch">
          <div className="sg-chip" style={{ background: c.bg, borderColor: c.border ? 'var(--rule)' : 'rgba(0,0,0,0.05)' }}></div>
          <div>
            <div className="name">{c.name}</div>
            <div className="hex">{c.hex}</div>
            <div className="use">{c.use}</div>
          </div>
        </div>
      ))}
    </div>

    <div style={{ fontFamily: 'var(--sans)', fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.14em', textTransform: 'uppercase', margin: '24px 0 14px' }}>Feedback do jogo</div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 28, marginBottom: 56 }}>
      {[
        { name: 'Correto', hex: '#86b194', use: 'Coincide' },
        { name: 'Parcial', hex: '#e5b769', use: 'Próximo' },
        { name: 'Distante', hex: '#d6d3d0', use: 'Não coincide' },
        { name: 'Direção', hex: '#7ba4c4', use: 'Antes / depois' },
      ].map(c => (
        <div key={c.hex} className="sg-swatch">
          <div className="sg-chip" style={{ background: c.hex }}></div>
          <div>
            <div className="name">{c.name}</div>
            <div className="hex">{c.hex}</div>
            <div className="use">{c.use}</div>
          </div>
        </div>
      ))}
    </div>

    {/* Type */}
    <div className="sg-h">Tipografia</div>
    <div style={{ marginBottom: 24 }}>
      <div className="sg-type-row">
        <div className="spec">Display · 84</div>
        <div className="specimen" style={{ fontFamily: 'var(--serif)', fontSize: 84, fontWeight: 320, letterSpacing: '-0.025em', lineHeight: 1, fontVariationSettings: '"opsz" 144, "SOFT" 20' }}>Eterno Retorno</div>
      </div>
      <div className="sg-type-row">
        <div className="spec">Título · 36</div>
        <div className="specimen" style={{ fontFamily: 'var(--serif)', fontSize: 36, fontWeight: 380, letterSpacing: '-0.015em' }}>Vontade de potência</div>
      </div>
      <div className="sg-type-row">
        <div className="spec">Lede · 22</div>
        <div className="specimen" style={{ fontFamily: 'var(--serif)', fontSize: 22, lineHeight: 1.5, color: 'var(--ink-2)', fontVariationSettings: '"opsz" 96, "SOFT" 50' }}>O pensamento que torna eternamente os mesmos instantes da vida.</div>
      </div>
      <div className="sg-type-row">
        <div className="spec">Corpo · 18</div>
        <div className="specimen" style={{ fontFamily: 'var(--serif)', fontSize: 18, lineHeight: 1.72 }}>Imagine, propõe Nietzsche, que um demônio te visite na mais solitária das solidões.</div>
      </div>
      <div className="sg-type-row">
        <div className="spec">UI · Inter 14</div>
        <div className="specimen" style={{ fontFamily: 'var(--sans)', fontSize: 14, color: 'var(--ink)' }}>Adivinhe o conceito · Tentativa 3 de 6</div>
      </div>
      <div className="sg-type-row">
        <div className="spec">Eyebrow · 11 / 0.18</div>
        <div className="specimen" style={{ fontFamily: 'var(--sans)', fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--ink-3)' }}>Friedrich Nietzsche · 1882 · Niilismo</div>
      </div>
    </div>

    {/* Element exemplars */}
    <div className="sg-h" style={{ marginTop: 56 }}>Componentes-chave</div>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
      <div>
        <div style={{ fontFamily: 'var(--sans)', fontSize: 12, color: 'var(--ink-3)', marginBottom: 12 }}>Célula de palpite (estados)</div>
        <div className="fy" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
          <Cell value="—" />
          <Cell value="1789" state="correct" />
          <Cell value="Séc. XIX" state="partial" arrow="up" />
          <Cell value="Idealismo" state="wrong" />
        </div>
      </div>
      <div>
        <div style={{ fontFamily: 'var(--sans)', fontSize: 12, color: 'var(--ink-3)', marginBottom: 12 }}>Cartão de relação</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }} className="fy">
          <div className="fy-rel-card">
            <div className="title">Amor fati</div>
            <div className="sub">Estoicismo · Nietzsche</div>
          </div>
          <div className="fy-rel-card divergent">
            <div className="title">Progresso linear</div>
            <div className="sub">Iluminismo · Condorcet</div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

window.StyleGuide = StyleGuide;
