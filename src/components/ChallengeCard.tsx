import Link from 'next/link'

const CATEGORY_COLORS: Record<string, string> = {
  Web: 'bg-blue-500/20 text-blue-400',
  Mobile: 'bg-green-500/20 text-green-400',
  Data: 'bg-purple-500/20 text-purple-400',
  Design: 'bg-pink-500/20 text-pink-400',
  General: 'bg-slate-500/20 text-slate-400',
}

interface Props {
  id: string
  title: string
  description: string
  category: string
  authorName: string
  participationCount: number
  createdAt: string
}

export default function ChallengeCard({
  id, title, description, category, authorName, participationCount, createdAt
}: Props) {
  const color = CATEGORY_COLORS[category] ?? CATEGORY_COLORS.General

  return (
    <Link href={`/challenges/${id}`}>
      <div className="card group cursor-pointer">
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="font-semibold text-white group-hover:text-indigo-400 transition-colors line-clamp-1">
            {title}
          </h3>
          <span className={`badge shrink-0 ${color}`}>{category}</span>
        </div>
        <p className="text-slate-400 text-sm line-clamp-2 mb-4">{description}</p>
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>par <span className="text-slate-300">{authorName}</span></span>
          <span>{participationCount} participation{participationCount !== 1 ? 's' : ''}</span>
        </div>
      </div>
    </Link>
  )
}
