export async function GET() {
  return new Promise<string>((resolve) => {
    setTimeout(() => {
      resolve(`${Math.random()}`);
    }, 2000);
  });
}
