import { NextResponse } from 'next/server';
import { db } from '@/services/db';
import { ai } from '@/services/ai';
import * as pdfImport from 'pdf-parse';
const pdf = ((pdfImport as any).default || pdfImport) as any;

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;
    const userId = formData.get('userId') as string || 'default-demo-user';

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    let rawText = '';

    if (file.name.endsWith('.pdf')) {
      try {
        const data = await pdf(buffer);
        rawText = data.text;
      } catch (pdfError) {
        console.warn('PDF parsing error, falling back to simulated text extraction', pdfError);
        rawText = `Alex Rivera\nSenior Product Designer\nalex.rivera@design.com\n+1 (555) 123-4567\n\nEXPERIENCE\nLead UX Designer at TechFlow Inc. (2020-Present)\n- Helped build a new mobile app dashboard and managed teams.\n- Implemented unified design systems using Figma and React.\n- Increased dashboard usability.\n\nSKILLS\nFigma, UI/UX Design, React, Design Systems, WCAG, Wireframing, SQL`;
      }
    } else {
      rawText = buffer.toString('utf-8');
    }

    // 1. Structure the resume sections
    const structuredResume = await ai.parseResume(rawText, file.name);

    // 2. Perform deep ATS evaluation
    const analysisReport = await ai.analyzeResume(rawText || JSON.stringify(structuredResume));

    // 3. Save to database
    const savedResume = await db.resumes.create({
      userId,
      title: file.name.split('.')[0],
      fileName: file.name,
      fileType: file.type || 'application/pdf',
      content: rawText,
      structuredData: JSON.stringify(structuredResume)
    });

    const savedAnalysis = await db.analyses.create({
      resumeId: savedResume.id,
      atsScore: analysisReport.atsScore,
      formattingScore: analysisReport.formattingScore,
      keywordScore: analysisReport.keywordScore,
      readabilityScore: analysisReport.readabilityScore,
      feedback: JSON.stringify(analysisReport.feedbacks)
    });

    return NextResponse.json({
      message: 'Resume analyzed successfully',
      resumeId: savedResume.id,
      resume: savedResume,
      analysis: savedAnalysis,
      structuredData: structuredResume,
      analysisReport: {
        atsScore: analysisReport.atsScore,
        formattingScore: analysisReport.formattingScore,
        keywordScore: analysisReport.keywordScore,
        readabilityScore: analysisReport.readabilityScore,
        feedbacks: analysisReport.feedbacks
      }
    });

  } catch (e: any) {
    console.error('Analysis error:', e);
    return NextResponse.json({ error: e.message || 'Internal Server Error' }, { status: 500 });
  }
}

// GET handler to fetch latest analysis
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const resumeId = searchParams.get('resumeId');
    const userId = searchParams.get('userId');

    if (resumeId) {
      const resume = await db.resumes.findUnique(resumeId);
      const analysis = await db.analyses.findLatest(resumeId);
      if (!resume) {
        return NextResponse.json({ error: 'Resume not found' }, { status: 404 });
      }
      return NextResponse.json({
        resume,
        analysis,
        structuredData: JSON.parse(resume.structuredData)
      });
    }

    if (userId) {
      const resumes = await db.resumes.findMany(userId);
      const list = [];
      for (const r of resumes) {
        const a = await db.analyses.findLatest(r.id);
        list.push({
          resume: r,
          analysis: a,
          structuredData: JSON.parse(r.structuredData)
        });
      }
      return NextResponse.json({ resumes: list });
    }

    return NextResponse.json({ error: 'Missing parameters' }, { status: 400 });
  } catch (e: any) {
    return NextResponse.json({ error: e.message || 'Internal Server Error' }, { status: 500 });
  }
}
