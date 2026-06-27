import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import ChallengeCard from '@/components/ChallengeCard'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const challenges = await prisma.challenge.findMany({
    include: {
      author: true,
      _count: { select: { participations: true } },
    },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div>
      {/* Hero */}
      <div className="text-center py-16 mb-10">
        <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-1.5 text-sm text-indigo-400 mb-6">
          🎓 Plateforme étudiante
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
          Relève des défis,<br />
          <span className="text-indigo-400">progresse ensemble</span>
        </h1>
        <p className="text-slate-400 text-lg max-w-xl mx-auto mb-8">
          Publie des défis techniques, participe à ceux des autres et montre ce que tu sais faire.
        </p>
        <div className="flex gap-3 justify-center flex-wrap">
          <Link href="/challenges/create" className="btn-primary">
            Créer un défi
          </Link>
          <Link href="/profile/create" className="btn-secondary">
            Créer mon profil
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-10">
        {[
          { label: 'Défis publiés', value: challenges.length },
          { label: 'Participations', value: challenges.reduce((a, c) => a + c._count.participations, 0) },
          { label: 'Catégories', value: [...new Set(challenges.map(c => c.category))].length },
        ].map((s) => (
          <div key={s.label} className="card text-center">
            <div className="text-3xl font-bold text-indigo-400">{s.value}</div>
            <div className="text-xs text-slate-500 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Challenges list */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-semibold text-white">Tous les défis</h2>
        <span className="text-sm text-slate-500">{challenges.length} défi{challenges.length !== 1 ? 's' : ''}</span>
      </div>

      {challenges.length === 0 ? (
        <div className="card text-center py-16">
          <div className="text-4xl mb-3">🏁</div>
          <p className="text-slate-400">Aucun défi pour l&apos;instant.</p>
          <Link href="/challenges/create" className="btn-primary inline-block mt-4">
            Créer le premier défi
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {challenges.map((c) => (
            <ChallengeCard
              key={c.id}
              id={c.id}
              title={c.title}
              description={c.description}
              category={c.category}
              authorName={c.author.name}
              participationCount={c._count.participations}
              createdAt={c.createdAt.toISOString()}
            />
          ))}
        </div>
      )}
    </div>
  )
}
