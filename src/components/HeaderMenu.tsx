'use client';
import { HeaderData } from '@/constants/data';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function HeaderMenu() {
  const pathName = usePathname();
  return (
    <div className="hidden md:inline-flex w-1/3 items-center gap-7 text-sm capitalize font-medium text-dark-text">
      {HeaderData.map((item) => (
        <Link
          className={`hover:text-shop-light-green relative group transition-colors duration-300 ease-in-out ${
            pathName === item.href && 'text-shop-light-green'
          }`}
          key={item.title}
          href={item.href}
        >
          {item.title}
          <span className="absolute -bottom-0.5 left-1/2 w-0  h-0.5 bg-shop-light-green group-hover:w-1/2 duration-300 ease-in-out transition-all group-hover:left-0" />
          <span className="absolute -bottom-0.5 right-1/2 w-0 h-0.5 bg-shop-light-green  duration-300 ease-in-out transition-all group-hover:w-1/2 group-hover:right-0" />
        </Link>
      ))}
    </div>
  );
}
