/**
 * Class recipes of the Casa y Negocio visual language (approved canvas,
 * docs/design-system/lienzo-casa-negocio/). Every value is a `--cn-*` role
 * (tokens/semantic.css), a typography role (tokens/typography.css), a
 * geometry token (tokens/primitives.css) or a step of Tailwind's spacing
 * scale; no view of the module writes a color, size or radius of its own.
 *
 * Scope: only /casa-negocio consumes these until the rest of the app is
 * redesigned view by view. The existing recipes are untouched.
 *
 * Organisation mirrors the canvas artboards: shell (Sidebar), header
 * (ModuloTabs), line (the month line inside it), tabs, tablero (Main),
 * notice, and mobile (TableroMovil).
 */

/**
 * Visible focus for every interactive element of the module. An outline,
 * not a box-shadow, because several pieces already use box-shadow as their
 * state ring (envelopes, calendar cells, month marks).
 */
const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cn-color-focus)]";

/** Typography roles: display light titles, tabular light figures, eyebrows. */
export const cnTypeRecipes = {
  eyebrow:
    "text-[length:var(--text-cn-eyebrow)] font-[var(--font-weight-eyebrow)] uppercase tracking-[var(--tracking-eyebrow)]",
  display:
    "m-0 text-[length:var(--text-cn-display)] font-[var(--font-weight-display)] leading-[var(--leading-display)] tracking-[var(--tracking-display)]",
  section:
    "m-0 text-[length:var(--text-cn-section)] font-[var(--font-weight-display)]",
  figure: "font-[var(--font-weight-figure)] tabular-nums",
  figureHero:
    "text-[length:var(--text-cn-figure-hero)] font-[var(--font-weight-figure)] tabular-nums",
  figureXl:
    "text-[length:var(--text-cn-figure-xl)] font-[var(--font-weight-figure)] tabular-nums",
  figureLg:
    "text-[length:var(--text-cn-figure-lg)] font-[var(--font-weight-figure)] tabular-nums",
  figureMd:
    "text-[length:var(--text-cn-section)] font-[var(--font-weight-figure)] tabular-nums",
  figureSm:
    "text-[length:var(--text-cn-figure-sm)] font-[var(--font-weight-figure)] tabular-nums",
  figureXsMedium:
    "text-[length:var(--text-cn-figure-xs)] font-[var(--font-weight-medium)] tabular-nums",
  srOnly: "sr-only",
  focus,
} as const;

/** Module shell: lienzo ground, dark folded rail, content column. */
export const cnShellRecipes = {
  root: "flex min-h-screen w-full items-stretch bg-[var(--cn-color-lienzo)] font-[family-name:var(--font-product-sans)] text-[var(--cn-color-text)] max-md:bg-[var(--cn-color-paper)]",
  main: "min-w-0 flex-1 outline-none px-7 pb-10 pt-5 max-md:px-0 max-md:pb-[var(--ds-cn-bottom-nav-reserve)] max-md:pt-0",
  column: "mx-auto w-full max-w-[var(--ds-cn-content-max)]",
  /** The rest of the app under the same rail: its own ground and type, pages keep their padding. */
  rootApp:
    "flex min-h-screen w-full items-stretch bg-[var(--color-canvas)] text-[var(--color-text-primary)]",
  mainApp:
    "min-w-0 flex-1 outline-none max-md:pb-[var(--ds-cn-bottom-nav-reserve)]",

  /**
   * Fixed column: brand and account stay put; only `railScroll` scrolls.
   * `sticky` makes the rail a stacking context, so its menus can only rise
   * as high as the rail itself: z-60 puts the rail (and its menus) over the
   * page's positioned blocks (tables, filters, z ≤ 50), under the page overlays (z 80+,
   * native dialogs in the top layer).
   */
  rail: "sticky top-0 z-[60] hidden h-dvh w-[var(--ds-cn-rail-width)] flex-none flex-col items-center bg-[var(--cn-color-ink)] py-4.5 md:flex",
  railBrand: `mb-3 inline-flex size-11 flex-none overflow-hidden rounded-[var(--ds-radius-tab)] no-underline ${focus}`,
  railBrandImage: "size-full object-contain",
  /** The destinations: the only part of the rail that scrolls, and only vertically. */
  railScroll:
    "flex min-h-0 w-full flex-1 flex-col items-center gap-1.5 overflow-y-auto overflow-x-hidden px-2.5 pb-2 [scrollbar-color:var(--cn-color-ink-raised)_transparent] [scrollbar-width:thin]",
  railDivider: "my-2 h-px w-10 flex-none bg-[var(--cn-color-ink-raised)]",
  railItem: `flex w-[var(--ds-cn-rail-item)] flex-none flex-col items-center gap-1.25 rounded-[var(--ds-radius-tab)] border-0 bg-transparent py-2 text-[var(--cn-color-on-ink-soft)] no-underline transition-colors duration-[var(--ds-duration-fast)] hover:text-[var(--cn-color-on-ink)] aria-[current=page]:text-[var(--cn-color-on-ink)] aria-expanded:text-[var(--cn-color-on-ink)] cursor-pointer disabled:cursor-wait ${focus}`,
  railIcon:
    "inline-flex h-[var(--ds-cn-rail-icon-h)] w-[var(--ds-cn-rail-icon-w)] items-center justify-center rounded-[var(--ds-radius-icon)]",
  railIconActive: "bg-[var(--cn-color-action)]",
  railLabel:
    "text-center text-[length:var(--text-2xs)] font-[var(--font-weight-medium)] leading-[var(--leading-label)]",
  /** «Crear»: one round light button under the logo, set apart from the destinations. */
  railCreate: `mb-1 inline-flex size-10 flex-none items-center justify-center rounded-full border-0 bg-[var(--cn-color-on-ink)] text-[var(--cn-color-ink)] cursor-pointer transition-transform duration-[var(--ds-duration-fast)] hover:scale-105 aria-expanded:bg-[var(--cn-color-action)] aria-expanded:text-[var(--cn-color-on-ink)] ${focus}`,
  /**
   * Menu beside the rail («+» and «Casa y Negocio»). Fixed, placed from its
   * trigger's box, so the rail's scrolling middle never clips it.
   */
  railMenu:
    "fixed z-50 flex w-64 flex-col gap-1 rounded-[var(--ds-radius-lg)] bg-[var(--cn-color-ink)] p-2 shadow-[var(--cn-shadow-overlay)] ring-1 ring-[var(--cn-color-ink-raised)]",
  railMenuTitle:
    "px-2 pb-1 pt-1.5 text-[length:var(--text-2xs)] font-[var(--font-weight-medium)] text-[var(--cn-color-on-ink-soft)]",
  railMenuItem: `flex min-h-11 w-full items-center gap-3 rounded-[var(--ds-radius-md)] px-2 py-1.5 text-sm font-[var(--font-weight-medium)] text-[var(--cn-color-on-ink-soft)] no-underline hover:bg-[var(--cn-color-ink-raised)] hover:text-[var(--cn-color-on-ink)] aria-[current=page]:bg-[var(--cn-color-ink-raised)] aria-[current=page]:text-[var(--cn-color-on-ink)] ${focus}`,
  railMenuIcon:
    "inline-flex size-8 flex-none items-center justify-center rounded-[var(--ds-radius-icon)] bg-[var(--cn-color-ink-raised)]",
  railMenuSub:
    "block text-[length:var(--text-2xs)] font-[var(--font-weight-regular)] text-[var(--cn-color-on-ink-soft)]",
  railFooter:
    "relative mt-2 flex flex-none flex-col items-center gap-2 border-t border-[var(--cn-color-ink-raised)] px-2.5 pt-3",
  /** The avatar is the account button: it opens the menu with «Cerrar sesión». */
  avatarButton: `rounded-full border-0 bg-transparent p-0 cursor-pointer ${focus}`,
  accountMenu:
    "absolute bottom-0 left-[calc(100%+0.5rem)] z-50 flex w-64 flex-col gap-1 rounded-[var(--ds-radius-lg)] bg-[var(--cn-color-ink)] p-2 shadow-[var(--cn-shadow-overlay)] ring-1 ring-[var(--cn-color-ink-raised)]",
  accountHead: "flex items-center gap-3 px-2 py-2",
  accountName:
    "truncate text-sm font-[var(--font-weight-semibold)] text-[var(--cn-color-on-ink)]",
  accountRole:
    "truncate text-[length:var(--text-2xs)] text-[var(--cn-color-on-ink-soft)]",
  accountItem: `flex min-h-11 w-full items-center gap-3 rounded-[var(--ds-radius-md)] border-0 bg-transparent px-2 text-sm font-[var(--font-weight-medium)] text-[var(--cn-color-on-ink-soft)] no-underline hover:bg-[var(--cn-color-ink-raised)] hover:text-[var(--cn-color-on-ink)] cursor-pointer disabled:cursor-wait ${focus}`,
  avatar:
    "inline-flex size-10 items-center justify-center overflow-hidden rounded-full bg-[var(--cn-color-ink-raised)] text-sm font-[var(--font-weight-semibold)] text-[var(--cn-color-on-ink)] ring-2 ring-[var(--cn-color-action-ring)]",
  avatarSm:
    "inline-flex size-8.5 items-center justify-center overflow-hidden rounded-full bg-[var(--cn-color-ink-raised)] text-[length:var(--text-cn-eyebrow)] font-[var(--font-weight-semibold)] text-[var(--cn-color-on-ink)] ring-2 ring-[var(--cn-color-action-ring)]",
  avatarImage: "size-full object-cover",
  version: `rounded-[var(--ds-radius-sm)] px-1 text-[length:var(--text-3xs)] text-[var(--cn-color-text-faint)] no-underline hover:text-[var(--cn-color-on-ink)] ${focus}`,
} as const;

