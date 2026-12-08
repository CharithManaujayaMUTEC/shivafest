// Sacred Lanka: Shiva shrines and Ravana sites, plus Angampora.
// Each site keeps what is on record (history, archaeology) apart from what is told in legend
// (Ramayana and temple tradition). ⚠ Tamil and Sinhala copy should get a native-speaker review.

export const SITE_KINDS = {
  shiva: { en: 'Shiva shrine', ta: 'சிவாலயம்', si: 'ශිව දේවාලය' },
  ravana: { en: 'Ravana site', ta: 'இராவணன் தலம்', si: 'රාවණා ස්ථානය' },
}

export const SITES = [
  // ───────── Shiva shrines ─────────
  {
    id: 'koneswaram', kind: 'shiva', lat: 8.5828, lon: 81.2453, festival: true,
    name: { en: 'Thirukoneswaram', ta: 'திருக்கோணேஸ்வரம்', si: 'තිරුකෝණේශ්වරම්' },
    place: { en: 'Trincomalee · East', ta: 'திருகோணமலை · கிழக்கு', si: 'ත්‍රිකුණාමලය · නැගෙනහිර' },
    fact: {
      en: 'One of the five ancient Ishwarams of Shiva, praised in 7th-century Tevaram hymns. Destroyed by the Portuguese in 1622, rebuilt in the 1950s.',
      ta: 'சிவனின் ஐந்து பழம்பெரும் ஈஸ்வரங்களில் ஒன்று; 7ஆம் நூற்றாண்டு தேவாரப் பதிகங்களில் போற்றப்பட்டது. 1622இல் போர்த்துக்கேயரால் அழிக்கப்பட்டு, 1950களில் மீண்டும் கட்டப்பட்டது.',
      si: 'ශිවගේ පුරාණ ඊශ්වරම් පහෙන් එකකි; 7 වන සියවසේ තේවාරම් ගීතිකාවල වර්ණනා කෙරේ. 1622 දී පෘතුගීසීන් විසින් විනාශ කර, 1950 ගණන්වල යළි ඉදිකරන ලදී.',
    },
    legend: {
      en: 'Ravana is said to have worshipped here; the rock gap called Ravana\'s Cleft is told to be the cut of his sword.',
      ta: 'இராவணன் இங்கு வழிபட்டதாகக் கூறப்படுகிறது; "இராவணன் வெட்டு" எனும் பாறைப் பிளவு அவரது வாள் வெட்டு என்பது மரபு.',
      si: 'රාවණා මෙහි වන්දනා කළ බව කියැවේ; "රාවණා කැපුම" නම් ගල් පැලුම ඔහුගේ කඩුවෙන් කැපූ තැන බව ජනප්‍රවාදයයි.',
    },
  },
  {
    id: 'ketheeswaram', kind: 'shiva', lat: 8.9725, lon: 79.9603,
    name: { en: 'Thiruketheeswaram', ta: 'திருக்கேதீஸ்வரம்', si: 'තිරුකේතීශ්වරම්' },
    place: { en: 'Mannar · North-west', ta: 'மன்னார் · வடமேற்கு', si: 'මන්නාරම · වයඹ' },
    fact: {
      en: 'An Ishwaram beside the ancient port of Mantai, sung in the Tevaram. Razed by the Portuguese in the 1500s and rebuilt from 1903.',
      ta: 'பழைய மாந்தை துறைமுகத்தருகே உள்ள ஈஸ்வரம்; தேவாரத்தில் பாடப்பெற்றது. 1500களில் போர்த்துக்கேயரால் அழிக்கப்பட்டு, 1903 முதல் மீண்டும் கட்டப்பட்டது.',
      si: 'පුරාණ මාන්තායි වරාය අසල ඊශ්වරමයකි; තේවාරම්හි ගායනා කෙරේ. 1500 ගණන්වල පෘතුගීසීන් විනාශ කළ අතර 1903 සිට යළි ඉදිකෙරිණි.',
    },
    legend: {
      en: 'Tradition links it to Mandodari, Ravana\'s queen, and says the planet Ketu worshipped Shiva here, giving the temple its name.',
      ta: 'இராவணனின் அரசி மண்டோதரியுடன் இது தொடர்புடையது என்றும், கேது இங்கு சிவனை வழிபட்டதால் இப்பெயர் வந்தது என்றும் மரபு கூறுகிறது.',
      si: 'රාවණාගේ බිසව මණ්ඩෝදරී සමඟ මෙය සම්බන්ධ බවත්, කේතු ග්‍රහයා මෙහි ශිව වන්දනා කළ නිසා මෙම නම ලැබුණු බවත් ජනප්‍රවාදය කියයි.',
    },
  },
  {
    id: 'naguleswaram', kind: 'shiva', lat: 9.8165, lon: 80.0085,
    name: { en: 'Naguleswaram', ta: 'நகுலேஸ்வரம்', si: 'නකුලේශ්වරම්' },
    place: { en: 'Keerimalai · Jaffna', ta: 'கீரிமலை · யாழ்ப்பாணம்', si: 'කීරිමලේ · යාපනය' },
    fact: {
      en: 'The northern Ishwaram, beside the Keerimalai freshwater springs. Destroyed by the Portuguese in 1620, damaged in the war in 1990 and restored in 2012.',
      ta: 'கீரிமலை நன்னீர் ஊற்றுகளருகே உள்ள வடக்கு ஈஸ்வரம். 1620இல் போர்த்துக்கேயரால் அழிக்கப்பட்டு, 1990 போரில் சேதமடைந்து, 2012இல் புனரமைக்கப்பட்டது.',
      si: 'කීරිමලේ මිරිදිය උල්පත් අසල උතුරු ඊශ්වරමයයි. 1620 දී පෘතුගීසීන් විනාශ කළ අතර 1990 යුද්ධයේදී හානි වී 2012 දී ප්‍රතිසංස්කරණය කෙරිණි.',
    },
    legend: {
      en: 'A sage named Nakula is said to have lost his mongoose face after bathing in the springs, which gave the place its name.',
      ta: 'நகுல முனிவர் இந்த ஊற்றில் நீராடியதும் அவரது கீரி முகம் நீங்கியது; அதனால் இப்பெயர் வந்தது என்பது மரபு.',
      si: 'නකුල නම් සෘෂිවරයා මෙම උල්පතේ ස්නානය කළ පසු ඔහුගේ මුගටි මුහුණ නැති වූ බවත්, එයින් මෙම නම ලැබුණු බවත් කියැවේ.',
    },
  },
  {
    id: 'munneswaram', kind: 'shiva', lat: 7.5806, lon: 79.8150,
    name: { en: 'Munneswaram', ta: 'முன்னேஸ்வரம்', si: 'මුන්නේශ්වරම්' },
    place: { en: 'Chilaw · West', ta: 'சிலாபம் · மேற்கு', si: 'හලාවත · බස්නාහිර' },
    fact: {
      en: 'A major Shiva temple visited by Hindus and Buddhists alike. Destroyed by the Portuguese and rebuilt under King Kirti Sri Rajasinha in 1753.',
      ta: 'இந்துக்களும் பௌத்தர்களும் வழிபடும் முக்கிய சிவாலயம். போர்த்துக்கேயரால் அழிக்கப்பட்டு, 1753இல் கீர்த்தி ஸ்ரீ ராஜசிங்கன் காலத்தில் மீண்டும் கட்டப்பட்டது.',
      si: 'හින්දු සහ බෞද්ධ බැතිමතුන් එකසේ වඳින ප්‍රධාන ශිව දේවාලයකි. පෘතුගීසීන් විනාශ කළ අතර 1753 දී කීර්ති ශ්‍රී රාජසිංහ රජු යටතේ යළි ඉදිකෙරිණි.',
    },
    legend: {
      en: 'Rama is said to have prayed to Shiva here after the war, to be freed from the sin of killing Ravana.',
      ta: 'போருக்குப் பின் இராவணனைக் கொன்ற பாவம் நீங்க இராமன் இங்கு சிவனை வழிபட்டதாகக் கூறப்படுகிறது.',
      si: 'යුද්ධයෙන් පසු රාවණා මැරීමේ පාපයෙන් මිදීමට රාමා මෙහි ශිව දෙවියන්ට යාච්ඤා කළ බව කියැවේ.',
    },
  },
  {
    id: 'tondeswaram', kind: 'shiva', lat: 5.9236, lon: 80.5897,
    name: { en: 'Tondeswaram', ta: 'தொண்டீஸ்வரம்', si: 'තොණ්ඩේශ්වරම්' },
    place: { en: 'Devinuwara · South', ta: 'தேவேந்திரமுனை · தெற்கு', si: 'දෙවිනුවර · දකුණ' },
    fact: {
      en: 'The southern Ishwaram at the island\'s tip. Ibn Battuta described its great temple in 1344; the Portuguese destroyed it in 1588. Ruins remain.',
      ta: 'தீவின் தென்முனையில் உள்ள தெற்கு ஈஸ்வரம். 1344இல் இப்னு பதூதா அதன் பெருங்கோயிலை விவரித்தார்; 1588இல் போர்த்துக்கேயர் அழித்தனர். சிதைவுகள் இன்றும் உள்ளன.',
      si: 'දිවයිනේ දකුණු කෙළවරේ දකුණු ඊශ්වරමයයි. 1344 දී ඉබන් බතූතා එහි මහා දේවාලය විස්තර කළේය; 1588 දී පෘතුගීසීන් විනාශ කළහ. නටබුන් තවමත් ඇත.',
    },
    legend: null,
  },
  {
    id: 'polonnaruwa', kind: 'shiva', lat: 7.9440, lon: 81.0010,
    name: { en: 'Shiva Devale No. 2', ta: 'சிவ தேவாலயம் இல. 2', si: 'අංක 2 ශිව දේවාලය' },
    place: { en: 'Polonnaruwa · North Central', ta: 'பொலன்னறுவை · வடமத்தி', si: 'පොළොන්නරුව · උතුරු මැද' },
    fact: {
      en: 'Built of stone during Chola rule in the 11th century, it is the oldest standing building in Polonnaruwa, part of a UNESCO World Heritage city.',
      ta: '11ஆம் நூற்றாண்டு சோழர் ஆட்சியில் கல்லால் கட்டப்பட்டது; யுனெஸ்கோ உலக பாரம்பரிய நகரான பொலன்னறுவையின் மிகப் பழைய நிலைத்திருக்கும் கட்டடம்.',
      si: '11 වන සියවසේ චෝළ පාලන සමයේ ගලින් ඉදිකළ මෙය, යුනෙස්කෝ ලෝක උරුම නගරයක් වන පොළොන්නරුවේ තවමත් පවතින පැරණිතම ගොඩනැගිල්ලයි.',
    },
    legend: null,
  },
  {
    id: 'sripada', kind: 'shiva', lat: 6.8096, lon: 80.4994,
    name: { en: 'Sri Pada · Sivanolipatha Malai', ta: 'சிவனொளிபாதமலை', si: 'ශ්‍රී පාදය' },
    place: { en: 'Central highlands', ta: 'மத்திய மலைநாடு', si: 'මධ්‍යම කඳුකරය' },
    fact: {
      en: 'A 2,243 m peak with a footprint-shaped mark at the summit, a pilgrimage shared by Buddhists, Hindus, Muslims and Christians.',
      ta: 'உச்சியில் பாதச்சுவடு வடிவக் குறியுடன் 2,243 மீ உயர மலை; பௌத்தர், இந்துக்கள், முஸ்லிம்கள், கிறிஸ்தவர்கள் அனைவரும் யாத்திரை செல்லும் தலம்.',
      si: 'මුදුනේ පා සටහනක හැඩැති ලකුණක් සහිත මීටර් 2,243 ක කන්දකි; බෞද්ධ, හින්දු, මුස්ලිම් සහ ක්‍රිස්තියානි සැමගේ වන්දනා ස්ථානයකි.',
    },
    legend: {
      en: 'For Hindus the footprint is Shiva\'s, left as he danced the cosmic dance; the Tamil name means "mountain of Shiva\'s light-foot".',
      ta: 'இந்துக்களுக்கு அந்தப் பாதச்சுவடு சிவனுடையது; பிரபஞ்ச நடனத்தின்போது பதிந்தது என்பது நம்பிக்கை.',
      si: 'හින්දු භක්තිකයන්ට එම පා සටහන ශිව දෙවියන්ගේ ය; විශ්ව නර්තනය අතරතුර තැබූ පියවර බව විශ්වාසයයි.',
    },
  },
  {
    id: 'kataragama', kind: 'shiva', lat: 6.4136, lon: 81.3326,
    name: { en: 'Kataragama', ta: 'கதிர்காமம்', si: 'කතරගම' },
    place: { en: 'Uva · South-east', ta: 'ஊவா · தென்கிழக்கு', si: 'ඌව · ගිනිකොණ' },
    fact: {
      en: 'Shrine of Murugan, son of Shiva, honoured by Hindus, Buddhists, Muslims and the Vedda people. Its July festival draws pilgrims who walk for weeks.',
      ta: 'சிவனின் மைந்தன் முருகனின் தலம்; இந்துக்கள், பௌத்தர், முஸ்லிம்கள், வேடர்கள் அனைவரும் வணங்குவர். ஜூலைத் திருவிழாவுக்கு வாரக்கணக்கில் பாதயாத்திரை செல்வர்.',
      si: 'ශිවගේ පුත් මුරුගන් (කතරගම දෙවියන්) ගේ දේවාලයයි; හින්දු, බෞද්ධ, මුස්ලිම් සහ වැදි ජනතාව වඳිති. ජූලි උත්සවයට සති ගණන් පා ගමනින් වන්දනාකරුවන් පැමිණේ.',
    },
    legend: {
      en: 'Murugan is said to have come here and married Valli, a girl of the forest people.',
      ta: 'முருகன் இங்கு வந்து வேடர் குலப் பெண் வள்ளியை மணந்ததாக மரபு.',
      si: 'මුරුගන් දෙවියන් මෙහි පැමිණ වැදි කුලයේ වල්ලි සමඟ විවාහ වූ බව ජනප්‍රවාදයයි.',
    },
  },

  // ───────── Ravana sites ─────────
  {
    id: 'kanniya', kind: 'ravana', lat: 8.6170, lon: 81.1830,
    name: { en: 'Kanniya Hot Springs', ta: 'கன்னியா வெந்நீரூற்று', si: 'කන්නියා උණු දිය ළිං' },
    place: { en: 'Near Trincomalee', ta: 'திருகோணமலை அருகே', si: 'ත්‍රිකුණාමලය අසල' },
    fact: {
      en: 'Seven shallow wells, each a slightly different temperature, beside the ruins of an old Buddhist monastery.',
      ta: 'ஒவ்வொன்றும் சற்று வேறுபட்ட வெப்பநிலை கொண்ட ஏழு ஆழமற்ற கிணறுகள்; அருகே பழைய பௌத்த விகாரையின் சிதைவுகள்.',
      si: 'එකිනෙකට මඳක් වෙනස් උෂ්ණත්වයන් ඇති නොගැඹුරු ළිං හතක්; අසලම පැරණි බෞද්ධ ආරාමයක නටබුන් ඇත.',
    },
    legend: {
      en: 'Ravana is said to have struck the ground with his sword to raise the springs for his mother\'s last rites.',
      ta: 'தன் தாயின் இறுதிச் சடங்கிற்காக இராவணன் வாளால் நிலத்தைக் குத்தி இந்த ஊற்றுகளை உண்டாக்கியதாக மரபு.',
      si: 'තම මවගේ අවසන් කටයුතු සඳහා රාවණා කඩුවෙන් පොළොවට පහර දී මෙම උල්පත් මතු කළ බව කියැවේ.',
    },
  },
  {
    id: 'sigiriya', kind: 'ravana', lat: 7.9570, lon: 80.7603,
    name: { en: 'Sigiriya', ta: 'சீகிரியா', si: 'සීගිරිය' },
    place: { en: 'Matale · Central', ta: 'மாத்தளை · மத்தி', si: 'මාතලේ · මධ්‍යම' },
    fact: {
      en: 'A rock fortress built by King Kashyapa in the 5th century AD, famous for its frescoes and lion gate. A UNESCO World Heritage Site.',
      ta: 'கி.பி. 5ஆம் நூற்றாண்டில் காசியப்ப மன்னன் கட்டிய பாறைக் கோட்டை; ஓவியங்களுக்கும் சிங்க வாயிலுக்கும் புகழ்பெற்றது. யுனெஸ்கோ உலக பாரம்பரியத் தலம்.',
      si: 'ක්‍රි.ව. 5 වන සියවසේ කාශ්‍යප රජු ඉදිකළ ගල් බලකොටුවකි; සීගිරි චිත්‍ර සහ සිංහ දොරටුව නිසා ප්‍රසිද්ධය. යුනෙස්කෝ ලෝක උරුමයකි.',
    },
    legend: {
      en: 'A popular modern story calls it Ravana\'s palace. Archaeology dates it to Kashyapa, not to the Ramayana.',
      ta: 'இது இராவணனின் அரண்மனை என்பது பிரபலமான நவீனக் கதை. ஆனால் தொல்லியல் இதை இராமாயணக் காலத்துக்கு அல்ல, காசியப்பனுக்கே உரியதாகக் காட்டுகிறது.',
      si: 'මෙය රාවණාගේ මාළිගාව බව ජනප්‍රිය නූතන කතාවකි. පුරාවිද්‍යාව එය රාමායණයට නොව කාශ්‍යප රජුට අයත් කරයි.',
    },
  },
  {
    id: 'weragantota', kind: 'ravana', lat: 7.3150, lon: 80.9930,
    name: { en: 'Weragantota', ta: 'வெரகன்தொட', si: 'වේරගන්තොට' },
    place: { en: 'Mahiyanganaya · Uva', ta: 'மஹியங்கனை · ஊவா', si: 'මහියංගනය · ඌව' },
    fact: {
      en: 'A village on the Mahaweli river opposite Mahiyanganaya. No archaeological find supports the airfield story.',
      ta: 'மஹியங்கனைக்கு எதிரே மகாவலி ஆற்றங்கரையில் உள்ள கிராமம். விமானத் தளக் கதையை எந்தத் தொல்லியல் கண்டுபிடிப்பும் உறுதிப்படுத்தவில்லை.',
      si: 'මහියංගනයට ප්‍රතිවිරුද්ධව මහවැලි ගඟ අසල පිහිටි ගමකි. ගුවන් තොටුපොළ කතාවට කිසිදු පුරාවිද්‍යා සාක්ෂියක් නැත.',
    },
    legend: {
      en: 'Its name is read as "place where aircraft land": legend says Ravana\'s flying chariot, the Dandu Monara, landed here.',
      ta: 'இதன் பெயர் "விமானம் இறங்கும் இடம்" எனப் பொருள்கொள்ளப்படுகிறது; இராவணனின் புஷ்பக விமானம் (தண்டு மோனரா) இங்கு இறங்கியதாக மரபு.',
      si: 'මෙහි නම "ගුවන් යානා බසින තැන" ලෙස අර්ථ දැක්වේ; රාවණාගේ දඬු මොනරය මෙහි ගොඩබැස්සූ බව ජනප්‍රවාදයයි.',
    },
  },
  {
    id: 'sitaamman', kind: 'ravana', lat: 6.9290, lon: 80.8240,
    name: { en: 'Sita Amman Temple', ta: 'சீதை அம்மன் கோயில்', si: 'සීතා අම්මන් කෝවිල' },
    place: { en: 'Seetha Eliya · Nuwara Eliya', ta: 'சீதா எலிய · நுவரெலியா', si: 'සීතා එළිය · නුවරඑළිය' },
    fact: {
      en: 'A Hindu temple beside a mountain stream, now a major stop for pilgrims from India.',
      ta: 'மலை ஓடையருகே உள்ள இந்துக் கோயில்; இன்று இந்தியாவிலிருந்து வரும் யாத்ரீகர்களின் முக்கியத் தலம்.',
      si: 'කඳු දිය පහරක් අසල පිහිටි හින්දු කෝවිලකි; අද ඉන්දියාවෙන් එන වන්දනාකරුවන්ගේ ප්‍රධාන නැවතුමකි.',
    },
    legend: {
      en: 'Told to be where Sita was held in the Ashoka grove; marks on the rocks are said to be Hanuman\'s footprints.',
      ta: 'அசோக வனத்தில் சீதை சிறைவைக்கப்பட்ட இடம் என்பது மரபு; பாறைகளில் உள்ள குறிகள் அனுமனின் பாதச்சுவடுகள் எனக் கூறப்படுகிறது.',
      si: 'අශෝක වනයේ සීතා රඳවා සිටි තැන බව කියැවේ; ගල් මත ලකුණු හනුමාගේ පා සටහන් බව විශ්වාස කෙරේ.',
    },
  },
  {
    id: 'hakgala', kind: 'ravana', lat: 6.9260, lon: 80.8180,
    name: { en: 'Hakgala · Ashok Vatika', ta: 'ஹக்கல · அசோக வனம்', si: 'හක්ගල · අශෝක වනය' },
    place: { en: 'Nuwara Eliya', ta: 'நுவரெலியா', si: 'නුවරඑළිය' },
    fact: {
      en: 'Hakgala Botanical Garden was founded in 1861, first to grow cinchona for quinine, under a sheer rock peak.',
      ta: 'ஹக்கல தாவரவியல் பூங்கா 1861இல் குயினைன் தரும் சின்கோனா வளர்க்கத் தொடங்கப்பட்டது; செங்குத்தான பாறை உச்சியின் கீழ் அமைந்தது.',
      si: 'හක්ගල උද්භිද උද්‍යානය 1861 දී ක්විනීන් සඳහා සින්කෝනා වගාවට ආරම්භ කෙරිණි; උස් ගල් කුළක් පාමුල පිහිටා ඇත.',
    },
    legend: {
      en: 'Linked to Ravana\'s pleasure garden; the name means "jaw rock", told as the rock Hanuman carried in his jaw.',
      ta: 'இராவணனின் உல்லாச வனத்துடன் தொடர்புடையது; "தாடைப் பாறை" எனப் பொருள்படும் பெயர், அனுமன் தாடையில் சுமந்த பாறை என்ற கதையிலிருந்து வந்தது.',
      si: 'රාවණාගේ උයන සමඟ සම්බන්ධ කෙරේ; "හක්ක ගල" යන නම හනුමා හක්කෙන් ගෙන ආ ගල බවට කියැවේ.',
    },
  },
  {
    id: 'divurumpola', kind: 'ravana', lat: 6.9020, lon: 80.8580,
    name: { en: 'Divurumpola', ta: 'திவுரும்பொல', si: 'දිවුරුම්පොළ' },
    place: { en: 'Near Welimada', ta: 'வெலிமடை அருகே', si: 'වැලිමඩ අසල' },
    fact: {
      en: 'A Buddhist temple whose name means "place of oaths"; villagers long came here to settle disputes by swearing.',
      ta: '"சத்தியம் செய்யும் இடம்" எனப் பொருள்படும் பெயருடைய பௌத்த விகாரை; கிராமத்தவர் சத்தியம் செய்து வழக்குகளைத் தீர்க்க இங்கு வந்தனர்.',
      si: '"දිවුරුම් දෙන තැන" යන අරුත ඇති බෞද්ධ විහාරයකි; ගම්වැසියන් ආරවුල් විසඳීමට දිවුරුම් දීමට මෙහි පැමිණියහ.',
    },
    legend: {
      en: 'Told to be where Sita walked through fire to prove her purity after her rescue.',
      ta: 'மீட்கப்பட்ட பின் சீதை தன் தூய்மையை நிரூபிக்கத் தீக்குளித்த இடம் என்பது மரபு.',
      si: 'බේරාගත් පසු සීතා තම පවිත්‍රතාව ඔප්පු කිරීමට ගිනි පෙනී ගිය තැන බව කියැවේ.',
    },
  },
  {
    id: 'ravanacave', kind: 'ravana', lat: 6.8620, lon: 81.0570,
    name: { en: 'Ravana Cave', ta: 'இராவணன் குகை', si: 'රාවණා ගුහාව' },
    place: { en: 'Ella · Uva', ta: 'எல்ல · ஊவா', si: 'ඇල්ල · ඌව' },
    fact: {
      en: 'A cliffside cave above Ella where excavations found traces of prehistoric human life.',
      ta: 'எல்லவுக்கு மேலே மலைச்சரிவில் உள்ள குகை; அகழ்வாய்வுகளில் வரலாற்றுக்கு முந்தைய மனித வாழ்வின் தடயங்கள் கிடைத்தன.',
      si: 'ඇල්ලට ඉහළින් කඳු බෑවුමේ ඇති ගුහාවකි; කැණීම්වලදී ප්‍රාග් ඓතිහාසික මිනිස් ජීවිතයේ සලකුණු හමු විය.',
    },
    legend: {
      en: 'Said to be one of the hidden places where Ravana kept Sita, linked by tunnels through the hills.',
      ta: 'மலைகளூடே சுரங்கங்களால் இணைக்கப்பட்ட, இராவணன் சீதையை மறைத்துவைத்த இடங்களில் ஒன்று என மரபு.',
      si: 'කඳු හරහා උමං මඟින් සම්බන්ධ, රාවණා සීතා සඟවා තැබූ ස්ථානවලින් එකක් බව කියැවේ.',
    },
  },
  {
    id: 'ravanafalls', kind: 'ravana', lat: 6.8411, lon: 81.0533,
    name: { en: 'Ravana Falls', ta: 'இராவணன் நீர்வீழ்ச்சி', si: 'රාවණා ඇල්ල' },
    place: { en: 'Ella · Uva', ta: 'எல்ல · ஊவா', si: 'ඇල්ල · ඌව' },
    fact: {
      en: 'A waterfall of about 25 m on the road below Ella, one of the most visited falls on the island.',
      ta: 'எல்லவுக்குக் கீழே சாலையோரம் சுமார் 25 மீ உயர நீர்வீழ்ச்சி; தீவில் அதிகம் பார்வையிடப்படும் நீர்வீழ்ச்சிகளில் ஒன்று.',
      si: 'ඇල්ලට පහළින් මාර්ගය අසල මීටර් 25 ක් පමණ උස දිය ඇල්ලකි; දිවයිනේ වැඩිම දෙනා නරඹන ඇල්ලකි.',
    },
    legend: {
      en: 'Sita is said to have bathed in the pool beneath the falls while she was held captive.',
      ta: 'சிறையில் இருந்தபோது சீதை இந்த நீர்வீழ்ச்சியின் கீழுள்ள குளத்தில் நீராடியதாக மரபு.',
      si: 'සිරකර සිටි කාලයේ සීතා මෙම ඇල්ල පාමුල දිය වළේ ස්නානය කළ බව කියැවේ.',
    },
  },
  {
    id: 'ussangoda', kind: 'ravana', lat: 6.0969, lon: 80.9867,
    name: { en: 'Ussangoda', ta: 'உஸ்ஸன்கொட', si: 'උස්සන්ගොඩ' },
    place: { en: 'Hambantota coast · South', ta: 'அம்பாந்தோட்டை கரை · தெற்கு', si: 'හම්බන්තොට වෙරළ · දකුණ' },
    fact: {
      en: 'A protected clifftop plain of red earth and low grass. Its metal-rich serpentine soil keeps trees from growing.',
      ta: 'செம்மண்ணும் குட்டைப் புல்லும் கொண்ட பாதுகாக்கப்பட்ட குன்றுச் சமவெளி. உலோகம் நிறைந்த மண் மரங்கள் வளரவிடுவதில்லை.',
      si: 'රතු පස සහ කෙටි තණකොළ සහිත ආරක්ෂිත කඳු මුදුන් තැනිතලාවකි. ලෝහ බහුල සර්පන්ටයින් පස ගස් වැවීම වළක්වයි.',
    },
    legend: {
      en: 'Told to be where Hanuman set Lanka ablaze, or where Ravana\'s chariot once landed.',
      ta: 'அனுமன் இலங்கைக்குத் தீ வைத்த இடம், அல்லது இராவணனின் விமானம் இறங்கிய இடம் என மரபு.',
      si: 'හනුමා ලංකාවට ගිනි තැබූ තැන, නැතහොත් රාවණාගේ දඬු මොනරය ගොඩබැසූ තැන බව කියැවේ.',
    },
  },
  {
    id: 'rumassala', kind: 'ravana', lat: 6.0193, lon: 80.2361,
    name: { en: 'Rumassala', ta: 'ருமஸ்ஸல', si: 'රූමස්සල' },
    place: { en: 'Galle · South', ta: 'காலி · தெற்கு', si: 'ගාල්ල · දකුණ' },
    fact: {
      en: 'A coastal hill by Galle harbour with unusually rich plant life and a Japanese peace pagoda.',
      ta: 'காலி துறைமுகத்தருகே அபூர்வமான செழுமையான தாவர வளம் கொண்ட கடலோரக் குன்று; ஜப்பானிய சமாதான தாதுகோபமும் உள்ளது.',
      si: 'ගාලු වරාය අසල අසාමාන්‍ය ලෙස පොහොසත් ශාක සම්පතක් ඇති වෙරළබඩ කන්දකි; ජපන් සාම චෛත්‍යයද මෙහි ඇත.',
    },
    legend: {
      en: 'Said to be a piece of the Himalayan herb mountain that Hanuman dropped while carrying it to heal Lakshmana.',
      ta: 'இலட்சுமணனைக் குணப்படுத்த அனுமன் சுமந்து வந்த இமயமலை மூலிகை மலையிலிருந்து விழுந்த துண்டு இது என மரபு.',
      si: 'ලක්ෂ්මණ සුවපත් කිරීමට හනුමා ගෙන ආ හිමාල ඖෂධ කන්දෙන් වැටුණු කැබැල්ලක් බව කියැවේ.',
    },
  },
]

