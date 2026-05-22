// Filosofy — Mobile artboards

const MobileHome = () => (
  <div className="fy fy-mobile">
    <MobileHeader />
    <Hero
      title={<>Ideia do dia</>}
      sub="6 tentativas. Boa sorte."
    />
    <GameGrid rows={MID_ROWS} cols={COLS_CONCEPT} />
    <div style={{ margin: '18px 22px 0' }}>
      <InputBox value="Eter" suggestions={SUGGESTIONS.slice(0, 3)} placeholder="conceito..." />
      <div className="fy-foot-counter">4 tentativas restantes</div>
    </div>
    <div style={{ height: 32 }}></div>
  </div>
);

const MobileIdea = () => (
  <div className="fy fy-mobile">
    <MobileHeader />
    <div style={{ padding: '24px 22px 0' }}>
      <div className="fy-meta" style={{ marginBottom: 14, fontSize: 10 }}>
        Nietzsche <span className="dot">·</span> 1882 <span className="dot">·</span> Niilismo
      </div>
      <h1 style={{ fontFamily: 'var(--serif)', fontSize: 44, fontWeight: 320, letterSpacing: '-0.025em', lineHeight: 1, marginBottom: 18 }}>
        Eterno Retorno
      </h1>
      <p style={{ fontFamily: 'var(--serif)', fontSize: 18, lineHeight: 1.5, color: 'var(--ink-2)', marginBottom: 24 }}>
        E se cada instante da sua vida devesse repetir-se infinitas vezes?
      </p>
      <div style={{ fontFamily: 'var(--serif)', fontSize: 16, lineHeight: 1.7 }}>
        <p>
          Imagine, propõe Nietzsche em <em>A Gaia Ciência</em>, que um demônio o visite na mais solitária das solidões e lhe diga: esta vida, como você a vive e a viveu, será preciso vivê-la mais uma vez.
        </p>
        <div style={{ fontStyle: 'italic', fontSize: 19, lineHeight: 1.4, borderLeft: '2px solid var(--carmim)', padding: '4px 0 4px 16px', margin: '24px 0' }}>
          “Como teria de ser sua vida para que você quisesse repeti-la — exatamente assim — eternamente?”
        </div>
        <p>
          Aqui o pensamento descobre seu próprio peso. O que parecia leve — este instante banal — passa a ser o que mais decide.
        </p>
      </div>
      <div style={{ marginTop: 36, paddingTop: 24, borderTop: '1px solid var(--rule)' }}>
        <div style={{ fontFamily: 'var(--serif)', fontSize: 18, marginBottom: 12 }}>Ideias similares</div>
        <div style={{ display: 'grid', gap: 10 }}>
          <div className="fy-rel-card" style={{ minHeight: 0, padding: '12px 14px' }}>
            <div className="title" style={{ fontSize: 16 }}>Amor fati</div>
            <div className="sub" style={{ marginTop: 6, fontSize: 10 }}>Estoicismo · Nietzsche</div>
          </div>
          <div className="fy-rel-card" style={{ minHeight: 0, padding: '12px 14px' }}>
            <div className="title" style={{ fontSize: 16 }}>Saṃsāra</div>
            <div className="sub" style={{ marginTop: 6, fontSize: 10 }}>Filosofia indiana</div>
          </div>
        </div>
      </div>
    </div>
    <div style={{ height: 40 }}></div>
  </div>
);

Object.assign(window, { MobileHome, MobileIdea });
