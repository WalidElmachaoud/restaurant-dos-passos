import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { LANGUAGE_OPTIONS } from '../i18n/translations';

interface LanguageSwitcherProps {
  compact?: boolean;
  variant?: 'inline' | 'dropdown';
}

export function LanguageSwitcher({
  compact = false,
  variant = 'inline',
}: LanguageSwitcherProps) {
  const { language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentOption =
    LANGUAGE_OPTIONS.find((opt) => opt.code === language) ?? LANGUAGE_OPTIONS[0];

  useEffect(() => {
    if (!open || variant !== 'dropdown') return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, variant]);

  if (variant === 'dropdown') {
    return (
      <div ref={containerRef} className="relative">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-haspopup="listbox"
          aria-label={currentOption.label}
          className={`inline-flex items-center gap-1.5 h-10 px-3 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
            open
              ? 'bg-white border-[#0C4A6E] text-[#0C1B2A] shadow-sm'
              : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:text-[#0C1B2A]'
          }`}
        >
          <Globe className="w-3.5 h-3.5 text-[#0C4A6E] shrink-0" aria-hidden="true" />
          <span className="uppercase tracking-wide font-semibold">
            {currentOption.code}
          </span>
          <span className="hidden xl:inline text-slate-500 font-normal">
            · {currentOption.label}
          </span>
          <ChevronDown
            className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-150 ${
              open ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        {open && (
          <div
            role="listbox"
            aria-label="Language selector"
            className="absolute end-0 mt-2 w-44 py-1.5 bg-white border border-slate-200 rounded-xl shadow-lg shadow-slate-900/10 z-50"
          >
            {LANGUAGE_OPTIONS.map((option) => {
              const active = language === option.code;
              return (
                <button
                  key={option.code}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    setLanguage(option.code);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-2 px-3.5 py-2 text-xs text-start transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#F0F9FF] text-[#0C4A6E] font-semibold'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-[#0C1B2A]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="uppercase text-[10px] font-mono text-slate-400 w-5">
                      {option.code}
                    </span>
                    <span>{option.label}</span>
                  </span>
                  {active && (
                    <Check className="w-3.5 h-3.5 text-[#0C4A6E] shrink-0" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label="Language selector"
      className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg"
    >
      <Globe className="w-3.5 h-3.5 text-slate-400 ms-1.5 me-0.5 shrink-0" aria-hidden="true" />
      {LANGUAGE_OPTIONS.map((option) => {
        const active = language === option.code;
        return (
          <button
            key={option.code}
            type="button"
            onClick={() => setLanguage(option.code)}
            aria-pressed={active}
            title={option.label}
            className={`px-2 sm:px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              active
                ? 'bg-[#0C4A6E] text-white'
                : 'text-slate-600 hover:text-[#0C1B2A]'
            }`}
          >
            {compact ? (
              <>
                <span className="hidden xl:inline">{option.label}</span>
                <span className="xl:hidden uppercase">{option.code}</span>
              </>
            ) : (
              option.label
            )}
          </button>
        );
      })}
    </div>
  );
}
