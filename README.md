# Explain My Plan - AI Clarity & Structuring Tool

A full-stack web application that transforms unorganized ideas and plans into clear, structured, actionable outputs using AI.

## Features

- **Google OAuth Authentication**: Secure login with Google accounts
- **AI-Powered Plan Analysis**: Leverages Google Gemini API to structure ideas
- **Clarity Scoring**: Assigns a 0-100 clarity score based on:
  - Goal clarity (25 points)
  - Defined execution steps (25 points)
  - Timeline presence (20 points)
  - Completeness and specificity (30 points)
- **Structured Output**: Generates:
  - Clear goal statement
  - Method/approach
  - Step-by-step execution plan
  - Timeline estimation
  - Missing elements analysis
  - Simplified version
  - Actionable next steps
- **Plan History**: Save and revisit all analyzed plans
- **Beautiful UI**: Modern glass-morphism design with Aurora animations

## Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **Tailwind CSS** - Styling
- **NextAuth.js** - Authentication

### Backend
- **Next.js API Routes** - Serverless backend
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **Google Gemini API** - AI language model

### Deployment
- **Vercel** - Frontend and API deployment
- **MongoDB Atlas** - Cloud database

## Setup Instructions

### 1. Clone the Repository
```bash
git clone <repository-url>
cd explain-my-plan
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env.local` file with:
```
MONGODB_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
NEXTAUTH_SECRET=generate_with_openssl_rand_-hex_32
NEXTAUTH_URL=http://localhost:3000
```

### 4. Getting API Keys

#### MongoDB
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster and get your connection string

#### Google Gemini API
1. Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Create an API key

#### Google OAuth
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create an OAuth 2.0 credential
3. Add authorized redirect URIs: `http://localhost:3000/api/auth/callback/google`

### 5. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/     # NextAuth route
│   │   ├── analyze-plan/            # Plan analysis endpoint
│   │   └── plans/                   # Plans CRUD endpoints
│   ├── dashboard/                   # Main dashboard page
│   ├── login/                       # Login page
│   ├── page.tsx                     # Root redirect page
│   └── layout.tsx                   # Root layout with SessionProvider
├── components/
│   ├── aurora.jsx                   # Aurora animation background
│   ├── border-glow.jsx              # Glowing border component
│   ├── circular-gallery.jsx         # Gallery component
│   ├── counter.jsx                  # Animated counter
│   ├── glass-icons.jsx              # Glass effect icons
│   ├── header.tsx                   # Dashboard header
│   ├── plan-input.tsx               # Plan input form
│   ├── plan-results.tsx             # Results display
│   └── plan-history.tsx             # Plan history grid
├── lib/
│   ├── auth.js                      # NextAuth configuration
│   ├── gemini.js                    # Gemini API integration
│   └── mongodb.js                   # MongoDB connection
├── models/
│   ├── User.js                      # User schema
│   └── Plan.js                      # Plan schema
└── package.json
```

## Prompt Design Explanation

### AI Structuring Prompt

The system uses a carefully designed prompt that:

1. **Establishes Role**: "You are an expert at analyzing and structuring unorganized ideas"
2. **Provides Clear Format**: Specifies exact JSON structure expected
3. **Defines Scoring Logic**: Explicit 0-100 score breakdown
4. **Identifies Missing Elements**: Guides AI to recognize gaps
5. **Enforces JSON Output**: Ensures reliable parsing

The prompt is structured to:
- Reduce hallucinations through explicit instructions
- Generate consistent JSON output
- Provide actionable insights
- Calculate transparent clarity scores

## Clarity Score Logic

```
Total Score = Goal Clarity (0-25) + Steps Definition (0-25) + Timeline (0-20) + Completeness (0-30)

0-25:    Very unclear, missing most critical elements
26-50:   Partially clear, significant gaps in planning
51-75:   Reasonably clear, some missing elements
76-90:   Clear and well-structured
91-100:  Excellent clarity and completeness
```

Scoring factors:
- **Goal (25%)**: Is the objective clear and specific?
- **Steps (25%)**: Are execution steps defined?
- **Timeline (20%)**: Is there a time frame?
- **Completeness (30%)**: Are resources, risks, and metrics included?

## Features in Detail

### Input Interface
Users can enter free-form text describing their idea, plan, or goal. Examples are provided to guide input.

### AI Analysis
Gemini API processes the input and generates structured analysis including:
- Extracted goal
- Method/approach
- Execution steps
- Timeline
- Missing elements
- Simplified summary
- Actionable next steps

### Results Display
Results are displayed in organized cards showing:
- Clarity score with visual feedback
- Simplified version
- Core components (goal, timeline, method)
- Step-by-step execution plan
- Missing elements warnings
- Immediate next steps

### Plan History
Users can view all their previous analyses and:
- See clarity scores at a glance
- Access previous plans
- Delete plans if needed
- Re-analyze or modify plans

## Database Schema

### User Collection
```javascript
{
  email: String,
  name: String,
  image: String,
  googleId: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Plan Collection
```javascript
{
  userId: ObjectId,
  originalInput: String,
  clarityScore: Number (0-100),
  structuredOutput: {
    goal: String,
    method: String,
    steps: [String],
    timeline: String
  },
  missingElements: [String],
  simplifiedVersion: String,
  actionableSteps: [String],
  analysis: Object,
  createdAt: Date,
  updatedAt: Date
}
```

## Deployment to Vercel

1. Push to GitHub
2. Connect repo to Vercel
3. Add environment variables in Vercel settings
4. Deploy

```bash
npm run build
npm run start
```

## Common Issues & Solutions

### "NEXTAUTH_SECRET is not set"
Generate one: `openssl rand -hex 32`

### MongoDB Connection Error
- Check connection string format
- Verify IP whitelist on MongoDB Atlas
- Ensure database name is correct

### Gemini API 400 Error
- Verify API key is correct
- Check rate limits
- Ensure proper JSON parsing of response

## Future Enhancements

- Export plans as PDF
- Share plans via link
- Collaborative planning
- Plan comparison (before/after)
- Advanced prompt engineering UI
- Email notifications
- Plan templates
- Integration with calendar/task management tools

## Challenges & Solutions

### Challenge: Consistent JSON Output from Gemini
**Solution**: Used specific prompt formatting and response parsing with fallback error handling.

### Challenge: Scoring Algorithm
**Solution**: Developed transparent, component-based scoring that users can understand and trust.

### Challenge: Beautiful UI with Glass-morphism
**Solution**: Used provided Aurora and glass-icons components with Tailwind CSS dark theme.

---

**Created for**: KALNET Intern Assignment  
**Time Spent**: 1-2 days  
**Focus**: Clarity, AI Communication, Product Thinking
