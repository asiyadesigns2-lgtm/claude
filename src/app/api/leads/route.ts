import { NextRequest, NextResponse } from "next/server";
import { getLeads, addLead, updateLead, deleteLead } from "@/lib/leads";

export async function GET() {
  return NextResponse.json({ leads: getLeads() });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const lead = addLead({
    name: body.name || "Unknown",
    industry: body.industry || "",
    role: body.role || "",
    location: body.location || "",
    profile: body.profile || "",
    bantScore: body.bantScore,
    bantSummary: body.bantSummary,
    status: body.status || "new",
  });
  return NextResponse.json({ lead }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const body = await req.json();
  if (!body.id) {
    return NextResponse.json({ error: "id is required" }, { status: 400 });
  }
  const lead = updateLead(body.id, body.updates || {});
  if (!lead) {
    return NextResponse.json({ error: "Lead not found" }, { status: 404 });
  }
  return NextResponse.json({ lead });
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "id is required" }, { status: 400 });
  }
  const ok = deleteLead(id);
  if (!ok) {
    return NextResponse.json({ error: "Lead not found" }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}
