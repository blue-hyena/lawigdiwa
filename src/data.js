export const facebookPosts = [
  {
    id: 'fb-2026-stevie',
    title: 'Mindanao Art earns Asia-Pacific recognition',
    text: 'Mindanao Art, presented with Lawig Diwa and partners, receives regional recognition for turning a public venue into a living art experience.',
    category: 'announcement',
    status: 'approved',
    publishedAt: '2026-04-20',
    facebookUrl: 'https://facebook.com/lawigdiwa/posts/fb-2026-stevie',
    image: 'src/assets/hero-lawig-diwa.svg',
    relatedArtists: ['kublai-millan'],
    relatedEdition: 'mindanao-art-2025',
    relatedProgram: null
  },
  {
    id: 'fb-2025-ssf',
    title: 'Shared tools for artists open in Malagos',
    text: 'The Shared Service Facility gives Mindanao artists access to production tools, from large-format printing to 3D printing and laser work.',
    category: 'program',
    status: 'approved',
    publishedAt: '2025-07-10',
    facebookUrl: 'https://facebook.com/lawigdiwa/posts/fb-2025-ssf',
    image: 'src/assets/hero-lawig-diwa.svg',
    relatedArtists: ['kublai-millan'],
    relatedEdition: null,
    relatedProgram: 'mindanext'
  },
  {
    id: 'fb-2025-davao-occidental',
    title: 'Davao Occidental joins the floor',
    text: 'Artists and cultural makers from Davao Occidental join Mindanao Art with works that bring local practice into the wider public conversation.',
    category: 'event',
    status: 'approved',
    publishedAt: '2025-09-21',
    facebookUrl: 'https://facebook.com/lawigdiwa/posts/fb-2025-davao-occidental',
    image: 'src/assets/hero-lawig-diwa.svg',
    relatedArtists: ['aiza-solijon', 'jhonrey-balane'],
    relatedEdition: 'mindanao-art-2025',
    relatedProgram: null
  },
  {
    id: 'fb-2026-clay-workshop',
    title: 'Clay workshop documentation pending review',
    text: 'A new batch of workshop images is ready for review before it appears on the public site.',
    category: 'workshop',
    status: 'pending',
    publishedAt: '2026-01-27',
    facebookUrl: 'https://facebook.com/lawigdiwa/posts/fb-2026-clay-workshop',
    image: 'src/assets/hero-lawig-diwa.svg',
    relatedArtists: ['kublai-millan'],
    relatedEdition: null,
    relatedProgram: 'community-workshops'
  }
];

export const artists = [
  {
    id: 'kublai-millan',
    name: 'Kublai Millan',
    aliases: ['Rey Mudjahid Ponce Millan', 'Kublai Ponce Millan'],
    region: 'Davao / Mindanao',
    mediums: ['Monumental sculpture', 'Painting', 'Public art'],
    bio: 'Artist, cultural worker, and Lawig Diwa president known for large public works, Mindanao-centered imagery, and artist mentoring.',
    image: 'src/assets/hero-lawig-diwa.svg',
    links: ['https://kublaiart.com/']
  },
  {
    id: 'jeff-bangot',
    name: 'Jeff Bangot',
    aliases: ['Jefferson Bangot'],
    region: 'Davao City',
    mediums: ['Painting', 'Art education', 'Mentoring'],
    bio: 'Artist and educator connected to Lawig Diwa workshops and student-centered art activity.',
    image: 'src/assets/hero-lawig-diwa.svg',
    links: []
  },
  {
    id: 'victor-dumaguing',
    name: 'Victor Dumaguing',
    aliases: ['Victor Augustus Dumaguing'],
    region: 'Davao City',
    mediums: ['Painting', 'Mentoring', 'Art education'],
    bio: 'Artist and mentor involved in Lawig Diwa programs, workshops, and regional artist development.',
    image: 'src/assets/hero-lawig-diwa.svg',
    links: []
  },
  {
    id: 'waway-saway',
    name: 'Waway Saway',
    aliases: ['Datu Waway Linsahay Saway'],
    region: 'Bukidnon',
    mediums: ['Soil painting', 'Music', 'Community art'],
    bio: 'Talaandig cultural worker and artist whose practice has shaped soil painting and community-based creative exchange.',
    image: 'src/assets/hero-lawig-diwa.svg',
    links: []
  },
  {
    id: 'aiza-solijon',
    name: 'Aiza Solijon',
    aliases: [],
    region: 'Mindanao',
    mediums: ['Painting', 'Emerging practice'],
    bio: 'Emerging artist connected to Lawig Diwa mentoring and exhibition activity.',
    image: 'src/assets/hero-lawig-diwa.svg',
    links: []
  },
  {
    id: 'jhonrey-balane',
    name: 'Jhonrey Balane',
    aliases: [],
    region: 'Bukidnon / Mindanao',
    mediums: ['Painting', 'Community immersion'],
    bio: 'Artist participant whose work appears in Lawig Diwa-linked exhibitions and community-centered programs.',
    image: 'src/assets/hero-lawig-diwa.svg',
    links: []
  }
];

