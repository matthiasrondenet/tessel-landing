import React from 'react';
import type { RichText } from '../i18n.tsx';

export const Rich: React.FC<{ text: RichText }> = ({ text }) => {
  if (typeof text === 'string') return <>{text}</>;
  return (
    <>
      {text.map((part, i) =>
        typeof part === 'string' ? part : <strong key={i}>{part.strong}</strong>
      )}
    </>
  );
};
