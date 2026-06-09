import { useState } from 'react';

export default function FAQ({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-0 border-t border-gray-300">
      {items.map((item, index) => (
        <div key={index} className="border-b border-gray-300">
          <button
            onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
            className="w-full flex items-center justify-between py-6 text-left group"
          >
            <span className="text-lg font-semibold pr-4 group-hover:text-gray-600 transition-colors">
              {item.question}
            </span>
            <span className="text-2xl text-gray-400 flex-shrink-0">
              {openIndex === index ? '↑' : '↓'}
            </span>
          </button>
          <div
            className={`overflow-hidden transition-all duration-500 ease-in-out ${
              openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <div className="pb-6 text-gray-600 leading-relaxed pr-12">{item.answer}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