export const artworks = [
  {
    id: 'art-durian-city',
    title: 'Durian City Signal',
    artistId: 'kublai-millan',
    medium: 'Public sculpture study',
    year: '2025',
    image: 'src/assets/hero-lawig-diwa.svg',
    source: 'Mindanao Art public archive',
    permissionStatus: 'sample',
    inquiryTarget: 'contact'
  },
  {
    id: 'art-booth-current',
    title: 'Booth Current',
    artistId: 'aiza-solijon',
    medium: 'Acrylic on canvas',
    year: '2025',
    image: 'src/assets/hero-lawig-diwa.svg',
    source: 'Mindanao Art 2025',
    permissionStatus: 'sample',
    inquiryTarget: 'contact'
  },
  {
    id: 'art-soil-line',
    title: 'Soil Line',
    artistId: 'waway-saway',
    medium: 'Soil painting',
    year: '2024',
    image: 'src/assets/hero-lawig-diwa.svg',
    source: 'Program documentation',
    permissionStatus: 'sample',
    inquiryTarget: 'contact'
  },
  {
    id: 'art-making-space',
    title: 'Making Space',
    artistId: 'jeff-bangot',
    medium: 'Mixed media',
    year: '2023',
    image: 'src/assets/hero-lawig-diwa.svg',
    source: 'Workshop archive',
    permissionStatus: 'sample',
    inquiryTarget: 'contact'
  },
  {
    id: 'art-map-pulse',
    title: 'Map Pulse',
    artistId: 'victor-dumaguing',
    medium: 'Acrylic and drawing',
    year: '2024',
    image: 'src/assets/hero-lawig-diwa.svg',
    source: 'Mindanao Art 2024',
    permissionStatus: 'sample',
    inquiryTarget: 'contact'
  },
  {
    id: 'art-field-note',
    title: 'Field Note',
    artistId: 'jhonrey-balane',
    medium: 'Painting',
    year: '2025',
    image: 'src/assets/hero-lawig-diwa.svg',
    source: 'Daro immersion',
    permissionStatus: 'sample',
    inquiryTarget: 'contact'
  }
];

