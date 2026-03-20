'use client';

import { useState } from 'react';

type PlanAnalysis = {
  goal: string;
  method: string;
  steps: string[];
  timeline: string;
  missingElements: string[];
  simplifiedVersion: string;
  actionableSteps: string[];
  clarityScore: number;
};

type PlanRecord = {
  _id: string;
  createdAt: string | Date;
  originalInput: string;
  analysis?: PlanAnalysis;
};

type PlanHistoryProps = {
  plans: PlanRecord[];
  onSelectPlan: (plan: PlanAnalysis) => void;
  onDeletePlan: (planId: string) => void;
};

export default function PlanHistory({
  plans,
  onSelectPlan,
  onDeletePlan,
}: PlanHistoryProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const formatDate = (date: string | Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getClarityColor = (score: number) => {
    if (score >= 75) return 'border-green-700/30 bg-green-900/20 text-green-300';
    if (score >= 50) return 'border-yellow-700/30 bg-yellow-900/20 text-yellow-300';
    return 'border-red-700/30 bg-red-900/20 text-red-300';
  };

  if (plans.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-gray-800 bg-gray-900/50 py-16">
        <div className="mb-4 text-5xl" aria-hidden="true">
          [ ]
        </div>
        <h3 className="mb-2 text-xl font-semibold text-white">No plans yet</h3>
        <p className="max-w-md text-center text-gray-400">
          Start by analyzing your first idea or plan. Your analysis history
          will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="mb-6 text-2xl font-bold text-white">Your Plans</h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {plans.map((plan: PlanRecord) => (
          <div
            key={plan._id}
            className="group cursor-pointer overflow-hidden rounded-xl border border-gray-800 bg-gray-900/50 transition-all hover:border-indigo-500/30"
            onClick={() => {
              setSelectedId(plan._id);
              onSelectPlan(
                plan.analysis || {
                  goal: plan.originalInput || 'Untitled Plan',
                  method: 'Not available',
                  steps: [],
                  timeline: 'Not specified',
                  missingElements: [],
                  simplifiedVersion: plan.originalInput || 'No description',
                  actionableSteps: [],
                  clarityScore: 0,
                }
              );
            }}
          >
            <div className="h-1 bg-gradient-to-r from-indigo-500 to-purple-600" />

            <div className="p-4">
              <div className="mb-3 flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <h3 className="line-clamp-2 text-sm font-semibold text-white">
                    {plan.analysis?.goal ||
                      plan.originalInput?.substring(0, 50) ||
                      'Untitled Plan'}
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    {formatDate(plan.createdAt)}
                  </p>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeletePlan(plan._id);
                  }}
                  className="p-2 text-gray-400 opacity-0 transition-colors hover:text-red-400 group-hover:opacity-100"
                  aria-label="Delete plan"
                >
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </button>
              </div>

              <p className="mb-4 line-clamp-2 text-xs text-gray-400">
                {plan.analysis?.simplifiedVersion ||
                  plan.originalInput?.substring(0, 100) ||
                  'No description'}
              </p>

              <div
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${getClarityColor(
                  plan.analysis?.clarityScore || 0
                )}`}
              >
                <span>Clarity</span>
                <span className="font-bold">{plan.analysis?.clarityScore || 0}</span>
              </div>
            </div>

            {selectedId === plan._id && (
              <div className="border-t border-indigo-700/30 bg-indigo-900/30 px-4 py-2">
                <p className="text-xs font-semibold text-indigo-300">Selected</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
