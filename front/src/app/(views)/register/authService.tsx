import { IRegisterPayload } from "@/app/interfaces/registerpayload";

export async function registerUser(userData: IRegisterPayload) {
  const { name, email, password, address, phone } = userData;
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/users/register`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, address, phone }),
      }
    );

    if (!response.ok) {
      return {
        success: false,
        message: "An error occurred during registration. Please try again.",
      };
    }

    const data = await response.json();
    console.log("Register successful:", data);
    return { success: true };
  } catch {
    return {
      success: false,
      message: "An unknown error occurred.",
    };
  }
}