export const SACRED_UI = {
  kicker: { en: 'Sacred Lanka', ta: 'புனித இலங்கை', si: 'පූජනීය ලංකාව' },
  title: { en: 'Shiva and Ravana *across the island*', ta: '*தீவு முழுவதும்* சிவனும் இராவணனும்', si: '*දිවයින පුරා* ශිව සහ රාවණා' },
  intro: {
    en: 'Temples of Shiva and places tied to King Ravana, from Jaffna to Devinuwara. Tap a pin.',
    ta: 'யாழ்ப்பாணம் முதல் தேவேந்திரமுனை வரை சிவாலயங்களும் இராவணன் தொடர்பான இடங்களும். ஒரு குறியைத் தட்டுங்கள்.',
    si: 'යාපනයේ සිට දෙවිනුවර දක්වා ශිව දේවාල සහ රාවණා රජු හා බැඳුණු ස්ථාන. ලකුණක් ඔබන්න.',
  },
  all: { en: 'All', ta: 'அனைத்தும்', si: 'සියල්ල' },
  fact: { en: 'On record', ta: 'வரலாற்றுப் பதிவு', si: 'ඓතිහාසික වාර්තාව' },
  legend: { en: 'In legend', ta: 'புராண மரபு', si: 'ජනප්‍රවාදය' },
  noLegend: { en: 'Known from history; no Ramayana story is attached.', ta: 'வரலாற்றால் அறியப்படுவது; இராமாயணக் கதை எதுவும் இல்லை.', si: 'ඉතිහාසයෙන් දන්නා ස්ථානයකි; රාමායණ කතාවක් සම්බන්ධ නැත.' },
  note: {
    en: 'Ravana sites come from the Ramayana and local tradition, not from archaeology. We mark which is which.',
    ta: 'இராவணன் தலங்கள் இராமாயணத்திலிருந்தும் உள்ளூர் மரபிலிருந்தும் வந்தவை; தொல்லியலிலிருந்து அல்ல. எது எது என்று குறித்துள்ளோம்.',
    si: 'රාවණා ස්ථාන පැමිණෙන්නේ රාමායණයෙන් සහ ප්‍රාදේශීය ජනප්‍රවාදයෙන් මිස පුරාවිද්‍යාවෙන් නොවේ. කුමක් කුමක්දැයි අපි සලකුණු කරමු.',
  },
  festival: { en: 'Festival city', ta: 'விழா நகரம்', si: 'උත්සව නගරය' },
}

