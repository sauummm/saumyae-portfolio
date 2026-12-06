'use client';

import { Fragment, type ElementType } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface RevealTextProps {
  /**
   * The text. Wrap a phrase in *asterisks* to keep it on one line
   * (e.g. "Why I build *end to end*"). Headings stay one face, one weight
   * and one colour: no italic or gradient accent word.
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
        className={cn('inline-block origin-bottom-left will-change-transform', accent && 'text-foreground')}
        variants={{
          hidden: { y: '110%', rotate: 6, opacity: 0 },
          visible: {
            y: '0%',
            rotate: 0,
            opacity: 1,
            transition: { duration: 0.9, delay: delay + index * 0.06, ease: [0.16, 1, 0.3, 1] },
          },
        }}
      >
        {word}
      </motion.span>
    </span>
  );

  return (
    <Tag className={cn(className)}>
      <span className="sr-only">{plain}</span>
      {/* The trigger watches the whole line: each word starts clipped out of
          its own box, so watching a word would never see it enter. */}
      <motion.span aria-hidden="true" initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}>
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
      </motion.span>
    </Tag>
  );
}
