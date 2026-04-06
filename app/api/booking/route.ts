export async function POST(req: Request) {
  const body = await req.json();

  const booking = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    type: body.type || "booking",
    status: "pending",
    routeDay: null,
    ...body,
  };

  console.log("[Scoopy Paws Booking]", JSON.stringify(booking, null, 2));

  return Response.json({ success: true, bookingId: booking.id });
}
