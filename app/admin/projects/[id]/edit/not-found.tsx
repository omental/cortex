export default function AdminProjectNotFound() {
  return (
    <section className="rounded-[28px] border border-dashed border-slate-300 bg-white/80 p-10 text-center shadow-sm">
      <h1 className="text-2xl font-semibold tracking-tight text-slate-950">Project not found</h1>
      <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600">
        This project may have been deleted or the URL is no longer valid.
      </p>
    </section>
  );
}