/** Mobile: dark bottom navigation and its «Más» sheet. */
export const cnMobileNavRecipes = {
  bar: "fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 bg-[var(--cn-color-ink)] px-1.5 pb-[max(calc(var(--spacing)*4.5),env(safe-area-inset-bottom))] pt-2 md:hidden",
  item: `flex min-h-13 flex-col items-center justify-center gap-1 border-0 bg-transparent text-[length:var(--text-2xs)] font-[var(--font-weight-medium)] text-[var(--cn-color-on-ink-soft)] no-underline aria-[current=page]:text-[var(--cn-color-on-ink)] cursor-pointer ${focus}`,
  icon: "inline-flex h-6.5 w-9 items-center justify-center rounded-[var(--ds-radius-icon)]",
  iconActive: "bg-[var(--cn-color-action)]",
  backdrop:
    "fixed inset-0 z-30 border-0 bg-[var(--color-overlay-backdrop)] md:hidden",
  sheet:
    "fixed inset-x-0 bottom-[calc(var(--ds-cn-bottom-nav-height)+env(safe-area-inset-bottom))] z-40 flex flex-col gap-1 rounded-t-[var(--ds-radius-xl)] bg-[var(--cn-color-ink)] px-4 pb-3 pt-4 md:hidden",
  sheetItem: `flex min-h-12 w-full items-center gap-3 rounded-[var(--ds-radius-md)] border-0 bg-transparent px-2 text-sm font-[var(--font-weight-medium)] text-[var(--cn-color-on-ink-soft)] no-underline hover:text-[var(--cn-color-on-ink)] aria-[current=page]:text-[var(--cn-color-on-ink)] cursor-pointer ${focus}`,
  sheetVersion:
    "px-2 pt-1 text-[length:var(--text-3xs)] text-[var(--cn-color-text-faint)]",
} as const;

/**
 * Module header (`ModuloTabs.dc.html`): white folder top on desktop; on
 * phones an ink block (`TableroMovil.dc.html`) whose active tab is paper.
 */
export const cnHeaderRecipes = {
  root: "w-full rounded-t-[var(--ds-radius-xl)] border border-b-0 border-[var(--cn-color-border)] bg-[var(--cn-color-surface)] px-8 pt-6.5 text-[var(--cn-color-text)] max-md:rounded-none max-md:border-0 max-md:bg-[var(--cn-color-ink)] max-md:px-5 max-md:pt-5 max-md:text-[var(--cn-color-on-ink)]",
  top: "flex flex-wrap items-start justify-between gap-x-7 gap-y-5",
  titleBlock: "min-w-0 max-md:w-full",
  eyebrowRow: "flex items-center justify-between gap-3",
  eyebrow: `${cnTypeRecipes.eyebrow} text-[var(--cn-color-text-secondary)] max-md:text-[length:var(--text-xs)] max-md:text-[var(--cn-color-on-ink-soft)]`,
  mobileOnly: "md:hidden",
  desktopOnly: "max-md:hidden",
  titleRow: "mt-1 flex items-center gap-2.5 max-md:mt-2.5",
  title: `${cnTypeRecipes.display} max-md:text-[length:var(--text-cn-display-sm)]`,
  titleYear:
    "text-[var(--cn-color-text-faint-aa)] max-md:text-[var(--cn-color-on-ink-soft)]",
  monthNav: `inline-flex size-9 max-md:size-[var(--ds-cn-touch)] flex-none items-center justify-center rounded-full border border-[var(--cn-color-border)] bg-[var(--cn-color-surface)] text-base text-[var(--cn-color-text)] no-underline cursor-pointer max-md:border-[var(--cn-color-ink-raised)] max-md:bg-transparent max-md:text-[var(--cn-color-on-ink)] aria-disabled:cursor-default aria-disabled:opacity-40 ${focus}`,
  actions: "flex flex-wrap items-center gap-2",
  annotate: `inline-flex min-h-11 items-center gap-2 rounded-[var(--ds-radius-md)] border-0 bg-[var(--cn-color-action)] px-5 text-sm font-[var(--font-weight-semibold)] leading-[var(--leading-tight)] text-[var(--cn-color-on-ink)] cursor-pointer transition-colors duration-[var(--ds-duration-fast)] hover:bg-[var(--cn-color-action-hover)] ${focus}`,
  readOnly:
    "inline-flex min-h-9 items-center gap-2 rounded-full bg-[var(--cn-color-track)] px-3.5 text-[length:var(--text-cn-eyebrow)] font-[var(--font-weight-semibold)] text-[var(--cn-color-text)]",
  summary: "mt-3.5 md:hidden",
  summaryTotal: cnTypeRecipes.figureHero,
  summaryDetail:
    "text-[length:var(--text-cn-eyebrow)] text-[var(--cn-color-on-ink-soft)]",
  /** Phone only: the dim ground behind the «Anotar» sheet; a tap on it closes the sheet. */
  sheetBackdrop:
    "fixed inset-0 z-[45] border-0 bg-[var(--color-overlay-backdrop)] md:hidden",
  fab: `fixed bottom-24 right-4.5 z-30 inline-flex size-[var(--ds-cn-fab)] items-center justify-center rounded-[var(--ds-radius-card)] border-0 bg-[var(--cn-color-action)] text-[length:var(--text-cn-figure-lg)] font-[var(--font-weight-light)] text-[var(--cn-color-on-ink)] shadow-[var(--cn-shadow-overlay)] cursor-pointer md:hidden ${focus}`,
} as const;

