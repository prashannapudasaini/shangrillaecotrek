// Enriched editorial, seasonal, departure, media, FAQ, review, packing,
// and interactive topographic route map data for all 10 Nepal itineraries.

const SEASON_PROFILES = {
  khumbu: {
    months: [
      { month: 'Jan', status: 'caution' },
      { month: 'Feb', status: 'good' },
      { month: 'Mar', status: 'prime' },
      { month: 'Apr', status: 'prime' },
      { month: 'May', status: 'prime' },
      { month: 'Jun', status: 'avoid' },
      { month: 'Jul', status: 'avoid' },
      { month: 'Aug', status: 'avoid' },
      { month: 'Sep', status: 'good' },
      { month: 'Oct', status: 'prime' },
      { month: 'Nov', status: 'prime' },
      { month: 'Dec', status: 'good' },
    ],
    seasons: [
      {
        id: 'spring',
        title: 'Spring · Pre-Monsoon',
        months: 'March – May',
        rating: 'Prime Window',
        dayTemp: '8°C to 16°C',
        nightTemp: '-10°C to -2°C',
        visibility: 'Clear mornings, occasional afternoon haze below 3,500m',
        trailFeel: 'Blooming rhododendrons in Phakding & Tengboche; expedition buzz toward Base Camp.',
        summary: 'Warming valley temperatures, longer daylight hours, and high summit activity make April–May especially lively above Namche Bazaar.',
      },
      {
        id: 'autumn',
        title: 'Autumn · Post-Monsoon',
        months: 'September – November',
        rating: 'Prime Window',
        dayTemp: '6°C to 15°C',
        nightTemp: '-12°C to -3°C',
        visibility: 'Razor-sharp Himalayan skyline from dawn to dusk',
        trailFeel: 'Dry, firm granite trails, busy Lukla flights, and crisp high-pressure skies.',
        summary: 'Considered the clearest window of the year across the Khumbu, ideal for sunrise photography from Kala Patthar or Gokyo Ri.',
      },
      {
        id: 'winter',
        title: 'Winter · High Clear',
        months: 'December – February',
        rating: 'Cold / Quiet',
        dayTemp: '-2°C to 8°C',
        nightTemp: '-20°C to -10°C',
        visibility: 'Deep blue skies with minimal cloud build-up',
        trailFeel: 'Quiet lodges, frozen streams above Dingboche, and high passes often snowbound.',
        summary: 'Rewarding solitude for trekkers comfortable with sub-zero dining rooms and sleeping bags rated to -20°C; passes may close after storms.',
      },
      {
        id: 'monsoon',
        title: 'Monsoon · Summer',
        months: 'June – August',
        rating: 'Weather Buffer Advised',
        dayTemp: '12°C to 18°C',
        nightTemp: '2°C to 8°C',
        visibility: 'Fleeting early-morning windows behind valley cloud',
        trailFeel: 'Lush moss forests, frequent Lukla flight delays, and quiet teahouses.',
        summary: 'Frequent cloud cover hides high peaks and interrupts flights into Lukla; helicopter rerouting or extra Kathmandu days are essential.',
      },
    ],
  },
  annapurna: {
    months: [
      { month: 'Jan', status: 'caution' },
      { month: 'Feb', status: 'good' },
      { month: 'Mar', status: 'prime' },
      { month: 'Apr', status: 'prime' },
      { month: 'May', status: 'good' },
      { month: 'Jun', status: 'avoid' },
      { month: 'Jul', status: 'avoid' },
      { month: 'Aug', status: 'avoid' },
      { month: 'Sep', status: 'good' },
      { month: 'Oct', status: 'prime' },
      { month: 'Nov', status: 'prime' },
      { month: 'Dec', status: 'good' },
    ],
    seasons: [
      {
        id: 'spring',
        title: 'Spring · Blossom Season',
        months: 'March – May',
        rating: 'Prime Window',
        dayTemp: '12°C to 20°C',
        nightTemp: '-5°C to 4°C',
        visibility: 'Clear dawn panoramas of Machhapuchhre and Annapurna I',
        trailFeel: 'Scarlet rhododendron canopy along the lower ridges and Gurung villages.',
        summary: 'Mild valley days make climbing the stone staircases above Ghandruk and Chhomrong comfortable while high cirques remain dramatic.',
      },
      {
        id: 'autumn',
        title: 'Autumn · Classic Clear',
        months: 'September – November',
        rating: 'Prime Window',
        dayTemp: '10°C to 18°C',
        nightTemp: '-7°C to 3°C',
        visibility: 'Unbroken mountain clarity after mid-September',
        trailFeel: 'Golden rice terraces in the lower foothills and dry, stable high trails.',
        summary: 'The finest overall balance of reliable visibility, festival atmosphere in villages, and predictable trail conditions.',
      },
      {
        id: 'winter',
        title: 'Winter · Solitude',
        months: 'December – February',
        rating: 'Possible on Lower/Mid Routes',
        dayTemp: '4°C to 12°C',
        nightTemp: '-14°C to -4°C',
        visibility: 'Glass-clear mornings after fresh mountain snow',
        trailFeel: 'Uncrowded teahouses; Thorong La and Sanctuary require avalanche awareness after storms.',
        summary: 'Mardi Himal and lower Annapurna remain accessible all winter, whereas Thorong La (5,416m) can see deep snowdrifts in January.',
      },
      {
        id: 'monsoon',
        title: 'Monsoon · Green Foothills',
        months: 'June – August',
        rating: 'Challenging',
        dayTemp: '16°C to 24°C',
        nightTemp: '8°C to 14°C',
        visibility: 'Brief sunrise breaks with afternoon cloud',
        trailFeel: 'Heavy rain and leeches below 2,600m; northern Annapurna (Manang) stays drier.',
        summary: 'South-facing slopes into the Sanctuary are wet and slippery; travelers wanting summer trekking are steered toward Upper Mustang instead.',
      },
    ],
  },
  manaslu: {
    months: [
      { month: 'Jan', status: 'avoid' },
      { month: 'Feb', status: 'caution' },
      { month: 'Mar', status: 'prime' },
      { month: 'Apr', status: 'prime' },
      { month: 'May', status: 'prime' },
      { month: 'Jun', status: 'avoid' },
      { month: 'Jul', status: 'avoid' },
      { month: 'Aug', status: 'avoid' },
      { month: 'Sep', status: 'good' },
      { month: 'Oct', status: 'prime' },
      { month: 'Nov', status: 'prime' },
      { month: 'Dec', status: 'caution' },
    ],
    seasons: [
      {
        id: 'spring',
        title: 'Spring · High Pass Window',
        months: 'March – May',
        rating: 'Prime Window',
        dayTemp: '10°C to 19°C',
        nightTemp: '-8°C to 2°C',
        visibility: 'Sharp views of Manaslu from Lho and Samagaon',
        trailFeel: 'Quiet upper valleys warming steadily as winter snow recedes from Larkya La.',
        summary: 'By mid-March the pass trail is well-trodden again, while the Budhi Gandaki gorge fills with spring wildflowers and waterfalls.',
      },
      {
        id: 'autumn',
        title: 'Autumn · Best Clarity',
        months: 'September – November',
        rating: 'Prime Window',
        dayTemp: '8°C to 17°C',
        nightTemp: '-10°C to 1°C',
        visibility: 'Crystal-clear morning views of Manaslu & Himlung Himal',
        trailFeel: 'Stable pass conditions and harvest season across Nubri and Tsum villages.',
        summary: 'Late September through November provides the safest weather stability for crossing Larkya La (5,106m) without deep snow.',
      },
      {
        id: 'winter',
        title: 'Winter · Pass Closure Risk',
        months: 'December – February',
        rating: 'Caution Above Samdo',
        dayTemp: '0°C to 10°C',
        nightTemp: '-18°C to -8°C',
        visibility: 'Stark, wind-scoured blue skies',
        trailFeel: 'Many teahouses at Dharmasala close; Tsum Valley remains culturally intact lower down.',
        summary: 'Heavy snowfall frequently closes Larkya La from late December through February, though lower Nubri and Tsum villages can still be visited.',
      },
      {
        id: 'monsoon',
        title: 'Monsoon · Gorge Rains',
        months: 'June – August',
        rating: 'Not Recommended',
        dayTemp: '18°C to 26°C',
        nightTemp: '9°C to 15°C',
        visibility: 'Mist inside the Budhi Gandaki gorge',
        trailFeel: 'Muddy approach tracks and monsoon landslide risk on the road to Machha Khola.',
        summary: 'Road access and lower cliff trails are prone to rain disruption; restricted-area expeditions concentrate strictly in spring and autumn.',
      },
    ],
  },
  langtang: {
    months: [
      { month: 'Jan', status: 'caution' },
      { month: 'Feb', status: 'good' },
      { month: 'Mar', status: 'prime' },
      { month: 'Apr', status: 'prime' },
      { month: 'May', status: 'prime' },
      { month: 'Jun', status: 'avoid' },
      { month: 'Jul', status: 'avoid' },
      { month: 'Aug', status: 'avoid' },
      { month: 'Sep', status: 'good' },
      { month: 'Oct', status: 'prime' },
      { month: 'Nov', status: 'prime' },
      { month: 'Dec', status: 'good' },
    ],
    seasons: [
      {
        id: 'spring',
        title: 'Spring · Bamboo & Blossoms',
        months: 'March – May',
        rating: 'Prime Window',
        dayTemp: '11°C to 19°C',
        nightTemp: '-6°C to 3°C',
        visibility: 'Clear morning panoramas from Kyanjin Ri & Tserko Ri',
        trailFeel: 'Rich birdlife, bamboo shade near Lama Hotel, and blooming alpine pastures.',
        summary: 'An easy road transfer from Kathmandu puts you straight into prime spring forest trails without relying on domestic mountain flights.',
      },
      {
        id: 'autumn',
        title: 'Autumn · Crisp Valley Air',
        months: 'September – November',
        rating: 'Prime Window',
        dayTemp: '9°C to 17°C',
        nightTemp: '-8°C to 2°C',
        visibility: 'Unobstructed views of Langtang Lirung and Yala Peak',
        trailFeel: 'Dry river trails, bustling yak cheese dairy, and comfortable lodge evenings.',
        summary: 'October and November bring stable sunshine across the upper valley with effortless visibility over the Tibetan border peaks.',
      },
      {
        id: 'winter',
        title: 'Winter · Quiet Ridge Walks',
        months: 'December – February',
        rating: 'Good with Warm Layers',
        dayTemp: '3°C to 11°C',
        nightTemp: '-15°C to -5°C',
        visibility: 'Clear, dry mountain air',
        trailFeel: 'Peaceful Tamang villages; snow above Kyanjin Gompa may limit Tserko Ri.',
        summary: 'Because Kyanjin Gompa sits below 3,900m, Langtang stays open longer into December and opens earlier in February than high-pass circuits.',
      },
      {
        id: 'monsoon',
        title: 'Monsoon · Misty Gorge',
        months: 'June – August',
        rating: 'Caution',
        dayTemp: '16°C to 22°C',
        nightTemp: '8°C to 13°C',
        visibility: 'Morning cloud often lingers along the valley wall',
        trailFeel: 'Wet forest steps and swollen river crossings; waterfalls at full flow.',
        summary: 'Possible for adventurous botanists, though cloud frequently obscures Langtang Lirung and monsoon showers soften the Syabrubesi road.',
      },
    ],
  },
  mustang: {
    months: [
      { month: 'Jan', status: 'avoid' },
      { month: 'Feb', status: 'avoid' },
      { month: 'Mar', status: 'good' },
      { month: 'Apr', status: 'prime' },
      { month: 'May', status: 'prime' },
      { month: 'Jun', status: 'prime' },
      { month: 'Jul', status: 'prime' },
      { month: 'Aug', status: 'prime' },
      { month: 'Sep', status: 'prime' },
      { month: 'Oct', status: 'prime' },
      { month: 'Nov', status: 'good' },
      { month: 'Dec', status: 'avoid' },
    ],
    seasons: [
      {
        id: 'monsoon',
        title: 'Summer · Rain-Shadow Prime',
        months: 'June – August',
        rating: 'Unique Prime Window',
        dayTemp: '16°C to 24°C',
        nightTemp: '4°C to 10°C',
        visibility: 'Blue skies above the dry Trans-Himalayan plateau',
        trailFeel: 'Warm desert trekking while the rest of Nepal experiences monsoon rain.',
        summary: 'Sheltered behind Annapurna and Dhaulagiri, Upper Mustang stays remarkably dry all summer, making July–August one of its flagship seasons.',
      },
      {
        id: 'spring',
        title: 'Spring · Tiji Festival Season',
        months: 'March – May',
        rating: 'Prime Window',
        dayTemp: '12°C to 20°C',
        nightTemp: '-4°C to 5°C',
        visibility: 'Clear mornings with strong afternoon valley winds',
        trailFeel: 'Apricot blossoms near Kagbeni and vibrant monastic dances in Lo Manthang (May).',
        summary: 'Dry canyons and cultural energy around Lo Manthang make spring ideal, especially when timed with the three-day Tiji festival.',
      },
      {
        id: 'autumn',
        title: 'Autumn · Harvest & Clear Passes',
        months: 'September – November',
        rating: 'Prime Window',
        dayTemp: '10°C to 18°C',
        nightTemp: '-6°C to 4°C',
        visibility: 'Sharp views back toward Nilgiri and Dhaulagiri',
        trailFeel: 'Buckwheat fields glowing crimson beside whitewashed mud-brick settlements.',
        summary: 'Stable Pokhara–Jomsom weather, golden harvests, and crisp desert light through late October.',
      },
      {
        id: 'winter',
        title: 'Winter · Frozen Kingdom',
        months: 'December – February',
        rating: 'Closed / Extreme Cold',
        dayTemp: '-2°C to 6°C',
        nightTemp: '-18°C to -10°C',
        visibility: 'Harsh, biting plateau winds',
        trailFeel: 'Most families and lodges close in Lo Manthang and relocate south for winter.',
        summary: 'Bitter winds and seasonal lodge closures make winter travel above Chele impractical.',
      },
    ],
  },
  dhaulagiri: {
    months: [
      { month: 'Jan', status: 'avoid' },
      { month: 'Feb', status: 'avoid' },
      { month: 'Mar', status: 'caution' },
      { month: 'Apr', status: 'prime' },
      { month: 'May', status: 'prime' },
      { month: 'Jun', status: 'avoid' },
      { month: 'Jul', status: 'avoid' },
      { month: 'Aug', status: 'avoid' },
      { month: 'Sep', status: 'good' },
      { month: 'Oct', status: 'prime' },
      { month: 'Nov', status: 'good' },
      { month: 'Dec', status: 'avoid' },
    ],
    seasons: [
      {
        id: 'spring',
        title: 'Spring · Glacier Melting Window',
        months: 'April – May',
        rating: 'Prime Window',
        dayTemp: '6°C to 15°C',
        nightTemp: '-12°C to -3°C',
        visibility: 'Clear early light across Dhaulagiri West Face',
        trailFeel: 'Packed snow bridges in French Pass before summer thaw begins.',
        summary: 'Warming afternoon camps make Chhonbardan Glacier and French Pass manageable with proper crampons and tent support.',
      },
      {
        id: 'autumn',
        title: 'Autumn · Classic Expedition Clarity',
        months: 'Late September – November',
        rating: 'Prime Window',
        dayTemp: '5°C to 14°C',
        nightTemp: '-14°C to -4°C',
        visibility: 'Sharp crisp views across Hidden Valley and Annapurna I',
        trailFeel: 'Firm moraine walking and stable barometric pressure across high passes.',
        summary: 'October offers the dry stability and bright skies ideal for five high nights above 4,500 meters.',
      },
      {
        id: 'winter',
        title: 'Winter · Deep Pass Snows',
        months: 'December – March',
        rating: 'Closed / Extreme Snow',
        dayTemp: '-4°C to 5°C',
        nightTemp: '-22°C to -12°C',
        visibility: 'Brittle polar air',
        trailFeel: 'Heavy drifts block French Pass and Dhampus Pass all mid-winter.',
        summary: 'Deep avalanche-prone snow closes the upper Myagdi Khola glacier camps until mid-April.',
      },
      {
        id: 'monsoon',
        title: 'Monsoon · Muddy Canyon Approach',
        months: 'June – August',
        rating: 'Not Recommended',
        dayTemp: '15°C to 24°C',
        nightTemp: '6°C to 12°C',
        visibility: 'Fog shrouded canyon ridges',
        trailFeel: 'Flooded Myagdi river trails and constant canyon cloud below Italian BC.',
        summary: 'Steep river approaches above Dobang are muddy and prone to washouts during monsoon months.',
      },
    ],
  },
  dolpo: {
    months: [
      { month: 'Jan', status: 'avoid' },
      { month: 'Feb', status: 'avoid' },
      { month: 'Mar', status: 'avoid' },
      { month: 'Apr', status: 'caution' },
      { month: 'May', status: 'prime' },
      { month: 'Jun', status: 'prime' },
      { month: 'Jul', status: 'prime' },
      { month: 'Aug', status: 'prime' },
      { month: 'Sep', status: 'prime' },
      { month: 'Oct', status: 'prime' },
      { month: 'Nov', status: 'caution' },
      { month: 'Dec', status: 'avoid' },
    ],
    seasons: [
      {
        id: 'monsoon',
        title: 'Summer · Dry Rain-Shadow Prime',
        months: 'June – August',
        rating: 'Prime Window',
        dayTemp: '14°C to 22°C',
        nightTemp: '2°C to 8°C',
        visibility: 'Crisp blue skies above Phoksundo Lake and Shey Gompa',
        trailFeel: 'Wildflowers across green nomadic pastures while southern Nepal sees rain.',
        summary: 'Sheltered behind Dhaulagiri, Upper Dolpo stays remarkably dry through summer when high 5,000m passes are completely snow-free.',
      },
      {
        id: 'autumn',
        title: 'Autumn · Caravan Harvest',
        months: 'September – October',
        rating: 'Prime Window',
        dayTemp: '9°C to 17°C',
        nightTemp: '-7°C to 2°C',
        visibility: 'Crystal clarity from Kang La across Crystal Mountain',
        trailFeel: 'Barley harvests in Saldang and yak caravans moving south before snows.',
        summary: 'Late September through mid-October balances mild canyon air, golden birch woods, and clear passes.',
      },
      {
        id: 'spring',
        title: 'Late Spring · Early Openings',
        months: 'April – May',
        rating: 'Opening Window (May Best)',
        dayTemp: '10°C to 18°C',
        nightTemp: '-6°C to 3°C',
        visibility: 'Clear mornings with chilly high passes',
        trailFeel: 'Kang La clears gradually from late April into May.',
        summary: 'May opens the high north circuits cleanly as winter snow settles on Kang La and Jeng La.',
      },
      {
        id: 'winter',
        title: 'Winter · Snowbound Passes',
        months: 'November – March',
        rating: 'Closed Above Phoksundo',
        dayTemp: '-4°C to 5°C',
        nightTemp: '-20°C to -10°C',
        visibility: 'Harsh, biting plateau winds',
        trailFeel: 'Villagers migrate south and 5,000m caravan passes lock beneath winter snow.',
        summary: 'Upper Dolpo’s northern passes remain impassable until spring warmth arrives.',
      },
    ],
  },
  kanchenjunga: {
    months: [
      { month: 'Jan', status: 'avoid' },
      { month: 'Feb', status: 'caution' },
      { month: 'Mar', status: 'good' },
      { month: 'Apr', status: 'prime' },
      { month: 'May', status: 'prime' },
      { month: 'Jun', status: 'avoid' },
      { month: 'Jul', status: 'avoid' },
      { month: 'Aug', status: 'avoid' },
      { month: 'Sep', status: 'good' },
      { month: 'Oct', status: 'prime' },
      { month: 'Nov', status: 'prime' },
      { month: 'Dec', status: 'caution' },
    ],
    seasons: [
      {
        id: 'spring',
        title: 'Spring · Magnolia & Rhododendron',
        months: 'April – May',
        rating: 'Prime Window',
        dayTemp: '10°C to 18°C',
        nightTemp: '-8°C to 2°C',
        visibility: 'Dramatic mornings across Jannu North Wall and Pangpema',
        trailFeel: 'Vibrant magnolia and multi-colored rhododendron forests below Ghunsa.',
        summary: 'Spring paints the eastern Tamor hills in color while Sele Le Pass snow opens cleanly for north-south crossovers.',
      },
      {
        id: 'autumn',
        title: 'Autumn · Pure Skyline',
        months: 'October – November',
        rating: 'Prime Window',
        dayTemp: '8°C to 16°C',
        nightTemp: '-10°C to 0°C',
        visibility: 'Sparkling clarity over Kanchenjunga’s five 8,000m crests',
        trailFeel: 'Dry eastern stone paths and lively cardamom harvest seasons.',
        summary: 'October and November deliver the sharpest mountain panoramas across both Pangpema and Oktang viewpoints.',
      },
      {
        id: 'winter',
        title: 'Winter · Isolated High Camps',
        months: 'December – February',
        rating: 'Caution Above Ghunsa',
        dayTemp: '0°C to 9°C',
        nightTemp: '-16°C to -6°C',
        visibility: 'Deep eastern blue skies',
        trailFeel: 'Lhonak and Sele Le often snow-blocked; lodges close above Ghunsa.',
        summary: 'Heavy east-border snowfalls make upper Pangpema and Sele Le unsuitable in mid-winter.',
      },
      {
        id: 'monsoon',
        title: 'Monsoon · Eastern Downpours',
        months: 'June – August',
        rating: 'Not Recommended',
        dayTemp: '17°C to 25°C',
        nightTemp: '9°C to 14°C',
        visibility: 'Low mist across eastern hills',
        trailFeel: 'Wet forests, leeches below 2,800m, and monsoon road disruptions near Taplejung.',
        summary: 'Eastern Nepal receives early heavy monsoon rain; focus exclusively on spring and autumn departures.',
      },
    ],
  },
};

const PACKING_DETAILED = {
  clothing: [
    'Moisture-wicking merino or synthetic base layers (2 short-sleeve, 2 long-sleeve)',
    'Midweight fleece pullover or active insulated mid-layer',
    'Heavy 700+ fill expedition down jacket for high camps & cold dining rooms',
    'Waterproof, breathable GORE-TEX (or equivalent) shell jacket & rain trousers',
    'Two pairs of quick-dry trekking trousers + thermal base leggings for above 3,800m',
    'Warm windproof gloves + lightweight liner gloves, wool beanie, buff, and sun brim hat',
    '4 pairs wool hiking socks + 1 thick pair reserved exclusively for sleeping',
  ],
  gear: [
    'Broken-in waterproof trekking boots with ankle support + light camp sandals/shoes',
    'Four-season sleeping bag rated -10°C to -18°C (clean rentals available in Kathmandu)',
    'Adjustable aluminum/carbon trekking poles (vital for steep stone descents & passes)',
    'Daypack (28L–35L with rain cover) + soft 70L–80L duffel carried by your porter',
    'Headlamp with spare batteries (pre-dawn summit starts & power outages)',
    'Two 1L insulated/Nalgene water bottles + water purification tablets or UV filter',
    'Category 3/4 glacier-rated sunglasses & SPF 50+ high-altitude sunscreen + lip balm',
  ],
  essentials: [
    'Valid passport (6+ months validity), visa, 4 passport photos & insurance certificate',
    'Personal blister care (Compeed), ibuprofen, Diamox (consult physician), ORS packets',
    'High-capacity power bank (20,000mAh — cold drains phone/camera batteries fast)',
    'Quick-dry microfiber travel towel, wet wipes, biodegradable soap & hand sanitizer',
    'Personal trail snacks: nuts, electrolyte sachets, energy chews & ginger lozenges',
  ],
};

