'use client';

import { SignInButton } from '@clerk/nextjs';

export default function SignIn() {
  return (
    <SignInButton>
      <button className="text-sm font-semibold hover:text-dark-color duration-300 ease-in-out transition-all text-dark-text hover:cursor-pointer">
        Login
      </button>
    </SignInButton>
  );
}
