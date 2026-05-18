function App() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-950">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-6 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-3 border-b border-stone-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-wide text-emerald-700">
              TickTick Summary
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-stone-950">
              Completed task history
            </h1>
          </div>
          <p className="max-w-xl text-sm leading-6 text-stone-600">
            Import a TickTick CSV export to visualize completed tasks by day and inspect the
            tasks behind each date.
          </p>
        </header>

        <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="flex min-h-[540px] flex-col gap-6">
            <section
              aria-labelledby="import-title"
              className="rounded-lg border border-dashed border-stone-300 bg-white p-6"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 id="import-title" className="text-base font-semibold text-stone-950">
                    CSV import
                  </h2>
                  <p className="mt-1 text-sm leading-6 text-stone-600">
                    CSV parsing will run locally in the browser.
                  </p>
                </div>
                <button
                  type="button"
                  className="inline-flex items-center justify-center rounded-md bg-emerald-700 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:ring-offset-2"
                >
                  Choose CSV
                </button>
              </div>
            </section>

            <section aria-labelledby="heatmap-title" className="rounded-lg border border-stone-200 bg-white p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 id="heatmap-title" className="text-base font-semibold text-stone-950">
                    Completion heatmap
                  </h2>
                  <p className="mt-1 text-sm text-stone-600">
                    The imported task history will appear here.
                  </p>
                </div>
                <div className="text-sm font-medium text-stone-500">12 months</div>
              </div>

              <div className="mt-8 grid grid-cols-12 gap-2">
                {Array.from({ length: 84 }, (_, index) => (
                  <div
                    key={index}
                    className="aspect-square rounded-sm border border-stone-200 bg-stone-100"
                    aria-hidden="true"
                  />
                ))}
              </div>
            </section>
          </div>

          <aside aria-labelledby="details-title" className="rounded-lg border border-stone-200 bg-white p-6">
            <h2 id="details-title" className="text-base font-semibold text-stone-950">
              Day details
            </h2>
            <div className="mt-8 rounded-md bg-stone-100 p-4">
              <p className="text-sm font-medium text-stone-700">No day selected</p>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                Select a heatmap day after importing a CSV to see completed tasks for that date.
              </p>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}

export default App;