/** Quick entry panel opened by «Anotar». */
export const cnQuickEntryRecipes = {
  panel:
    "mt-4 flex flex-col gap-3.5 rounded-[var(--ds-radius-panel)] bg-[var(--cn-color-paper)] px-5 py-4.5 text-[var(--cn-color-text)] shadow-[var(--cn-shadow-panel-active)] max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:z-50 max-md:m-0 max-md:max-h-[var(--ds-cn-sheet-max)] max-md:overflow-y-auto max-md:overscroll-contain max-md:rounded-b-none max-md:rounded-t-[var(--ds-radius-xl)] max-md:px-4 max-md:pb-[max(calc(var(--spacing)*4.5),env(safe-area-inset-bottom))] max-md:pt-5 max-md:shadow-[var(--cn-shadow-overlay)]",
  kinds: "flex flex-wrap gap-2",
  kind: `inline-flex min-h-10 max-md:min-h-[var(--ds-cn-touch)] items-center gap-2 rounded-full border-0 bg-[var(--cn-color-surface)] px-3.5 text-[length:var(--text-cn-eyebrow)] font-[var(--font-weight-semibold)] leading-[var(--leading-tight)] text-[var(--cn-color-text)] cursor-pointer aria-pressed:bg-[var(--cn-color-ink)] aria-pressed:text-[var(--cn-color-on-ink)] ${focus}`,
  kindDot: "size-2 flex-none rounded-[var(--ds-radius-chip)]",
  fields:
    "grid grid-cols-[repeat(auto-fit,minmax(var(--ds-cn-field-min),1fr))] gap-3",
  field: "flex flex-col gap-1 text-xs text-[var(--cn-color-text-secondary)]",
  control: `min-h-11.5 rounded-[var(--ds-radius-md)] border border-[var(--cn-color-border)] bg-[var(--cn-color-surface)] px-3 text-[length:var(--text-cn-input)] font-[var(--font-weight-regular)] leading-[var(--leading-tight)] text-[var(--cn-color-text)] aria-invalid:border-[var(--cn-color-problem)] ${focus}`,
  amount: `min-h-11.5 rounded-[var(--ds-radius-md)] border border-[var(--cn-color-border)] bg-[var(--cn-color-surface)] px-3 text-[length:var(--text-cn-figure-sm)] font-[var(--font-weight-light)] leading-[var(--leading-tight)] tabular-nums text-[var(--cn-color-text)] aria-invalid:border-[var(--cn-color-problem)] ${focus}`,
  /** Message under a refused field (text in the problem tone, never colour alone: it is words). */
  fieldError:
    "text-xs font-[var(--font-weight-medium)] text-[var(--cn-color-problem)]",
  footer:
    "flex justify-end gap-2 max-md:sticky max-md:bottom-0 max-md:bg-[var(--cn-color-paper)] max-md:pt-1 max-md:[&>button]:flex-1",
  close: `min-h-11 rounded-[var(--ds-radius-md)] border border-[var(--cn-color-border)] bg-[var(--cn-color-surface)] px-4.5 text-sm font-[var(--font-weight-semibold)] leading-[var(--leading-tight)] text-[var(--cn-color-text)] cursor-pointer ${focus}`,
  save: `min-h-11 rounded-[var(--ds-radius-md)] border-0 bg-[var(--cn-color-action)] px-6 text-sm font-[var(--font-weight-semibold)] leading-[var(--leading-tight)] text-[var(--cn-color-on-ink)] cursor-pointer hover:bg-[var(--cn-color-action-hover)] disabled:cursor-not-allowed disabled:opacity-50 ${focus}`,
} as const;

/** Identity dots of the quick entry kinds and the folder tabs. */
export const cnIdentityRecipes = {
  dotNegocio: "bg-[var(--cn-color-negocio)]",
  dotCasa: "bg-[var(--cn-color-casa)]",
  dotAhorro: "bg-[var(--cn-color-ahorro)]",
  dotNeutral: "bg-[var(--cn-color-text-faint)]",
  textNegocio: "text-[var(--cn-color-negocio-label)]",
  textCasa: "text-[var(--cn-color-casa)]",
  textAhorro: "text-[var(--cn-color-ahorro-text)]",
} as const;

/**
 * Month line. Desktop: light track with labels; phones: the compact line of
 * `TableroMovil.dc.html` on ink, marks only, details still one tap away.
 */
