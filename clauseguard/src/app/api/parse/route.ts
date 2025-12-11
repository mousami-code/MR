import { NextRequest, NextResponse } from 'next/server';

// Dynamic import for server-side only modules
async function parsePDF(buffer: Buffer): Promise<string> {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const pdfParse = require('pdf-parse');
  const data = await pdfParse(buffer);
  return data.text;
}

async function parseDOCX(buffer: Buffer): Promise<string> {
  const mammoth = await import('mammoth');
  const result = await mammoth.extractRawText({ buffer });
  return result.value;
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    
    const fileName = file.name.toLowerCase();
    let text = '';

    if (fileName.endsWith('.pdf')) {
      text = await parsePDF(buffer);
    } else if (fileName.endsWith('.docx')) {
      text = await parseDOCX(buffer);
    } else if (fileName.endsWith('.doc')) {
      // For .doc files, try mammoth (limited support)
      try {
        text = await parseDOCX(buffer);
      } catch {
        return NextResponse.json(
          { error: 'Legacy .doc format not fully supported. Please convert to .docx or .pdf' },
          { status: 400 }
        );
      }
    } else {
      return NextResponse.json(
        { error: 'Unsupported file format. Please upload PDF or DOCX.' },
        { status: 400 }
      );
    }

    if (!text || text.trim().length < 50) {
      return NextResponse.json(
        { error: 'Could not extract text from document. The file may be scanned or image-based.' },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      text: text.trim(),
      wordCount: text.split(/\s+/).length,
      characterCount: text.length,
    });
    
  } catch (error) {
    console.error('Parse error:', error);
    return NextResponse.json(
      { error: 'Failed to parse document. Please try again.' },
      { status: 500 }
    );
  }
}

