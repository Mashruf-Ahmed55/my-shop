import { ShoppingBag } from 'lucide-react';
import Link from 'next/link';

export default function CartIcon() {
  return (
    <Link href={'/cart'} className="group relative">
      <ShoppingBag className="w-5 h-5 hover:text-shop-light-green duration-300 ease-in-out transition-all cursor-pointer" />
      <span className="absolute -top-1 -right-1 text-xs w-3.5 h-3.5 bg-shop-dark-green text-white flex items-center justify-center rounded-full font-normal font-inter">
        9
      </span>
    </Link>
  );
}
