import type { ComponentProps } from 'react';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/**
 * An ordinary link to a page of this site. next/link would load page data from separate files, which the hosting
 * lets browsers keep for a month, so visitors could see old places after an update.
 */
export function PageLink({ href, children, ...rest }: ComponentProps<'a'> & { href: string }) {
  return (
    <a href={basePath + href} {...rest}>
      {children}
    </a>
  );
}
