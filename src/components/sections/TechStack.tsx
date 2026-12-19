import { skillCategories } from "@/data/skills";

export function TechStack() {
  return (
    <section
      id="stack"
      className="border-b border-[#27272A]/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="mb-12 space-y-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#3B82F6]">
            03 / TECHNICAL STACK
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-[#FAFAFA] sm:text-4xl">
            Tools I Use to Build.
          </h2>
          <p className="max-w-xl text-sm text-[#A1A1AA]">
            A focused matrix of languages, systems tools, retrieval frameworks,
            and databases I work with directly.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => (
            <div
              key={category.id}
              className={`rounded-xl border border-[#27272A] bg-[#141416] p-6 ${
                idx === 0 ? "lg:col-span-1" : ""
              }`}
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-semibold text-[#FAFAFA]">
                    {category.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#71717A]">
                    {category.subtitle}
                  </p>
                </div>
                <span className="font-mono text-[10px] text-[#52525B]">
                  0{idx + 1}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-[#27272A] bg-[#0C0C0E] px-2.5 py-1.5 font-mono text-xs text-[#D4D4D8] transition-colors hover:border-[#3F3F46]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
