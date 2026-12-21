import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function MarkdownRenderer({ content }: { content: string }) {
  return (
    <div className="space-y-4 leading-7 text-slate-200">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 className="mt-8 mb-4 text-2xl font-bold tracking-tight text-white">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="mt-8 mb-3 flex items-center gap-2 border-b border-slate-800 pb-2 text-xl font-semibold text-sky-200">
              <span className="h-4 w-1 rounded-full bg-sky-400" />
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-6 mb-2 text-lg font-semibold text-slate-100">
              {children}
            </h3>
          ),
          p: ({ children }) => <p className="text-slate-300">{children}</p>,
          ul: ({ children }) => (
            <ul className="list-disc space-y-1.5 pl-6 text-slate-300">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal space-y-1.5 pl-6 text-slate-300">{children}</ol>
          ),
          li: ({ children }) => <li className="leading-7">{children}</li>,
          blockquote: ({ children }) => (
            <blockquote className="rounded-r-xl border-l-2 border-sky-400 bg-sky-500/8 px-4 py-3 text-slate-200">
              {children}
            </blockquote>
          ),
          code: ({ className, children, ...props }) => {
            const isBlock = Boolean(className?.includes("language-"));
            if (!isBlock) {
              return (
                <code
                  className="rounded-md border border-slate-700/80 bg-slate-900/90 px-1.5 py-0.5 font-mono text-[0.88em] text-sky-300"
                  {...props}
                >
                  {children}
                </code>
              );
            }
            return (
              <code className={`font-mono text-sm text-sky-100 ${className ?? ""}`} {...props}>
                {children}
              </code>
            );
          },
          pre: ({ children }) => (
            <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-[#050814] p-4 shadow-inner">
              {children}
            </pre>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="text-sky-400 underline decoration-sky-400/40 underline-offset-4 hover:text-sky-300"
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
}
