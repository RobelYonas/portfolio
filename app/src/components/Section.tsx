import type { ReactNode } from 'react';

export function Section({ id, title, count, children }: { id: string; title: string; count?: number; children: ReactNode }) {
  return (
    <section id={id} className="section wrap" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="section-title">
        {title}
        {count !== undefined && <sup>{count}</sup>}
      </h2>
      {children}
    </section>
  );
}

// A stageshow illustration: screen readers get the description, not the faux UI inside
export function Figure({ label, caption, children }: { label: string; caption?: string; children: ReactNode }) {
  return (
    <figure className="figure">
      <div role="img" aria-label={label}>
        <div aria-hidden="true">{children}</div>
      </div>
      {caption && <figcaption className="figure-caption">{caption}</figcaption>}
    </figure>
  );
}

type EntryProps = {
  id?: string;
  when: string;
  where?: string;
  title: string;
  subtitle: string;
  link?: { href: string; label: string };
  children: ReactNode;
};

export function Entry({ id, when, where, title, subtitle, link, children }: EntryProps) {
  return (
    <article id={id} className="entry">
      <p className="entry-when">
        {when}
        {where && (
          <>
            <br />
            {where}
          </>
        )}
      </p>
      <div>
        <h3 className="entry-title">{title}</h3>
        <p className="entry-sub">{subtitle}</p>
        <div className="entry-body">
          {children}
          {link && (
            <p>
              <a href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
