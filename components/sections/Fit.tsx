'use client';

import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Section } from '@/components/ui/Section';
import { usePathContent } from '@/components/path/PathProvider';

/**
 * The problems each blueprint is for, in the words a business owner would
 * use, each set beside what the finished work does about it. Changes with
 * the chosen path.
 */
export function Fit() {
  const content = usePathContent();

  return (
    <Section
      id="fit"
      key={content.id}
      title={content.painsTitle}
      description={`If one of these is your week, ${content.phrase} are where your Clueprint starts.`}
    >
      <AnimatePresence mode="wait">
        <motion.ul
          key={content.id}
          className="grid grid-cols-1 gap-4 lg:grid-cols-2"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          {content.pains.map((item) => (
            <li key={item.pain} className="glass glass-spot grid grid-cols-1 gap-4 rounded-[1.75rem] p-6 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:items-center sm:p-7">
              <p className="text-base leading-relaxed text-muted-foreground">{item.pain}</p>
              <ArrowRight className="h-5 w-5 rotate-90 text-foreground sm:rotate-0" aria-hidden="true" />
              <p className="text-base font-medium leading-relaxed text-foreground">{item.fix}</p>
            </li>
          ))}
        </motion.ul>
      </AnimatePresence>
    </Section>
  );
}
