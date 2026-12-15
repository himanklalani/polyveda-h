import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongoose';
import { Enquiry } from '@/models/Enquiry';
import { SITE_CONFIG } from '@/data/siteConfig';

const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const MAX_REQUESTS = 5;
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

function getRateLimitStatus(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + ONE_DAY_MS });
    return true;
  }

  if (record.count < MAX_REQUESTS) {
    record.count += 1;
    return true;
  }

  return false;
}

export async function POST(req: Request) {
  try {
    const forwardedFor = req.headers.get('x-forwarded-for');
    const clientIp =
      forwardedFor?.split(',')[0]?.trim() ||
      req.headers.get('x-real-ip')?.trim() ||
      '';

    if (clientIp && !getRateLimitStatus(clientIp)) {
      return NextResponse.json(
        {
          error: `Too many requests from this network. Please email ${SITE_CONFIG.email} directly.`,
        },
        { status: 429 }
      );
    }

    const body = await req.json();
    const {
      fullName,
      companyName,
      email,
      phone,
      industry,
      primaryChallenge,
      solutionType,
      estimatedVolume,
      projectDetails,
      source,
    } = body;

    if (!fullName || !companyName || !email || !phone || !projectDetails) {
      return NextResponse.json(
        { error: 'Please complete all required fields.' },
        { status: 400 }
      );
    }

    const conn = await dbConnect();
    if (!conn) {
      return NextResponse.json(
        {
          error: `Unable to store your request right now. Please email ${SITE_CONFIG.email} directly so nothing is missed.`,
        },
        { status: 503 }
      );
    }

    const newEnquiry = await Enquiry.create({
      fullName,
      companyName,
      email,
      phone,
      industry: industry || 'Other',
      primaryChallenge: primaryChallenge || '',
      solutionType: solutionType || '',
      estimatedVolume: estimatedVolume || '',
      projectDetails,
      source: source || 'ContactPage',
    });

    return NextResponse.json({ success: true, data: newEnquiry }, { status: 201 });
  } catch (error) {
    console.error('Enquiry API Error:', error);
    return NextResponse.json(
      { error: `Something went wrong submitting your request. Please email ${SITE_CONFIG.email}.` },
      { status: 500 }
    );
  }
}
