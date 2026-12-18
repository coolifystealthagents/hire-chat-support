'use client';

type TocItem = { id: string; label: string };

export function MobileToc({ items }: { items: TocItem[] }) {
  return (
    <details className="mobile-toc" aria-label="Article contents">
      <summary className="mobile-toc-toggle">
        <span>On this page</span>
        <span aria-hidden="true">Menu</span>
      </summary>
      <nav id="mobile-toc-list" aria-label="Table of contents">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(event) => {
              const details = event.currentTarget.closest('details') as HTMLDetailsElement | null;
              if (details) window.setTimeout(() => { details.open = false; }, 0);
            }}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </details>
  );
}
