'use client';

import { LiveDemo, CodeBlock, Callout } from "../../doc-primitives";




export function MotifsWhy() {
  return (
    <p>
      Les motifs CSS permettent d'ajouter des textures visuelles riches sans surcharger l'application avec des images.
      Ils sont générés entièrement en CSS, ce qui les rend légers et personnalisables.
    </p>
  );
}

export function MotifsExplanation() {
  return (
    <>
      <p>Des compositions graphiques AVS réalisées en CSS — sans image ni SVG. Elles s’inspirent de traditions visuelles, sans prétendre reproduire des pièces historiques.</p>

      <h3>Catalogue</h3>
      <div className="my-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { cls: 'avs-pattern-kente-royale', short: 'kente', label: 'Kente', origin: 'Voir la fiche documentaire AVS', desc: 'Composition graphique AVS' },
          { cls: 'avs-pattern-ndop-sultan', short: 'ndop', label: 'Ndop', origin: 'Voir la fiche documentaire AVS', desc: 'Composition graphique AVS' },
          { cls: 'avs-pattern-bogolan-fanga', short: 'bogolan', label: 'Bògòlanfini', origin: 'Voir la fiche documentaire AVS', desc: 'Composition graphique AVS' },
          { cls: 'avs-pattern-wax-dakar', short: 'wax', label: 'Wax', origin: 'Attribution à documenter', desc: 'Composition graphique AVS' },
          { cls: 'avs-pattern-adinkra-sankofa', short: 'adinkra', label: 'Adinkra', origin: 'Attribution à documenter', desc: 'Composition graphique AVS' },
          { cls: 'avs-pattern-kuba-kasai', short: 'kuba', label: 'Kuba', origin: 'Attribution à documenter', desc: 'Composition graphique AVS' },
        ].map(({ cls, short, label, origin, desc }) => (
          <div key={cls} className="overflow-hidden rounded-xl transition-all duration-300 hover:-translate-y-1" style={{ border: '1px solid var(--doc-border, rgba(29,29,27,0.09))', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <div className={`${cls} h-20`} />
            <div className="p-3" style={{ background: 'var(--doc-surface, #ffffff)' }}>
              <p className="text-sm font-bold" style={{ color: 'var(--doc-text, #1D1D1B)', fontFamily: 'var(--font-display, Georgia, serif)' }}>{label}</p>
              <p className="mt-0.5 text-[10px] font-semibold" style={{ color: 'var(--doc-primary, #C0573E)' }}>{origin}</p>
              <p className="mt-0.5 text-[10px]" style={{ color: 'var(--doc-hint, rgba(29,29,27,0.32))' }}>{desc}</p>
              <p className="mt-1 font-mono text-[9px]" style={{ color: 'var(--doc-hint, rgba(29,29,27,0.32))', opacity: 0.6 }}>className="{short}"</p>
            </div>
          </div>
        ))}
      </div>

      <h3>Usages typiques</h3>
      <LiveDemo label="Applications des motifs">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="avs-pattern-ndop-sultan relative overflow-hidden rounded-xl">
            <div className="absolute inset-0" style={{ background: 'rgba(10,8,6,0.78)' }} />
            <div className="relative p-4 text-center">
              <p className="text-xs font-bold" style={{ color: 'rgba(245,235,224,0.85)' }}>Section Hero</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3">
            <div className="avs-pattern-kente-royale relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full ring-2 ring-white dark:ring-zinc-800">
              <span className="font-display text-lg font-black text-white drop-shadow-md relative z-10">A</span>
              <div className="absolute inset-0 bg-black/25" />
            </div>
            <span className="text-xs" style={{ color: 'var(--doc-muted, rgba(29,29,27,0.52))' }}>Avatar</span>
          </div>
          <div className="flex items-center justify-center gap-3">
            <div className="avs-pattern-kente-royale h-10 w-10 animate-spin rounded-full opacity-75" style={{ animationDuration: '2s' }} />
            <span className="text-xs" style={{ color: 'var(--doc-muted, rgba(29,29,27,0.52))' }}>Spinner</span>
          </div>
        </div>
      </LiveDemo>

      <CodeBlock id="patterns-code" lang="tsx" code={`// Utilisation directe avec Tailwind - très simple !
<div className="ndop h-20 w-full" />
<div className="kente h-32 w-32 rounded-full" />
<div className="bogolan h-16 w-full opacity-20" />

// Fond de section hero
<section className="ndop relative min-h-screen">
  <div className="absolute inset-0 bg-avs-accent/80" />
  <div className="relative">{/* contenu */}</div>
</section>

// Avatar circulaire avec initiale
<div className="kente h-10 w-10 rounded-full ring-2 ring-white">
  <span className="font-display font-black text-white drop-shadow">A</span>
</div>

// Spinner animé
<div className="kente h-10 w-10 rounded-full animate-spin" />

// Bande décorative en tête de card
<div className="rounded-2xl overflow-hidden">
  <div className="ndop h-1 w-full" />
  <div className="p-5">{/* contenu */}</div>
</div>`} />

      <Callout type="info">
        Les motifs CSS utilisent des <code>linear-gradient</code> et <code>radial-gradient</code> imbriqués,
        définis dans <code>packages/patterns/src/theme/patterns.css</code>.
        Utilisez-les directement avec <code>className="ndop h-20 w-full"</code>.
      </Callout>
    </>
  );
}

export const MotifsContent = {
  Why: MotifsWhy,
  Explanation: MotifsExplanation,
};
