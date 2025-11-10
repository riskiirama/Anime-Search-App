import React, { useEffect, useRef, useState } from 'react';

interface Props {
  value: string;
  onChange: (v: string) => void;
  onSearchWithSignal: (q: string, signal: AbortSignal) => void;
}

const SearchInput: React.FC<Props> = ({ value, onChange, onSearchWithSignal }) => {
  const [local, setLocal] = useState(value);
  const timer = useRef<number | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => setLocal(value), [value]);

  useEffect(() => {
    if (timer.current) window.clearTimeout(timer.current);
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }

    timer.current = window.setTimeout(() => {
      onChange(local);
      const ac = new AbortController();
      abortRef.current = ac;
      onSearchWithSignal(local, ac.signal);
    }, 250);

    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [local]);

  return (
    <input
      className="w-full md:w-2/3 p-3 rounded-full border shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
      placeholder="Search anime..."
      value={local}
      onChange={(e) => setLocal(e.target.value)}
    />
  );
};

export default SearchInput;
