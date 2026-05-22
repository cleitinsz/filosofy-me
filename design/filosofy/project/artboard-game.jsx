// Filosofy — Game artboards (Home/empty, mid-game, won, philosopher game)

const COLS_CONCEPT = ['Conceito', 'Época', 'Ramo', 'Escola', 'Filósofo'];
const COLS_PHIL = ['Filósofo', 'Época', 'Região', 'Escola', 'Influências'];

// Mid-game guesses — per brief
const MID_ROWS = [
  // Cogito: wrong everything except época → partial
  [
    { value: 'Cogito', state: 'wrong' },
    { value: 'Séc. XVII', state: 'partial', arrow: 'down' },
    { value: 'Epistemologia', state: 'wrong' },
    { value: 'Racionalismo', state: 'wrong' },
    { value: 'Descartes', state: 'wrong' },
  ],
  // Vontade de Potência: correct ramo, correct escola, partial filósofo
  [
    { value: 'Vontade de Potência', state: 'wrong' },
    { value: 'Séc. XIX', state: 'correct' },
    { value: 'Metafísica', state: 'correct' },
    { value: 'Niilismo', state: 'correct' },
    { value: 'Nietzsche', state: 'partial' },
  ],
];

const WON_ROWS = [
  [
    { value: 'Cogito', state: 'wrong' },
    { value: 'Séc. XVII', state: 'partial', arrow: 'down' },
    { value: 'Epistemologia', state: 'wrong' },
    { value: 'Racionalismo', state: 'wrong' },
    { value: 'Descartes', state: 'wrong' },
  ],
  [
    { value: 'Vontade de Potência', state: 'wrong' },
    { value: 'Séc. XIX', state: 'correct' },
    { value: 'Metafísica', state: 'correct' },
    { value: 'Niilismo', state: 'correct' },
    { value: 'Nietzsche', state: 'partial' },
  ],
  [
    { value: 'Eterno Retorno', state: 'correct' },
    { value: 'Séc. XIX', state: 'correct' },
    { value: 'Metafísica', state: 'correct' },
    { value: 'Niilismo', state: 'correct' },
    { value: 'Nietzsche', state: 'correct' },
  ],
];

const SUGGESTIONS = [
  { name: 'Eterno Retorno', meta: 'Nietzsche · 1882' },
  { name: 'Êxtase', meta: 'Plotino · c. 250' },
  { name: 'Ética a Nicômaco', meta: 'Aristóteles · 340 a.C.' },
  { name: 'Existencialismo', meta: 'Sartre · 1943' },
];

const PHIL_ROWS = [
  [
    { value: 'Kant', state: 'wrong' },
    { value: 'Séc. XVIII', state: 'partial', arrow: 'down' },
    { value: 'Europa', state: 'correct' },
    { value: 'Idealismo', state: 'wrong' },
    { value: 'Hume', state: 'wrong' },
  ],
  [
    { value: 'Schopenhauer', state: 'partial' },
    { value: 'Séc. XIX', state: 'correct' },
    { value: 'Europa', state: 'correct' },
    { value: 'Pessimismo', state: 'partial' },
    { value: 'Kant', state: 'partial' },
  ],
];

// --- Frames ---

const HomeEmpty = () => (
  <div className="fy">
    <Header active="conceito" />
    <Hero
      eyebrow="22 de maio · edição 247"
      title={<>Ideia do dia</>}
      sub="Adivinhe o conceito filosófico de hoje em até 6 tentativas."
    />
    <GameGrid rows={[]} cols={COLS_CONCEPT} />
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '0 4px' }}>
      <InputBox placeholder="Digite um conceito filosófico..." />
      <div className="fy-foot-counter">6 tentativas restantes</div>
    </div>
    <Footer />
  </div>
);

const HomeMid = () => (
  <div className="fy">
    <Header active="conceito" />
    <Hero
      eyebrow="22 de maio · edição 247"
      title={<>Ideia do dia</>}
      sub="Adivinhe o conceito filosófico de hoje em até 6 tentativas."
    />
    <GameGrid rows={MID_ROWS} cols={COLS_CONCEPT} />
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '0 4px' }}>
      <InputBox value="Eter" suggestions={SUGGESTIONS} placeholder="Digite um conceito filosófico..." />
      <div className="fy-foot-counter">4 tentativas restantes</div>
    </div>
    <Footer />
  </div>
);

const HomeWon = () => (
  <div className="fy">
    <Header active="conceito" />
    <Hero
      eyebrow="22 de maio · edição 247"
      title={<>Ideia do dia</>}
      sub="Adivinhe o conceito filosófico de hoje em até 6 tentativas."
    />
    <div style={{ maxWidth: 720, margin: '0 auto' }}>
      <div className="fy-win">
        <div className="left">
          <div className="eyebrow">Acertou em 3 tentativas</div>
          <h3>Eterno Retorno</h3>
        </div>
        <a className="right">Ler sobre Eterno Retorno →</a>
      </div>
    </div>
    <GameGrid rows={WON_ROWS} cols={COLS_CONCEPT} />
    <div style={{ maxWidth: 720, margin: '32px auto 0', padding: '0 4px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
      <div className="fy-foot-counter">Próxima ideia em <span style={{ color: 'var(--ink)', fontVariantNumeric: 'tabular-nums' }}>14h 22m</span></div>
      <div style={{ fontFamily: 'var(--sans)', fontSize: 12.5, color: 'var(--ink-3)' }}>
        <a style={{ borderBottom: '1px solid var(--rule)', paddingBottom: 2 }}>Compartilhar resultado</a>
      </div>
    </div>
    <Footer />
  </div>
);

const PhilosopherGame = () => (
  <div className="fy">
    <Header active="filosofo" />
    <Hero
      eyebrow="Jogo paralelo · sexta-feira"
      title={<>Filósofo da semana</>}
      sub="Identifique o pensador pelas pistas a cada palpite."
    />
    <GameGrid rows={PHIL_ROWS} cols={COLS_PHIL} />
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '0 4px' }}>
      <InputBox placeholder="Digite um filósofo..." />
      <div className="fy-foot-counter">4 tentativas restantes</div>
    </div>
    <Footer />
  </div>
);

Object.assign(window, { HomeEmpty, HomeMid, HomeWon, PhilosopherGame, COLS_CONCEPT, COLS_PHIL, MID_ROWS, WON_ROWS, PHIL_ROWS, SUGGESTIONS });
