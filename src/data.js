// ─────────────────────────────────────────────────────────────
//  All festival content lives here · edit freely.
// ─────────────────────────────────────────────────────────────

// ⚠ PLACEHOLDER: Maha Shivaratri 2027 is expected on 6 March 2027. Confirm before launch.
export const EVENT_START = '2027-03-06T21:00:00+05:30'
export const CONTACT_EMAIL = 'hello@mahashivarathri.lk' // ⚠ PLACEHOLDER → replace with the real inbox

export const GENRES = ['Hip-hop', 'EDM', 'Rock', 'Carnatic fusion', 'Gaana', 'Parai', 'Techno', 'Folk']

export const STATS = [
  { value: 9, suffix: ' hrs', label: 'Sacred night · 9 PM → 6 AM' },
  { value: 7, suffix: '', label: 'Ritual & musical phases' },
  { value: 24, suffix: '+', label: 'Artists confirmed so far' },
  { value: 5, suffix: '', label: 'Classical & modern dance forms' },
]

// Hours are continuous: 21 = 9 PM … 24 = midnight … 30 = 6 AM
export const PHASES = [
  {
    n: 1, from: 21, to: 23, kind: 'ritual',
    title: 'Shiva Puja & Sacred Rites', ta: 'சிவ பூஜை',
    blurb: 'The night opens with aarti, lamps and the invocation of Ganapati.',
    items: [
      ['9:00', 'Aarti, lighting of lamps & welcome'],
      ['9:15', 'Ganapati vandana & auspicious mantras'],
      ['9:35', 'Shiva aradhana stotras begin'],
      ['10:00', 'Shivalinga abhishekam · main puja'],
      ['10:30', 'Flowers, bilva leaves & deepa puja'],
      ['10:45', 'Shiva prarthana, blessings & bhajans'],
    ],
  },
  {
    n: 2, from: 23, to: 25, kind: 'ritual',
    title: 'Devotee Participation with the Priest', ta: 'பக்தர் பங்கேற்பு',
    blurb: 'Priest-led devotion where every attendee takes part.',
    items: [
      ['11:00', 'Priest welcomes the devotees'],
      ['11:15', 'Om Namah Shivaya group mantra chanting'],
      ['11:35', 'Bhajans & devotional songs · community singing'],
      ['12:00', 'Puja guided by the priest'],
      ['12:25', 'Shiva nama sankirtanam & group singing'],
      ['12:45', 'Closing prayer · transition to music'],
    ],
  },
  {
    n: 3, from: 25, to: 26, kind: 'music',
    title: 'Live Music · First Set', ta: 'நேரடி இசை · I',
    blurb: 'The live band is introduced · mid-tempo Shiva devotionals.',
    items: [
      ['1:00', 'Introduction of the live band'],
      ['1:10', 'Mid-tempo Shiva bhakti songs'],
      ['1:30', 'Featured vocal performance'],
      ['1:45', 'Deva dance with musical fusion'],
    ],
  },
  {
    n: 4, from: 26, to: 27, kind: 'music',
    title: 'Live Music · Second Set', ta: 'நேரடி இசை · II',
    blurb: 'Tamil & Hindi devotionals meet classical dance.',
    items: [
      ['2:00', 'Tamil & Hindi devotional songs'],
      ['2:15', 'Popular bhakti songs with live instruments'],
      ['2:35', 'Deva dance · Shiva / Shakti theme'],
      ['2:50', 'Group singing by all vocalists'],
    ],
  },
  {
    n: 5, from: 27, to: 28, kind: 'music',
    title: 'Live Music · Third Set', ta: 'நேரடி இசை · III',
    blurb: 'Sinhala & Tamil devotionals, rhythm and percussion.',
    items: [
      ['3:00', 'Sinhala devotional & bhakti songs'],
      ['3:15', 'Special songs with the full band'],
      ['3:35', 'Deva dance & percussion (thala vadana)'],
    ],
  },
  {
    n: 6, from: 28, to: 29, kind: 'music',
    title: 'Modern Rhythm Devotionals', ta: 'நவீன தாளம்',
    blurb: 'Techno & rock energy rises toward the dawn.',
    items: [
      ['4:00', 'Switch to the modern band & rhythm'],
      ['4:10', 'Up-tempo Shiva devotionals'],
      ['4:30', 'Featured vocals & group singing'],
      ['4:45', 'Contemporary deva dance'],
      ['4:55', 'Music fades · lead-in to Surya Namaskar'],
    ],
  },
  {
    n: 7, from: 29, to: 30, kind: 'dawn',
    title: 'Surya Namaskar & Final Blessing', ta: 'சூரிய நமஸ்காரம்',
    blurb: 'Facing the sea, the festival greets the rising sun together.',
    items: [
      ['5:00', 'Welcoming the sun, soft ambient music'],
      ['5:10', 'Surya aradhana mantras & chanting'],
      ['5:20', 'Surya Namaskar · guided practice'],
      ['5:40', 'Collective sun prayer & blessing'],
    ],
  },
]

