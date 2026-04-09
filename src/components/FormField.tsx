import type { ReactNode } from 'react';

type FormFieldProps = {
  label: string;
  children: ReactNode;
  className?: string;
};

export const FormField = ({ label, children, className = '' }: FormFieldProps) => {
  return (
    <div className={`space-y-1 ${className}`}>
      <p className="px-1 text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
      {children}
    </div>
  );
};
