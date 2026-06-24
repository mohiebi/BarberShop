import { Link, usePage } from '@inertiajs/react';
import type { ComponentProps } from 'react';

type BarberLinkProps = Omit<ComponentProps<typeof Link>, 'href'> & {
    to: string;
    search?: Record<string, string | number | boolean | null | undefined>;
    activeProps?: {
        className?: string;
    };
    activeOptions?: {
        exact?: boolean;
    };
};

export function BarberLink({
    to,
    search,
    activeProps,
    activeOptions,
    className,
    ...props
}: BarberLinkProps) {
    const { url } = usePage();
    const currentPath = url.split('?')[0];
    const isActive = activeOptions?.exact
        ? currentPath === to
        : currentPath === to || (to !== '/' && currentPath.startsWith(`${to}/`));
    const href = search
        ? `${to}?${new URLSearchParams(
              Object.entries(search)
                  .filter((entry): entry is [string, string | number | boolean] => entry[1] != null)
                  .map(([key, value]) => [key, String(value)]),
          ).toString()}`
        : to;
    const resolvedClassName = [
        typeof className === 'string' ? className : '',
        isActive ? activeProps?.className : '',
    ]
        .filter(Boolean)
        .join(' ');

    return <Link href={href} className={resolvedClassName} {...props} />;
}