export const cnLineRecipes = {
  wrap: "relative z-[2] mt-4.5 max-md:mt-4.5",
  track:
    "relative mx-[var(--ds-cn-line-inset)] h-[calc(var(--ds-cn-line-height)+var(--cn-line-extra-rows,0)*var(--ds-cn-line-row))] max-md:mx-1.5 max-md:h-6.5",
  rail: "absolute inset-x-0 top-7.5 h-1 rounded-full bg-[var(--cn-color-track)] max-md:top-2.75 max-md:bg-[var(--cn-color-ink-raised)]",
  fill: "absolute left-0 top-7.5 h-1 rounded-full bg-[var(--cn-color-ink)] max-md:top-2.75 max-md:bg-[var(--cn-color-on-ink)]",
  hoy: "pointer-events-none absolute top-2 flex -translate-x-1/2 flex-col items-center max-md:top-0",
  hoyLabel:
    "text-[length:var(--text-2xs)] font-[var(--font-weight-bold)] leading-[var(--leading-tight)] text-[var(--cn-color-action)] max-md:sr-only",
  hoyBar:
    "h-[var(--ds-cn-line-hoy)] w-0.5 rounded-sm bg-[var(--cn-color-action)] max-md:h-6.5 max-md:bg-[var(--cn-color-action-on-ink)]",
  tick: "pointer-events-none absolute top-0 -translate-x-1/2 text-[length:var(--text-2xs)] leading-[var(--leading-tight)] text-[var(--cn-color-text-muted-aa)] max-md:hidden",
  mark: `absolute top-5.5 flex translate-x-[calc(-50%+var(--cn-mark-nudge,0)*var(--ds-cn-line-nudge))] flex-col items-center gap-0.75 rounded-[var(--ds-radius-sm)] border-0 bg-transparent px-1 py-0.75 cursor-pointer aria-expanded:bg-[var(--cn-color-selected)] max-md:top-0.75 max-md:aria-expanded:bg-[var(--cn-color-ink-raised)] max-md:before:absolute max-md:before:left-1/2 max-md:before:top-1/2 max-md:before:size-[var(--ds-cn-touch)] max-md:before:-translate-1/2 max-md:before:content-[''] ${focus}`,
  markLabel:
    "mt-[calc(var(--cn-mark-row,0)*var(--ds-cn-line-row))] whitespace-nowrap text-[length:var(--text-2xs)] font-[var(--font-weight-medium)] leading-[var(--leading-tight)] max-md:hidden",
  /** Dot per kind: size, shape, fill and ring, light ground then ink ground. */
  dot: {
    pagado:
      "size-[var(--ds-cn-mark)] rounded-full bg-[var(--cn-color-ink)] shadow-[var(--cn-mark-halo)] max-md:bg-[var(--cn-color-on-ink)] max-md:shadow-[var(--cn-mark-ring-on-ink)]",
    vencido:
      "size-[var(--ds-cn-mark)] rounded-full bg-[var(--cn-color-problem-tint)] shadow-[var(--cn-mark-ring-problem)] max-md:bg-[var(--cn-color-problem-soft)] max-md:shadow-[var(--cn-mark-ring-on-ink-problem)]",
    entrada:
      "size-[var(--ds-cn-mark-sm)] rounded-[var(--ds-radius-chip)] bg-[var(--cn-color-casa)] shadow-[var(--cn-mark-halo)] max-md:size-[var(--ds-cn-mark)] max-md:shadow-[var(--cn-mark-ring-on-ink)]",
    viene:
      "size-[var(--ds-cn-mark-sm)] rounded-full bg-[var(--cn-color-surface)] shadow-[var(--cn-mark-ring-ink)] max-md:bg-[var(--cn-color-ink)] max-md:shadow-[var(--cn-mark-ring-on-ink-light)]",
    cierre:
      "size-[var(--ds-cn-mark-md)] rounded-[var(--ds-radius-chip)] bg-[var(--cn-color-surface)] shadow-[var(--cn-mark-ring-ahorro)] max-md:bg-[var(--cn-color-ink)] max-md:shadow-[var(--cn-mark-ring-on-ink-ahorro)]",
  },
  labelTone: {
    pagado: "text-[var(--cn-color-text-secondary)]",
    vencido: "text-[var(--cn-color-problem)]",
    entrada: "text-[var(--cn-color-casa)]",
    viene: "text-[var(--cn-color-text)]",
    cierre: "text-[var(--cn-color-ahorro-text)]",
  },
  popover:
    "absolute z-[3] top-[calc(var(--ds-cn-line-height)-var(--spacing)*4.5+var(--cn-line-extra-rows,0)*var(--ds-cn-line-row))] left-[clamp(calc(var(--ds-cn-popover-width)/2),var(--cn-pop-left),calc(100%-var(--ds-cn-popover-width)/2))] w-[var(--ds-cn-popover-width)] max-w-[calc(100vw-var(--spacing)*8)] -translate-x-1/2 rounded-[var(--ds-radius-tab)] bg-[var(--cn-color-ink)] px-3.5 py-3 text-[var(--cn-color-on-ink)] shadow-[var(--cn-shadow-overlay)] max-md:top-9 max-md:bg-[var(--cn-color-surface)] max-md:text-[var(--cn-color-text)]",
  popHead: "flex items-baseline justify-between gap-2",
  popDate:
    "text-xs text-[var(--cn-color-on-ink-soft)] max-md:text-[var(--cn-color-text-secondary)]",
  popClose: `inline-flex size-7 max-md:size-[var(--ds-cn-touch)] items-center justify-center rounded-[var(--ds-radius-sm)] border-0 bg-transparent text-base text-[var(--cn-color-on-ink-soft)] cursor-pointer max-md:text-[var(--cn-color-text-secondary)] ${focus}`,
  popTitle:
    "text-[length:var(--text-cn-input)] font-[var(--font-weight-semibold)]",
  popDetail:
    "text-[length:var(--text-cn-eyebrow)] text-[var(--cn-color-on-ink-soft)] max-md:text-[var(--cn-color-text-secondary)]",
  popAction: `mt-2.5 inline-flex min-h-8.5 max-md:min-h-[var(--ds-cn-touch)] items-center rounded-[var(--ds-radius-icon)] bg-[var(--cn-color-surface)] px-3 text-[length:var(--text-cn-eyebrow)] font-[var(--font-weight-semibold)] text-[var(--cn-color-text)] no-underline max-md:bg-[var(--cn-color-action)] max-md:text-[var(--cn-color-on-ink)] ${focus}`,
} as const;

/** Folder tabs in three groups. */
export const cnTabRecipes = {
  nav: "mt-3.5 overflow-x-auto max-md:-mx-5 max-md:px-3",
  row: "flex w-max gap-0.5",
  separator:
    "mx-2 h-5.5 w-px self-center bg-[var(--cn-color-border)] max-md:bg-[var(--cn-color-ink-raised)]",
  tab: `inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-t-[var(--ds-radius-tab)] px-5 text-sm font-[var(--font-weight-medium)] text-[var(--cn-color-text-muted-aa)] no-underline transition-colors duration-[var(--ds-duration-fast)] hover:text-[var(--cn-color-text)] max-md:min-h-11 max-md:px-4 max-md:text-[var(--cn-color-on-ink-soft)] max-md:hover:text-[var(--cn-color-on-ink)] aria-[current=page]:bg-[var(--cn-color-paper)] aria-[current=page]:font-[var(--font-weight-semibold)] aria-[current=page]:text-[var(--cn-color-text)] ${focus} focus-visible:outline-offset-[-2px]`,
  dot: "size-[var(--ds-cn-swatch)] flex-none rounded-[var(--ds-radius-chip)]",
  /** The Negocio dot is ink; on the phone's ink header it needs a light edge to show. */
  dotOnInk: "max-md:shadow-[var(--cn-mark-ring-on-ink-light)]",
} as const;

/** The paper sheet under the folder tabs. */
export const cnPaperRecipes = {
  sheet:
    "flex flex-col gap-5.5 rounded-b-[var(--ds-radius-xl)] border border-t-0 border-[var(--cn-color-border)] bg-[var(--cn-color-paper)] p-7 max-md:rounded-none max-md:border-0 max-md:px-4 max-md:py-4.5 max-md:gap-3.5",
  empty: "min-h-[var(--ds-chart-height-empty)]",
} as const;

/**
 * Whole-view states of a tab: nothing configured yet, no access, a failed
 * load, and the loading skeleton (same footprint as the header and sheet so
 * nothing jumps when the data arrives).
 */
