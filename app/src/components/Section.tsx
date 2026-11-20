import type { ReactNode } from 'react';

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="section wrap" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="section-title">
        {title}
      </h2>
      <div>{children}</div>
    </section>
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
