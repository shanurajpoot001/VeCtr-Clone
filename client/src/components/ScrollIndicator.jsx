export default function ScrollIndicator({ targetId = 'process' }) {
  const scrollTo = () => {
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <button
      onClick={scrollTo}
      className="flex flex-col items-center gap-2 text-xs tracking-widest uppercase text-gray-500 hover:text-gray-800 transition-colors"
    >
      <span>Scroll to discover our process</span>
      <span className="w-8 h-8 bg-gray-900 text-white rounded flex items-center justify-center text-sm">
        ↓
      </span>
    </button>
  );
}
