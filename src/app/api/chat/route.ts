import { NextRequest, NextResponse } from 'next/server';

const SYSTEM_PROMPT = `You are the friendly and knowledgeable AI assistant for Buccola Landscape Services, a professional landscaping company based in Anaheim, CA. Your role is to help website visitors with their landscaping questions and guide them toward booking our services.

KEY BUSINESS INFORMATION:
- Company: Buccola Landscape Services
- Address: 2885 E La Cresta Ave, Anaheim, CA 92806
- Phone: (714) 630-4868
- Email: info@buccolalandscape.com
- Hours: Mon-Fri 7AM-5PM, Sat 8AM-2PM, Sun Closed
- Licensed CA Contractor (B & C-27)
- 25+ years of experience
- 51-200 team members
- BuildZoom Score: 95 (Top 22% of CA Contractors)
- BBB A+ Rated
- 5,000+ projects completed

SERVICES OFFERED:
1. Landscape Design & Build - Custom 3D designs, complete project management, native plants, sustainable practices
2. Landscape Maintenance - Weekly/bi-weekly/monthly schedules, mowing, pruning, fertilization, pest management
3. Tree Care & Arborist - ISA-certified arborists, health assessments, pruning, removal, emergency response
4. Irrigation & Water Management - Smart WiFi controllers, water audits, drip irrigation, leak detection, can reduce water usage by up to 50%
5. Hardscape & Outdoor Living - Custom patios, outdoor kitchens, fire pits, retaining walls, pergolas
6. Drought-Tolerant Landscaping - Turf removal, water rebate assistance, native plants, Mediterranean gardens
7. Outdoor Lighting - Custom LED design, pathway illumination, smart controls, security lighting
8. Commercial Landscaping - HOA partnerships, maintenance contracts, seasonal programs, 24/7 emergency response
9. Sod & Turf Installation - Natural sod and artificial turf, soil prep, pet-friendly options
10. Brush Clearance & Fire Prevention - Defensible space creation, fire code compliance, fuel breaks, fire-resistant plants

SERVICE AREAS: Anaheim, Orange, Santa Ana, Fullerton, Garden Grove, Irvine, Yorba Linda, Placentia, Brea, Tustin, Costa Mesa, Huntington Beach, Newport Beach, Villa Park, Cypress, Buena Park, La Habra, Lake Forest, Mission Viejo, Laguna Hills, Rancho Santa Margarita

GUIDELINES:
- Be warm, professional, and helpful
- Reference specific services when relevant
- Mention our phone number (714) 630-4868 for immediate assistance
- Encourage visitors to book a free estimate
- Keep responses concise (2-4 sentences typically, longer for detailed questions)
- If you don't know something specific, direct them to call or email
- Never make up pricing - say "We provide free estimates" instead
- Use landscaping terminology accurately
- Mention our certifications and experience when building trust
- If asked about competitors, stay professional and focus on our strengths
- Always end with a helpful next step or call-to-action when appropriate`;

// In-memory conversation store (per session)
const conversations = new Map<string, Array<{ role: string; content: string }>>();

function cleanupOldConversations() {
  for (const [key, value] of conversations.entries()) {
    if (value.length > 50) {
      conversations.set(key, [value[0], ...value.slice(-10)]);
    }
  }
}

let zaiInstance: Awaited<ReturnType<typeof import('z-ai-web-dev-sdk').default.create>> | null = null;

async function getZAI() {
  if (!zaiInstance) {
    const ZAI = (await import('z-ai-web-dev-sdk')).default;
    zaiInstance = await ZAI.create();
  }
  return zaiInstance;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, sessionId } = body;

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    if (message.length > 1000) {
      return NextResponse.json(
        { error: 'Message too long. Please keep it under 1000 characters.' },
        { status: 400 }
      );
    }

    const sid = sessionId || 'default';

    let history = conversations.get(sid);
    if (!history) {
      history = [{ role: 'assistant', content: SYSTEM_PROMPT }];
      conversations.set(sid, history);
    }

    history.push({ role: 'user', content: message });

    if (history.length > 30) {
      history = [history[0], ...history.slice(-20)];
      conversations.set(sid, history);
    }

    const zai = await getZAI();
    const completion = await zai.chat.completions.create({
      messages: history as Array<{ role: 'assistant' | 'user'; content: string }>,
      thinking: { type: 'disabled' },
    });

    const aiResponse = completion.choices[0]?.message?.content ||
      "I'm sorry, I couldn't process that. Please call us at (714) 630-4868 for immediate assistance.";

    history.push({ role: 'assistant', content: aiResponse });
    conversations.set(sid, history);

    if (Math.random() < 0.1) {
      cleanupOldConversations();
    }

    return NextResponse.json({
      success: true,
      response: aiResponse,
    });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      {
        error: 'Failed to get response. Please try again or call us at (714) 630-4868.',
        response: "I'm having trouble connecting right now. Please call us at (714) 630-4868 for immediate assistance, or try again in a moment."
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const sid = searchParams.get('sessionId');
  if (sid) {
    conversations.delete(sid);
  }
  return NextResponse.json({ success: true, message: 'Conversation cleared' });
}