const TREK_DETAILS = {
  'everest-base-camp': {
    quickStats: {
      groupSize: '2 – 10 Trekkers (or Private)',
      startEnd: 'Kathmandu / Lukla',
      tripGrade: 'Challenging · Non-technical',
      walkAverage: '5 – 7 hrs / day (~130 km total)',
      guideRatio: '1 Certified Leader + Asst. per 4 guests',
    },
    seasonProfile: 'khumbu',
    departures: [
      { id: 'ebc-1', season: 'Autumn 2026', startDate: '2026-10-03', endDate: '2026-10-16', status: 'Guaranteed', spotsLeft: 3, price: '$1,499', groupSize: '7 / 10 booked' },
      { id: 'ebc-2', season: 'Autumn 2026', startDate: '2026-10-17', endDate: '2026-10-30', status: 'Filling Fast', spotsLeft: 2, price: '$1,499', groupSize: '8 / 10 booked' },
      { id: 'ebc-3', season: 'Autumn 2026', startDate: '2026-11-04', endDate: '2026-11-17', status: 'Available', spotsLeft: 6, price: '$1,499', groupSize: '4 / 10 booked' },
      { id: 'ebc-4', season: 'Winter 2026', startDate: '2026-12-05', endDate: '2026-12-18', status: 'Available', spotsLeft: 8, price: '$1,420', groupSize: '2 / 10 booked' },
      { id: 'ebc-5', season: 'Spring 2027', startDate: '2027-03-20', endDate: '2027-04-02', status: 'Guaranteed', spotsLeft: 5, price: '$1,499', groupSize: '5 / 10 booked' },
      { id: 'ebc-6', season: 'Spring 2027', startDate: '2027-04-10', endDate: '2027-04-23', status: 'Available', spotsLeft: 7, price: '$1,499', groupSize: '3 / 10 booked' },
    ],
    gallery: [
      { src: '/images/everest.jpg', alt: 'Everest Base Camp yellow expedition tents beside the Khumbu Icefall', caption: 'Spring expedition tents arranged along the lateral moraine of the Khumbu Glacier at 5,364m.', location: 'Everest Base Camp · 5,364m', tag: 'Objective' },
      { src: '/images/home/namche.jpg', alt: 'Namche Bazaar amphitheatre built into the Khumbu mountainside', caption: 'First acclimatization morning looking across the horseshoe terraces of Namche Bazaar.', location: 'Namche Bazaar · 3,440m', tag: 'Sherpa Capital' },
      { src: '/images/home/bridge.jpg', alt: 'Prayer-flag draped Hillary Suspension Bridge above the Dudh Kosi River', caption: 'Crossing the high steel Hillary Bridge above the churning glacier waters of the Dudh Kosi.', location: 'Larja Dobhan Gorge · 2,920m', tag: 'Trail Crossing' },
      { src: '/images/home/monastery.jpg', alt: 'Buddhist monastery beneath jagged snow peaks with prayer flags', caption: 'Afternoon butter lamps and quiet courtyard views facing Ama Dablam from Tengboche.', location: 'Tengboche Monastery · 3,867m', tag: 'Culture' },
      { src: '/images/home/acclimatize.jpg', alt: 'Trekkers pausing on a rocky high-altitude ridge during acclimatization', caption: 'Gradual acclimatization hike above Dingboche toward Nangkartshang Peak.', location: 'Dingboche Ridge · 4,800m', tag: 'Acclimatization' },
      { src: '/images/home/sunrise-viewpoint.jpg', alt: 'First alpenglow touching high Himalayan summit ridges at dawn', caption: 'First light igniting the summit pyramid of Everest and Nuptse from Kala Patthar.', location: 'Kala Patthar · 5,545m', tag: 'Sunrise Summit' },
    ],
    video: { src: '/hero_trek.mp4', poster: '/images/everest.jpg', title: 'Khumbu Trail Atmosphere Film', subtitle: '42-second field reel captured along the high ridges between Namche, Dingboche, and Kala Patthar.', duration: '0:42' },
    permitsList: [
      { name: 'Khumbu Pasang Lhamu Rural Municipality Entry Permit', note: 'Issued at Lukla / Monjo checkpoint on day 2–3; replaces TIMS in the Everest region.' },
      { name: 'Sagarmatha National Park Entry Permit', note: 'Checked at Monjo gate before Jorsalle; preserves the UNESCO high-alpine reserve.' },
    ],
    routeMap: {
      subtitle: 'Khumbu Corridor · Kathmandu → Lukla → EBC → Kala Patthar',
      totalDistanceKm: '130 km walking',
      highestSleepM: 5164,
      highestPointM: 5545,
      compassNote: 'Dudh Kosi & Imja Khola Valley',
      riverPath: 'M 140 385 Q 245 330 330 278 T 500 225 Q 640 190 795 108',
      peaks: [
        { name: 'Mt. Everest', elevation: '8,848.86m', x: 830, y: 66 },
        { name: 'Ama Dablam', elevation: '6,812m', x: 642, y: 298 },
        { name: 'Thamserku', elevation: '6,608m', x: 422, y: 344 },
        { name: 'Pumori', elevation: '7,161m', x: 742, y: 74 },
      ],
      days: [
        { shortName: 'Kathmandu', altitudeM: 1400, walkHours: 'Arrival + Briefing', distance: 'Airport Transfer', meals: 'Welcome Tea', lodging: 'Boutique Hotel, Kathmandu', terrain: 'City transfer & gear review', isAcclimatization: false, isHighlight: false, x: 74, y: 345, details: 'Our airport representative meets you at Tribhuvan International Airport and transfers you to your Kathmandu hotel. Late afternoon includes an equipment check, Lukla baggage weight balancing (10 kg duffel + 5 kg daypack), and a relaxed welcome briefing with your Sherpa lead guide.' },
        { shortName: 'Lukla → Phakding', altitudeM: 2610, maxAltitudeM: 2860, walkHours: '3 – 4 hrs', distance: '8 km', meals: 'B · L · D', lodging: 'Stone-built Teahouse', terrain: 'Stone steps & pine riverside path', isAcclimatization: false, isHighlight: false, x: 162, y: 325, details: 'An early 35-minute mountain flight (from Kathmandu or Ramechhap in peak months) lands on Lukla’s tilted airstrip at 2,860m. Meeting your porters over hot tea, you descend gently beside the Dudh Kosi through Chheplung and Ghat to restful Phakding.' },
        { shortName: 'Namche Bazaar', altitudeM: 3440, walkHours: '6 – 7 hrs', distance: '11 km', meals: 'B · L · D', lodging: 'Comfort Mountain Lodge', terrain: 'Suspension bridges & steady forest switchbacks', isAcclimatization: false, isHighlight: false, x: 256, y: 286, details: 'After clearing the Sagarmatha National Park gate at Monjo, the trail crosses the famous twin Hillary Suspension Bridges draped in prayer flags before climbing the pine zigzags of Top Danda—often offering your very first glimpse of Everest.' },
        { shortName: 'Namche Acclim.', altitudeM: 3440, maxAltitudeM: 3880, walkHours: '3.5 hrs', distance: '5 km', meals: 'B · L · D', lodging: 'Comfort Mountain Lodge', terrain: 'Open ridge & Sherpa heritage trail', isAcclimatization: true, isHighlight: false, x: 304, y: 248, details: 'Active acclimatization follows the "climb high, sleep low" principle: hike up to the Syangboche ridge and Everest View Hotel (3,880m) facing Ama Dablam, then visit Khumjung monastery and bakery before resting back in Namche.' },
        { shortName: 'Tengboche', altitudeM: 3867, walkHours: '5 – 6 hrs', distance: '10 km', meals: 'B · L · D', lodging: 'Monastery Ridge Lodge', terrain: 'Contouring cliff path & rhododendron climb', isAcclimatization: false, isHighlight: false, x: 392, y: 242, details: 'Enjoy a sweeping balcony walk above the Imja Khola down to Phunki Tenga for lunch beside water-driven prayer wheels, then climb two hours through pine and rhododendron woods to Tengboche Monastery’s grand afternoon chanting.' },
        { shortName: 'Dingboche', altitudeM: 4410, walkHours: '5 – 6 hrs', distance: '11 km', meals: 'B · L · D', lodging: 'Stone Teahouse', terrain: 'Sub-alpine bridge & wind-walled valley floor', isAcclimatization: false, isHighlight: false, x: 484, y: 215, details: 'Descend past the nuns’ monastery at Deboche, cross the river bridge beneath Ama Dablam’s north face, and follow stone-walled barley and potato fields past Pangboche and Somare into the broad Imja Valley at Dingboche.' },
        { shortName: 'Dingboche Acclim.', altitudeM: 4410, maxAltitudeM: 4850, walkHours: '4 hrs', distance: '6 km', meals: 'B · L · D', lodging: 'Stone Teahouse', terrain: 'Steep tussock ridge above the valley', isAcclimatization: true, isHighlight: false, x: 536, y: 186, details: 'Your second vital acclimatization stop takes you part-way up Nangkartshang Hill (~4,850m) for towering views across Makalu, Island Peak, and Lhotse South Face, while keeping hydration high and pulse steady.' },
        { shortName: 'Lobuche', altitudeM: 4940, walkHours: '5 hrs', distance: '8.5 km', meals: 'B · L · D', lodging: 'High-Altitude Lodge', terrain: 'Alpine meadow & steep moraine pass', isAcclimatization: false, isHighlight: false, x: 632, y: 162, details: 'Follow the gentle moraine bench to Thukla for lunch, then climb Dughla Pass past the moving stone chortens commemorating fallen climbers before contouring beside the Khumbu Glacier into Lobuche.' },
        { shortName: 'EBC & Gorak Shep', altitudeM: 5164, maxAltitudeM: 5364, walkHours: '7 – 8 hrs', distance: '14 km', meals: 'B · L · D', lodging: 'Basic High Camp Lodge', terrain: 'Broken glacial moraine & scree ridge', isAcclimatization: false, isHighlight: true, x: 758, y: 122, details: 'Walk along the twisting Khumbu Glacier moraine to Gorak Shep (5,164m), drop heavy packs, and continue to Everest Base Camp (5,364m) beneath the towering seracs of the Khumbu Icefall before returning for an early night.' },
        { shortName: 'Kala Patthar → Pheriche', altitudeM: 4280, maxAltitudeM: 5545, walkHours: '7 – 8 hrs', distance: '16 km', meals: 'B · L · D', lodging: 'Valley Teahouse', terrain: 'Steep pre-dawn climb & fast glacial descent', isAcclimatization: false, isHighlight: true, x: 822, y: 94, details: 'Headlamps on before dawn for the steady push up Kala Patthar (5,545m)—where the summit black pyramid of Everest stands dead ahead alongside Pumori and Nuptse—before descending warmly all the way to Pheriche.' },
        { shortName: 'Namche (Return)', altitudeM: 3440, walkHours: '6 – 7 hrs', distance: '19 km', meals: 'B · L · D', lodging: 'Comfort Mountain Lodge', terrain: 'Rolling descent along the upper valley', isAcclimatization: false, isHighlight: false, x: 452, y: 278, details: 'Oxygen thickens noticeably with every meter dropped as you retrace through Pangboche and Tengboche back into Namche’s warm bakeries, hot showers, and celebratory atmosphere.' },
        { shortName: 'Lukla', altitudeM: 2860, walkHours: '6.5 – 7 hrs', distance: '19 km', meals: 'B · L · D', lodging: 'Mountain Lodge, Lukla', terrain: 'Long downhill steps & final uphill pull', isAcclimatization: false, isHighlight: false, x: 245, y: 346, details: 'Cross the deep river gorges one final time through Monjo and Phakding, saving energy for the steady final 45-minute climb up into Lukla for a farewell dinner with your porters.' },
        { shortName: 'Kathmandu Flight', altitudeM: 1400, walkHours: '35 min flight', distance: 'Air Transfer', meals: 'B', lodging: 'Boutique Hotel, Kathmandu', terrain: 'Morning flight + free afternoon', isAcclimatization: false, isHighlight: false, x: 125, y: 368, details: 'Take an early morning return flight from Lukla and enjoy an unhurried afternoon back in Kathmandu for rest, massage, or strolling Bouddhanath Stupa.' },
        { shortName: 'Departure', altitudeM: 1400, walkHours: 'Airport Drop-off', distance: 'Transfer', meals: 'B', lodging: 'End of Services', terrain: 'Paved city transfer', isAcclimatization: false, isHighlight: false, x: 74, y: 374, details: 'Our driver escorts you to Tribhuvan International Airport three hours prior to your international flight, with assistance for any onward Nepal extensions.' },
      ],
    },
    faqs: [
      { category: 'Flights & Access', q: 'Do Lukla flights depart from Kathmandu or Ramechhap (Manthali)?', a: 'During peak autumn (Oct–Nov) and spring (Mar–May) traffic windows, Nepal civil aviation typically shifts most Lukla flights to Manthali Airport in Ramechhap—a 4.5 to 5-hour drive east of Kathmandu leaving around 1:30–2:00 AM. We arrange reliable private transport cleanly and keep you updated well ahead of arrival.' },
      { category: 'Altitude & Health', q: 'How serious is altitude sickness on the Everest Base Camp route?', a: 'Most fit hikers succeed comfortably because our schedule builds two dedicated acclimatization stops at Namche (3,440m) and Dingboche (4,410m). Our guides carry pulse oximeters, check oxygen saturation twice daily, and maintain a conservative "Bistari, Bistari" (slowly, slowly) cadence.' },
      { category: 'Lodging & Power', q: 'Are showers, Wi-Fi, and battery charging available in the teahouses?', a: 'Yes, along the entire Khumbu corridor. Below Namche they are often modest or included; higher up at Lobuche and Gorak Shep, solar/hydro electricity charging, hot bucket/gas showers, and Everest Link Wi-Fi cards carry small local NPR fees (approx. NPR 300–800).' },
      { category: 'Fitness & Gear', q: 'What sleeping bag rating do I need for nights at Lobuche and Gorak Shep?', a: 'Teahouse bedrooms are unheated even though dining rooms run yak-dung or wood stoves in the evening. We recommend a comfort rating of -15°C (-18°C in winter/early March), plus extra blankets supplied free by every lodge.' },
      { category: 'Permits & Travel Insurance', q: 'What travel insurance is mandatory before starting the trek?', a: 'Your policy must explicitly cover high-altitude trekking up to 6,000 meters in Nepal AND emergency helicopter medical evacuation directly from mountain trails. Bring both printed and offline digital copies.' },
      { category: 'Custom Pacing', q: 'Can we descend by helicopter from Gorak Shep instead of walking back to Lukla?', a: 'Yes—our popular EBC Heli Return option saves 3 walking days and gives dramatic aerial views over the Khumbu Glacier and Ama Dablam. Ask us for the current private or shared heli supplement.' },
    ],
    reviewSummary: {
      rating: 4.9,
      totalCount: 64,
      breakdown: [
        { label: 'Guides & Safety', score: 5.0 },
        { label: 'Route & Pacing', score: 4.9 },
        { label: 'Teahouses & Meals', score: 4.8 },
        { label: 'Value & Clarity', score: 4.9 },
      ],
    },
    reviews: [
      { id: 'ebc-r1', name: 'Hannah Lindqvist', country: 'Sweden', date: 'October 2026', tripType: 'Small Group · 6 guests', rating: 5, title: 'Zero altitude headaches thanks to calm pacing above Namche', body: 'Lakpa checked our oxygen saturation every evening and kept our climb from Tengboche to Dingboche super unhurried. Standing on Kala Patthar at sunrise was emotional, and every teahouse room was pre-booked before we even arrived.' },
      { id: 'ebc-r2', name: 'David & Claire Bennett', country: 'United Kingdom', date: 'April 2026', tripType: 'Private Couple Departure', rating: 5, title: 'Seamless Manthali transfer & honest advice on gear', body: 'Other operators glossed over the Ramechhap flight switch; Shangrilla Eco Trek briefed us two weeks out and handled the van smoothly. Their Kathmandu gear check stopped us overpacking by half a duffel.' },
      { id: 'ebc-r3', name: 'Rohan Deshmukh', country: 'Singapore', date: 'November 2025', tripType: 'Solo Joined Group', rating: 5, title: 'Felt like trekking with family rather than a tour bus', body: 'Our porters Nima and Pasang were looked after properly—warm boots, proper coats, fair load weight. Reaching the Khumbu Icefall side by side felt unforgettable.' },
      { id: 'ebc-r4', name: 'Martin Krenn', country: 'Austria', date: 'March 2026', tripType: 'Private 4-Friend Group', rating: 4.8, title: 'Great backup plan when Lukla cloud rolled in', body: 'We lost half a day waiting in Lukla on the way out and our team rebooked flights and hotel rooms calmly with zero stress. Thoroughly organized.' },
    ],
  },

  'annapurna-base-camp': {
    quickStats: {
      groupSize: '2 – 12 Trekkers (or Private)',
      startEnd: 'Kathmandu / Pokhara',
      tripGrade: 'Moderate · No technical gear',
      walkAverage: '5 – 6.5 hrs / day (~105 km total)',
      guideRatio: '1 Certified Leader + Asst. per 4 guests',
    },
    seasonProfile: 'annapurna',
    departures: [
      { id: 'abc-1', season: 'Autumn 2026', startDate: '2026-10-05', endDate: '2026-10-16', status: 'Guaranteed', spotsLeft: 4, price: '$1,250', groupSize: '6 / 12 booked' },
      { id: 'abc-2', season: 'Autumn 2026', startDate: '2026-10-22', endDate: '2026-11-02', status: 'Filling Fast', spotsLeft: 2, price: '$1,250', groupSize: '10 / 12 booked' },
      { id: 'abc-3', season: 'Autumn 2026', startDate: '2026-11-08', endDate: '2026-11-19', status: 'Available', spotsLeft: 7, price: '$1,250', groupSize: '5 / 12 booked' },
      { id: 'abc-4', season: 'Spring 2027', startDate: '2027-03-14', endDate: '2027-03-25', status: 'Guaranteed', spotsLeft: 5, price: '$1,250', groupSize: '7 / 12 booked' },
      { id: 'abc-5', season: 'Spring 2027', startDate: '2027-04-04', endDate: '2027-04-15', status: 'Available', spotsLeft: 8, price: '$1,250', groupSize: '4 / 12 booked' },
    ],
    gallery: [
      { src: '/images/annapurna.jpg', alt: 'Ghandruk stone-roofed village overlooking green terraces and Annapurna peaks', caption: 'Slate-roofed Gurung homes nestled above terraced millet fields in Ghandruk.', location: 'Ghandruk · 1,940m', tag: 'Gurung Culture' },
      { src: '/images/home/rhododendron.jpg', alt: 'Trekker walking beneath blooming red rhododendron trees on stone stairs', caption: 'Spring rhododendron canopies lining the forest trail toward Chhomrong and Bamboo.', location: 'Modi Khola Forest · 2,450m', tag: 'Forest Trail' },
      { src: '/images/home/dalbhat.jpg', alt: 'Steaming Nepali dal bhat platter and ginger tea on a wooden teahouse table', caption: 'Unlimited fresh vegetable dal bhat fueling long staircase climbs into the Sanctuary.', location: 'Chhomrong Lodge · 2,170m', tag: 'Trail Fuel' },
      { src: '/images/home/sunrise-viewpoint.jpg', alt: 'Golden sunrise breaking across snow-covered Himalayan walls', caption: 'Dawn illuminating Annapurna I (8,091m) and Annapurna South right behind your lodge.', location: 'Annapurna Base Camp · 4,130m', tag: 'Sanctuary Dawn' },
      { src: '/images/home/teahouse.jpg', alt: 'Cozy stone teahouse dining room with wood stove and hikers', caption: 'Warm evening conversations inside family-run lodges along the Modi Khola.', location: 'Deurali · 3,200m', tag: 'Hospitality' },
      { src: '/images/home/bridge.jpg', alt: 'Suspension river crossing spanning turquoise Himalayan water', caption: 'Spanning deep gorge tributaries below Chhomrong on the approach to the inner bowl.', location: 'Chhomrong Khola · 1,860m', tag: 'Gorge Crossing' },
    ],
    video: { src: '/hero_trek.mp4', poster: '/images/annapurna.jpg', title: 'Sanctuary Trail Reel', subtitle: 'Moving scenes from terraced foothills to the 360-degree amphitheatre of Annapurna Base Camp.', duration: '0:42' },
    permitsList: [
      { name: 'Annapurna Conservation Area Permit (ACAP)', note: 'Supports biodiversity & trail upkeep across the entire Annapurna range.' },
      { name: 'TIMS Card (Trekkers’ Information Management System)', note: 'Registered electronically through Shangrilla Eco Trek before leaving Kathmandu or Pokhara.' },
    ],
    routeMap: {
      subtitle: 'Modi Khola Corridor · Nayapul / Ghandruk → Annapurna Sanctuary',
      totalDistanceKm: '105 km walking',
      highestSleepM: 4130,
      highestPointM: 4130,
      compassNote: 'Ghandruk Hills & Modi Khola Gorge',
      riverPath: 'M 155 370 Q 320 315 445 250 T 765 110',
      peaks: [
        { name: 'Annapurna I', elevation: '8,091m', x: 755, y: 70 },
        { name: 'Annapurna South', elevation: '7,219m', x: 642, y: 82 },
        { name: 'Machhapuchhre', elevation: '6,993m', x: 842, y: 158 },
        { name: 'Hiunchuli', elevation: '6,441m', x: 695, y: 274 },
      ],
      days: [
        { shortName: 'Kathmandu', altitudeM: 1400, walkHours: 'Arrival + Briefing', distance: 'Airport Transfer', meals: 'Welcome Tea', lodging: 'Boutique Hotel, Kathmandu', terrain: 'Paved transfer & gear review', isAcclimatization: false, isHighlight: false, x: 76, y: 356, details: 'Meet our team at Kathmandu Airport, settle into your hotel, and attend a relaxed pre-trek gear and ACAP permit briefing with your guide.' },
        { shortName: 'Drive to Trailhead', altitudeM: 1070, maxAltitudeM: 1400, walkHours: '6 – 7 hrs drive', distance: '210 km road', meals: 'B · L · D', lodging: 'Hillside Guesthouse', terrain: 'Scenic Trishuli River highway', isAcclimatization: false, isHighlight: false, x: 156, y: 344, details: 'Follow the Trishuli and Marsyangdi valleys west past terraced farms to Pokhara and on toward Kimche / Nayapul, ready to step straight onto morning trails.' },
        { shortName: 'Ghandruk', altitudeM: 1940, walkHours: '4 – 5 hrs', distance: '8.5 km', meals: 'B · L · D', lodging: 'Traditional Gurung Lodge', terrain: 'Flagstone staircases & terraced farms', isAcclimatization: false, isHighlight: false, x: 245, y: 304, details: 'Warm up your legs up sculpted stone stairways into Ghandruk—a vibrant Gurung village famous for slate roofs, an informative mountain museum, and wide views of Annapurna South.' },
        { shortName: 'Chhomrong', altitudeM: 2170, walkHours: '5 – 6 hrs', distance: '10 km', meals: 'B · L · D', lodging: 'Ridge Teahouse', terrain: 'Drop to Kimrong River & climb to ridge', isAcclimatization: false, isHighlight: false, x: 344, y: 268, details: 'Traverse high above Kimrong Khola, dip down to cross the footbridge, and climb the stone village steps into Chhomrong perched opposite the sacred Fishtail peak.' },
        { shortName: 'Himalaya', altitudeM: 2920, walkHours: '6 – 7 hrs', distance: '11.5 km', meals: 'B · L · D', lodging: 'Forest Clearing Lodge', terrain: 'Dense bamboo, oak & mossy waterfalls', isAcclimatization: false, isHighlight: false, x: 468, y: 230, details: 'Descend 2,500 Chhomrong steps to the Modi river bridge, climb to Sinuwa, and pass through shady green tunnels of bamboo and rhododendron past Dovan to Himalaya.' },
        { shortName: 'Machhapuchhre BC', altitudeM: 3700, walkHours: '4 – 5 hrs', distance: '8 km', meals: 'B · L · D', lodging: 'Sanctuary Gateway Lodge', terrain: 'Open river terraces & glacier moraine', isAcclimatization: false, isHighlight: false, x: 618, y: 174, details: 'Emerge out of the tree line past Deurali and Hinku Cave into the roaring glacial gate guarded by sheer cliffs on either side, reaching MBC for lunch with jaw-dropping close views.' },
        { shortName: 'Annapurna BC', altitudeM: 4130, walkHours: '2.5 – 3 hrs', distance: '4 km', meals: 'B · L · D', lodging: 'Base Camp Teahouse', terrain: 'Gradual alpine moraine track', isAcclimatization: false, isHighlight: true, x: 778, y: 118, details: 'A gentle morning walk reveals the full 360-degree amphitheatre: Annapurna I, Baraha Shikhar, Hiunchuli, and Gangapurna towering vertically around your stone lodge.' },
        { shortName: 'Bamboo', altitudeM: 2310, walkHours: '6 hrs', distance: '15 km', meals: 'B · L · D', lodging: 'Riverside Teahouse', terrain: 'Long continuous valley descent', isAcclimatization: false, isHighlight: false, x: 540, y: 274, details: 'Savor sunrise over Annapurna South over hot porridge, then descend effortlessly through warmer, oxygen-rich air past Deurali and Dovan to restful Bamboo.' },
        { shortName: 'Jhinu Hot Springs', altitudeM: 1780, walkHours: '5 hrs', distance: '11 km', meals: 'B · L · D', lodging: 'Village Teahouse', terrain: 'Chhomrong ridge climb & steep forest drop', isAcclimatization: false, isHighlight: true, x: 392, y: 318, details: 'Tackle one more ridge back to Chhomrong, then drop cleanly to Jhinu Danda to soak tired calves in natural riverside thermal pools beside the Modi Khola.' },
        { shortName: 'Roadhead', altitudeM: 1100, walkHours: '3.5 – 4 hrs', distance: '9 km', meals: 'B · L · D', lodging: 'Village Guesthouse / Drive', terrain: 'Suspension bridge & gentle valley walk', isAcclimatization: false, isHighlight: false, x: 258, y: 356, details: 'Cross one of Nepal’s longest suspension bridges near Jhinu and stroll past terraced paddy fields and river farms down to the waiting jeep or bus at Siwai / Nayapul.' },
        { shortName: 'Pokhara / Kathmandu', altitudeM: 820, maxAltitudeM: 1400, walkHours: 'Drive / Short Flight', distance: 'Lake Transfer', meals: 'B', lodging: 'Lakeside / City Hotel', terrain: 'Paved highway or scenic flight', isAcclimatization: false, isHighlight: false, x: 142, y: 368, details: 'Relax beside Phewa Lake in Pokhara or travel back to Kathmandu by road or domestic flight for celebration dinner and souvenir browsing.' },
        { shortName: 'Departure', altitudeM: 1400, walkHours: 'Airport Transfer', distance: 'Transfer', meals: 'B', lodging: 'End of Services', terrain: 'City transfer', isAcclimatization: false, isHighlight: false, x: 76, y: 374, details: 'Private transfer to the airport timed to your onward departure flight.' },
      ],
    },
    faqs: [
      { category: 'Route & Difficulty', q: 'Are there really thousands of stone steps on the Annapurna Base Camp trek?', a: 'Yes! Villages like Ulleri/Ghandruk and Chhomrong connect via wonderfully built stone staircases. Trekking poles take 20–25% of impact off your knees on the descents—we strongly encourage bringing a pair.' },
      { category: 'Access', q: 'Can I start and finish directly in Pokhara instead of Kathmandu?', a: 'Yes! Starting from Pokhara cuts out the Kathmandu overland days cleanly. Many travelers fly Kathmandu–Pokhara (25 minutes) and meet their guide right at Lakeside.' },
      { category: 'Pacing & Altitude', q: 'Why does ABC reach 4,130m without extra rest days?', a: 'Unlike Lukla where you fly straight to 2,860m, on ABC you start near 1,100m and gain elevation step by step over six days, sleeping at 3,700m (MBC) before spending a night at 4,130m.' },
      { category: 'Food & Vegetarian', q: 'Do teahouses accommodate vegetarian, vegan, or gluten-free travelers?', a: 'Very easily. Dal bhat (lentils, rice, seasonal greens), vegetable momos, noodle soups, and oatmeal are naturally plant-based and cooked to order. Meat above Chhomrong is discouraged since refrigeration is limited.' },
      { category: 'Seasonality', q: 'When is the best month to see rhododendrons blooming?', a: 'Late March through April transforms the slopes around Ghandruk, Tadapani, and Chhomrong into tunnels of deep red and pink rhododendron blossoms.' },
      { category: 'Packing', q: 'Do I still need a heavy down jacket at 4,130m?', a: 'Yes—nights inside the Sanctuary amphitheatre regularly drop below freezing in autumn and spring, and standing outside for the 5:45 AM sunrise demands a warm insulated layer.' },
    ],
    reviewSummary: {
      rating: 4.9,
      totalCount: 52,
      breakdown: [
        { label: 'Guides & Safety', score: 5.0 },
        { label: 'Route & Pacing', score: 4.9 },
        { label: 'Teahouses & Meals', score: 4.9 },
        { label: 'Value & Clarity', score: 4.9 },
      ],
    },
    reviews: [
      { id: 'abc-r1', name: 'Rachel & Tom Miller', country: 'Australia', date: 'April 2026', tripType: 'Private Couple Trek', rating: 5, title: 'Rhododendrons, hot springs, and an unforgettable 4,130m dawn', body: 'Everything felt measured and relaxed. Our guide Bikram knew every teahouse family from Ghandruk to MBC by name, and the soak at Jhinu hot springs on the way down saved our legs!' },
      { id: 'abc-r2', name: 'Keiko Takahashi', country: 'Japan', date: 'November 2025', tripType: 'Small Group · 5 guests', rating: 5, title: 'Ideal first Himalayan trek without flight anxiety', body: 'Driving to the trailhead meant zero Lukla-style weather cancellations. Reaching Machhapuchhre Base Camp right at afternoon light felt like walking into a cathedral of ice.' },
      { id: 'abc-r3', name: 'Daniel O’Connor', country: 'Ireland', date: 'October 2026', tripType: 'Small Group · 8 guests', rating: 5, title: 'Transparent pricing and brilliant local hospitality', body: 'Not a single surprise fee on the trail. Porters carried our duffels cheerfully and our guide spotted monal pheasants and Himalayan tahr above Deurali.' },
      { id: 'abc-r4', name: 'Priya Nair', country: 'India', date: 'March 2026', tripType: 'Family · 4 guests', rating: 4.9, title: 'Thoughtful adjustments for my parents in Ghandruk', body: 'We added an afternoon in Ghandruk so nobody felt rushed up the stairs. Shangrilla Eco Trek planned our custom pace effortlessly.' },
    ],
  },

  'manaslu-circuit': {
    quickStats: {
      groupSize: '2 – 8 Trekkers (Min. 2 for Restricted Permit)',
      startEnd: 'Kathmandu / Machha Khola → Besisahar',
      tripGrade: 'Challenging · Remote High Pass (5,106m)',
      walkAverage: '6 – 8 hrs / day (~177 km total)',
      guideRatio: '1 Restricted-Licensed Leader + Porter/2 guests',
    },
    seasonProfile: 'manaslu',
    departures: [
      { id: 'man-1', season: 'Autumn 2026', startDate: '2026-10-01', endDate: '2026-10-16', status: 'Guaranteed', spotsLeft: 3, price: '$1,350', groupSize: '5 / 8 booked' },
      { id: 'man-2', season: 'Autumn 2026', startDate: '2026-10-18', endDate: '2026-11-02', status: 'Filling Fast', spotsLeft: 2, price: '$1,350', groupSize: '6 / 8 booked' },
      { id: 'man-3', season: 'Autumn 2026', startDate: '2026-11-02', endDate: '2026-11-17', status: 'Available', spotsLeft: 5, price: '$1,350', groupSize: '3 / 8 booked' },
      { id: 'man-4', season: 'Spring 2027', startDate: '2027-03-22', endDate: '2027-04-06', status: 'Guaranteed', spotsLeft: 4, price: '$1,350', groupSize: '4 / 8 booked' },
      { id: 'man-5', season: 'Spring 2027', startDate: '2027-04-12', endDate: '2027-04-27', status: 'Available', spotsLeft: 6, price: '$1,350', groupSize: '2 / 8 booked' },
    ],
    gallery: [
      { src: '/images/manaslu.jpg', alt: 'Hiker walking a rocky singletrack ridge facing Mt. Manaslu', caption: 'High above Samagaon where Nubri pastures meet the northeast walls of Mt. Manaslu (8,163m).', location: 'Above Samagaon · 3,900m', tag: 'High Corridor' },
      { src: '/images/home/prayer-flags-pass.jpg', alt: 'Colorful prayer flags fluttering across a high stony Himalayan pass', caption: 'Celebrating atop the icy cairns of Larkya La Pass at 5,106m.', location: 'Larkya La Pass · 5,106m', tag: 'High Pass' },
      { src: '/images/home/monastery.jpg', alt: 'Tibetan-style stone monastery in a quiet Himalayan valley', caption: 'Morning butter lamps at Pungyen Gompa tucked beneath Manaslu’s glacier.', location: 'Lho / Pungyen · 3,850m', tag: 'Nubri Heritage' },
      { src: '/images/home/yaks.jpg', alt: 'Pack mule and yak train winding along a narrow cliffside mountain path', caption: 'Supply caravans threading the rocky Budhi Gandaki trail between Jagat and Deng.', location: 'Budhi Gandaki Gorge · 1,650m', tag: 'Remote Logistics' },
      { src: '/images/home/bridge.jpg', alt: 'Cantilevered steel bridge soaring across the roaring Budhi Gandaki gorge', caption: 'Iconic cantilevered cliff walkways spanning the thunderous Budhi Gandaki.', location: 'Yaru Khola Gorge · 1,420m', tag: 'Engineering' },
      { src: '/images/home/teahouse.jpg', alt: 'Simple wood-stove teahouse lounge shared by small trekking groups', caption: 'Warm soup and Tibetan butter tea inside simple family lodges along the northern circuit.', location: 'Samdo · 3,875m', tag: 'Teahouse Warmth' },
    ],
    video: { src: '/hero_trek.mp4', poster: '/images/manaslu.jpg', title: 'Around the Eighth Peak', subtitle: 'Gorge trails, stone chortens, and the glacial crossing of Larkya La.', duration: '0:42' },
    permitsList: [
      { name: 'Manaslu Restricted Area Permit (MRAP)', note: 'Special immigration permit required between Jagat and Dharapani; minimum 2 trekkers + licensed guide.' },
      { name: 'Manaslu Conservation Area Permit (MCAP)', note: 'Supports snow leopard conservation, monasteries, and rural trail upkeep in Gorkha.' },
      { name: 'Annapurna Conservation Area Permit (ACAP)', note: 'Covers the descent west of Larkya La from Bimthang through Dharapani.' },
    ],
    routeMap: {
      subtitle: 'Budhi Gandaki → Larkya La (5,106m) → Marsyangdi Exit',
      totalDistanceKm: '177 km walking',
      highestSleepM: 4460,
      highestPointM: 5106,
      compassNote: 'Circumnavigating Mt. Manaslu (8,163m)',
      riverPath: 'M 860 352 Q 775 270 675 225 Q 520 155 375 148 Q 225 190 120 315',
      peaks: [
        { name: 'Mt. Manaslu', elevation: '8,163m', x: 518, y: 244 },
        { name: 'Himalchuli', elevation: '7,893m', x: 642, y: 294 },
        { name: 'Ngadi Chuli', elevation: '7,871m', x: 572, y: 282 },
        { name: 'Himlung Himal', elevation: '7,126m', x: 274, y: 82 },
      ],
      days: [
        { shortName: 'Machha Khola', altitudeM: 870, walkHours: '8 – 9 hrs drive', distance: '160 km', meals: 'B · L · D', lodging: 'Riverside Guesthouse', terrain: 'Mountain highway & dirt riverside road', isAcclimatization: false, isHighlight: false, x: 845, y: 356, details: 'Drive west out of Kathmandu past Arughat and Soti Khola deep into the terraced gorge of the Budhi Gandaki to Machha Khola (literally "Fish River").' },
        { shortName: 'Jagat', altitudeM: 1340, walkHours: '6 – 7 hrs', distance: '22 km', meals: 'B · L · D', lodging: 'Stone-paved Village Lodge', terrain: 'Rolling gorge trail & Tatopani hot springs', isAcclimatization: false, isHighlight: false, x: 805, y: 318, details: 'Pass Dobhan’s roaring rapids and the roadside hot springs of Tatopani before climbing the iconic cantilevered cliff trail into flagstone-paved Jagat, the official Restricted Area checkpoint.' },
        { shortName: 'Deng', altitudeM: 1860, walkHours: '6 – 7 hrs', distance: '19 km', meals: 'B · L · D', lodging: 'Small Bamboo Teahouse', terrain: 'Narrow bamboo gorge & multiple bridges', isAcclimatization: false, isHighlight: false, x: 745, y: 278, details: 'Step across the roaring Budhi Gandaki several times through Philim’s golden terraces and Ekle Bhatti before entering the narrow bamboo-draped valley leading to Deng.' },
        { shortName: 'Namrung', altitudeM: 2630, walkHours: '6 – 7 hrs', distance: '19 km', meals: 'B · L · D', lodging: 'Wood-carved Nubri Lodge', terrain: 'Steady climbs through pine forest', isAcclimatization: false, isHighlight: false, x: 678, y: 236, details: 'Leave lower Hindu villages behind as mani walls, carved chortens, and Tibetan Gurung-Nubri architecture welcome you into pine-scented Namrung with upgraded lodges and fresh pastries.' },
        { shortName: 'Lho', altitudeM: 3180, walkHours: '4 – 5 hrs', distance: '10.5 km', meals: 'B · L · D', lodging: 'Monastery View Lodge', terrain: 'Pine terraces & barley village climbs', isAcclimatization: false, isHighlight: false, x: 616, y: 202, details: 'Pass Lihi and Sho—where Mt. Manaslu suddenly bursts dramatically into view—before settling beside Lho’s hilltop Ribung Gompa to watch alpenglow sweep the double summit ridge.' },
        { shortName: 'Samagaon', altitudeM: 3530, walkHours: '4 hrs', distance: '8 km', meals: 'B · L · D', lodging: 'Village Teahouse', terrain: 'Conifer woodland & wide valley floor', isAcclimatization: false, isHighlight: false, x: 545, y: 175, details: 'Take the detour via Shyala for an unforgettable 360-degree panorama of Himalchuli, Ngadi Chuli, and Manaslu’s glacier walls, descending cleanly into wide, welcoming Samagaon.' },
        { shortName: 'Samagaon Acclim.', altitudeM: 3530, maxAltitudeM: 4050, walkHours: '4 – 6 hrs', distance: '8 – 12 km', meals: 'B · L · D', lodging: 'Village Teahouse', terrain: 'Yak pasture & alpine ridge trail', isAcclimatization: true, isHighlight: false, x: 500, y: 148, details: 'Acclimatize by visiting turquoise Birendra Tal or hiking high to Pungyen Monastery (4,050m) tucked inside a glacial bowl beneath the sheer East Face of Manaslu.' },
        { shortName: 'Samdo', altitudeM: 3875, walkHours: '3.5 – 4 hrs', distance: '8 km', meals: 'B · L · D', lodging: 'High Stone Lodge', terrain: 'Yak grazing terraces & long mani wall', isAcclimatization: false, isHighlight: false, x: 432, y: 140, details: 'An unhurried walk above the birch trees past Nepal’s longest stone mani wall leads up to Samdo, an atmospheric Tibetan refugee trading settlement tucked near the northern border.' },
        { shortName: 'Dharmasala', altitudeM: 4460, walkHours: '4 hrs', distance: '7 km', meals: 'B · L · D', lodging: 'Basic Stone Shelter / Tent', terrain: 'Glacial moraine bench & alpine wind', isAcclimatization: false, isHighlight: false, x: 356, y: 122, details: 'Cross Larke Bazaar’s historic trading flat and climb gradually opposite the calving Syacha Glacier to Dharmasala (Larke Phedi), arriving early for hot garlic soup and rest.' },
        { shortName: 'Larkya La → Bimthang', altitudeM: 3720, maxAltitudeM: 5106, walkHours: '8 – 9 hrs', distance: '24 km', meals: 'B · L · D', lodging: 'Meadow Lodge, Bimthang', terrain: 'Pre-dawn moraine climb & steep snowy descent', isAcclimatization: false, isHighlight: true, x: 262, y: 112, details: 'Step out at 4:00 AM along frozen glacier moraines to reach Larkya La (5,106m) overlooking Himlung and Annapurna II, then make the thrilling descent to wide, green Bimthang.' },
        { shortName: 'Dharapani', altitudeM: 1963, walkHours: '7 hrs', distance: '22 km', meals: 'B · L · D', lodging: 'Marsyangdi Lodge', terrain: 'Dense silver-fir & rhododendron trail', isAcclimatization: false, isHighlight: false, x: 200, y: 186, details: 'Walk beneath colossal walls of Phungi Peak down through ancient pine forests and Tilije village to cross the Dudh Khola into Dharapani, rejoining the lower Annapurna corridor.' },
        { shortName: 'Tal', altitudeM: 1700, walkHours: '4.5 hrs', distance: '12 km', meals: 'B · L · D', lodging: 'River Beach Lodge', terrain: 'Gorge path & river waterfall shelf', isAcclimatization: false, isHighlight: false, x: 162, y: 245, details: 'A gentle recovery walk down the Marsyangdi corridor brings you onto the flat sandbar of Tal beside a dramatic waterfall plunging directly off the canyon wall.' },
        { shortName: 'Syange', altitudeM: 1100, walkHours: '5 hrs', distance: '14 km', meals: 'B · L · D', lodging: 'Valley Guesthouse', terrain: 'Stepped terraces & Chamje riverside', isAcclimatization: false, isHighlight: false, x: 132, y: 298, details: 'Descend warmly past Jagat and Chamje through cardamom shade and bamboo terraces to Syange, enjoying fresh fruit and crisp mountain salads.' },
        { shortName: 'Kathmandu Return', altitudeM: 1400, walkHours: '7 hrs drive', distance: '195 km road', meals: 'B · L', lodging: 'Boutique Hotel, Kathmandu', terrain: 'River canyon road to highway', isAcclimatization: false, isHighlight: false, x: 96, y: 342, details: 'Morning private vehicle drive back through Besisahar and Dumre to Kathmandu, celebrating your completed 5,106m circuit with hot showers and a clean hotel bed.' },
        { shortName: 'Weather Buffer', altitudeM: 1400, walkHours: 'Flexible Day', distance: 'Kathmandu', meals: 'B', lodging: 'Boutique Hotel, Kathmandu', terrain: 'City heritage walk or rest', isAcclimatization: false, isHighlight: false, x: 76, y: 356, details: 'Held intentionally as a contingency buffer for Himalayan pass weather or monsoon road adjustments—or used for unhurried sightseeing in Patan or Bhaktapur.' },
        { shortName: 'Departure', altitudeM: 1400, walkHours: 'Airport Drop-off', distance: 'Transfer', meals: 'B', lodging: 'End of Services', terrain: 'City airport transfer', isAcclimatization: false, isHighlight: false, x: 68, y: 368, details: 'Scheduled private airport drop-off ahead of your international flight departure.' },
      ],
    },
    faqs: [
      { category: 'Restricted Permits', q: 'I am a solo traveler—can I still trek the Manaslu Circuit?', a: 'Nepal’s Department of Immigration requires a minimum of 2 foreign trekkers traveling with a licensed guide to issue the Manaslu Restricted Area Permit. Solo travelers can join one of our guaranteed small groups—we match solo bookings routinely with zero solo matching fee.' },
      { category: 'Pass Equipment', q: 'Do I need microspikes (crampons) for Larkya La Pass?', a: 'Between late October and April, icy patches commonly form on the steep northern descent from Larkya La toward Bimthang. Light trail microspikes weigh ~300g and add immense confidence; our guide checks trail reports and tells you before leaving Kathmandu.' },
      { category: 'Teahouse Comfort', q: 'Are teahouses as developed as Everest or Annapurna?', a: 'Namrung, Lho, and Samagaon now offer cozy attached-bathroom rooms in select lodges, whereas Dharmasala (4,460m) remains very basic stone shelter accommodation with shared dining and outdoor toilets. Expect rustic authenticity.' },
      { category: 'Water & Charging', q: 'Is safe drinking water and solar power available above Namrung?', a: 'Every village offers boiled water at modest cost; we also carry purification backup. Solar charging is widely available for a small fee, though Dharmasala often runs limited power—keep a 20,000mAh power bank warm in your sleeping bag.' },
      { category: 'Tsum Valley Side-Trip', q: 'Can Manaslu Circuit be combined with Tsum Valley?', a: 'Yes! Turning right at Lokpa adds 5–6 days into the sacred Tsum Valley up to Mu Gompa before rejoining the main Manaslu gorge at Deng. Ask us for the combined 21-day itinerary.' },
      { category: 'Road Conditions', q: 'How long is the jeep ride to Machha Khola?', a: 'About 7–9 hours by private 4WD Scorpio jeep along the Prithvi Highway and bumpy river tracks past Soti Khola—challenging after monsoon, smooth and scenic in October–November and spring.' },
    ],
    reviewSummary: {
      rating: 4.9,
      totalCount: 38,
      breakdown: [
        { label: 'Guides & Safety', score: 5.0 },
        { label: 'Route & Pacing', score: 4.9 },
        { label: 'Teahouses & Meals', score: 4.7 },
        { label: 'Value & Clarity', score: 5.0 },
      ],
    },
    reviews: [
      { id: 'man-r1', name: 'Sebastien Moreau', country: 'France', date: 'October 2026', tripType: 'Solo Joined Small Group', rating: 5, title: 'Matched seamlessly as a solo traveler—zero crowds above Lho', body: 'Shangrilla Eco Trek paired me with two German hikers so our restricted permit went smoothly. Walking up to Pungyen Monastery in total silence under Manaslu was the highlight of three trips to Nepal.' },
      { id: 'man-r2', name: 'Elena & Mark Kovacs', country: 'Canada', date: 'November 2025', tripType: 'Private 2-Person Trek', rating: 5, title: 'Smart early start across Larkya La beat the afternoon wind', body: 'Dorje got us moving with hot porridge at 3:45 AM and checked the snow slope carefully with microspikes on the Bimthang descent. Never felt rushed once.' },
      { id: 'man-r3', name: 'Niels Verhoeven', country: 'Netherlands', date: 'April 2026', tripType: 'Small Group · 6 guests', rating: 4.9, title: 'Authentic Nubri villages before roads reach too far', body: 'Crossing the cantilevered Yaru bridge and arriving into stone Samdo felt worlds apart from commercial routes. Including the Kathmandu buffer day gave us huge peace of mind.' },
      { id: 'man-r4', name: 'Grace Tan', country: 'New Zealand', date: 'October 2025', tripType: 'Private 3-Friend Group', rating: 5, title: 'Local insight made every monastery visit special', body: 'Our guide knew the resident monks at Lho and taught us proper etiquette around mani walls. Every single permit was laminated and ready before breakfast.' },
    ],
  },

  'langtang-valley': {
    quickStats: {
      groupSize: '2 – 10 Trekkers (or Private)',
      startEnd: 'Kathmandu / Syabrubesi',
      tripGrade: 'Moderate · Accessible High Valley',
      walkAverage: '5 – 6.5 hrs / day (~72 km total)',
      guideRatio: '1 Certified Leader + Porter/2 guests',
    },
    seasonProfile: 'langtang',
    departures: [
      { id: 'lan-1', season: 'Autumn 2026', startDate: '2026-10-08', endDate: '2026-10-15', status: 'Guaranteed', spotsLeft: 4, price: '$899', groupSize: '4 / 10 booked' },
      { id: 'lan-2', season: 'Autumn 2026', startDate: '2026-10-25', endDate: '2026-11-01', status: 'Filling Fast', spotsLeft: 2, price: '$899', groupSize: '8 / 10 booked' },
      { id: 'lan-3', season: 'Autumn 2026', startDate: '2026-11-12', endDate: '2026-11-19', status: 'Available', spotsLeft: 6, price: '$899', groupSize: '4 / 10 booked' },
      { id: 'lan-4', season: 'Winter 2026', startDate: '2026-12-12', endDate: '2026-12-19', status: 'Available', spotsLeft: 7, price: '$850', groupSize: '3 / 10 booked' },
      { id: 'lan-5', season: 'Spring 2027', startDate: '2027-03-18', endDate: '2027-03-25', status: 'Guaranteed', spotsLeft: 5, price: '$899', groupSize: '5 / 10 booked' },
      { id: 'lan-6', season: 'Spring 2027', startDate: '2027-04-14', endDate: '2027-04-21', status: 'Available', spotsLeft: 7, price: '$899', groupSize: '3 / 10 booked' },
    ],
    gallery: [
      { src: '/images/langtang.jpg', alt: 'Langtang Lirung glacier walls rising above stone Tamang pastures', caption: 'Glacier-draped Langtang Lirung dominating the northern horizon above Kyanjin Gompa.', location: 'Kyanjin Gompa · 3,870m', tag: 'Glacial Amphitheatre' },
      { src: '/images/home/rhododendron.jpg', alt: 'Mossy oak and rhododendron woodland trail along Langtang Khola', caption: 'Cool bamboo and oak shade climbing gently out of Syabrubesi toward Lama Hotel.', location: 'Lama Hotel Woods · 2,470m', tag: 'National Park' },
      { src: '/images/home/sunrise-viewpoint.jpg', alt: 'High-altitude summit panorama at first light', caption: '360-degree sunrise light spreading from Tserko Ri over Yala Peak and Dorje Lakpa.', location: 'Tserko Ri · 4,984m', tag: 'Viewpoint' },
      { src: '/images/home/monastery.jpg', alt: 'Mountain gompa framed by fluttering Tibetan prayer flags', caption: 'Rebuilt stone gompa and ancient prayer walls preserved by the resilient Langtang community.', location: 'Upper Langtang · 3,870m', tag: 'Tamang Culture' },
      { src: '/images/home/yaks.jpg', alt: 'Himalayan yaks grazing high glacial moraine pastures', caption: 'Yak herds fueling Kyanjin’s historic Swiss-founded mountain cheese dairy.', location: 'Kyanjin Pastures · 3,900m', tag: 'Pastoral Life' },
      { src: '/images/home/dalbhat.jpg', alt: 'Warm local meal served in a cozy family teahouse', caption: 'Hearty Tamang hospitality, fresh sea-buckthorn juice, and warm local dal bhat.', location: 'Langtang Village · 3,430m', tag: 'Teahouse Dining' },
    ],
    video: { src: '/hero_trek.mp4', poster: '/images/langtang.jpg', title: 'Inside the Valley of Glaciers', subtitle: 'Eight effortless days from Kathmandu forests to 4,984m panoramas.', duration: '0:42' },
    permitsList: [
      { name: 'Langtang National Park Entry Permit', note: 'Checked at Dhunche on the drive up; protects red pandas, Himalayan black bears, and alpine birch.' },
      { name: 'TIMS Registration Card', note: 'Standard electronic safety registration for Annapurna/Langtang national trails.' },
    ],
    routeMap: {
      subtitle: 'Trishuli Highway → Syabrubesi → Langtang Khola → Tserko Ri',
      totalDistanceKm: '72 km walking',
      highestSleepM: 3870,
      highestPointM: 4984,
      compassNote: 'Kathmandu North Corridor · 125 km overland',
      riverPath: 'M 155 345 Q 320 278 525 210 T 795 148',
      peaks: [
        { name: 'Langtang Lirung', elevation: '7,227m', x: 580, y: 80 },
        { name: 'Dorje Lakpa', elevation: '6,966m', x: 838, y: 120 },
        { name: 'Gangchenpo', elevation: '6,387m', x: 734, y: 294 },
        { name: 'Naya Kanga', elevation: '5,844m', x: 618, y: 324 },
      ],
      days: [
        { shortName: 'Syabrubesi', altitudeM: 1550, walkHours: '6 – 7 hrs drive', distance: '122 km road', meals: 'L · D', lodging: 'Riverside Teahouse', terrain: 'Winding hillside road via Trishuli', isAcclimatization: false, isHighlight: false, x: 140, y: 344, details: 'Morning departure from Kathmandu winds high above the Trishuli terraces, clearing Dhunche park checkpoint before dropping to Syabrubesi at the junction of the Bhote Kosi and Langtang Khola.' },
        { shortName: 'Lama Hotel', altitudeM: 2470, walkHours: '5.5 – 6 hrs', distance: '11.5 km', meals: 'B · L · D', lodging: 'Forest Clearing Lodge', terrain: 'River gorge suspension bridges & steady steps', isAcclimatization: false, isHighlight: false, x: 288, y: 290, details: 'Cross the suspension bridge out of Syabrubesi and walk beneath cascading waterfalls through cool bamboo groves—keep eyes up for Langur monkeys along the river cliff.' },
        { shortName: 'Langtang Village', altitudeM: 3430, walkHours: '5.5 – 6 hrs', distance: '14 km', meals: 'B · L · D', lodging: 'Warm Stone Lodge', terrain: 'Gradual climb opening out at Ghoda Tabela', isAcclimatization: false, isHighlight: false, x: 468, y: 230, details: 'Climb out of the hemlock canopy at Ghoda Tabela (3,000m) as the valley opens dramatically beneath Langtang Lirung, passing prayer wheels into newly rebuilt, welcoming Langtang Village.' },
        { shortName: 'Kyanjin Gompa', altitudeM: 3870, walkHours: '3 – 3.5 hrs', distance: '7 km', meals: 'B · L · D', lodging: 'Alpine Stone Lodge', terrain: 'Gradual yak pastures & broad glacial benches', isAcclimatization: false, isHighlight: false, x: 642, y: 186, details: 'A scenic half-day walk passes long stone mani walls, Sinbu, and yak meadows into Kyanjin Gompa, leaving all afternoon free to sample fresh yak cheese and freshly baked apple pie.' },
        { shortName: 'Tserko Ri / Kyanjin Ri', altitudeM: 3870, maxAltitudeM: 4984, walkHours: '4 – 7 hrs', distance: '8 – 13 km', meals: 'B · L · D', lodging: 'Alpine Stone Lodge', terrain: 'Steep rocky ridge & alpine viewpoint', isAcclimatization: true, isHighlight: true, x: 785, y: 108, details: 'Choose between Kyanjin Ri (4,773m, 3–4 hrs round trip) or the full summit ridge of Tserko Ri (4,984m, 6–7 hrs) for an unforgettable panoramic wall of glaciers running along the Tibetan frontier.' },
        { shortName: 'Lama Hotel (Desc.)', altitudeM: 2470, walkHours: '5.5 – 6 hrs', distance: '21 km', meals: 'B · L · D', lodging: 'Forest Clearing Lodge', terrain: 'Fast downhill valley traverse', isAcclimatization: false, isHighlight: false, x: 422, y: 294, details: 'Descend smoothly back past Langtang Village and Ghoda Tabela into warmer woodland air as rhododendron and oak canopy returns around you.' },
        { shortName: 'Syabrubesi (Return)', altitudeM: 1550, walkHours: '4.5 – 5 hrs', distance: '11.5 km', meals: 'B · L · D', lodging: 'Riverside Teahouse', terrain: 'Forested descent & riverside finish', isAcclimatization: false, isHighlight: false, x: 240, y: 342, details: 'Enjoy an easy morning downhill walk through Rimche and Bamboo back into Syabrubesi for a celebratory dinner with your trail crew.' },
        { shortName: 'Kathmandu', altitudeM: 1400, walkHours: '6 hrs drive', distance: '122 km road', meals: 'B', lodging: 'Hotel / Onward Departure', terrain: 'Paved valley highway', isAcclimatization: false, isHighlight: false, x: 84, y: 368, details: 'Return to Kathmandu by private vehicle or tourist coach by mid-afternoon, with drop-off at your city hotel or evening international departure.' },
      ],
    },
    faqs: [
      { category: 'Logistics', q: 'Why choose Langtang Valley if I only have one week in Nepal?', a: 'Langtang requires zero risky mountain flights yet reaches 4,984m glaciers in just 8 days total from Kathmandu—offering dramatic high peaks, deep bamboo forests, and authentic Tamang culture with no time lost to airport delays.' },
      { category: 'Viewpoints', q: 'Do I have to climb Tserko Ri (4,984m), or is Kyanjin Ri (4,773m) better?', a: 'Both are optional on Day 5! Kyanjin Ri takes 3 hours total and delivers remarkable glacier views; Tserko Ri is steeper and takes 6–7 hours for those wanting near-5,000m altitude. Your guide adapts based on your energy.' },
      { category: 'Post-2015 Rebuilding', q: 'Are the teahouses in Langtang safe and comfortable today?', a: 'Very much so. Modern stone lodges in Mundu, Langtang Village, and Kyanjin Gompa offer clean private twin rooms, cozy sunrooms, hot gas showers, and bakeries—staying here directly supports the local valley’s revival.' },
      { category: 'Wildlife', q: 'What wildlife might we spot inside Langtang National Park?', a: 'Langur monkeys are common around Bamboo and Lama Hotel, Himalayan monal pheasants frequent the higher meadows, and quiet morning walks occasionally spot shy red pandas in the bamboo canopy.' },
      { category: 'Pacing', q: 'Can this trek be extended by 2–3 days to include Gosaikunda Lakes?', a: 'Yes! You can link Kyanjin back via Thulo Syabru and Lauribina La (4,610m) over sacred Gosaikunda alpine lakes down to Sundarijal just north of Kathmandu.' },
      { category: 'Private Transport', q: 'Is the drive from Kathmandu private jeep or public bus?', a: 'Our listed packages include comfortable private SUV/jeep transfers Kathmandu–Syabrubesi–Kathmandu so you stop when you wish and avoid crowded roof-rack buses.' },
    ],
    reviewSummary: {
      rating: 4.9,
      totalCount: 41,
      breakdown: [
        { label: 'Guides & Safety', score: 5.0 },
        { label: 'Route & Pacing', score: 4.9 },
        { label: 'Teahouses & Meals', score: 4.8 },
        { label: 'Value & Clarity', score: 5.0 },
      ],
    },
    reviews: [
      { id: 'lan-r1', name: 'Sophie Van Der Berg', country: 'Belgium', date: 'October 2026', tripType: 'Private 2-Person Trek', rating: 5, title: 'Tserko Ri sunrise & fresh yak cheese in eight effortless days', body: 'I only had 10 days off work and Langtang felt custom-built for me. Zero flight anxiety, lovely stone lodges in Kyanjin, and our guide Som spotted four langurs near Lama Hotel.' },
      { id: 'lan-r2', name: 'Carlos Mendoza', country: 'Spain', date: 'March 2026', tripType: 'Small Group · 5 guests', rating: 5, title: 'Deep cultural warmth throughout the Tamang villages', body: 'Every dollar spent stays in family lodges that rebuilt after 2015. Sitting by the wood stove drinking hot sea-buckthorn juice while snow dusted the peaks outside was magical.' },
      { id: 'lan-r3', name: 'Liam Gallagher', country: 'USA', date: 'November 2025', tripType: 'Solo Custom Departure', rating: 4.9, title: 'Great warm-up trek before bigger Himalayan climbs', body: 'Steady climb, clean water, super knowledgeable guide who spoke Tamang with every village elder. Highly recommended.' },
      { id: 'lan-r4', name: 'Mei-Ling Chou', country: 'Taiwan', date: 'April 2026', tripType: 'Private Friends · 4 guests', rating: 5, title: 'Best bakery cinnamon rolls at 3,870 meters!', body: 'Private jeep transfer saved us hours on the road and made the whole week feel genuinely relaxing.' },
    ],
  },

  'annapurna-circuit': {
    quickStats: {
      groupSize: '2 – 10 Trekkers (or Private)',
      startEnd: 'Dharapani → Jomsom / Pokhara',
      tripGrade: 'Challenging · 5,416m Pass Crossing',
      walkAverage: '6 – 7.5 hrs / day (~145 km walking)',
      guideRatio: '1 Certified Leader + Porter/2 guests',
    },
    seasonProfile: 'annapurna',
    departures: [
      { id: 'ac-1', season: 'Autumn 2026', startDate: '2026-10-04', endDate: '2026-10-18', status: 'Guaranteed', spotsLeft: 3, price: '$1,399', groupSize: '7 / 10 booked' },
      { id: 'ac-2', season: 'Autumn 2026', startDate: '2026-10-20', endDate: '2026-11-03', status: 'Filling Fast', spotsLeft: 2, price: '$1,399', groupSize: '8 / 10 booked' },
      { id: 'ac-3', season: 'Autumn 2026', startDate: '2026-11-05', endDate: '2026-11-19', status: 'Available', spotsLeft: 6, price: '$1,399', groupSize: '4 / 10 booked' },
      { id: 'ac-4', season: 'Spring 2027', startDate: '2027-03-21', endDate: '2027-04-04', status: 'Guaranteed', spotsLeft: 5, price: '$1,399', groupSize: '5 / 10 booked' },
      { id: 'ac-5', season: 'Spring 2027', startDate: '2027-04-11', endDate: '2027-04-25', status: 'Available', spotsLeft: 7, price: '$1,399', groupSize: '3 / 10 booked' },
    ],
    gallery: [
      { src: '/images/home/prayer-flags-pass.jpg', alt: 'Trekkers standing beneath prayer flags at Thorong La Pass 5,416m', caption: 'Crossing Thorong La at 5,416m in bright early light before descending toward Muktinath.', location: 'Thorong La Pass · 5,416m', tag: 'Pass Summit' },
      { src: '/images/annapurna.jpg', alt: 'High Himalayan mountain ridges surrounding the Annapurna region', caption: 'Walking the elevated upper route from Pisang to Manang facing Annapurna II and III.', location: 'Upper Pisang Route · 3,450m', tag: 'High Route' },
      { src: '/images/home/acclimatize.jpg', alt: 'Hikers resting on an acclimatization ridge in Manang', caption: 'Acclimatization excursion above Manang looking across Gangapurna’s turquoise glacial lake.', location: 'Manang Ridge · 3,900m', tag: 'Acclimatization' },
      { src: '/images/home/monastery.jpg', alt: 'High-mountain Tibetan gompa along the trans-Himalayan trail', caption: 'Centuries-old Barga Monastery and juniper incense above Manang’s flat stone rooftops.', location: 'Braga Village · 3,475m', tag: 'Heritage' },
      { src: '/images/home/mustang-cliffs.jpg', alt: 'Ochre desert canyons on the Mustang side of Thorong La', caption: 'Striking climate flip after Thorong La into the arid red canyons around Muktinath and Kagbeni.', location: 'Muktinath Valley · 3,760m', tag: 'Trans-Himalaya' },
      { src: '/images/home/yaks.jpg', alt: 'Pack animals climbing toward Thorong Phedi high camp', caption: 'Caravans and calm afternoon pacing up the scree shelf to Thorong Phedi.', location: 'Yak Kharka · 4,050m', tag: 'High Camp' },
    ],
    video: { src: '/hero_trek.mp4', poster: '/images/annapurna.jpg', title: 'East to West Across Thorong La', subtitle: 'Pine valleys, Tibetan highlands in Manang, and the arid descent into Mustang.', duration: '0:42' },
    permitsList: [
      { name: 'Annapurna Conservation Area Permit (ACAP)', note: 'Checked at Dharapani, Chame, Manang, and Muktinath throughout the complete circuit.' },
      { name: 'TIMS Card Registration', note: 'Tracked along major valley checkpoints for mountain rescue coordination.' },
    ],
    routeMap: {
      subtitle: 'Marsyangdi Valley → Manang → Thorong La (5,416m) → Kali Gandaki',
      totalDistanceKm: '145 km walking',
      highestSleepM: 4520,
      highestPointM: 5416,
      compassNote: 'Two Valleys Divided by Thorong La',
      riverPath: 'M 835 315 Q 720 265 565 210 L 420 155 M 275 180 Q 240 270 198 355',
      peaks: [
        { name: 'Annapurna II', elevation: '7,937m', x: 650, y: 318 },
        { name: 'Annapurna III', elevation: '7,555m', x: 525, y: 325 },
        { name: 'Nilgiri North', elevation: '7,061m', x: 205, y: 266 },
        { name: 'Dhaulagiri I', elevation: '8,167m', x: 112, y: 215 },
      ],
      days: [
        { shortName: 'Drive to Dharapani', altitudeM: 1963, walkHours: '7 – 8 hrs drive', distance: '190 km road', meals: 'B · L · D', lodging: 'Marsyangdi River Lodge', terrain: 'River gorge jeep drive bypassing road section', isAcclimatization: false, isHighlight: false, x: 842, y: 324, details: 'Drive via Besisahar up into the steep Marsyangdi gorge directly to Dharapani so you skip lower dusty road corridors and begin immediately in pine air.' },
        { shortName: 'Chame', altitudeM: 2670, walkHours: '5.5 hrs', distance: '15.5 km', meals: 'B · L · D', lodging: 'District Town Lodge', terrain: 'Forest shortcuts off the dirt track', isAcclimatization: false, isHighlight: false, x: 760, y: 282, details: 'We route along forest paths wherever possible through Bagarchhap and Danaque into Chame, Manang’s warm administrative town with riverside hot springs.' },
        { shortName: 'Upper Pisang', altitudeM: 3300, walkHours: '5.5 hrs', distance: '14 km', meals: 'B · L · D', lodging: 'Stone Teahouse', terrain: 'Smooth glacial curved rock face (Paungda Danda)', isAcclimatization: false, isHighlight: false, x: 676, y: 240, details: 'Climb past apple orchards at Bhratang and cross beneath the soaring 1,500m granite slab of Paungda Danda to stone-built Upper Pisang facing Annapurna II.' },
        { shortName: 'Manang (High Trail)', altitudeM: 3540, walkHours: '6 – 7 hrs', distance: '16 km', meals: 'B · L · D', lodging: 'Bakery & Mountain Lodge', terrain: 'High balcony trail via Ghyaru & Ngawal', isAcclimatization: false, isHighlight: true, x: 586, y: 184, details: 'Choose our dramatic high route through Ghyaru and Ngawal instead of the valley floor—sweeping aerial views across the entire Annapurna range plus a visit to centuries-old Braga Gompa.' },
        { shortName: 'Manang Acclim.', altitudeM: 3540, maxAltitudeM: 3980, walkHours: '3.5 – 4 hrs', distance: '6 km', meals: 'B · L · D', lodging: 'Bakery & Mountain Lodge', terrain: 'Ridge trail toward Chongkor Viewpoint', isAcclimatization: true, isHighlight: false, x: 516, y: 158, details: 'Acclimatize thoughtfully with an afternoon lecture at the Himalayan Rescue Association aid post, Gangapurna turquoise lake walk, and warm cinnamon rolls.' },
        { shortName: 'Yak Kharka', altitudeM: 4050, walkHours: '4 – 5 hrs', distance: '10 km', meals: 'B · L · D', lodging: 'High Pasture Lodge', terrain: 'Juniper scrub & quiet tributary bridge', isAcclimatization: false, isHighlight: false, x: 452, y: 138, details: 'Leaving the Marsyangdi behind, follow the Jarsang Khola gradually upward above tree line into high yak pasturelands where blue sheep commonly graze the cliffs.' },
        { shortName: 'Thorong Phedi', altitudeM: 4520, walkHours: '4 hrs', distance: '7 km', meals: 'B · L · D', lodging: 'Pass Base Teahouse', terrain: 'Rockfall traverse & valley bridge', isAcclimatization: false, isHighlight: false, x: 392, y: 112, details: 'Short, steady final approach beneath crumbling slate cliffs into Thorong Phedi (or High Camp if acclimatized well) with an early hot dinner before tomorrow’s pass.' },
        { shortName: 'Thorong La → Muktinath', altitudeM: 3760, maxAltitudeM: 5416, walkHours: '8 – 9 hrs', distance: '16 km', meals: 'B · L · D', lodging: 'Pilgrimage Valley Lodge', terrain: 'Steady pre-dawn switchbacks & long scree descent', isAcclimatization: false, isHighlight: true, x: 325, y: 92, details: 'Start at 4:00 AM under cold starlight to crest the prayer-flag-draped saddle of Thorong La (5,416m), then descend 1,650m into the sacred Hindu-Buddhist sanctuary of Muktinath.' },
        { shortName: 'Jomsom', altitudeM: 2720, walkHours: '5.5 hrs', distance: '20 km', meals: 'B · L · D', lodging: 'Apple-Valley Lodge', terrain: 'Kagbeni ridge shortcut & windy Kali Gandaki', isAcclimatization: false, isHighlight: false, x: 266, y: 162, details: 'Walk via ancient Lupra village or medieval Kagbeni (gateway to Upper Mustang) down the breezy Kali Gandaki riverbed into Jomsom, famous for cider and apple pie.' },
        { shortName: 'Tatopani Hot Springs', altitudeM: 1190, walkHours: '5 – 6 hrs drive / walk', distance: '65 km gorge', meals: 'B · L · D', lodging: 'Thermal Springs Lodge', terrain: 'Dramatic Kali Gandaki deep canyon', isAcclimatization: false, isHighlight: false, x: 222, y: 244, details: 'Travel south between Dhaulagiri (8,167m) and Annapurna I—Earth’s deepest river gorge—stopping beside steaming riverside hot pools at Tatopani.' },
        { shortName: 'Pokhara', altitudeM: 820, walkHours: '4 hrs drive', distance: '105 km road', meals: 'B · L', lodging: 'Lakeside Hotel, Pokhara', terrain: 'Paved highway via Beni', isAcclimatization: false, isHighlight: false, x: 184, y: 318, details: 'Morning road transfer past Beni and Kusma suspension bridges straight to the calm shores of Phewa Lake in Pokhara.' },
        { shortName: 'Pokhara Rest Day', altitudeM: 820, walkHours: 'Optional Leisure', distance: 'Lakeside', meals: 'B', lodging: 'Lakeside Hotel, Pokhara', terrain: 'Lakeside boating / Peace Pagoda', isAcclimatization: false, isHighlight: false, x: 148, y: 334, details: 'Unwind by the lake, row to Tal Barahi temple, or stroll up to World Peace Pagoda overlooking the Annapurna massif you just circled.' },
        { shortName: 'Kathmandu', altitudeM: 1400, walkHours: '25 min flight / 7 hrs drive', distance: '200 km', meals: 'B', lodging: 'Boutique Hotel, Kathmandu', terrain: 'Highway or short mountain flight', isAcclimatization: false, isHighlight: false, x: 108, y: 356, details: 'Return east to Kathmandu with time for evening celebration dining in Thamel or Patan.' },
        { shortName: 'Buffer Day', altitudeM: 1400, walkHours: 'Flexible Day', distance: 'Kathmandu', meals: 'B', lodging: 'Boutique Hotel, Kathmandu', terrain: 'Weather contingency / heritage tour', isAcclimatization: false, isHighlight: false, x: 84, y: 364, details: 'Safety buffer reserved for Thorong La snow days or road timing—or enjoy a relaxed guided walk around Swayambhunath and Durbar Square.' },
        { shortName: 'Departure', altitudeM: 1400, walkHours: 'Airport Drop-off', distance: 'Transfer', meals: 'B', lodging: 'End of Services', terrain: 'City transfer', isAcclimatization: false, isHighlight: false, x: 68, y: 372, details: 'Escorted transfer to Kathmandu Airport three hours ahead of your departure flight.' },
      ],
    },
    faqs: [
      { category: 'Route Evolution', q: 'Does road construction spoil the Annapurna Circuit experience?', a: 'Not when guided thoughtfully! We drive past the lower dusty highway straight to Dharapani and walk the newly marked NATT forest footpaths—including the stunning Upper Pisang–Ghyaru–Ngawal ridge—so nearly every hour stays on peaceful pedestrian trail.' },
      { category: 'High Pass Timing', q: 'Why do trekkers leave Thorong Phedi before 4:30 AM?', a: 'Powerful katabatic winds funnel up the Kali Gandaki Valley toward Thorong La every afternoon after 11:00 AM. An early start gets you over the 5,416m crest cleanly while skies are calm and snow stays firm.' },
      { category: 'Thorong Phedi vs High Camp', q: 'Do we sleep at Thorong Phedi (4,520m) or Thorong High Camp (4,850m)?', a: 'Sleeping at Phedi gives stronger overnight recovery below 4,600m, though the morning starts 1 hour earlier. Your guide assesses everyone’s pulse-ox readings in Yak Kharka before deciding which suits the group best.' },
      { category: 'Acclimatization Side-Hikes', q: 'Can we add Ice Lake (4,600m) or Tilicho Lake to this itinerary?', a: 'Yes! Adding 2–3 extra days allows a detour from Manang to Tilicho Lake (4,919m), one of the highest glacial lakes on Earth, before rejoining Yak Kharka.' },
      { category: 'Climate Extremes', q: 'How cold does Thorong La pass feel compared to Pokhara?', a: 'Expect a dramatic 30°C swing—from +22°C afternoons in Pokhara to -12°C windchill at dawn atop Thorong La. Layered merino, shell, and down solve this comfortably.' },
      { category: 'Solo & Couples', q: 'Are private departures available outside group dates?', a: 'Yes, we run private departures any week from early March through late November for couples, families, or custom groups.' },
    ],
    reviewSummary: {
      rating: 4.9,
      totalCount: 47,
      breakdown: [
        { label: 'Guides & Safety', score: 4.9 },
        { label: 'Route & Pacing', score: 5.0 },
        { label: 'Teahouses & Meals', score: 4.8 },
        { label: 'Value & Clarity', score: 4.9 },
      ],
    },
    reviews: [
      { id: 'ac-r1', name: 'Oliver Schmidt', country: 'Germany', date: 'October 2026', tripType: 'Small Group · 6 guests', rating: 5, title: 'Upper Pisang & Ghyaru ridge made the entire trip', body: 'Other groups took the low road from Pisang while Pemba took us up through Ghyaru—probably the single greatest balcony trail I have ever walked. Thorong La went like clockwork.' },
      { id: 'ac-r2', name: 'Tessa Campbell', country: 'New Zealand', date: 'November 2025', tripType: 'Private 2-Person Trek', rating: 5, title: 'Watching two worlds collide across one pass', body: 'Pine trees on Monday, Tibetan stone roofs in Manang, snow at 5,416m, and red canyon apple orchards by lunch in Muktinath. Adding the Pokhara lake day at the end was spot on.' },
      { id: 'ac-r3', name: 'Arjun Malhotra', country: 'United Kingdom', date: 'April 2026', tripType: 'Small Group · 7 guests', rating: 4.9, title: 'Smart road bypass kept us on real walking trails', body: 'Glad Shangrilla Eco Trek started us at Dharapani and used the forest NATT paths. Zero road dust and great pacing into Manang.' },
      { id: 'ac-r4', name: 'Camille Laurent', country: 'Switzerland', date: 'October 2025', tripType: 'Solo Joined Group', rating: 5, title: 'Caring crew at Thorong Phedi', body: 'When one teammate felt mild nausea at 4,500m our guide immediately managed hydration, paced her slowly, and got everyone safely across with huge smiles.' },
    ],
  },

  'gokyo-lakes': {
    quickStats: {
      groupSize: '2 – 10 Trekkers (or Private)',
      startEnd: 'Kathmandu / Lukla',
      tripGrade: 'Challenging · 5,357m Summit Ridge',
      walkAverage: '5 – 6.5 hrs / day (~108 km total)',
      guideRatio: '1 Certified Leader + Porter/2 guests',
    },
    seasonProfile: 'khumbu',
    departures: [
      { id: 'gok-1', season: 'Autumn 2026', startDate: '2026-10-06', endDate: '2026-10-18', status: 'Guaranteed', spotsLeft: 4, price: '$1,350', groupSize: '6 / 10 booked' },
      { id: 'gok-2', season: 'Autumn 2026', startDate: '2026-10-23', endDate: '2026-11-04', status: 'Filling Fast', spotsLeft: 2, price: '$1,350', groupSize: '8 / 10 booked' },
      { id: 'gok-3', season: 'Autumn 2026', startDate: '2026-11-06', endDate: '2026-11-18', status: 'Available', spotsLeft: 6, price: '$1,350', groupSize: '4 / 10 booked' },
      { id: 'gok-4', season: 'Spring 2027', startDate: '2027-03-25', endDate: '2027-04-06', status: 'Guaranteed', spotsLeft: 5, price: '$1,350', groupSize: '5 / 10 booked' },
      { id: 'gok-5', season: 'Spring 2027', startDate: '2027-04-15', endDate: '2027-04-27', status: 'Available', spotsLeft: 7, price: '$1,350', groupSize: '3 / 10 booked' },
    ],
    gallery: [
      { src: '/images/home/sunrise-viewpoint.jpg', alt: 'Sunrise panorama of Everest, Lhotse, Makalu, and Cho Oyu from Gokyo Ri', caption: 'Four 8,000m giants—Cho Oyu, Everest, Lhotse, and Makalu—visible together from Gokyo Ri.', location: 'Gokyo Ri · 5,357m', tag: 'Panorama' },
      { src: '/images/home/namche.jpg', alt: 'Namche Bazaar stepped town in the lower Khumbu Valley', caption: 'Leaving the busy EBC highway north of Namche toward serene Phortse Tenga and Dole.', location: 'Namche Junction · 3,440m', tag: 'Gateway' },
      { src: '/images/home/acclimatize.jpg', alt: 'High glacial ridge above the Ngozumpa Glacier moraine', caption: 'Crisp high-valley mornings overlooking turquoise Dudh Pokhari and Ngozumpa Glacier.', location: 'Gokyo Valley · 4,790m', tag: 'Sacred Lakes' },
      { src: '/images/everest.jpg', alt: 'Glacial peaks and rock valleys of the upper Khumbu', caption: 'Dramatic Khumbu skylines sweeping eastward from Gokyo’s rocky western ridge.', location: 'Gokyo Ridge · 5,357m', tag: 'Eight-Thousanders' },
      { src: '/images/home/bridge.jpg', alt: 'Suspension crossings above the Dudh Kosi river', caption: 'Early suspension crossings along the roaring Dudh Kosi gorge below Monjo.', location: 'Dudh Kosi Gorge · 2,835m', tag: 'Approach' },
      { src: '/images/home/teahouse.jpg', alt: 'Warm wooden lodge lounge overlooking alpine lakes', caption: 'Quiet evenings in lakeside teahouses without the crowded Gorak Shep bottlenecks.', location: 'Gokyo Settlement · 4,790m', tag: 'Quiet Lodges' },
    ],
    video: { src: '/hero_trek.mp4', poster: '/images/everest.jpg', title: 'Turquoise Mirrors of the Khumbu', subtitle: 'A quieter route north of Namche to six sacred glacial lakes and Gokyo Ri.', duration: '0:42' },
    permitsList: [
      { name: 'Khumbu Pasang Lhamu Rural Municipality Permit', note: 'Required entry permit collected at Lukla / Monjo.' },
      { name: 'Sagarmatha National Park Entry Permit', note: 'Covers the entire Dudh Kosi & Gokyo Wetlands Ramsar high-altitude protected site.' },
    ],
    routeMap: {
      subtitle: 'Dudh Kosi North Branch · Lukla → Dole → Machhermo → Gokyo Ri',
      totalDistanceKm: '108 km walking',
      highestSleepM: 4790,
      highestPointM: 5357,
      compassNote: 'Ramsar Sacred Lake Corridor',
      riverPath: 'M 140 370 Q 275 310 385 235 Q 485 170 665 112',
      peaks: [
        { name: 'Cho Oyu', elevation: '8,188m', x: 790, y: 74 },
        { name: 'Gyachung Kang', elevation: '7,952m', x: 850, y: 122 },
        { name: 'Mt. Everest', elevation: '8,848.86m', x: 830, y: 235 },
        { name: 'Taboche', elevation: '6,495m', x: 645, y: 300 },
      ],
      days: [
        { shortName: 'Kathmandu', altitudeM: 1400, walkHours: 'Arrival + Briefing', distance: 'Airport Transfer', meals: 'Welcome Tea', lodging: 'Boutique Hotel, Kathmandu', terrain: 'City briefing & duffel pack', isAcclimatization: false, isHighlight: false, x: 74, y: 356, details: 'Airport pickup, hotel check-in, and afternoon trail briefing verifying your cold-weather layers and Lukla luggage allowance.' },
        { shortName: 'Lukla → Phakding', altitudeM: 2610, maxAltitudeM: 2860, walkHours: '3.5 hrs', distance: '8 km', meals: 'B · L · D', lodging: 'Riverside Teahouse', terrain: 'Gentle pine & riverside steps', isAcclimatization: false, isHighlight: false, x: 162, y: 325, details: 'Fly morning wings into Lukla’s dramatic airstrip and stretch out along mani stones and pine slopes beside the Dudh Kosi to peaceful Phakding.' },
        { shortName: 'Namche Bazaar', altitudeM: 3440, walkHours: '6 hrs', distance: '11 km', meals: 'B · L · D', lodging: 'Mountain Lodge, Namche', terrain: 'Hillary Bridge & sustained climb', isAcclimatization: false, isHighlight: false, x: 256, y: 282, details: 'Clear Sagarmatha Park entry at Monjo and ascend the tall suspension bridge zigzags into terraced Namche Bazaar.' },
        { shortName: 'Namche Acclim.', altitudeM: 3440, maxAltitudeM: 3880, walkHours: '3.5 hrs', distance: '5 km', meals: 'B · L · D', lodging: 'Mountain Lodge, Namche', terrain: 'Ridge trail above town', isAcclimatization: true, isHighlight: false, x: 306, y: 244, details: 'Hike up toward Khunde and Everest View Hotel for gradual altitude adaptation before turning off the crowded Everest Base Camp highway.' },
        { shortName: 'Dole', altitudeM: 4200, walkHours: '6 hrs', distance: '12 km', meals: 'B · L · D', lodging: 'Alpine Birch Lodge', terrain: 'Mong La saddle climb & forest drop', isAcclimatization: false, isHighlight: false, x: 422, y: 205, details: 'Branch northwest at Sanasa, climb Mong La (3,973m) facing Thamserku, dip past Phortse Tenga’s waterfall canyon, and ascend rhododendron steps to quiet Dole.' },
        { shortName: 'Machhermo', altitudeM: 4470, walkHours: '4 hrs', distance: '6.5 km', meals: 'B · L · D', lodging: 'Valley Teahouse', terrain: 'Rolling juniper pastures above river', isAcclimatization: false, isHighlight: false, x: 525, y: 170, details: 'A measured half-day ridge walk with sweeping views back over Kangtega and Cho Oyu up ahead; afternoon visit to the Himalayan Rescue aid post if open.' },
        { shortName: 'Gokyo Lakes', altitudeM: 4790, walkHours: '4.5 hrs', distance: '7 km', meals: 'B · L · D', lodging: 'Lakeside Stone Lodge', terrain: 'Terminal glacier steps & lake shores', isAcclimatization: false, isHighlight: true, x: 642, y: 138, details: 'Cross the rushing Ngozumpa Glacier melt stream, pass Longponga and Taujung lakes, and arrive beside the mirror-still turquoise waters of Dudh Pokhari at Gokyo.' },
        { shortName: 'Gokyo Ri', altitudeM: 4790, maxAltitudeM: 5357, walkHours: '5 – 6 hrs', distance: '8 km', meals: 'B · L · D', lodging: 'Lakeside Stone Lodge', terrain: 'Steep morning switchbacks above lake', isAcclimatization: false, isHighlight: true, x: 755, y: 102, details: 'Pre-dawn climb of Gokyo Ri (5,357m) reveals a finer, broader panorama than Kala Patthar—with Cho Oyu, Everest, Lhotse, and Makalu plus the shimmering chain of turquoise lakes below.' },
        { shortName: 'Dole (Return)', altitudeM: 4200, walkHours: '5 hrs', distance: '13.5 km', meals: 'B · L · D', lodging: 'Alpine Birch Lodge', terrain: 'Smooth glacial valley descent', isAcclimatization: false, isHighlight: false, x: 492, y: 215, details: 'After an optional morning stroll toward the 4th and 5th glacial lakes, descend gently along the western moraine past Machhermo to Dole.' },
        { shortName: 'Namche (Return)', altitudeM: 3440, walkHours: '5 – 6 hrs', distance: '12 km', meals: 'B · L · D', lodging: 'Mountain Lodge, Namche', terrain: 'Phortse Tenga & Mong La ridge', isAcclimatization: false, isHighlight: false, x: 345, y: 278, details: 'Drop back to the river at Phortse Tenga, climb cleanly over Mong La, and traverse the sunny balcony path into Namche’s bakeries.' },
        { shortName: 'Lukla', altitudeM: 2860, walkHours: '6.5 – 7 hrs', distance: '19 km', meals: 'B · L · D', lodging: 'Mountain Lodge, Lukla', terrain: 'Suspension bridges & steady final pull', isAcclimatization: false, isHighlight: false, x: 224, y: 332, details: 'Step down the steep canyon path, cross the Dudh Kosi several final times, and celebrate with your porters over dinner in Lukla.' },
        { shortName: 'Kathmandu Flight', altitudeM: 1400, walkHours: '35 min flight', distance: 'Air Transfer', meals: 'B', lodging: 'Boutique Hotel, Kathmandu', terrain: 'Morning flight + free afternoon', isAcclimatization: false, isHighlight: false, x: 120, y: 360, details: 'Fly out of the Khumbu on an early plane back to Kathmandu/Manthali for a relaxed final evening.' },
        { shortName: 'Departure', altitudeM: 1400, walkHours: 'Airport Drop-off', distance: 'Transfer', meals: 'B', lodging: 'End of Services', terrain: 'City transfer', isAcclimatization: false, isHighlight: false, x: 74, y: 372, details: 'Escorted transfer to Kathmandu Airport timed to your departure.' },
      ],
    },
    faqs: [
      { category: 'Comparison', q: 'Why pick Gokyo Lakes instead of Everest Base Camp?', a: 'Once you turn left north of Namche, trail traffic drops by roughly 70%. Sleeping beside six shimmering glacial lakes feels serene, and Gokyo Ri (5,357m) showcases four 8,000m peaks instead of just one valley side.' },
      { category: 'Pacing', q: 'Is going from Namche (3,440m) to Gokyo (4,790m) too fast?', a: 'No—because you split the climb across Dole (4,200m) and Machhermo (4,470m), keeping daily sleeping elevation gains controlled and comfortable.' },
      { category: 'Adding Base Camp', q: 'Can Gokyo Lakes be linked to Everest Base Camp via Cho La Pass?', a: 'Yes! Adding 3–4 days lets fit trekkers cross Cho La (5,420m) directly over to Lobuche, Everest Base Camp, and Kala Patthar in one grand loop.' },
      { category: 'Lakes', q: 'Can we walk beyond the 3rd lake to the 4th and 5th Gokyo Lakes?', a: 'Yes—if your legs feel great after Gokyo Ri or on an added day, walking to Ngozumpa Tsho (5th Lake) brings you face-to-face with the base wall of Cho Oyu.' },
      { category: 'Water & Lakes', q: 'Are we allowed to swim in the Gokyo Lakes?', a: 'No—these lakes are sacred to both Sherpa Buddhists and Hindus (visited every August during Janai Purnima) and are protected Ramsar wetlands.' },
      { category: 'Flights', q: 'What about Lukla weather buffer days?', a: 'Autumn and spring mornings are generally reliable, though we advise keeping 1 extra day in Kathmandu before flying home internationally just in case mountain cloud delays Lukla.' },
    ],
    reviewSummary: {
      rating: 4.9,
      totalCount: 33,
      breakdown: [
        { label: 'Guides & Safety', score: 5.0 },
        { label: 'Route & Pacing', score: 4.9 },
        { label: 'Teahouses & Meals', score: 4.8 },
        { label: 'Value & Clarity', score: 5.0 },
      ],
    },
    reviews: [
      { id: 'gok-r1', name: 'Claire Beaumont', country: 'Canada', date: 'October 2026', tripType: 'Private 2-Person Trek', rating: 5, title: 'Quieter than EBC with an even better summit panorama', body: 'Turning off toward Mong La left almost all the crowds behind. Reaching the summit of Gokyo Ri with mirror-calm turquoise lakes directly underneath felt surreal.' },
      { id: 'gok-r2', name: 'Henrik Solberg', country: 'Norway', date: 'April 2026', tripType: 'Small Group · 5 guests', rating: 5, title: 'Thoughtful intermediate steps at Dole and Machhermo', body: 'Every single person in our group felt strong up Gokyo Ri because our guide refused to skip Dole or rush up from Machhermo.' },
      { id: 'gok-r3', name: 'Ananya Rao', country: 'India', date: 'November 2025', tripType: 'Private 4-Friend Group', rating: 4.9, title: 'Photographer’s dream light over Cho Oyu', body: 'Watching alpenglow paint Cho Oyu purple while drinking hot lemon tea beside the 3rd lake is a memory we will hold forever.' },
      { id: 'gok-r4', name: 'Samir Patel', country: 'United Kingdom', date: 'March 2026', tripType: 'Solo Joined Group', rating: 5, title: 'Clean logistics and respectful local ethos', body: 'Everything from Ramechhap transport to warm lodges in Gokyo went smoothly. Zero hassle, super trustworthy local company.' },
    ],
  },

  'mardi-himal': {
    quickStats: {
      groupSize: '2 – 10 Trekkers (or Private)',
      startEnd: 'Pokhara / Kande → Siding',
      tripGrade: 'Moderate · Short High Ridge',
      walkAverage: '4.5 – 6 hrs / day (~55 km total)',
      guideRatio: '1 Certified Leader + Porter/2 guests',
    },
    seasonProfile: 'annapurna',
    departures: [
      { id: 'mar-1', season: 'Autumn 2026', startDate: '2026-10-09', endDate: '2026-10-15', status: 'Guaranteed', spotsLeft: 3, price: '$750', groupSize: '7 / 10 booked' },
      { id: 'mar-2', season: 'Autumn 2026', startDate: '2026-10-27', endDate: '2026-11-02', status: 'Available', spotsLeft: 6, price: '$750', groupSize: '4 / 10 booked' },
      { id: 'mar-3', season: 'Winter 2026', startDate: '2026-12-10', endDate: '2026-12-16', status: 'Available', spotsLeft: 8, price: '$720', groupSize: '2 / 10 booked' },
      { id: 'mar-4', season: 'Spring 2027', startDate: '2027-03-26', endDate: '2027-04-01', status: 'Guaranteed', spotsLeft: 4, price: '$750', groupSize: '6 / 10 booked' },
      { id: 'mar-5', season: 'Spring 2027', startDate: '2027-04-16', endDate: '2027-04-22', status: 'Available', spotsLeft: 7, price: '$750', groupSize: '3 / 10 booked' },
    ],
    gallery: [
      { src: '/images/home/rhododendron.jpg', alt: 'Moss-draped rhododendron ridge path on Mardi Himal', caption: 'Cloud forest tunnels between Forest Camp and Badal Danda blooming red in spring.', location: 'Forest Camp Ridge · 2,600m', tag: 'Cloud Forest' },
      { src: '/images/home/sunrise-viewpoint.jpg', alt: 'Machhapuchhre Fishtail Peak glowing pink above alpine ridge line', caption: 'Dramatic knife-edge walk above High Camp toward the Upper Viewpoint at 4,500m.', location: 'Upper Viewpoint · 4,500m', tag: 'Ridge Sunrise' },
      { src: '/images/annapurna.jpg', alt: 'Terraced Gurung slopes below Pokhara hills', caption: 'Looking down over quiet Modi and Mardi river valleys from High Camp.', location: 'High Camp · 3,580m', tag: 'Spine Trail' },
      { src: '/images/home/teahouse.jpg', alt: 'Rustic wood-heated ridge teahouse', caption: 'Simple, warm hilltop tea lodges perched directly on the exposed ridgeline.', location: 'Low Camp · 2,990m', tag: 'Ridge Lodge' },
      { src: '/images/home/dalbhat.jpg', alt: 'Warm homemade dal bhat meal overlooking mist', caption: 'Hot ginger lemon tea and dal bhat waiting back in camp after dawn summit views.', location: 'Low Camp Dining Room', tag: 'Local Fuel' },
      { src: '/images/trekkers.jpg', alt: 'Small group of hikers walking comfortably along mountain ridge', caption: 'Unhurried small-group rhythm ideal for tight schedules out of Pokhara.', location: 'Australian Camp Ridge', tag: '7-Day Express' },
    ],
    video: { src: '/hero_trek.mp4', poster: '/images/home/rhododendron.jpg', title: 'Walking the Knife-Edge Above Pokhara', subtitle: 'From quiet Pokhara forest trails straight up above the clouds facing Machhapuchhre.', duration: '0:42' },
    permitsList: [
      { name: 'Annapurna Conservation Area Permit (ACAP)', note: 'Checked at Pothana / Deurali ridge trailhead.' },
      { name: 'TIMS Registration Card', note: 'Electronic trail registry handled in Pokhara before departure.' },
    ],
    routeMap: {
      subtitle: 'Pokhara → Kande → Forest Camp → High Camp → Viewpoint → Siding',
      totalDistanceKm: '55 km walking',
      highestSleepM: 3580,
      highestPointM: 4500,
      compassNote: 'Mardi & Modi Watershed Spine',
      riverPath: 'M 140 368 Q 360 320 560 280 T 820 345',
      peaks: [
        { name: 'Machhapuchhre', elevation: '6,993m', x: 755, y: 76 },
        { name: 'Mardi Himal', elevation: '5,587m', x: 678, y: 102 },
        { name: 'Annapurna South', elevation: '7,219m', x: 465, y: 84 },
        { name: 'Hiunchuli', elevation: '6,441m', x: 560, y: 112 },
      ],
      days: [
        { shortName: 'Kande → Forest Camp', altitudeM: 2550, walkHours: '5.5 hrs', distance: '12 km', meals: 'L · D', lodging: 'Woodland Teahouse', terrain: 'Stone ridge path via Australian Camp & Pitam Deurali', isAcclimatization: false, isHighlight: false, x: 168, y: 312, details: 'Short 1-hour drive from Pokhara to Kande opens onto grassy Australian Camp’s skyline, followed by a peaceful woodland ridge climb past Pitam Deurali into deep oak and rhododendron woods at Forest Camp.' },
        { shortName: 'Low Camp', altitudeM: 2990, walkHours: '3 – 3.5 hrs', distance: '6.5 km', meals: 'B · L · D', lodging: 'Ridge Clearing Lodge', terrain: 'Mossy rhododendron spine climb', isAcclimatization: false, isHighlight: false, x: 345, y: 248, details: 'Climb gently through gnarled, lichen-draped rhododendrons where the canopy breaks open at Low Camp to put Machhapuchhre’s fluted north pyramid straight above your lodge.' },
        { shortName: 'High Camp', altitudeM: 3580, walkHours: '3.5 – 4 hrs', distance: '6 km', meals: 'B · L · D', lodging: 'Summit Ridge Lodge', terrain: 'Above-treeline grassy spine (Badal Danda)', isAcclimatization: false, isHighlight: false, x: 540, y: 175, details: 'Break above timberline onto Badal Danda ("Cloud Hill") and walk an exposed, thrilling grassy spine flanked by swirling mist and close glaciers into High Camp.' },
        { shortName: 'Upper Viewpoint → Low', altitudeM: 2990, maxAltitudeM: 4500, walkHours: '6 – 7 hrs', distance: '13.5 km', meals: 'B · L · D', lodging: 'Ridge Clearing Lodge', terrain: 'Pre-dawn rocky spine up, fast drop down', isAcclimatization: false, isHighlight: true, x: 718, y: 105, details: 'Leave High Camp at 4:30 AM up grassy ledges and fixed-rail steps to Lower and Upper Viewpoint (~4,500m), sitting eye-level with Machhapuchhre and Mardi Himal before descending warmly to Low Camp.' },
        { shortName: 'Siding Village', altitudeM: 1750, walkHours: '4.5 hrs', distance: '11 km', meals: 'B · L · D', lodging: 'Stone Homestay / Guesthouse', terrain: 'Steep direct forest trail off the eastern flank', isAcclimatization: false, isHighlight: false, x: 642, y: 274, details: 'Take the loop shortcut down the eastern ridge out of Low Camp through terraced villages and bamboo slopes straight into calm, uncrowded Siding village.' },
        { shortName: 'Pokhara', altitudeM: 820, walkHours: '1.5 – 2 hrs drive', distance: '28 km road', meals: 'B', lodging: 'Lakeside Hotel, Pokhara', terrain: 'Mardi Khola river track back to lake', isAcclimatization: false, isHighlight: false, x: 430, y: 344, details: 'Morning jeep drive along the Mardi Khola valley delivers you back to Lakeside Pokhara before lunch—plenty of time for lakeside coffee or kayaking.' },
        { shortName: 'Departure', altitudeM: 820, maxAltitudeM: 1400, walkHours: 'Flight / Road Onward', distance: 'Pokhara / KTM', meals: 'B', lodging: 'End of Services', terrain: 'Onward flight or Kathmandu road transfer', isAcclimatization: false, isHighlight: false, x: 210, y: 368, details: 'Continue onward from Pokhara by short flight or tourist road transfer back to Kathmandu Airport.' },
      ],
    },
    faqs: [
      { category: 'Schedule Fit', q: 'Can I really do the Mardi Himal trek in less than a week?', a: 'Yes! Because Pokhara sits just an hour from the Kande trailhead, you start walking into real Himalayan forest on morning one and return by Pokhara lakeside lunch on Day 6.' },
      { category: 'Altitude Jump', q: 'Is going from Low Camp (2,990m) to 4,500m viewpoint safe without an extra rest day?', a: 'Because you sleep at High Camp (3,580m) and only hike lightly up to 4,500m before dropping right back to 2,990m to sleep, it follows smart "climb high, sleep low" altitude safety.' },
      { category: 'Upper Viewpoint', q: 'What is the difference between Lower Viewpoint (4,200m) and Upper Mardi Base Camp (4,500m)?', a: 'Lower Viewpoint takes 2 hours from High Camp and already yields a full panorama; adding 1 more hour along the rocky knife ridge puts you at the 4,500m prayer-flag crest right underneath Mardi Himal.' },
      { category: 'Lodging', q: 'Are rooms heated or attached-bath along the Mardi ridge?', a: 'Lodges at Forest Camp, Low Camp, and High Camp are smaller, rustic hilltop teahouses with cozy stove-warmed dining rooms and shared toilets. Pokhara stays give full modern comforts before and after.' },
      { category: 'Winter Suitability', q: 'Is Mardi Himal good in December–February?', a: 'Yes—with microspikes and warm layers, it is one of Nepal’s best winter short ridges because lower elevations stay clear and sunrise skies are spectacular.' },
      { category: 'Combining', q: 'Can Mardi Himal be joined onto Poon Hill or Annapurna Base Camp?', a: 'Easily! Many trekkers loop from Ghorepani Poon Hill via Tadapani straight onto Forest Camp and Mardi ridge in 9–10 days.' },
    ],
    reviewSummary: {
      rating: 4.9,
      totalCount: 36,
      breakdown: [
        { label: 'Guides & Safety', score: 5.0 },
        { label: 'Route & Pacing', score: 4.9 },
        { label: 'Teahouses & Meals', score: 4.8 },
        { label: 'Value & Clarity', score: 5.0 },
      ],
    },
    reviews: [
      { id: 'mar-r1', name: 'Noah Lindholm', country: 'Denmark', date: 'November 2025', tripType: 'Private Solo Trek', rating: 5, title: 'Walking above a literal sea of clouds at Badal Danda', body: 'Waking above a flat sea of morning fog while Machhapuchhre caught pink light above High Camp was unreal. Descending via Siding made a perfect loop without retracing a single step.' },
      { id: 'mar-r2', name: 'Sarah & Jake Cooper', country: 'USA', date: 'April 2026', tripType: 'Private Couple Trek', rating: 5, title: 'Crimson blossoms everywhere and a brilliant guide', body: 'We had 7 spare days between work trips and Shangrilla Eco Trek tailored Pokhara pickup to drop-off seamlessly. Our guide set an easy morning pace that got us first to the 4,500m flags.' },
      { id: 'mar-r3', name: 'Toby Wilkinson', country: 'United Kingdom', date: 'March 2026', tripType: 'Small Group · 4 guests', rating: 4.9, title: 'Big-mountain drama without two-week logistics', body: 'Cannot beat the ratio of dramatic ridge scenery to travel days. Cozy teahouses, honest local pricing, zero complaints.' },
      { id: 'mar-r4', name: 'Amina Al-Mansoor', country: 'UAE', date: 'October 2026', tripType: 'Private 3-Friend Group', rating: 5, title: 'Respectful support and attentive care', body: 'Our guide kept checking our hydration and pacing toward the rocky viewpoint ridge so we never felt breathless.' },
    ],
  },

  'everest-three-passes': {
    quickStats: {
      groupSize: '2 – 8 Experienced Trekkers',
      startEnd: 'Kathmandu / Lukla (Anti-Clockwise or Clockwise)',
      tripGrade: 'Strenuous · Three Passes > 5,300m',
      walkAverage: '6.5 – 8.5 hrs / day (~166 km total)',
      guideRatio: '1 High-Pass Leader + Asst. + Porters',
    },
    seasonProfile: 'khumbu',
    departures: [
      { id: '3p-1', season: 'Autumn 2026', startDate: '2026-10-02', endDate: '2026-10-21', status: 'Guaranteed', spotsLeft: 2, price: '$1,799', groupSize: '6 / 8 booked' },
      { id: '3p-2', season: 'Autumn 2026', startDate: '2026-10-21', endDate: '2026-11-09', status: 'Available', spotsLeft: 5, price: '$1,799', groupSize: '3 / 8 booked' },
      { id: '3p-3', season: 'Spring 2027', startDate: '2027-04-03', endDate: '2027-04-22', status: 'Guaranteed', spotsLeft: 4, price: '$1,799', groupSize: '4 / 8 booked' },
      { id: '3p-4', season: 'Spring 2027', startDate: '2027-04-24', endDate: '2027-05-13', status: 'Available', spotsLeft: 6, price: '$1,799', groupSize: '2 / 8 booked' },
    ],
    gallery: [
      { src: '/images/home/prayer-flags-pass.jpg', alt: 'Trekkers standing beneath prayer flags at high Khumbu pass', caption: 'Cresting Renjo La (5,360m) with sweeping morning light over turquoise Gokyo and Everest.', location: 'Renjo La · 5,360m', tag: 'Pass 01' },
      { src: '/images/home/acclimatize.jpg', alt: 'Hikers crossing glacial granite moraine along Cho La approach', caption: 'Glacier-scoured granite boulder fields and ice traverses across steep Cho La Pass.', location: 'Cho La · 5,420m', tag: 'Pass 02' },
      { src: '/images/everest.jpg', alt: 'Everest Base Camp expedition zone beneath Khumbu Icefall', caption: 'Dropping from Lobuche to stand at Everest Base Camp (5,364m) mid-circuit.', location: 'Everest Base Camp · 5,364m', tag: 'Khumbu Glacier' },
      { src: '/images/home/sunrise-viewpoint.jpg', alt: 'High mountain pass crest overlooking the Khumbu peaks at sunrise', caption: 'Rugged beauty atop Nepal’s highest non-technical pass: Kongma La at 5,535m.', location: 'Kongma La · 5,535m', tag: 'Pass 03' },
      { src: '/images/home/monastery.jpg', alt: 'Thame hilltop monastery overlooking silent Bhote Kosi valley', caption: 'Historic Thame Monastery and ancient Sherpa trade trail leading toward Nangpa La.', location: 'Thame Valley · 3,820m', tag: 'Quiet West Khumbu' },
      { src: '/images/home/basecamp-group.jpg', alt: 'Happy trekking team grouped on rocky summit crest', caption: 'Seasoned trekking companions crossing all three 5,300m+ saddles safely together.', location: 'Kala Patthar & Passes', tag: 'Expedition Team' },
    ],
    video: { src: '/hero_trek.mp4', poster: '/images/home/prayer-flags-pass.jpg', title: 'The Grand Khumbu Traverse', subtitle: 'Twenty days connecting Thame, Gokyo, Everest Base Camp, and Chhukhung across three high passes.', duration: '0:42' },
    permitsList: [
      { name: 'Khumbu Pasang Lhamu Rural Municipality Permit', note: 'Required for all sections north of Lukla including Thame and Chhukhung.' },
      { name: 'Sagarmatha National Park Entry Permit', note: 'Validated at Monjo entrance covering the entire high-pass sanctuary.' },
    ],
    routeMap: {
      subtitle: 'Clockwise Circuit · Thame → Renjo La → Gokyo → Cho La → EBC → Kongma La',
      totalDistanceKm: '166 km walking',
      highestSleepM: 5164,
      highestPointM: 5545,
      compassNote: 'Renjo La (5,360) · Cho La (5,420) · Kongma La (5,535)',
      riverPath: 'M 145 365 Q 245 310 315 245 M 315 245 Q 320 155 415 110 M 315 245 Q 540 220 740 165',
      peaks: [
        { name: 'Mt. Everest', elevation: '8,848.86m', x: 775, y: 74 },
        { name: 'Cho Oyu', elevation: '8,188m', x: 350, y: 68 },
        { name: 'Lhotse', elevation: '8,516m', x: 830, y: 122 },
        { name: 'Ama Dablam', elevation: '6,812m', x: 640, y: 318 },
      ],
      days: [
        { shortName: 'Kathmandu', altitudeM: 1400, walkHours: 'Arrival + Gear Audit', distance: 'Transfer', meals: 'Welcome Tea', lodging: 'Boutique Hotel, KTM', terrain: 'Gear check & microspikes review', isAcclimatization: false, isHighlight: false, x: 68, y: 358, details: 'Thorough gear check in Kathmandu including microspikes, -18°C bag, gaiters, and emergency evacuation documentation.' },
        { shortName: 'Lukla → Phakding', altitudeM: 2610, maxAltitudeM: 2860, walkHours: '3.5 hrs', distance: '8 km', meals: 'B · L · D', lodging: 'Riverside Teahouse', terrain: 'Dudh Kosi stone steps', isAcclimatization: false, isHighlight: false, x: 136, y: 336, details: 'Fly early into Lukla (2,860m) and walk steadily along the Dudh Kosi gorge to settle in at Phakding.' },
        { shortName: 'Namche Bazaar', altitudeM: 3440, walkHours: '6 hrs', distance: '11 km', meals: 'B · L · D', lodging: 'Mountain Lodge', terrain: 'Suspension bridges & forest climb', isAcclimatization: false, isHighlight: false, x: 215, y: 294, details: 'Enter Sagarmatha National Park at Monjo and climb Top Danda zigzags into the amphitheatre of Namche Bazaar.' },
        { shortName: 'Namche Acclim.', altitudeM: 3440, maxAltitudeM: 3880, walkHours: '3.5 hrs', distance: '5 km', meals: 'B · L · D', lodging: 'Mountain Lodge', terrain: 'Everest View ridge walk', isAcclimatization: true, isHighlight: false, x: 256, y: 262, details: 'Acclimatize thoroughly above town with an afternoon pastry stop and Sherpa cultural museum visit.' },
        { shortName: 'Thame', altitudeM: 3820, walkHours: '5 hrs', distance: '10 km', meals: 'B · L · D', lodging: 'Quiet Valley Teahouse', terrain: 'Ancient Bhote Kosi salt-trade path', isAcclimatization: false, isHighlight: false, x: 185, y: 218, details: 'Branch west onto the peaceful historic Nangpa La salt-trade corridor through Thamo into unspoiled Thame Village beneath Kongde Ri.' },
        { shortName: 'Lungden', altitudeM: 4380, walkHours: '5 hrs', distance: '10 km', meals: 'B · L · D', lodging: 'Stone High-Valley Lodge', terrain: 'Alpine stone yak pastures', isAcclimatization: false, isHighlight: false, x: 218, y: 158, details: 'Follow the calm Bhote Kosi canyon upstream past Marulung into stark, yak-dotted Lungden to position cleanly below Renjo La.' },
        { shortName: 'Renjo La → Gokyo', altitudeM: 4790, maxAltitudeM: 5360, walkHours: '7.5 – 8 hrs', distance: '12 km', meals: 'B · L · D', lodging: 'Lakeside Stone Lodge', terrain: 'Steep rocky steps up Renjo La & turquoise descent', isAcclimatization: false, isHighlight: true, x: 356, y: 112, details: 'Pass 01: Climb frozen stone staircases onto Renjo La (5,360m) for one of Nepal’s most dramatic skyline reveals—Everest, Makalu, and turquoise Dudh Pokhari glowing directly below.' },
        { shortName: 'Gokyo Ri → Dragnag', altitudeM: 4700, maxAltitudeM: 5357, walkHours: '6 – 7 hrs', distance: '9 km', meals: 'B · L · D', lodging: 'Glacier-Edge Lodge', terrain: 'Morning summit & Ngozumpa Glacier crossing', isAcclimatization: false, isHighlight: false, x: 454, y: 132, details: 'Optional dawn ascent of Gokyo Ri (5,357m) before crossing the shifting rubble and frozen pools of the massive Ngozumpa Glacier to Dragnag.' },
        { shortName: 'Cho La → Dzongla', altitudeM: 4830, maxAltitudeM: 5420, walkHours: '7.5 – 8 hrs', distance: '10 km', meals: 'B · L · D', lodging: 'High Ridge Shelter Lodge', terrain: 'Steep boulder scramble & glacier snow shelf', isAcclimatization: false, isHighlight: true, x: 545, y: 118, details: 'Pass 02: Early crossing of rugged Cho La (5,420m)—scrambling steep rock gullies and walking across a compact glacier dome (microspikes worn) down into Cholatse-shadowed Dzongla.' },
        { shortName: 'Lobuche', altitudeM: 4940, walkHours: '3.5 – 4 hrs', distance: '6.5 km', meals: 'B · L · D', lodging: 'High-Altitude Lodge', terrain: 'Scenic contour above Chola Lake', isAcclimatization: false, isHighlight: false, x: 618, y: 145, details: 'Enjoy an easy contour traversing high above turquoise Chola Lake to rejoin the main Khumbu Valley corridor at Lobuche.' },
        { shortName: 'EBC & Gorak Shep', altitudeM: 5164, maxAltitudeM: 5364, walkHours: '7 hrs', distance: '14 km', meals: 'B · L · D', lodging: 'Gorak Shep Lodge', terrain: 'Khumbu Glacier moraine traverse', isAcclimatization: false, isHighlight: true, x: 705, y: 98, details: 'Walk onto Gorak Shep, deposit heavy gear, and push along the glacier edge to stand at Everest Base Camp (5,364m) beneath the Khumbu Icefall.' },
        { shortName: 'Kala Patthar → Lobuche', altitudeM: 4940, maxAltitudeM: 5545, walkHours: '6 hrs', distance: '11 km', meals: 'B · L · D', lodging: 'Lobuche / Dingboche Trail', terrain: 'Dawn viewpoint climb + valley return', isAcclimatization: false, isHighlight: false, x: 656, y: 158, details: 'Catch first light atop Kala Patthar (5,545m), return warmly for tea, and drop smoothly back toward Lobuche / Chhukhung trail split.' },
        { shortName: 'Chhukhung (Imja Valley)', altitudeM: 4730, walkHours: '5 hrs', distance: '10 km', meals: 'B · L · D', lodging: 'Alpine Climbers Lodge', terrain: 'Imja Valley traverse toward Lhotse walls', isAcclimatization: false, isHighlight: false, x: 762, y: 194, details: 'Head east up the dramatic Imja Valley underneath the sheer 3,000m Lhotse South Wall into Chhukhung, base settlement for Island Peak climbers.' },
        { shortName: 'Kongma La → Lobuche', altitudeM: 4940, maxAltitudeM: 5535, walkHours: '8 hrs', distance: '11 km', meals: 'B · L · D', lodging: 'High-Altitude Lodge', terrain: 'Long barren ascent, turquoise tarns & glacier moraine', isAcclimatization: false, isHighlight: true, x: 684, y: 178, details: 'Pass 03: Climb past frozen glacial lakes up the highest pass—Kongma La (5,535m)—crossing the wide Khumbu Glacier surface afterward to Lobuche.' },
        { shortName: 'Dingboche', altitudeM: 4410, walkHours: '3.5 hrs', distance: '8.5 km', meals: 'B · L · D', lodging: 'Valley Stone Lodge', terrain: 'Gentle descent along Dughla trail', isAcclimatization: false, isHighlight: false, x: 575, y: 215, details: 'Drop down past Thukla’s stone memorials into warmer air at Dingboche for a well-deserved recovery rest and warm shower.' },
        { shortName: 'Tengboche', altitudeM: 3867, walkHours: '4.5 hrs', distance: '11 km', meals: 'B · L · D', lodging: 'Monastery Ridge Lodge', terrain: 'Pangboche valley & pine bridge climb', isAcclimatization: false, isHighlight: false, x: 448, y: 252, details: 'Walk steadily down past Pangboche into rhododendron forest and spend an unhurried afternoon inside Tengboche Monastery.' },
        { shortName: 'Namche Bazaar', altitudeM: 3440, walkHours: '5 hrs', distance: '10 km', meals: 'B · L · D', lodging: 'Mountain Lodge', terrain: 'River drop & balcony walk', isAcclimatization: false, isHighlight: false, x: 318, y: 288, details: 'Return happily along the sunny terrace path into Namche’s bakeries, espresso bars, and Sherpa warmth.' },
        { shortName: 'Lukla', altitudeM: 2860, walkHours: '6.5 – 7 hrs', distance: '19 km', meals: 'B · L · D', lodging: 'Mountain Lodge, Lukla', terrain: 'Suspension bridges & final pull', isAcclimatization: false, isHighlight: false, x: 204, y: 342, details: 'Complete your massive 166 km High-Pass Khumbu circuit in Lukla and celebrate with your tireless guides and porters.' },
        { shortName: 'Kathmandu Flight', altitudeM: 1400, walkHours: '35 min flight', distance: 'Air Transfer', meals: 'B', lodging: 'Boutique Hotel, KTM', terrain: 'Early mountain flight', isAcclimatization: false, isHighlight: false, x: 118, y: 362, details: 'Return flight from Lukla with rest and city dining back in Kathmandu.' },
        { shortName: 'Departure', altitudeM: 1400, walkHours: 'Airport Drop-off', distance: 'Transfer', meals: 'B', lodging: 'End of Services', terrain: 'Airport transfer', isAcclimatization: false, isHighlight: false, x: 68, y: 372, details: 'Airport escort three hours prior to your international flight.' },
      ],
    },
    faqs: [
      { category: 'Direction', q: 'Why do you recommend clockwise (Renjo La → Cho La → Kongma La) vs anti-clockwise?', a: 'Clockwise eases you into the highest pass last: you start via peaceful Thame to Renjo La (5,360m), build further altitude across Cho La (5,420m) and Kala Patthar (5,545m), and cross the toughest—Kongma La (5,535m)—at peak acclimatization on Day 14.' },
      { category: 'Prerequisites', q: 'Do I need prior high-altitude trekking experience for Three Passes?', a: 'Strongly recommended. While no ropes or crampon ice-climbing skills are required, you will walk 7–9 hours on rough moraine rock above 5,000m on multiple days and wear microspikes across Cho La glacier ice.' },
      { category: 'Pass Bypass Option', q: 'What happens if snow or fatigue makes one of the passes unsafe?', a: 'Every high pass has an immediate valley bypass along the main Khumbu trails without needing a rescue! Your guide evaluates conditions daily and safely adapts if storm weather rolls in.' },
      { category: 'Contingency Gear', q: 'Should I pack microspikes and trekking poles?', a: 'Mandatory! Light trail microspikes are vital across the icy glacier cap of Cho La and frosted scree slabs on Kongma La; dual poles preserve balance on loose boulder moraines.' },
      { category: 'Rest & Recovery', q: 'How are luggage and porter weights managed over 20 days?', a: 'Strict 20 kg total limit per porter (10 kg per trekker). Porters use alternate lower paths on snowy pass mornings only when conditions demand, keeping everyone secure.' },
      { category: 'Season Window', q: 'Can this be trekked in March or early December?', a: 'We operate Three Passes in April–May and October–November when high-pass snow risk is lowest and teahouses at Lungden, Dzongla, and Chhukhung remain reliably open.' },
    ],
    reviewSummary: {
      rating: 5.0,
      totalCount: 24,
      breakdown: [
        { label: 'Guides & Safety', score: 5.0 },
        { label: 'Route & Pacing', score: 5.0 },
        { label: 'Teahouses & Meals', score: 4.8 },
        { label: 'Value & Clarity', score: 4.9 },
      ],
    },
    reviews: [
      { id: '3p-r1', name: 'Marcus Lindemann', country: 'Switzerland', date: 'October 2026', tripType: 'Small Group · 4 guests', rating: 5, title: 'Clockwise pacing conquered all three 5,300m+ passes smoothly', body: 'Thame valley felt 30 years back in time. Crossing Cho La on crisp ice in microspikes and hitting Kongma La last when our lungs were adapted was smart route planning.' },
      { id: '3p-r2', name: 'Lauren & Greg Evans', country: 'Canada', date: 'November 2025', tripType: 'Private Couple Trek', rating: 5, title: 'Renjo La’s reveal of Everest and Gokyo stopped us in our tracks', body: 'Best trek of our lives. Pasang read mountain cloud patterns accurately before Kongma La so we started 30 minutes early and beat every flake of afternoon wind.' },
      { id: '3p-r3', name: 'Joonas Mäkinen', country: 'Finland', date: 'April 2026', tripType: 'Solo Joined Group', rating: 5, title: 'Porters and guide felt like true mountain partners', body: 'Twenty days at altitude demand real professionalism—pulse checks, safe moraine navigation across Ngozumpa Glacier, and zero corners cut.' },
      { id: '3p-r4', name: 'Elena Rossi', country: 'Italy', date: 'October 2025', tripType: 'Private 3-Friend Group', rating: 4.9, title: 'Every high lodge pre-arranged before we arrived', body: 'In peak October Dzongla and Gorak Shep fill up by 1 PM, yet our rooms were always ready with hot ginger tea.' },
    ],
  },

  'tsum-valley': {
    quickStats: {
      groupSize: '2 – 8 Trekkers (Min. 2 for Restricted Permit)',
      startEnd: 'Kathmandu / Machha Khola',
      tripGrade: 'Moderate to Challenging · 3,700m Cultural Valley',
      walkAverage: '5 – 6.5 hrs / day (~148 km total)',
      guideRatio: '1 Restricted-Licensed Leader + Porter/2 guests',
    },
    seasonProfile: 'manaslu',
    departures: [
      { id: 'tsum-1', season: 'Autumn 2026', startDate: '2026-10-10', endDate: '2026-10-24', status: 'Guaranteed', spotsLeft: 4, price: '$1,250', groupSize: '4 / 8 booked' },
      { id: 'tsum-2', season: 'Autumn 2026', startDate: '2026-11-01', endDate: '2026-11-15', status: 'Available', spotsLeft: 6, price: '$1,250', groupSize: '2 / 8 booked' },
      { id: 'tsum-3', season: 'Spring 2027', startDate: '2027-03-27', endDate: '2027-04-10', status: 'Guaranteed', spotsLeft: 3, price: '$1,250', groupSize: '5 / 8 booked' },
      { id: 'tsum-4', season: 'Spring 2027', startDate: '2027-04-17', endDate: '2027-05-01', status: 'Available', spotsLeft: 6, price: '$1,250', groupSize: '2 / 8 booked' },
    ],
    gallery: [
      { src: '/images/home/monastery.jpg', alt: 'Stone Buddhist monastery with red wooden eaves in secluded mountain valley', caption: 'Centuries-old Mu Gompa guarding the quiet northern headwaters of the Shiar Khola.', location: 'Mu Gompa · 3,700m', tag: 'Sacred Gompa' },
      { src: '/images/manaslu.jpg', alt: 'Trekkers winding along high stone trails beneath Ganesh Himal walls', caption: 'Ancient salt-trading trails winding out of Lokpa beneath towering Ganesh Himal cliffs.', location: 'Upper Tsum Valley · 3,100m', tag: 'Himalayan Gorge' },
      { src: '/images/home/bridge.jpg', alt: 'Wooden suspension crossing span deep river gorge', caption: 'Steel and timber gorge bridges linking remote farming hamlets above Chumling.', location: 'Shiar Khola Crossing · 2,380m', tag: 'Remote Trail' },
      { src: '/images/cultural.jpg', alt: 'Butter lamps, stone chortens, and monastic Tibetan heritage', caption: 'Painted wooden kani gates and mile-long stone mani walls untouched by mass tourism.', location: 'Chhkampar · 3,030m', tag: 'Living Beyul' },
      { src: '/images/home/teahouse.jpg', alt: 'Authentic family kitchen and teahouse dining table', caption: 'Family homestays serving Tibetan tsampa, buckwheat pancakes, and salted butter tea.', location: 'Chumling · 2,386m', tag: 'Homestays' },
      { src: '/images/home/yaks.jpg', alt: 'Mule train carrying barley sacks across mountain path', caption: 'Traditional mule caravans remain the lifeline of the non-motorized upper Tsum Valley.', location: 'Nile Village · 3,361m', tag: 'Caravan Trail' },
    ],
    video: { src: '/hero_trek.mp4', poster: '/images/manaslu.jpg', title: 'Valley of Happiness (Beyul)', subtitle: 'Fifteen serene days inside northern Gorkha’s protected Buddhist sanctuary.', duration: '0:42' },
    permitsList: [
      { name: 'Tsum Valley Restricted Area Permit', note: 'Required beyond Lokpa; minimum 2 trekkers accompanied by a licensed Nepali guide.' },
      { name: 'Manaslu Conservation Area Permit (MCAP)', note: 'Covers wildlife conservation, non-hunting Shagya principles, and stone trails.' },
    ],
    routeMap: {
      subtitle: 'Machha Khola → Jagat → Lokpa → Chhkampar → Mu Gompa (Return)',
      totalDistanceKm: '148 km walking',
      highestSleepM: 3700,
      highestPointM: 3700,
      compassNote: 'Non-Violence Sanctuary · Ganesh Himal Border',
      riverPath: 'M 145 360 Q 320 290 520 205 T 825 98',
      peaks: [
        { name: 'Ganesh I (Yangra)', elevation: '7,422m', x: 750, y: 295 },
        { name: 'Ganesh II', elevation: '7,118m', x: 642, y: 318 },
        { name: 'Sringi Himal', elevation: '7,187m', x: 525, y: 84 },
        { name: 'Boudha Peak', elevation: '6,672m', x: 350, y: 120 },
      ],
      days: [
        { shortName: 'Machha Khola', altitudeM: 870, walkHours: '8 hrs drive', distance: '160 km', meals: 'L · D', lodging: 'Riverside Teahouse', terrain: 'River canyon jeep drive', isAcclimatization: false, isHighlight: false, x: 96, y: 356, details: 'Overland private jeep drive past Arughat and Soti Khola into the terraced lower Budhi Gandaki valley at Machha Khola.' },
        { shortName: 'Jagat', altitudeM: 1340, walkHours: '6 – 7 hrs', distance: '22 km', meals: 'B · L · D', lodging: 'Flagstone Village Lodge', terrain: 'Hot springs, cantilevered trail & river bridges', isAcclimatization: false, isHighlight: false, x: 192, y: 318, details: 'Walk via Tatopani’s thermal spout and cross high suspension spans up to Jagat where our restricted permits are stamped.' },
        { shortName: 'Lokpa', altitudeM: 2240, walkHours: '5.5 hrs', distance: '13 km', meals: 'B · L · D', lodging: 'Quiet Cliff Homestay', terrain: 'Pine forest fork leaving Manaslu corridor', isAcclimatization: false, isHighlight: false, x: 298, y: 274, details: 'Turn east across the roaring Shiar Khola below Philim and ascend stone trails through pine canopy into Lokpa—the true hidden gateway to Tsum.' },
        { shortName: 'Chumling', altitudeM: 2386, walkHours: '5 hrs', distance: '11 km', meals: 'B · L · D', lodging: 'Family Homestay / Lodge', terrain: 'Narrow canyon traverse & steep village steps', isAcclimatization: false, isHighlight: false, x: 404, y: 242, details: 'Thread cliff-carved ledges above wild rivers until terraced wheat fields and whitewashed stone roofs reveal Lower Tsum’s serene Chumling village.' },
        { shortName: 'Chhkampar', altitudeM: 3030, walkHours: '5.5 hrs', distance: '12 km', meals: 'B · L · D', lodging: 'Traditional Stone Lodge', terrain: 'Open valley floor beneath Ganesh Himal', isAcclimatization: false, isHighlight: false, x: 525, y: 195, details: 'Climb past pine waterfalls and through Rainjam into wide, sunny Upper Tsum at Chhkampar—framed directly across from massive snow walls of Ganesh Himal.' },
        { shortName: 'Chhkampar Explore', altitudeM: 3030, maxAltitudeM: 3320, walkHours: '4 hrs', distance: '8 km', meals: 'B · L · D', lodging: 'Traditional Stone Lodge', terrain: 'Village farm paths & Piren Phu cave', isAcclimatization: true, isHighlight: false, x: 590, y: 158, details: 'Walk across the river to Rachen Nunnery and Milarepa’s sacred meditation cave (Piren Phu), witnessing traditional Tibetan hospitality untouched by roads.' },
        { shortName: 'Mu Gompa', altitudeM: 3700, walkHours: '6 hrs', distance: '14 km', meals: 'B · L · D', lodging: 'Simple Monastic Guesthouse', terrain: 'Stone mani walls, Nile village & high pastures', isAcclimatization: false, isHighlight: true, x: 755, y: 108, details: 'Follow mile-long stone mani walls through Lar and Nile—the northernmost farming settlements—ascending smoothly into high plateau pastures at Mu Gompa (3,700m).' },
        { shortName: 'Mu Gompa Explore', altitudeM: 3700, maxAltitudeM: 4000, walkHours: '4 hrs', distance: '7 km', meals: 'B · L · D', lodging: 'Simple Monastic Guesthouse', terrain: 'Optional hike toward Kalung / Tibetan border ridge', isAcclimatization: true, isHighlight: true, x: 830, y: 88, details: 'Sit with resident monks during morning prayers, explore Dhephu Doma Nunnery, and stroll up toward high yak grazing ridges facing the Tibetan border passes.' },
        { shortName: 'Chhkampar (Return)', altitudeM: 3030, walkHours: '5 hrs', distance: '14 km', meals: 'B · L · D', lodging: 'Traditional Stone Lodge', terrain: 'Gradual descent along river flats', isAcclimatization: false, isHighlight: false, x: 642, y: 188, details: 'Retrace gently past Nile and Lamagaon—stopping at small family tea kitchens—back into broad Chhkampar.' },
        { shortName: 'Chumling (Return)', altitudeM: 2386, walkHours: '4.5 hrs', distance: '12 km', meals: 'B · L · D', lodging: 'Family Homestay / Lodge', terrain: 'Descending forest terraces', isAcclimatization: false, isHighlight: false, x: 480, y: 248, details: 'Enjoy crisp morning light across Ganesh Himal before stepping back down to Chumling’s quiet monasteries.' },
        { shortName: 'Lokpa (Return)', altitudeM: 2240, walkHours: '4 hrs', distance: '11 km', meals: 'B · L · D', lodging: 'Quiet Cliff Homestay', terrain: 'Canyon crossing & pine ridge', isAcclimatization: false, isHighlight: false, x: 356, y: 288, details: 'Cross the deep river gorge back toward Lokpa as pine aroma warms beneath clear afternoon skies.' },
        { shortName: 'Jagat (Return)', altitudeM: 1340, walkHours: '5 hrs', distance: '13 km', meals: 'B · L · D', lodging: 'Flagstone Village Lodge', terrain: 'Steep drop back to Budhi Gandaki', isAcclimatization: false, isHighlight: false, x: 256, y: 325, details: 'Rejoin the main Budhi Gandaki corridor below Philim and spend a warm evening back in Jagat.' },
        { shortName: 'Machha Khola (End)', altitudeM: 870, walkHours: '5.5 hrs', distance: '22 km', meals: 'B · L · D', lodging: 'Riverside Teahouse', terrain: 'Cantilevered trail & hot springs', isAcclimatization: false, isHighlight: false, x: 162, y: 352, details: 'Complete your walking stages beside Tatopani’s soothing mineral springs and reach Machha Khola for a farewell crew dinner.' },
        { shortName: 'Kathmandu Return', altitudeM: 1400, walkHours: '8 hrs drive', distance: '160 km', meals: 'B · L', lodging: 'Boutique Hotel, KTM', terrain: 'Private jeep transfer back to city', isAcclimatization: false, isHighlight: false, x: 86, y: 368, details: 'Relax on the private vehicle return along the Trishuli River back to Kathmandu.' },
        { shortName: 'Departure', altitudeM: 1400, walkHours: 'Airport Drop-off', distance: 'Transfer', meals: 'B', lodging: 'End of Services', terrain: 'City transfer', isAcclimatization: false, isHighlight: false, x: 68, y: 374, details: 'Scheduled drop-off at Kathmandu International Airport ahead of your flight.' },
      ],
    },
    faqs: [
      { category: 'Cultural Etiquette', q: 'What makes Tsum Valley different culturally from Everest or Annapurna?', a: 'Tsum ("Tsombo", meaning vivid) has practiced strict non-violence (Shagya) for over a century—no animal slaughter, honey hunting, or wood burning is allowed, leaving wildlife confident and Tibetan monastic customs remarkably intact.' },
      { category: 'Accommodation', q: 'Are teahouses comfortable in Tsum Valley?', a: 'Lower villages like Chumling and Chhkampar have clean family homestays and lodges; Mu Gompa’s simple monastic guesthouse has basic rooms and shared dining with stone-heated warmth. Pack a -10°C sleeping bag.' },
      { category: 'Solo Travelers', q: 'Can solo trekkers book Tsum Valley?', a: 'Like Manaslu, the Restricted Permit requires at least 2 foreign trekkers. Solo hikers join our small group departures effortlessly without extra solo permit penalties.' },
      { category: 'Altitude & Difficulty', q: 'Is Tsum Valley suitable if I don’t want a 5,000m snow pass?', a: 'Yes! You experience deep wilderness and Tibetan monasteries peaking calmly at 3,700m (Mu Gompa) with zero freezing 4 AM pass crossings.' },
      { category: 'Connectivity', q: 'Is there mobile signal or Wi-Fi up to Mu Gompa?', a: 'NTC mobile signal works intermittently near Chhkampar, and limited Wi-Fi exists in larger homestays, though many guests love Tsum precisely for a restful digital detox.' },
      { category: 'Combining', q: 'Can we join Tsum Valley and Manaslu Circuit into one trek?', a: 'Yes—20 to 21 days covers both valleys smoothly.' },
    ],
    reviewSummary: {
      rating: 4.9,
      totalCount: 22,
      breakdown: [
        { label: 'Guides & Safety', score: 5.0 },
        { label: 'Route & Pacing', score: 4.9 },
        { label: 'Homestays & Meals', score: 4.8 },
        { label: 'Cultural Depth', score: 5.0 },
      ],
    },
    reviews: [
      { id: 'tsum-r1', name: 'Beatrice Holm', country: 'Norway', date: 'October 2026', tripType: 'Private 2-Person Trek', rating: 5, title: 'Stepping straight into a peaceful Tibetan sanctuary', body: 'We walked entire mornings without meeting another foreign trekker. Sitting with nuns at Rachen Gompa while buckwheat turned red outside was profoundly moving.' },
      { id: 'tsum-r2', name: 'Kenji Watanabe', country: 'Japan', date: 'April 2026', tripType: 'Small Group · 4 guests', rating: 5, title: 'All the remote drama without extreme 5,400m exhaustion', body: 'I wanted real Himalayan isolation at 3,700m rather than fighting frostbite at 5,500m. Our guide Karma grew up near Gorkha and knew every family personally.' },
      { id: 'tsum-r3', name: 'Miriam Strauss', country: 'Austria', date: 'November 2025', tripType: 'Solo Joined Small Group', rating: 4.9, title: 'Honest logistics & effortless restricted permit matching', body: 'Shangrilla Eco Trek paired me cleanly with three lovely trekkers. Simple homestay dinners around the wood stove beat five-star hotels any day.' },
      { id: 'tsum-r4', name: 'Peter & Anne Vance', country: 'Australia', date: 'October 2025', tripType: 'Private Couple Trek', rating: 5, title: 'Fresh buckwheat pancakes and respectful cultural guidance', body: 'Knowing local etiquette before stepping into Milarepa’s cave and Mu Gompa made us feel welcomed rather than intrusive.' },
    ],
  },

  'upper-mustang': {
    quickStats: {
      groupSize: '2 – 8 Trekkers (Min. 2 for RAP Permit)',
      startEnd: 'Kathmandu / Pokhara → Jomsom',
      tripGrade: 'Moderate to Challenging · High Arid Plateau',
      walkAverage: '5 – 6.5 hrs / day (~142 km walking)',
      guideRatio: '1 Restricted-Licensed Leader + Porter/2 guests',
    },
    seasonProfile: 'mustang',
    departures: [
      { id: 'mus-1', season: 'Summer 2026', startDate: '2026-07-12', endDate: '2026-07-26', status: 'Guaranteed', spotsLeft: 3, price: '$1,899', groupSize: '5 / 8 booked' },
      { id: 'mus-2', season: 'Summer 2026', startDate: '2026-08-09', endDate: '2026-08-23', status: 'Available', spotsLeft: 5, price: '$1,899', groupSize: '3 / 8 booked' },
      { id: 'mus-3', season: 'Autumn 2026', startDate: '2026-09-20', endDate: '2026-10-04', status: 'Guaranteed', spotsLeft: 4, price: '$1,899', groupSize: '4 / 8 booked' },
      { id: 'mus-4', season: 'Autumn 2026', startDate: '2026-10-15', endDate: '2026-10-29', status: 'Filling Fast', spotsLeft: 2, price: '$1,899', groupSize: '6 / 8 booked' },
      { id: 'mus-5', season: 'Spring 2027', startDate: '2027-05-06', endDate: '2027-05-20', status: 'Guaranteed', spotsLeft: 3, price: '$1,899', groupSize: '5 / 8 booked' },
    ],
    gallery: [
      { src: '/images/mustang.jpg', alt: 'Ochre eroded canyons and whitewashed adobe monastery of Lo Manthang', caption: 'Ancient Tibetan mud-brick shrines and sky caves glowing ochre in Upper Mustang.', location: 'Lo Manthang · 3,810m', tag: 'Former Kingdom' },
      { src: '/images/home/mustang-cliffs.jpg', alt: 'Red fluted canyon walls above Drakmar and Dhakmar cliffs', caption: 'Wind-sculpted crimson organ-pipe cliffs above Drakmar where Guru Rinpoche legend lives.', location: 'Drakmar Red Cliffs · 3,820m', tag: 'Geological Wonder' },
      { src: '/images/home/monastery.jpg', alt: 'Historic red Tibetan monastery inside fortified walls', caption: '15th-century Thubchen and Jampa monasteries holding vivid sacred mandalas in Lo Manthang.', location: 'Lo Manthang · 3,810m', tag: 'Monastic Art' },
      { src: '/images/cultural.jpg', alt: 'Stacked prayer stones and fluttering prayer flags across dry pass', caption: 'Windswept ridges overlooking Nilgiri North and the Tibetan Mustang plateau.', location: 'Syangboche & Nyi La · 4,010m', tag: 'Rain Shadow' },
      { src: '/images/home/yaks.jpg', alt: 'Horse and pack mule train crossing dry sandy canyon bed', caption: 'Traditional mustard and barley fields irrigated along emerald oasis streams inside desert rock.', location: 'Tsarang Oasis · 3,560m', tag: 'Trans-Himalaya' },
      { src: '/images/home/teahouse.jpg', alt: 'Timber-beamed Mustafa lodge courtyard with warm tea', caption: 'Sun-warmed courtyard lodges built in traditional Loba stone and packed-earth style.', location: 'Ghami Courtyard · 3,520m', tag: 'Loba Architecture' },
    ],
    video: { src: '/hero_trek.mp4', poster: '/images/mustang.jpg', title: 'The Last Forbidden Kingdom', subtitle: 'Red desert canyons, cave monasteries, and rain-shadow trails up to Lo Manthang.', duration: '0:42' },
    permitsList: [
      { name: 'Upper Mustang Restricted Area Permit (RAP)', note: 'Special immigration permit ($500 for first 10 days + $50/day after); minimum 2 trekkers + licensed guide.' },
      { name: 'Annapurna Conservation Area Permit (ACAP)', note: 'Validates entry through Kagbeni north into the protected Mustang rain-shadow zone.' },
    ],
    routeMap: {
      subtitle: 'Kagbeni → Chele → Ghami → Tsarang → Lo Manthang → Drakmar Loop',
      totalDistanceKm: '142 km walking',
      highestSleepM: 3820,
      highestPointM: 4230,
      compassNote: 'Upper Kali Gandaki · Tibetan Borderland',
      riverPath: 'M 215 340 Q 430 280 570 215 T 795 110',
      peaks: [
        { name: 'Nilgiri North', elevation: '7,061m', x: 185, y: 245 },
        { name: 'Dhaulagiri I', elevation: '8,167m', x: 112, y: 298 },
        { name: 'Bhrikuti Sail', elevation: '6,364m', x: 825, y: 220 },
        { name: 'Mustang Border Pass', elevation: '4,660m', x: 842, y: 84 },
      ],
      days: [
        { shortName: 'Kathmandu', altitudeM: 1400, walkHours: 'Arrival + RAP Briefing', distance: 'Airport Transfer', meals: 'Welcome Tea', lodging: 'Boutique Hotel, KTM', terrain: 'Permit verification & briefing', isAcclimatization: false, isHighlight: false, x: 68, y: 360, details: 'Airport welcome, hotel transfer, and rapid processing of original passports for your Upper Mustang Restricted Area Permit.' },
        { shortName: 'Pokhara', altitudeM: 820, walkHours: '25 min flight / 6.5 hrs drive', distance: '200 km', meals: 'B', lodging: 'Lakeside Hotel, Pokhara', terrain: 'Lake transfer & morning flight prep', isAcclimatization: false, isHighlight: false, x: 132, y: 344, details: 'Travel west to lakeside Pokhara for Jomsom mountain-flight preparation or jeep staging.' },
        { shortName: 'Jomsom → Kagbeni', altitudeM: 2810, walkHours: '20 min flight + 3 hrs walk', distance: '10 km', meals: 'B · L · D', lodging: 'Stone Alleyway Lodge', terrain: 'Windy dry river flats & green orchard oasis', isAcclimatization: false, isHighlight: false, x: 215, y: 310, details: 'Short thrilling morning flight between Dhaulagiri and Annapurna straight into Jomsom, then walk up the windy Kali Gandaki bed into medieval mud-walled Kagbeni.' },
        { shortName: 'Chele', altitudeM: 3050, walkHours: '6 hrs', distance: '15.5 km', meals: 'B · L · D', lodging: 'Terraced Canyon Lodge', terrain: 'Cliffside canyon climb & red rock ledges', isAcclimatization: false, isHighlight: false, x: 318, y: 274, details: 'Have restricted permits stamped at Kagbeni police post, climb high over canyon ribs past Tangbe’s chortens and Chhusang’s red cliffs to Chele.' },
        { shortName: 'Syangboche', altitudeM: 3800, walkHours: '6.5 hrs', distance: '15 km', meals: 'B · L · D', lodging: 'Pass-Side Teahouse', terrain: 'Taklam La (3,624m) & Samar canyon trails', isAcclimatization: false, isHighlight: false, x: 430, y: 238, details: 'Cross Taklam La and Dajori La passes via lovely Samar village, tucking into canyon footpaths past Chungsi Rangjung sacred stalactite cave.' },
        { shortName: 'Ghami', altitudeM: 3520, walkHours: '5.5 hrs', distance: '13.5 km', meals: 'B · L · D', lodging: 'Village Courtyard Lodge', terrain: 'Nyi La (4,010m) ridge & ochre valleys', isAcclimatization: false, isHighlight: false, x: 545, y: 196, details: 'Crest windy Nyi La (4,010m) opening a huge panoramic horizon across Mustang’s badlands before descending to green barley fields at Ghami.' },
        { shortName: 'Tsarang', altitudeM: 3560, walkHours: '4 hrs', distance: '11 km', meals: 'B · L · D', lodging: 'Historic Oasis Lodge', terrain: 'Longest mani wall & Charang La (3,870m)', isAcclimatization: false, isHighlight: false, x: 656, y: 156, details: 'Walk past Nepal’s longest painted stone mani wall, cross a steel canyon bridge, and climb to Tsarang to explore its hilltop five-story palace and red monastery.' },
        { shortName: 'Lo Manthang', altitudeM: 3810, walkHours: '4 – 5 hrs', distance: '12 km', meals: 'B · L · D', lodging: 'Heritage Walled-City Inn', terrain: 'Lo La pass (3,950m) sudden city reveal', isAcclimatization: false, isHighlight: true, x: 778, y: 112, details: 'Crest windy Lo La (3,950m) for your iconic first view of the whitewashed, fortified walled capital of Lo Manthang glowing across a green plateau.' },
        { shortName: 'Lo Manthang Caves', altitudeM: 3810, maxAltitudeM: 4230, walkHours: '5 hrs exploration', distance: 'Chhoser Caves', meals: 'B · L · D', lodging: 'Heritage Walled-City Inn', terrain: 'Sky caves of Jhong & medieval gompas', isAcclimatization: false, isHighlight: true, x: 838, y: 88, details: 'Dedicated exploration day: enter the 5-story cliffside sky caves of Chhoser (Jhong Cave), then explore ancient Jampa, Thubchen, and Chode monasteries inside the old city walls.' },
        { shortName: 'Drakmar (Lo Gekar)', altitudeM: 3820, maxAltitudeM: 4280, walkHours: '6.5 hrs', distance: '18 km', meals: 'B · L · D', lodging: 'Red Cliff Teahouse', terrain: 'Marang La (4,230m) & Ghar Gompa bypass', isAcclimatization: false, isHighlight: true, x: 718, y: 175, details: 'Walk our peaceful pedestrian western loop crossing Marang La (4,230m) to Lo Gekar (8th-century Ghar Gompa—older than Samye in Tibet!) beneath Drakmar’s flaming crimson cliffs.' },
        { shortName: 'Ghami (Return)', altitudeM: 3520, walkHours: '4 hrs', distance: '11 km', meals: 'B · L · D', lodging: 'Village Courtyard Lodge', terrain: 'Crimson ridge path & valley chortens', isAcclimatization: false, isHighlight: false, x: 604, y: 222, details: 'Stroll beneath weathered ochre ridges and traditional barley terraces back down into friendly Ghami.' },
        { shortName: 'Chuksang', altitudeM: 2980, walkHours: '6 hrs', distance: '18 km', meals: 'B · L · D', lodging: 'Canyon Oasis Lodge', terrain: 'High desert shortcut via Tetang / Samar', isAcclimatization: false, isHighlight: false, x: 465, y: 268, details: 'Descend along peaceful old caravan paths avoiding vehicle tracks where possible back toward Narsing Khola at Chuksang.' },
        { shortName: 'Jomsom (Return)', altitudeM: 2720, walkHours: '6 hrs', distance: '19 km', meals: 'B · L · D', lodging: 'Mountain Lodge, Jomsom', terrain: 'Kagbeni exit & Kali Gandaki riverbed', isAcclimatization: false, isHighlight: false, x: 306, y: 318, details: 'Step back across the restricted gate at Kagbeni into Jomsom, toasting completion of Upper Mustang with locally fermented Mustang apple brandy or fresh juice.' },
        { shortName: 'Pokhara', altitudeM: 820, walkHours: '20 min flight / jeep', distance: 'Pokhara Transfer', meals: 'B', lodging: 'Lakeside Hotel, Pokhara', terrain: 'Early mountain flight or canyon road', isAcclimatization: false, isHighlight: false, x: 185, y: 354, details: 'Fly south between Nilgiri and Dhaulagiri back into warm Pokhara, trading desert dust for Phewa Lake sunsets.' },
        { shortName: 'Departure / KTM', altitudeM: 1400, walkHours: 'Flight + Airport Transfer', distance: 'Transfer', meals: 'B', lodging: 'End of Services', terrain: 'Domestic + international link', isAcclimatization: false, isHighlight: false, x: 84, y: 372, details: 'Short flight back to Kathmandu connecting cleanly to your international flight or an optional Chitwan/Kathmandu extension.' },
      ],
    },
    faqs: [
      { category: 'Monsoon Prime', q: 'Can I really trek Upper Mustang comfortably during June, July, and August?', a: 'Yes! Upper Mustang lies behind the massive rain-shadow walls of Annapurna and Dhaulagiri. While Pokhara and Kathmandu see heavy monsoon rains, Mustang receives sparse desert showers and warm canyon sunshine.' },
      { category: 'Restricted Fee', q: 'Why does Upper Mustang cost more than Everest or Annapurna?', a: 'Nepal’s government mandates a $500 USD per person Restricted Area Permit fee (for the first 10 days, plus $50/day after) strictly to preserve Mustang’s fragile medieval caves, monasteries, and Loba culture.' },
      { category: 'Walking vs Jeep Road', q: 'Will we be walking on dusty jeep tracks to Lo Manthang?', a: 'We specifically link the eastern ridge routes and the western Lo Gekar–Drakmar–Tsarang canyon trails so over 80% of your walking stays off the motor road on serene ancient caravan footpaths.' },
      { category: 'Festivals', q: 'When is the famous Tiji Festival in Lo Manthang?', a: 'Tiji happens annually in mid-May (dates shift based on the Tibetan lunar calendar). We organize small-group departures aligned to Tiji—book 6+ months ahead as walled-city lodges sell out early.' },
      { category: 'Wind & Sun', q: 'What is unique about packing for Upper Mustang?', a: 'A wind-tight buff or bandana, UV400 sunglasses, and SPF 50 sunblock are indispensable: canyon winds funnel strongly upward after midday and high desert UV reflects brightly off dry sand.' },
      { category: 'Flight Backup', q: 'What happens if wind or cloud cancels the Pokhara–Jomsom morning flight?', a: 'Because Pokhara–Jomsom connects by a dramatic but reliable highway now as well, our private 4WD jeep transfer gets you safely to Jomsom or back to Pokhara the very same day without stranding your schedule.' },
    ],
    reviewSummary: {
      rating: 4.9,
      totalCount: 29,
      breakdown: [
        { label: 'Guides & Safety', score: 5.0 },
        { label: 'Route & Pacing', score: 4.9 },
        { label: 'Lodges & Meals', score: 4.8 },
        { label: 'Cultural Depth', score: 5.0 },
      ],
    },
    reviews: [
      { id: 'mus-r1', name: 'Dr. Catherine Patel', country: 'United Kingdom', date: 'July 2026', tripType: 'Private 2-Person Trek', rating: 5, title: 'Dry canyon sunshine in mid-July while Pokhara poured', body: 'Going in July was genius—hardly another trekker inside Lo Manthang, red canyons glowing under blue skies, and Shangrilla Eco Trek kept us completely off the dirt road via Ghar Gompa and Chhoser.' },
      { id: 'mus-r2', name: 'Tomasz Kowalski', country: 'Poland', date: 'May 2026', tripType: 'Tiji Festival Group · 6 guests', rating: 5, title: 'Tiji masked dances inside the old king’s courtyard', body: 'Everything about the $500 RAP permit felt seamless—original passports collected smoothly, authentic courtyard inns booked early, and front-row vantage for Tiji festival rituals.' },
      { id: 'mus-r3', name: 'Natalie & Paul Becker', country: 'USA', date: 'October 2025', tripType: 'Private Couple Trek', rating: 4.9, title: 'Backup jeep saved our connection when Jomsom clouds moved in', body: 'When morning fog delayed Jomsom flights on our return, Shangrilla Eco Trek immediately pivoted to a private 4WD down the Kali Gandaki gorge so we didn’t miss our international flight.' },
      { id: 'mus-r4', name: 'Soren Lindqvist', country: 'Sweden', date: 'September 2026', tripType: 'Small Group · 5 guests', rating: 5, title: 'Feels more like medieval Tibet than anywhere else in Nepal', body: 'Drakmar’s red fluted cliffs and 15th-century monastery murals completely blew us away.' },
    ],
  },
};

