import { Check, ChevronDown, Search } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';

export type SearchableSelectOption = {
  value: string;
  label: string;
  hint?: string;
  keywords?: string;
};

type SearchableSelectProps = {
  value: string;
  onChange: (nextValue: string) => void;
  options: SearchableSelectOption[];
  placeholder?: string;
  searchPlaceholder?: string;
  noResultsText?: string;
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
};

const normalize = (value: string) => value.toLowerCase().trim();

export const SearchableSelect = ({
  value,
  onChange,
  options,
  placeholder = 'Pilih opsi',
  searchPlaceholder = 'Cari...',
  noResultsText = 'Data tidak ditemukan',
  disabled = false,
  className = '',
  ariaLabel,
}: SearchableSelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const wrapperRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const selectedOption = useMemo(
    () => options.find((option) => option.value === value),
    [options, value],
  );

  const filteredOptions = useMemo(() => {
    if (!searchText.trim()) {
      return options;
    }

    const keyword = normalize(searchText);
    return options.filter((option) => {
      const textToSearch = [
        option.label,
        option.value,
        option.hint ?? '',
        option.keywords ?? '',
      ]
        .map(normalize)
        .join(' ');

      return textToSearch.includes(keyword);
    });
  }, [options, searchText]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const closeOnOutsideClick = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', closeOnOutsideClick);
    return () => document.removeEventListener('mousedown', closeOnOutsideClick);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      searchInputRef.current?.focus();
      return;
    }

    setSearchText('');
  }, [isOpen]);

  return (
    <div className={`relative ${className}`} ref={wrapperRef}>
      <button
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label={ariaLabel ?? placeholder}
        className={`flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2 text-left text-sm shadow-sm transition ${
          disabled ? 'cursor-not-allowed bg-slate-100 text-slate-400' : 'hover:border-brand-300'
        } ${isOpen ? 'border-brand-400 ring-2 ring-brand-100' : ''}`}
        disabled={disabled}
        onClick={() => setIsOpen((current) => !current)}
        type="button"
      >
        <span className={selectedOption ? 'text-slate-800' : 'text-slate-400'}>
          {selectedOption?.label ?? placeholder}
        </span>
        <ChevronDown className={`h-4 w-4 text-slate-500 transition ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute z-40 mt-2 w-full rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
              onChange={(event) => setSearchText(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Escape') {
                  setIsOpen(false);
                }
              }}
              placeholder={searchPlaceholder}
              ref={searchInputRef}
              value={searchText}
            />
          </div>

          <ul className="mt-2 max-h-56 space-y-1 overflow-y-auto pr-1" role="listbox">
            {filteredOptions.length === 0 && <li className="px-3 py-2 text-sm text-slate-400">{noResultsText}</li>}

            {filteredOptions.map((option) => {
              const isSelected = option.value === value;

              return (
                <li key={`${option.value}-${option.label}`}>
                  <button
                    className={`flex w-full items-start justify-between rounded-lg px-3 py-2 text-left text-sm transition ${
                      isSelected
                        ? 'bg-brand-50 text-brand-700'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                    onClick={() => {
                      onChange(option.value);
                      setIsOpen(false);
                    }}
                    type="button"
                  >
                    <span className="flex flex-col">
                      <span className="font-medium">{option.label}</span>
                      {option.hint && <span className="text-xs text-slate-500">{option.hint}</span>}
                    </span>
                    {isSelected && <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
};
