'use client';

import type { FormEvent } from 'react';
import { useState } from 'react';

type PlanInputProps = {
  onAnalyze: (input: string) => void;
  loading: boolean;
};

export default function PlanInput({ onAnalyze, loading }: PlanInputProps) {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!input.trim()) {
      setError('Please enter your plan or idea');
      return;
    }

    if (input.trim().length < 10) {
      setError('Please provide at least 10 characters');
      return;
    }

    setError('');
    onAnalyze(input);
    setInput('');
  };

  const examples = [
    'I want to start a YouTube channel and earn money quickly',
    'Build a SaaS product for project management',
    'Learn machine learning in 6 months and get a job',
    'Launch an e-commerce store selling sustainable products',
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-gray-800 bg-gradient-to-br from-gray-900 to-gray-950 p-6">
        <h2 className="mb-2 text-2xl font-bold text-white">Your Idea</h2>
        <p className="mb-6 text-sm text-gray-400">
          Share your unstructured idea, goal, or plan. Be as vague or detailed
          as you like.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g., I want to start a YouTube channel earning passive income, but I'm not sure where to start or what equipment I need..."
              className="w-full resize-none rounded-lg border border-gray-700 bg-gray-800 p-4 text-white placeholder-gray-500 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500"
              rows={6}
              disabled={loading}
            />
            {error && <p className="mt-2 text-sm text-red-400">{error}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 py-3 font-semibold text-white transition-all duration-200 hover:from-indigo-600 hover:to-purple-700 disabled:from-gray-600 disabled:to-gray-700"
          >
            {loading ? (
              <>
                <div className="h-4 w-4 animate-spin rounded-full border-b-2 border-white"></div>
                <span>Analyzing...</span>
              </>
            ) : (
              <>
                <span aria-hidden="true">+</span>
                <span>Analyze & Structure</span>
              </>
            )}
          </button>
        </form>
      </div>

      <div>
        <p className="mb-3 text-sm text-gray-400">
          Need inspiration? Try these examples:
        </p>
        <div className="space-y-2">
          {examples.map((example, i) => (
            <button
              key={i}
              onClick={() => setInput(example)}
              disabled={loading}
              className="w-full rounded-lg border border-gray-700 bg-gray-800/50 p-3 text-left text-sm text-gray-300 transition-colors hover:bg-gray-800 hover:text-white disabled:opacity-50"
            >
              {example}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-indigo-700/30 bg-indigo-900/20 p-4">
        <h3 className="mb-2 text-sm font-semibold text-indigo-300">
          Pro Tips for Better Results:
        </h3>
        <ul className="space-y-1 text-sm text-indigo-200/70">
          <li>- Be honest about what you don't know</li>
          <li>- Include any constraints or limitations</li>
          <li>- Mention your timeline if you have one</li>
          <li>- Add specific goals if available</li>
        </ul>
      </div>
    </div>
  );
}
