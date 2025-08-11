import { cn } from '@/lib/utils';
import { Facebook, Github, Linkedin, Youtube } from 'lucide-react';
import Link from 'next/link';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from './ui/tooltip';

const socialLink = [
  {
    title: 'Youtube',
    href: 'https://www.youtube.com',
    icon: <Youtube className="w-5 h-5" />,
  },
  {
    title: 'Facebook',
    href: 'https://www.facebook.com',
    icon: <Facebook className="w-5 h-5" />,
  },
  {
    title: 'Linkedin',
    href: 'https://www.linkedin.com',
    icon: <Linkedin className="w-5 h-5" />,
  },
  {
    title: 'Github',
    href: 'https://www.github.com',
    icon: <Github className="w-5 h-5" />,
  },
];
interface SocialMediaProps {
  className?: string;
  iconClassName?: string;
  toolTipClassName?: string;
}
export default function SocialMedia({
  className,
  iconClassName,
  toolTipClassName,
}: SocialMediaProps) {
  return (
    <TooltipProvider>
      <div className={cn('flex items-center justify-evenly', className)}>
        {socialLink.map((item) => (
          <Tooltip key={item.title}>
            <TooltipTrigger asChild>
              <Link
                rel="noopener noreferrer"
                href={item.href}
                target="_blank"
                className={cn(
                  'p-2 border rounded-full hover:text-white hover:border-shop-light-green duration-300 ease-in-out transition-colors',
                  iconClassName
                )}
              >
                {item.icon}
              </Link>
            </TooltipTrigger>
            <TooltipContent
              className={cn(
                'bg-white text-dark-color font-semibold',
                toolTipClassName
              )}
              sideOffset={5}
            >
              {item.title}
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}
