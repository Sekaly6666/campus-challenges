import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Create sample students
  const alice = await prisma.student.upsert({
    where: { email: 'alice@campus.ci' },
    update: {},
    create: {
      name: 'Alice Kouadio',
      email: 'alice@campus.ci',
      bio: 'Développeuse fullstack passionnée par React et Node.js',
    },
  })

  const bob = await prisma.student.upsert({
    where: { email: 'bob@campus.ci' },
    update: {},
    create: {
      name: 'Bob Traoré',
      email: 'bob@campus.ci',
      bio: 'Étudiant en développement mobile',
    },
  })

  // Create sample challenges
  const c1 = await prisma.challenge.create({
    data: {
      title: 'Clone du site Wikipedia',
      description: 'Crée une page Wikipedia-like avec HTML/CSS pur. Elle doit avoir une sidebar de navigation, un contenu principal avec des sections et une table des matières.',
      category: 'Web',
      authorId: alice.id,
    },
  })

  const c2 = await prisma.challenge.create({
    data: {
      title: 'API REST CRUD complète',
      description: 'Développe une API REST avec Node.js/Express pour gérer des livres. CRUD complet avec validation des données.',
      category: 'Web',
      authorId: bob.id,
    },
  })

  await prisma.challenge.create({
    data: {
      title: 'Dashboard de données',
      description: 'Crée un dashboard avec des graphiques interactifs (Chart.js ou Recharts) qui affiche des données fictives de ventes.',
      category: 'Data',
      authorId: alice.id,
    },
  })

  // Create sample participations
  await prisma.participation.create({
    data: {
      text: "J'ai réalisé le clone avec Flexbox et CSS Grid. La table des matières est générée dynamiquement en JS.",
      link: 'https://github.com/bob/wikipedia-clone',
      studentId: bob.id,
      challengeId: c1.id,
    },
  })

  await prisma.participation.create({
    data: {
      text: "API complète avec Express + validation avec Joi. Tests avec Postman inclus.",
      link: 'https://github.com/alice/api-livres',
      studentId: alice.id,
      challengeId: c2.id,
    },
  })

  console.log('✅ Seed terminé !')
  console.log(`ID Alice: ${alice.id}`)
  console.log(`ID Bob: ${bob.id}`)
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(() => prisma.$disconnect())
