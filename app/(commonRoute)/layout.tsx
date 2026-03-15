
export default function CommonLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-gray-100">Header</header>
      <main className="flex-1">
        {children}
      </main>
      <footer className="bg-gray-100">Footer</footer>
    </div>
  );
}
