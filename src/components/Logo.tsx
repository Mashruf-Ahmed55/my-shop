import { cn } from '@/lib/utils';
import Link from 'next/link';
export default function Logo({
  className,
  spanClassName,
}: {
  className?: string;
  spanClassName?: string;
}) {
  return (
    <Link href={'/'}>
      <h2
        className={cn(
          'text-3xl text-shop-dark-green font-extrabold font-PottaOne tracking-wider uppercase hover:text-shop-light-green cursor-pointer transition-colors duration-300 ease-in-out group',
          className
        )}
      >
        D<span className="text-shop-light-green">o</span>kan
        <span
          className={cn(
            ' text-shop-orange group-hover:text-shop-dark-green duration-300 transition-colors',
            spanClassName
          )}
        >
          ix
        </span>
      </h2>
    </Link>
  );
}
