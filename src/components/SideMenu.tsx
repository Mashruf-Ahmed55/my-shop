import { HeaderData } from '@/constants/data';
import { useOutSideClick } from '@/hook';
import { cn } from '@/lib/utils';
import { X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FC } from 'react';
import Logo from './Logo';
import SocialMedia from './SocialMedia';
import { buttonVariants } from './ui/button';

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const SideMenu: FC<SideMenuProps> = ({ isOpen, onClose }) => {
  const pathName = usePathname();

  const sideBarRef = useOutSideClick<HTMLDivElement>(onClose);
  return (
    <div
      className={`fixed inset-y-0 h-screen left-0 z-50 w-full bg-black/50 text-white/80 shadow-xl ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }  duration-400 ease-in-out transition-all`}
    >
      <div ref={sideBarRef} className="min-w-72 max-w-96 bg-black h-screen p-10 border-r border-r-shop-light-green flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <Logo className="text-white" spanClassName="group-hover:text-white" />
          <button
            onClick={onClose}
            className="hover:text-shop-light-green duration-300 ease-in-out transition-colors"
          >
            <X />
          </button>
        </div>
        <div className="flex flex-col font-semibold tracking-wide">
          {HeaderData.map((item) => (
            <Link
              className={cn(
                buttonVariants({ variant: 'custom', size: 'custom' }),
                pathName === item.href &&
                  'w-full justify-start bg-shop-dark-green text-white'
              )}
              key={item.title}
              href={item.href}
            >
              {item.title}
            </Link>
          ))}
        </div>
        <SocialMedia />
      </div>
    </div>
  );
};

export default SideMenu;
