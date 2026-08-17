import { NextResponse } from 'next/server';
import { generateVirtualTryOn } from '@/lib/youcam/apparel-vto';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { personImage, garmentImage, garmentCategory, garmentColor, garmentName } = body;

    if (!personImage || !garmentImage) {
      return NextResponse.json(
        { error: 'Missing person image or garment image for virtual try-on.' },
        { status: 400 }
      );
    }

    const vtoResult = await generateVirtualTryOn({
      personImage,
      garmentImage,
      garmentCategory,
      garmentColor,
      garmentName,
    });

    return NextResponse.json(vtoResult);
  } catch (error: any) {
    console.error('Apparel VTO API Route Error:', error);
    return NextResponse.json(
      { error: error?.message || 'Virtual Try-On generation failed. Please try another garment photo.' },
      { status: 500 }
    );
  }
}
