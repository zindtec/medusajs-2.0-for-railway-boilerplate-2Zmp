/**
 * Health check endpoint for Railway (and other platforms).
 * Excluded from middleware so it returns 200 even when backend/regions are misconfigured.
 */
export const dynamic = "force-dynamic"
export async function GET() {
  return new Response(JSON.stringify({ status: "ok" }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  })
}
