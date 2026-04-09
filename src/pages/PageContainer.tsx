export const PageContainer = ({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) => {
  return (
    <div className="space-y-4">
      <header className="rounded-3xl bg-white/80 p-6 shadow-sm ring-1 ring-slate-100 backdrop-blur">
        <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
        <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
      </header>
      {children}
    </div>
  );
};
