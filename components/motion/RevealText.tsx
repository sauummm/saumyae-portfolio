'use client';

import { Fragment, type ElementType } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface RevealTextProps {
  /**
   * The text. Wrap words in *asterisks* to set them in the serif italic
   * accent face with the brand gradient — e.g. "Why I build *end to end*".
   */
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
}

/**
 * Word-by-word headline entrance: each word sits in its own clipping box
 * and rises out of it with a slight tilt, so lines read as being typeset
 * into place rather than faded in. The full text stays in an sr-only copy;
 * the animated words are aria-hidden so screen readers get one clean read.
 */
export function RevealText({ text, as: Tag = 'h2', className, delay = 0 }: RevealTextProps) {
  // Split into runs of plain / *accented* text, then each run into words.
  // Words carry a running index so the stagger flows across runs.
  let counter = 0;
  const runs = text
    .split(/(\*[^*]+\*)/g)
    .map((run) => run.trim())
    .filter(Boolean)
    .map((run) => {
      const accent = run.startsWith('*') && run.endsWith('*');
      const clean = accent ? run.slice(1, -1) : run;
      return { accent, words: clean.split(/\s+/).filter(Boolean).map((word) => ({ word, index: counter++ })) };
    });

  const plain = text.replace(/\*/g, '');

  const renderWord = (word: string, index: number, accent: boolean) => (
    <span key={`${word}-${index}`} className="inline-block overflow-hidden pb-[0.12em] align-bottom -mb-[0.12em]">
      <motion.span
        className={cn(
          'inline-block origin-bottom-left will-change-transform',
          accent && 'font-serif font-normal italic tracking-normal text-gradient-brand pr-[0.06em]'
        )}
        initial={{ y: '110%', rotate: 6, opacity: 0 }}
        whileInView={{ y: '0%', rotate: 0, opacity: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.9, delay: delay + index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      >
        {word}
      </motion.span>
    </span>
  );

  return (
    <Tag className={cn(className)}>
      <span className="sr-only">{plain}</span>
      <span aria-hidden="true">
        {runs.map((run, r) => (
          <Fragment key={r}>
            {r > 0 && ' '}
            {run.accent ? (
              // An accent phrase never breaks internally ("end to end" stays one unit).
              <span className="whitespace-nowrap">
                {run.words.map(({ word, index }, i) => (
                  <Fragment key={index}>
                    {i > 0 && ' '}
                    {renderWord(word, index, true)}
                  </Fragment>
                ))}
              </span>
            ) : (
              run.words.map(({ word, index }, i) => (
                <Fragment key={index}>
                  {i > 0 && ' '}
                  {renderWord(word, index, false)}
                </Fragment>
              ))
            )}
          </Fragment>
        ))}
      </span>
    </Tag>
  );
}
