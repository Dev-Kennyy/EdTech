const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
const schoolId = process.env.NEXT_PUBLIC_API_SCHOOL_ID;

interface GuardianInfo {
  name: string;
  relationship: string;
  email: string;
  phone: string;
  occupation: string;
  address: string;
}

export interface AddStudentPayload {
  surname: string;
  middleName: string;
  lastName: string;
  dob: string;
  nationality: string;
  gender: string;
  religion: string;
  bloodGroup: string;
  medicalConditions: string;
  admissionDate: string;
  className: string;
  guardian: GuardianInfo;
}

export async function addStudent(data: AddStudentPayload) {
  try {
    const response = await fetch(`${baseUrl}/schools/${schoolId}/students`, {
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
    console.error("Add Student failed:", msg);

    throw new Error(msg || "Something went wrong");
  }
}
