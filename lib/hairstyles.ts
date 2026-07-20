export interface Hairstyle {
  id: string;
  name: string;
  gender: 'male' | 'female' | 'unisex';
  description: string;
  bestFor: {
    faceShapes: string[];
    hairTypes: string[];
  };
  thumbnailPrompt: string;
  imageUrl: string;
}

export const HAIRSTYLES: Hairstyle[] = [
  {
    id: 'buzz-cut',
    name: 'Classic Buzz Cut',
    gender: 'male',
    description: 'Ultra-short, uniform length cut that highlights strong facial bone structure and strong jawlines.',
    bestFor: {
      faceShapes: ['oval', 'square', 'diamond'],
      hairTypes: ['straight', 'wavy', 'curly', 'coily']
    },
    thumbnailPrompt: 'Ultra short clean buzz cut on a modern minimalist profile',
    imageUrl: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'textured-crop',
    name: 'Textured Crop Fade',
    gender: 'male',
    description: 'Short sides with textured layers on top and a blunt micro fringe for a clean, effortless modern finish.',
    bestFor: {
      faceShapes: ['oval', 'round', 'heart'],
      hairTypes: ['straight', 'wavy']
    },
    thumbnailPrompt: 'Modern textured crop fade haircut with forward blunt fringe',
    imageUrl: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'classic-pompadour',
    name: 'Volume Pompadour',
    gender: 'male',
    description: 'High-volume swept-back top with tapered sides, adding vertical height and elegant symmetry.',
    bestFor: {
      faceShapes: ['round', 'square', 'oval'],
      hairTypes: ['straight', 'wavy']
    },
    thumbnailPrompt: 'Sleek modern pompadour haircut with high top volume',
    imageUrl: 'https://images.unsplash.com/photo-1517832606589-715069745ed7?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'modern-quiff',
    name: 'Messy Modern Quiff',
    gender: 'male',
    description: 'Textured upward and backward flow with natural movement, balancing roundness with structure.',
    bestFor: {
      faceShapes: ['oval', 'round', 'diamond'],
      hairTypes: ['straight', 'wavy', 'curly']
    },
    thumbnailPrompt: 'Casual upward swept quiff haircut with natural texture',
    imageUrl: 'https://images.unsplash.com/photo-1618077360395-f3068be8e001?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'side-part-fade',
    name: 'Classic Side Part',
    gender: 'male',
    description: 'Timeless defined lateral part with clean tapered sides for a sharp, executive aesthetic.',
    bestFor: {
      faceShapes: ['oval', 'square', 'oblong'],
      hairTypes: ['straight', 'wavy']
    },
    thumbnailPrompt: 'Sharp classic side part hairstyle with clean taper fade',
    imageUrl: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'disconnected-undercut',
    name: 'Disconnected Undercut',
    gender: 'male',
    description: 'Sharp contrast between closely shaved sides and a long textured top brushed back or to the side.',
    bestFor: {
      faceShapes: ['oval', 'square', 'heart'],
      hairTypes: ['straight', 'wavy']
    },
    thumbnailPrompt: 'Bold disconnected undercut with long brushed top',
    imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'french-crop',
    name: 'French Crop with Fringe',
    gender: 'male',
    description: 'Low-maintenance short cut with short sides and horizontal forward fringe.',
    bestFor: {
      faceShapes: ['oval', 'oblong', 'diamond'],
      hairTypes: ['straight', 'wavy']
    },
    thumbnailPrompt: 'French crop cut with neat forward textured fringe',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'curly-fringe-fade',
    name: 'Curly Top Fade',
    gender: 'male',
    description: 'Short tapered sides highlighting a rich, springy high-top curly crown.',
    bestFor: {
      faceShapes: ['oval', 'square', 'heart'],
      hairTypes: ['curly', 'coily']
    },
    thumbnailPrompt: 'Mid fade haircut showcasing natural curly top volume',
    imageUrl: 'https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'slicked-back-undercut',
    name: 'Slicked Back Undercut',
    gender: 'unisex',
    description: 'Smooth backwards combed hair with neat sides for a sophisticated, sleek look.',
    bestFor: {
      faceShapes: ['oval', 'square', 'diamond'],
      hairTypes: ['straight', 'wavy']
    },
    thumbnailPrompt: 'Sleek backward combed hair with precise side tapers',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'man-bun-fade',
    name: 'Man Bun Fade',
    gender: 'male',
    description: 'Long top tied back into a neat crown bun, paired with crisp skin-faded sides.',
    bestFor: {
      faceShapes: ['oval', 'diamond', 'square'],
      hairTypes: ['straight', 'wavy', 'curly']
    },
    thumbnailPrompt: 'Top node bun hairstyle with clean drop fade',
    imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'pixie-cut',
    name: 'Classic Pixie Cut',
    gender: 'female',
    description: 'Short cropped layers around the head with soft crown volume and gentle side wisps.',
    bestFor: {
      faceShapes: ['oval', 'heart', 'round'],
      hairTypes: ['straight', 'wavy']
    },
    thumbnailPrompt: 'Soft chic short pixie haircut accentuating jawline',
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'textured-bob',
    name: 'Textured Chin-Length Bob',
    gender: 'female',
    description: 'Versatile chin-skimming cut with subtle razored ends that frame the jaw line.',
    bestFor: {
      faceShapes: ['oval', 'heart', 'diamond'],
      hairTypes: ['straight', 'wavy']
    },
    thumbnailPrompt: 'Modern chin length textured bob with soft beach waves',
    imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'curtain-bangs-layers',
    name: 'Curtain Bangs with Long Layers',
    gender: 'female',
    description: 'Center-parted face-framing fringe opening gracefully outward over cascading long layers.',
    bestFor: {
      faceShapes: ['oval', 'round', 'square', 'oblong'],
      hairTypes: ['straight', 'wavy', 'curly']
    },
    thumbnailPrompt: 'Sweeping curtain bangs framing face with long bouncy layers',
    imageUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'long-shag',
    name: 'Modern Shag Cut',
    gender: 'female',
    description: 'Choppy crown layers, feathered edges, and airy bang coverage for effortless rock-chic texture.',
    bestFor: {
      faceShapes: ['oval', 'square', 'diamond', 'oblong'],
      hairTypes: ['straight', 'wavy', 'curly']
    },
    thumbnailPrompt: 'Feathered 70s inspired modern shag hairstyle with wispy bangs',
    imageUrl: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'wolf-cut',
    name: 'Edgy Wolf Cut',
    gender: 'unisex',
    description: 'Hybrid of the shag and mullet with voluminous wild top layers tapering into thin longer strands.',
    bestFor: {
      faceShapes: ['oval', 'round', 'heart'],
      hairTypes: ['straight', 'wavy', 'curly']
    },
    thumbnailPrompt: 'Dynamic wolf cut with heavy textured layers and wispy ends',
    imageUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'sleek-lob',
    name: 'Sleek Long Bob (Lob)',
    gender: 'female',
    description: 'Shoulder-length polished blunt cut that elongates the neck line.',
    bestFor: {
      faceShapes: ['round', 'heart', 'square'],
      hairTypes: ['straight']
    },
    thumbnailPrompt: 'Glass hair sleek long bob falling gracefully to shoulders',
    imageUrl: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'blunt-bangs-layers',
    name: 'Blunt Bangs & Straight Layers',
    gender: 'female',
    description: 'Bold straight-across eyebrow fringe paired with sleek vertical cascading lengths.',
    bestFor: {
      faceShapes: ['oval', 'oblong'],
      hairTypes: ['straight']
    },
    thumbnailPrompt: 'Precision blunt full bangs with straight long hair',
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'bantu-knots',
    name: 'Sculpted Bantu Knots',
    gender: 'female',
    description: 'Geometric partitioned sections twisted into neat spiraled mini knots across the crown.',
    bestFor: {
      faceShapes: ['oval', 'heart', 'diamond'],
      hairTypes: ['coily', 'curly']
    },
    thumbnailPrompt: 'High fashion geometric Bantu knots protective hairstyle',
    imageUrl: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'sculpted-afro',
    name: 'Classic Rounded Afro',
    gender: 'unisex',
    description: 'Full spherical halo celebrating dense natural coily volume and crown symmetry.',
    bestFor: {
      faceShapes: ['oval', 'square', 'heart'],
      hairTypes: ['coily']
    },
    thumbnailPrompt: 'Full voluminous rounded natural Afro hairstyle',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'cornrow-braids',
    name: 'Precision Cornrow Braids',
    gender: 'unisex',
    description: 'Clean parallel or custom geometric scalp braids offering a sharp, long-lasting silhouette.',
    bestFor: {
      faceShapes: ['oval', 'square', 'diamond'],
      hairTypes: ['curly', 'coily']
    },
    thumbnailPrompt: 'Neat symmetrical cornrow braids scalp hairstyle',
    imageUrl: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'box-braids',
    name: 'Long Box Braids',
    gender: 'female',
    description: 'Individual square-parted long braided extensions creating elegant vertical flow.',
    bestFor: {
      faceShapes: ['oval', 'round', 'square'],
      hairTypes: ['curly', 'coily']
    },
    thumbnailPrompt: 'Long cascading box braids draped over shoulders',
    imageUrl: 'https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'modern-mullet',
    name: 'Textured Modern Mullet',
    gender: 'unisex',
    description: 'Business in the front with cropped top bangs, tapering to shoulder-length flow in the back.',
    bestFor: {
      faceShapes: ['oval', 'diamond', 'square'],
      hairTypes: ['straight', 'wavy', 'curly']
    },
    thumbnailPrompt: 'Edgy modern textured mullet haircut',
    imageUrl: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'asymmetrical-pixie',
    name: 'Asymmetrical Pixie',
    gender: 'female',
    description: 'One side cut ultra-short while the top and opposite fringe sweep dramatically across the forehead.',
    bestFor: {
      faceShapes: ['round', 'oval', 'heart'],
      hairTypes: ['straight', 'wavy']
    },
    thumbnailPrompt: 'Sleek side-swept asymmetrical pixie cut',
    imageUrl: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'shoulder-curly-shag',
    name: 'Voluminous Curly Shag',
    gender: 'female',
    description: 'Bouncy ringlets layered to reduce weight and boost natural crown volume.',
    bestFor: {
      faceShapes: ['oval', 'square', 'oblong'],
      hairTypes: ['curly']
    },
    thumbnailPrompt: 'Shoulder length bouncy natural curly shag with fringe',
    imageUrl: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'tapered-curly-cut',
    name: 'Tapered Curly Crop',
    gender: 'unisex',
    description: 'Cropped closely around the nape and ears while preserving lush curly height on top.',
    bestFor: {
      faceShapes: ['oval', 'heart', 'diamond'],
      hairTypes: ['curly', 'coily']
    },
    thumbnailPrompt: 'Tapered sides with natural springy curly top',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'medium-beach-waves',
    name: 'Mid-Length Beach Waves',
    gender: 'female',
    description: 'Relaxed S-pattern waves falling softly past the collarbone with effortless movement.',
    bestFor: {
      faceShapes: ['oval', 'round', 'heart', 'square'],
      hairTypes: ['wavy', 'straight']
    },
    thumbnailPrompt: 'Effortless mid length beach wave hairstyle',
    imageUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'half-up-top-knot',
    name: 'Half-Up Top Knot',
    gender: 'unisex',
    description: 'Upper crown section bound into a quick casual knot while lower strands flow freely.',
    bestFor: {
      faceShapes: ['oval', 'round', 'heart'],
      hairTypes: ['straight', 'wavy', 'curly']
    },
    thumbnailPrompt: 'Trendy half up top knot bun with loose lower strands',
    imageUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'textured-fade-fringe',
    name: 'Crop Fade with Forward Fringe',
    gender: 'male',
    description: 'Tight taper fade on sides with defined forward brushed textured strands.',
    bestFor: {
      faceShapes: ['oval', 'oblong', 'diamond'],
      hairTypes: ['straight', 'wavy']
    },
    thumbnailPrompt: 'Crisp high fade with textured forward fringe',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80'
  }
];

export function getHairstyleById(id: string): Hairstyle | undefined {
  return HAIRSTYLES.find((h) => h.id === id);
}