// ───────── Angampora ─────────
export const ANGAMPORA = {
  kicker: { en: 'Martial heritage', ta: 'போர்க்கலை மரபு', si: 'සටන් කලා උරුමය' },
  title: { en: '*Angampora*, the fighting art of Lanka', ta: '*அங்கம்பொர*, இலங்கையின் போர்க்கலை', si: '*අංගම්පොර*, ලංකාවේ සටන් කලාව' },
  intro: {
    en: 'Sri Lanka\'s own martial art. The name joins anga (body) and pora (fight).',
    ta: 'இலங்கையின் சொந்தப் போர்க்கலை. அங்க (உடல்), பொர (சண்டை) என்ற சொற்களின் இணைப்பு.',
    si: 'ශ්‍රී ලංකාවේම සටන් කලාවයි. අංග (ශරීරය) සහ පොර (සටන) යන වචන එක්වී මෙම නම සෑදේ.',
  },
  cards: [
    {
      id: 'origins', n: '01',
      h: { en: 'Origins', ta: 'தோற்றம்', si: 'සම්භවය' },
      legend: {
        en: 'Tradition traces it back thousands of years, and some lineages link it to the age of Ravana.',
        ta: 'மரபு இதை ஆயிரக்கணக்கான ஆண்டுகள் பின்னோக்கிக் கொண்டு செல்கிறது; சில பரம்பரைகள் இராவணன் காலத்துடன் இணைக்கின்றன.',
        si: 'ජනප්‍රවාදය එය වසර දහස් ගණනක් ඈතට ගෙන යන අතර සමහර පරම්පරා රාවණා යුගය හා සම්බන්ධ කරයි.',
      },
      fact: {
        en: 'It was taught to warriors of the Sinhala kingdoms and passed down through two great lineages, Maruwalliya and Sudhaliya.',
        ta: 'சிங்கள இராச்சியங்களின் வீரர்களுக்குக் கற்பிக்கப்பட்டது; மருவல்லிய, சுதலிய என்ற இரு பெரும் பரம்பரைகள் வழியே கடத்தப்பட்டது.',
        si: 'සිංහල රාජධානිවල රණශූරයන්ට උගන්වන ලද අතර මරුවල්ලිය සහ සුදලිය යන මහා පරම්පරා දෙක හරහා පැවත ආවේය.',
      },
    },
    {
      id: 'history', n: '02',
      h: { en: 'History', ta: 'வரலாறு', si: 'ඉතිහාසය' },
      fact: {
        en: 'After the 1818 Uva-Wellassa rebellion the British banned it. Families kept it alive in secret until it returned after independence in 1948.',
        ta: '1818 ஊவா-வெல்லஸ்ஸ கிளர்ச்சிக்குப் பின் பிரித்தானியர் இதைத் தடை செய்தனர். 1948 சுதந்திரத்துக்குப் பின் மீளும் வரை குடும்பங்கள் இரகசியமாகப் பாதுகாத்தன.',
        si: '1818 ඌව-වෙල්ලස්ස කැරැල්ලෙන් පසු බ්‍රිතාන්‍යයන් එය තහනම් කළහ. 1948 නිදහසින් පසු යළි මතුවන තුරු පවුල් රහසිගතව එය රැකගත්හ.',
      },
    },
    {
      id: 'techniques', n: '03',
      h: { en: 'Techniques', ta: 'நுட்பங்கள்', si: 'ශිල්ප ක්‍රම' },
      fact: {
        en: 'Angam is the unarmed art of strikes, locks, throws and grappling. Illangam is armed combat. Fighters also study nila, the body\'s vital points.',
        ta: 'அங்கம் என்பது அடி, பூட்டு, எறிதல், மல்யுத்தம் கொண்ட ஆயுதமற்ற கலை. இல்லங்கம் ஆயுதப் போர். வீரர்கள் உடலின் உயிர்நிலைகளான "நில"வையும் கற்பர்.',
        si: 'අංගම් යනු පහරදීම්, අගුලු දැමීම්, විසිකිරීම් සහ පොරබැදීම් ඇතුළත් නිරායුධ කලාවයි. ඉලංගම් යනු ආයුධ සටනයි. සටන්කරුවන් ශරීරයේ මර්මස්ථාන වන "නිල" ද හදාරති.',
      },
      legend: {
        en: 'A third branch, maya angam, is said to use chants and ritual power. It is told of, not documented.',
        ta: 'மூன்றாவது கிளையான மாய அங்கம் மந்திரங்களையும் சடங்கு சக்தியையும் பயன்படுத்துவதாகக் கூறப்படுகிறது; இது கதையாக மட்டுமே உள்ளது.',
        si: 'තුන්වන ශාඛාව වන මායා අංගම් මන්ත්‍ර සහ චාරිත්‍ර බලය භාවිත කරන බව කියැවේ. එය ලේඛනගත නොව කතාවක් පමණි.',
      },
    },
    {
      id: 'culture', n: '04',
      h: { en: 'Cultural importance', ta: 'பண்பாட்டு முக்கியத்துவம்', si: 'සංස්කෘතික වැදගත්කම' },
      fact: {
        en: 'Training starts with a salute to the teacher and is held in a pit-floored hut, the angam maduwa. Today it is taught again and performed at festivals.',
        ta: 'பயிற்சி ஆசிரியருக்கு வணக்கம் செலுத்தித் தொடங்கி, குழித் தரை கொண்ட "அங்கம் மடுவ" குடிலில் நடைபெறும். இன்று மீண்டும் கற்பிக்கப்பட்டு விழாக்களில் நிகழ்த்தப்படுகிறது.',
        si: 'පුහුණුව ගුරුවරයාට ආචාර කිරීමෙන් ඇරඹෙන අතර වළ පොළොවක් සහිත "අංගම් මඩුව" තුළ පැවැත්වේ. අද එය යළි උගන්වන අතර උත්සවවලදී රඟ දැක්වේ.',
      },
    },
  ],
  weaponsH: { en: 'Traditional weapons', ta: 'பாரம்பரிய ஆயுதங்கள்', si: 'සාම්ප්‍රදායික ආයුධ' },
  weapons: [
    { n: 'Kaduwa', ta: 'கடுவ', si: 'කඩුව', d: { en: 'Sword', ta: 'வாள்', si: 'කඩුව' } },
    { n: 'Ethunu kaduwa', ta: 'எத்துனு கடுவ', si: 'එතුණු කඩුව', d: { en: 'Flexible whip blade', ta: 'வளையும் சாட்டை வாள்', si: 'නැමෙන කස තලය' } },
    { n: 'Paliha', ta: 'பலிஹ', si: 'පලිහ', d: { en: 'Shield', ta: 'கேடயம்', si: 'පලිහ' } },
    { n: 'Hella', ta: 'ஹெல்ல', si: 'හෙල්ල', d: { en: 'Spear', ta: 'ஈட்டி', si: 'හෙල්ල' } },
    { n: 'Polla', ta: 'பொல்ல', si: 'පොල්ල', d: { en: 'Fighting staff', ta: 'சண்டைக் கோல்', si: 'සටන් පොල්ල' } },
    { n: 'Kirichchiya', ta: 'கிரிச்சிய', si: 'කිරිච්චිය', d: { en: 'Dagger', ta: 'குத்துவாள்', si: 'කිරිච්චිය' } },
  ],
}
