/** @jsxImportSource preact */
import { useState } from 'preact/hooks';
import { copyToClipboard } from '../lib/share';

interface Props {
  text: string;
  forced?: boolean;
  helpText?: string;
}

export default function ShareButton({ text, forced, helpText }: Props) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  if (forced) {
    return (
      <span class="fy-share-secondary" title="Compartilhamento desativado no modo forçado">
        — modo dev —
      </span>
    );
  }

  async function copy() {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  const [head, grid, url] = text.split('\n\n');

  return (
    <>
      <button
        type="button"
        class={`fy-share-btn${copied ? ' copied' : ''}`}
        onClick={() => {
          if (copied) return;
          setOpen(o => !o);
        }}
        aria-expanded={open}
      >
        {copied ? (
          <><span class="check">✓</span> Copiado</>
        ) : (
          <>Compartilhar resultado <span class="arrow">→</span></>
        )}
      </button>

      {open && (
        <div class="fy-share-preview" style={{ gridColumn: '1 / -1', width: '100%' }}>
          <div class="left-col">
            <div class="preview-eyebrow">Pré-visualização</div>
            <p class="preview-help">
              {helpText ?? 'É isso que os seus amigos verão. As cores são preservadas como emoji, sem revelar o conceito do dia.'}
            </p>
            <div class="preview-actions">
              <button type="button" class="fy-share-btn" onClick={copy}>
                Copiar texto <span class="arrow">↗</span>
              </button>
              <button type="button" class="dismiss" onClick={() => setOpen(false)}>
                Fechar ×
              </button>
            </div>
          </div>
          <div class="fy-share-block">
            <span class="head">{head}</span>{'\n\n'}
            <span class="grid">{grid}</span>{'\n\n'}
            <span class="url">{url}</span>
          </div>
        </div>
      )}
    </>
  );
}
