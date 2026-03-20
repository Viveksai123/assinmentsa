'use client';

import Counter from './counter';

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

export default function PlanResults({ plan }: { plan: PlanAnalysis }) {
  const getClarityColor = (score: number) => {
    if (score >= 75) return 'text-green-400';
    if (score >= 50) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getClarityBg = (score: number) => {
    if (score >= 75) return 'border-green-700/30 bg-green-900/20';
    if (score >= 50) return 'border-yellow-700/30 bg-yellow-900/20';
    return 'border-red-700/30 bg-red-900/20';
  };

  return (
    <div className="space-y-6">
      <div className={`rounded-2xl border p-6 ${getClarityBg(plan.clarityScore)}`}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex-1">
            <p className="mb-1 text-sm text-gray-400">Plan Clarity Score</p>
            <div className="flex items-baseline gap-2">
              <span className={`text-4xl font-bold ${getClarityColor(plan.clarityScore)}`}>
                {plan.clarityScore}
              </span>
              <span className="text-gray-500">/100</span>
            </div>
          </div>
          <div className="h-24 w-24">
            <Counter
              value={plan.clarityScore}
              containerStyle={{}}
              counterStyle={{}}
              digitStyle={{}}
              topGradientStyle={{}}
              bottomGradientStyle={{}}
            />
          </div>
        </div>

        <div className="mt-4 border-t border-gray-700 pt-4">
          <p className="text-sm text-gray-300">
            {plan.clarityScore >= 75 &&
              'Excellent! Your plan is well-structured with clear goals and actionable steps.'}
            {plan.clarityScore >= 50 &&
              plan.clarityScore < 75 &&
              'Good start! Your plan has potential but needs refinement in specific areas.'}
            {plan.clarityScore < 50 &&
              'Your plan needs more structure. Consider the missing elements below.'}
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-800 bg-gray-900/50 p-6">
        <h3 className="mb-3 text-lg font-semibold text-white">Simplified Version</h3>
        <p className="leading-relaxed text-gray-300">{plan.simplifiedVersion}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-gray-800 bg-gray-900/50 p-4">
          <p className="mb-2 text-xs font-semibold uppercase text-gray-500">Goal</p>
          <p className="text-sm text-white">{plan.goal}</p>
        </div>
        <div className="rounded-2xl border border-gray-800 bg-gray-900/50 p-4">
          <p className="mb-2 text-xs font-semibold uppercase text-gray-500">Timeline</p>
          <p className="text-sm text-white">{plan.timeline}</p>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-800 bg-gray-900/50 p-6">
        <p className="mb-2 text-xs font-semibold uppercase text-gray-500">
          Method / Approach
        </p>
        <p className="text-sm leading-relaxed text-white">{plan.method}</p>
      </div>

      <div className="rounded-2xl border border-gray-800 bg-gray-900/50 p-6">
        <h3 className="mb-4 text-lg font-semibold text-white">Execution Steps</h3>
        <div className="space-y-3">
          {plan.steps?.map((step: string, i: number) => (
            <div
              key={i}
              className="flex gap-3 rounded-lg border border-gray-700 bg-gray-800/50 p-3"
            >
              <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                {i + 1}
              </span>
              <p className="text-sm text-gray-300">{step}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-orange-700/30 bg-orange-900/20 p-6">
        <h3 className="mb-4 text-lg font-semibold text-orange-300">
          Missing Elements to Consider
        </h3>
        <div className="space-y-2">
          {plan.missingElements?.map((element: string, i: number) => (
            <div key={i} className="flex gap-2 text-sm text-orange-200">
              <span className="font-bold text-orange-400">-</span>
              <span>{element}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-purple-700/30 bg-purple-900/20 p-6">
        <h3 className="mb-4 text-lg font-semibold text-purple-300">
          Next Immediate Steps
        </h3>
        <div className="space-y-3">
          {plan.actionableSteps?.map((step: string, i: number) => (
            <div
              key={i}
              className="flex gap-3 rounded-lg border border-purple-700/30 bg-purple-900/30 p-3"
            >
              <span className="flex-shrink-0 font-bold text-purple-400">{i + 1}.</span>
              <span className="text-sm text-purple-200">{step}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
