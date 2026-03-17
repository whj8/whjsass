export default async function Page() {
  const y = await new Promise<string>((resolve, reject) => {
    setTimeout(() => {
      resolve(`${Math.random()}`);
    }, 3000);
  });
  return <div>{y}</div>;
}
