'use client';

import { useState } from 'react';
import { Check, Plus, Upload, X } from 'lucide-react';
import { Field, StepTitle, AddRowBtn } from '../Patternform.primitives';
import { FieldErrors, Step3Data } from '../../types';
import { PatternColor } from '@buni-design/patterns';
import { MAX_PATTERN_UPLOAD_SIZE_BYTES } from '../../types/uploads/pattern.upload';
import type { UploadablePatternSymbol } from '../../types/uploads/pattern.upload';
import { useTranslations } from '@/i18n';

interface Step3Props {
  data: Partial<Step3Data>;
  errors: FieldErrors;
  svgFile: File | null;
  onChange: (patch: Partial<Step3Data>) => void;
  onSvgFileChange: (file: File | null) => void;
  onUpdateColor: (i: number, patch: Partial<PatternColor>) => void;
  onAddColor: () => void;
  onRemoveColor: (i: number) => void;
  onUpdateSource: (i: number, val: string) => void;
  onAddSource: () => void;
  onRemoveSource: (i: number) => void;
  onUpdateSymbol: (i: number, patch: Partial<UploadablePatternSymbol>) => void;
  onAddSymbol: () => void;
  onRemoveSymbol: (i: number) => void;
}

export function Step3({
  data, errors, svgFile,
  onChange, onSvgFileChange,
  onUpdateColor, onAddColor, onRemoveColor,
  onUpdateSource, onAddSource, onRemoveSource,
  onUpdateSymbol, onAddSymbol, onRemoveSymbol,
}: Step3Props) {
  const t = useTranslations('patternForm.step3');
  const [svgFileError, setSvgFileError] = useState('');
  const [symbolImageErrors, setSymbolImageErrors] = useState<Record<number, string>>({});
  const [isArtisanQuoteOpen, setIsArtisanQuoteOpen] = useState(false);
  const showArtisanQuote = isArtisanQuoteOpen || Boolean(data.artisanQuote);

  const handleSvgFileChange = (file: File | null, input?: HTMLInputElement) => {
    if (file && file.size > MAX_PATTERN_UPLOAD_SIZE_BYTES) {
      setSvgFileError(t('imageTooLarge'));
      onSvgFileChange(null);
      if (input) input.value = '';
      return;
    }

    setSvgFileError('');
    onSvgFileChange(file);
  };

  const handleSymbolImageChange = (
    index: number,
    file: File | undefined,
    input: HTMLInputElement,
  ) => {
    if (!file) return;

    if (file.size > MAX_PATTERN_UPLOAD_SIZE_BYTES) {
      setSymbolImageErrors((current) => ({ ...current, [index]: t('imageTooLarge') }));
      input.value = '';
      return;
    }

    setSymbolImageErrors((current) => {
      const next = { ...current };
      delete next[index];
      return next;
    });
    onUpdateSymbol(index, { image: file, imageUrl: URL.createObjectURL(file) });
  };

  return (
    <div className="space-y-6">
      <StepTitle title={t('title')} sub={t('sub')} />

      {/* ── Color Palette ─────────────────────────────────────────────────── */}
      <Field label={t('colorPaletteLabel')} required error={errors['colors']}>
        <div className="space-y-3">
          {(data.colors ?? []).map((color, i) => (
            <div
              key={i}
              className="avs-card flex flex-col gap-3 p-2 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-3">
                <label className="relative shrink-0 cursor-pointer">
                  <input
                    type="color"
                    value={color.hex}
                    onChange={(e) => onUpdateColor(i, { hex: e.target.value })}
                    className="sr-only"
                  />
                  <div
                    className="h-10 w-10 rounded-xl ring-1 ring-black/10 transition-transform hover:scale-105"
                    style={{ background: color.hex, boxShadow: `0 2px 8px ${color.hex}40` }}
                  />
                </label>
                <input
                  className="avs-input w-30 font-mono text-sm uppercase"
                  maxLength={7}
                  value={color.hex}
                  onChange={(e) => onUpdateColor(i, { hex: e.target.value })}
                  placeholder={t('colorHexPlaceholder')}
                />
              </div>

              <div className="flex min-w-0 flex-1 gap-3">
                <input
                  className="avs-input min-w-0 flex-1"
                  value={color.name}
                  onChange={(e) => onUpdateColor(i, { name: e.target.value })}
                  placeholder={t('colorNamePlaceholder')}
                />
                <input
                  className="avs-input min-w-0 flex-1"
                  value={color.meaning}
                  onChange={(e) => onUpdateColor(i, { meaning: e.target.value })}
                  placeholder={t('colorMeaningPlaceholder')}
                />
              </div>

              <button
                type="button"
                onClick={() => onRemoveColor(i)}
                className="shrink-0 rounded-lg p-2 text-avs-accent/30 transition-colors hover:bg-red-50 hover:text-red-500 sm:self-start"
              >
                <X size={15} />
              </button>
            </div>
          ))}

          {/* Palette bar preview */}
          {(data.colors ?? []).length > 0 && (
            <div className="flex h-2.5 overflow-hidden rounded-full">
              {(data.colors ?? []).map((c) => (
                <div key={c.hex} className="flex-1" style={{ background: c.hex }} title={c.name} />
              ))}
            </div>
          )}

          <AddRowBtn label={t('addColor')} onClick={onAddColor} />
        </div>
      </Field>

      {/* ── SVG upload ────────────────────────────────────────────────────── */}
      <Field
        label={t('svgUploadLabel')}
        hint={t('maxSizeHint')}
        error={svgFileError || errors['svgFile']}
      >
        <label
          className={`
            group flex cursor-pointer flex-col items-center gap-3 rounded-2xl border-2 border-dashed px-6 py-10 transition-all duration-200
            ${svgFile
              ? 'border-avs-primary/40 bg-avs-primary/5'
              : 'border-avs-accent/15 bg-avs-secondary hover:border-avs-primary/25'
            }
          `}
        >
          <div
            className={`
              flex h-12 w-12 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105
              ${svgFile
                ? 'border-avs-primary/20 bg-avs-primary/10 text-avs-primary'
                : 'border-avs-accent/10 bg-avs-secondary text-avs-accent/30'
              }
            `}
          >
            {svgFile ? <Check size={22} /> : <Upload size={22} />}
          </div>

          {svgFile ? (
            <div className="text-center">
              <p className="text-sm font-semibold text-avs-primary">{svgFile.name}</p>
              <p className="mt-0.5 text-xs text-avs-accent/40">
                {(svgFile.size / 1024).toFixed(1)} Ko
              </p>
            </div>
          ) : (
            <p className="text-sm text-avs-accent/40">
              {t('dragDropOrClick')}
            </p>
          )}
          <input
            type="file"
            accept=".svg"
            className="sr-only"
            onChange={(e) =>
              handleSvgFileChange(e.currentTarget.files?.[0] ?? null, e.currentTarget)
            }
          />
        </label>

        {svgFile && (
          <button
            type="button"
            onClick={() => handleSvgFileChange(null)}
            className="mt-2 flex items-center gap-1.5 text-xs text-avs-accent/40 transition-colors hover:text-red-500"
          >
            <X size={11} /> {t('changeSvg')}
          </button>
        )}
      </Field>

      {/* ── Artisan quote ─────────────────────────────────────────────────── */}
      {showArtisanQuote ? (
        <Field label={t('artisanQuoteLabel')}>
          <div className="space-y-3">
            <textarea
              rows={2}
              className="avs-input resize-none"
              value={data.artisanQuote?.text ?? ''}
              onChange={(e) =>
                onChange({
                  artisanQuote: {
                    ...(data.artisanQuote ?? { author: '', role: '', country: '' }),
                    text: e.target.value,
                  },
                })
              }
              placeholder={t('artisanQuotePlaceholder')}
            />
            <div className="grid gap-3 sm:grid-cols-3">
              {(['author', 'role', 'country'] as const).map((field) => (
                <input
                  key={field}
                  className="avs-input"
                  value={data.artisanQuote?.[field] ?? ''}
                  onChange={(e) =>
                    onChange({
                      artisanQuote: {
                        text: data.artisanQuote?.text ?? '',
                        author: data.artisanQuote?.author ?? '',
                        role: data.artisanQuote?.role ?? '',
                        country: data.artisanQuote?.country ?? '',
                        [field]: e.target.value,
                      },
                    })
                  }
                  placeholder={
                    field === 'author'
                      ? t('artisanAuthorPlaceholder')
                      : field === 'role'
                        ? t('artisanRolePlaceholder')
                        : t('artisanCountryPlaceholder')
                  }
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                onChange({ artisanQuote: undefined });
                setIsArtisanQuoteOpen(false);
              }}
              className="text-avs-accent/45 inline-flex items-center gap-1.5 text-xs transition-colors hover:text-red-500"
            >
              <X size={12} /> {t('removeArtisanQuote')}
            </button>
          </div>
        </Field>
      ) : (
        <button
          type="button"
          onClick={() => setIsArtisanQuoteOpen(true)}
          className="border-avs-accent/10 text-avs-accent/55 hover:border-avs-primary/25 hover:text-avs-primary inline-flex items-center gap-2 rounded-xl border border-dashed px-4 py-3 text-sm font-medium transition-colors"
        >
          <Plus size={15} /> {t('addArtisanQuote')}
        </button>
      )}

      {/* ── Sources ───────────────────────────────────────────────────────── */}
      <Field label={t('sourcesLabel')} required error={errors['sources']}>
        <div className="space-y-2">
          {(data.sources ?? []).map((src, i) => (
            <div key={i} className="flex gap-2">
              <input
                className="avs-input flex-1"
                value={src}
                onChange={(e) => onUpdateSource(i, e.target.value)}
                placeholder={t('sourcePlaceholder')}
              />
              <button
                type="button"
                onClick={() => onRemoveSource(i)}
                className="shrink-0 rounded-lg p-2 text-avs-accent/30 transition-colors hover:text-red-500"
              >
                <X size={15} />
              </button>
            </div>
          ))}
          <AddRowBtn label={t('addSource')} onClick={onAddSource} />
        </div>
      </Field>

      {/* ── Symbols ───────────────────────────────────────────────────────── */}
      <Field label={t('symbolsLabel')} required error={errors['symbols']}>
        <div className="space-y-4">
          {(data.symbols ?? []).map((sym, i) => (
            <SymbolCard
              key={i}
              index={i}
              symbol={sym}
              imageError={symbolImageErrors[i]}
              onImageChange={(file, input) => handleSymbolImageChange(i, file, input)}
              onChange={(patch) => onUpdateSymbol(i, patch)}
              onRemove={() => {
                setSymbolImageErrors({});
                onRemoveSymbol(i);
              }}
            />
          ))}
          <AddRowBtn label={t('addSymbol')} onClick={onAddSymbol} />
        </div>
      </Field>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SYMBOL CARD — sub-component
// ─────────────────────────────────────────────────────────────────────────────

function SymbolCard({
  index, symbol, imageError, onImageChange, onChange, onRemove,
}: {
  index: number;
  symbol: UploadablePatternSymbol;
  imageError?: string;
  onImageChange: (file: File | undefined, input: HTMLInputElement) => void;
  onChange: (patch: Partial<UploadablePatternSymbol>) => void;
  onRemove: () => void;
}) {
  const t = useTranslations('patternForm.step3');

  return (
    <div className="avs-card space-y-3 p-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[9px] font-bold tracking-[0.2em] uppercase text-avs-accent/40">
          Symbole {index + 1}
        </span>
        <button
          type="button"
          onClick={onRemove}
          className="rounded-lg p-1.5 text-avs-accent/30 transition-colors hover:text-red-500"
        >
          <X size={14} />
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <input
          className="avs-input"
          value={symbol.name}
          onChange={(e) => onChange({ name: e.target.value })}
          placeholder={t('symbolNameLabel')}
        />
        <input
          className="avs-input"
          value={symbol.nameFr}
          onChange={(e) => onChange({ nameFr: e.target.value })}
          placeholder={t('symbolNameFrLabel')}
        />
      </div>

      <input
        className="avs-input font-mono"
        value={symbol.cssPreview}
        onChange={(e) => onChange({ cssPreview: e.target.value })}
        placeholder="Couleur HEX ou classe CSS (#D4A017)"
      />

      <textarea
        rows={2}
        className="avs-input resize-none"
        value={symbol.meaning}
        onChange={(e) => onChange({ meaning: e.target.value })}
        placeholder={t('symbolMeaningLabel')}
      />

      <textarea
        rows={2}
        className="avs-input resize-none"
        value={symbol.usage}
        onChange={(e) => onChange({ usage: e.target.value })}
        placeholder={t('symbolUsageLabel')}
      />

      <label className="flex cursor-pointer items-center gap-2 text-sm text-avs-accent/70">
        <input
          type="checkbox"
          checked={symbol.sacred}
          onChange={(e) => onChange({ sacred: e.target.checked })}
          className="rounded accent-avs-primary"
        />
        {t('sacredSymbol')}
      </label>

      {/* Symbol image upload */}
      <div>
        <p className="mb-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.15em] text-avs-accent/40">
          Image du symbole
        </p>
        <p className="mb-1.5 text-[11px] text-avs-accent/40">{t('symbolImageMaxSizeHint')}</p>
        <label
          className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-dashed border-avs-accent/20 p-4 transition-colors hover:border-avs-primary/40 hover:bg-avs-accent/5"
          htmlFor={`symbol-image-${index}`}
        >
          {symbol.imageUrl ? (
            <div className="flex items-center gap-2">
              <img
                src={symbol.imageUrl}
                alt=""
                className="h-8 w-8 rounded object-cover"
              />
              <span className="text-xs text-avs-accent/60">{symbol.name}</span>
            </div>
          ) : (
            <>
              <Upload size={16} className="text-avs-accent/40" />
              <span className="text-xs text-avs-accent/40">Cliquer pour uploader</span>
            </>
          )}
        </label>
        <input
          id={`symbol-image-${index}`}
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(e) => {
            onImageChange(e.currentTarget.files?.[0], e.currentTarget);
          }}
        />
        {imageError && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-red-500">
            {imageError}
          </p>
        )}
      </div>
    </div>
  );
}