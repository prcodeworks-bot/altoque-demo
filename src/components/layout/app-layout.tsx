import Link from "next/link";

type AppLayoutProps = {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
};

export default function AppLayout({
  title,
  subtitle,
  children,
}: AppLayoutProps) {
  return (
    <main className="min-h-screen bg-neutral-50 px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-red-600">
              Altoque
            </p>
            <h1 className="mt-1 text-4xl font-bold tracking-tight text-black">
              {title}
            </h1>
            {subtitle ? (
              <p className="mt-3 text-base text-neutral-600">{subtitle}</p>
            ) : null}
          </div>

          <Link
            href="/"
            className="rounded-2xl border border-neutral-300 bg-white px-5 py-2.5 text-sm font-medium text-black shadow-sm transition hover:bg-neutral-100"
          >
            Volver
          </Link>
        </div>

        {children}
      </div>
    </main>
  );
}