import type { Bar, Photo } from "../types";

// Bar data. Locations and most hours: (c) OpenStreetMap contributors, ODbL (openstreetmap.org/copyright).
// Last checked December 2026.
export const AREAS: Record<string, Photo> = {
 "Harvard": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Autumn_night_in_Harvard_Square_%284102878068%29.jpg/960px-Autumn_night_in_Harvard_Square_%284102878068%29.jpg",
  "by": "EandJsFilmCrew",
  "lic": "CC BY-SA 2.0",
  "cap": "Harvard Square at night",
  "page": "https://commons.wikimedia.org/wiki/File:Autumn_night_in_Harvard_Square_%284102878068%29.jpg"
 },
 "Central": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/2015_February15_snow_in_Central_Square_Cambridge_Massachusetts_USA_16565372912.jpg/960px-2015_February15_snow_in_Central_Square_Cambridge_Massachusetts_USA_16565372912.jpg",
  "by": "Peter Enyeart",
  "lic": "CC BY 2.0",
  "cap": "Central Square in the snow, 2015",
  "page": "https://commons.wikimedia.org/wiki/File:2015_February15_snow_in_Central_Square_Cambridge_Massachusetts_USA_16565372912.jpg"
 },
 "Inman": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Facing_northwest_in_Inman_Square%2C_November_2026.jpg/960px-Facing_northwest_in_Inman_Square%2C_November_2026.jpg",
  "by": "Pi.1415926535",
  "lic": "CC BY-SA 4.0",
  "cap": "Inman Square, November 2026",
  "page": "https://commons.wikimedia.org/wiki/File:Facing_northwest_in_Inman_Square%2C_November_2026.jpg"
 },
 "Kendall": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/2020_Kendall_Square_Cambridge_Massachusetts.jpg/960px-2020_Kendall_Square_Cambridge_Massachusetts.jpg",
  "by": "M2545",
  "lic": "CC BY 4.0",
  "cap": "Kendall Square, 2020",
  "page": "https://commons.wikimedia.org/wiki/File:2020_Kendall_Square_Cambridge_Massachusetts.jpg"
 },
 "Porter": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Porter_Square%2C_looking_south.jpg/960px-Porter_Square%2C_looking_south.jpg",
  "by": "4300streetcar",
  "lic": "CC BY 4.0",
  "cap": "Porter Square",
  "page": "https://commons.wikimedia.org/wiki/File:Porter_Square%2C_looking_south.jpg"
 },
 "East Cambridge": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/450_Water_Street%2C_Cambridge_Crossing.jpg/960px-450_Water_Street%2C_Cambridge_Crossing.jpg",
  "by": "Kenneth C. Zirkel",
  "lic": "CC BY-SA 4.0",
  "cap": "Cambridge Crossing",
  "page": "https://commons.wikimedia.org/wiki/File:450_Water_Street%2C_Cambridge_Crossing.jpg"
 },
 "Alewife": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Alewife_station_and_Rindge_Towers_aerial%2C_November_2015.jpg/960px-Alewife_station_and_Rindge_Towers_aerial%2C_November_2015.jpg",
  "by": "Nick Allen",
  "lic": "CC BY-SA 4.0",
  "cap": "Alewife from above, 2015",
  "page": "https://commons.wikimedia.org/wiki/File:Alewife_station_and_Rindge_Towers_aerial%2C_November_2015.jpg"
 }
};
// photos: the first is the poster. own: true means the image is loaded from the bar's own website and belongs to the bar.
export const BARS: Bar[] = [
 {
  "id": "cantab",
  "name": "Cantab Lounge",
  "kind": "Dive bar",
  "motif": "mic",
  "area": "Central",
  "address": "738 Mass Ave",
  "lat": "42.36613",
  "lon": "-71.10529",
  "site": "https://www.thecantablounge.com/",
  "hours": "Daily; shows start around 6–8 PM",
  "tags": [
   "dive",
   "music",
   "late"
  ],
  "blurb": "Two floors, two different nights: live music upstairs and down, seven days a week. No kitchen, so bring your own food.",
  "photos": [
   {
    "src": "https://www.thecantablounge.com/_next/image?url=https%3A%2F%2Fres.cloudinary.com%2Fdg74mxxd9%2Fimage%2Fupload%2Fv1770421455%2Fvenue-assets%2Fcantab%2Fvbhzu6rixzsczrz0iijx.jpg&w=1200&q=75",
    "by": "Cantab Lounge",
    "cap": "Cantab Lounge",
    "page": "https://www.thecantablounge.com/",
    "own": true
   },
   {
    "src": "https://live.staticflickr.com/25/98854637_d83f27e599_b.jpg",
    "by": "crschmidt",
    "lic": "CC BY",
    "cap": "Cantab Lounge",
    "page": "https://www.flickr.com/photos/56541240@N00/98854637"
   }
  ]
 },
 {
  "id": "plough",
  "name": "The Plough and Stars",
  "kind": "Irish pub",
  "motif": "pint",
  "area": "Central",
  "address": "912 Mass Ave",
  "lat": "42.36826",
  "lon": "-71.1088",
  "site": "https://www.ploughandstars.com/",
  "hours": "Mon–Wed 11:30–1, Thu–Fri 11:30–2, Sat 10–2, Sun 10–1",
  "tags": [
   "pub",
   "music",
   "late"
  ],
  "blurb": "A small corner pub between Central and Harvard, pouring since 1969, with bands squeezed in at the front.",
  "photos": [
   {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/The_Plough_and_Stars%2C_Cambridge_MA.jpg/960px-The_Plough_and_Stars%2C_Cambridge_MA.jpg",
    "by": "John Phelan",
    "lic": "CC BY 3.0",
    "cap": "The Plough and Stars",
    "page": "https://commons.wikimedia.org/wiki/File:The_Plough_and_Stars%2C_Cambridge_MA.jpg"
   }
  ]
 },
 {
  "id": "phoenix",
  "name": "Phoenix Landing",
  "kind": "Irish pub",
  "motif": "pint",
  "area": "Central",
  "address": "512 Mass Ave",
  "lat": "42.36409",
  "lon": "-71.10188",
  "site": "https://phoenixlandingbar.com/",
  "hours": "Mon–Wed 11–1, Thu–Sat 11–2, Sun 10–1",
  "tags": [
   "pub",
   "club",
   "sports",
   "late"
  ],
  "blurb": "An Irish pub that shows the soccer by day and turns into a dance floor by night.",
  "photos": [
   {
    "src": "https://phoenixlandingbar.com/files/wp-content/uploads/2022/08/phoenix-landingbar-scaled.jpg",
    "by": "Phoenix Landing",
    "cap": "Phoenix Landing",
    "page": "https://phoenixlandingbar.com/",
    "own": true
   },
   {
    "src": "https://phoenixlandingbar.com/files/wp-content/uploads/2022/08/phoenix-bar-landing-scaled.jpg",
    "by": "Phoenix Landing",
    "cap": "Phoenix Landing",
    "page": "https://phoenixlandingbar.com/",
    "own": true
   },
   {
    "src": "https://live.staticflickr.com/4048/4351491336_33997033d7_b.jpg",
    "by": "TogetherBoston",
    "lic": "CC BY-NC-SA",
    "cap": "Bryan Gee at Phoenix Landing, 2010",
    "page": "https://www.flickr.com/photos/46057497@N07/4351491336"
   }
  ]
 },
 {
  "id": "middleeast",
  "name": "The Middle East",
  "kind": "Music venue",
  "motif": "mic",
  "area": "Central",
  "address": "472–480 Mass Ave",
  "lat": "42.36383",
  "lon": "-71.10144",
  "site": "https://www.mideastclub.com/",
  "hours": "Sun–Wed 11–1, Thu–Sat 11–2",
  "tags": [
   "music",
   "club",
   "late"
  ],
  "blurb": "A restaurant wrapped around several stages. Upstairs, Downstairs and the Corner each run their own bill.",
  "photos": [
   {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Lykke_Li_%40_the_Middle_East_in_Cambridge_06.jpg/960px-Lykke_Li_%40_the_Middle_East_in_Cambridge_06.jpg",
    "by": "Eric Silva",
    "lic": "CC BY-SA 2.0",
    "cap": "Lykke Li at the Middle East",
    "page": "https://commons.wikimedia.org/wiki/File:Lykke_Li_%40_the_Middle_East_in_Cambridge_06.jpg"
   }
  ]
 },
 {
  "id": "sonia",
  "name": "Sonia",
  "kind": "Music venue",
  "motif": "mic",
  "area": "Central",
  "address": "10 Brookline St",
  "lat": "42.36356",
  "lon": "-71.10164",
  "site": "https://www.mideastclub.com/",
  "tags": [
   "music"
  ],
  "blurb": "The Middle East's sibling room around the corner on Brookline Street."
 },
 {
  "id": "brick",
  "name": "Brick & Mortar",
  "kind": "Cocktail bar",
  "motif": "coupe",
  "area": "Central",
  "address": "567 Mass Ave",
  "lat": "42.36486",
  "lon": "-71.10246",
  "site": "https://www.brickmortarltd.com/",
  "tags": [
   "cocktails"
  ],
  "blurb": "Cocktails in a dark brick room with turntables, on the Central Square stretch of Mass Ave.",
  "hours": "Mon–Wed 3–12, Thu–Fri 3–1, Sat 5–1",
  "photos": [
   {
    "src": "https://images.getbento.com/accounts/ef22adc7886449a449c87a1c1af3254b/media/images/32000_93A0601.jpg?w=1200&fit=crop&auto=compress",
    "by": "Brick & Mortar",
    "cap": "Brick & Mortar",
    "page": "https://www.brickmortarltd.com/",
    "own": true
   },
   {
    "src": "https://images.getbento.com/accounts/ef22adc7886449a449c87a1c1af3254b/media/images/73857thumb_turntable_light_trails_1024.jpg?w=1200&fit=crop&auto=compress",
    "by": "Brick & Mortar",
    "cap": "Brick & Mortar",
    "page": "https://www.brickmortarltd.com/",
    "own": true
   },
   {
    "src": "https://images.getbento.com/accounts/ef22adc7886449a449c87a1c1af3254b/media/images/73374BrickMortar-28.jpg?w=1200&fit=crop&auto=compress",
    "by": "Brick & Mortar",
    "cap": "Brick & Mortar",
    "page": "https://www.brickmortarltd.com/",
    "own": true
   },
   {
    "src": "https://images.getbento.com/accounts/ef22adc7886449a449c87a1c1af3254b/media/images/76627_93A4931.jpeg?w=1200&fit=crop&auto=compress",
    "by": "Brick & Mortar",
    "cap": "Brick & Mortar",
    "page": "https://www.brickmortarltd.com/",
    "own": true
   }
  ]
 },
 {
  "id": "darling",
  "name": "Darling",
  "kind": "Cocktail bar",
  "motif": "coupe",
  "area": "Central",
  "address": "464 Mass Ave",
  "lat": "42.36369",
  "lon": "-71.1012",
  "site": "https://www.darlingcambridge.com/",
  "hours": "Tue–Thu 5–12, Fri–Sat 5–1, Sun 5–12",
  "tags": [
   "cocktails"
  ],
  "blurb": "Cocktails and dim sum in the old Mary Chung space, with exposed brick, a long walnut bar and a menu that keeps moving.",
  "photos": [
   {
    "src": "https://images.squarespace-cdn.com/content/v1/667b8fb662e395311003b67c/e664982e-c9fa-414b-b367-df54ecf17d31/063025-24+%281%29.jpg?format=1500w",
    "by": "Darling",
    "cap": "Darling",
    "page": "https://www.darlingcambridge.com/",
    "own": true
   }
  ]
 },
 {
  "id": "miracle",
  "name": "Miracle of Science",
  "kind": "Neighborhood bar",
  "motif": "pint",
  "area": "Central",
  "address": "321 Mass Ave",
  "lat": "42.36256",
  "lon": "-71.09859",
  "site": "https://miracleofscience.us/",
  "hours": "Sun–Wed 11:30–1, Thu–Sat 11:30–2",
  "tags": [
   "neighborhood",
   "late"
  ],
  "blurb": "Geek-chic bar and grill near MIT, open since 1991. Burgers and quesadillas until 11.",
  "photos": [
   {
    "src": "https://miracleofscience.us/wp-content/uploads/2023/05/52-9F9A5479-scaled.jpg",
    "by": "Miracle of Science",
    "cap": "Miracle of Science",
    "page": "https://miracleofscience.us/",
    "own": true
   },
   {
    "src": "https://miracleofscience.us/wp-content/uploads/2025/02/space8-scaled.jpg",
    "by": "Miracle of Science",
    "cap": "Miracle of Science",
    "page": "https://miracleofscience.us/",
    "own": true
   },
   {
    "src": "https://miracleofscience.us/wp-content/uploads/2023/10/taps.jpg",
    "by": "Miracle of Science",
    "cap": "Miracle of Science",
    "page": "https://miracleofscience.us/",
    "own": true
   },
   {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/060703mirofsci_%28181278628%29.jpg/960px-060703mirofsci_%28181278628%29.jpg",
    "by": "Dan4th Nicholas",
    "lic": "CC BY 2.0",
    "cap": "Miracle of Science, 2006",
    "page": "https://commons.wikimedia.org/wiki/File:060703mirofsci_%28181278628%29.jpg"
   }
  ]
 },
 {
  "id": "middlesex",
  "name": "Middlesex Lounge",
  "kind": "Nightclub",
  "motif": "disco",
  "area": "Central",
  "address": "315 Mass Ave",
  "lat": "42.3625",
  "lon": "-71.0985",
  "tags": [
   "club",
   "late"
  ],
  "blurb": "A dance-floor lounge next door to Miracle of Science, with DJs and decades parties.",
  "site": "https://www.msexcambridge.com/",
  "hours": "Thu–Sat 5–2",
  "photos": [
   {
    "src": "https://static.wixstatic.com/media/136256_e3b6bbf78160435cb7c35ab688a73898~mv2.jpg/v1/fill/w_1200,h_800,al_c,q_80/136256_e3b6bbf78160435cb7c35ab688a73898~mv2.jpg",
    "by": "Middlesex Lounge",
    "cap": "Middlesex Lounge",
    "page": "https://www.msexcambridge.com/",
    "own": true
   }
  ]
 },
 {
  "id": "manray",
  "name": "ManRay",
  "kind": "Nightclub",
  "motif": "disco",
  "area": "Central",
  "address": "40 Prospect St",
  "lat": "42.36611",
  "lon": "-71.10324",
  "site": "https://manrayclub.com/",
  "tags": [
   "club"
  ],
  "blurb": "The long-running alternative club: industrial, goth, electronic and fetish-friendly nights.",
  "photos": [
   {
    "src": "https://manrayclub.com/wp-content/uploads/2026/02/359463334_255274140581294_4934010626869601852_n.jpg",
    "by": "ManRay",
    "cap": "ManRay",
    "page": "https://manrayclub.com/",
    "own": true
   },
   {
    "src": "https://manrayclub.com/wp-content/uploads/2026/02/357704187_246425094799532_7594002399564844021_n.jpg",
    "by": "ManRay",
    "cap": "ManRay",
    "page": "https://manrayclub.com/",
    "own": true
   },
   {
    "src": "https://manrayclub.com/wp-content/uploads/2026/03/IMG_20250711_191202665-scaled.jpg",
    "by": "ManRay",
    "cap": "ManRay",
    "page": "https://manrayclub.com/",
    "own": true
   }
  ]
 },
 {
  "id": "730",
  "name": "730 Tavern",
  "kind": "Sports bar",
  "motif": "pint",
  "area": "Central",
  "address": "730 Mass Ave",
  "lat": "42.36602",
  "lon": "-71.10514",
  "site": "https://730tavern.com/",
  "hours": "Mon–Thu 11–1, Fri–Sat 11–2, Sun 10–1",
  "tags": [
   "sports",
   "patio",
   "late"
  ],
  "blurb": "Sports bar, kitchen and patio next door to the Cantab.",
  "photos": [
   {
    "src": "https://cdn.spotapps.co/spothopper/image/fetch/f_auto,q_auto:best,c_fit,h_1200/http://static.spotapps.co/spots/e0/fe0b00e75211e8b2a2df8db356fc3d/:original",
    "by": "730 Tavern",
    "cap": "730 Tavern",
    "page": "https://730tavern.com/",
    "own": true
   },
   {
    "src": "https://cdn.spotapps.co/spothopper/image/fetch/f_auto,q_auto:best,c_fit,h_1200/http://static.spotapps.co/spots/ca/2ad7a0e75211e8b0ed5909629489a2/:original",
    "by": "730 Tavern",
    "cap": "730 Tavern",
    "page": "https://730tavern.com/",
    "own": true
   },
   {
    "src": "https://cdn.spotapps.co/spothopper/image/fetch/f_auto,q_auto:best,c_fit,h_1200/http://static.spotapps.co/spots/7f/1afdd0e75211e880463dc9adc4d9bc/:original",
    "by": "730 Tavern",
    "cap": "730 Tavern",
    "page": "https://730tavern.com/",
    "own": true
   }
  ]
 },
 {
  "id": "fabrica",
  "name": "La Fabrica Central",
  "kind": "Restaurant and bar",
  "motif": "coupe",
  "area": "Central",
  "address": "450 Mass Ave",
  "lat": "42.36363",
  "lon": "-71.10105",
  "site": "https://www.lafabricacentral.com/",
  "hours": "Daily 11:30–11",
  "tags": [
   "cocktails"
  ],
  "blurb": "Caribbean restaurant and bar on the Lafayette Square end of Central."
 },
 {
  "id": "monkfish",
  "name": "The Mad Monkfish",
  "kind": "Jazz and sushi bar",
  "motif": "record",
  "area": "Central",
  "address": "524 Mass Ave",
  "lat": "42.36418",
  "lon": "-71.10203",
  "site": "https://www.themadmonkfish.com/",
  "hours": "Mon–Thu 11:30–10, Fri–Sat 11:30–1, Sun 4–10",
  "tags": [
   "music",
   "cocktails"
  ],
  "blurb": "Sushi restaurant with its own jazz room.",
  "photos": [
   {
    "src": "https://images.getbento.com/accounts/737e51ecce7c8b1f34a877926b0a8e38/media/BwPjM3BdQviWmS13o2rc_unnamed-4.jpg?w=1200&fit=max&auto=compress,format&cs=origin",
    "by": "The Mad Monkfish",
    "cap": "The Mad Monkfish",
    "page": "https://www.themadmonkfish.com/",
    "own": true
   }
  ]
 },
 {
  "id": "smoot",
  "name": "The Smoot Standard",
  "kind": "Cafe and bar",
  "motif": "pint",
  "area": "Central",
  "address": "313 Mass Ave",
  "lat": "42.36247",
  "lon": "-71.09845",
  "site": "https://smootstandard.com",
  "hours": "Sun–Mon 8–3, Tue–Sat 8 AM–9 PM",
  "tags": [
   "neighborhood"
  ],
  "blurb": "Coffee by day, bar by evening, and now home to the Naco Taco menu from the shop that closed next door.",
  "photos": [
   {
    "src": "https://smootstandard.com/wp-content/uploads/2025/02/c8b5fa7877914309c62dbc4a1bef0449-scaled.jpg",
    "by": "The Smoot Standard",
    "cap": "The Smoot Standard",
    "page": "https://smootstandard.com",
    "own": true
   },
   {
    "src": "https://smootstandard.com/wp-content/uploads/2025/03/Screenshot-2025-03-04-at-16.30.56.png",
    "by": "The Smoot Standard",
    "cap": "The Smoot Standard",
    "page": "https://smootstandard.com",
    "own": true
   }
  ]
 },
 {
  "id": "grendels",
  "name": "Grendel's Den",
  "kind": "Pub",
  "motif": "pint",
  "area": "Harvard",
  "address": "89 Winthrop St",
  "lat": "42.37242",
  "lon": "-71.1209",
  "site": "https://www.grendelsden.com/",
  "hours": "Daily 11:30–1",
  "tags": [
   "pub",
   "patio",
   "late"
  ],
  "blurb": "The below-street-level pub that took its liquor license fight to the Supreme Court in 1982, and won.",
  "photos": [
   {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Grendel%27s_Den%2C_Cambridge%2C_2023-02-21.jpg/960px-Grendel%27s_Den%2C_Cambridge%2C_2023-02-21.jpg",
    "by": "Crisco 1492",
    "lic": "CC BY-SA 4.0",
    "cap": "Grendel's Den, February 2023",
    "page": "https://commons.wikimedia.org/wiki/File:Grendel%27s_Den%2C_Cambridge%2C_2023-02-21.jpg"
   }
  ]
 },
 {
  "id": "seahag",
  "name": "The Sea Hag",
  "kind": "Restaurant and bar",
  "motif": "pint",
  "area": "Harvard",
  "address": "49 Mount Auburn St",
  "lat": "42.3714",
  "lon": "-71.11675",
  "hours": "Mon–Fri 11:30–1, Sat–Sun 10–1",
  "tags": [
   "neighborhood",
   "late"
  ],
  "blurb": "From the owner of Grendel's Den, in the old Boathouse space."
 },
 {
  "id": "shays",
  "name": "Shay's Pub & Wine Bar",
  "kind": "Pub and wine bar",
  "motif": "wine",
  "area": "Harvard",
  "address": "58 JFK St",
  "lat": "42.37175",
  "lon": "-71.12065",
  "site": "https://www.shayspubwinebar.com/",
  "hours": "Daily 11–1",
  "tags": [
   "pub",
   "wine",
   "patio",
   "late"
  ],
  "blurb": "Beer, wine and a sunken patio made for watching Harvard Square go by. Here since 1984.",
  "photos": [
   {
    "src": "https://static.wixstatic.com/media/cdcba7_ab5b64e28a014ae68748a476decb2505~mv2.jpg/v1/fill/w_1200,h_800,al_c,q_80/cdcba7_ab5b64e28a014ae68748a476decb2505~mv2.jpg",
    "by": "Shay's Pub & Wine Bar",
    "cap": "Shay's Pub & Wine Bar",
    "page": "https://www.shayspubwinebar.com/",
    "own": true
   },
   {
    "src": "https://static.wixstatic.com/media/cdcba7_45a3af526c414174a4b2a7436666ec61~mv2.jpg/v1/fill/w_1200,h_800,al_c,q_80/cdcba7_45a3af526c414174a4b2a7436666ec61~mv2.jpg",
    "by": "Shay's Pub & Wine Bar",
    "cap": "Shay's Pub & Wine Bar",
    "page": "https://www.shayspubwinebar.com/",
    "own": true
   },
   {
    "src": "https://static.wixstatic.com/media/cdcba7_3be2f7be3e304a82a9ee4bd143fc038c~mv2.jpg/v1/fill/w_1200,h_800,al_c,q_80/cdcba7_3be2f7be3e304a82a9ee4bd143fc038c~mv2.jpg",
    "by": "Shay's Pub & Wine Bar",
    "cap": "Shay's Pub & Wine Bar",
    "page": "https://www.shayspubwinebar.com/",
    "own": true
   }
  ]
 },
 {
  "id": "russell",
  "name": "Russell House Tavern",
  "kind": "Tavern",
  "motif": "coupe",
  "area": "Harvard",
  "address": "14 JFK St",
  "lat": "42.37314",
  "lon": "-71.11951",
  "site": "https://www.russellhousecambridge.com/",
  "tags": [
   "cocktails",
   "neighborhood"
  ],
  "blurb": "New American tavern in the middle of the Square, open for lunch, brunch and late dinner.",
  "photos": [
   {
    "src": "https://images.squarespace-cdn.com/content/v1/660334d982ffb67daef78add/8f28c6f3-e7b7-41f6-aec5-122cc7c9814a/Patio+1.jpg?format=1500w",
    "by": "Russell House Tavern",
    "cap": "Russell House Tavern",
    "page": "https://www.russellhousecambridge.com/",
    "own": true
   },
   {
    "src": "https://images.squarespace-cdn.com/content/v1/660334d982ffb67daef78add/0e39b71a-f03a-4696-b671-223a21e6c5df/1L3A5485.jpg?format=1500w",
    "by": "Russell House Tavern",
    "cap": "Russell House Tavern",
    "page": "https://www.russellhousecambridge.com/",
    "own": true
   },
   {
    "src": "https://images.squarespace-cdn.com/content/v1/660334d982ffb67daef78add/9c31d025-68a7-4c81-8fbe-3c7d66798515/Cocktail+9.jpg?format=1500w",
    "by": "Russell House Tavern",
    "cap": "Russell House Tavern",
    "page": "https://www.russellhousecambridge.com/",
    "own": true
   }
  ]
 },
 {
  "id": "hongkong",
  "name": "Hong Kong",
  "kind": "Bar and nightclub",
  "motif": "tiki",
  "area": "Harvard",
  "address": "1238 Mass Ave",
  "lat": "42.37236",
  "lon": "-71.11603",
  "site": "https://www.hongkongharvard.com/",
  "tags": [
   "club",
   "late"
  ],
  "blurb": "Chinese restaurant downstairs, scorpion bowls and dancing the further up you go.",
  "note": "Listings disagree on its hours.",
  "photos": [
   {
    "src": "https://images.squarespace-cdn.com/content/v1/689d08239d8fe25330e4b3ca/4fe09346-01f9-405d-82a4-993c0c980ad7/photo_pink_facade.jpg?format=1500w",
    "by": "Hong Kong",
    "cap": "Hong Kong",
    "page": "https://www.hongkongharvard.com/",
    "own": true
   },
   {
    "src": "https://images.squarespace-cdn.com/content/v1/689d08239d8fe25330e4b3ca/4b1af33a-3461-4a74-af7e-59d31aa06ca8/mom+and+dad.jpg?format=1500w",
    "by": "Hong Kong",
    "cap": "Hong Kong",
    "page": "https://www.hongkongharvard.com/",
    "own": true
   },
   {
    "src": "https://images.squarespace-cdn.com/content/v1/689d08239d8fe25330e4b3ca/f5e72f23-225f-47e6-b80e-abf526654ca1/mom+during+reno.jpg?format=1500w",
    "by": "Hong Kong",
    "cap": "Hong Kong",
    "page": "https://www.hongkongharvard.com/",
    "own": true
   }
  ]
 },
 {
  "id": "wusong",
  "name": "Wusong Road",
  "kind": "Tiki bar",
  "motif": "tiki",
  "area": "Harvard",
  "address": "Conductor's Building, Mount Auburn St",
  "lat": "42.37277",
  "lon": "-71.12227",
  "site": "https://www.wusongroad.com/",
  "tags": [
   "cocktails",
   "tiki"
  ],
  "blurb": "Tiki drinks and Chinese-American food inside a former transit building.",
  "photos": [
   {
    "src": "https://images.squarespace-cdn.com/content/v1/5f850d263c5885379a0d971d/f09dea6c-ae53-4e94-9639-cce439ce8710/Interior.png?format=1000w",
    "by": "Wusong Road",
    "cap": "Wusong Road",
    "page": "https://www.wusongroad.com/",
    "own": true
   },
   {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Conductor%27s_Building_from_Bennett_Street%2C_September_2026.jpg/960px-Conductor%27s_Building_from_Bennett_Street%2C_September_2026.jpg",
    "by": "Pi.1415926535",
    "lic": "CC BY-SA 4.0",
    "cap": "The Conductor's Building, home of Wusong Road",
    "page": "https://commons.wikimedia.org/wiki/File:Conductor%27s_Building_from_Bennett_Street%2C_September_2026.jpg"
   }
  ]
 },
 {
  "id": "longfellow",
  "name": "The Longfellow Bar",
  "kind": "Cocktail bar",
  "motif": "coupe",
  "area": "Harvard",
  "address": "40 Brattle St",
  "lat": "42.3736",
  "lon": "-71.1214",
  "site": "https://longfellowharvard.com/",
  "tags": [
   "cocktails"
  ],
  "blurb": "The cocktail bar upstairs from Alden & Harlow.",
  "photos": [
   {
    "src": "https://images.squarespace-cdn.com/content/v1/59ef604cbce176836d203b81/1576046197990-6QA32C039NU2TYB65TBP/IMG_4666.jpg?format=1500w",
    "by": "The Longfellow Bar",
    "cap": "The Longfellow Bar",
    "page": "https://longfellowharvard.com/",
    "own": true
   },
   {
    "src": "https://images.squarespace-cdn.com/content/v1/59ef604cbce176836d203b81/1548181712040-NIFUCNJRL5RM1BDZIG1C/4DFD7B5C-4160-4404-93EF-B31EDF001E81.jpeg?format=1500w",
    "by": "The Longfellow Bar",
    "cap": "The Longfellow Bar",
    "page": "https://longfellowharvard.com/",
    "own": true
   },
   {
    "src": "https://images.squarespace-cdn.com/content/v1/59ef604cbce176836d203b81/1548181924303-1E1CUIBVH75IJLQ1YCA4/2A9624FC-DF76-4895-B8E5-4016F7D49753.jpeg?format=1500w",
    "by": "The Longfellow Bar",
    "cap": "The Longfellow Bar",
    "page": "https://longfellowharvard.com/",
    "own": true
   }
  ]
 },
 {
  "id": "alden",
  "name": "Alden & Harlow",
  "kind": "Restaurant and bar",
  "motif": "coupe",
  "area": "Harvard",
  "address": "40 Brattle St",
  "lat": "42.37356",
  "lon": "-71.12139",
  "site": "https://www.aldenharlow.com/",
  "tags": [
   "cocktails"
  ],
  "blurb": "Subterranean New American restaurant with a serious bar.",
  "photos": [
   {
    "src": "https://images.squarespace-cdn.com/content/v1/59f62bbd0abd0485b36abc1f/1509311968809-ZYS8BX2H1B6ZE6NSSMRB/40s.jpg?format=1500w",
    "by": "Alden & Harlow",
    "cap": "Alden & Harlow",
    "page": "https://www.aldenharlow.com/",
    "own": true
   },
   {
    "src": "https://images.squarespace-cdn.com/content/v1/59f62bbd0abd0485b36abc1f/a3b81fd5-3c11-47c8-a76a-1067a8fe212d/L1020788.jpg?format=1500w",
    "by": "Alden & Harlow",
    "cap": "Alden & Harlow",
    "page": "https://www.aldenharlow.com/",
    "own": true
   }
  ]
 },
 {
  "id": "noir",
  "name": "Noir",
  "kind": "Cocktail bar",
  "motif": "coupe",
  "area": "Harvard",
  "address": "1 Bennett St",
  "lat": "42.37236",
  "lon": "-71.12267",
  "site": "https://www.noir-bar.com/",
  "tags": [
   "cocktails",
   "late"
  ],
  "blurb": "Dark, cozy cocktail bar at the Charles Hotel.",
  "photos": [
   {
    "src": "https://images.getbento.com/accounts/a1671b92690431732f37397a2c08ad5f/media/images/40697Untitled_design_93.jpg?w=1200&fit=crop&auto=compress,format&cs=origin&crop=focalpoint&fp-x=0.5&fp-y=0.5",
    "by": "Noir",
    "cap": "Noir",
    "page": "https://www.noir-bar.com/",
    "own": true
   },
   {
    "src": "https://images.getbento.com/accounts/a1671b92690431732f37397a2c08ad5f/media/images/86359NOIR-BAR-DRINKS-FRIENDS-FOOD-TCH-AUG25-7_1.jpg?w=1200&fit=crop&auto=compress,format&cs=origin&crop=focalpoint&fp-x=0.5&fp-y=0.5",
    "by": "Noir",
    "cap": "Noir",
    "page": "https://www.noir-bar.com/",
    "own": true
   },
   {
    "src": "https://images.getbento.com/accounts/a1671b92690431732f37397a2c08ad5f/media/images/35139NOIR-CHEERS-CHARLES-OCT24-1.jpg?w=1200&fit=crop&auto=compress,format&cs=origin&crop=focalpoint&fp-x=0.56&fp-y=0.56",
    "by": "Noir",
    "cap": "Noir",
    "page": "https://www.noir-bar.com/",
    "own": true
   }
  ]
 },
 {
  "id": "regattabar",
  "name": "Regattabar",
  "kind": "Jazz club",
  "motif": "record",
  "area": "Harvard",
  "address": "1 Bennett St",
  "lat": "42.3722",
  "lon": "-71.12289",
  "site": "https://www.regattabarjazz.com/",
  "tags": [
   "music"
  ],
  "blurb": "The Charles Hotel's jazz room, open since 1985.",
  "photos": [
   {
    "src": "https://images.getbento.com/accounts/5cf13876810019aba6f5cef8b83b8e52/media/o5aqmdAdQsWQ5wPATa6M_Regattabar%20show.JPG?w=1200&fit=crop&auto=compress,format&cs=origin&h=600",
    "by": "Regattabar",
    "cap": "Regattabar",
    "page": "https://www.regattabarjazz.com/",
    "own": true
   },
   {
    "src": "https://images.getbento.com/accounts/5cf13876810019aba6f5cef8b83b8e52/media/images/57470TCH_REGATTA-BAR-HOLIDAYS-JAZZ-CHAMPAGNE_DEC25-12_1.jpg?w=1200&fit=crop&auto=compress,format&cs=origin&crop=focalpoint&fp-x=0.5&fp-y=0.5",
    "by": "Regattabar",
    "cap": "Regattabar",
    "page": "https://www.regattabarjazz.com/",
    "own": true
   },
   {
    "src": "https://images.getbento.com/accounts/5cf13876810019aba6f5cef8b83b8e52/media/images/195154.29.27___Stephane_Wrembel_Quartet_.jpg?w=1200&fit=crop&auto=compress,format&cs=origin&crop=focalpoint&fp-x=0.5&fp-y=0.5",
    "by": "Regattabar",
    "cap": "Regattabar",
    "page": "https://www.regattabarjazz.com/",
    "own": true
   }
  ]
 },
 {
  "id": "enza",
  "name": "Bar Enza",
  "kind": "Italian restaurant and bar",
  "motif": "wine",
  "area": "Harvard",
  "address": "1 Bennett St",
  "lat": "42.3724",
  "lon": "-71.1225",
  "tags": [
   "wine",
   "cocktails"
  ],
  "blurb": "Handmade pasta, Italian wine and aperitivi in a bright room with rose banquettes, inside the Charles Hotel.",
  "site": "https://www.bar-enza.com/",
  "hours": "Mon–Sat 5–10, closed Sun",
  "menu": "https://www.bar-enza.com/menus",
  "photos": [
   {
    "src": "https://api.getapexinsights.com/api/website/assets/cdn-or-proxy?url=https%3A%2F%2Fstorage.googleapis.com%2Fsw-web-content%2Fstatic-assets%2Fbar_enza%2Fbento_dining_room_day.jpg",
    "by": "Bar Enza",
    "cap": "Bar Enza",
    "page": "https://www.bar-enza.com/",
    "own": true
   },
   {
    "src": "https://api.getapexinsights.com/api/website/assets/cdn-or-proxy?url=https%3A%2F%2Fstorage.googleapis.com%2Fsw-web-content%2Fstatic-assets%2Fbar_enza%2Fprivate_events_hero_thumb2560.jpg",
    "by": "Bar Enza",
    "cap": "Bar Enza",
    "page": "https://www.bar-enza.com/",
    "own": true
   },
   {
    "src": "https://api.getapexinsights.com/api/website/assets/cdn-or-proxy?url=https%3A%2F%2Fstorage.googleapis.com%2Fsw-web-content%2Fstatic-assets%2Fbar_enza%2Fgallery_03_food_thumb2560.jpg",
    "by": "Bar Enza",
    "cap": "Bar Enza",
    "page": "https://www.bar-enza.com/",
    "own": true
   }
  ]
 },
 {
  "id": "lous",
  "name": "Lou's",
  "kind": "Music club and bar",
  "motif": "record",
  "area": "Harvard",
  "address": "13 Brattle St",
  "lat": "42.37346",
  "lon": "-71.12023",
  "site": "https://www.wearelous.com",
  "hours": "Daily 4–1",
  "tags": [
   "music",
   "cocktails",
   "late"
  ],
  "blurb": "A big underground supper club with a jazz-club feel, open since July 2025 in the former Beat Brasserie.",
  "photos": [
   {
    "src": "https://images.squarespace-cdn.com/content/v1/6830821e6a54851909cfd7d0/24846f09-3ee8-4067-83b4-9b0aaf2c7359/Lous_HarvardSquare_FoodDrinkMusic_Hero_1.jpg?format=1500w",
    "by": "Lou's",
    "cap": "Lou's",
    "page": "https://www.wearelous.com",
    "own": true
   },
   {
    "src": "https://images.squarespace-cdn.com/content/v1/6830821e6a54851909cfd7d0/d6d1586f-1a0a-4bc3-b2f1-7883b02fb50a/ABB_6245+%281%29.jpg?format=1500w",
    "by": "Lou's",
    "cap": "Lou's",
    "page": "https://www.wearelous.com",
    "own": true
   }
  ]
 },
 {
  "id": "passim",
  "name": "Club Passim",
  "kind": "Folk club",
  "motif": "mic",
  "area": "Harvard",
  "address": "47 Palmer St",
  "lat": "42.37422",
  "lon": "-71.12001",
  "site": "https://www.passim.org/",
  "tags": [
   "music"
  ],
  "blurb": "A tiny basement listening room, and a landmark of American folk music.",
  "photos": [
   {
    "src": "https://www.passim.org/wp-content/uploads/2018/01/Passim-front-sign.jpg",
    "by": "Club Passim",
    "cap": "Club Passim",
    "page": "https://www.passim.org/",
    "own": true
   },
   {
    "src": "https://www.passim.org/wp-content/uploads/2020/07/2020-07-06-e1657657932592.jpg",
    "by": "Club Passim",
    "cap": "Club Passim",
    "page": "https://www.passim.org/",
    "own": true
   },
   {
    "src": "https://www.passim.org/wp-content/uploads/2024/04/sashasolojesse-e1711992523898.jpg",
    "by": "Club Passim",
    "cap": "Club Passim",
    "page": "https://www.passim.org/",
    "own": true
   },
   {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Club_Passim_%2890029%29.jpg/960px-Club_Passim_%2890029%29.jpg",
    "by": "Rhododendrites",
    "lic": "CC BY-SA 4.0",
    "cap": "Club Passim",
    "page": "https://commons.wikimedia.org/wiki/File:Club_Passim_%2890029%29.jpg"
   }
  ]
 },
 {
  "id": "tucks",
  "name": "Tuck's Arcadium",
  "kind": "Arcade bar",
  "motif": "arcade",
  "area": "Harvard",
  "address": "36 JFK St, in The Garage",
  "lat": "42.37268",
  "lon": "-71.11958",
  "site": "https://www.tucksarcadium.com/",
  "hours": "Thu 4–10, Fri–Sat 3–12",
  "tags": [
   "games",
   "cocktails"
  ],
  "blurb": "Nineties and Y2K arcade bar on the second floor of The Garage.",
  "photos": [
   {
    "src": "https://images.squarespace-cdn.com/content/v1/6aa9a2fb8dbd717bcb4eed5d/3354c873-ff6b-41a5-8aee-c84342ae83d0/OQ8A1212lg.jpg?format=1500w",
    "by": "Tuck's Arcadium",
    "cap": "Tuck's Arcadium",
    "page": "https://www.tucksarcadium.com/",
    "own": true
   },
   {
    "src": "https://images.squarespace-cdn.com/content/v1/6aa9a2fb8dbd717bcb4eed5d/336c3d9f-e732-48c2-a234-369fc924d21a/OQ8A0617.jpg?format=1500w",
    "by": "Tuck's Arcadium",
    "cap": "Tuck's Arcadium",
    "page": "https://www.tucksarcadium.com/",
    "own": true
   },
   {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/The_Garage%2C_Harvard_Square_%2853231654313%29.jpg/960px-The_Garage%2C_Harvard_Square_%2853231654313%29.jpg",
    "by": "Ethan Long",
    "lic": "CC BY-SA 2.0",
    "cap": "The Garage, the building Tuck's is in",
    "page": "https://commons.wikimedia.org/wiki/File:The_Garage%2C_Harvard_Square_%2853231654313%29.jpg"
   }
  ]
 },
 {
  "id": "grafton",
  "name": "Grafton Street",
  "kind": "Pub and grill",
  "motif": "pint",
  "area": "Harvard",
  "address": "59 JFK St",
  "lat": "42.37187",
  "lon": "-71.12089",
  "site": "https://graftonstreetcambridge.com/",
  "tags": [
   "pub",
   "neighborhood"
  ],
  "blurb": "Longtime Harvard Square pub and grill, now on JFK Street.",
  "photos": [
   {
    "src": "https://images.squarespace-cdn.com/content/v1/6630e81ec99472681bce64da/1a2f18d6-6fc5-4952-ab36-51f413422633/Bar+Area.jpg?format=1500w",
    "by": "Grafton Street",
    "cap": "Grafton Street",
    "page": "https://graftonstreetcambridge.com/",
    "own": true
   },
   {
    "src": "https://images.squarespace-cdn.com/content/v1/6630e81ec99472681bce64da/a99473d7-bf54-4d36-b68a-84c29a1fb681/Cocktail+2.jpg?format=1500w",
    "by": "Grafton Street",
    "cap": "Grafton Street",
    "page": "https://graftonstreetcambridge.com/",
    "own": true
   },
   {
    "src": "https://images.squarespace-cdn.com/content/v1/6630e81ec99472681bce64da/e5f14fcf-0517-4626-9cc6-698a16358a0e/20250807-_K2A1255.jpeg?format=1500w",
    "by": "Grafton Street",
    "cap": "Grafton Street",
    "page": "https://graftonstreetcambridge.com/",
    "own": true
   }
  ]
 },
 {
  "id": "burro",
  "name": "The Painted Burro",
  "kind": "Mexican restaurant and bar",
  "motif": "coupe",
  "area": "Harvard",
  "address": "32 Church St",
  "lat": "42.3743",
  "lon": "-71.12025",
  "site": "https://www.thepaintedburro.com/location/painted-burro-harvard-square/",
  "hours": "Mon–Thu 4–10, Fri 11:30–11, Sat 10–11, Sun 10–10",
  "tags": [
   "cocktails"
  ],
  "blurb": "Tacos and margaritas under a lot of neon on Church Street.",
  "photos": [
   {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/The_Painted_Burro_in_Harvard_Square_at_night_in_Cambridge%2C_MA%2C_USA_April_2025.jpg/960px-The_Painted_Burro_in_Harvard_Square_at_night_in_Cambridge%2C_MA%2C_USA_April_2025.jpg",
    "by": "4300streetcar",
    "lic": "CC BY 4.0",
    "cap": "The Painted Burro, April 2025",
    "page": "https://commons.wikimedia.org/wiki/File:The_Painted_Burro_in_Harvard_Square_at_night_in_Cambridge%2C_MA%2C_USA_April_2025.jpg"
   },
   {
    "src": "https://images.getbento.com/accounts/ed8b9e8d40467e0b25af076bc12081a9/media/images/83906PBHS_Upstairs_Bar.jpeg?w=1200&fit=crop&auto=compress,format&cs=origin&h=600",
    "by": "The Painted Burro",
    "cap": "The Painted Burro",
    "page": "https://www.thepaintedburro.com/location/painted-burro-harvard-square/",
    "own": true
   }
  ]
 },
 {
  "id": "source",
  "name": "Source",
  "kind": "Restaurant and bar",
  "motif": "pint",
  "area": "Harvard",
  "address": "27 Church St",
  "lat": "42.37453",
  "lon": "-71.12003",
  "site": "https://sourcerestaurants.com/",
  "hours": "Mon–Thu 12–10, Fri 12–11, Sat 11–11, Sun 11–10",
  "tags": [
   "neighborhood"
  ],
  "blurb": "Pizza and drinks on Church Street.",
  "photos": [
   {
    "src": "https://static.spotapps.co/website_images/ab_websites/298974_website_v1/menu_page.jpg",
    "by": "Source",
    "cap": "Source",
    "page": "https://sourcerestaurants.com/",
    "own": true
   },
   {
    "src": "https://static.spotapps.co/website_images/ab_websites/298974_website_v1/about_3.jpg",
    "by": "Source",
    "cap": "Source",
    "page": "https://sourcerestaurants.com/",
    "own": true
   }
  ]
 },
 {
  "id": "oyster",
  "name": "The Hourly Oyster House",
  "kind": "Oyster bar",
  "motif": "wine",
  "area": "Harvard",
  "address": "15 Dunster St",
  "lat": "42.37288",
  "lon": "-71.1191",
  "tags": [
   "wine",
   "cocktails"
  ],
  "blurb": "Raw bar and seafood on Dunster Street."
 },
 {
  "id": "nubar",
  "name": "Nubar",
  "kind": "Hotel bar",
  "motif": "coupe",
  "area": "Harvard",
  "address": "16 Garden St",
  "lat": "42.37718",
  "lon": "-71.12296",
  "tags": [
   "cocktails",
   "patio"
  ],
  "blurb": "Hotel bar on Garden Street, just off the Common, with a fireplace lounge and a glowing onyx bar.",
  "site": "https://www.nubarcambridge.com/",
  "hours": "Bar: Sun–Thu 5–10:45, Fri–Sat 5–11:45",
  "photos": [
   {
    "src": "https://images.squarespace-cdn.com/content/v1/57a1126603596e36d669f81a/1566573429373-2FPWZTUVN5AQWOAV98TO/cocktails_drinks_bar_Nubar.jpg?format=1500w",
    "by": "Nubar",
    "cap": "Nubar",
    "page": "https://www.nubarcambridge.com/",
    "own": true
   },
   {
    "src": "https://images.squarespace-cdn.com/content/v1/57a1126603596e36d669f81a/1571329569733-YG67YE6NS8SJQEQQFL0J/Bar-Nubar.jpg?format=1500w",
    "by": "Nubar",
    "cap": "Nubar",
    "page": "https://www.nubarcambridge.com/",
    "own": true
   },
   {
    "src": "https://images.squarespace-cdn.com/content/v1/57a1126603596e36d669f81a/1571329572053-J5TYMT5J6P1HPJXWJJK2/Lounge-Nubar.jpg?format=1500w",
    "by": "Nubar",
    "cap": "Nubar",
    "page": "https://www.nubarcambridge.com/",
    "own": true
   },
   {
    "src": "https://images.squarespace-cdn.com/content/v1/57a1126603596e36d669f81a/1472487258270-TMM4WMV10VBOTHXG2YZ4/Nubar_Patio_OutsideDining.jpg?format=1500w",
    "by": "Nubar",
    "cap": "Nubar",
    "page": "https://www.nubarcambridge.com/",
    "own": true
   }
  ]
 },
 {
  "id": "harvest",
  "name": "Harvest",
  "kind": "Restaurant and bar",
  "motif": "wine",
  "area": "Harvard",
  "address": "44 Brattle St",
  "lat": "42.37377",
  "lon": "-71.12183",
  "tags": [
   "wine",
   "patio"
  ],
  "blurb": "White-tablecloth New England cooking with a bar, tucked down a passage off Brattle Street.",
  "site": "https://www.harvestcambridge.com/",
  "hours": "Mon–Fri from 11:30, Sat–Sun from 11; dinner until 10, Sun until 9",
  "photos": [
   {
    "src": "https://images.squarespace-cdn.com/content/v1/6092f67f48d6c62e26133f8d/1625170359311-GIYQDX2DTISZ4DL7X041/PA-0050487_2015_06_15_Salafia_Harvest_Day01_0336.jpg?format=1500w",
    "by": "Harvest",
    "cap": "Harvest",
    "page": "https://www.harvestcambridge.com/",
    "own": true
   },
   {
    "src": "https://images.squarespace-cdn.com/content/v1/6092f67f48d6c62e26133f8d/13d79ce4-5db2-4cd1-b8c3-d2104bf5da01/Harvest+-+Beverage.png?format=1500w",
    "by": "Harvest",
    "cap": "Harvest",
    "page": "https://www.harvestcambridge.com/",
    "own": true
   },
   {
    "src": "https://images.squarespace-cdn.com/content/v1/6092f67f48d6c62e26133f8d/f0eba49f-3f99-40d9-84b1-9e11102ee7ac/26011-01-5295.jpg?format=1500w",
    "by": "Harvest",
    "cap": "Harvest",
    "page": "https://www.harvestcambridge.com/",
    "own": true
   }
  ]
 },
 {
  "id": "druid",
  "name": "The Druid",
  "kind": "Irish pub",
  "motif": "pint",
  "area": "Inman",
  "address": "1357 Cambridge St",
  "lat": "42.37376",
  "lon": "-71.10016",
  "tags": [
   "pub",
   "music",
   "late"
  ],
  "blurb": "Inman Square's small, dark Irish pub. Live music Monday, Wednesday, Thursday, Saturday and Sunday.",
  "site": "https://druidpub.com/",
  "hours": "Daily 11–2",
  "photos": [
   {
    "src": "https://media.base44.com/images/public/69f1c901a65050ae89d8b02c/6a2b4c40f_Screenshot2026-05-13at121044.png",
    "by": "The Druid",
    "cap": "The Druid",
    "page": "https://druidpub.com/",
    "own": true
   },
   {
    "src": "https://media.base44.com/images/public/69f1c901a65050ae89d8b02c/1d3c75936_Screenshot2026-05-13at121021.png",
    "by": "The Druid",
    "cap": "The Druid",
    "page": "https://druidpub.com/",
    "own": true
   },
   {
    "src": "https://media.base44.com/images/public/69f1c901a65050ae89d8b02c/c5430112a_Screenshot2026-05-13at120845.png",
    "by": "The Druid",
    "cap": "The Druid",
    "page": "https://druidpub.com/",
    "own": true
   },
   {
    "src": "https://media.base44.com/images/public/69f1c901a65050ae89d8b02c/6e6e23224_610727844_18498655798072867_5672987640371653342_n.jpg",
    "by": "The Druid",
    "cap": "The Druid",
    "page": "https://druidpub.com/",
    "own": true
   }
  ]
 },
 {
  "id": "ansibin",
  "name": "An Sibin",
  "kind": "Whiskey bar",
  "motif": "whiskey",
  "area": "Inman",
  "address": "1193 Cambridge St",
  "lat": "42.37338",
  "lon": "-71.09716",
  "site": "https://ansibin.net/",
  "hours": "Open until 2 AM",
  "tags": [
   "pub",
   "whiskey",
   "late"
  ],
  "blurb": "More than 140 whiskeys, Irish American pub food, and trivia, karaoke or music bingo most weeks.",
  "photos": [
   {
    "src": "https://sibincdn.azureedge.net/sibin/full_bar_aw_100_70.webp",
    "by": "An Sibin",
    "cap": "An Sibin",
    "page": "https://ansibin.net/",
    "own": true
   },
   {
    "src": "https://sibincdn.azureedge.net/sibin/bar_room_aw_100.webp",
    "by": "An Sibin",
    "cap": "An Sibin",
    "page": "https://ansibin.net/",
    "own": true
   },
   {
    "src": "https://sibincdn.azureedge.net/sibin/beer_and_shot_aw_100_70.webp",
    "by": "An Sibin",
    "cap": "An Sibin",
    "page": "https://ansibin.net/",
    "own": true
   }
  ]
 },
 {
  "id": "republik",
  "name": "New Republik",
  "kind": "Neighborhood bar",
  "motif": "pint",
  "area": "Inman",
  "address": "1172 Cambridge St",
  "lat": "42.37312",
  "lon": "-71.09698",
  "site": "https://www.newrepublikbar.com/",
  "hours": "Mon–Fri 5–2, Sat–Sun 12–2",
  "tags": [
   "neighborhood",
   "late"
  ],
  "blurb": "Successor to the People's Republik, with red barstools, craft beer and cocktails. Open until 2 AM every day of the year.",
  "menu": "https://www.newrepublikbar.com/menus/",
  "photos": [
   {
    "src": "https://www.newrepublikbar.com/img/inside-2040.webp",
    "by": "New Republik",
    "cap": "New Republik",
    "page": "https://www.newrepublikbar.com/",
    "own": true
   },
   {
    "src": "https://www.newrepublikbar.com/img/food/beers-1020x768.webp",
    "by": "New Republik",
    "cap": "New Republik",
    "page": "https://www.newrepublikbar.com/",
    "own": true
   },
   {
    "src": "https://www.newrepublikbar.com/img/food/drinks-1020x768.webp",
    "by": "New Republik",
    "cap": "New Republik",
    "page": "https://www.newrepublikbar.com/",
    "own": true
   }
  ]
 },
 {
  "id": "zuzu",
  "name": "Zuzu's Petals",
  "kind": "Wine bar",
  "motif": "wine",
  "area": "Inman",
  "address": "204 Hampshire St",
  "lat": "42.37313",
  "lon": "-71.10029",
  "site": "https://www.zuzuspetalscambridge.com/",
  "tags": [
   "wine"
  ],
  "blurb": "A wine and dessert bar on Hampshire Street.",
  "photos": [
   {
    "src": "https://static.wixstatic.com/media/4f5ea9_0fd40d6396444f2484e5d0848596c676~mv2.png/v1/fill/w_1200,h_800,al_c,q_80,enc_avif/4f5ea9_0fd40d6396444f2484e5d0848596c676~mv2.png",
    "by": "Zuzu's Petals",
    "cap": "Zuzu's Petals",
    "page": "https://www.zuzuspetalscambridge.com/",
    "own": true
   }
  ]
 },
 {
  "id": "satellite",
  "name": "Remnant Satellite",
  "kind": "Brewery taproom",
  "motif": "pint",
  "area": "Inman",
  "address": "877 Cambridge St",
  "lat": "42.37264",
  "lon": "-71.09148",
  "site": "https://www.remnantsomerville.com/satellite",
  "tags": [
   "beer",
   "neighborhood"
  ],
  "blurb": "Remnant Brewing's second home, in the room that used to be Atwood's Tavern.",
  "photos": [
   {
    "src": "https://images.squarespace-cdn.com/content/v1/5f8064635ef8ee4fb4a00e97/c70a8a8a-3a11-4bfa-87a3-0eff3af4ac83/moonrisingphotography-remnant-brewery-cambridge-ma-moon-rising-photography-8032.jpg?format=1500w",
    "by": "Remnant Satellite",
    "cap": "Remnant Satellite",
    "page": "https://www.remnantsomerville.com/satellite",
    "own": true
   },
   {
    "src": "https://images.squarespace-cdn.com/content/v1/5f8064635ef8ee4fb4a00e97/3e5742df-479f-43cd-b3f2-434e3a98c801/DSC_0020.jpg?format=1500w",
    "by": "Remnant Satellite",
    "cap": "Remnant Satellite",
    "page": "https://www.remnantsomerville.com/satellite",
    "own": true
   }
  ]
 },
 {
  "id": "lamplighter",
  "name": "Lamplighter Brewing",
  "kind": "Brewery taproom",
  "motif": "pint",
  "area": "Inman",
  "address": "284 Broadway",
  "lat": "42.36797",
  "lon": "-71.09793",
  "site": "https://lamplighterbrewing.com/",
  "hours": "Tue–Sat 11–12, Sun–Mon 11–10",
  "tags": [
   "beer"
  ],
  "blurb": "The original Lamplighter taproom, brewing on Broadway."
 },
 {
  "id": "statepark",
  "name": "State Park",
  "kind": "Neighborhood bar",
  "motif": "pint",
  "area": "Kendall",
  "address": "15 Hampshire St",
  "lat": "42.36624",
  "lon": "-71.09074",
  "site": "https://stateparkbar.com/",
  "hours": "Mon–Thu 2–1, Fri 2–2, Sat 10–2, Sun 10–1",
  "tags": [
   "dive",
   "neighborhood",
   "late"
  ],
  "blurb": "A dive-styled bar with a proper kitchen, out behind the labs at Kendall.",
  "photos": [
   {
    "src": "https://cdn.prod.website-files.com/64405780c79bf6df9a87061c/64947fb844819841eb798988_BOOTHS.jpg",
    "by": "State Park",
    "cap": "State Park",
    "page": "https://stateparkbar.com/",
    "own": true
   },
   {
    "src": "https://cdn.prod.website-files.com/64405780c79bf6df9a87061c/649480cc34c39e674004ef0d_PADDOCK%202.jpg",
    "by": "State Park",
    "cap": "State Park",
    "page": "https://stateparkbar.com/",
    "own": true
   },
   {
    "src": "https://cdn.prod.website-files.com/64405780c79bf6df9a87061c/64947e9e0229194a8bdd3bec_GREENHOUSE.jpg",
    "by": "State Park",
    "cap": "State Park",
    "page": "https://stateparkbar.com/",
    "own": true
   }
  ]
 },
 {
  "id": "flattop",
  "name": "Flat Top Johnny's",
  "kind": "Pool hall",
  "motif": "eight",
  "area": "Kendall",
  "lat": "42.36156",
  "lon": "-71.08505",
  "site": "https://www.flattopjohnnys.com/",
  "tags": [
   "games"
  ],
  "blurb": "Pool tables and pinball, back in Kendall Square since early 2024.",
  "photos": [
   {
    "src": "https://images.squarespace-cdn.com/content/v1/536145d2e4b0c0f6c53f6d5f/1704162183923-KYIT1RBYARNTAIEXEN68/2023-12-29+14%3A10%3A45.397.JPEG?format=1500w",
    "by": "Flat Top Johnny's",
    "cap": "Flat Top Johnny's",
    "page": "https://www.flattopjohnnys.com/",
    "own": true
   },
   {
    "src": "https://images.squarespace-cdn.com/content/v1/536145d2e4b0c0f6c53f6d5f/1704160899008-P2KENOG5NU2Q38ZVBZXX/IMG_9900.jpeg?format=1500w",
    "by": "Flat Top Johnny's",
    "cap": "Flat Top Johnny's",
    "page": "https://www.flattopjohnnys.com/",
    "own": true
   },
   {
    "src": "https://images.squarespace-cdn.com/content/v1/536145d2e4b0c0f6c53f6d5f/1517716195906-AJNB7AH27UW75SZ106M6/IMG_1386.JPG?format=1500w",
    "by": "Flat Top Johnny's",
    "cap": "Flat Top Johnny's",
    "page": "https://www.flattopjohnnys.com/",
    "own": true
   }
  ]
 },
 {
  "id": "glasshouse",
  "name": "Glass House",
  "kind": "Restaurant and bar",
  "motif": "coupe",
  "area": "Kendall",
  "address": "450 Kendall St",
  "lat": "42.36335",
  "lon": "-71.08167",
  "site": "https://www.glasshousecambridge.com/",
  "hours": "Tue–Fri 12–8:30",
  "tags": [
   "cocktails",
   "patio"
  ],
  "blurb": "New American restaurant and bar serving the after-work crowd.",
  "photos": [
   {
    "src": "https://images.getbento.com/accounts/8365293cd6d16acbb1c9f033cd2ba405/mediausers/custom_fields_galleries/images/QhaS5UnTzuWgpgUYWvYR_Main-Bar-Full.jpg?w=1200&fit=max&auto=compress,format&cs=origin",
    "by": "Glass House",
    "cap": "Glass House",
    "page": "https://www.glasshousecambridge.com/",
    "own": true
   },
   {
    "src": "https://images.getbento.com/accounts/8365293cd6d16acbb1c9f033cd2ba405/mediausers/custom_fields_galleries/images/qbUQMRjQsi8Rp27FeuUp_PDR-GOOD.jpg?w=1200&fit=max&auto=compress,format&cs=origin",
    "by": "Glass House",
    "cap": "Glass House",
    "page": "https://www.glasshousecambridge.com/",
    "own": true
   },
   {
    "src": "https://images.getbento.com/accounts/8365293cd6d16acbb1c9f033cd2ba405/media/images/657CM206523-53.jpg?w=1200&fit=crop&auto=compress,format&cs=origin&crop=focalpoint&fp-x=0.5&fp-y=0.5",
    "by": "Glass House",
    "cap": "Glass House",
    "page": "https://www.glasshousecambridge.com/",
    "own": true
   }
  ]
 },
 {
  "id": "bred",
  "name": "BRED Bar",
  "kind": "Cocktail bar and lounge",
  "motif": "coupe",
  "area": "Kendall",
  "address": "730 Main St",
  "site": "https://www.bredgourmet.com/",
  "tags": [
   "cocktails"
  ],
  "blurb": "The burger spot's full-service spinoff: dining room, cocktail bar and lounge, opened July 2026.",
  "photos": [
   {
    "src": "https://images.getbento.com/accounts/0b2b7d342481114f74ece0866e24fe0c/media/images/89343DSC_2274_3_1.jpg?w=1200&fit=crop&auto=compress,format&cs=origin&h=600",
    "by": "BRED Bar",
    "cap": "BRED Bar",
    "page": "https://www.bredgourmet.com/",
    "own": true
   },
   {
    "src": "https://images.getbento.com/accounts/0b2b7d342481114f74ece0866e24fe0c/media/images/68350DSC_0570.jpg?w=1200&fit=crop&auto=compress,format&cs=origin&crop=focalpoint&fp-x=0.5&fp-y=0.5",
    "by": "BRED Bar",
    "cap": "BRED Bar",
    "page": "https://www.bredgourmet.com/",
    "own": true
   },
   {
    "src": "https://images.getbento.com/accounts/0b2b7d342481114f74ece0866e24fe0c/media/images/17793DSC_2105.jpg?w=1200&fit=crop&auto=compress,format&cs=origin&crop=focalpoint&fp-x=0.5&fp-y=0.5",
    "by": "BRED Bar",
    "cap": "BRED Bar",
    "page": "https://www.bredgourmet.com/",
    "own": true
   }
  ],
  "lat": "42.36291",
  "lon": "-71.09557"
 },
 {
  "id": "gong",
  "name": "Gong Palace and Bar",
  "kind": "Restaurant and bar",
  "motif": "tiki",
  "area": "Kendall",
  "address": "11 Broad Canal Way",
  "tags": [
   "cocktails"
  ],
  "blurb": "Brand new in the old Commonwealth space beside the canal.",
  "note": "Reported open in December 2026, so details are still thin.",
  "lat": "42.36330",
  "lon": "-71.08264"
 },
 {
  "id": "shybird",
  "name": "Shy Bird",
  "kind": "All-day restaurant and bar",
  "motif": "coupe",
  "area": "Kendall",
  "address": "390 Third St",
  "lat": "42.36269",
  "lon": "-71.08399",
  "site": "https://www.shybird.com/",
  "tags": [
   "cocktails",
   "neighborhood"
  ],
  "blurb": "Coffee in the morning, rotisserie chicken and cocktails later on.",
  "photos": [
   {
    "src": "https://images.getbento.com/accounts/f27f750a2ca06a82a2d1d3bf42867187/media/images/97642Espresso_Martini_11--22-21_Edited_Selects-31_1.jpg?w=1200&fit=crop&auto=compress,format&cs=origin&crop=focalpoint&fp-x=0.5&fp-y=0.5",
    "by": "Shy Bird",
    "cap": "Shy Bird",
    "page": "https://www.shybird.com/",
    "own": true
   },
   {
    "src": "https://images.getbento.com/accounts/f27f750a2ca06a82a2d1d3bf42867187/media/images/7534Rotisserie_Chicken_1.jpg?w=1000&fit=max&auto=compress,format&h=1000",
    "by": "Shy Bird",
    "cap": "Shy Bird",
    "page": "https://www.shybird.com/",
    "own": true
   },
   {
    "src": "https://images.getbento.com/accounts/f27f750a2ca06a82a2d1d3bf42867187/media/images/99450Screen_Shot_2022-10-18_at_4.09.25_PM.png?w=1200&fit=crop&auto=compress,format&cs=origin&h=600",
    "by": "Shy Bird",
    "cap": "Shy Bird",
    "page": "https://www.shybird.com/",
    "own": true
   }
  ]
 },
 {
  "id": "locke",
  "name": "Locke Bar",
  "kind": "Bar",
  "motif": "coupe",
  "area": "Kendall",
  "lat": "42.36306",
  "lon": "-71.08323",
  "tags": [
   "cocktails",
   "patio"
  ],
  "blurb": "Neighborhood bar and restaurant on the Broad Canal in Kendall, with tables outside.",
  "site": "https://thelockebar.com/",
  "hours": "Mon–Sat 11–12, Sun 11–10",
  "address": "6 Broad Canal Way",
  "photos": [
   {
    "src": "https://static.spotapps.co/website_images/ab_websites/298985_website_v1/video_cover_new.jpg",
    "by": "Locke Bar",
    "cap": "Locke Bar",
    "page": "https://thelockebar.com/",
    "own": true
   },
   {
    "src": "https://static.spotapps.co/website_images/ab_websites/298985_website_v1/drinks_back.jpg",
    "by": "Locke Bar",
    "cap": "Locke Bar",
    "page": "https://thelockebar.com/",
    "own": true
   },
   {
    "src": "https://cdn.spotapps.co/spothopper/image/fetch/f_auto,q_auto:best,c_fit,h_1200/http://static.spotapps.co/spots/5e/8217fd4ecc4da5a2939acdcc3dea30/:original",
    "by": "Locke Bar",
    "cap": "Locke Bar",
    "page": "https://thelockebar.com/",
    "own": true
   },
   {
    "src": "https://cdn.spotapps.co/spothopper/image/fetch/f_auto,q_auto:best,c_fit,h_1200/http://static.spotapps.co/spots/64/56534eabcf48f2bd7502f67883066d/:original",
    "by": "Locke Bar",
    "cap": "Locke Bar",
    "page": "https://thelockebar.com/",
    "own": true
   }
  ]
 },
 {
  "id": "common",
  "name": "Cambridge Common",
  "kind": "Pub",
  "motif": "pint",
  "area": "Porter",
  "address": "1667 Mass Ave",
  "lat": "42.38207",
  "lon": "-71.11948",
  "site": "https://cambridgecommonrestaurant.com/",
  "hours": "Mon–Thu 12–12, Fri–Sat 12–1, Sun 11–12",
  "tags": [
   "pub",
   "beer",
   "neighborhood"
  ],
  "blurb": "Comfort food and a long draft list between Harvard and Porter. The Lizard Lounge is downstairs.",
  "photos": [
   {
    "src": "https://cambridgecommonrestaurant.com/wp-content/uploads/2023/03/Drew_Katz_Graffito_DEK02603-1024x683.jpg",
    "by": "Cambridge Common",
    "cap": "Cambridge Common",
    "page": "https://cambridgecommonrestaurant.com/",
    "own": true
   },
   {
    "src": "https://cambridgecommonrestaurant.com/wp-content/uploads/2023/03/Drew_Katz_Graffito_DEK02682.jpg",
    "by": "Cambridge Common",
    "cap": "Cambridge Common",
    "page": "https://cambridgecommonrestaurant.com/",
    "own": true
   },
   {
    "src": "https://cambridgecommonrestaurant.com/wp-content/uploads/2023/03/Drew_Katz_Graffito_DEK02591.jpg?id=1362",
    "by": "Cambridge Common",
    "cap": "Cambridge Common",
    "page": "https://cambridgecommonrestaurant.com/",
    "own": true
   }
  ]
 },
 {
  "id": "lizard",
  "name": "Lizard Lounge",
  "kind": "Music venue",
  "motif": "mic",
  "area": "Porter",
  "address": "1667 Mass Ave",
  "lat": "42.38214",
  "lon": "-71.11949",
  "site": "https://lizardloungeclub.com/",
  "tags": [
   "music"
  ],
  "blurb": "A red-lit basement music room underneath Cambridge Common.",
  "photos": [
   {
    "src": "https://lizardloungeclub.com/wp-content/uploads/LizardLounge-HomepageHero.jpg",
    "by": "Lizard Lounge",
    "cap": "Lizard Lounge",
    "page": "https://lizardloungeclub.com/",
    "own": true
   },
   {
    "src": "https://lizardloungeclub.com/wp-content/uploads/AboutImage-Updated2.jpg",
    "by": "Lizard Lounge",
    "cap": "Lizard Lounge",
    "page": "https://lizardloungeclub.com/",
    "own": true
   },
   {
    "src": "https://lizardloungeclub.com/wp-content/uploads/About-ImageGallery-Wall.jpg",
    "by": "Lizard Lounge",
    "cap": "Lizard Lounge",
    "page": "https://lizardloungeclub.com/",
    "own": true
   },
   {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Lizard_Lounge%2C_Cambridge_MA.jpg/960px-Lizard_Lounge%2C_Cambridge_MA.jpg",
    "by": "John Phelan",
    "lic": "CC BY 3.0",
    "cap": "Lizard Lounge",
    "page": "https://commons.wikimedia.org/wiki/File:Lizard_Lounge%2C_Cambridge_MA.jpg"
   }
  ]
 },
 {
  "id": "barcelona",
  "name": "Barcelona Wine Bar",
  "kind": "Wine bar",
  "motif": "wine",
  "area": "Porter",
  "address": "1688 Mass Ave",
  "lat": "42.38274",
  "lon": "-71.11984",
  "site": "https://www.barcelonawinebar.com/cambridge/home",
  "hours": "Mon–Wed 4–11, Thu–Fri 4–12, Sat 11–12, Sun 11–11",
  "tags": [
   "wine",
   "patio"
  ],
  "blurb": "Tapas and a deep Spanish wine list, with a late-night happy hour Monday to Thursday.",
  "photos": [
   {
    "src": "https://cdn.prod.website-files.com/6a624c64d99e2ed8f7444691/6b0706764c5803345ce29f3a_barcelona_cambridge_lr_0462-p-1080.avif",
    "by": "Barcelona Wine Bar",
    "cap": "Barcelona Wine Bar",
    "page": "https://www.barcelonawinebar.com/cambridge/home",
    "own": true
   },
   {
    "src": "https://cdn.prod.website-files.com/6a624c64d99e2ed8f7444691/6afdbd9f62cd6e97b9433cd7_Cambridge_BWB_Exterior_CB_TMG_107-p-1080.avif",
    "by": "Barcelona Wine Bar",
    "cap": "Barcelona Wine Bar",
    "page": "https://www.barcelonawinebar.com/cambridge/home",
    "own": true
   },
   {
    "src": "https://cdn.prod.website-files.com/6a624c64d99e2ed8f7444691/6b0706763fbe7d5ed7ad645a_barcelona_cambridge_lr_0630-p-1080.avif",
    "by": "Barcelona Wine Bar",
    "cap": "Barcelona Wine Bar",
    "page": "https://www.barcelonawinebar.com/cambridge/home",
    "own": true
   },
   {
    "src": "https://cdn.prod.website-files.com/6a624c64d99e2ed8f7444691/6b17086870dce6be05fcb0f3_barcelona_cambridge_lr_0371-p-1080.avif",
    "by": "Barcelona Wine Bar",
    "cap": "Barcelona Wine Bar",
    "page": "https://www.barcelonawinebar.com/cambridge/home",
    "own": true
   }
  ]
 },
 {
  "id": "abbey",
  "name": "The Abbey",
  "kind": "Neighborhood bar",
  "motif": "pint",
  "area": "Porter",
  "address": "1755 Mass Ave",
  "lat": "42.3851",
  "lon": "-71.11912",
  "site": "https://abbeyonlinestore.com/",
  "hours": "Mon–Fri 11–2, Sat–Sun 10–2",
  "tags": [
   "neighborhood",
   "late"
  ],
  "blurb": "A neighborhood bar near Porter where the kitchen runs until 1:30 AM.",
  "menu": "https://order.toasttab.com/online/abbey2cambridge",
  "photos": [
   {
    "src": "https://abbeyonlinestore.com/cdn/shop/files/abbey_cambridge_4_of_69.jpg?width=1200",
    "by": "The Abbey",
    "cap": "The Abbey",
    "page": "https://abbeyonlinestore.com/",
    "own": true
   },
   {
    "src": "https://d1w7312wesee68.cloudfront.net/ePQ00HU-mYszt1O4R4oh3KfJyJJ92z-nJ6uPV4xBEJQ/ext:webp/quality:85/preset:xxl/plain/s3://toast-sites-resources-prod/restaurantImages/32f33441-c921-4f2e-95f9-d5e53c1120ac/IMG_2060.jpeg",
    "by": "The Abbey",
    "cap": "The Abbey",
    "page": "https://order.toasttab.com/online/abbey2cambridge",
    "own": true,
    "pos": "68% 50%"
   }
  ]
 },
 {
  "id": "mccarthys",
  "name": "McCarthy's & Toad",
  "kind": "Irish pub",
  "motif": "pint",
  "area": "Porter",
  "address": "1912–1920 Mass Ave",
  "lat": "42.38906",
  "lon": "-71.11998",
  "site": "https://www.mccarthystoad.com/",
  "hours": "Mon–Wed 11:30–1, Thu–Fri 11:30–2, Sat 10:30–2, Sun 10:30–1",
  "tags": [
   "pub",
   "music",
   "late"
  ],
  "blurb": "An Irish pub joined to the revived Toad, Porter Square's beloved shoebox of a music room.",
  "photos": [
   {
    "src": "https://images.squarespace-cdn.com/content/v1/6744f851f921d560a22cdfc2/52c185a9-072a-42bc-8ff5-2dfa6e10c54c/Interior%26Exterior-3.jpg?format=1500w",
    "by": "McCarthy's & Toad",
    "cap": "McCarthy's & Toad",
    "page": "https://www.mccarthystoad.com/",
    "own": true
   },
   {
    "src": "https://images.squarespace-cdn.com/content/v1/6744f851f921d560a22cdfc2/506e7480-9949-41fe-b3e2-707b6b1816c7/Interior%26Exterior-1+%281%29.jpg?format=1500w",
    "by": "McCarthy's & Toad",
    "cap": "McCarthy's & Toad",
    "page": "https://www.mccarthystoad.com/",
    "own": true
   },
   {
    "src": "https://images.squarespace-cdn.com/content/v1/6744f851f921d560a22cdfc2/8fc07e56-6dbe-4427-88b1-68f4d5e372a0/McCarthysOpeningEdited-69.JPEG?format=1500w",
    "by": "McCarthy's & Toad",
    "cap": "McCarthy's & Toad",
    "page": "https://www.mccarthystoad.com/",
    "own": true
   }
  ]
 },
 {
  "id": "shine",
  "name": "Shine Square Pub",
  "kind": "Pub",
  "motif": "pint",
  "area": "Porter",
  "address": "Mass Ave, north of Porter",
  "lat": "42.39088",
  "lon": "-71.12259",
  "tags": [
   "pub"
  ],
  "blurb": "A pub on Mass Ave just past Porter Square.",
  "note": "There isn't much public information on this one."
 },
 {
  "id": "gustazo",
  "name": "Gustazo",
  "kind": "Cuban restaurant and bar",
  "motif": "tiki",
  "area": "Porter",
  "address": "2067 Mass Ave",
  "lat": "42.39136",
  "lon": "-71.1228",
  "site": "https://www.gustazo-cubancafe.com/cambridge/",
  "hours": "Tue–Thu 5–9, Fri 5–10, Sat 11–3 and 5–10, Sun 11–3 and 5–9",
  "tags": [
   "cocktails"
  ],
  "blurb": "Cuban kitchen with a full bar.",
  "photos": [
   {
    "src": "https://www.gustazo-cubancafe.com/wp-content/uploads/2019/03/cambridge-4-2048x1152.jpg",
    "by": "Gustazo",
    "cap": "Gustazo",
    "page": "https://www.gustazo-cubancafe.com/cambridge/",
    "own": true
   },
   {
    "src": "https://www.gustazo-cubancafe.com/wp-content/uploads/2019/03/cambridge-7-2048x1152.jpg",
    "by": "Gustazo",
    "cap": "Gustazo",
    "page": "https://www.gustazo-cubancafe.com/cambridge/",
    "own": true
   }
  ]
 },
 {
  "id": "paddys",
  "name": "Paddy's Lunch",
  "kind": "Dive bar",
  "motif": "pint",
  "area": "Porter",
  "address": "260 Walden St",
  "lat": "42.38593",
  "lon": "-71.13113",
  "site": "https://paddys34.com",
  "tags": [
   "dive",
   "pub"
  ],
  "blurb": "Family-owned since 1934 and tucked into a residential block of Walden Street.",
  "photos": [
   {
    "src": "https://paddys34.com/wp-content/uploads/2022/07/old-bar-photo-8.png",
    "by": "Paddy's Lunch",
    "cap": "Paddy's Lunch",
    "page": "https://paddys34.com",
    "own": true
   }
  ]
 },
 {
  "id": "joe",
  "name": "Joe Sent Me",
  "kind": "Neighborhood bar",
  "motif": "pint",
  "area": "Porter",
  "address": "2388 Mass Ave",
  "lat": "42.39692",
  "lon": "-71.12996",
  "site": "http://www.joe-sent-me.com/",
  "hours": "Mon 4–1, Tue–Sun 11:30–1",
  "tags": [
   "neighborhood",
   "sports",
   "late"
  ],
  "blurb": "North Cambridge local with wings, beer and the game on."
 },
 {
  "id": "tilde",
  "name": "Tilde",
  "kind": "Cafe and wine bar",
  "motif": "wine",
  "area": "Porter",
  "address": "2376 Mass Ave",
  "lat": "42.39677",
  "lon": "-71.1298",
  "site": "https://tildecambridge.com/",
  "hours": "Sun–Tue 8–8, Wed–Thu 8–10, Fri–Sat 8–12",
  "tags": [
   "wine"
  ],
  "blurb": "Coffee shop by day, wine bar by night, up in North Cambridge.",
  "photos": [
   {
    "src": "https://images.squarespace-cdn.com/content/v1/6629173d1d56fa01409d9af2/1793124707755-TN5XUWL4DDTO09ERN4C7/IMG_6143.jpeg?format=1500w",
    "by": "Tilde",
    "cap": "Tilde",
    "page": "https://tildecambridge.com/",
    "own": true
   },
   {
    "src": "https://images.squarespace-cdn.com/content/v1/6629173d1d56fa01409d9af2/1765297768102-FH5HGE3EQSTBD28ON0W2/%2540karlosjeri_Jaisirin-03.jpg?format=1500w",
    "by": "Tilde",
    "cap": "Tilde",
    "page": "https://tildecambridge.com/",
    "own": true
   },
   {
    "src": "https://images.squarespace-cdn.com/content/v1/6629173d1d56fa01409d9af2/1765297747514-0DQKZEDECAOFURQ1UPJ7/karlosjeri_Shirley_51.jpg?format=1500w",
    "by": "Tilde",
    "cap": "Tilde",
    "page": "https://tildecambridge.com/",
    "own": true
   }
  ]
 },
 {
  "id": "lampcx",
  "name": "Lamplighter CX",
  "kind": "Brewery taproom",
  "motif": "pint",
  "area": "East Cambridge",
  "address": "110 N First St",
  "lat": "42.37219",
  "lon": "-71.07533",
  "site": "https://lamplighterbrewing.com/",
  "hours": "Mon–Wed 1–10, Thu 1–12, Fri–Sat 12–12, Sun 12–10",
  "tags": [
   "beer"
  ],
  "blurb": "Lamplighter's second taproom, at Cambridge Crossing."
 },
 {
  "id": "lexington",
  "name": "The Lexington",
  "kind": "Rooftop bar",
  "motif": "coupe",
  "area": "East Cambridge",
  "address": "100 N First St",
  "lat": "42.37198",
  "lon": "-71.07547",
  "site": "https://www.thelexingtoncx.com/the-lexington-restaurant",
  "hours": "Mon–Sat 4–10",
  "tags": [
   "cocktails",
   "patio"
  ],
  "blurb": "Rooftop restaurant and cocktail bar at Cambridge Crossing.",
  "photos": [
   {
    "src": "https://images.squarespace-cdn.com/content/v1/6183a40c5d2bb96c554023f9/986e2acb-a1c3-4fcc-82f0-791cf64deccb/THE+LEXINGTON_BRIAN+SAMUELS+PHOTOGRAPHY_APRIL+2021-0606+copy.jpg?format=1500w",
    "by": "The Lexington",
    "cap": "The Lexington",
    "page": "https://www.thelexingtoncx.com/the-lexington-restaurant",
    "own": true
   },
   {
    "src": "https://images.squarespace-cdn.com/content/v1/6183a40c5d2bb96c554023f9/e5d55fbb-f3d9-41a3-a1d5-8d7c8a0d2c65/THE+LEXINGTON_BRIAN+SAMUELS+PHOTOGRAPHY_APRIL+2021-0305+copy.jpg?format=1500w",
    "by": "The Lexington",
    "cap": "The Lexington",
    "page": "https://www.thelexingtoncx.com/the-lexington-restaurant",
    "own": true
   },
   {
    "src": "https://images.squarespace-cdn.com/content/v1/6183a40c5d2bb96c554023f9/e8effb54-2638-4ddf-9841-b85ecaaee5ef/THE+LEXINGTON+AND+GEPPETTO_BRIAN+SAMUELS+PHOTOGRAPHY_JULY+2022-IMG_3310+copy.jpg?format=1500w",
    "by": "The Lexington",
    "cap": "The Lexington",
    "page": "https://www.thelexingtoncx.com/the-lexington-restaurant",
    "own": true
   }
  ]
 },
 {
  "id": "tap151",
  "name": "Tap 151",
  "kind": "Bar and grill",
  "motif": "pint",
  "area": "East Cambridge",
  "address": "151 N First St",
  "lat": "42.37267",
  "lon": "-71.07621",
  "hours": "Mon–Wed 11–12, Thu–Sat 11–1, Sun 10–12",
  "tags": [
   "neighborhood",
   "patio"
  ],
  "blurb": "Sports-friendly bar and grill with a big wraparound bar and a patio, in Cambridge Crossing.",
  "site": "https://tap151.com/",
  "photos": [
   {
    "src": "https://cdn.spotapps.co/spothopper/image/fetch/f_auto,q_auto:best,c_fit,h_1200/http://static.spotapps.co/spots/f3/824e341ef44dd9829577aecebe2599/:original",
    "by": "Tap 151",
    "cap": "Tap 151",
    "page": "https://tap151.com/",
    "own": true
   },
   {
    "src": "https://cdn.spotapps.co/spothopper/image/fetch/f_auto,q_auto:best,c_fit,h_1200/http://static.spotapps.co/spots/0b/d4ec62dbb6471888fdd71f63516cc6/:original",
    "by": "Tap 151",
    "cap": "Tap 151",
    "page": "https://tap151.com/",
    "own": true
   },
   {
    "src": "https://cdn.spotapps.co/spothopper/image/fetch/f_auto,q_auto:best,c_fit,h_1200/http://static.spotapps.co/spots/20/346c258f7f46d2a6c4b2d530657c74/:original",
    "by": "Tap 151",
    "cap": "Tap 151",
    "page": "https://tap151.com/",
    "own": true
   },
   {
    "src": "https://cdn.spotapps.co/spothopper/image/fetch/f_auto,q_auto:best,c_fit,h_1200/http://static.spotapps.co/spots/5d/04555cfc2849fd934d66b11bd0b3ee/:original",
    "by": "Tap 151",
    "cap": "Tap 151",
    "page": "https://tap151.com/",
    "own": true
   }
  ]
 },
 {
  "id": "cside",
  "name": "C-Side",
  "kind": "Cocktail bar",
  "motif": "coupe",
  "area": "East Cambridge",
  "address": "100 Cambridgeside Pl",
  "lat": "42.3686",
  "lon": "-71.07634",
  "tags": [
   "neighborhood",
   "cocktails",
   "wine"
  ],
  "blurb": "Cocktails, local beer and a surprisingly serious wine list at the CambridgeSide mall.",
  "site": "https://www.csidebar.com/",
  "hours": "Sun 11–7, Mon 1–8, Tue 12–8, Wed 12–9, Thu–Sat 11–9"
 },
 {
  "id": "mothership",
  "name": "Mothership",
  "kind": "Bar and restaurant",
  "motif": "pint",
  "area": "Alewife",
  "address": "125 Cambridgepark Dr",
  "lat": "42.39501",
  "lon": "-71.14612",
  "site": "https://www.mothershipalewife.com/",
  "hours": "Tue–Sun 11–9",
  "tags": [
   "neighborhood",
   "beer"
  ],
  "blurb": "The Alewife office park's own hangout.",
  "photos": [
   {
    "src": "https://images.squarespace-cdn.com/content/v1/64df76deebb45818382a08d5/f694d4ca-04ae-420e-abd6-f335911e2d4c/_MGL0162.jpg?format=1500w",
    "by": "Mothership",
    "cap": "Mothership",
    "page": "https://www.mothershipalewife.com/",
    "own": true
   },
   {
    "src": "https://images.squarespace-cdn.com/content/v1/64df76deebb45818382a08d5/71664142-adbf-4dbd-b26f-fe46afa3b1da/_MGL4209.jpg?format=1500w",
    "by": "Mothership",
    "cap": "Mothership",
    "page": "https://www.mothershipalewife.com/",
    "own": true
   },
   {
    "src": "https://images.squarespace-cdn.com/content/v1/64df76deebb45818382a08d5/027ef4f8-41b9-457b-96ee-df2478a20f65/_MGL2629.jpg?format=1500w",
    "by": "Mothership",
    "cap": "Mothership",
    "page": "https://www.mothershipalewife.com/",
    "own": true
   }
  ]
 },
 {
  "id": "topmix",
  "name": "Top Mix",
  "kind": "Bar and kitchen",
  "motif": "coupe",
  "area": "Alewife",
  "address": "50 Cambridgepark Dr",
  "lat": "42.39453",
  "lon": "-71.14412",
  "site": "https://topmixbar.com/",
  "hours": "Sun–Thu 11–11, Fri–Sat 11–1",
  "tags": [
   "cocktails"
  ],
  "blurb": "Bar and kitchen a short walk from Alewife station."
 },
 {
  "id": "freshpond",
  "name": "Fresh Pond Beer Garden",
  "kind": "Beer garden",
  "motif": "pint",
  "area": "Alewife",
  "address": "168 Alewife Brook Pkwy",
  "lat": "42.39152",
  "lon": "-71.13922",
  "tags": [
   "beer",
   "patio"
  ],
  "blurb": "An outdoor beer garden by the Fresh Pond shops, with food trucks, games and room for dogs.",
  "note": "Not open right now. It skipped the 2026 season, and its website says it hopes to return.",
  "site": "https://www.freshpondbeergarden.com/",
  "photos": [
   {
    "src": "https://images.squarespace-cdn.com/content/v1/6627f93c50fb8270335b228c/cc8e7e36-2d0b-4008-86b5-b9299867ecd2/fpbg_mainimage.jpg?format=1500w",
    "by": "Fresh Pond Beer Garden",
    "cap": "Fresh Pond Beer Garden",
    "page": "https://www.freshpondbeergarden.com/",
    "own": true
   },
   {
    "src": "https://images.squarespace-cdn.com/content/v1/6627f93c50fb8270335b228c/2638acfd-50d5-49bd-8f33-d53eb4bb4650/tapedits.jpg?format=1500w",
    "by": "Fresh Pond Beer Garden",
    "cap": "Fresh Pond Beer Garden",
    "page": "https://www.freshpondbeergarden.com/",
    "own": true
   }
  ]
 }
];
