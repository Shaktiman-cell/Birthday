export interface SharedPlace {
  id: string;
  plateNumber: string;
  roleTitle: string;
  poeticHeading: string;
  imagePath: string;
  imageAlt: string;
  accentHex: string;
  poeticProse: string;
  whisperedNote: string;
}

export const HERO_COPY = {
  kicker: 'For Laataa · On Her Birthday',
  title: 'Written Beneath Towering Clouds',
  subtitle:
    'If Fyodor Dostoevsky had stood in our quiet meadow to wish you a happy birthday, he would have pointed to our home in the clouds, our little red shop, and our morning bridge—and whispered only your name, Laataa.',
  epigraphQuote:
    '“May your sky be always clear, may your sweet smile be always bright and untroubled, and may you be blessed for every quiet moment of light you have given to my heart.”',
  epigraphSource: 'After Dostoevsky, White Nights · For Laataa',
};

export const SHARED_PLACES: SharedPlace[] = [
  {
    id: 'our-home',
    plateNumber: 'I',
    roleTitle: 'Our Home',
    poeticHeading: 'Two Yellow Windows Above the Lavender Clouds',
    imagePath: '/assets/aistudio/image_5f94f98b.png',
    imageAlt:
      'A wooden house on stilts perched high in glowing lavender and peach clouds at dusk, with warm yellow lit windows and wooden stairs',
    accentHex: '#6B5B8E',
    poeticProse:
      'Dostoevsky wrote of lonely rooms in cold stone cities; ours climbs wooden stairs straight into soft lavender clouds. Even with laundry swaying on the rail, those two warm yellow windows glow like a quiet promise—that wherever you are, Laataa, the whole rushing world softens into shelter.',
    whisperedNote:
      'Just you, me, and two yellow windows burning softly above the evening clouds.',
  },
  {
    id: 'our-shop',
    plateNumber: 'II',
    roleTitle: 'Our Shop',
    poeticHeading: 'The Little Red Stall & Blue Bicycle in the Grass',
    imagePath: '/assets/aistudio/image_2cf37c5b.png',
    imageAlt:
      'A red wooden roadside shop standing on bright green meadow grass with a blue bicycle beside potted plants under a towering white cloud',
    accentHex: '#B84A39',
    poeticProse:
      'Down where the grass grows bright beneath one towering summer cloud stands our humble red shop—a blue bicycle resting beside potted leaves and glass jars of small everyday joys. To love someone truly is to cherish these ordinary afternoons side by side, turning work into laughter.',
    whisperedNote:
      'Two wheels waiting outside, potted green leaves, and an endless blue sky over our corner.',
  },
  {
    id: 'our-morning-view',
    plateNumber: 'III',
    roleTitle: 'Our Daily Morning View',
    poeticHeading: 'The Lantern Bridge Before the World Wakes',
    imagePath: '/assets/aistudio/image_11309d05.png',
    imageAlt:
      'A weathered wooden plank bridge crossing calm blue water sparkling with golden lights toward a distant house under a crimson dawn sky, with a glowing amber lantern',
    accentHex: '#B84B52',
    poeticProse:
      'Every dawn begins for us on this weathered wooden bridge over still blue water, while a single amber lantern keeps watch and the horizon blushes crimson behind our distant roof. With you beside me, Laataa, even crossing into an unknown morning feels calm and unafraid.',
    whisperedNote:
      'Still water, one steady lantern, and crimson dawn breaking over our morning walk.',
  },
];

export const SEALED_LETTER = {
  salutation: 'My dearest Laataa,',
  dateLine: 'Birthday Letter · Kept Beside Our Three Worlds',
  paragraphs: [
    'In Dostoevsky’s pages, a single human soul can become an entire universe, turning silence into warmth just by existing. Looking at our meadow swing, our timber home in the lavender clouds, our little red shop in the sunlit grass, and our lantern-lit morning bridge—every single scene is only luminous because you walk inside it.',
    'On your birthday, I wish you mornings as gentle and crimson-bright as that bridge over still water, afternoons as honest and joyful as our shop beneath the white cloud, and evenings where our yellow windows always shine for you with peace.',
    'Happy Birthday, Laataa. Thank you for making ordinary life feel like poetry.',
  ],
  signOff: 'With all my heart,',
  signature: 'Yours, Always',
};

export const CLOSING_LINE =
  'HOGYE IMPRESS HOGYA GUSSA THNDA CHL AB AAJA MAKEOUT KRTE H YHA BADALON K BICH MEIN';
