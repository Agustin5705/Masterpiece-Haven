export async function loginUser(email: string, password: string) {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/users/login`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      }
    );

    if (!response.ok) {
      return { success: false, message: "Invalid login credentials." };
    }

    const data = await response.json();
    return {
      success: true,
      token: data.token.trim(),
      userId: data.user.id,
    };
  } catch {
    return { success: false, message: "Login failed." };
  }
}
