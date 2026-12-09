import React from 'react';
import { splitIntoFocusChunks } from '../../utils/portfolioLogic';

interface FocusChunksProps {
  text: string;
  className?: string;
  chunkClassName?: string;
  padding?: number;
  maxWordsPerChunk?: number;
}

export function FocusChunks({
  text,
  className = '',
  chunkClassName = '',
  padding = 3,
  maxWordsPerChunk = 4,
}: FocusChunksProps) {
  const chunks = splitIntoFocusChunks(text, maxWordsPerChunk);

  if (chunks.length === 0) return null;

  return (
    <span className={className}>
      {chunks.map((chunk, idx) => (
        <React.Fragment key={`${chunk}-${idx}`}>
          <span
            data-cursor-padding={padding}
            className={`cursor-target inline-block max-w-full transition-colors duration-200 hover:text-[#F8F4F0] ${chunkClassName}`.trim()}
          >
            {chunk}
          </span>
          {idx < chunks.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </span>
  );
}
