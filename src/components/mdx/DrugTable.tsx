interface DrugTableProps {
  children: React.ReactNode;
}

export function DrugTable({ children }: DrugTableProps) {
  return (
    <div className="my-6 overflow-x-auto rounded-xl border border-[var(--card-border)]">
      <table className="w-full text-sm border-collapse">
        {children}
      </table>
    </div>
  );
}
