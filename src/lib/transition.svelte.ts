// Which project is opening or closing right now. Only that project's row on the home
// page carries a view-transition-name, so the other rows don't jump on top of the
// folding sheet. Set by onNavigate in +layout.svelte.
export const pageTransition = $state({ slug: null as string | null });
