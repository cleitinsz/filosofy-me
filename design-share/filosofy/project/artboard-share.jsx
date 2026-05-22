// Filosofy — Share / Loss artboards

const SHARE_TEXT_WIN = `Filosofy · Conceito · 22/05/26 · 3/6

⬜🔼⬜⬜⬜
🟨🔽🟩🟨🟩
🟩🟩🟩🟩🟩

filosofy.me`;

const SHARE_TEXT_LOSS = `Filosofy · Conceito · 22/05/26 · X/6

⬜🔼⬜⬜⬜
🟨🔽🟩🟨🟩
⬜🔼🟨⬜⬜
⬜⬜⬜🟨⬜
🟨🔽⬜🟨🟨
⬜🔽⬜⬜⬜

filosofy.me`;

// ----- Win card (v2) primitives -----

const WinCard = ({ tries = 3, idea = 'Eterno Retorno', copied = false, showPreview = false, shareText = SHARE_TEXT_WIN }) => (
  <div className="fy-win">
    <div style={{ width: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
        <div className="left">
          <div className="eyebrow">Acertou em {tries} tentativas</div>
          <h3>{idea}</h3>
        </div>
        <div className="fy-win-actions">
          <button className={`fy-share-btn ${copied ? 'copied' : ''}`}>
            {copied
              ? <><span className="check">✓</span> Copiado</>
              : <>Compartilhar resultado <span className="arrow">→</span></>
            }
          </button>
          <a className="fy-share-secondary">Ler sobre {idea} →</a>
        </div>
      </div>
      {showPreview && (
        <div className="fy-share-preview">
          <div className="left-col">
            <div className="preview-eyebrow">Pré-visualização</div>
            <p className="preview-help">
              É isso que os seus amigos verão. As cores são preservadas como emoji, sem revelar o conceito do dia.
            </p>
            <div className="preview-actions">
              <button className="fy-share-btn">Copiar texto <span className="arrow">↗</span></button>
              <button className="dismiss">Fechar ×</button>
            </div>
          </div>
          <div className="fy-share-block">
            <span className="head">{shareText.split('\n\n')[0]}</span>
            {'\n\n'}
            <span className="grid">{shareText.split('\n\n')[1]}</span>
            {'\n\n'}
            <span className="url">{shareText.split('\n\n')[2]}</span>
          </div>
        </div>
      )}
    </div>
  </div>
);

const LossCard = ({ idea = 'Eterno Retorno', showPreview = false }) => (
  <div className="fy-win loss">
    <div style={{ width: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
        <div className="left">
          <div className="eyebrow">Sem acerto hoje</div>
          <h3>A resposta era {idea}</h3>
        </div>
        <div className="fy-win-actions">
          <button className="fy-share-btn">
            Compartilhar resultado <span className="arrow">→</span>
          </button>
          <a className="fy-share-secondary">Ler sobre {idea} →</a>
        </div>
      </div>
      {showPreview && (
        <div className="fy-share-preview">
          <div className="left-col">
            <div className="preview-eyebrow">Pré-visualização</div>
            <p className="preview-help">
              Mesmo sem acerto, vale partilhar a tentativa. Um X/6 tem a sua dignidade.
            </p>
            <div className="preview-actions">
              <button className="fy-share-btn">Copiar texto <span className="arrow">↗</span></button>
              <button className="dismiss">Fechar ×</button>
            </div>
          </div>
          <div className="fy-share-block">
            <span className="head">{SHARE_TEXT_LOSS.split('\n\n')[0]}</span>
            {'\n\n'}
            <span className="grid">{SHARE_TEXT_LOSS.split('\n\n')[1]}</span>
            {'\n\n'}
            <span className="url">{SHARE_TEXT_LOSS.split('\n\n')[2]}</span>
          </div>
        </div>
      )}
    </div>
  </div>
);

// ----- Artboards: in-context (sit on the home page) -----

const HomeWonV2 = ({ copied = false, expanded = false, light = true }) => (
  <div className="fy">
    <Header active="conceito" />
    <Hero
      eyebrow="22 de maio · edição 247"
      title={<>Ideia do dia</>}
      sub="Adivinhe o conceito filosófico de hoje em até 6 tentativas."
    />
    <div style={{ maxWidth: 720, margin: '0 auto' }}>
      <WinCard copied={copied} showPreview={expanded} />
    </div>
    <GameGrid rows={WON_ROWS} cols={COLS_CONCEPT} />
    <Footer />
  </div>
);

const HomeLossDark = () => (
  <div className="fy">
    <Header active="conceito" />
    <Hero
      eyebrow="22 de maio · edição 247"
      title={<>Ideia do dia</>}
      sub="Adivinhe o conceito filosófico de hoje em até 6 tentativas."
    />
    <div style={{ maxWidth: 720, margin: '0 auto' }}>
      <LossCard showPreview={true} />
    </div>
    {/* Show a full 6-row loss grid */}
    <GameGrid
      rows={[
        [{ value: 'Cogito', state: 'wrong' }, { value: 'Séc. XVII', state: 'partial', arrow: 'down' }, { value: 'Epistemologia', state: 'wrong' }, { value: 'Racionalismo', state: 'wrong' }, { value: 'Descartes', state: 'wrong' }],
        [{ value: 'Vontade de Potência', state: 'wrong' }, { value: 'Séc. XIX', state: 'correct' }, { value: 'Metafísica', state: 'correct' }, { value: 'Niilismo', state: 'correct' }, { value: 'Nietzsche', state: 'partial' }],
        [{ value: 'Amor fati', state: 'wrong' }, { value: 'Séc. XIX', state: 'correct' }, { value: 'Ética', state: 'partial' }, { value: 'Estoicismo', state: 'wrong' }, { value: 'Nietzsche', state: 'wrong' }],
        [{ value: 'Übermensch', state: 'wrong' }, { value: 'Séc. XIX', state: 'correct' }, { value: 'Antropologia', state: 'wrong' }, { value: 'Niilismo', state: 'correct' }, { value: 'Nietzsche', state: 'correct' }],
        [{ value: 'Niilismo Ativo', state: 'partial' }, { value: 'Séc. XIX', state: 'correct' }, { value: 'Metafísica', state: 'correct' }, { value: 'Niilismo', state: 'correct' }, { value: 'Nietzsche', state: 'correct' }],
        [{ value: 'Genealogia', state: 'wrong' }, { value: 'Séc. XIX', state: 'correct' }, { value: 'História', state: 'wrong' }, { value: 'Niilismo', state: 'correct' }, { value: 'Nietzsche', state: 'correct' }],
      ]}
      cols={COLS_CONCEPT}
    />
    <Footer />
  </div>
);

// Standalone "card only" artboards (cleaner showcase of the card)
const CardOnly = ({ children, padded = true }) => (
  <div className="fy" style={{ minHeight: '100%', padding: padded ? '64px 80px' : 0 }}>
    <div style={{ maxWidth: 720, margin: '0 auto' }}>
      {children}
    </div>
  </div>
);

const MobileWonV2 = ({ copied = false, expanded = false }) => (
  <div className="fy fy-mobile">
    <MobileHeader />
    <div style={{ padding: '20px 22px 0' }}>
      <WinCard copied={copied} showPreview={expanded} />
    </div>
    <GameGrid rows={WON_ROWS} cols={COLS_CONCEPT} />
    <div style={{ height: 32 }}></div>
  </div>
);

// Mobile bottom-sheet variant of the share preview
const MobileShareSheet = () => (
  <div className="fy fy-mobile" style={{ position: 'relative' }}>
    <MobileHeader />
    <div style={{ padding: '20px 22px 0', opacity: 0.55, pointerEvents: 'none' }}>
      <WinCard />
    </div>
    <div style={{ marginTop: 20 }}>
      <GameGrid rows={WON_ROWS.slice(0, 2)} cols={COLS_CONCEPT} />
    </div>
    <div className="fy-sheet-wrap" style={{ marginTop: 24 }}>
      <div className="fy-sheet">
        <div className="handle"></div>
        <div className="sheet-head">
          <div className="sheet-title">Compartilhar resultado</div>
          <button className="sheet-x">×</button>
        </div>
        <div className="fy-share-block">
          <span className="head">{SHARE_TEXT_WIN.split('\n\n')[0]}</span>
          {'\n\n'}
          <span className="grid">{SHARE_TEXT_WIN.split('\n\n')[1]}</span>
          {'\n\n'}
          <span className="url">{SHARE_TEXT_WIN.split('\n\n')[2]}</span>
        </div>
        <div style={{ marginTop: 16, display: 'grid', gap: 10 }}>
          <button className="fy-share-btn" style={{ justifyContent: 'center' }}>
            Copiar texto <span className="arrow">↗</span>
          </button>
          <button className="dismiss" style={{ alignSelf: 'center' }}>Cancelar</button>
        </div>
      </div>
    </div>
  </div>
);

Object.assign(window, {
  WinCard, LossCard,
  HomeWonV2, HomeLossDark, CardOnly,
  MobileWonV2, MobileShareSheet,
  SHARE_TEXT_WIN, SHARE_TEXT_LOSS,
});