export const INSTRUMENTALISTS = [
  // [instrument, name, photo]. ⚠ Photos are Pexels stock placeholders (free licence) → swap for real artist portraits in public/artists/
  ['Drums', 'Jimith', 'drums'], ['Percussion', 'Shammika', 'perc1'], ['Percussion', 'Rakitha', 'perc2'], ['Percussion', 'Ishara', 'perc3'],
  ['Bass Guitar', 'Vihanga', 'bass'], ['Keyboards', 'Pahan', 'keys1'], ['Keyboards', 'Punsisi', 'keys2'], ['Lead Guitar', 'Pabasara', 'lead'],
  ['Rhythm Guitar', 'Prakash', 'rhythm1'], ['Rhythm Guitar', 'Subhash', 'rhythm2'], ['Flute', 'Supun Peris', 'flute'], ['Violin', 'Amith G', 'violin'],
  ['Sitar', 'To be announced', 'sitar'], ['Harmonium', 'Aruna', 'harmonium'],
]
export const artistImg = (f) => `/artists/${f}.jpg`

export const LINEUP_GROUPS = [
  { id: 'band', title: 'Live Instrumentalists', ta: 'இசைக் கலைஞர்கள்', count: 14, note: 'Full live band · rhythm, strings, winds & keys' },
  { id: 'voice', title: 'Vocalists', ta: 'பாடகர்கள்', count: 8, note: 'Main vocal team · Tamil, Hindi & Sinhala devotionals' },
  { id: 'guest', title: 'Indian Guest Artists', ta: 'இந்தியக் கலைஞர்கள்', count: 2, note: 'Featured performers from India' },
  { id: 'dj', title: 'Console / DJ', ta: 'டிஜே', count: null, note: 'Techno & rock set · to be announced' },
]

export const DANCES = [
  { name: 'Shiva Thandava', ta: 'சிவ தாண்டவம்', desc: 'The cosmic dance of creation and destruction · the festival\'s central theme.', glyph: '🔱', img: 'd1' },
  { name: 'Bharatanatyam', ta: 'பரதநாட்டியம்', desc: 'Classical Tamil temple dance · geometry, grace and storytelling.', glyph: '🪷', img: 'd2' },
  { name: 'Classical Indian Dance', ta: 'பாரம்பரிய நடனம்', desc: 'Traditional dance forms performed to live devotional music.', glyph: '🪔', img: 'd3' },
  { name: 'Contemporary Shiva', ta: 'நவீன சிவ நடனம்', desc: 'A modern choreographic reading of the Shiva story.', glyph: '🌙', img: 'd4' },
  { name: 'Devotional Group Dance', ta: 'பக்தி குழு நடனம்', desc: 'Community ensembles in collective, joyful devotion.', glyph: '🔔', img: 'd5' },
]

