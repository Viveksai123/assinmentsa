import { auth } from '@/lib/auth';
import { analyzePlan } from '@/lib/gemini';
import connectDB from '@/lib/mongodb';
import Plan from '@/models/Plan';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { input } = await request.json();

    if (!input || input.trim().length === 0) {
      return NextResponse.json({ error: 'Input is required' }, { status: 400 });
    }

    // Analyze the plan using Gemini
    const analysis = await analyzePlan(input);

    // Save to database
    await connectDB();
    const plan = await Plan.create({
      userId: session.user.id,
      originalInput: input,
      clarityScore: analysis.clarityScore,
      structuredOutput: {
        goal: analysis.goal,
        method: analysis.method,
        steps: analysis.steps,
        timeline: analysis.timeline,
      },
      missingElements: analysis.missingElements,
      simplifiedVersion: analysis.simplifiedVersion,
      actionableSteps: analysis.actionableSteps,
      analysis,
    });

    return NextResponse.json({
      success: true,
      planId: plan._id,
      analysis,
    });
  } catch (error) {
    console.error('Plan analysis error:', error);
    return NextResponse.json(
      { error: 'Failed to analyze plan' },
      { status: 500 }
    );
  }
}
