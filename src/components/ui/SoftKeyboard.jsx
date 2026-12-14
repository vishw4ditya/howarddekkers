import { useState } from 'react';
import { ArrowBigUp, ChevronDown, CornerDownLeft, Delete } from 'lucide-react';

const ALPHA_ROWS = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
];

const NUM_ROWS = [
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
  ['@', '#', '$', '&', '-', '+', '(', ')', '/'],
  ['*', '"', "'", ':', ';', '!', '?'],
];

// Interactive on-screen keyboard shown inside the desktop phone frame when typing in Chat.
export function SoftKeyboard({ onKey, onBackspace, onSend, onClose }) {
  const [shifted, setShifted] = useState(false);
  const [symbols, setSymbols] = useState(false);

  const rows = symbols ? NUM_ROWS : ALPHA_ROWS;

  const preventBlur = (e) => {
    e.preventDefault();
  };

  const handleChar = (char) => {
    const output = !symbols && shifted ? char.toUpperCase() : char;
    onKey(output);
    if (shifted) setShifted(false);
  };

  return (
    <div
      role="region"
      aria-label="On-screen keyboard"
      className="shrink-0 bg-surface-muted border-t border-border px-1.5 pt-1.5 pb-2 select-none"
    >
      <div className="flex justify-end px-1 pb-1">
        <button
          type="button"
          onMouseDown={preventBlur}
          onClick={onClose}
          aria-label="Hide keyboard"
          className="px-2.5 py-0.5 rounded-full bg-surface/80 text-ink-muted hover:text-ink text-[11px] font-medium inline-flex items-center gap-1 border border-border/70"
        >
          <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Hide</span>
        </button>
      </div>

      <div className="space-y-1.5">
        {rows.map((row, rowIndex) => (
          <div key={rowIndex} className="flex items-center justify-center gap-1">
            {rowIndex === 2 && !symbols && (
              <button
                type="button"
                onMouseDown={preventBlur}
                onClick={() => setShifted((s) => !s)}
                aria-label="Toggle uppercase"
                aria-pressed={shifted}
                className={`h-9 min-w-[38px] px-2 rounded-lg flex items-center justify-center shadow-sm border border-border/60 transition-colors ${
                  shifted
                    ? 'bg-primary text-on-primary'
                    : 'bg-border/70 text-ink hover:bg-surface'
                }`}
              >
                <ArrowBigUp className="w-4 h-4" aria-hidden="true" />
              </button>
            )}

            {row.map((keyChar) => {
              const label = !symbols && shifted ? keyChar.toUpperCase() : keyChar;
              return (
                <button
                  key={keyChar}
                  type="button"
                  onMouseDown={preventBlur}
                  onClick={() => handleChar(keyChar)}
                  className="h-9 flex-1 max-w-[34px] rounded-lg bg-surface text-ink font-medium text-sm shadow-sm border border-border/70 active:scale-95 transition-transform flex items-center justify-center"
                >
                  {label}
                </button>
              );
            })}

            {rowIndex === 2 && (
              <button
                type="button"
                onMouseDown={preventBlur}
                onClick={onBackspace}
                aria-label="Backspace"
                className="h-9 min-w-[38px] px-2 rounded-lg bg-border/70 text-ink hover:bg-surface shadow-sm border border-border/60 active:scale-95 flex items-center justify-center"
              >
                <Delete className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        ))}

        {/* Bottom control row */}
        <div className="flex items-center gap-1.5 px-0.5">
          <button
            type="button"
            onMouseDown={preventBlur}
            onClick={() => setSymbols((s) => !s)}
            className="h-9 px-3 rounded-lg bg-border/70 text-ink text-xs font-semibold shadow-sm border border-border/60 active:scale-95"
          >
            {symbols ? 'ABC' : '123'}
          </button>

          <button
            type="button"
            onMouseDown={preventBlur}
            onClick={() => onKey(' ')}
            className="h-9 flex-1 rounded-lg bg-surface text-ink-muted text-xs font-medium shadow-sm border border-border/70 active:scale-[0.99]"
          >
            space
          </button>

          <button
            type="button"
            onMouseDown={preventBlur}
            onClick={onSend}
            aria-label="Send"
            className="h-9 px-3.5 rounded-lg bg-primary text-on-primary text-xs font-semibold shadow-sm inline-flex items-center gap-1 hover:bg-primary-dark active:scale-95"
          >
            <CornerDownLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Send</span>
          </button>
        </div>
      </div>
    </div>
  );
}
