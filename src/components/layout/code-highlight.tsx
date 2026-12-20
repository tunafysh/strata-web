"use client";

import { codeToHtml } from "shiki";
import { useEffect, useState } from "react";

interface CodeHighlightProps {
  code: string;
  language: string;
  className?: string;
}

export default function CodeHighlight({
  code,
  language,
  className,
}: CodeHighlightProps) {
  const [html, setHtml] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    codeToHtml(code, { lang: language, theme: "catppuccin-mocha" }).then(
      (highlighted) => {
        if (active) setHtml(highlighted);
      },
    );

    return () => {
      active = false;
    };
  }, [code, language]);

  if (html) {
    return (
      <div className={className} dangerouslySetInnerHTML={{ __html: html }} />
    );
  }

  return (
    <pre className={className}>
      <code>{code}</code>
    </pre>
  );
}
