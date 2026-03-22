import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const client = new OpenAI({
  baseURL: "https://api.deepseek.com/v1",
  apiKey: process.env.DEEPSEEK_API_KEY || "",
});

export async function POST(req: NextRequest) {
  try {
    const { websiteType, productService, offerType, urgencyElement, deviceTargeting } = await req.json();
    if (!productService?.trim()) {
      return NextResponse.json({ error: "Product/service is required." }, { status: 400 });
    }

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content: `You are an expert conversion rate optimization specialist. Generate compelling exit-intent popup strategies that recover abandoning visitors without being annoying or manipulative.`,
        },
        {
          role: "user",
          content: `Generate 3 exit-intent popup variations to recover abandoning visitors:

**Website Type:** ${websiteType || "E-commerce"}
**Product/Service:** ${productService}
**Offer Type:** ${offerType || "Discount"}
**Urgency Element:** ${urgencyElement || "Limited time"}
**Device Targeting:** ${deviceTargeting || "Desktop and Mobile"}

For each variation provide:

## Popup Variation [N]: [Name]
- **Headline:** (Attention-grabbing headline)
- **Body Copy:** (2-3 sentences of compelling copy)
- **CTA Button Text:** (Action button copy)
- **Offer Display:** (Specific offer details)
- **Timing Rules:** (When to trigger this popup)
- **Frequency Capping:** (How often to show)
- **Mobile Alternative:** (Mobile-specific version if different)

## Urgency & Scarcity Copy
- Timer countdown language
- Stock scarcity language
- Seasonal urgency copy

## Display Frequency Guidelines
- Cookie/session rules
- Cross-device considerations
- Do-not-disturb rules for returning visitors

## A/B Test Recommendations
- Which variation to test first
- Test priority ranking
- Key metrics to track

Format everything clearly with ### headers.`,
        },
      ],
      max_tokens: 1400,
      temperature: 0.8,
    });

    const result = completion.choices[0]?.message?.content || "";
    return NextResponse.json({ result });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Generation failed." }, { status: 500 });
  }
}
