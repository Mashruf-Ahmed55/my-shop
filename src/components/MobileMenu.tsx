'use client';
import { AlignLeft } from 'lucide-react';
import React from 'react';
import SideMenu from './SideMenu';

export default function MobileMenu() {
  const [open, setOpen] = React.useState(false);
  return (
    <React.Fragment>
      <button onClick={() => setOpen(!open)}>
        <AlignLeft className="hover:text-dark-color duration-300 ease-in-out transition-all hover:cursor-pointer md:gap-0 md:hidden" />
      </button>
      <div className="md:hidden">
        <SideMenu isOpen={open} onClose={() => setOpen(false)} />
      </div>
    </React.Fragment>
  );
}
