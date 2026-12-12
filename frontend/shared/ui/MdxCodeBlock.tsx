'use client';

import { useRef, useState, type HTMLAttributes, type ReactNode } from 'react';

interface MdxCodeBlockProps extends HTMLAttributes<HTMLPreElement> {
  children?: ReactNode;
  language?: string;
}

export function MdxCodeBlock({
  children,
  language,
  ...props
}: MdxCodeBlockProps) {
  const preRef = useRef<HTMLPreElement>(null);
  const [message, setMessage] = useState('');

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(preRef.current?.textContent ?? '');
      setMessage('복사되었습니다.');
    } catch {
      setMessage('복사하지 못했습니다.');
    }
  }

  return (
    <figure className="overflow-hidden rounded-xl border border-[#d0d7de] bg-[#f6f8fa]">
      <figcaption className="flex min-h-10 items-center justify-between border-b border-[#d0d7de] bg-white pr-1.5 pl-4 font-mono text-12 text-ash">
        <span>{language || 'code'}</span>
        <button
          type="button"
          onClick={copyCode}
          aria-label="코드 복사"
          className="min-h-8 min-w-10 cursor-pointer rounded-md px-1.5 font-mono hover:bg-[#f0f2ef] hover:text-ink-black focus-visible:outline-2 focus-visible:outline-blue-700"
        >
          복사
        </button>
      </figcaption>
      <pre
        ref={preRef}
        className="m-0 overflow-x-auto !border-0 !bg-transparent px-5 py-[18px] font-mono text-15 whitespace-pre text-[#1f2328]"
        {...props}
      >
        {children}
      </pre>
      <span className="sr-only" role="status">
        {message}
      </span>
    </figure>
  );
}
