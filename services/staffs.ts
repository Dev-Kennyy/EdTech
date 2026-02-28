const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
const schoolId = process.env.NEXT_PUBLIC_API_SCHOOL_ID;

export async function getStaffs() {
  try {
    const response = await fetch(`${baseUrl}/schools/${schoolId}/staff`, {
      method: "GET",
    });

    const data = await response.json().catch(() => null);

    console.log("Status:", response.status);
    console.log("Response Data:", data);

    if (!response.ok) {
      throw new Error(
        data?.message || `Request failed with status ${response.status}`,
      );
    }

    return data;
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : String(error);
    console.error("Get staffs error:", msg);
    throw new Error(msg || "Something went wrong");
  }
}


//!STAFF MEETING