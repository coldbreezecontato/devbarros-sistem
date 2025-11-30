import { getServerSession } from "@/lib/session";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await getServerSession();
  const firstName =
    session?.user?.name?.split(" ")[0] ??
    session?.user?.email?.split("@")[0] ??
    "Usuário";

  const systems = [
    {
      title: "Baixar vídeos Pinterest",
      desc: "Cole o link e baixe vídeos em alta qualidade.",
      href: "/dashboard/pinterest",
      color: "from-blue-500/40 to-blue-700/40",
      glow: "shadow-blue-500/20",
    },
    {
      title: "Sorteios Automáticos",
      desc: "Gere ganhadores de forma rápida e transparente.",
      href: "/dashboard/sorteio",
      color: "from-purple-500/40 to-purple-700/40",
      glow: "shadow-purple-500/20",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0A0D14] text-white px-6 py-12">

      {/* HEADER */}
      <div className="max-w-5xl mx-auto mb-12">
        <h1 className="text-3xl font-semibold mb-1">
          Olá,{" "}
          <span className="bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            {firstName}
          </span>
        </h1>
        <p className="text-zinc-400 text-sm">
          Selecione um sistema para começar.
        </p>
      </div>

      {/* GRID */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {systems.map((s, i) => (
          <Link
            key={i}
            href={s.href}
            className={`
              group relative overflow-hidden rounded-2xl
              bg-[#10141C] border border-white/5 
              p-6 shadow-lg shadow-black/40
              hover:shadow-xl hover:${s.glow}
              transition-all duration-300
            `}
          >

            {/* BACKGROUND GRADIENT DECORATION */}
            <div
              className={`
                absolute inset-0 opacity-0 group-hover:opacity-100
                bg-linear-to-br ${s.color}
                blur-2xl transition-all duration-700
              `}
            />

            {/* CONTENT */}
            <div className="relative z-10">
              <h3
                className="
                text-xl font-semibold mb-2 
                transition-all duration-300
                group-hover:text-white
                "
              >
                {s.title}
              </h3>

              <p
                className="
                text-sm text-zinc-400 
                transition-all duration-300 
                group-hover:text-zinc-300
                "
              >
                {s.desc}
              </p>

              <div className="mt-4 text-xs font-medium text-zinc-500 group-hover:text-blue-400 flex items-center gap-1">
                Acessar ferramenta →
              </div>
            </div>

          </Link>
        ))}

      </div>

      {/* FOOTER */}
      <footer className="max-w-5xl mx-auto mt-14 pt-6 border-t border-white/5 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} DevBarros — Plataforma Premium de Ferramentas
      </footer>
    </div>
  );
}
