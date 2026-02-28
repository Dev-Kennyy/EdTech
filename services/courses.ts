const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
const schoolId = process.env.NEXT_PUBLIC_API_SCHOOL_ID;

interface CreateCoursePayload {
  courseName: string;
  className: string;
  department: string;
  term: string;
  creditHours: number;
}

export async function createCourse(data: CreateCoursePayload) {
  try {
    const response = await fetch(`${baseUrl}/schools/${schoolId}/courses`, {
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
    console.error("Create course error:", msg);

    throw new Error(msg || "Something went wrong");
  }
}
