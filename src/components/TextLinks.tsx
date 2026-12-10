import * as React from 'react';

export type TextLink = {
  label: string;
  href?: string;
  onClick?: () => void;
};

// A row of lowercase, lightly underlined links separated by dots,
// e.g. "email · github · linkedin".
export default function TextLinks({ links, className = '' }: { links: TextLink[]; className?: string }) {
  const linkClass = 'text-link';
  return (
    <div className={`text-links ${className}`.trim()}>
      {links.map((link, index) => (
        <React.Fragment key={link.label}>
          {index > 0 && <span className="text-links__sep" aria-hidden="true">·</span>}
          {link.href ? (
            <a className={linkClass} href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label}
            </a>
          ) : (
            <button className={linkClass} type="button" onClick={link.onClick}>
              {link.label}
            </button>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
