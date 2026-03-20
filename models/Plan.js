import mongoose from 'mongoose';

const planSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    originalInput: {
      type: String,
      required: true,
    },
    clarityScore: {
      type: Number,
      min: 0,
      max: 100,
    },
    structuredOutput: {
      goal: String,
      method: String,
      steps: [String],
      timeline: String,
    },
    missingElements: [String],
    simplifiedVersion: String,
    actionableSteps: [String],
    analysis: mongoose.Schema.Types.Mixed,
  },
  { timestamps: true }
);

export default mongoose.models.Plan || mongoose.model('Plan', planSchema);
