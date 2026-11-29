import { NextRequest, NextResponse } from "next/server";

// Route Handler proxy ke endpoint native Google Gemini di backend (`/api/image`).
// Seluruh generasi gambar dikelola penuh di backend menggunakan SDK resmi `@google/genai`.

function resolveBackendBaseUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_BACKEND_URL || "").trim();
  if (raw) {
    return raw.replace(/\/+$/, "").replace(/\/api$/, "");
  }
  return process.env.NODE_ENV === "development"
    ? "http://localhost:8000"
    : "https://axioma-be.onrender.com";
}

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const rawPrompt = (searchParams.get("prompt") || "").trim();
  if (!rawPrompt) {
    return NextResponse.json(
      { error: "Parameter prompt wajib diisi." },
      { status: 400 }
    );
  }

  const aspectRatio = (searchParams.get("aspectRatio") || "").trim();
  const fresh = searchParams.get("fresh") === "1";

  const upstreamQuery = new URLSearchParams({ prompt: rawPrompt });
  if (aspectRatio) upstreamQuery.set("aspectRatio", aspectRatio);
  if (fresh) upstreamQuery.set("fresh", "1");

  const upstreamUrl = `${resolveBackendBaseUrl()}/api/image?${upstreamQuery.toString()}`;

  try {
    const upstreamRes = await fetch(upstreamUrl, {
      headers: {
        Accept: "image/jpeg,image/png,image/webp,application/json",
      },
      signal: req.signal,
    });

    if (!upstreamRes.ok) {
      const errJson = await upstreamRes.json().catch(() => null);
      return NextResponse.json(
        {
          error:
            (typeof errJson?.error === "string" && errJson.error) ||
            "Layanan pembuatan media sedang tidak tersedia sementara. Silakan coba lagi beberapa saat nanti.",
          code: errJson?.code || "media_gen_failed",
        },
        { status: upstreamRes.status }
      );
    }

    const contentType = upstreamRes.headers.get("content-type") || "image/jpeg";
    const buffer = Buffer.from(await upstreamRes.arrayBuffer());

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": fresh ? "no-store" : "private, max-age=3600",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? `Gagal menghubungkan layanan gambar: ${err.message}`
            : "Gagal memuat gambar saat ini.",
      },
      { status: 502 }
    );
  }
}
