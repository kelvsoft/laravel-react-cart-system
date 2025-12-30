import { cn } from '@/lib/utils';
import { Link } from '@inertiajs/react';


export default function TextLink({ className = '', children, ...props }) {
    return (
        <Link
            {...props}
            className={cn(
                'text-foreground underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-500 dark:decoration-neutral-700 dark:hover:decoration-neutral-500',
                className,
            )}
        >
            {children}
        </Link>
    );
}