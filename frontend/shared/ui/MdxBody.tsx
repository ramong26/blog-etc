import 'server-only';

import {
  Fragment,
  isValidElement,
  type HTMLAttributes,
  type ComponentProps,
  type ReactNode,
} from 'react';

import { evaluate } from '@mdx-js/mdx';
import * as runtime from 'react/jsx-runtime';
import { bundledLanguages, codeToTokens } from 'shiki';

import { MdxCodeBlock } from './MdxCodeBlock';

interface MdxBodyProps {
  source: string;
  components?: ComponentProps<Awaited<ReturnType<typeof evaluate>>['default']>['components'];
}

function isBundledLanguage(
  value: string,
): value is keyof typeof bundledLanguages {
  return Object.hasOwn(bundledLanguages, value);
}

async function MdxPre({
  children,
  ...props
}: HTMLAttributes<HTMLPreElement> & { children?: ReactNode }) {
  const language = isValidElement<{ className?: string; children?: ReactNode }>(
    children,
  )
    ? children.props.className?.match(/(?:^|\s)language-([^\s]+)/)?.[1]
    : undefined;
  const source =
    isValidElement<{ children?: ReactNode }>(children) &&
    typeof children.props.children === 'string'
      ? children.props.children
      : undefined;
  let highlighted: ReactNode = children;

  if (language && isBundledLanguage(language) && source) {
    const result = await codeToTokens(source, {
      lang: language,
      theme: 'github-light',
    }).catch(() => null);
    if (result) {
      highlighted = (
        <code>
          {result.tokens.map((line, index) => (
            <Fragment key={index}>
              {index > 0 && '\n'}
              {line.map((token, tokenIndex) => (
                <span key={tokenIndex} style={{ color: token.color }}>
                  {token.content}
                </span>
              ))}
            </Fragment>
          ))}
        </code>
      );
    }
  }

  return (
    <MdxCodeBlock {...props} language={language}>
      {highlighted}
    </MdxCodeBlock>
  );
}

export async function MdxBody({ source, components }: MdxBodyProps) {
  const { default: Body } = await evaluate(source, runtime);

  return <Body components={{ pre: MdxPre, ...components }} />;
}
