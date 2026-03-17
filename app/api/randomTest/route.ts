export async function GET() {
  const value = await new Promise<string>((resolve) => {
    setTimeout(() => {
      resolve(`${Math.random()}`);
    }, 2000);
  });

  // 必须返回Response类型的
  return Response.json({ value });
}
