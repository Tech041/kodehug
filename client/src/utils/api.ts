// Replace with your real backend call
export async function subscribe(email: string): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 600));
  console.log("Subscribed:", email);
}