// 3D map zones. x = east(+), z = south(+). The sea lies to the east, so the sun rises over the shore.
export const ZONES = [
  { id: 'gate', n: 1, name: 'Gopuram Entrance', ta: 'கோபுர வாயில்', pos: [-26, 0, 15], cam: [-14, 10, 14],
    desc: 'Arrive through a glowing Dravidian-style gopuram. Ticketing, welcome rituals, and the walk of lamps to the festival grounds.',
    tags: ['Ticketing', 'Welcome', 'Lamp path'] },
  { id: 'puja', n: 2, name: 'Shiva Puja Sanctum', ta: 'சிவ பூஜை மண்டபம்', pos: [-3, 0, -14], cam: [12, 9, 10],
    desc: 'A pillared mandapam around a luminous Shivalingam, ringed by oil lamps. Home to the abhishekam and priest-led devotion from 9 PM.',
    tags: ['9 PM → 1 AM', 'Abhishekam', 'Mantra chanting'] },
  { id: 'crowd', n: 3, name: 'Devotee Arena', ta: 'பக்தர் அரங்கு', pos: [-5, 0, 0], cam: [10, 12, 16],
    desc: 'Open-air gathering ground for thousands · sit for the puja, stand for the music. Designed with clear aisles and sightlines to the main stage.',
    tags: ['Open-air', 'All night', 'Accessible aisles'] },
  { id: 'main', n: 4, name: 'Main Stage · Trishul', ta: 'பிரதான மேடை', pos: [-17, 0, 0], cam: [8, 10, 16],
    desc: 'The flagship stage crowned with a monumental trishul: PA, moving-head lighting, LED visuals and the full 14-piece live band.',
    tags: ['1 AM → 5 AM', 'Live band', 'LED + lasers'] },
  { id: 'dance', n: 5, name: 'Natanam Dance Stage', ta: 'நடன மேடை', pos: [-4, 0, 14], cam: [10, 8, 28],
    desc: 'A circular platform ringed in light for Bharatanatyam, Shiva Thandava and contemporary pieces, staged between music sets.',
    tags: ['5 dance forms', 'Between sets'] },
  { id: 'food', n: 6, name: 'Prasadam & Food Court', ta: 'பிரசாதம் & உணவகம்', pos: [9, 0, -14], cam: [20, 8, -2],
    desc: 'Vegetarian prasadam, tea, and local Trincomalee flavours for the all-night crowd, under strings of warm lights.',
    tags: ['Vegetarian', 'Local vendors', 'Open all night'] },
  { id: 'vip', n: 7, name: 'Patron Lounge', ta: 'ஆதரவாளர் மண்டபம்', pos: [-16, 0, -11], cam: [-2, 9, -2],
    desc: 'An elevated deck beside the main stage for sponsors, partners and special guests, with direct stage-side views.',
    tags: ['Sponsors', 'Hospitality'] },
  { id: 'sunrise', n: 8, name: 'Surya Namaskar Shore', ta: 'சூரிய நமஸ்கார கரை', pos: [15, 0, 2], cam: [-24, 13, 14],
    desc: 'At 5 AM the whole festival walks to the sea. Hundreds of mats face the east for guided Surya Namaskar as the sun rises over the Bay of Trincomalee.',
    tags: ['5 AM → 6 AM', 'Sunrise', 'Guided practice'] },
]

export const PILLARS = [
  { icon: '🔱', title: 'Tamil roots', text: 'A celebration of Tamil devotional arts · Bharatanatyam, bhajan, carnatic and folk traditions · passed on to a new generation.' },
  { icon: '🎶', title: 'Future sound', text: 'A 14-piece live band, eight vocalists and international guests moving from sacred chants to techno & rock devotionals.' },
  { icon: '🌅', title: 'By the sea', text: 'Held in Trincomalee, the ancient port of the Koneswaram temple, with a finale facing the sunrise over the sea.' },
  { icon: '🤝', title: 'Community', text: 'A stage for Tamil musicians, dancers and artists · and a night that brings communities together in devotion.' },
]

export const TIERS = [
  { name: 'Title Partner', ta: 'தலைமை ஆதரவாளர்', slots: 1, perks: ['Festival named “Maha Shiva Rathi · presented by you”', 'Branding on the main-stage trishul LED & all media', 'Dedicated hospitality lounge & stage-side seating', 'Speaking moment at the opening aarti', 'Full content rights & a custom activation'], hot: true },
  { name: 'Gold Partner', ta: 'தங்க ஆதரவாளர்', slots: 3, perks: ['Logo on stage screens & entrance gopuram', 'Branded zone (food court or dance stage)', 'Lounge passes & social-media features'] },
  { name: 'Community Partner', ta: 'சமூக ஆதரவாளர்', slots: 10, perks: ['Logo on website, programme & signage', 'Complimentary passes', 'Thank-you mention in the closing blessing'] },
]

