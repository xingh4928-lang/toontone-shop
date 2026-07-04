'use client';

import { useState } from 'react';

export function Accordion({ items }: { items: { question: string; answer: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="divide-y divide-border-subtle">
      {items.map((item, index) => (
        <div key={index}>
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full py-4 flex items-center justify-between text-left font-display font-semibold text-text-primary"
          >
            {item.question}
            <span className={`transform transition-transform duration-200 ${openIndex === index ? 'rotate-180' : ''}`}>
              ▼
            </span>
          </button>
          <div className={`overflow-hidden transition-all duration-300 ease-out ${openIndex === index ? 'max-h-96 opacity-100 pb-4' : 'max-h-0 opacity-0'}`}>
            <p className="text-text-secondary leading-relaxed">{item.answer}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
