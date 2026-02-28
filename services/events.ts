const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
const schoolId = process.env.NEXT_PUBLIC_API_SCHOOL_ID;

export interface ScheduleEventPayload {
  eventTitle: string;
  eventType: string;
  date: string;
  time: string;
  attendees: string[];
  repeat: "None" | "Daily" | "Weekly" | "Monthly";
  venueType: "Physical" | "Virtual";
  physicalVenue: string;
  virtualLink: string;
  status: "draft" | "published";
}

export async function scheduleEvent(data: ScheduleEventPayload) {
  try {
    const response = await fetch(`${baseUrl}/schools/${schoolId}/events`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const errorData = await response.json().catch(() => null);

      throw new Error(
        errorData?.message || `Request failed with status ${response.status}`,
      );
    }

    return await response.json();
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : String(error);
    console.error("Create events error:", msg);

    throw new Error(msg || "Something went wrong");
  }
}