export const WHY = [
  { t: 'A one-night flagship', d: 'Maha Shivaratri is a fixed, deeply anticipated night in the Hindu calendar · built-in demand every year.' },
  { t: 'Cultural & tourism gateway', d: 'Positions Trincomalee as a destination for spiritual and music tourism on the east coast.' },
  { t: 'Content-rich brand', d: 'Cinematic visuals, live-streamable sets and a sunrise finale made for social reach.' },
  { t: 'Authentic audience', d: 'Direct connection with Tamil communities in Sri Lanka and the diaspora.' },
]

export const ROLES = ['Musician / Instrumentalist', 'Vocalist', 'Dancer / Choreographer', 'Priest / Spiritual guide', 'Visual artist / Designer', 'Volunteer', 'Sponsor / Investor', 'Media / Press']

export const NAV = [
  ['about', 'Vision'], ['map', '3D Map'], ['program', 'Programme'], ['lineup', 'Artists'], ['venue', 'Venue'], ['partner', 'Partners'], ['join', 'Join'],
]

// The story (intro after the hero). `zoom` = how far the Lanka map pushes in on Trincomalee for that chapter.
export const STORY_TITLE = 'The Story Behind *MAHA SHIVA RATHRI 2027* in Ravana Lanka'
export const STORY = [
  { n: 'I', name: 'Ancient Lanka', ta: 'பண்டைய இலங்கை', zoom: 0, p: [
    'Long before the modern world, the ancient island of Lanka was woven into legends of extraordinary kings, sacred knowledge, and divine devotion.',
    'Among these legendary figures stood *King Ravana*, the mighty ruler of Lanka, remembered in Hindu tradition not only for his power, intelligence, and mastery of music, but also for his profound devotion to Lord Shiva.',
  ] },
  { n: 'II', name: 'The devotee', ta: 'பக்தன்', zoom: 0, p: [
    'According to Hindu mythology, Ravana was one of Shiva\'s most passionate devotees.',
    'His devotion was so intense that it gave rise to one of the most celebrated hymns associated with Lord Shiva: the *Shiva Tandava Stotram*.',
  ] },
  { n: 'III', name: 'Kailash', ta: 'கயிலாயம்', zoom: 0.25, p: [
    'Tradition tells of Ravana\'s encounter with *Mount Kailash*, the sacred abode of Shiva. In a moment of immense pride, Ravana attempted to lift the mountain itself. Shiva effortlessly humbled the mighty king, and Ravana turned to heartfelt praise of the divine.',
    'The powerful hymn traditionally attributed to Ravana celebrates Shiva\'s cosmic dance: the eternal rhythm of creation, preservation, destruction, and renewal.',
  ] },
  { n: 'IV', name: 'Thirukoneswaram', ta: 'திருக்கோணேஸ்வரம்', zoom: 1, p: [
    'This legendary connection between Ravana and Shiva holds a special significance for Sri Lanka.',
    'On the eastern coast of the island, overlooking the Indian Ocean, stands the sacred *Thirukoneswaram Temple*.',
    'For centuries, this spiritual landmark has been associated with Shiva worship. Its temple traditions also preserve stories linking Ravana to devotion at this sacred site.',
  ] },
  { n: 'V', name: 'A new era', ta: 'புதிய யுகம்', zoom: 0.8, p: [
    'And it is here, in *Trincomalee*, that we bring this ancient inspiration into a new era.',
    'MAHA SHIVA RATHRI is envisioned as a monumental celebration of devotion, culture, music, dance, and spiritual unity.',
    'Through traditional sacred chants, powerful live music, classical performances, contemporary artistic expression, and the energy of Shiva\'s cosmic dance, we seek to create an unforgettable experience.',
  ] },
  { n: 'VI', name: 'The night', ta: 'அந்த இரவு', zoom: 0.1, p: [
    'From the legendary devotion of King Ravana to the timeless presence of Lord Shiva, the story of Lanka becomes the inspiration for a modern cultural celebration.',
    'On the sacred night of Maha Shivaratri, as music rises and thousands gather beneath the night sky, we celebrate a connection that transcends generations.',
  ] },
]
export const STORY_CLOSE = 'From the land of Ravana, in devotion to Lord Shiva, *a timeless rhythm rises again.*'
export const STORY_SIGN = 'The Eternal Rhythm of Devotion'