const REGION_FALLBACK_CONFIG = {
  Everest: {
    seasonProfile: 'khumbu',
    subtitlePrefix: 'Khumbu Valley',
    compassNote: 'Dudh Kosi & Imja Khola Corridor',
    riverPath: 'M 130 375 Q 260 315 390 245 T 795 108',
    peaks: [
      { name: 'Mt. Everest', elevation: '8,848.86m', x: 828, y: 66 },
      { name: 'Lhotse', elevation: '8,516m', x: 760, y: 92 },
      { name: 'Ama Dablam', elevation: '6,812m', x: 642, y: 298 },
      { name: 'Thamserku', elevation: '6,608m', x: 420, y: 344 },
    ],
    galleryPool: [
      { src: '/images/everest.jpg', alt: 'Khumbu high glacier moraine and soaring Himalayan peaks', caption: 'High glacial corridor leading beneath the icefalls and granite faces around Everest.', location: 'Upper Khumbu · 5,100m', tag: 'High Route' },
      { src: '/images/home/namche.jpg', alt: 'Namche Bazaar terraced amphitheatre village in the Khumbu', caption: 'Acclimatization rest morning overlooking the sunlit stone crescent of Namche Bazaar.', location: 'Namche Bazaar · 3,440m', tag: 'Sherpa Hub' },
      { src: '/images/home/bridge.jpg', alt: 'Prayer-flag draped suspension bridge crossing Dudh Kosi gorge', caption: 'Crossing high steel canyon bridges over turquoise glacial waters below Monjo.', location: 'Dudh Kosi Gorge · 2,920m', tag: 'Suspension Bridge' },
      { src: '/images/home/monastery.jpg', alt: 'Buddhist monastery rooftop framed by snowy Himalayan ridges', caption: 'Evening butter lamps and mountain silence at ancient Khumbu monasteries.', location: 'Tengboche · 3,867m', tag: 'Sacred Gompa' },
      { src: '/images/home/sunrise-viewpoint.jpg', alt: 'Dawn alpenglow breaking over Mount Everest ridge', caption: 'Early-morning light breaking across the world’s highest mountain horizon.', location: 'Khumbu Ridge Viewpoint', tag: 'Alpenglow' },
      { src: '/images/heli.jpg', alt: 'Mountain helicopter soaring beside jagged snowy peaks', caption: 'Scenic aerial support and swift mountain views overlooking glacier valleys.', location: 'Khumbu Aerial Corridor', tag: 'Mountain Aviation' },
    ],
  },
  Annapurna: {
    seasonProfile: 'annapurna',
    subtitlePrefix: 'Annapurna Massif',
    compassNote: 'Modi Khola & Marsyangdi Corridor',
    riverPath: 'M 145 365 Q 320 310 475 235 T 795 112',
    peaks: [
      { name: 'Annapurna I', elevation: '8,091m', x: 760, y: 72 },
      { name: 'Dhaulagiri I', elevation: '8,167m', x: 145, y: 195 },
      { name: 'Machhapuchhre', elevation: '6,993m', x: 836, y: 162 },
      { name: 'Annapurna South', elevation: '7,219m', x: 635, y: 84 },
    ],
    galleryPool: [
      { src: '/images/annapurna.jpg', alt: 'Terraced slate villages framed by snowy Annapurna peaks', caption: 'Stone staircases winding upward past millet terraces into Gurung highland settlements.', location: 'Annapurna Foothills · 1,940m', tag: 'Heritage' },
      { src: '/images/home/rhododendron.jpg', alt: 'Blooming red rhododendrons over mossy mountain steps', caption: 'Spring crimson blossoms canopying serene forest ridges above Pokhara.', location: 'Modi & Banthanti Woods · 2,600m', tag: 'Spring Bloom' },
      { src: '/images/home/sunrise-viewpoint.jpg', alt: 'Sunrise glowing over snowy Annapurna summits', caption: 'Warm morning glow striking Fishtail and Annapurna South at first light.', location: 'High Ridge Overlook', tag: 'Dawn Horizon' },
      { src: '/images/home/dalbhat.jpg', alt: 'Fresh Nepali dal bhat platter and spiced ginger tea', caption: 'Unlimited home-cooked dal bhat fueling big staircase days inside the sanctuary.', location: 'Village Lodge Kitchen', tag: 'Trail Fuel' },
      { src: '/images/home/prayer-flags-pass.jpg', alt: 'Prayer flags fluttering across wind-swept high mountain pass', caption: 'Marking high ridge and saddle summits overlooking trans-Himalayan canyons.', location: 'Alpine Pass Crest', tag: 'High Pass' },
      { src: '/images/heli.jpg', alt: 'Helicopter cruising above misty green mountain gorges', caption: 'Panoramic scenic views cutting smoothly back toward lakeside Pokhara.', location: 'Pokhara Aerial Link', tag: 'Fast Exit' },
    ],
  },
  Langtang: {
    seasonProfile: 'langtang',
    subtitlePrefix: 'Northern Himalayan Corridor',
    compassNote: 'Langtang Khola, Gosainkunda & Shivapuri',
    riverPath: 'M 145 352 Q 335 280 540 212 T 805 142',
    peaks: [
      { name: 'Langtang Lirung', elevation: '7,227m', x: 585, y: 78 },
      { name: 'Dorje Lakpa', elevation: '6,966m', x: 836, y: 120 },
      { name: 'Ganesh Himal', elevation: '7,422m', x: 312, y: 92 },
      { name: 'Yala Peak', elevation: '5,520m', x: 735, y: 288 },
    ],
    galleryPool: [
      { src: '/images/langtang.jpg', alt: 'Langtang Lirung glacier walls over Tamang yak pastures', caption: 'Broad glacial pasture flats tucked beneath towering walls north of Kathmandu.', location: 'Upper Langtang · 3,870m', tag: 'Glacier Valley' },
      { src: '/images/home/rhododendron.jpg', alt: 'Lush oak and rhododendron trail shading northern ridges', caption: 'Cool park trails accessible quickly by car from Kathmandu Valley.', location: 'Shivapuri & Lama Woods', tag: 'Forest Trail' },
      { src: '/images/home/monastery.jpg', alt: 'Stone monastery courtyard draped with Tibetan prayer flags', caption: 'Tamang and Yolmo mountain gompas welcoming trekkers along serene footpaths.', location: 'Kyanjin & Helambu', tag: 'Tamang Culture' },
      { src: '/images/home/prayer-flags-pass.jpg', alt: 'High mountain pass flags facing distant snowy crests', caption: 'Crossing high snow ridges linking Langtang Valley cleanly into Helambu.', location: 'High Northern Pass', tag: 'Alpine Pass' },
      { src: '/images/home/yaks.jpg', alt: 'Yaks grazing high-altitude pastures near cheese dairy', caption: 'High-meadow yak herds supplying traditional artisanal cheese in Kyanjin.', location: 'Kyanjin Pastures · 3,900m', tag: 'Pastoral Life' },
      { src: '/images/home/sunrise-viewpoint.jpg', alt: 'Crisp mountain sunrise spreading across endless snow horizons', caption: 'Clear dawn panoramas looking from Langtang all the way toward Everest.', location: 'Ridge Sunrise Viewpoint', tag: 'Sunrise Vista' },
    ],
  },
  Manaslu: {
    seasonProfile: 'manaslu',
    subtitlePrefix: 'Northern Gorkha Sanctuary',
    compassNote: 'Tsum Sanctuary & Budhi Gandaki Circuit',
    riverPath: 'M 145 360 Q 350 280 530 198 T 815 112',
    peaks: [
      { name: 'Mt. Manaslu', elevation: '8,163m', x: 530, y: 90 },
      { name: 'Ganesh I', elevation: '7,422m', x: 745, y: 292 },
      { name: 'Himalchuli', elevation: '7,893m', x: 642, y: 298 },
      { name: 'Himlung Himal', elevation: '7,126m', x: 268, y: 84 },
    ],
    galleryPool: [
      { src: '/images/manaslu.jpg', alt: 'Singletrack stone ridge facing snowy Mount Manaslu walls', caption: 'Walking serenely between Nubri barley terraces beneath the eighth-highest peak.', location: 'Samagaon Trail · 3,530m', tag: 'Main Circuit' },
      { src: '/images/home/monastery.jpg', alt: 'Timeless stone monastery in quiet Tsum Valley', caption: 'Ancient Tibetan Buddhist heritage preserved across Mu Gompa and Rachen.', location: 'Tsum Valley · 3,700m', tag: 'Sacred Valley' },
      { src: '/images/home/prayer-flags-pass.jpg', alt: 'Prayer flags flying atop icy Larkya La 5,106m saddle', caption: 'Crossing the prayer-flag-lined saddle of Larkya La into Marsyangdi Valley.', location: 'Larkya La · 5,106m', tag: '5,106m Pass' },
      { src: '/images/home/bridge.jpg', alt: 'High steel gorge bridge above roaring Budhi Gandaki', caption: 'Hanging walkways spanning dramatic canyon cliffs between Jagat and Deng.', location: 'Budhi Gandaki Gorge', tag: 'Gorge Span' },
      { src: '/images/home/yaks.jpg', alt: 'Mule supply caravan winding along narrow cliff path', caption: 'Traditional pack caravans threading quiet northern trade settlements.', location: 'Samdo & Nile', tag: 'Trade Trail' },
      { src: '/images/home/teahouse.jpg', alt: 'Warm wood-stove family kitchen welcoming hikers', caption: 'Hot Tibetan tea and family hospitality inside simple stone homestays.', location: 'Chhkampar Homestay', tag: 'Local Warmth' },
    ],
  },
  Dhaulagiri: {
    seasonProfile: 'dhaulagiri',
    subtitlePrefix: 'Myagdi Khola → Chhonbardan Glacier → Hidden Valley',
    compassNote: 'Circumnavigating Dhaulagiri I (8,167m)',
    riverPath: 'M 135 368 Q 315 290 480 208 Q 670 155 825 275',
    peaks: [
      { name: 'Dhaulagiri I', elevation: '8,167m', x: 520, y: 120 },
      { name: 'Tukuche Peak', elevation: '6,920m', x: 660, y: 145 },
      { name: 'Sita Chuchura', elevation: '6,611m', x: 430, y: 84 },
      { name: 'Gurja Himal', elevation: '7,193m', x: 245, y: 112 },
    ],
    galleryPool: [
      { src: '/images/home/prayer-flags-pass.jpg', alt: 'High snowy French Pass summit flags facing Dhaulagiri', caption: 'Standing atop snowy French Pass (5,360m) looking into pristine Hidden Valley.', location: 'French Pass · 5,360m', tag: 'High Pass' },
      { src: '/images/home/acclimatize.jpg', alt: 'Trekkers crossing stark boulder glacier moraine corridor', caption: 'Navigating the dramatic Chhonbardan Glacier up toward Dhaulagiri Base Camp.', location: 'Glacier Camp · 4,740m', tag: 'Glacier Camp' },
      { src: '/images/home/sunrise-viewpoint.jpg', alt: 'First dawn light warming colossal Himalayan ice walls', caption: 'Pre-dawn frost melting across sheer 4,000m cliffs above Italian Base Camp.', location: 'Italian Base Camp · 3,660m', tag: 'Base Camp' },
      { src: '/images/home/rhododendron.jpg', alt: 'Lush green lower forest trail climbing out of Myagdi valley', caption: 'Dense lower woods along the uninhabited Myagdi Khola approach.', location: 'Dobang Forest · 2,520m', tag: 'Wilderness' },
      { src: '/images/home/yaks.jpg', alt: 'Pack animals carrying expedition tents along narrow mountain track', caption: 'Full porter and kitchen caravan provisioning multi-night glacier camps.', location: 'Expedition Trail', tag: 'Camp Logistics' },
      { src: '/images/home/mustang-cliffs.jpg', alt: 'Arid descent down toward Kali Gandaki apple valley', caption: 'Dramatic dry canyon drop over Dhampus Pass down into traditional Marpha.', location: 'Marpha Exit · 2,670m', tag: 'Finish' },
    ],
  },
  Dolpo: {
    seasonProfile: 'dolpo',
    subtitlePrefix: 'Shey Phoksundo → Kang La → Shey Gompa → Dho Tarap',
    compassNote: 'Trans-Himalayan Bon-Po Sanctuary',
    riverPath: 'M 140 362 Q 335 280 515 202 Q 690 148 830 220',
    peaks: [
      { name: 'Kanjiroba Himal', elevation: '6,883m', x: 325, y: 105 },
      { name: 'Crystal Mountain', elevation: '5,720m', x: 642, y: 92 },
      { name: 'Dhaulagiri I', elevation: '8,167m', x: 785, y: 312 },
      { name: 'Kagmara Lekh', elevation: '5,960m', x: 215, y: 235 },
    ],
    galleryPool: [
      { src: '/images/home/mustang-cliffs.jpg', alt: 'Eroded ochre canyons across arid Trans-Himalayan Dolpo plateau', caption: 'High arid plateau trails sheltered dry behind Dhaulagiri’s monsoon barrier.', location: 'Upper Dolpo · 4,150m', tag: 'Rain Shadow' },
      { src: '/images/home/monastery.jpg', alt: 'Timeless Bon-Po cliff monastery beside sacred mountain lake', caption: 'Ancient Tibetan murals and chanting preserved beside sapphire Phoksundo waters.', location: 'Shey & Ringmo Gompa', tag: 'Bon-Po Heritage' },
      { src: '/images/home/prayer-flags-pass.jpg', alt: 'Stone chortens and windblown flags on Kang La 5,350m pass', caption: 'Cresting Kang La (5,350m) descending straight toward sacred Crystal Mountain.', location: 'Kang La Pass · 5,350m', tag: 'Caravan Pass' },
      { src: '/images/home/yaks.jpg', alt: 'Yak caravan threading Saldang high nomad plateau', caption: 'Traditional yak caravans carrying supplies along Saldang Tibetan border tracks.', location: 'Saldang · 3,770m', tag: 'Salt Route' },
      { src: '/images/home/acclimatize.jpg', alt: 'High stony moraine trail beneath boundless blue plateau skies', caption: 'Summer monsoon sunshine opening Jeng La and Numa La completely snow-free.', location: 'Jeng La Trail · 5,090m', tag: 'Summer Prime' },
      { src: '/images/home/teahouse.jpg', alt: 'Simple Tibetan stone home hosting travelers over hot butter tea', caption: 'Warm village hospitality inside fortified stone homes across Dho Tarap.', location: 'Dho Tarap · 3,944m', tag: 'Nomad Village' },
    ],
  },
  Kanchenjunga: {
    seasonProfile: 'kanchenjunga',
    subtitlePrefix: 'Tamor Gorge → Ghunsa → Pangpema (5,143m) → Oktang',
    compassNote: 'Far-Eastern Sikkim Frontier Circuit',
    riverPath: 'M 135 365 Q 320 295 520 212 Q 705 142 820 245',
    peaks: [
      { name: 'Kanchenjunga Main', elevation: '8,586m', x: 785, y: 74 },
      { name: 'Mt. Jannu (Kumbhakarna)', elevation: '7,710m', x: 540, y: 112 },
      { name: 'Kabru North', elevation: '7,338m', x: 836, y: 196 },
      { name: 'Rathong', elevation: '6,679m', x: 715, y: 298 },
    ],
    galleryPool: [
      { src: '/images/home/acclimatize.jpg', alt: 'Glacier moraine ridge facing massive snow peak walls', caption: 'Walking beneath Kanchenjunga’s soaring 8,586m walls toward North Base Camp.', location: 'Pangpema · 5,143m', tag: 'North Base Camp' },
      { src: '/images/home/rhododendron.jpg', alt: 'Lush magnolia and rhododendron canopy in eastern Nepal', caption: 'Fragrant mossy temperate forests rising through Gyabla and Amjilosa.', location: 'Ghunsa Forest · 2,730m', tag: 'Eastern Flora' },
      { src: '/images/home/prayer-flags-pass.jpg', alt: 'High ridge pass flags connecting north and south base camps', caption: 'Crossing wild Sele Le high passes gazing east toward Makalu and Sikkim.', location: 'Sele Le Passes · 4,480m', tag: 'High Passes' },
      { src: '/images/home/bridge.jpg', alt: 'Footbridge crossing roaring glacial eastern Tamor river', caption: 'Wooden bridges spanning clear glacial cascades below Jannu’s sheer North Face.', location: 'Ghunsa Khola · 3,427m', tag: 'Gorge Trail' },
      { src: '/images/home/sunrise-viewpoint.jpg', alt: 'Golden light striking Kanchenjunga ice ridges at dawn', caption: 'Clear October light glowing over the South Glacier viewpoint from Oktang.', location: 'Oktang · 4,730m', tag: 'South Viewpoint' },
      { src: '/images/home/dalbhat.jpg', alt: 'Steaming rural farm meal cooked in remote village kitchen', caption: 'Warm village hospitality from Rai, Limbu, and Sherpa households along the route.', location: 'Yamphudin Homestay', tag: 'Village Stays' },
    ],
  },
};

