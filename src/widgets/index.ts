// Ukázky se načítají líně: kód (a knihovna Plot) se stáhne jen na stránkách, kde je ukázka použita.
const widgety: Record<string, () => Promise<unknown>> = {
  'pavucinovy-diagram': () => import('./pavucinovy-diagram'),
  'bifurkacni-diagram': () => import('./bifurkacni-diagram'),
  'mandelbrot-julia': () => import('./mandelbrot-julia'),
  'leslieho-model': () => import('./leslieho-model'),
  'euler-logisticka': () => import('./euler-logisticka'),
};

for (const [tag, nacti] of Object.entries(widgety)) {
  if (document.querySelector(tag)) nacti();
}

// Při tisku rozbalit řešení úloh.
window.addEventListener('beforeprint', () => {
  document.querySelectorAll<HTMLDetailsElement>('details.reseni').forEach((d) => (d.open = true));
});