export const cnStateRecipes = {
  card: "flex flex-col items-start gap-3 rounded-[var(--ds-radius-card)] bg-[var(--cn-color-surface)] px-6 py-5.5 max-md:px-4 max-md:py-4",
  title: cnTypeRecipes.section,
  text: "m-0 max-w-[var(--ds-cn-content-max)] text-sm leading-[var(--leading-normal)] text-[var(--cn-color-text-secondary)]",
  action: `inline-flex min-h-11 items-center gap-2 rounded-[var(--ds-radius-md)] border-0 bg-[var(--cn-color-action)] px-5 text-sm font-[var(--font-weight-semibold)] leading-[var(--leading-tight)] text-[var(--cn-color-on-ink)] no-underline cursor-pointer hover:bg-[var(--cn-color-action-hover)] ${focus}`,
  quiet:
    "text-[length:var(--text-cn-eyebrow)] text-[var(--cn-color-text-secondary)]",
  /** Bottom room of a header that has no month line or tabs (no access, error). */
  headerSpacer: "pb-6",
  /** Placeholder block of the skeleton; motion respects reduced-motion. */
  bone: "rounded-[var(--ds-radius-md)] bg-[var(--cn-color-track)] motion-safe:animate-pulse",
  boneTitle: "mt-2 h-10 w-[var(--ds-cn-popover-narrow)] max-w-full",
  boneLine: "mt-6 mb-6 h-1 w-full",
  boneCard:
    "min-h-[var(--ds-chart-height-empty)] flex-[1_1_var(--ds-cn-money-min)] rounded-[var(--ds-radius-card)] bg-[var(--cn-color-surface)] motion-safe:animate-pulse",
} as const;

/** Notices of spec §5: attention (amber) and problem (red), beside what they affect. */
export const cnNoticeRecipes = {
  base: "inline-flex items-start gap-2 rounded-[var(--ds-radius-md)] px-3 py-2 text-[length:var(--text-cn-eyebrow)] leading-[var(--leading-normal)]",
  atencion:
    "bg-[var(--cn-color-attention-surface)] text-[var(--cn-color-attention-text)]",
  problema:
    "bg-[var(--cn-color-problem-surface)] text-[var(--cn-color-problem-text)]",
  icon: "mt-px size-4 flex-none",
  action: `ml-1 font-[var(--font-weight-semibold)] text-current underline underline-offset-2 ${focus}`,
} as const;

