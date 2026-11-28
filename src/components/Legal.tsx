import Header from "./Header";

export interface LegalSection { title: string; body: string[] }

export default function Legal({ title, updated, intro, sections }: { title: string; updated: string; intro: string; sections: LegalSection[] }) {
  return (
    <>
      <Header />
      <main className="container-x max-w-3xl pt-10">
        <h1 className="font-display text-5xl md:text-6xl">{title}</h1>
        <p className="font-sub text-sm mt-3">Last updated: {updated}</p>
        <p className="font-sub mt-8 leading-relaxed">{intro}</p>
        {sections.map((s) => (
          <section key={s.title} className="mt-10">
            <h2 className="font-display text-2xl">{s.title}</h2>
            {s.body.map((p, i) => <p key={i} className="font-sub text-[15px] leading-relaxed mt-3">{p}</p>)}
          </section>
        ))}
      </main>
    </>
  );
}
