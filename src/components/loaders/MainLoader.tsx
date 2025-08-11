'use client';

import { cn } from '@/lib/utils';
import { Loader } from 'lucide-react';

export default function MainLoader(props: React.ComponentProps<typeof Loader>) {
  return <Loader {...props} className={cn('animate-spin', props.className)} />;
}
