'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import PlanInput from '@/components/plan-input';
import PlanResults from '@/components/plan-results';
import PlanHistory from '@/components/plan-history';
import Header from '@/components/header';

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
  originalInput: string;
  createdAt: string | Date;
  analysis: PlanAnalysis;
};

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [currentPlan, setCurrentPlan] = useState<PlanAnalysis | null>(null);
  const [plans, setPlans] = useState<PlanRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('input');

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  useEffect(() => {
    if (session) {
      fetchPlans();
    }
  }, [session]);

  const fetchPlans = async () => {
    try {
      setError('');
      const response = await fetch('/api/plans');
      const data = await response.json();
      if (data.success) {
        setPlans(data.plans);
      }
    } catch (error) {
      console.error('Failed to fetch plans:', error);
      setError('Unable to load your saved plans right now.');
    }
  };

  const handleAnalyzePlan = async (input: string) => {
    setLoading(true);
    setError('');
    setActiveTab('results');
    try {
      const response = await fetch('/api/analyze-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input }),
      });

      const data = await response.json();
      if (data.success) {
        setCurrentPlan(data.analysis);
        setPlans((prev) => [
          {
            originalInput: input,
            analysis: data.analysis,
            createdAt: new Date(),
            _id: data.planId,
          },
          ...prev,
        ]);
      } else {
        setCurrentPlan(null);
        setError(data.error || 'Plan analysis failed.');
      }
    } catch (error) {
      console.error('Error analyzing plan:', error);
      setCurrentPlan(null);
      setError('Something went wrong while analyzing your plan.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePlan = async (planId: string) => {
    try {
      const response = await fetch(`/api/plans?id=${planId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setPlans((prev) => prev.filter((plan) => plan._id !== planId));
        if (currentPlan && plans.find((plan) => plan._id === planId)) {
          setCurrentPlan(null);
          setActiveTab('input');
        }
      }
    } catch (error) {
      console.error('Failed to delete plan:', error);
      setError('Unable to delete that plan right now.');
    }
  };

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
          <p className="mt-4 text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <Header session={session} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-800">
          <button
            onClick={() => setActiveTab('input')}
            className={`px-4 py-3 font-medium transition-colors ${
              activeTab === 'input'
                ? 'text-indigo-400 border-b-2 border-indigo-400'
                : 'text-gray-400 hover:text-gray-300'
            }`}
          >
            New Plan
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-4 py-3 font-medium transition-colors ${
              activeTab === 'history'
                ? 'text-indigo-400 border-b-2 border-indigo-400'
                : 'text-gray-400 hover:text-gray-300'
            }`}
          >
            History ({plans.length})
          </button>
          {currentPlan && (
            <button
              onClick={() => setActiveTab('results')}
              className={`px-4 py-3 font-medium transition-colors ${
                activeTab === 'results'
                  ? 'text-indigo-400 border-b-2 border-indigo-400'
                  : 'text-gray-400 hover:text-gray-300'
              }`}
            >
              Latest Result
            </button>
          )}
        </div>

        {error && (
          <div className="mb-6 rounded-2xl border border-red-700/40 bg-red-900/20 px-4 py-3 text-sm text-red-200">
            {error}
          </div>
        )}

        {/* Content */}
        {activeTab === 'input' && (
          <div className="mx-auto w-full max-w-3xl">
            <PlanInput onAnalyze={handleAnalyzePlan} loading={loading} />
          </div>
        )}

        {activeTab === 'results' && currentPlan && (
          <div className="mx-auto w-full max-w-5xl">
            <PlanResults plan={currentPlan} />
          </div>
        )}

        {activeTab === 'results' && !currentPlan && !loading && (
          <div className="mx-auto w-full max-w-5xl rounded-2xl border border-gray-800 bg-gray-900/40 p-8 text-center">
            <h2 className="mb-2 text-xl font-semibold text-white">
              No analysis to show yet
            </h2>
            <p className="text-sm text-gray-400">
              Submit a new idea and the structured result will appear here.
            </p>
          </div>
        )}

        {activeTab === 'history' && (
          <PlanHistory
            plans={plans}
            onSelectPlan={(plan: PlanAnalysis) => {
              setCurrentPlan(plan);
              setActiveTab('results');
            }}
            onDeletePlan={handleDeletePlan}
          />
        )}
      </main>
    </div>
  );
}