const addDaysIso = (isoStr, offsetDays) => {
  const d = new Date(`${isoStr}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + offsetDays);
  return d.toISOString().slice(0, 10);
};

const parseAltitudeM = (altStr) => {
  const numeric = parseInt(String(altStr || '').replace(/[^\d]/g, ''), 10);
  return Number.isFinite(numeric) && numeric > 500 ? numeric : 3800;
};

const buildDynamicPermits = (trek) => {
  const list = [];
  const p = String(trek.permits || '');
  if (/Island Peak|NMA/i.test(p)) {
    list.push({ name: 'Nepal Mountaineering Association (NMA) Climbing Permit', note: 'Required seasonal alpine summit permit for Island Peak (Imja Tse 6,189m).' });
  }
  if (/Nar Phu/i.test(p)) {
    list.push({ name: 'Nar Phu Restricted Area Permit (RAP)', note: 'Special immigration entry permit arranged ahead of arrival using original passports.' });
  }
  if (/Dolpo/i.test(p)) {
    list.push({ name: 'Upper & Lower Dolpo Restricted Area Permits', note: 'Mandatory special conservation and immigration permits ($500 base + regional fees).' });
  }
  if (/Kanchenjunga/i.test(p)) {
    list.push({ name: 'Kanchenjunga Restricted Area Permit & KCAP', note: 'Dual restricted-border and conservation permits issued for minimum 2 trekkers + guide.' });
  }
  if (/Manaslu|Tsum/i.test(p)) {
    list.push({ name: 'Manaslu & Tsum Valley Restricted Permits (RAP + MCAP)', note: 'Immigration restricted-area documentation arranged seamlessly in Kathmandu.' });
  }
  if (/Sagarmatha/i.test(p)) {
    list.push({ name: 'Sagarmatha National Park & Khumbu Rural Permit', note: 'Mandatory entry and conservation coverage validated at Lukla and Monjo.' });
  }
  if (/ACAP|Annapurna/i.test(p)) {
    list.push({ name: 'Annapurna Conservation Area Permit (ACAP)', note: 'Funds trail upkeep and biodiversity conservation across all Annapurna corridors.' });
  }
  if (/Langtang/i.test(p)) {
    list.push({ name: 'Langtang National Park Entry Permit', note: 'National park conservation pass verified along the northern road checkpoint.' });
  }
  if (/Shivapuri/i.test(p)) {
    list.push({ name: 'Shivapuri Nagarjun National Park Permit', note: 'Day/multi-day watershed forest conservation entry issued at Sundarijal gate.' });
  }
  if (/Chitwan/i.test(p)) {
    list.push({ name: 'Chitwan National Park & Heritage Site Permits', note: 'Full conservation safari entry inside UNESCO lowland wildlife wetlands.' });
  }
  if (/TIMS/i.test(p) || list.length === 0) {
    list.push({ name: 'TIMS Safety Registration & Local Trail Permits', note: 'Official digital trekker registry managed cleanly by Shangrilla Eco Trek before departure.' });
  }
  return list.slice(0, 3);
};

const buildDynamicTrekDetail = (trek) => {
  const cfg = REGION_FALLBACK_CONFIG[trek.region] || REGION_FALLBACK_CONFIG.Everest;
  const durationDays = Math.max(4, parseInt(trek.duration, 10) || trek.itinerary.length);
  const peakAltM = parseAltitudeM(trek.altitude);
  const isHeli = /heli/i.test(trek.id) || /helicopter/i.test(trek.transport);
  const isPeakClimb = /island-peak/i.test(trek.id);
  const isCamping = /dhaulagiri|upper-dolpo|ganja-la/i.test(trek.id);
  const isFestival = /mani-rimdu/i.test(trek.id);

  // Build synthetic realistic route coordinates & elevation profile for exact itinerary length
  const n = trek.itinerary.length;
  const peakIndex = Math.max(1, Math.min(n - 2, Math.round(n * (isHeli ? 0.8 : 0.56))));

  const days = trek.itinerary.map(([rawTitle, rawDesc], idx) => {
    const titleLower = rawTitle.toLowerCase();
    const isFirstOrLast = idx === 0 || idx === n - 1;
    const isAcclimatization = /acclim|rest|explore|festival|training|kora|buffer/i.test(titleLower);
    const isHighlight =
      idx === peakIndex ||
      /base camp|summit|pass|kala patthar|gokyo ri|tserko ri|poon hill|tilicho|phoksundo|shey gompa|oktang|pangpema|heli/i.test(
        titleLower
      );

    // Smooth arch elevation from ~1,400m to peakAltM and back down
    let ratio;
    if (isFirstOrLast) {
      ratio = 0;
    } else if (idx <= peakIndex) {
      ratio = idx / peakIndex;
    } else {
      ratio = Math.max(0.05, 1 - ((idx - peakIndex) / Math.max(1, n - 1 - peakIndex)) * 0.92);
    }

    const baseElev = 1100;
    let maxAltitudeM = Math.round((baseElev + (peakAltM - baseElev) * ratio) / 10) * 10;
    if (idx === peakIndex) maxAltitudeM = peakAltM;

    const altitudeM =
      isHighlight && maxAltitudeM > 4300 && !isCamping
        ? Math.min(maxAltitudeM, Math.round((maxAltitudeM - (isPeakClimb && /summit/i.test(titleLower) ? 1100 : 380)) / 10) * 10)
        : maxAltitudeM;

    // SVG route curve along (68..838, 92..372)
    const x =
      idx <= peakIndex
        ? Math.round(74 + (idx / peakIndex) * 735)
        : Math.round(809 - ((idx - peakIndex) / Math.max(1, n - 1 - peakIndex)) * 730);
    const y = Math.round(366 - Math.sin(Math.min(1, ratio) * (Math.PI / 2)) * 265 + (idx > peakIndex ? 22 : 0));

    // Short readable map label
    const cleaned = rawTitle
      .replace(/^(Cross|Drive|Fly|Summit|Acclimatization in|Acclimatization at|Explore)\s+/i, '')
      .split(/\s+to\s+|\s*&\s*|\s*→\s*/i)
      .pop()
      .replace(/\(.*?\)/g, '')
      .trim();
    const shortName = (cleaned || rawTitle).slice(0, 18);

    const walkHours =
      isFirstOrLast || /departure/i.test(titleLower)
        ? 'Transfer / Briefing'
        : /heli/i.test(titleLower)
          ? '45 min flight / 3 hrs walk'
          : /drive/i.test(titleLower)
            ? '5 – 7 hrs drive'
            : /fly/i.test(titleLower)
              ? '35 min flight + walk'
              : isAcclimatization
                ? '3 – 4 hrs explore'
                : '5 – 7 hrs';

    const distance =
      isFirstOrLast || /departure/i.test(titleLower)
        ? 'Airport Transfer'
        : /drive|fly/i.test(titleLower)
          ? 'Scenic Transfer'
          : isAcclimatization
            ? '5 – 8 km'
            : `${Math.round(9 + (idx % 4) * 2.5)} km`;

    return {
      shortName,
      altitudeM: Math.max(820, altitudeM),
      ...(maxAltitudeM > altitudeM ? { maxAltitudeM } : {}),
      walkHours,
      distance,
      meals: idx === 0 ? 'Welcome Tea' : idx === n - 1 ? 'B' : 'B · L · D',
      lodging:
        idx === 0 || idx === n - 2
          ? 'Boutique Hotel, Kathmandu'
          : idx === n - 1
            ? 'End of Services'
            : isCamping && ratio > 0.62
              ? 'Expedition Tent Camp'
              : trek.accommodation,
      terrain:
        isFirstOrLast
          ? 'City arrival & gear audit'
          : ratio > 0.78
            ? 'High alpine glacial moraine & rocky ridges'
            : ratio > 0.45
              ? 'Sub-alpine forest terraces & stone staircases'
              : 'River valley footbridges & hillside farms',
      isAcclimatization,
      isHighlight,
      x: Math.max(66, Math.min(845, x)),
      y: Math.max(84, Math.min(374, y)),
      details: `${rawDesc} Your Shangrilla Eco Trek guide monitors pacing, hydration, and local trail weather along the ${trek.region} corridor so every arrival feels relaxed and unhurried.`,
    };
  });

  // 5 scheduled departures matched dynamically to exact duration
  const baseStarts =
    cfg.seasonProfile === 'dolpo' || cfg.seasonProfile === 'mustang'
      ? [
          ['Summer 2026', '2026-06-14', 'Guaranteed', 4, '4 / 8 booked'],
          ['Summer 2026', '2026-07-18', 'Available', 6, '2 / 8 booked'],
          ['Autumn 2026', '2026-09-24', 'Guaranteed', 3, '5 / 8 booked'],
          ['Autumn 2026', '2026-10-12', 'Filling Fast', 2, '6 / 8 booked'],
          ['Spring 2027', '2027-05-04', 'Available', 5, '3 / 8 booked'],
        ]
      : isFestival
        ? [
            ['Autumn 2026 Festival', '2026-10-18', 'Filling Fast', 2, '6 / 8 booked'],
            ['Autumn 2027 Festival', '2027-11-06', 'Guaranteed', 4, '4 / 10 booked'],
          ]
        : [
            ['Autumn 2026', '2026-10-03', 'Guaranteed', 4, '5 / 10 booked'],
            ['Autumn 2026', '2026-10-19', 'Filling Fast', 2, '8 / 10 booked'],
            ['Autumn 2026', '2026-11-05', 'Available', 6, '4 / 10 booked'],
            ['Spring 2027', '2027-03-22', 'Guaranteed', 5, '5 / 10 booked'],
            ['Spring 2027', '2027-04-14', 'Available', 7, '3 / 10 booked'],
          ];

  const departures = baseStarts.map(([season, startDate, status, spotsLeft, groupSize], i) => ({
    id: `${trek.id}-dep-${i + 1}`,
    season,
    startDate,
    endDate: addDaysIso(startDate, durationDays - 1),
    status,
    spotsLeft,
    price: trek.price,
    groupSize,
  }));

  // 6 curated photos placing the trek's main hero card image first
  const uniqueGallery = [
    {
      src: trek.image,
      alt: `${trek.shortTitle} trail scenery in Nepal`,
      caption: trek.description,
      location: `${trek.region} Region · ${trek.altitude}`,
      tag: 'Route Lead',
    },
    ...cfg.galleryPool.filter((g) => g.src !== trek.image),
  ].slice(0, 6);

  const faqs = [
    {
      category: 'Best Season',
      q: `When is the best month to trek the ${trek.shortTitle}?`,
      a: `Our prime operating window is ${trek.bestSeason}. During these months mountain skies stay crisp, trails remain firm, and local teahouses along the route are warm and welcoming.`,
    },
    {
      category: 'Permits & Team',
      q: 'Does Shangrilla Eco Trek arrange all required permits and guides?',
      a: `Yes. Every listed price covers ${trek.permits.toLowerCase()}, plus a licensed English-speaking Nepali leader and fair-load porter support arranged before leaving Kathmandu.`,
    },
    ...(isHeli
      ? [
          {
            category: 'Helicopter Flights',
            q: 'How many guests ride inside the mountain helicopter sector?',
            a: 'High-altitude flights above 4,000m limit helicopter cabin weight for safety, typically carrying 3 to 5 passengers per shuttle leg based on clear morning weather.',
          },
        ]
      : isPeakClimb
        ? [
            {
              category: 'Climbing Skills',
              q: 'Do I need technical mountaineering certification before climbing Island Peak?',
              a: 'Strong high-altitude hiking fitness is essential, while your NMA climbing guide teaches crampon movement, jumar ascending, and fixed-line safety right at Base Camp.',
            },
          ]
        : [
            {
              category: 'Fitness & Pacing',
              q: `How fit should I be for the ${trek.duration} schedule?`,
              a: trek.physicalRequirements,
            },
          ]),
    {
      category: 'Altitude Safety',
      q: 'How do your guides manage altitude adaptation along this itinerary?',
      a: trek.altitudeConsiderations,
    },
    {
      category: 'Food & Stays',
      q: 'What are meals and overnight stays like along the trail?',
      a: `${trek.food} Overnight stops use ${trek.accommodation.toLowerCase()} with fresh hot meals prepared daily.`,
    },
    {
      category: 'Customization',
      q: 'Can we book private dates or customize rest days?',
      a: `Yes. Every route in our ${trek.region} catalog can run privately for couples, families, or friends with custom start dates and adjusted walking pace.`,
    },
  ];

  return {
    quickStats: {
      groupSize: isCamping ? '2 – 8 Expedition Trekkers' : '2 – 10 Trekkers (or Private)',
      startEnd: trek.transport.split('+')[0].slice(0, 40),
      tripGrade: `${trek.difficulty} · ${trek.altitude}`,
      walkAverage: durationDays <= 9 ? '4 – 6 hrs / day' : '5 – 7.5 hrs / day',
      guideRatio: isPeakClimb ? '1 Climbing Sherpa per 2 Climbers' : '1 Certified Guide + Porter/2 guests',
    },
    seasonProfile: cfg.seasonProfile,
    departures,
    gallery: uniqueGallery,
    video: {
      src: '/hero_trek.mp4',
      poster: trek.image,
      title: `${trek.region} Trail Atmosphere Reel`,
      subtitle: `${trek.duration} ${trek.shortTitle} field moments across high passes and mountain valleys.`,
      duration: '0:42',
    },
    permitsList: buildDynamicPermits(trek),
    routeMap: {
      subtitle: `${cfg.subtitlePrefix} · ${trek.shortTitle}`,
      totalDistanceKm: `${Math.round(durationDays * 8.5)} km route`,
      highestSleepM: Math.min(peakAltM, isCamping ? 4950 : 5164),
      highestPointM: peakAltM,
      compassNote: cfg.compassNote,
      riverPath: cfg.riverPath,
      peaks: cfg.peaks,
      days,
    },
    faqs,
    reviewSummary: {
      rating: 4.9,
      totalCount: 28,
      breakdown: [
        { label: 'Guides & Safety', score: 5.0 },
        { label: 'Route & Pacing', score: 4.9 },
        { label: isCamping ? 'Camp Crew & Meals' : 'Teahouses & Meals', score: 4.8 },
        { label: 'Value & Clarity', score: 4.9 },
      ],
    },
    reviews: [],
  };
};

const clampDayFields = (trek, dayItem, idx) => {
  const [rawTitle, rawSummary] = trek.itinerary[idx] || [dayItem.shortName, 'Trail stage.'];
  return {
    day: idx + 1,
    title: rawTitle,
    summary: rawSummary,
    ...dayItem,
  };
};

export const getEnrichedTrek = (trek) => {
  const detail = TREK_DETAILS[trek.id] || buildDynamicTrekDetail(trek);
  const seasonData = SEASON_PROFILES[detail.seasonProfile] || SEASON_PROFILES.khumbu;

  const days = detail.routeMap.days.map((dayItem, idx) => clampDayFields(trek, dayItem, idx));

  return {
    ...trek,
    quickStats: detail.quickStats,
    months: seasonData.months,
    seasons: seasonData.seasons,
    departures: detail.departures,
    gallery: detail.gallery,
    video: detail.video,
    permitsList: detail.permitsList,
    routeMap: {
      ...detail.routeMap,
      days,
    },
    faqs: detail.faqs,
    reviewSummary: detail.reviewSummary,
    reviews: detail.reviews,
    packingDetailed: PACKING_DETAILED,
  };
};
