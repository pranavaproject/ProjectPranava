'use client';

import React, { createContext, useContext } from 'react';
import Link, { LinkProps } from 'next/link';
import { buildDevotionalHref } from '@/lib/devotional/hierarchy';

const DevotionalBaseContext = createContext<string>('');

export function DevotionalBaseProvider({
  basePath,
  children,
}: {
  basePath: string;
  children: React.ReactNode;
}) {
  return (
    <DevotionalBaseContext.Provider value={basePath}>
      {children}
    </DevotionalBaseContext.Provider>
  );
}

export function useDevotionalBasePath(): string {
  return useContext(DevotionalBaseContext);
}

type DevotionalLinkProps = Omit<LinkProps, 'href'> &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export function DevotionalLink({ href, ...rest }: DevotionalLinkProps) {
  const basePath = useDevotionalBasePath();
  const isExternal = href.startsWith('http://') || href.startsWith('https://') || href.startsWith('#');
  const resolvedHref = isExternal ? href : buildDevotionalHref(href, basePath);
  return <Link href={resolvedHref} {...rest} />;
}
