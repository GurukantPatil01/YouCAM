import { NextResponse } from 'next/server';
import { analyzeSkin } from '@/lib/youcam/skin-analysis';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { image } = body;

    if (!image) {
      return NextResponse.json(
        { error: 'No image provided. Please upload a clear front-facing photo.' },
        { status: 400 }
      );
    }

    const result = await analyzeSkin(image);
    return NextResponse.json(result);
  } catch (error: any) {
    console.error('Skin Analysis API Route Error:', error);
    return NextResponse.json(
      { error: error?.message || 'We couldn\'t analyze this photo. Try a clearer front-facing image with good lighting.' },
      { status: 500 }
    );
  }
}
