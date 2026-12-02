export function Dashboard() {
  return (
    <div className="flex flex-col h-full w-full overflow-hidden">
      <div className="border-b border-border-subtle">
        <h1 className="p-4 text-3xl text-text-main font-bold">Dashboard</h1>
      </div>

      <div className="md:w-80 w-full flex-1 border-r border-border-subtle min-h-0">
        <div className="flex h-full flex-col">
          <div className="p-4 flex items-center gap-4">
          </div>
          <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain">
            <div className="p-4 flex flex-col gap-y-4">
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
