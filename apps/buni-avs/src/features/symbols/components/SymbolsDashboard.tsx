'use client';

import Link from 'next/link';
import { type FormEvent, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  LoaderCircle,
  Pencil,
  Plus,
  Search,
  ShieldAlert,
  Trash2,
  X,
} from 'lucide-react';
import { useAuth } from '@buni/auth';
import { usePatterns } from '@/features/patterns/hooks/usePatterns';
import { AVS_COLORS } from '@/core/constants/avs';
import { getUserFacingErrorKey } from '@/core/errors/user-facing-error';
import { useTranslations } from '@/i18n';
import {
  useCreateSymbol,
  useDeleteSymbol,
  useManagedSymbols,
  useUpdateSymbol,
  useUpdateSymbolStatus,
} from '../hooks/useSymbols';
import type { SymbolInput, SymbolRecord } from '../types/symbol.types';
import { SymbolImageUpload } from './SymbolImageUpload';

const EMPTY_FORM: SymbolInput = {
  name: '',
  nameFr: '',
  cssPreview: AVS_COLORS.primary,
  imageUrl: '',
  meaning: '',
  usage: '',
  sacred: false,
};

const PATTERN_TEXTURES: Record<string, string> = {
  ADINKRA: 'avs-pattern-adinkra-sankofa',
  BOGOLAN: 'avs-pattern-bogolan-fanga',
  KENTE: 'avs-pattern-kente-royale',
  KUBA: 'avs-pattern-kuba-kasai',
  NDEBELE: 'avs-pattern-wax-dakar',
  NDOP: 'avs-pattern-ndop-sultan',
  WAX: 'avs-pattern-wax-dakar',
  BERBER: 'avs-pattern-wax-dakar',
};

function SymbolCardArtwork({ symbol }: { symbol: SymbolRecord }) {
  const [imageFailed, setImageFailed] = useState(false);
  const cssPreview = symbol.cssPreview ?? '';

  return (
    <div className="relative flex h-44 items-center justify-center overflow-hidden rounded-2xl">
      {symbol.imageUrl && !imageFailed ? (
        <img
          src={symbol.imageUrl}
          alt={symbol.name}
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
          className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-105"
        />
      ) : (
        <span
          className="border-avs-secondary/35 text-avs-secondary shadow-avs-md flex h-24 w-24 items-center justify-center rounded-full border text-5xl font-black"
          style={{
            backgroundColor: /^#[0-9A-Fa-f]{6}$/.test(cssPreview) ? cssPreview : AVS_COLORS.primary,
          }}
        >
          {symbol.name.trim().charAt(0).toLocaleUpperCase() || '?'}
        </span>
      )}
    </div>
  );
}

