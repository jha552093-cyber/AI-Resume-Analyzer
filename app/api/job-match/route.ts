import { NextResponse } from 'next/server';
import { db } from '@/services/db';
import { ai } from '@/services/ai';

export async function POST(req: Request) {
  try {
    const { resumeId, jobTitle, company, jobDescription } = await req.json();

    if (!resumeId || !jobDescription) {
      return NextResponse.json({ error: 'Resume ID and Job Description are required' }, { status: 400 });
    }

    const resume = await db.resumes.findUnique(resumeId);
    if (!resume) {
      return NextResponse.json({ error: 'Resume not found' }, { status: 404 });
    }

    // Compare resume content against JD
    const matchReport = await ai.matchJobDescription(resume.content, jobDescription);

    // Save job match report to database
    const savedMatch = await db.jobMatches.create({
      resumeId,
      jobTitle: jobTitle || 'Senior Product Designer',
      company: company || 'Airbnb',
      description: jobDescription,
      matchScore: matchReport.matchPercentage,
      missingKeywords: JSON.stringify(matchReport.missingKeywords),
      aiTips: JSON.stringify(matchReport.aiSuggestions)
    });

    return NextResponse.json({
      message: 'Job match analysis complete',
      matchId: savedMatch.id,
      matchScore: matchReport.matchPercentage,
      missingKeywords: matchReport.missingKeywords,
      aiTips: matchReport.aiSuggestions,
      savedMatch
    });

  } catch (e: any) {
    console.error('Job match error:', e);
    return NextResponse.json({ error: e.message || 'Internal Server Error' }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const resumeId = searchParams.get('resumeId');

    if (!resumeId) {
      return NextResponse.json({ error: 'Resume ID is required' }, { status: 400 });
    }

    const matches = await db.jobMatches.findMany(resumeId);
    const latest = await db.jobMatches.findLatest(resumeId);

    return NextResponse.json({
      matches,
      latest
    });
  } catch (e: any) {
    return NextResponse.json({ error: e.message || 'Internal Server Error' }, { status: 500 });
  }
}
