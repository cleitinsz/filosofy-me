// Filosofy — Editorial pages (idea, philosopher, archive)

const IdeaPage = () => (
  <div className="fy">
    <Header active="conceito" />
    <div style={{ height: 88 }}></div>
    <div className="fy-article">
      <div className="fy-meta">
        Friedrich Nietzsche <span className="dot">·</span> 1882 <span className="dot">·</span> Niilismo
      </div>
      <h1 className="fy-h1">Eterno Retorno</h1>
      <p className="fy-lede">
        E se cada instante da sua vida — o sublime e o miserável — devesse repetir-se infinitas vezes, sem nenhuma alteração?
      </p>
      <div className="fy-body">
        <p>
          Imagine, propõe Nietzsche em <em>A Gaia Ciência</em>, que um demônio o visite na mais solitária das solidões e lhe diga: esta vida, como você a vive e a viveu, será preciso vivê-la mais uma vez e ainda incontáveis vezes; e nada nela haverá de novo, mas cada dor e cada alegria, cada pensamento e cada suspiro voltarão na mesma sequência exata.
        </p>
        <p>
          O eterno retorno não é, primeiramente, uma tese cosmológica — embora Nietzsche também a tenha esboçado como tal nos cadernos póstumos. É, antes, um <em>exame</em>: uma pedra de toque ética. A pergunta que organiza tudo é: como teria de ser sua vida para que você desejasse vivê-la outra vez, idêntica, e mais uma, e mais uma?
        </p>
        <div className="fy-pullquote">
          “Como teria de ser sua vida para que você quisesse repeti-la — exatamente assim — eternamente?”
          <span className="src">A Gaia Ciência · §341</span>
        </div>
        <p>
          Aqui o pensamento descobre seu próprio peso. O que pesava — sentido, redenção, juízo final — é retirado; o que parecia leve — este instante banal — passa a ser o que mais decide. Daí a fórmula que Nietzsche associa ao retorno: <em>amor fati</em>, amar o destino não como resignação, mas como afirmação radical do que é.
        </p>
        <p>
          Não é por acaso que o ensinamento aparece, no <em>Zaratustra</em>, na boca dos animais e não na do profeta. É um pensamento que precisa ser <em>vivido</em> para ser pensado — e que, vivido, transforma quem o pensa.
        </p>
      </div>

      <div className="fy-relations">
        <div className="fy-rel-section">
          <div className="fy-rel-head">
            <h4>Ideias similares</h4>
            <a className="all">ver todas →</a>
          </div>
          <div className="fy-rel-cards">
            <div className="fy-rel-card">
              <div className="title">Amor fati</div>
              <div className="sub">Estoicismo · Nietzsche</div>
            </div>
            <div className="fy-rel-card">
              <div className="title">Ciclos cósmicos</div>
              <div className="sub">Pré-socráticos · Heráclito</div>
            </div>
            <div className="fy-rel-card">
              <div className="title">Saṃsāra</div>
              <div className="sub">Filosofia indiana</div>
            </div>
          </div>
        </div>
        <div className="fy-rel-section">
          <div className="fy-rel-head">
            <h4>Ideias divergentes</h4>
            <a className="all">ver todas →</a>
          </div>
          <div className="fy-rel-cards">
            <div className="fy-rel-card divergent">
              <div className="title">Progresso linear</div>
              <div className="sub">Iluminismo · Condorcet</div>
            </div>
            <div className="fy-rel-card divergent">
              <div className="title">Escatologia cristã</div>
              <div className="sub">Patrística · Agostinho</div>
            </div>
            <div className="fy-rel-card divergent">
              <div className="title">Tábula rasa</div>
              <div className="sub">Empirismo · Locke</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <Footer />
  </div>
);