/** Tablero pieces (`Main.dc.html`). */
export const cnTableroRecipes = {
  row: "flex flex-wrap items-stretch gap-5.5 max-md:order-3 max-md:gap-3.5",
  card: "min-w-0 rounded-[var(--ds-radius-card)] bg-[var(--cn-color-surface)] px-6 py-5.5 max-md:px-4 max-md:py-4",
  sectionTitle: cnTypeRecipes.section,

  /* Por dónde pasó la plata */
  path: "flex flex-[999_1_var(--ds-cn-path-min)] flex-col gap-1.5",
  pathTitle: `${cnTypeRecipes.section} mb-2.5`,
  pathStep:
    "grid grid-cols-[var(--ds-cn-path-label)_minmax(0,1fr)] items-start gap-4 max-md:grid-cols-1 max-md:gap-2",
  pathHead: "flex items-baseline gap-2.5 pt-0.5",
  pathNumber:
    "inline-flex size-[var(--ds-cn-step)] flex-none items-center justify-center rounded-full bg-[var(--cn-color-ink)] text-[length:var(--text-cn-eyebrow)] font-[var(--font-weight-bold)] text-[var(--cn-color-on-ink)]",
  pathStepTitle:
    "text-[length:var(--text-cn-input)] font-[var(--font-weight-semibold)]",
  pathTotal: cnTypeRecipes.figureSm,
  pathNote: "text-xs text-[var(--cn-color-text-secondary)]",
  pathNoteProblem: "text-xs text-[var(--cn-color-problem)]",
  pathBar: "flex h-[var(--ds-cn-path-bar)] gap-0.75",
  pathSegment: "min-w-1 flex-shrink basis-0 rounded-md",
  pathCaptions: "mt-1.5 flex gap-0.75 max-md:hidden",
  pathCaption: "min-w-1 flex-shrink basis-0 overflow-visible whitespace-nowrap",
  pathCaptionLabel: "block text-xs font-[var(--font-weight-semibold)]",
  pathCaptionValue: "block text-xs text-[var(--cn-color-text-secondary)]",
  pathArrowRow:
    "grid grid-cols-[var(--ds-cn-path-label)_minmax(0,1fr)] gap-4 max-md:grid-cols-1",
  pathArrowTrack: "relative h-6.5",
  pathArrow: "absolute top-0 -translate-x-1/2 text-lg leading-6.5",
  pathArrowFaint: "text-[var(--cn-color-text-faint)]",
  pathArrowCasa: "text-[var(--cn-color-casa)]",
  swatch: {
    ink: "bg-[var(--cn-color-ink)]",
    "ink-soft": "bg-[var(--cn-color-text-secondary)]",
    "ink-faint": "bg-[var(--cn-color-text-faint)]",
    "ink-line": "bg-[var(--cn-color-border-dashed)]",
    track: "bg-[var(--cn-color-track)]",
    casa: "bg-[var(--cn-color-casa)]",
    "casa-soft": "bg-[var(--cn-color-casa-soft)]",
    ahorro: "bg-[var(--cn-color-ahorro)]",
  },
  tone: {
    ink: "text-[var(--cn-color-text)]",
    casa: "text-[var(--cn-color-casa)]",
    ahorro: "text-[var(--cn-color-ahorro-text)]",
    problem: "text-[var(--cn-color-problem)]",
  },

  /* Calendario compacto */
  calendar:
    "relative flex-[0_0_var(--ds-cn-cal-width)] px-5.5 py-5 max-md:flex-[1_1_100%]",
  calendarHead: "mb-2.5 flex items-baseline justify-between",
  calendarLegend: "flex gap-2.5",
  legendDot: "size-[var(--ds-cn-dot-md)] rounded-full",
  legendSquare: "size-[var(--ds-cn-dot-md)] rounded-xs",
  calendarGrid:
    "relative grid grid-cols-[repeat(7,minmax(0,var(--ds-cn-cal-cell)))] gap-x-[var(--ds-cn-cal-gap-x)] gap-y-[var(--ds-cn-cal-gap-y)] max-md:gap-x-0 max-md:justify-between",
  weekday:
    "h-[var(--ds-cn-cal-head)] text-center text-[length:var(--text-2xs)] font-[var(--font-weight-semibold)] text-[var(--cn-color-text-muted-aa)]",
  cell: `flex aspect-square w-full max-w-[var(--ds-cn-cal-cell)] flex-col items-center justify-center gap-0.75 rounded-full border-0 bg-transparent p-0 text-[var(--cn-color-text)] enabled:cursor-pointer disabled:cursor-default aria-expanded:bg-[var(--cn-color-selected)] aria-expanded:shadow-[var(--cn-shadow-selected)] ${focus}`,
  cellPast: "text-[var(--cn-color-text-muted-aa)]",
  cellToday:
    "bg-[var(--cn-color-action)] text-[var(--cn-color-on-ink)] aria-expanded:bg-[var(--cn-color-action)] aria-expanded:shadow-none",
  cellNumber:
    "text-[length:var(--text-cn-eyebrow)] font-[var(--font-weight-medium)] leading-none",
  cellNumberToday: "font-[var(--font-weight-bold)]",
  cellDots: "flex h-[var(--ds-cn-dot)] gap-0.5",
  cellDot: "size-[var(--ds-cn-dot)] rounded-full",
  cellSquare: "size-[var(--ds-cn-dot)] rounded-xs",
  cellDotOnToday: "bg-[var(--cn-color-on-ink)]",
  eventDot: {
    cobro: "bg-[var(--cn-color-ink)]",
    casa: "bg-[var(--cn-color-casa)]",
    falta: "bg-[var(--cn-color-problem)]",
    ahorro: "bg-[var(--cn-color-ahorro)]",
  },
  eventDotOnInk: {
    cobro: "bg-[var(--cn-color-on-ink-soft)]",
    casa: "bg-[var(--cn-color-casa)]",
    falta: "bg-[var(--cn-color-problem)]",
    ahorro: "bg-[var(--cn-color-ahorro)]",
  },
  dayPopover:
    "absolute z-[2] flex w-[var(--ds-cn-popover-narrow)] max-w-full flex-col gap-2 rounded-[var(--ds-radius-tab)] bg-[var(--cn-color-ink)] px-3.5 py-3 text-[var(--cn-color-on-ink)] shadow-[var(--cn-shadow-overlay)]",
  dayPopHead: "flex items-center justify-between",
  dayPopDate:
    "text-[length:var(--text-cn-eyebrow)] font-[var(--font-weight-semibold)]",
  dayPopClose: `inline-flex size-7 max-md:size-[var(--ds-cn-touch)] items-center justify-center rounded-[var(--ds-radius-sm)] border-0 bg-transparent text-base text-[var(--cn-color-on-ink-soft)] cursor-pointer ${focus}`,
  dayPopItem: "flex items-baseline gap-2",
  dayPopDot: "size-[var(--ds-cn-dot-md)] flex-none rounded-full",
  dayPopSquare: "size-[var(--ds-cn-dot-md)] flex-none rounded-xs",
  dayPopText: "flex-1 text-[length:var(--text-cn-eyebrow)] leading-snug",
  dayPopAction: `flex-none text-xs font-[var(--font-weight-semibold)] text-[var(--cn-color-on-ink)] underline max-md:inline-flex max-md:min-h-[var(--ds-cn-touch)] max-md:items-center ${focus}`,

  /* Las cuentas del mes */
  equations:
    "flex flex-col gap-4.5 max-md:order-1 max-md:gap-3.5 max-md:bg-transparent max-md:p-0",
  equationsTitle: `${cnTypeRecipes.section} max-md:sr-only`,
  equationRow: "flex flex-wrap items-center gap-x-3 gap-y-2.5 max-md:hidden",
  equationName: `${cnTypeRecipes.eyebrow} w-[var(--ds-cn-equation-name)]`,
  operator:
    "text-[length:var(--text-cn-figure-lg)] font-[var(--font-weight-light)] text-[var(--cn-color-text-faint-aa)]",
  term: "inline-flex flex-col rounded-[var(--ds-radius-tab)] bg-[var(--cn-color-well)] px-3.5 py-2",
  termResult: "bg-[var(--cn-color-ink)]",
  termLabel: "text-xs text-[var(--cn-color-text-secondary)]",
  termLabelResult: "text-xs text-[var(--cn-color-on-ink-soft)]",
  termValue: `${cnTypeRecipes.figureMd} text-[var(--cn-color-text)]`,
  termValueResult:
    "text-[length:var(--text-cn-section)] font-[var(--font-weight-regular)] tabular-nums text-[var(--cn-color-on-ink)]",
  equationNotice:
    "-mt-1.5 ml-[calc(var(--ds-cn-equation-name)+var(--spacing)*3)] max-md:m-0",
  /* Phone: one card per row, the canvas' «cuentas» list. */
  equationCard:
    "flex flex-col rounded-[var(--ds-radius-panel)] bg-[var(--cn-color-surface)] p-4 md:hidden",
  equationCardName: `${cnTypeRecipes.eyebrow} mb-2 text-[length:var(--text-xs)]`,
  equationLine: "flex items-baseline justify-between py-1.5",
  equationLineLabel: "text-sm text-[var(--cn-color-text-secondary)]",
  equationLineValue: "text-[length:var(--text-cn-input)] tabular-nums",
  equationLineResult: cnTypeRecipes.figureMd,
  equationCardNotice: "mt-2",

  /* Dónde está la plata */
  money: "flex flex-[1_1_var(--ds-cn-money-min)] flex-col gap-4",
  moneyHead: "flex flex-wrap items-baseline justify-between gap-2",
  moneyTotal: cnTypeRecipes.figureXl,
  moneyBar: "flex h-4.5 gap-0.75 overflow-hidden rounded-full",
  moneySegment: "h-4.5 flex-shrink basis-0",
  moneyGrid:
    "grid grid-cols-[repeat(auto-fit,minmax(var(--ds-cn-account-min),1fr))] gap-3",
  account: "flex items-start gap-2.5",
  accountSwatch: "mt-1.25 size-2.5 flex-none rounded-[var(--ds-radius-chip)]",
  accountName:
    "text-[length:var(--text-cn-eyebrow)] text-[var(--cn-color-text-secondary)]",
  accountBalance: cnTypeRecipes.figureXsMedium,
  accountStatus: {
    neutral: "text-xs text-[var(--cn-color-text-secondary)]",
    ok: "text-xs text-[var(--cn-color-ok)]",
    atencion: "text-xs text-[var(--cn-color-attention-text)]",
    problema: "text-xs text-[var(--cn-color-problem)]",
  },

  /* En la calle */
  street:
    "flex min-w-0 flex-[1_1_var(--ds-cn-street-min)] flex-col justify-between gap-3 rounded-[var(--ds-radius-card)] border-2 border-dashed border-[var(--cn-color-border-dashed)] bg-transparent px-6 py-5.5 max-md:px-4 max-md:py-4",
  streetAmount: cnTypeRecipes.figureXl,
  streetCount:
    "text-[length:var(--text-cn-eyebrow)] text-[var(--cn-color-text-secondary)]",
  streetLink: `flex items-center justify-between gap-2 rounded-[var(--ds-radius-md)] bg-[var(--cn-color-well)] px-3 py-2.5 text-[length:var(--text-cn-eyebrow)] font-[var(--font-weight-semibold)] text-[var(--cn-color-text)] no-underline hover:bg-[var(--cn-color-track)] ${focus}`,

  /* Sobres */
  /* Phones follow `TableroMovil.dc.html`: next action, equations, envelopes, then the rest. */
  envelopes: "flex flex-col gap-3.5 max-md:order-2",
  envelopesHead: "flex flex-wrap items-baseline justify-between gap-2",
  envelopesSummary:
    "text-[length:var(--text-cn-eyebrow)] text-[var(--cn-color-text-muted-aa)] max-md:hidden",
  envelopesGrid:
    "grid grid-cols-[repeat(auto-fit,minmax(var(--ds-cn-envelope-min),1fr))] gap-3.5 max-md:-mx-4 max-md:flex max-md:gap-2.5 max-md:overflow-x-auto max-md:px-4",
  envelope:
    "relative overflow-hidden rounded-[var(--ds-radius-lg)] bg-[var(--cn-color-surface)] px-4.5 pb-4 pt-7.5 max-md:w-[var(--ds-cn-envelope-mobile)] max-md:flex-none max-md:p-3.5",
  envelopeRing: {
    ok: "shadow-[var(--cn-ring-soft)]",
    cerca: "shadow-[var(--cn-ring-attention)]",
    pasado: "shadow-[var(--cn-ring-problem)]",
  },
  envelopeFlap:
    "absolute left-0 top-0 h-[var(--ds-cn-flap)] w-full max-md:hidden",
  envelopeFlapFill: {
    ok: "fill-[var(--cn-color-flap)]",
    cerca: "fill-[var(--cn-color-attention-tint)]",
    pasado: "fill-[var(--cn-color-problem-tint)]",
  },
  envelopeName: "relative text-sm font-[var(--font-weight-semibold)]",
  envelopeLeft: `${cnTypeRecipes.figureLg} mt-1.5 max-md:text-[length:var(--text-cn-figure-sm)]`,
  envelopeLeftOver: "text-[var(--cn-color-problem)]",
  envelopeSub: "text-xs text-[var(--cn-color-text-muted-aa)] max-md:sr-only",
  envelopeTrack:
    "mt-2.5 h-1.5 max-md:mt-2 overflow-hidden rounded-full bg-[var(--cn-color-track)]",
  envelopeFill: {
    ok: "h-1.5 bg-[var(--cn-color-ink)]",
    cerca: "h-1.5 bg-[var(--cn-color-attention)]",
    pasado: "h-1.5 bg-[var(--cn-color-problem)]",
  },

  /* Phone: the first thing to do */
  next: `flex items-center gap-3 rounded-[var(--ds-radius-panel)] bg-[var(--cn-color-surface)] p-3.5 text-[var(--cn-color-text)] no-underline shadow-[var(--cn-shadow-panel-active)] md:hidden ${focus}`,
  nextBadge:
    "inline-flex size-7.5 flex-none items-center justify-center rounded-full bg-[var(--cn-color-action)] text-[length:var(--text-cn-eyebrow)] font-[var(--font-weight-bold)] text-[var(--cn-color-on-ink)]",
  nextBody: "flex-1",
  nextTitle:
    "block text-[length:var(--text-cn-input)] font-[var(--font-weight-semibold)]",
  nextDetail: "block text-xs text-[var(--cn-color-link)]",
  nextMore:
    "text-xs font-[var(--font-weight-semibold)] text-[var(--cn-color-text-secondary)]",

  /* pulido tablero */
  /* Money path legend: assistive text on desktop, the visible captions on phones. */
  pathLegend:
    "sr-only max-md:not-sr-only max-md:m-0 max-md:flex max-md:list-none max-md:flex-wrap max-md:gap-x-3.5 max-md:gap-y-1 max-md:p-0 max-md:text-xs",
  pathLegendItem:
    "inline-flex items-center gap-1.5 font-[var(--font-weight-semibold)]",
  pathLegendSwatch: "size-2.5 flex-none rounded-[var(--ds-radius-chip)]",
  /* «Dónde está la plata» with no positive balance: the bar keeps its place as a track. */
  moneyBarEmpty: "bg-[var(--cn-color-track)]",
  /* Phone equation card: Negocio in the soft ink of TableroMovil. */
  equationCardNameNegocio: "text-[var(--cn-color-text-secondary)]",
} as const;

