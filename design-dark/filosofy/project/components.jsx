// Filosofy — shared components

const Logo = ({ size = 'md', dark = false }) => {
  const sizes = { sm: 18, md: 26, lg: 40, xl: 88 };
  const sizeClass = size === 'lg' || size === 'xl' ? size : '';
  return (
    <span
      className={`fy-logo ${sizeClass} ${dark ? 'dark' : ''}`}
      style={{ fontSize: sizes[size] || 26 }}
    >
      Fil<span style={{ display: 'inline-block' }}>s</span>
      <span className="o" aria-hidden></span>
      fy
    </span>
  );
};

// More accurate spelling: "Filos○fy" — F-i-l-o-s-O-f-y but the 4th letter (o) becomes the circle
// Per brief: "Filos○fy" — circle replaces the 'o' before 'fy'
const Wordmark = ({ size = 'md', dark = false }) => {
  const sizes = { sm: 16, md: 24, lg: 42, xl: 96 };
  const fs = sizes[size] || 24;
  const sizeClass = size === 'lg' || size === 'xl' ? size : '';
  return (
    <span
      className={`fy-logo ${sizeClass} ${dark ? 'dark' : ''}`}
      style={{ fontSize: fs }}
    >
      Filos<span className="o" aria-hidden></span>fy
    </span>
  );
};

const Header = ({ active = 'conceito' }) => (
  <div className="fy-header">
    <Wordmark size="md" />
    <nav className="nav">
      <a className={active === 'conceito' ? 'active' : ''}>Conceito</a>
      <a className={active === 'filosofo' ? 'active' : ''}>Filósofo</a>
      <a className={active === 'arquivo' ? 'active' : ''}>Arquivo</a>
      <a className={active === 'sobre' ? 'active' : ''}>Sobre</a>
    </nav>
  </div>
);

const MobileHeader = ({}) => (
  <div className="fy-header">
    <Wordmark size="sm" />
    <button className="hamburger" aria-label="menu">
      <span></span><span></span><span></span>
    </button>
  </div>
);

const Footer = () => (
  <div className="fy-footer">
    <span>filosofy.me — uma ideia filosófica por dia</span>
    <span>edição 247 · 22 mai 2026</span>
  </div>
);

// Game grid cell
const Cell = ({ value, state, arrow, dashed = false, hoverable = false }) => {
  const cls = ['fy-cell'];
  if (state) cls.push(state);
  else if (value) cls.push('filled');
  if (hoverable) cls.push('hover-demo');
  return (
    <div className={cls.join(' ')}>
      {value}
      {arrow && <span className="arrow">{arrow === 'up' ? '↑' : '↓'}</span>}
    </div>
  );
};

const ColHeaders = ({ cols }) => (
  <div className="fy-cols">
    {cols.map((c, i) => <div key={i} className="fy-col-head">{c}</div>)}
  </div>
);

const GameGrid = ({ rows, cols, attempts = 6 }) => {
  const padded = [...rows];
  while (padded.length < attempts) padded.push(null);
  return (
    <div className="fy-game">
      <ColHeaders cols={cols} />
      <div className="fy-grid">
        {padded.map((row, i) => (
          <div key={i} className="fy-row">
            {row
              ? row.map((c, j) => (
                  <Cell
                    key={j}
                    value={c.value}
                    state={c.state}
                    arrow={c.arrow}
                    hoverable={i === 1 && j === 2}
                  />
                ))
              : Array.from({ length: cols.length }).map((_, j) => (
                  <Cell key={j} />
                ))}
          </div>
        ))}
      </div>
    </div>
  );
};

const Suggest = ({ items, activeIdx = 0 }) => (
  <div className="fy-suggest">
    {items.map((it, i) => (
      <div key={i} className={`item ${i === activeIdx ? 'active' : ''}`}>
        <span>{it.name}</span>
        <span className="meta">{it.meta}</span>
      </div>
    ))}
  </div>
);

const InputBox = ({ value = '', suggestions, placeholder = 'Digite um conceito...' }) => (
  <div className="fy-input-wrap">
    <input className="fy-input" defaultValue={value} placeholder={placeholder} />
    {suggestions && <Suggest items={suggestions} />}
  </div>
);

const Hero = ({ eyebrow, title, sub }) => (
  <div className="fy-hero">
    {eyebrow && <div className="eyebrow">{eyebrow}</div>}
    <h1>{title}</h1>
    <p className="sub">{sub}</p>
  </div>
);

Object.assign(window, { Logo, Wordmark, Header, MobileHeader, Footer, Cell, ColHeaders, GameGrid, Suggest, InputBox, Hero });