export function SymbolsDashboard() {
  const errorT = useTranslations('errors');
  const { user, isCurator } = useAuth();
  const { data: patterns = [], isLoading: patternsLoading } = usePatterns({ perPage: 100 });
  const { data: symbols = [], isLoading, error: loadError } = useManagedSymbols();
  const createMutation = useCreateSymbol();
  const updateMutation = useUpdateSymbol();
  const updateStatusMutation = useUpdateSymbolStatus();
  const deleteMutation = useDeleteSymbol();
  const [search, setSearch] = useState('');
  const [editorOpen, setEditorOpen] = useState(false);
  const [editing, setEditing] = useState<SymbolRecord | null>(null);
  const [patternId, setPatternId] = useState('');
  const [form, setForm] = useState<SymbolInput>(EMPTY_FORM);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<SymbolRecord | null>(null);
  const [actionError, setActionError] = useState('');
  const [notice, setNotice] = useState('');

  const filteredSymbols = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    if (!query) return symbols;
    return symbols.filter((symbol) =>
      [
        symbol.name,
        symbol.nameFr,
        symbol.meaning,
        symbol.usage,
        symbol.pattern?.name ?? 'symbole libre',
        symbol.pattern?.origin?.country ?? '',
      ]
        .join(' ')
        .toLocaleLowerCase()
        .includes(query)
    );
  }, [search, symbols]);

  const normalizedRole = (user?.role ?? '').toLocaleLowerCase();
  const isAdminUser = ['admin', 'super_admin'].includes(normalizedRole);
  const canManageSymbols =
    isCurator || ['curator', 'admin', 'super_admin'].includes(normalizedRole);

  function openCreateForm() {
    setEditing(null);
    setPatternId(patterns[0]?.id ?? '');
    setForm(EMPTY_FORM);
    setImageFile(null);
    setActionError('');
    setNotice('');
    setEditorOpen(true);
  }

  function openEditForm(symbol: SymbolRecord) {
    setEditing(symbol);
    setPatternId(symbol.patternId ?? '');
    setForm({
      name: symbol.name,
      nameFr: symbol.nameFr,
      cssPreview: symbol.cssPreview || AVS_COLORS.primary,
      imageUrl: symbol.imageUrl || '',
      meaning: symbol.meaning,
      usage: symbol.usage,
      sacred: symbol.sacred,
    });
    setImageFile(null);
    setActionError('');
    setNotice('');
    setEditorOpen(true);
  }

  async function saveSymbol(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canManageSymbols) return;

    setActionError('');
    setNotice('');
    try {
      if (editing) {
        await updateMutation.mutateAsync({
          id: editing.id,
          data: form,
          image: imageFile ?? undefined,
        });
        setNotice('Le symbole a été mis à jour.');
      } else {
        await createMutation.mutateAsync({ patternId, data: form, image: imageFile ?? undefined });
        setNotice('Le symbole a été ajouté à l’encyclopédie.');
      }
      setEditorOpen(false);
      setImageFile(null);
    } catch (saveError) {
      setActionError(errorT(getUserFacingErrorKey(saveError)));
    }
  }

  async function deleteSymbol(symbol: SymbolRecord) {
    if (!canManageSymbols) return;

    setDeletingId(symbol.id);
    setActionError('');
    setNotice('');
    try {
      await deleteMutation.mutateAsync(symbol.id);
      setNotice('Le symbole a été supprimé.');
      setDeleteTarget(null);
    } catch (deleteError) {
      setActionError(errorT(getUserFacingErrorKey(deleteError)));
    } finally {
      setDeletingId(null);
    }
  }

  async function changeSymbolStatus(symbol: SymbolRecord, status: SymbolRecord['status']) {
    if (!isAdminUser) return;
    setActionError('');
    setNotice('');
    try {
      await updateStatusMutation.mutateAsync({ id: symbol.id, status });
      setNotice('Le statut du symbole a été mis à jour.');
    } catch (statusError) {
      setActionError(errorT(getUserFacingErrorKey(statusError)));
    }
  }

  if (!canManageSymbols) {
    return (
      <main className="bg-avs-secondary min-h-screen px-5 py-16">
        <section className="border-avs-accent/10 bg-avs-secondary shadow-avs mx-auto max-w-xl rounded-3xl border p-8 text-center">
          <ShieldAlert className="text-avs-primary mx-auto mb-4" size={32} />
          <h1 className="font-display text-avs-accent text-2xl font-black">
            Espace réservé aux curateurs
          </h1>
          <p className="text-avs-accent/60 mt-3 text-sm leading-6">
            La création et la gestion des fiches nécessitent un rôle curateur ou administrateur.
            Seuls les administrateurs peuvent les publier.
          </p>
          <Link
            href="/dashboard"
            className="text-avs-primary mt-6 inline-flex items-center gap-2 text-sm font-bold"
          >
            <ArrowLeft size={15} /> Retour au tableau de bord
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="bg-avs-secondary text-avs-accent min-h-screen">
      <header className="border-avs-accent/10 bg-avs-secondary/90 border-b">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              aria-label="Retour au tableau de bord"
              className="border-avs-accent/10 text-avs-accent/60 hover:border-avs-primary/30 hover:text-avs-primary flex h-10 w-10 items-center justify-center rounded-xl border transition"
            >
              <ArrowLeft size={17} />
            </Link>
            <div>
              <p className="text-avs-primary font-mono text-[9px] font-bold tracking-[0.2em] uppercase">
                Studio de documentation culturelle
              </p>
              <h1 className="font-display mt-1 text-xl font-black sm:text-2xl">
                Gestion des symboles
              </h1>
            </div>
          </div>
          <Link
            href="/symbols"
            className="text-avs-accent/55 hover:text-avs-primary hidden items-center gap-2 text-sm font-semibold sm:inline-flex"
          >
            Voir l’encyclopédie <BookOpen size={15} />
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12">
        <section className="bg-avs-accent text-avs-secondary relative overflow-hidden rounded-3xl px-6 py-8 sm:px-10 sm:py-10">
          <div
            className="avs-pattern-adinkra-sankofa pointer-events-none absolute inset-0 opacity-[0.12]"
            aria-hidden
          />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="border-avs-secondary/15 bg-avs-secondary/5 text-avs-kente inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[9px] font-bold tracking-[0.14em] uppercase">
                <BookOpen size={12} /> Patrimoine vivant · fiches libres ou reliées
              </span>
              <h2 className="font-display mt-5 text-3xl leading-tight font-black sm:text-4xl">
                Documenter un symbole,
                <br className="hidden sm:block" /> c’est transmettre son contexte.
              </h2>
              <p className="text-avs-secondary/60 mt-3 max-w-xl text-sm leading-6">
                Créez des fiches sourcées, librement ou en les associant à un motif, et partagez
                leur signification avec la communauté.
              </p>
            </div>
            <button
              type="button"
              onClick={openCreateForm}
              className="bg-avs-primary text-avs-secondary shadow-avs-md inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Plus size={16} /> Nouveau symbole
            </button>
          </div>
        </section>

        {notice && (
          <p
            role="status"
            className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
          >
            {notice}
          </p>
        )}
        {(loadError || actionError) && (
          <p
            role="alert"
            className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            {actionError ||
              (loadError instanceof Error
                ? loadError.message
                : 'Impossible de charger les symboles.')}
          </p>
        )}

        {editorOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <button
              type="button"
              aria-label="Fermer la fenêtre"
              onClick={() => {
                if (!createMutation.isPending && !updateMutation.isPending) setEditorOpen(false);
              }}
              disabled={createMutation.isPending || updateMutation.isPending}
              className="absolute inset-0 cursor-default"
            />
            <section
              role="dialog"
              aria-modal="true"
              aria-labelledby="symbol-editor-title"
              className="border-avs-accent/10 bg-avs-secondary shadow-avs relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border p-5 sm:p-8"
            >
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <p className="text-avs-primary font-mono text-[9px] font-bold tracking-[0.16em] uppercase">
                    {editing ? 'Modifier une fiche' : 'Nouvelle fiche'}
                  </p>
                  <h2 id="symbol-editor-title" className="font-display mt-1 text-xl font-black">
                    {editing ? editing.name : 'Décrire un symbole culturel'}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setEditorOpen(false)}
                  aria-label="Fermer le formulaire"
                  className="text-avs-accent/45 hover:bg-avs-accent/5 hover:text-avs-accent rounded-lg p-2"
                >
                  <X size={18} />
                </button>
              </div>

              {actionError && (
                <p
                  role="alert"
                  className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                >
                  {actionError}
                </p>
              )}

              <form onSubmit={saveSymbol} className="grid gap-5 md:grid-cols-2">
                <label className="text-xs font-bold">
                  Motif associé
                  <select
                    value={patternId}
                    disabled={Boolean(editing) || patternsLoading}
                    onChange={(event) => setPatternId(event.target.value)}
                    className="avs-input mt-2 text-sm"
                  >
                    <option value="">Symbole libre — aucun motif associé</option>
                    {patterns.map((pattern) => (
                      <option key={pattern.id} value={pattern.id}>
                        {pattern.name} · {pattern.origin.country}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-xs font-bold">
                  Nom d’origine
                  <input
                    required
                    minLength={2}
                    maxLength={128}
                    value={form.name}
                    onChange={(event) => setForm({ ...form, name: event.target.value })}
                    className="avs-input mt-2 text-sm"
                    placeholder="Sankofa"
                  />
                </label>
                <label className="text-xs font-bold">
                  Nom ou traduction française
                  <input
                    required
                    minLength={2}
                    maxLength={128}
                    value={form.nameFr}
                    onChange={(event) => setForm({ ...form, nameFr: event.target.value })}
                    className="avs-input mt-2 text-sm"
                    placeholder="Revenir en arrière pour avancer"
                  />
                </label>
                <label className="text-xs font-bold">
                  Couleur de repère
                  <span className="mt-2 flex gap-2">
                    <input
                      type="color"
                      value={form.cssPreview}
                      onChange={(event) => setForm({ ...form, cssPreview: event.target.value })}
                      aria-label="Choisir la couleur du symbole"
                      className="border-avs-accent/10 bg-avs-secondary h-11 w-14 cursor-pointer rounded-lg border p-1"
                    />
                    <input
                      required
                      pattern="^#[0-9A-Fa-f]{6}$"
                      value={form.cssPreview}
                      onChange={(event) => setForm({ ...form, cssPreview: event.target.value })}
                      className="avs-input font-mono text-sm uppercase"
                    />
                  </span>
                </label>
                <label className="text-xs font-bold md:col-span-2">
                  Signification
                  <textarea
                    required
                    minLength={10}
                    maxLength={2000}
                    rows={3}
                    value={form.meaning}
                    onChange={(event) => setForm({ ...form, meaning: event.target.value })}
                    className="avs-input mt-2 resize-y text-sm"
                    placeholder="Sens documenté et formulation contextualisée…"
                  />
                </label>
                <label className="text-xs font-bold md:col-span-2">
                  Contextes et usages documentés
                  <textarea
                    required
                    minLength={3}
                    maxLength={1000}
                    rows={3}
                    value={form.usage}
                    onChange={(event) => setForm({ ...form, usage: event.target.value })}
                    className="avs-input mt-2 resize-y text-sm"
                    placeholder="Précisez les usages, les personnes concernées et les éventuelles restrictions…"
                  />
                </label>
                <SymbolImageUpload
                  currentImageUrl={form.imageUrl}
                  file={imageFile}
                  onFileChange={setImageFile}
                  disabled={createMutation.isPending || updateMutation.isPending}
                />
                <label className="border-avs-accent/10 bg-avs-accent/[0.02] flex items-start gap-3 rounded-xl border p-4 text-sm md:col-span-2">
                  <input
                    type="checkbox"
                    checked={form.sacred}
                    onChange={(event) => setForm({ ...form, sacred: event.target.checked })}
                    className="accent-avs-primary mt-0.5"
                  />
                  <span>
                    <span className="block font-bold">Contexte rituel ou réservé</span>
                    <span className="text-avs-accent/55 mt-1 block text-xs leading-5 font-normal">
                      Signalez les symboles dont l’usage doit être abordé avec précaution ou selon
                      des règles culturelles spécifiques.
                    </span>
                  </span>
                </label>
                <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:justify-end md:col-span-2">
                  <button
                    type="button"
                    onClick={() => setEditorOpen(false)}
                    className="border-avs-accent/15 text-avs-accent/65 hover:bg-avs-accent/[0.03] rounded-xl border px-5 py-2.5 text-sm font-semibold"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    disabled={createMutation.isPending || updateMutation.isPending}
                    className="bg-avs-primary text-avs-secondary inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold disabled:opacity-60"
                  >
                    {createMutation.isPending || updateMutation.isPending ? (
                      <LoaderCircle size={15} className="animate-spin" />
                    ) : (
                      <Check size={15} />
                    )}
                    {createMutation.isPending || updateMutation.isPending
                      ? 'Enregistrement…'
                      : editing
                        ? 'Enregistrer les modifications'
                        : 'Créer le symbole'}
                  </button>
                </div>
              </form>
            </section>
          </div>
        )}

        {deleteTarget && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
            <button
              type="button"
              aria-label="Annuler la suppression"
              onClick={() => setDeleteTarget(null)}
              disabled={deletingId !== null}
              className="absolute inset-0 cursor-default"
            />
            <section
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="symbol-delete-title"
              aria-describedby="symbol-delete-description"
              className="border-avs-accent/10 bg-avs-secondary shadow-avs relative z-10 w-full max-w-md rounded-2xl border p-6"
            >
              <h2 id="symbol-delete-title" className="font-display text-lg font-bold">
                Supprimer ce symbole ?
              </h2>
              <p
                id="symbol-delete-description"
                className="text-avs-accent/60 mt-2 text-sm leading-6"
              >
                La fiche « {deleteTarget.name} » sera supprimée définitivement.
              </p>
              {actionError && (
                <p
                  role="alert"
                  className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                >
                  {actionError}
                </p>
              )}
              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setDeleteTarget(null)}
                  disabled={deletingId !== null}
                  className="border-avs-accent/15 text-avs-accent/65 rounded-xl border px-4 py-2.5 text-sm font-semibold disabled:opacity-50"
                >
                  Annuler
                </button>
                <button
                  type="button"
                  onClick={() => void deleteSymbol(deleteTarget)}
                  disabled={deletingId !== null}
                  className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white disabled:opacity-60"
                >
                  {deletingId === deleteTarget.id && (
                    <LoaderCircle size={15} className="animate-spin" />
                  )}
                  Supprimer
                </button>
              </div>
            </section>
          </div>
        )}

        <section className="mt-9">
          <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-avs-accent/40 font-mono text-[9px] font-bold tracking-[0.16em] uppercase">
                Catalogue relié à l’API
              </p>
              <h2 className="font-display mt-1 text-2xl font-black">Fiches de symboles</h2>
            </div>
            <label className="relative block sm:w-80">
              <span className="sr-only">Rechercher un symbole</span>
              <Search
                size={15}
                className="text-avs-accent/35 absolute top-1/2 left-3 -translate-y-1/2"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="avs-input pl-10 text-sm"
                placeholder="Nom, signification, motif…"
              />
            </label>
          </div>

          {isLoading ? (
            <div className="text-avs-accent/50 flex items-center justify-center gap-3 py-20 text-sm">
              <LoaderCircle size={18} className="animate-spin" /> Chargement des symboles…
            </div>
          ) : filteredSymbols.length === 0 ? (
            <div className="border-avs-accent/15 bg-avs-secondary rounded-3xl border border-dashed px-6 py-14 text-center">
              <BookOpen className="text-avs-primary/60 mx-auto mb-3" size={26} />
              <h3 className="font-display text-lg font-bold">
                {search ? 'Aucun résultat' : 'Aucun symbole pour le moment'}
              </h3>
              <p className="text-avs-accent/50 mt-2 text-sm">
                {search
                  ? 'Essayez un autre terme de recherche.'
                  : 'Commencez par créer une fiche et l’associer à un motif.'}
              </p>
              {!search && (
                <button
                  type="button"
                  onClick={openCreateForm}
                  className="text-avs-primary mt-5 inline-flex items-center gap-2 font-semibold"
                >
                  <Plus size={15} /> Créer le premier symbole
                </button>
              )}
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {filteredSymbols.map((symbol) => (
                <article
                  key={symbol.id}
                  className="group border-avs-accent/8 bg-avs-secondary shadow-avs hover:border-avs-primary/25 hover:shadow-avs-md relative isolate overflow-hidden rounded-3xl border p-3 transition duration-300 hover:-translate-y-1"
                >
                  <div
                    className={`${PATTERN_TEXTURES[symbol.pattern?.type ?? ''] ?? 'avs-pattern-adinkra-sankofa'} pointer-events-none absolute inset-x-0 top-[190px] bottom-0 z-0 opacity-[0.13]`}
                    aria-hidden
                  />
                  <div className="relative z-10">
                    <SymbolCardArtwork symbol={symbol} />
                    <div className="px-2 pt-4">
                      <div className="flex items-start gap-3">
                        <div className="min-w-0 flex-1">
                          <h3 className="font-display truncate font-bold">{symbol.name}</h3>
                          <p className="text-avs-accent/45 mt-0.5 truncate text-xs italic">
                            {symbol.nameFr}
                          </p>
                        </div>
                        {symbol.sacred && (
                          <span className="bg-avs-primary/8 text-avs-primary rounded-full px-2 py-1 text-[9px] font-bold">
                            Rituel
                          </span>
                        )}
                      </div>
                      <span
                        className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-[9px] font-bold ${
                          symbol.status === 'PUBLISHED'
                            ? 'bg-emerald-500/10 text-emerald-700'
                            : 'bg-amber-500/10 text-amber-700'
                        }`}
                      >
                        {symbol.status === 'PUBLISHED'
                          ? 'Publié'
                          : symbol.status === 'REVIEW'
                            ? 'En révision'
                            : symbol.status === 'REJECTED'
                              ? 'Refusé'
                              : 'Brouillon'}
                      </span>
                    </div>
                    <p className="text-avs-accent/60 mt-3 line-clamp-2 min-h-10 px-2 text-xs leading-5">
                      {symbol.meaning}
                    </p>
                    <p className="border-avs-accent/6 text-avs-accent/45 mt-3 truncate border-t px-2 pt-3 text-[10px] font-semibold">
                      {symbol.pattern
                        ? `${symbol.pattern.name} · ${symbol.pattern.origin?.country ?? 'Origine à documenter'}`
                        : 'Symbole libre · aucun motif associé'}
                    </p>
                    <div className="mt-3 flex justify-end gap-2 px-2 pb-2">
                      {isAdminUser && (
                        <label className="sr-only" htmlFor={`symbol-status-${symbol.id}`}>
                          Statut de {symbol.name}
                        </label>
                      )}
                      {isAdminUser && (
                        <select
                          id={`symbol-status-${symbol.id}`}
                          aria-label={`Statut de ${symbol.name}`}
                          value={symbol.status}
                          disabled={updateStatusMutation.isPending}
                          onChange={(event) =>
                            void changeSymbolStatus(
                              symbol,
                              event.target.value as SymbolRecord['status']
                            )
                          }
                          className="border-avs-accent/10 bg-avs-secondary text-avs-accent/70 max-w-32 rounded-lg border px-2 py-2 text-[10px] font-semibold disabled:opacity-50"
                        >
                          <option value="DRAFT">Brouillon</option>
                          <option value="REVIEW">En révision</option>
                          <option value="PUBLISHED">Publié</option>
                          <option value="REJECTED">Refusé</option>
                        </select>
                      )}
                      <button
                        type="button"
                        onClick={() => openEditForm(symbol)}
                        className="border-avs-accent/10 text-avs-accent/60 hover:border-avs-primary/25 hover:text-avs-primary inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition"
                      >
                        <Pencil size={12} /> Modifier
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setActionError('');
                          setDeleteTarget(symbol);
                        }}
                        disabled={deletingId === symbol.id}
                        aria-label={`Supprimer ${symbol.name}`}
                        className="inline-flex items-center justify-center rounded-lg border border-red-100 px-3 py-2 text-red-500 transition hover:bg-red-50 disabled:opacity-50"
                      >
                        {deletingId === symbol.id ? (
                          <LoaderCircle size={13} className="animate-spin" />
                        ) : (
                          <Trash2 size={13} />
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