/** Resumen pieces (`Resumen.dc.html`). */
export const cnResumenRecipes = {
  card: "flex min-w-0 flex-col gap-3.5 rounded-[var(--ds-radius-card)] bg-[var(--cn-color-surface)] px-6 py-5.5 max-md:px-4 max-md:py-4",
  head: "flex flex-wrap items-center justify-between gap-3",
  title: cnTypeRecipes.section,
  legend:
    "flex flex-wrap gap-4 text-[length:var(--text-cn-eyebrow)] text-[var(--cn-color-text-secondary)] max-md:gap-x-3 max-md:gap-y-1.5",
  legendItem: "inline-flex items-center gap-1.5",
  legendLine: "h-0.75 w-4 rounded-full bg-[var(--cn-color-ink)]",
  legendDashed:
    "h-0 w-4 border-t-2 border-dashed border-[var(--cn-color-ahorro)]",
  legendSquare: "size-2.5 rounded-[var(--ds-radius-chip)]",
  legendFuture:
    "size-2.5 rounded-[var(--ds-radius-chip)] bg-[var(--cn-color-border-soft)] shadow-[inset_0_0_0_1px_var(--cn-color-text-faint)]",
  swatch: {
    ink: "bg-[var(--cn-color-ink)]",
    "ink-soft": "bg-[var(--cn-color-text-secondary)]",
    "ink-faint": "bg-[var(--cn-color-text-faint)]",
    casa: "bg-[var(--cn-color-casa)]",
    alert: "bg-[var(--cn-color-problem-soft)]",
    attention: "bg-[var(--cn-color-attention)]",
    problem: "bg-[var(--cn-color-problem)]",
  },
  empty:
    "flex min-h-[var(--ds-chart-height-empty)] items-center justify-center rounded-[var(--ds-radius-md)] bg-[var(--cn-color-well)] text-sm text-[var(--cn-color-text-secondary)]",

  kpis: "flex flex-wrap gap-3",
  kpi: "flex flex-[1_1_var(--ds-cn-street-min)] flex-col rounded-[var(--ds-radius-md)] bg-[var(--cn-color-well)] px-4 py-3",
  kpiLabel: "text-xs text-[var(--cn-color-text-secondary)]",
  kpiValue: `${cnTypeRecipes.figureLg} max-md:text-[length:var(--text-cn-figure-sm)]`,
  kpiSub: "text-xs text-[var(--cn-color-text-secondary)]",

  row: "flex flex-wrap items-stretch gap-5.5 max-md:gap-3.5",
  tramos: "flex-[2_1_var(--ds-cn-money-min)]",
  tramoBar:
    "flex h-4 gap-0.75 overflow-hidden rounded-full bg-[var(--cn-color-track)]",
  tramoSegment: "h-4 min-w-1 flex-shrink basis-0",
  tramoList: "m-0 flex list-none flex-col p-0",
  tramoRow: "flex items-center gap-3 py-1",
  /** A bucket row with loans opens its detail: the whole row is the button. */
  tramoButton: `-mx-2 flex w-[calc(100%+var(--spacing)*4)] items-center gap-3 rounded-[var(--ds-radius-md)] border-0 bg-transparent px-2 py-1 text-left text-[var(--cn-color-text)] cursor-pointer hover:bg-[var(--cn-color-well)] ${focus}`,
  tramoMore: "size-4 flex-none text-[var(--cn-color-text-secondary)]",
  detalleHead: "flex items-start justify-between gap-3",
  detalleClose: `inline-flex size-10 flex-none items-center justify-center rounded-full border-0 bg-[var(--cn-color-well)] text-[var(--cn-color-text)] cursor-pointer ${focus}`,
  detalleSort: "inline-flex rounded-full bg-[var(--cn-color-track)] p-0.75",
  detalleSortOption: `inline-flex min-h-10 items-center rounded-full border-0 bg-transparent px-3.5 text-[length:var(--text-cn-eyebrow)] font-[var(--font-weight-semibold)] text-[var(--cn-color-text-secondary)] cursor-pointer aria-pressed:bg-[var(--cn-color-surface)] aria-pressed:text-[var(--cn-color-text)] ${focus}`,
  detalleList: "m-0 flex list-none flex-col p-0",
  detalleItem: `grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-0.5 border-t border-[var(--cn-color-border-soft)] px-1 py-2.5 text-[var(--cn-color-text)] no-underline hover:bg-[var(--cn-color-well)] ${focus}`,
  detalleCliente: "truncate text-sm font-[var(--font-weight-semibold)]",
  detalleSub:
    "truncate text-[length:var(--text-cn-eyebrow)] text-[var(--cn-color-text-secondary)]",
  detalleSaldo: "text-right text-[length:var(--text-cn-input)] tabular-nums",
  detalleVencido:
    "text-right text-[length:var(--text-cn-eyebrow)] tabular-nums text-[var(--cn-color-problem)]",
  tramoSwatch: "size-2.5 flex-none rounded-[var(--ds-radius-chip)]",
  tramoLabel: "flex-1 text-sm",
  tramoCount:
    "text-[length:var(--text-cn-eyebrow)] text-[var(--cn-color-text-secondary)]",
  tramoValue: "w-24 text-right text-[length:var(--text-cn-input)] tabular-nums",
  tramoTotal:
    "flex items-baseline justify-between border-t border-[var(--cn-color-border-soft)] pt-2 text-[length:var(--text-cn-eyebrow)] text-[var(--cn-color-text-secondary)]",

  months: "flex flex-col gap-3",
  /* ECharts tooltip body (HTML string built in components/casa-negocio/resumen/opciones.ts). */
  tooltipTitle: "mb-1 opacity-75",
  tooltipRow: "flex justify-between gap-4",
  tooltipNote: "mt-1 opacity-75",
  monthsHead: "flex flex-wrap items-center justify-between gap-3",
  range: "inline-flex rounded-full bg-[var(--cn-color-track)] p-0.75",
  rangeOption: `inline-flex min-h-11 items-center rounded-full px-3.5 text-[length:var(--text-cn-eyebrow)] font-[var(--font-weight-semibold)] text-[var(--cn-color-text-secondary)] no-underline aria-[current=true]:bg-[var(--cn-color-surface)] aria-[current=true]:text-[var(--cn-color-text)] ${focus}`,
  monthsTrack: `overflow-x-auto pb-1.5 motion-safe:scroll-smooth max-md:-mx-4 max-md:px-4 ${focus}`,
  monthsList: "m-0 flex w-max list-none gap-3 p-0",
  /* Base box + one of the two grounds, never both (Tailwind picks by CSS order, not class order). */
  month:
    "flex w-[var(--ds-cn-month-card)] flex-none flex-col gap-2.5 rounded-[var(--ds-radius-lg)] p-4",
  monthPast: "bg-[var(--cn-color-surface)] text-[var(--cn-color-text)]",
  monthActual: "bg-[var(--cn-color-ink)] text-[var(--cn-color-on-ink)]",
  monthName: `${cnTypeRecipes.eyebrow} opacity-75`,
  monthLabel: "text-[length:var(--text-2xs)] opacity-70",
  monthFigure: cnTypeRecipes.figureLg,
  monthGrid: "grid grid-cols-2 gap-1.5 text-xs",
  monthValue: "font-[var(--font-weight-semibold)] tabular-nums",
  monthGain: "text-[var(--cn-color-casa)]",
  monthGainOnInk: "text-[var(--cn-color-casa-soft)]",
  monthLoss: "text-[var(--cn-color-problem)]",
  monthLossOnInk: "text-[var(--cn-color-problem-ring)]",
  monthMuted: "opacity-60",
} as const;

