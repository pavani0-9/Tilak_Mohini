import { WeddingEvent, Blessing, StoryMilestone } from '../types';

export const WEDDING_DETAILS = {
  groomName: 'Tilak',
  brideName: 'Mohini',
  weddingDate: '2026-12-10T20:34:00+05:30', // 10 DEC 2026 at 8:34 PM IST
  displayDate: 'Thursday, 10th December 2026',
  muhurthamTime: '8:34 PM',
  //muhurthamDetails: 'Vrishabha Lagnam Auspicious Sumuhurtham (Jeelakarra Bellam)',
  venueName: 'Sri Venkateswara Sri Krishna Devaraya Nukala Ammaji Kapu Kalyana Mandapam',
  venueLocation: 'Use Google Maps for directions',
  googleMapsUrl: 'https://share.google/nnUeNiteC9J3fC1CE',
  contactPhone: '+91 7702749414',
  contactPhone2: '+91 9550733853',
  parents: {
    groom: 'Smt. Ramadevi & Sri Gangaraju',
    bride: 'Smt. Manga Tayaru & Sri Rambabu'
    
  }
};

export const WEDDING_EVENTS: WeddingEvent[] = [
  {
    id: 'haldi',
    title: 'Haldi',
    teluguTitle: 'హల్దీ',
    date: '2026-12-09',
    displayDate: 'Wednesday, 09th December 2026',
    time: '7:00 PM onwards',
    venue: 'At our Home',
    address: 'Ravikampadu, 534451',
    description: 'The auspicious ceremony where fragrant turmeric paste and sandalwood are lovingly applied with blessings and floral petals.',
    attire: 'Sunny Yellows, Mustard, Floral Prints & Festive Cottons',
    attireColorHint: '#F59E0B',
    iconName: 'Sparkles',
    isMuhurtham: false
  },
  {
    id: 'kalyanam',
    title: 'Sumuhurtham & Kalyana Mahotsavam',
    teluguTitle: 'శుభముహూర్తం & కల్యాణ మహోత్సవం',
    date: '2026-12-10',
    displayDate: 'Thursday, 10th December 2026',
    time: '7:30 PM onwards',
    muhurthamTime: '8:34 PM (Auspicious Jeelakarra-Bellam)',
    venue: WEDDING_DETAILS.venueName,
    address: WEDDING_DETAILS.venueLocation,
    mapsUrl: WEDDING_DETAILS.googleMapsUrl,
    description: `The sacred moment of eternal union: Jeelakarra Bellam placement at the auspicious ${WEDDING_DETAILS.muhurthamTime} Muhurtham, Mangalasutra Dharana, Talambralu, and Saptapadi around the holy fire.`,
    attire: 'Regal Kanjeevaram Pattu Sarees, Silk Dhotis & Traditional Kurta Sets',
    attireColorHint: '#991B1B',
    iconName: 'HeartHandshake',
    isMuhurtham: true
  },

   {
    id: 'Reception',
    title: ' Reception',
    teluguTitle: 'రిసెప్షన్',
    date: '2026-12-12',
    displayDate: 'Saturday, 12th December 2026',
    time: '10:30 AM onwards',
    venue: 'Sri satya kalyanamandapam',
    address: 'Guravaigudem',
      mapsUrl: 'https://maps.app.goo.gl/bMbYUS4eauWveZAt6',
    description: 'Everyone is requested to attend the reception. Celebrate the newlyweds with family, friends, music, and a festive gathering.',
    attire: 'Regal Kanjeevaram Pattu Sarees, Silk Dhotis & Traditional Kurta Sets',
    attireColorHint: '#991B1B',
    iconName: 'HeartHandshake',
    isMuhurtham: false,
    mustAttend: true
  }
];

export const STORY_MILESTONES: StoryMilestone[] = [
  {
    yearOrPhase: 'The Serendipity',
    title: 'When Worlds Aligned',
    description: 'Introduced by dear family, our first conversation started as a brief hello and effortlessly turned into hours of shared laughter, values, and common dreams.',
    quote: '"From that very first conversation, every little detail just felt right."'
  },
  {
    yearOrPhase: 'The Connection',
    title: 'Conversations & Growing Closer',
    description: 'From endless phone calls and sharing our daily lives to discovering our dreams, lifestyles, and compatibility. Somewhere between the laughter, late-night talks, and little moments, we found ourselves falling for each other. ❤️'
  },
  {
    yearOrPhase: 'The Blessing',
    title: 'Two Families, One Heart',
    description: 'With the warm blessings of our parents and elders, the families came together in jubilation, officially sealing the engagement with joy and sweet mithai.',
    quote: '"Blessed by our roots, nurtured by love, ready for our lifetime."'
  },
  {
    yearOrPhase: 'The Sumuhurtham',
    title: 'Beginning of Forever',
    description: 'On 10 December 2026 at 8:34 PM, surrounded by our beloved family and friends, we take the seven sacred steps into eternity.',
    quote: '"We cannot wait to celebrate this divine milestone with you!"'
  }
];

export const INITIAL_BLESSINGS: Blessing[] = [
  {
    id: '1',
    name: 'Bhargav & Family .',
    relationOrCity: 'Family,Ravikampadu',
    message: 'Wishing Tilak & Mohini a lifetime filled with deep companionship, radiant joy, and enduring prosperity. May Lord Venkateshwara bless this wonderful pair!',
    tag: '🪷 Mangalashasanam',
    timestamp: '2 hours ago',
    likes: 18
  },
  {
    id: '2',
    name: 'Nandhini & Family',
    relationOrCity: 'sister,Vijaywada',
    message: 'So incredibly thrilled for you both! Tilak, welcome to the family celebrations, and Mohini, you are going to look stunning in Kanjeevaram silk! Counting down to 10th Dec!',
    tag: '💐 Best Wishes',
    timestamp: '5 hours ago',
    likes: 24
  },
  {
    id: '3',
    name: 'Anirudh & Friends',
    relationOrCity: 'Close Friends, Dallas',
    message: 'From college days to this auspicious Muhurtham! Heartiest congratulations Tilak & Mohini. Looking forward to dancing our hearts out at the Sangeet!',
    tag: '✨ Eternal Love',
    timestamp: 'Yesterday',
    likes: 31
  },
  {
    id: '4',
    name: 'Navya Family',
    relationOrCity: 'Elder Blessing, yadavole',
    message: 'శుభమస్తు! మేమిద్దరికీ ఆయురారోగ్య ఐశ్వర్యాలు ప్రసాదించాలని కోరుకుంటున్నాము. సుముహూర్తాన జీలకర్ర-బెల్లం సమర్పించి సుఖసంతోషాలతో వర్ధిల్లాలి.',
    tag: '🪔 Shubh Vivah',
    timestamp: '2 days ago',
    likes: 42
  }
];
