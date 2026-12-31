// Web3Forms access keys are public form identifiers, not secret API credentials.
// Use the existing Vercel setting at request time. The browser submits directly
// because Web3Forms restricts server submissions on its free plan.
export const dynamic = "force-dynamic";

export function GET() {
  const accessKey = process.env.CONTACT_FORM_KEY?.trim();
  const headers = {
    "Cache-Control": "no-store, max-age=0",
    "X-Content-Type-Options": "nosniff",
  };
  if (!accessKey)
    return Response.json(
      { error: "Contact is temporarily unavailable." },
      { status: 503, headers },
    );
  return Response.json({ accessKey }, { headers });
}
