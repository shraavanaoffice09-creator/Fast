export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen px-6 py-12">
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-10">
        {children}
      </main>
    </div>
  );
}
