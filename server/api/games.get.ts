interface Game {
  id: string
  slug: string
  title: string
  description: string
  thumbnail: string
  category: string
  rating: number
  plays: number
  isFeatured: boolean
  isNew: boolean
  gameUrl: string
}

const games: Game[] = [
  {
    id: '1',
    slug: 'cosmic-defender',
    title: 'Cosmic Defender',
    description: 'Defend the galaxy from waves of alien invaders in this fast-paced space shooter. Upgrade your ship, unlock powerful weapons, and save the universe!',
    thumbnail: 'https://picsum.photos/seed/cosmic/400/300',
    category: 'Action',
    rating: 4.8,
    plays: 125400,
    isFeatured: true,
    isNew: false,
    gameUrl: 'https://games.poki.com/458330/iframe',
  },
  {
    id: '2',
    slug: 'mind-maze',
    title: 'Mind Maze',
    description: 'Navigate through increasingly complex puzzles that challenge your logic and spatial reasoning. Over 200 hand-crafted levels!',
    thumbnail: 'https://picsum.photos/seed/maze/400/300',
    category: 'Puzzle',
    rating: 4.6,
    plays: 89200,
    isFeatured: true,
    isNew: false,
    gameUrl: 'https://games.poki.com/458330/iframe',
  },
  {
    id: '3',
    slug: 'realm-of-legends',
    title: 'Realm of Legends',
    description: 'Embark on an epic adventure through a world of magic and wonder. Build your character, join guilds, and conquer dungeons!',
    thumbnail: 'https://picsum.photos/seed/realm/400/300',
    category: 'RPG',
    rating: 4.9,
    plays: 210300,
    isFeatured: true,
    isNew: false,
    gameUrl: 'https://games.poki.com/458330/iframe',
  },
  {
    id: '4',
    slug: 'turbo-drift',
    title: 'Turbo Drift',
    description: 'Feel the adrenaline as you drift around impossible corners at breakneck speeds. Customize your car and race against the world!',
    thumbnail: 'https://picsum.photos/seed/drift/400/300',
    category: 'Racing',
    rating: 4.5,
    plays: 156700,
    isFeatured: true,
    isNew: true,
    gameUrl: 'https://games.poki.com/458330/iframe',
  },
  {
    id: '5',
    slug: 'chess-empire',
    title: 'Chess Empire',
    description: 'Master the classic game of chess with AI opponents of varying difficulties. Learn strategies, solve puzzles, and climb the leaderboard.',
    thumbnail: 'https://picsum.photos/seed/chess/400/300',
    category: 'Strategy',
    rating: 4.7,
    plays: 67800,
    isFeatured: false,
    isNew: false,
    gameUrl: 'https://games.poki.com/458330/iframe',
  },
  {
    id: '6',
    slug: 'bubble-pop-party',
    title: 'Bubble Pop Party',
    description: 'Pop colorful bubbles in this addictive casual game! Match 3 or more bubbles of the same color and clear the board.',
    thumbnail: 'https://picsum.photos/seed/bubble/400/300',
    category: 'Casual',
    rating: 4.3,
    plays: 234500,
    isFeatured: false,
    isNew: false,
    gameUrl: 'https://games.poki.com/458330/iframe',
  },
  {
    id: '7',
    slug: 'shadow-quest',
    title: 'Shadow Quest',
    description: 'Explore dark dungeons, fight fearsome creatures, and unravel ancient mysteries in this atmospheric side-scrolling adventure.',
    thumbnail: 'https://picsum.photos/seed/shadow/400/300',
    category: 'Adventure',
    rating: 4.8,
    plays: 91400,
    isFeatured: true,
    isNew: true,
    gameUrl: 'https://games.poki.com/458330/iframe',
  },
  {
    id: '8',
    slug: 'pixel-soccer',
    title: 'Pixel Soccer',
    description: 'Fast-paced pixel art soccer game with simple controls and intense matches. Play against friends or AI in exciting tournaments!',
    thumbnail: 'https://picsum.photos/seed/soccer/400/300',
    category: 'Sports',
    rating: 4.4,
    plays: 142300,
    isFeatured: false,
    isNew: false,
    gameUrl: 'https://games.poki.com/458330/iframe',
  },
  {
    id: '9',
    slug: 'neon-blaster',
    title: 'Neon Blaster',
    description: 'Blast your way through neon-lit stages filled with enemies. Collect power-ups, dodge bullets, and achieve the highest score!',
    thumbnail: 'https://picsum.photos/seed/neon/400/300',
    category: 'Action',
    rating: 4.6,
    plays: 178900,
    isFeatured: false,
    isNew: true,
    gameUrl: 'https://games.poki.com/458330/iframe',
  },
  {
    id: '10',
    slug: 'word-wizard',
    title: 'Word Wizard',
    description: 'Test your vocabulary in this challenging word puzzle game. Find hidden words, solve anagrams, and compete with players worldwide.',
    thumbnail: 'https://picsum.photos/seed/word/400/300',
    category: 'Puzzle',
    rating: 4.5,
    plays: 54600,
    isFeatured: false,
    isNew: false,
    gameUrl: 'https://games.poki.com/458330/iframe',
  },
  {
    id: '11',
    slug: 'dragon-riders',
    title: 'Dragon Riders',
    description: 'Tame mighty dragons and soar through the skies! Complete quests, battle rival riders, and become the ultimate Dragon Master.',
    thumbnail: 'https://picsum.photos/seed/dragon/400/300',
    category: 'RPG',
    rating: 4.7,
    plays: 113500,
    isFeatured: false,
    isNew: false,
    gameUrl: 'https://games.poki.com/458330/iframe',
  },
  {
    id: '12',
    slug: 'speed-rush',
    title: 'Speed Rush',
    description: 'Race against time on futuristic tracks with anti-gravity vehicles. Unlock new tracks, vehicles, and compete in galactic championships!',
    thumbnail: 'https://picsum.photos/seed/speed/400/300',
    category: 'Racing',
    rating: 4.4,
    plays: 98700,
    isFeatured: false,
    isNew: false,
    gameUrl: 'https://games.poki.com/458330/iframe',
  },
  {
    id: '13',
    slug: 'tower-siege',
    title: 'Tower Siege',
    description: 'Build impenetrable defenses and launch cunning attacks in this tower defense strategy game. Research new technologies and outsmart opponents.',
    thumbnail: 'https://picsum.photos/seed/tower/400/300',
    category: 'Strategy',
    rating: 4.6,
    plays: 76200,
    isFeatured: false,
    isNew: true,
    gameUrl: 'https://games.poki.com/458330/iframe',
  },
  {
    id: '14',
    slug: 'candy-crush-saga',
    title: 'Candy Match Saga',
    description: 'Match delicious candies in this sweet puzzle adventure! Hundreds of levels with unique challenges and power-ups to discover.',
    thumbnail: 'https://picsum.photos/seed/candy/400/300',
    category: 'Casual',
    rating: 4.2,
    plays: 345100,
    isFeatured: false,
    isNew: false,
    gameUrl: 'https://games.poki.com/458330/iframe',
  },
  {
    id: '15',
    slug: 'ninja-escape',
    title: 'Ninja Escape',
    description: 'Guide a skilled ninja through deadly traps and enemy fortresses. Use stealth, agility, and an arsenal of ninja tools to survive!',
    thumbnail: 'https://picsum.photos/seed/ninja/400/300',
    category: 'Adventure',
    rating: 4.5,
    plays: 87300,
    isFeatured: false,
    isNew: false,
    gameUrl: 'https://games.poki.com/458330/iframe',
  },
  {
    id: '16',
    slug: 'basket-slam',
    title: 'Basket Slam',
    description: 'Experience exciting basketball action with intuitive controls. Perform slam dunks, three-pointers, and dominate the court!',
    thumbnail: 'https://picsum.photos/seed/basket/400/300',
    category: 'Sports',
    rating: 4.3,
    plays: 65400,
    isFeatured: false,
    isNew: false,
    gameUrl: 'https://games.poki.com/458330/iframe',
  },
]

export default defineEventHandler((event) => {
  const query = getQuery(event)
  let filtered = [...games]

  // Category filter
  if (query.category && typeof query.category === 'string') {
    filtered = filtered.filter(
      (g) => g.category.toLowerCase() === query.category!.toString().toLowerCase(),
    )
  }

  // Search filter
  if (query.q && typeof query.q === 'string') {
    const search = query.q.toLowerCase()
    filtered = filtered.filter(
      (g) =>
        g.title.toLowerCase().includes(search) ||
        g.description.toLowerCase().includes(search) ||
        g.category.toLowerCase().includes(search),
    )
  }

  // Featured filter
  if (query.featured === 'true') {
    filtered = filtered.filter((g) => g.isFeatured)
  }

  // Sort
  if (query.sort === 'popular') {
    filtered.sort((a, b) => b.plays - a.plays)
  } else if (query.sort === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating)
  } else if (query.sort === 'newest') {
    filtered = filtered.filter((g) => g.isNew).concat(filtered.filter((g) => !g.isNew))
  }

  return {
    games: filtered,
    total: filtered.length,
    categories: [...new Set(games.map((g) => g.category))],
  }
})
