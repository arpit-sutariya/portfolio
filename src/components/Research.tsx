import { RESEARCH } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

export default function Research() {
  return (
    <section id="research" className="py-20 md:py-28">
      <div className="mx-auto max-w-page px-5 md:px-10">
        <SectionHeader
          index="03"
          label="Research"
          title={
            <>
              Published <em>papers</em>
            </>
          }
        />

        {RESEARCH.map((r) => (
          <Reveal key={r.title}>
            <article className="rule grid gap-6 border-t py-8 md:grid-cols-12 md:gap-8 md:py-10">
              <div className="md:col-span-3">
                <p className="font-mono text-[0.72rem] tabular-nums">
                  {r.venue} {r.year}
                </p>
                <p className="mt-1 text-[0.8rem] text-muted">{r.kind}</p>
              </div>

              <div className="md:col-span-9">
                <h3 className="font-serif text-[clamp(1.4rem,2.2vw,1.75rem)] leading-[1.1]">
                  {r.title}
                </h3>
                <p className="mt-3 max-w-2xl text-[0.92rem] leading-[1.65]">{r.summary}</p>

                <ul className="mt-5 max-w-3xl space-y-2.5">
                  {r.bullets.map((b) => (
                    <li
                      key={b}
                      className="relative pl-4 text-[0.86rem] leading-[1.7] text-muted before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2 before:bg-muted/60"
                    >
                      {b}
                    </li>
                  ))}
                </ul>

                <dl className="rule mt-6 grid max-w-xl grid-cols-3 border-t pt-4">
                  {r.metrics.map((m, i) => (
                    <div key={m.label} className={i > 0 ? "rule border-l pl-4" : "pr-4"}>
                      <dt className="sr-only">{m.label}</dt>
                      <dd className="font-serif text-[1.5rem] leading-none">{m.value}</dd>
                      <dd className="mt-1.5 text-[0.72rem] leading-snug text-muted">{m.label}</dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-5 font-mono text-[0.7rem] text-muted">
                  {r.tech.join("  ·  ")}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
