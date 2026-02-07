import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get("secret");

  if (secret !== process.env.SANITY_WEBHOOK_SECRET) {
    return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const type = body?._type;

    // Revalidate based on document type
    if (type === "post") {
      revalidateTag("posts", "max");
    } else if (type === "category") {
      revalidateTag("categories", "max");
    } else if (type === "gallery") {
      revalidateTag("galleries", "max");
    } else if (type === "mapRoute") {
      revalidateTag("mapRoutes", "max");
    }

    return NextResponse.json({ revalidated: true, type });
  } catch {
    return NextResponse.json(
      { message: "Error revalidating" },
      { status: 500 }
    );
  }
}
