import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Static badge catalog — matches the prototype's BADGES definitions.
// The unlock condition (streaks, totals, etc.) is business logic evaluated
// against a user's stats at runtime, not stored data; see lib/gamification.ts.
const BADGES = [
  { id: "first", label: "Premier jour", description: "Boucler ton premier journal" },
  { id: "week", label: "Une semaine", description: "7 jours d'affilée" },
  { id: "month", label: "Un mois", description: "30 jours d'affilée" },
  { id: "client", label: "Premier client", description: "Décrocher un client" },
  { id: "prospects", label: "100 prospects", description: "100 prospects contactés au total" },
  { id: "hundred", label: "Cent jours", description: "100 journaux complétés" },
];

async function main() {
  for (const badge of BADGES) {
    await prisma.badge.upsert({
      where: { id: badge.id },
      update: { label: badge.label, description: badge.description },
      create: badge,
    });
  }
  console.log(`Seeded ${BADGES.length} badges.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
