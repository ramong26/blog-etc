import 'server-only';

import { evaluate } from '@mdx-js/mdx';
import * as runtime from 'react/jsx-runtime';

interface MdxBodyProps {
  source: string;
}

export async function MdxBody({ source }: MdxBodyProps) {
  const { default: Body } = await evaluate(source, runtime);

  return <Body />;
}
