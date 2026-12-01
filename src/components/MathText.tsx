import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/contrib/mhchem';

interface MathTextProps {
  content: string;
  inline?: boolean;
  className?: string;
}

const REMARK_PLUGINS = [remarkMath];
const REHYPE_PLUGINS = [[rehypeKatex, { strict: 'ignore', throwOnError: false }] as const];

/**
 * Merender Markdown + rumus KaTeX (+ mhchem) secara aman tanpa rehype-raw
 * dan tanpa dangerouslySetInnerHTML.
 */
export const MathText = React.memo(function MathText({
  content,
  inline = false,
  className = '',
}: MathTextProps) {
  if (!content) return null;

  if (inline) {
    return (
      <span className={`math-inline min-w-0 max-w-full break-words ${className}`}>
        <ReactMarkdown
          remarkPlugins={REMARK_PLUGINS}
          // @ts-expect-error rehype-katex tuple plugin typing
          rehypePlugins={REHYPE_PLUGINS}
          components={{
            p: ({ children }) => <>{children}</>,
            a: ({ children }) => <span className="underline">{children}</span>,
          }}
        >
          {content}
        </ReactMarkdown>
      </span>
    );
  }

  return (
    <div className={`prose-editorial min-w-0 max-w-full break-words ${className}`}>
      <ReactMarkdown
        remarkPlugins={REMARK_PLUGINS}
        // @ts-expect-error rehype-katex tuple plugin typing
        rehypePlugins={REHYPE_PLUGINS}
        components={{
          a: ({ href, children }) => (
            <a
              href={href && /^https?:\/\//.test(href) ? href : '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--primary)] underline underline-offset-2"
            >
              {children}
            </a>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
});

export const FormulaBlock = React.memo(function FormulaBlock({
  label,
  tex,
}: {
  label: string;
  tex: string;
}) {
  return (
    <div className="min-w-0 max-w-full rounded-lg border border-[var(--border)] bg-[var(--card)] px-3.5 py-3 sm:px-4">
      <div className="mb-1.5 text-xs font-semibold tracking-wide text-[var(--muted)] uppercase">
        {label}
      </div>
      <div className="max-w-full overflow-x-auto py-1 text-[var(--foreground)]">
        <MathText content={`$$\n${tex}\n$$`} />
      </div>
    </div>
  );
});
