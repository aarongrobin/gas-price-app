import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

async function fetchChicagoGasPrice(): Promise<string | null> {
  const res = await fetch("https://gasprices.aaa.com/?state=IL", {
    next: { revalidate: 0 },
  });
  const html = await res.text();

  const chicagoIdx = html.indexOf("Chicago Metro");
  if (chicagoIdx === -1) return null;

  const searchArea = html.substring(chicagoIdx, chicagoIdx + 2000);
  const currentIdx = searchArea.indexOf("Current Avg");
  if (currentIdx === -1) return null;

  const afterCurrent = searchArea.substring(currentIdx);
  const match = afterCurrent.match(/\$([\d.]+)/);

  return match ? match[1] : null;
}

export async function GET() {
  try {
    const price = await fetchChicagoGasPrice();
    if (!price) {
      return NextResponse.json(
        { error: "Could not fetch price" },
        { status: 500 }
      );
    }
    return NextResponse.json({ price, date: new Date().toLocaleDateString("en-US") });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