export const mindanaoArtEditions = [
  {
    id: 'mindanao-art-2019',
    year: '2019',
    theme: 'Traversing the River of Creativity',
    dates: 'October 4-6, 2019',
    venue: 'Gaisano Mall of Davao',
    summary: 'The first Mindanao Art gathered galleries and artists into a shared public platform.',
    heroImage: 'src/assets/hero-lawig-diwa.svg',
    galleries: ['Datu Bago Gallery', 'Bintana Art Gallery', 'Tabula Rasa', 'Piguras Davao'],
    artists: ['kublai-millan', 'jeff-bangot', 'victor-dumaguing'],
    partners: ['NCCA', 'NCAG'],
    awards: []
  },
  {
    id: 'mindanao-art-2022',
    year: '2022',
    theme: 'Aligned and Interconnected',
    dates: 'October 15-November 5, 2022',
    venue: 'The Club at Northtown',
    summary: 'A fair built around connection between artists, audiences, galleries, and Mindanao identity.',
    heroImage: 'src/assets/hero-lawig-diwa.svg',
    galleries: ['32 galleries and groups'],
    artists: ['kublai-millan', 'waway-saway'],
    partners: ['Alsons Dev', 'NCCA', 'NCAG'],
    awards: []
  },
  {
    id: 'mindanao-art-2024',
    year: '2024',
    theme: 'Art on the Edge',
    dates: 'September-October 2024',
    venue: 'SM Lanang Premier',
    summary: 'A large-scale public art event foregrounding creative pressure, innovation, and regional confidence.',
    heroImage: 'src/assets/hero-lawig-diwa.svg',
    galleries: ['34 galleries'],
    artists: ['kublai-millan', 'aiza-solijon', 'jhonrey-balane'],
    partners: ['SM Lanang', 'NCCA'],
    awards: []
  },
  {
    id: 'mindanao-art-2025',
    year: '2025',
    theme: 'Public gallery across the mall',
    dates: 'September 21-October 4, 2025',
    venue: 'SM Lanang Premier',
    summary: 'Artists from Mindanao and beyond filled the public floor with artworks, booths, and regional participation.',
    heroImage: 'src/assets/hero-lawig-diwa.svg',
    galleries: ['Mindanao artist groups and galleries'],
    artists: ['kublai-millan', 'aiza-solijon', 'jhonrey-balane'],
    partners: ['SM Lanang', 'Lawig Diwa'],
    awards: ['Gold Stevie recognized in 2026 with SM Supermalls']
  },
  {
    id: 'mindanao-art-2026',
    year: '2026',
    theme: 'Next edition in motion',
    dates: 'To be announced',
    venue: 'To be announced',
    summary: 'A forward slot for announcements, artist calls, and the next public gathering.',
    heroImage: 'src/assets/hero-lawig-diwa.svg',
    galleries: [],
    artists: [],
    partners: ['Lawig Diwa'],
    awards: []
  }
];

export const programs = [
  {
    id: 'lunang',
    name: 'Lunang',
    description: 'Mentoring and exhibition pathways for artists building grounded, public-facing practice.',
    locations: ['Mindanao'],
    outputs: ['Mentoring', 'Exhibitions', 'Artist cohorts'],
    image: 'src/assets/hero-lawig-diwa.svg'
  },
  {
    id: 'daro',
    name: 'Daro',
    description: 'Immersion-led work connecting artists with farmers, fisherfolk, and communities at the edges of the island.',
    locations: ['Davao City', 'Davao Occidental', 'Mindanao'],
    outputs: ['Field work', 'Exhibitions', 'Community documentation'],
    image: 'src/assets/hero-lawig-diwa.svg'
  },
  {
    id: 'mindanext',
    name: 'Shared Service Facility / MindaNEXT',
    description: 'Production access for artists through equipment, training, and tools that support better creative output.',
    locations: ['Balay Kalipay, Malagos'],
    outputs: ['3D printing', 'Laser cutting', 'Large-format printing'],
    image: 'src/assets/hero-lawig-diwa.svg'
  },
  {
    id: 'community-workshops',
    name: 'Community Workshops',
    description: 'Workshops with students, artists, and communities where making art becomes public participation.',
    locations: ['Davao City', 'Regional partner sites'],
    outputs: ['Painting', 'Clay', 'Mentoring'],
    image: 'src/assets/hero-lawig-diwa.svg'
  }
];

export const stories = [
  {
    id: 'story-opens-floor',
    title: 'Mindanao Art Opens the Floor',
    dek: 'The fair works because the public can walk into it, not just read about it.',
    category: 'event recap',
    image: 'src/assets/hero-lawig-diwa.svg',
    relatedPost: 'fb-2025-davao-occidental'
  },
  {
    id: 'story-tools',
    title: 'Tools Change What Artists Can Attempt',
    dek: 'The shared service facility points toward production, experimentation, and better access to markets.',
    category: 'program update',
    image: 'src/assets/hero-lawig-diwa.svg',
    relatedPost: 'fb-2025-ssf'
  },
  {
    id: 'story-recognition',
    title: 'A Public Gallery Gets Recognized',
    dek: 'Recognition matters when it validates the scale and ambition of Mindanao artists in public space.',
    category: 'announcement',
    image: 'src/assets/hero-lawig-diwa.svg',
    relatedPost: 'fb-2026-stevie'
  }
];