/* pulido tablero */
/**
 * Loading skeleton of the module frame: the same boxes as the header (title
 * row, month line, folder tabs) and the Tablero sheet, so nothing moves when
 * the month arrives. Bones are quiet tracks; motion respects reduced motion.
 */
export const cnSkeletonRecipes = {
  titleRow: "mt-1 flex items-center gap-2.5 max-md:mt-2.5",
  title:
    "h-[calc(var(--text-cn-display)*var(--leading-display))] w-[var(--ds-cn-popover-width)] max-w-full rounded-[var(--ds-radius-md)] bg-[var(--cn-color-track)] motion-safe:animate-pulse max-md:h-[calc(var(--text-cn-display-sm)*var(--leading-display))] max-md:bg-[var(--cn-color-ink-raised)]",
  arrow:
    "size-9 flex-none rounded-full bg-[var(--cn-color-track)] max-md:size-[var(--ds-cn-touch)] max-md:bg-[var(--cn-color-ink-raised)]",
  line: "relative mx-[var(--ds-cn-line-inset)] mt-4.5 h-[var(--ds-cn-line-height)] max-md:mx-1.5 max-md:h-6.5",
  rail: "absolute inset-x-0 top-7.5 h-1 rounded-full bg-[var(--cn-color-track)] max-md:top-2.75 max-md:bg-[var(--cn-color-ink-raised)]",
  tabs: "mt-3.5 flex gap-0.5 overflow-hidden max-md:-mx-5 max-md:px-3",
  tab: "inline-flex min-h-12 items-center whitespace-nowrap px-5 text-sm font-[var(--font-weight-medium)] text-[var(--cn-color-text-muted-aa)] max-md:min-h-11 max-md:px-4 max-md:text-[var(--cn-color-on-ink-soft)]",
  separator:
    "mx-2 h-5.5 w-px self-center bg-[var(--cn-color-border)] max-md:bg-[var(--cn-color-ink-raised)]",
  /* Cards of the sheet, sized like the Tablero's so the first paint does not jump. */
  path: "min-h-[var(--ds-cn-skeleton-path)] flex-[999_1_var(--ds-cn-path-min)] rounded-[var(--ds-radius-card)] bg-[var(--cn-color-surface)] motion-safe:animate-pulse max-md:order-3",
  calendar:
    "min-h-[var(--ds-cn-skeleton-path)] flex-[0_0_var(--ds-cn-cal-width)] rounded-[var(--ds-radius-card)] bg-[var(--cn-color-surface)] motion-safe:animate-pulse max-md:hidden",
  equations:
    "min-h-[var(--ds-cn-skeleton-equations)] rounded-[var(--ds-radius-card)] bg-[var(--cn-color-surface)] motion-safe:animate-pulse",
  money:
    "min-h-[var(--ds-chart-height-empty)] flex-[1_1_var(--ds-cn-money-min)] rounded-[var(--ds-radius-card)] bg-[var(--cn-color-surface)] motion-safe:animate-pulse",
  street:
    "min-h-[var(--ds-chart-height-empty)] flex-[1_1_var(--ds-cn-street-min)] rounded-[var(--ds-radius-card)] border-2 border-dashed border-[var(--cn-color-border-dashed)] max-md:hidden",
} as const;

/* pulido tablero */
/** «Saltar al contenido»: hidden until focused, the first stop of the keyboard on every tab. */
export const cnSkipLinkRecipes = {
  link: `sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-[var(--ds-radius-md)] focus:bg-[var(--cn-color-ink)] focus:px-4 focus:text-sm focus:font-[var(--font-weight-semibold)] focus:text-[var(--cn-color-on-ink)] focus:no-underline ${focus}`,
} as const;
