import { NextResponse } from "next/server";
import { z } from "zod";
import { couponDiscount } from "@/lib/coupons";

const schema = z.object({
  code: z.string().trim().min(3).max(24),
  amount: z.coerce.number().nonnegative(),
});

export async function GET(request: Request) {
  const parsed = schema.safeParse(Object.fromEntries(new URL(request.url).searchParams));
  if (!parsed.success) return NextResponse.json({ error: "Invalid coupon request." }, { status: 400 });

  const result = couponDiscount(parsed.data.code, parsed.data.amount);
  if (!result) {
    return NextResponse.json({ error: "কুপনটি প্রযোজ্য নয়।" }, { status: 400 });
  }

  return NextResponse.json(result);
}