const PhilosopherPage = () => (
  <div className="fy">
    <Header active="filosofo" />
    <div style={{ height: 88 }}></div>
    <div className="fy-article">
      <div className="fy-meta">
        1844 — 1900 <span className="dot">·</span> Röcken, Prússia <span className="dot">·</span> Niilismo
      </div>
      <h1 className="fy-h1" style={{ fontSize: 96 }}>Friedrich<br/>Nietzsche</h1>
      <p className="fy-lede">
        Filólogo de formação, fisiologista da cultura por temperamento, e mestre do aforismo. Sua obra é um martelo aplicado aos valores recebidos.
      </p>
      <div className="fy-body">
        <p>
          Nietzsche escreveu como quem fura uma parede com uma agulha: pequenos golpes, repetidos, em pontos precisos. O programa — diagnóstico do niilismo, transvaloração dos valores, afirmação da vida — atravessa livros que parecem pertencer a gêneros diferentes mas obedecem ao mesmo método de suspeita.
        </p>
        <p>
          Lê-lo é entrar num laboratório onde cada parágrafo testa um modo possível de existir. Os conceitos não são doutrinas; são instrumentos. O eterno retorno, a vontade de potência, o além-do-homem — três ferramentas para a mesma operação: devolver à vida seu peso e sua leveza.
        </p>
      </div>

      <div className="fy-relations">
        <div className="fy-rel-section">
          <div className="fy-rel-head">
            <h4>Ideias deste filósofo</h4>
            <a className="all">ver todas (12) →</a>
          </div>
          <div className="fy-rel-cards">
            <div className="fy-rel-card">
              <div className="title">Eterno Retorno</div>
              <div className="sub">1882 · A Gaia Ciência</div>
            </div>
            <div className="fy-rel-card">
              <div className="title">Vontade de potência</div>
              <div className="sub">1883 · Zaratustra</div>
            </div>
            <div className="fy-rel-card">
              <div className="title">Além-do-homem</div>
              <div className="sub">1883 · Zaratustra</div>
            </div>
          </div>
        </div>
        <div className="fy-rel-section">
          <div className="fy-rel-head">
            <h4>Influências</h4>
            <a className="all">ver todas →</a>
          </div>
          <div className="fy-rel-cards">
            <div className="fy-rel-card">
              <div className="title">Schopenhauer</div>
              <div className="sub">Pessimismo · 1788–1860</div>
            </div>
            <div className="fy-rel-card">
              <div className="title">Heráclito</div>
              <div className="sub">Pré-socráticos · c. 535 a.C.</div>
            </div>
            <div className="fy-rel-card">
              <div className="title">Sófocles</div>
              <div className="sub">Tragédia ática · 497 a.C.</div>
            </div>
          </div>
        </div>
        <div className="fy-rel-section">
          <div className="fy-rel-head">
            <h4>Influenciou</h4>
            <a className="all">ver todos →</a>
          </div>
          <div className="fy-rel-cards">
            <div className="fy-rel-card divergent">
              <div className="title">Heidegger</div>
              <div className="sub">Existencialismo · 1889–1976</div>
            </div>
            <div className="fy-rel-card divergent">
              <div className="title">Deleuze</div>
              <div className="sub">Pós-estruturalismo · 1925</div>
            </div>
            <div className="fy-rel-card divergent">
              <div className="title">Foucault</div>
              <div className="sub">Pós-estruturalismo · 1926</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <Footer />
  </div>
);

const ArchivePage = () => {
  const items2026 = [
    { d: '21 mai', name: 'Vontade de potência', meta: 'Metafísica · Niilismo · Nietzsche' },
    { d: '20 mai', name: 'Tábula rasa', meta: 'Epistemologia · Empirismo · Locke' },
    { d: '19 mai', name: 'Cogito', meta: 'Epistemologia · Racionalismo · Descartes' },
    { d: '18 mai', name: 'Imperativo categórico', meta: 'Ética · Idealismo · Kant' },
    { d: '17 mai', name: 'Caverna', meta: 'Metafísica · Platonismo · Platão' },
    { d: '16 mai', name: 'Eudaimonia', meta: 'Ética · Aristotelismo · Aristóteles' },
    { d: '15 mai', name: 'Ataraxia', meta: 'Ética · Estoicismo · Epicteto' },
  ];
  const itemsApr = [
    { d: '30 abr', name: 'Mauvaise foi', meta: 'Ética · Existencialismo · Sartre' },
    { d: '29 abr', name: 'Dasein', meta: 'Ontologia · Existencialismo · Heidegger' },
    { d: '28 abr', name: 'Mônada', meta: 'Metafísica · Racionalismo · Leibniz' },
    { d: '27 abr', name: 'Substância', meta: 'Metafísica · Racionalismo · Espinosa' },
  ];
  return (
    <div className="fy">
      <Header active="arquivo" />
      <div className="fy-arch">
        <div style={{ marginTop: 72, marginBottom: 24 }}>
          <div style={{ fontFamily: 'var(--sans)', fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--ink-3)', marginBottom: 12 }}>
            246 ideias publicadas
          </div>
          <h1 style={{ fontFamily: 'var(--serif)', fontSize: 64, fontWeight: 320, letterSpacing: '-0.025em', lineHeight: 1 }}>Arquivo</h1>
        </div>
        <div style={{ display: 'flex', gap: 18, fontFamily: 'var(--sans)', fontSize: 12.5, color: 'var(--ink-3)', borderBottom: '1px solid var(--rule)', paddingBottom: 14, marginBottom: 8 }}>
          <span style={{ color: 'var(--ink)', borderBottom: '1.5px solid var(--carmim)', paddingBottom: 6, marginBottom: -15 }}>Todas</span>
          <span>Ética</span><span>Metafísica</span><span>Epistemologia</span><span>Política</span><span>Estética</span>
        </div>
        <div className="fy-arch-year">2026</div>
        {items2026.map(i => (
          <div key={i.d} className="fy-arch-row">
            <span className="date">{i.d}</span>
            <span><span className="name">{i.name}</span></span>
            <span className="meta">{i.meta}</span>
          </div>
        ))}
        <div className="fy-arch-year" style={{ marginTop: 56 }}>2026 · abril</div>
        {itemsApr.map(i => (
          <div key={i.d} className="fy-arch-row">
            <span className="date">{i.d}</span>
            <span><span className="name">{i.name}</span></span>
            <span className="meta">{i.meta}</span>
          </div>
        ))}
      </div>
      <Footer />
    </div>
  );
};

Object.assign(window, { IdeaPage, PhilosopherPage, ArchivePage });
