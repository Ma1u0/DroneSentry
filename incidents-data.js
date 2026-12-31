// Shared incident data used by map.js and heatmap.js
// Edit this file to add/update incidents - both the map and heatmap will update automatically.
const incidentsData = [
   
 /* =========================
       B E L G I U M
    ========================= */

 {
    lat: 50.45731,
    lng: 6.22138,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'militarybases',
    year: '2025',
    month: '10',
    popupType: 'Drone sighting', // shown in popup
    date: '03 Oct 2025, before 01:45',
    details: "15 drones were spotted by chance due to the test of anti drone equipment was tested",
    link: "https://www.vrt.be/vrtnws/en/2025/10/03/drones-spotted-above-belgian-military-bases/",
    country: "Elsenborn Military Base, Belgium 🇧🇪",
    note: "The Belgian security service considers Russia to be behind the drones",
    noteLink: "https://www.vrt.be/vrtnws/en/2025/11/05/belgian-security-services-convinced-russia-is-behind-the-drone-i/"
  },

    {
  lat: 50.23922,
  lng: 5.50552,
  type: 'drone',        // used for filtering
  risk: 'orange',
  place: 'militarybases',
  year: '2025',
  month: '10',
  country: "Marche-en-Famenne Air Base, Belgium 🇧🇪ª",

  note: "The Belgian security service considers Russia to be behind the drones",
  noteLink: "https://www.vrt.be/vrtnws/en/2025/11/05/belgian-security-services-convinced-russia-is-behind-the-drone-i/",

  incidents: [
    {
      popupType: 'Drone sighting',
      date: '25 Oct 2025, evening',
      details: "Four to five drones, flying above critical areas of the base, were reported by soldiers",
      link: "https://www.vrt.be/vrtnws/en/2025/10/29/drones-spotted-above-belgian-military-base/"
    },
    {
      popupType: 'Drone sighting',
      date: '28 Oct 2025',
      details: "Several drones have been spotted over the air base",
      link: "https://www.vrt.be/vrtnws/en/2025/10/29/drones-spotted-above-belgian-military-base/"
    }
  ]
},

  {
  lat: 50.24550,
  lng: 4.62085,
  type: 'drone',        // used for filtering
  risk: 'orange',
  place: 'militarybases',
  year: '2025',
  month: ['10', '11'],
  country: "Florennes Air Base, Belgium 🇧🇪ª",

  note: "Florennes air base is home to Belgium's F-35 jets <br><br> The Belgian security service considers Russia to be behind the drones",
  noteLink: "https://www.vrt.be/vrtnws/en/2025/11/05/belgian-security-services-convinced-russia-is-behind-the-drone-i/",

  incidents: [
    {
      popupType: 'Drone sighting',
      date: '30 Oct 2025, 20:30',
      details: "Employees at the base and local police report seeing drone-like lights",
      link: "https://www.rtbf.be/article/intrusions-de-drones-dans-l-espace-aerien-suspicion-de-vol-de-drones-a-proximite-de-la-base-aerienne-de-florennes-11627078"
    },
    {
      popupType: 'Drone sighting',
      date: ' 04 Nov 2025, 20:30',
      details: "Local citizens reported drones over the air base",
      link: "https://www.vrt.be/vrtnws/en/2025/11/05/air-traffic-halted-last-night-due-to-drones-at-brussels-airport/"
    },
     {
      popupType: 'Drone sighting',
      date: '06 Nov 2025, evening, before 21:30',
      details: "Drone sighting close to the Air Base. The police can't confirm that sighting but considers it to be very likely true",
      link: "https://vrtnws.be/p.Pqn1MwxDy#bGl2ZWJsb2dfaXRlbV8xNzYyNDYxMDA1NDQ4"
    }
  ]
},

{
  lat: 51.17255,
  lng: 5.45203,
  type: 'drone',        // used for filtering
  risk: 'orange',
  place: 'militarybases',
  year: '2025',
  month: '11',
  country: "Kleine-Brogel Air Base, Belgium 🇧🇪",

  note: "Kleine-Brogel is a NATO-used base and is believed to be home to US nuclear weapons <br><br> The Belgian security service considers Russia to be behind the drones",
  noteLink: "https://www.vrt.be/vrtnws/en/2025/11/05/belgian-security-services-convinced-russia-is-behind-the-drone-i/",

  incidents: [
    {
      popupType: 'Drone sighting',
      date: '01 Nov 2025, night',
      details: "The police got three reports of a drone. Belgian Minister of Defence, Theo Francken, says that those drones had targeted Kleine-Brogel and didn't coincidentally end up there <br> A drone jammer was used but was unsuccessful ",
      link: "https://x.com/franckentheo/status/1984908846339391647?s=61"
    },
    {
      popupType: 'Drone sighting',
      date: '04 Nov 2025, ~18:30',
      details: "Local citizens reported the sighting of six drones near the base, the police found two once they arrived",
      link: "https://www.vrt.be/vrtnws/en/2025/11/05/air-traffic-halted-last-night-due-to-drones-at-brussels-airport/"
    }
  ]
},
    
 {
    lat: 51.12018,
    lng: 5.30705,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2025',
    month: '11',
    popupType: 'Drone sighting', // shown in popup
    date: 'Weekend of 01-02 Nov 2025',
    details: "Drones were spotted over the airfield <br> Beverlo is a former military airfield ",
    link: "https://www.bbc.com/news/articles/c20e8qzllewo",
    country: "Beverlo Airfield, Belgium 🇧🇪",
    note: "The Belgian security service considers Russia to be behind the drones",
    noteLink: "https://www.vrt.be/vrtnws/en/2025/11/05/belgian-security-services-convinced-russia-is-behind-the-drone-i/"
  },

    {
  lat: 51.20031,
  lng: 2.87392,
  type: 'drone',        // used for filtering
  risk: 'orange',
  place: 'airports',
  year: '2025',
  month: '11',
  country: "Ostend Airport, Belgium 🇧🇪",

  note: "The Belgian security service considers Russia to be behind the drones",
  noteLink: "https://www.vrt.be/vrtnws/en/2025/11/05/belgian-security-services-convinced-russia-is-behind-the-drone-i/",

  incidents: [
    {
      popupType: 'Drone sighting',
      date: '01 Nov 2025',
      details: "Drones were spotted",
      link: "https://www.bbc.com/news/articles/c20e8qzllewo"
    },
    {
      popupType: 'Drone sighting',
      date: '04 Nov 2025, ~19:00',
      details: "Drones were spotted",
      link: "https://www.reuters.com/world/belgium-scrambles-address-airport-closures-caused-by-drones-2025-11-05/"
    }
  ]
},

{
  lat: 51.18895,
  lng: 4.46305,
  type: 'drone',        // used for filtering
  risk: 'orange',
  place: 'airports',
  year: '2025',
  month: '11',
  country: "Antwerp Airport, Belgium 🇧🇪",

  note: "The Belgian security service considers Russia to be behind the drones",
  noteLink: "https://www.vrt.be/vrtnws/en/2025/11/05/belgian-security-services-convinced-russia-is-behind-the-drone-i/",

  incidents: [
    {
      popupType: 'Drone sighting',
      date: '01 Nov 2025',
      details: "A drone endangered a landing plane",
      link: "https://www.brusselstimes.com/1822518/another-drone-spotted-over-antwerp-airport-and-flemish-military-base"
    },
    {
      popupType: 'Drone sighting',
      date: '04 Nov 2025, ~19:00',
      details: "Drones were spotted forcing the airport to close",
      link: "https://www.reuters.com/world/belgium-scrambles-address-airport-closures-caused-by-drones-2025-11-05/"
    }
  ]
},

     {
    lat: 51.00058,
    lng: 5.08322,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2025',
    month: '11',
    popupType: 'Drone sighting', // shown in popup
    date: '04 Nov 2025, ~21:30 ',
    details: "Police and military security services confirmed the sighting of four drones over the base ",
    link: "https://www.vrt.be/vrtnws/nl/2025/11/05/drones-boven-luchtmachtbasis-schaffen/",
    country: "Schaffen air base, Belgium 🇧🇪",
    note: "The Belgian security service considers Russia to be behind the drones",
    noteLink: "https://www.vrt.be/vrtnws/en/2025/11/05/belgian-security-services-convinced-russia-is-behind-the-drone-i/"
  },

  {
    lat: 50.81528,
    lng: 5.18589,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2025',
    month: '11',
    popupType: 'Drone sighting', // shown in popup
    date: ' 04 / 05 Nov 2025, 23:00 / 02:00 ',
    details: "A single drone has been seen twice over the school by both the students and patrols ",
    link: "https://www.vrt.be/vrtnws/nl/2025/11/07/voorbije-2-nachten-ook-drone-gespot-boven-koninklijke-school-voo/",
    country: "Royal School for Non-Commissioned Officers, Sint-Truiden, Belgium 🇧🇪",
    note: "The Belgian security service considers Russia to be behind the drones",
    noteLink: "https://www.vrt.be/vrtnws/en/2025/11/05/belgian-security-services-convinced-russia-is-behind-the-drone-i/"
  },


{
  lat: 50.63821,
  lng: 5.44095,
  type: 'drone',        // used for filtering
  risk: 'orange',
  place: 'airports',
  year: '2025',
  month: '11',
  country: "Liége Airport, Belgium 🇧🇪",

  note: "Liége airport is a major cargo hub <br><br> The Belgian security service considers Russia to be behind the drones",
  noteLink: "https://www.vrt.be/vrtnws/en/2025/11/05/belgian-security-services-convinced-russia-is-behind-the-drone-i/",

  incidents: [
    {
      popupType: 'Drone sighting / airport closure',
      date: '4 Nov 2025, ~21:30 ',
      details: "Liége airport has been closed after the sighting of a drone",
      link: "https://www.vrt.be/vrtnws/nl/liveblog/niet-alleen-boven-eindhoven-ook-boven-volkel-zijn-opnieuw-drone~1762286776579/"
    },
    {
      popupType: 'Drone sighting / airport closure',
      date: '06 Nov 2025, 22:00 - 23:20',
      details: "Air traffic was halted following a drone sighting at the airport",
      link: "https://vrtnws.be/p.Pqn1MwxDy#bGl2ZWJsb2dfaXRlbV8xNzYyNDY5NDc4OTY5"
    },
    {
      popupType: 'Drone sighting / airport closure',
      date: ' 07 Nov 2025, 06:56 - 08:00',
      details: " Air traffic was halted following a drone sighting at the airport",
      link: "https://vrtnws.be/p.Pqn1MwxDy#bGl2ZWJsb2dfaXRlbV8xNzYyNDk3OTEyNzM5"
    },
    {
      popupType: 'Drone sighting / airport closure',
      date: '08 Nov 2025, 19:00 - 19:30',
      details: "Air traffic was halted following a drone sighting at the airport",
      link: "https://vrtnws.be/p.Pqn1MwxDy#bGl2ZWJsb2dfaXRlbV8xNzYyNjI4MzgzMzU1"
    },
     {
      popupType: 'Drone sighting / airport closure',
      date: '09 Nov 2025, 19:30 - 20:25',
      details: "Air traffic was halted following three drone sightings at the airport",
      link: "https://vrtnws.be/p.Pqn1MwxDy#bGl2ZWJsb2dfaXRlbV8xNzYyNzE1MzU4OTIw"
    }
  ]
},

    
{
  lat: 50.90090,
  lng: 4.48097,
  type: 'drone',        // used for filtering
  risk: 'orange',
  place: 'airports',
  year: ['2025', '2026'],
  month: ['11', '09'],
  country: "Brussels Airport, Belgium 🇧🇪",

  note: "The Belgian security service considers Russia to be behind the drones",
  noteLink: "https://www.vrt.be/vrtnws/en/2025/11/05/belgian-security-services-convinced-russia-is-behind-the-drone-i/",

  incidents: [
    {
      popupType: 'Drone sighting / airport closure',
      date: '04 Nov 2025, ~20:00 - ~21:20; ~21:50 - ~23:30 ',
      details: "A drone has been reported shortly before 20:00 which caused the airspace to be closed. The airspace was later closed again due to another drone sighting",
      link: "https://www.vrt.be/vrtnws/nl/liveblog/niet-alleen-boven-eindhoven-ook-boven-volkel-zijn-opnieuw-drone~1762286776579/"
    },
    {
      popupType: 'Drone sighting / airport closure',
      date: '06 Nov 2025, 21:20 - 22:00',
      details: "The airport was closed following a drone sighting over the airport",
      link: "https://vrtnws.be/p.Pqn1MwxDy#bGl2ZWJsb2dfaXRlbV8xNzYyNDYyMDI5NDQw"
    },
  ]
},

     {
    lat: 50.86459,
    lng: 4.69377,
    type: 'drone',      // used for filtering
    risk: 'green',
    place: 'militarybases',
    year: '2025',
    month: '11',
    popupType: 'Drone sighting', // shown in popup
    date: ' 05 Nov 2025, 18:15 ',
    details: "The police got notified about drones near the Heverlee barracks but the police could't verify these sightings once they arrived ",
    link: "https://today.rtl.lu/news/world/a/2352410.html",
    country: "Heverlee Barracks, Belgium 🇧🇪",
  },

    
  {
    lat: 51.20158,
    lng: 5.04505,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'infrastructure',
    year: '2025',
    month:'11',
    popupType: 'Drone sighting', // shown in popup
    date: ' 06 Nov 2025, evening, before 21:30 ',
    details: "The police confirms a drone flying over the SCK CEN nuclear research center. The drone later flew over the European School in Mol",
    link: "https://vrtnws.be/p.Pqn1MwxDy#bGl2ZWJsb2dfaXRlbV8xNzYyNDYxMDY0MzMw",
    country: "Mol, Belgium 🇧🇪",
    note: "The Belgian security service considers Russia to be behind the drones",
    noteLink: "https://www.vrt.be/vrtnws/en/2025/11/05/belgian-security-services-convinced-russia-is-behind-the-drone-i/"
  },

  {
    lat: 51.29547,
    lng: 4.31852,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'infrastructure',
    year: '2025',
    month: '11',
    popupType: 'Drone sighting', // shown in popup
    date: ' 06 Nov 2025, evening ',
    details: "The port police confirms the sighting of drones but can't give further details",
    link: "https://vrtnws.be/p.Pqn1MwxDy#bGl2ZWJsb2dfaXRlbV8xNzYyNDk3MDQ3MDc3",
    country: "Port of Antwerp, Belgium 🇧🇪",
    note: "The Belgian security service considers Russia to be behind the drones",
    noteLink: "https://www.vrt.be/vrtnws/en/2025/11/05/belgian-security-services-convinced-russia-is-behind-the-drone-i/"
  },

      {
    lat: 50.75114,
    lng: 4.04221,
    type: 'drone',      // used for filtering
    risk: 'green',
    place: 'others',
    year: '2025',
    month: '11',
    popupType: 'Drone sighting', // shown in popup
    date: ' 08 Nov 2025 ',
    details: "Multiple drone sightings were reported but the police couldn't verify them yet <br> Reports came from Heikruis, Herfelingen, Herne, and Tollembeek",
    link: "https://www.vrt.be/vrtnws/nl/2025/11/09/meldingen-van-drones-in-buurt-van-satcom-bollen-van-navo-in-kest/",
    country: "Pajottegem, Belgium 🇧🇪",
    note: "The Kester NATO Setcom base is close to the locations of the reported drones",
  },

      {
    lat: 51.31112,
    lng: 4.26432,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'infrastructure',
    year: '2025',
    month: '11',
    popupType: 'Drone sighting', // shown in popup
    date: ' 09 Nov 2025, ~22:00 - ~23:00 ',
    details: "Three drones have been reported shortly before 22:00, later two more drones have been discovered",
    link: "https://www.politico.eu/article/drones-spotted-belgium-nuclear-plant-doel-airspace-incursions/",
    country: "Doel Nuclear Power Plant, Belgium 🇧🇪",
    note: "The Belgian security service considers Russia to be behind the drones",
    noteLink: "https://www.vrt.be/vrtnws/en/2025/11/05/belgian-security-services-convinced-russia-is-behind-the-drone-i/"
  },

  /* =========================
       B U L G A R I A
    ========================= */

  {
    lat: 43.75,
    lng: 28.1,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'infrastructure',
    year: '2026',
    month: '08',
    popupType: 'Crash site', // shown in popup
    date: ' 08 Aug 2026, 08:10',
    details: "Romanian police heard a drone, which entered Bulgaria through Romanian airspace and exploded around 100m from the Romanian border. <br> The crash site was just 200m from the Romanian and 1000m from the Bulgarian compressor station of the Trans-Balkan gas pipeline. The drone wasn‘t identified in Romanian or Bulgarian airspace. <br> No damage or casualties were caused by the explosion according to Prime Minister Radev",
    link: "https://bntnews.bg/news/pm-rumen-radev-a-drone-has-entered-bulgarian-airspace-exploded-near-compressor-station-1407083news.html",
    country: "Kardam, Bulgaria 🇧🇬",
    },

      {
    lat: 43.25854,
    lng: 28.03221,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '08',
    popupType: 'Crash site', // shown in popup
    date: ' 26 Aug 2026, around 01:30',
    details: "Border Police were dispatched to Kabakum Beach following reports of a drone crash. The drone contained no explosive material",
    link: "https://www.bta.bg/en/news/bulgaria/1192191-bulgarian-navy-destroys-unmanned-aerial-vehicles-in-the-black-sea-region",
    country: "Kabakum Beach, Bulgaria 🇧🇬",
    },

    
      {
    lat: 42.15051,
    lng: 27.91389,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '08',
    popupType: 'Crash site', // shown in popup
    date: ' 25 Aug 2026',
    details: "An electric reconnaissance drone was found in the waters between Tsarevo and Varvara. The drone posed to no danger ",
    link: "https://www.bta.bg/en/news/bulgaria/1192191-bulgarian-navy-destroys-unmanned-aerial-vehicles-in-the-black-sea-region",
    country: "Southeastern Black Sea coast, Bulgaria 🇧🇬",
    },

      {
    lat: 42.56,
    lng: 27.636667,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '08',
    popupType: 'Crash site', // shown in popup
    date: ' 26 Aug 2026',
    details: "A navy team was called to Pomorie after an unknown object was reported in the waters, which was later confirmed to be a drone. The drone was destroyed at sea",
    link: "https://www.bta.bg/en/news/bulgaria/1192191-bulgarian-navy-destroys-unmanned-aerial-vehicles-in-the-black-sea-region",
    country: "Pomorie, Bulgaria 🇧🇬",
    },

  {
    lat: 43.10694,
    lng: 27.92444,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '08',
    popupType: 'Crash site', // shown in popup
    date: ' 26 Aug 2026',
    details: "The military located a drone in the Black Sea in the Pasha Dere area and destroyed it at sea",
    link: "https://www.bta.bg/en/news/bulgaria/1192191-bulgarian-navy-destroys-unmanned-aerial-vehicles-in-the-black-sea-region",
    country: "Pasha Dere, Bulgaria 🇧🇬",
    },

  {
lat: 42.883,
lng: 29.475,
type: 'vessel',        // used for filtering
risk: 'orange',
place: 'others',
year: '2026',
month: 10,
popupType: 'Vessel attack', // shown in popup
date: ' 06 Oct 2026, around 03:00',
details: "Two Turkish-owned vessels were attacked within Bulgarian exclusive econimic waters, around 70 nautical miles East of Byala. One vessel was the Togo-flagged ALFA WATAN travelling from Turkey to Sulina, Romania. The vessel sank following the damage and so far no survivors have been found. The second vessel was the Palau-flagged ABLE which caught fire following the attack. All 18 sailors have survived but two of them had to hospitalised. The cargo of the ships is unknown. <br><br> Bulgaria will invoke neither NATO Article IV nor V  ",
link: "https://www.euronews.com/2026/10/06/drones-hit-two-ships-off-coast-of-bulgaria-as-government-calls-emergency-meeting",
country: "ALFA WATAN 🇹🇷 / ABLE 🇹🇷, Bulgarian EEZ, Bulgaria 🇧🇬",
    },

     {
lat:  42.8754,
lng:  28.2902,
type: 'vessel',        // used for filtering
risk: 'orange',
place: 'others',
year: '2026',
month: 10,
popupType: 'Vessel attack', // shown in popup
 date: '13 Oct 2026, ~01:30',
details: "Around 01:30 the Ukrainian-owned vessel CHELSEA 3, which sailed under Maltese flag, and the Turkish owned AZOV CONCORD, which wass sailing under the flag of St. Vincent and the Grenadines, were struck by drones. <br><br> CHELSEA 3 was sailing from Giresun, Turkey to Giurgiuleşti, Moldova until it was ultimately hit by three drones around 33 kilometers from the Bulgarian coast. <br> The crew was rescued and only 5 members suffered minor injuries. <br><br> PM Radev said that it is unknown who was responsible for the incidents but that it benefits Russia the most. <br> The Russian ambassador to Bulgaria was summoned following these (Bulgarian EEZ near Krapez and Bjala) incidents ",
link: "https://www.reuters.com/world/europe/drone-sinks-ship-off-bulgaria-coast-prime-minister-says-2026-10-13/",
country: "CHELSEA 3 🇲🇹, Bulgarian EEZ, Bulgaria 🇧🇬",
    },

   
     {
lat:   43.6260,
lng:   28.9517,
type: 'vessel',        // used for filtering
risk: 'orange',
place: 'others',
year: '2026',
month: 10,
popupType: 'Vessel attack', // shown in popup
 date: '13 Oct 2026, ~01:30',
details: "Around 01:30 the Ukrainian-owned vessel CHELSEA 3, which sailed under Maltese flag, and the Turkish owned AZOV CONCORD, which wass sailing under the flag of St. Vincent and the Grenadines, were struck by drones. <br><br> AZOV CONCORD was sailing from Brăila, Romania to Izmir, Turkey. One of the crew members was rescued, the rest is missing. <br><br> PM Radev said that it is unknown who was responsible for the incidents but that it benefits Russia the most. <br> The Russian ambassador to Bulgaria was summoned following these (Bulgarian EEZ near Krapez and Bjala) incidents ",
link: "https://www.reuters.com/world/europe/drone-sinks-ship-off-bulgaria-coast-prime-minister-says-2026-10-13/",
country: "AZOV CONCORD 🇹🇷, Bulgarian EEZ, Bulgaria 🇧🇬",
    },

        {
lat:   43.285,
lng:   28.873,
type: 'vessel',        // used for filtering
risk: 'orange',
place: 'others',
year: '2026',
month: 10,
popupType: 'Vessel attack', // shown in popup
 date: '28 Oct 2026, shortly before 13:00',
details: "Shortly before 13:00, three maritime drones struck the Liberian-flagged CONTSHIP JET, a container ship, on its way from Haifa, Israel to Constanța, Romania. The crew was evacuated ",
link: "https://apnews.com/article/bulgaria-drone-attack-container-ship-black-sea-357e91838a3695acb39d3e361bc2fe72",
country: "CONTSHIP JET 🇱🇷, Bulgarian EEZ, Bulgaria 🇧🇬",
    },

           {
lat:  42.889048,
lng:  29.108469,
type: 'vessel',        // used for filtering
risk: 'orange',
place: 'others',
year: '2026',
month: 10,
popupType: 'Vessel attack', // shown in popup
 date: '16 Nov 2026, 09:15',
details: "The Somali-flagged vessel was carrying 3000 metric tons of wheat and was sailing from Tulcea, Romania to Egypt. The crew abandoned the ship after being struck by a drone.",
link: "https://www.reuters.com/world/cargo-ship-sinking-black-sea-off-bulgaria-says-transport-ministry-2026-11-16/",
country: "BETUL8 🇸🇴, Bulgarian EEZ, Bulgaria 🇧🇬",
    },
  
 
   /* =========================
       C Z E C H I A
    ========================= */
    {
    lat: 49.74390,
    lng: 15.33811,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2025',
    month: '09',
    approxLocation: true, // no specific base was named - lat/lng is just a rough country-center placeholder, so keep this out of the subdivision map
    popupType: 'Drone sighting', // shown in popup
    date: '10 Sep 2025',
    details: "On September 10th, the Czech army reported an growing number of drone sightings over it's military bases. No further details were provided",
    link: "https://www.reuters.com/business/aerospace-defense/russias-suspected-hybrid-war-puts-european-air-defences-test-2025-11-05/",
    country: "Czech Republic 🇨🇿"
  },
    
 /* =========================
       D E N M A R K
    ========================= */

  {
    lat: 55.60913,
    lng: 12.65098,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'airports',
    year: '2025',
    month: '09',
    popupType: 'Drone sighting / airport closure', // shown in popup
    date: '22 Sep 2025, flights halted ~20:26â€“00:30',
    details: "Copenhagen Airport was temporarily closed after twoâ€“three drones were spotted. Danish authorities said that the drones were operated by a 'capable actor.' <br><br> Invoking NATO Article 4 was considered but ultimately Denmark decided against it",
    link: "https://news.sky.com/story/flights-suspended-at-copenhagen-airport-after-drone-sightings-13436457",
    country: "Copenhagen Airport, Denmark 🇩🇰",
    note: "The Danish PM says only one country could threaten Denmark and the Defence Intelligence Service says that Russia is engaging in hybrid warfare against Denmark",
    noteLink: "https://www.npr.org/2025/10/03/nx-s1-5561990/denmark-russia-drones-hybrid-war"
  },

  
{
  lat: 57.08644,
  lng: 9.86798,
  type: 'drone',        // used for filtering
  risk: 'orange',
  place: 'airports',
  year: '2025',
  month: ['09', '11'],
  country: "Aalborg Airport, Denmark 🇩🇰",

  note: "Aalborg airport is both a publicly and militarily used airport <br><br> The Danish PM says only one country could threaten Denmark and the Defence Intelligence Service says that Russia is engaging in hybrid warfare against Denmark",
   noteLink: "https://www.npr.org/2025/10/03/nx-s1-5561990/denmark-russia-drones-hybrid-war",

  incidents: [
    {
      popupType: 'Drone sighting / airport closure',
      date: '24 Sep 2025,, 21:45 -  ~3:00; airspace closed ~23:16- ~03:15',
      details: "Multiple unidentified drones reported on the area of the Aalborg airport. Authorities claim the pattern was similar to the accident in Copenhagen",
      link: "https://www.dr.dk/nyheder/indland/droner-set-over-koebenhavns-lufthavn?focusId=10234855"
    },
    {
      popupType: 'Suspected false alarm / airport closure',
      date: '25 Sep 2025, ~23:40â€“00:35',
      details: "Air traffic was halted following a suspected drone observation by the police. Police wasn't able to confirm their sighting",
      link: "https://www.dr.dk/nyheder/indland/droner-set-over-koebenhavns-lufthavn?focusId=10242688"
    },
    {
      popupType: 'Drone sighting / airport closure',
      date: '14 Nov 2025, 21:30â€“23:10',
      details: "Air traffic halted after possible drone sighting",
      link: "https://www.anews.com.tr/europe/2025/11/17/drone-alert-temporarily-shuts-danish-airport"
    }
  ]
},
  
  {
    lat: 56.29746,
    lng: 9.12463,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'airports',
    year: '2025',
    month: '09',
    popupType: 'Drone sighting / airport closure', // shown in popup
    date: '24 Sep 2025, 20:15',
    details: "One or two drones were seen over the air base. The drones weren't taken down",
    link: "https://www.france24.com/en/europe/20250927-new-drones-sighted-over-denmark-s-largest-military-base",
    country: "Karup Air Base, Denmark 🇩🇰",
    note: "All Danish military helicopters, airspace surveillance, the flight school, support functions, and the defence command are stationed in Karup <br><br> Karup Air Base shares one runway with the Midtjylland civilian airport <br><br> The Danish PM says only one country could threaten Denmark and the Defence Intelligence Service says that Russia is engaging in hybrid warfare against Denmark",
    noteLink: "https://www.npr.org/2025/10/03/nx-s1-5561990/denmark-russia-drones-hybrid-war"
  },

  {
    lat: 55.52572,
    lng: 8.55197,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'airports',
    year: '2025',
     month: '09',
    popupType: 'Drone sighting / airport closure', // shown in popup
    date: '24 Sep 2025, sightings ~22:00 - 02:08',
    details: " Drones were reported in the airspace of Esbjerg Airport. Number of drones remains unknown. The airport wasn't closed due to no more flights being scheduled until the morning",
    link: "https://www.dr.dk/nyheder/indland/droner-set-over-koebenhavns-lufthavn",
    country: "Esbjerg Airport, Denmark 🇩🇰",
    note: "The Danish PM says only one country could threaten Denmark and the Defence Intelligence Service says that Russia is engaging in hybrid warfare against Denmark",
    noteLink: "https://www.npr.org/2025/10/03/nx-s1-5561990/denmark-russia-drones-hybrid-war"
  },

  {
    lat: 55.22555,
    lng: 9.26393,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'militarybases',
    year: '2025',
     month: '09',
    popupType: 'Drone sighting / airport closure', // shown in popup
    date: '24 Sep 2025, sightings ~22:00 - 02:08',
    details: "Drones were reported in the airspace of Skrydstrup air abse. Number of drones remains unknown.",
    link: "https://www.dr.dk/nyheder/indland/droner-set-over-koebenhavns-lufthavn",
    country: "Skrydstrup Air Base, Denmark 🇩🇰",
    note: "The Danish PM says only one country could threaten Denmark and the Defence Intelligence Service says that Russia is engaging in hybrid warfare against Denmark",
    noteLink: "https://www.npr.org/2025/10/03/nx-s1-5561990/denmark-russia-drones-hybrid-war"
  },

  {
    lat: 54.96255,
    lng: 9.79265,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'airports',
    year: '2025',
     month: '09',
    popupType: 'Drone sighting / airport closure', // shown in popup
    date: '24 Sep 2025, sightings ~22:00 - 02:08',
    details: "Drones were reported in the airspace near Sønderborg Airport. Number of drones remains unknown. The airport wasn't closed due to no more flights being scheduled until the morning.",
    link: "https://www.dr.dk/nyheder/indland/droner-set-over-koebenhavns-lufthavn",
    country: "Sønderborg Airport, Denmark 🇩🇰",
    note: "The Danish PM says only one country could threaten Denmark and the Defence Intelligence Service says that Russia is engaging in hybrid warfare against Denmark",
    noteLink: "https://www.npr.org/2025/10/03/nx-s1-5561990/denmark-russia-drones-hybrid-war"
  },

  {
    lat: 56.34824,
    lng: 8.60471,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'militarybases',
    year: '2025',
    month: '09',
    popupType: 'Drone sighting', // shown in popup
    date: '25 Sep 2025, sightings ~03:00',
    details: "The police confirmed that a drone was flying at this location after receiving reports about an unidentified drone",
    link: "https://www.kristeligt-dagblad.dk/drone-spottet-ved-kaserne-i-holstebro",
    country: "Jutland Dragoon Regiment barracks in Holstebro, Denmark 🇩🇰",
    note: "The Danish PM says only one country could threaten Denmark and the Defence Intelligence Service says that Russia is engaging in hybrid warfare against Denmark",
    noteLink: "https://www.npr.org/2025/10/03/nx-s1-5561990/denmark-russia-drones-hybrid-war"
  },

  {
    lat: 56.00270,
    lng: 2.81447,
    type: 'drone',      // used for filtering
    risk: 'green',
    place: 'others',
    year: '2025',
     month: '09',
    popupType: 'Unverified drone sighting', // shown in popup
    date: '24 Sep 2025',
    details: "Danish civil rescue company 'Esvagt' reports that it has possibly observed multiple drones flying over the North Sea, near oil fields",
    link: "https://www.reuters.com/world/europe/denmark-reopens-airports-after-drone-disruption-2025-09-25/",
    country: "North Sea 🇩🇰 / 🇪🇺",
  },
    
  {
    lat: 55.73502,
    lng: 9.12933,
    type: 'drone',      // used for filtering
    risk: 'green',
    place: 'airports',
    year: '2025',
     month: '09',
    popupType: 'Unverified drone sighting / airport closure', // shown in popup
    date: '25 Sep 2025, Reported 04:21, airport closed 04:40 - ~05:50',
    details: "The police was unable to verify the drone sighting",
    link: "https://www.dr.dk/nyheder/indland/droner-set-over-koebenhavns-lufthavn?focusId=10235626",
    country: "Billund Airport, Denmark 🇩🇰",
    note: "The Danish PM says only one country could threaten Denmark and the Defence Intelligence Service says that Russia is engaging in hybrid warfare against Denmark",
    noteLink: "https://www.npr.org/2025/10/03/nx-s1-5561990/denmark-russia-drones-hybrid-war"
  },

      {
    lat: 55.06486,
    lng: 14.75415,
    type: 'drone',      // used for filtering
    risk: 'green',
    place: 'airports',
    year: '2025',
     month: '09',
    popupType: 'Unverified drone sighting', // shown in popup
    date: '25 Sep 2025, sightings ~05:49',
    details: "Police confirmed that they have seen blinking lights over the airport but won't deny or confirm if those lights were a drone",
    link: "https://www.dr.dk/nyheder/indland/droner-set-over-koebenhavns-lufthavn?focusId=10235614",
    country: "Rønne Airport, Denmark 🇩🇰",
    note: "The Danish PM says only one country could threaten Denmark and the Defence Intelligence Service says that Russia is engaging in hybrid warfare against Denmark",
    noteLink: "https://www.npr.org/2025/10/03/nx-s1-5561990/denmark-russia-drones-hybrid-war"
  },


  {
    lat: 55.33158,
    lng: 11.13699,
    type: 'drone',      // used for filtering
    risk: 'green',
    place: 'infrastructure',
    year: '2025',
     month: '09',
    popupType: 'Unverified drone sighting', // shown in popup
    date: '25 Sep 2025',
    details: "The police responded to reports of drones over the Port of KorsÃ¸r. No further information published since then",
    link: "https://x.com/ssj_lfpoliti/status/1971177421018890658?s=61",
    country: "Port of Korsør, Denmark 🇩🇰",
  },
    
 /* =========================
       E S T O N I A
    ========================= */

  {
    lat: 59.81850,
    lng: 26.35943,
    type: 'jet',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2025',
     month: '09',
    popupType: 'Airspace incursion', // shown in popup
    date: ' 19 Sep 2025, entered airspace between 09:58 and 10:10',
    details: "Three Russian jets breached Estonian airspace up to 10 km deep for 12 minutes before being escorted by NATO jets <br><br> NATO Article 4 was invoked following this incident",
    link: "https://www.osw.waw.pl/en/publikacje/analyses/2025-09-22/russian-fighter-jets-estonian-airspace-a-test-natos-unity",
    country: "Vaindloo Island, Estonia 🇪🇪"
  },

  {
    lat: 57.80556,
    lng: 26.97528,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'militarybases',
    year: '2025',
     month: '10',
    popupType: 'Drone sighting / drone downed', // shown in popup
    date: '17 Oct 2025',
    details: "A drone flying near the US camp Reedo was downed by an anti-drone gun. Authorities couldn't find the remains of the drone in the area it was presumably shot down",
    link: "https://www.stripes.com/theaters/europe/2025-10-29/estonia-drone-shotdown-19584290.html",
    country: "Reedo military barracks, Estonia 🇪🇪"
  },

   {
    lat: 59.24755,
    lng: 24.23912,
    type: 'jet',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2025',
    popupType: 'Airspace incursion', // shown in popup
    date: ' 24 Nov 2025 ',
    month: '11',
    details: "Two Italian Eurofighters escorted the 'Black Pearl', a Tupolev T-134 which trains strategic bomber pilots, two escort fighters, and one SU-24; it's assumed that this plane was en route to Kaliningrad, possibly transporting generals",
    link: "https://www.ilgiornale.it/news/difesa/scramble-efa-italiani-hanno-intercettato-raro-aereo-russo-2572772.html",
    country: "Ämari, Estonia 🇪🇪"
  },

  {
    lat: 58.99872,
    lng: 27.73583,
    type: 'border',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2025',
     month: '12',
    popupType: 'Border crossing', // shown in popup
    date: '  17 Dec 2025, ~10:00 ',
    details: "Three Russian border guards crossed the border on hovercrafts. They walked on the stone breakwater and returned to Russia again <br> It is unknown whether this was intentional or not",
    link: "https://news.err.ee/1609888417/russian-border-guards-crossed-into-estonia-with-unclear-motives-minister-says",
    country: "Narva River / Vasknarva breakwater, Estonia 🇪🇪",
    note: "Estonia says that the guards aren't reliable since the war because they are brought in from other regions and change and them often changing their place of deployment <br><br> Russian ships normally have to ask for permission to cross that area to get into the Russian part of Lake Peipsi",
  },

  {
    lat: 59.269722,
    lng: 27.894642,
    type: 'drone',      // used for filtering
    risk: 'brown',
    place: 'infrastructure',
    year: '2026',
     month: '03',
    popupType: 'Crash site', // shown in popup
    date: '25 Mar 2026, 03:43',
    details: "Multiple Ukrainian drones entered Estonian airspace and one of them hit a chimney of the Auvere power plant but no one was hurt. The drone likely targeted the Russian Port of Ust-Luga.",
    link: "https://news.err.ee/1609976919/drone-entering-estonian-airspace-from-russia-hits-auvere-power-station-chimney",
    country: "Ida-Viru county, Estonia 🇪🇪",
  },

  {
    lat: 59.480278,
    lng: 26.788056,
    type: 'drone',      // used for filtering
    risk: 'brown',
    place: 'others',
    year: '2026',
     month: '04',
    popupType: 'Crash site', // shown in popup
    date: '12 Apr 2026',
    details: "A drone was washed up to the shore near Kalvi. It is believed that the drone is Ukrainian and that it did not crash here. Ukraine has attacked nearby Russian ports of Ust-Luga and Primorsk",
    link: "https://news.err.ee/1609993798/debris-from-suspected-ukrainian-drone-found-on-estonian-beach",
    country: "Kalvi, Estonia 🇪🇪",
  },

  {
    lat: 58.616667,
    lng: 26.066667,
    type: 'drone',      // used for filtering
    risk: 'brown',
    place: 'others',
    year: '2026',
     month: '05',
    popupType: 'Crash site', // shown in popup
    date: '19 May 2026, 12:14 am',
    details: "A Ukrainian drone entered Estonian airspace after being jammed by Russia. Romanian F-16 fighters, who were policing the Baltic region, shot down the drone.",
    link: "https://news.err.ee/1610027866/intruding-drone-shot-down-by-romanian-fighter-jet-in-estonia",
    country: "Kablaküla, Estonia 🇪🇪",
  },

      {
    lat: 58.174167,
    lng: 24.509167,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2025',
    month: '05',
    popupType: 'Crash site', // shown in popup
    date: '27 Sep 2025',
    details: "A small part of a foreign drone debris has been found on the coast near the Luitemaa Nature Reserve. According to Estonian authorities, there is no reason to believe that the drone crashed in Estonia. ",
    link: "https://news.err.ee/1609814025/foreign-drone-fragment-found-in-southwestern-estonia",
    country: "Luitemaa Nature Reserve, Estonia 🇪🇪",
  },
    
     /* =========================
       F I N L A N D
    ========================= */

  {
    lat: 66.42822,
    lng: 25.53514,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'infrastructure',
    year: '2025',
     month: '09',
    popupType: 'Drone sighting', // shown in popup
    date: ' 20/21 Sep 2025 ',
    details: "An unknown perpetrator flew a drone over the power plant",
    link: "https://yle.fi/a/74-20185326",
    country: "Valajaskoski Power Plant, Finland 🇫🇮"
  },

  {
    lat: 60.866667,
    lng: 26.699722,
    type: 'drone',      // used for filtering
    risk: 'brown',
    place: 'others',
    year: '2026',
     month: '03',
    popupType: 'Crash site', // shown in popup
    date: '29 Mar 2026',
    details: "A Ukrainian AN196 drone crashed in Eastern Finland, close to the town of Kouvola. Finnish fighter jets were scrambled to identify the objects and they decided not to shoot them down to avoid colateral damage. <br><br> These drones likely targeted Russian infrastructure but electronic jamming redirected these to Finnish territory.",
    link: "https://www.reuters.com/world/finland-reports-suspected-territorial-violation-by-drones-2026-03-29/",
    country: "Kouvola, Finland 🇫🇮"
  },

  {
    lat: 60.966667,
    lng: 25.666667,
    type: 'drone',      // used for filtering
    risk: 'brown',
    place: 'others',
    year: '2026',
     month: '04',
    popupType: 'Crash site', // shown in popup
    date: '11 Apr 2026, afternoon',
    details: "A drone was found in Iitti forest, close to the city of Lahti. The drone was similar to an earlier incident in nearby Kouvola in March 2026, which is suspected to be of Ukrainian origin. <br><br> The explosive was safely detonated the next morning",
    link: "https://yle.fi/a/74-20220091",
    country: "Iitti forest, Finland 🇫🇮"
  },

  {
    lat: 60.317222,
    lng: 24.963333,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
     month: '05',
    popupType: 'Drone sighting', // shown in popup
    date: '15 May 2026, 4:00 - 7:00 am',
    details: "A possible drone sighting was reported in the Uusimaa region causing Helsinki airport to be temporarily closed.",
    link: "https://www.euronews.com/my-europe/2026/05/15/helsinki-airport-resumes-flights-after-drone-alert-forces-suspension-officials-say",
    country: "Helsinki airport, Finland 🇫🇮"
  },

      {
    lat: 59.781,
    lng: 21.369,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2026',
     month: '08',
    popupType: 'Airspace incursion', // shown in popup
    date: '20 Aug 2026, evening',
    details: "Finish border guard reported an airspace incursion by a Russian IL-20 reconnaissance aircraft, lasting aproximately three minutes. The incursion was as deep as 4.7 nautical miles into Finish airspace",
    link: "https://yle.fi/a/74-20242226",
    country: "Utö, Finland 🇫🇮"
  },

  {
    lat: 60.21667,
    lng: 25.86667,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2026',
     month: '09',
    popupType: 'Airspace incursion / crash site', // shown in popup
    date: '01 Sep 2026',
    details: "A citizen discovered the drone on the shoreline of the island of Pellinki in the South of Finland. The drone did not contain explosives and designed for surveillance, mapping, and photography. <br><br> It is believed that it is a Russian drone.",
    link: "https://yle.fi/a/74-20244491",
    country: "Pellinki, Finland 🇫🇮"
  },

     {
    lat: 60.456944,
    lng: 26.224167,
    type: 'jet',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2026',
     month: '11',
    popupType: 'Airspace incursion / crash site', // shown in popup
    date: '21 Nov 2026, 12:34',
    details: "A Russian helicopter flew into Finnish airspace up to 4.1 kilometers. The incursion is most likely linked to the Ukrainian drone attack on a Russian cargo ship earlier that day.",
    link: "https://www.dw.com/en/russian-helicopter-suspected-of-violating-finnish-airspace/a-80010133",
    country: "Loviisa, Finland 🇫🇮"
  },

        {
    lat: 63.4856,
    lng: 25.9520,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2026',
     month: '12',
    popupType: 'Airspace incursion / crash site', // shown in popup
    date: '23 Dec 2026, 11:18 - 11:55',
    details: "A Russian Kh-101 entered Finnish airspace from Finland`s eastern border at 11:18. At 11:43 the order to shoot the object down was given and at 11:55 F/A-18 hornet jets finally downed the missile around 20 kilometers northeast from Pihtipudas. The flightpath of the drone did not pass populated territories. <br> The missile was downed about 30 kilometers from Finland`s largest ammunition depot Haapajärvi. <br><br> According to President Stubb, the incident was an accident and Finnish border guards were informed by Russian border guards. ",
    link: "https://yle.fi/a/74-20263893",
    country: "Pihtipudas, Finland 🇫🇮"
  },

           {
    lat: 60.15,
    lng: 25.70,
    type: 'jet',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2026',
     month: '12',
    popupType: 'Airspace incursion', // shown in popup
    date: '25 Dec 2026, around 21:00',
    details: "A Russian AN 124 transport airplane, which was en route to Kaliningrad, violated Finnish airspace for about two minutes around 21:00.",
    link: "https://yle.fi/a/74-20263911/64-3-316576",
    country: "Gulf of Finland, Finland 🇫🇮"
  },
     /* =========================
       F R A N C E
    ========================= */
{
    lat: 49.14,
    lng: 4.365556,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'militarybases',
    year: ['2025'],
    month: ['09', '10'],
    country: "Mourmelon-le-Grand, France 🇫🇷",

   note: "Mourmelon-le-Grand has been hosting Ukrainian soldiers for training.",

     incidents: [
    {
   popupType: 'Drone sighting', // shown in popup
    date: ' 22 Sep 2025',
    details: "A small unidentified drone has been spotted over the base in Mourmelon-le-Grand. A state actor is not suspected but the actor is unknown.",
    link: "https://www.euronews.com/2025/09/26/unidentified-drones-spark-security-alert-at-french-military-base",
     },
    {
      popupType: 'Drone sighting',
      date: '02 Oct 2025, evening',
      details: "Three unidentified drones were seen over the 10,000 hectare base",
      link: "https://www.lemonde.fr/economie/article/2026/03/09/en-france-face-a-la-montee-de-la-menace-la-lutte-anti-drones-passe-a-l-echelle-industrielle_6670045_3234.html?utm"
    },
  ]
},
   
{
    lat: 47.74672,
    lng: 7.33899,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2025',
   month: '11',
    popupType: 'Drone sighting', // shown in popup
    date: ' 07 Nov 2025, 23:45 - 23:50 ',
    details: "1: A Policeman reported a drone sighting at the Mulhouse Police station (he didn't see the drone but could hear it) at 23:45 <br> 2: At 23:50 a drone was reported at the Mulhouse Nord station, where a convoy of Leclerc tanks was stationed at 23:30. The drone flew without any lights on over the convoy and disappeared to an unknown location <br> <br> The police has no evidence to say whether it was a intentional or unintentional flight over these areas",
    link: "https://www.lemonde.fr/societe/article/2025/11/12/mulhouse-enquete-ouverte-apres-le-survol-d-un-convoi-de-chars-leclerc_6653159_3224.html",
    country: "Mulhouse, France 🇫🇷"
  },

    {
    lat: 44.84260,
    lng: 0.51143,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2025',
    month: '11',
    popupType: 'Drone sighting', // shown in popup
    date: ' 10 Nov 2025, 19:00 ',
    details: "A drone flew twice over the Eurenco plant which produces gunpowder for the French Army. The drones couldn't be identified or downed",
    link: "https://www.lemonde.fr/pixels/article/2025/12/05/la-base-sous-marine-de-l-ile-longue-qui-abrite-les-sous-marins-nucleaires-lanceurs-d-engins-survolee-par-des-drones_6656098_4408996.html",
    country: "Bergerac, France 🇫🇷"
  },

    
    {
    lat: 48.30461,
    lng: -4.50851,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'militarybases',
    year: '2025',
    month: '12',
    popupType: 'Drone sighting', // shown in popup
    date: ' 04 Dec 2025, 19:30 ',
    details: "Five drones were spotted over the base with the help of anti drone systems. The stationed battalion shot at the drones",
    link: "https://www.lemonde.fr/en/france/article/2025/12/05/france-takes-anti-drone-measures-after-flight-over-nuclear-sub-base_6748188_7.html",
    country: "Ile Longue, France 🇫🇷",
    note: "Ile Longue is home to four French nuclear ballistic missile submarines",
    note_Link: "https://www.lemonde.fr/en/france/article/2025/12/05/france-takes-anti-drone-measures-after-flight-over-nuclear-sub-base_6748188_7.html"
  },

   
{
  lat: 49.253333,
  lng: 2.519167,
  type: 'drone',        // used for filtering
  risk: 'yellow',
  place: 'airports',
   year: ['2025',],
  month: ['11',],
  country: "Creil military base, France 🇫🇷",

   note: "The Creil base houses an intelligence training centre.",

  incidents: [
    {
      popupType: 'Drone sighting',
      date: '26 Nov 2025, night',
      details: "Drones were seen over the base but it wasn't specified wether the drones were neutralised or disrupted. A specialised helicopter arrived once the drones were gone.",
      link: "https://www.reuters.com/world/europe/suspected-drones-seen-over-french-military-intelligence-base-armed-forces-say-2025-12-09/"
    },
    {
      popupType: 'Unverified drone sighting',
      date: '28 Nov 2025, night',
      details: "Due to bad weather conditions it was impossible to determine wether it was drones or aircraft that were seen this night.",
      link: "https://www.reuters.com/world/europe/suspected-drones-seen-over-french-military-intelligence-base-armed-forces-say-2025-12-09/"
    },
    {
      popupType: 'Unverified drone sighting',
      date: '30 Nov 2025, night',
      details: "Due to bad weather conditions it was impossible to determine wether it was drones or aircraft that were seen this night.",
      link: "https://www.reuters.com/world/europe/suspected-drones-seen-over-french-military-intelligence-base-armed-forces-say-2025-12-09/'"
    },
  ]
},

       {
    lat: 43.11944,
    lng: 5.91639,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'militarybases',
    year: '2026',
    month: '10',
    popupType: 'Drone sighting', // shown in popup
    date: ' 05 - 16 Oct 2026, at night',
    details: "Multiple large drones flew over the naval base in Toulon on multiple nights. The sightings happened during the join Typhon exercises aimed at protecting the port. <br> The exact model and number of drones couldn’t be determined.",
    link: "https://www.lemonde.fr/pixels/article/2026/10/21/toulon-des-drones-non-autorises-ont-survole-plusieurs-sites-militaires-selon-la-marine-nationale_6798224_4408996.html",
    country: "Toulon naval base, France 🇫🇷",
    note: "The naval base in Toulon is home to the aircraft carrier 'Charles de Gaule' and to nuclear submarines",
     },
    
     /* =========================
       G E R M A N Y
    ========================= */

    {
    lat: 54.19488,
    lng: 9.09282,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'infrastructure',
    year: '2025',
    month: '09',
    popupType: 'Drone sighting', // shown in popup
    date: ' 25 Sep 2025 ',
    details: " Drones have been spotted over the refinery in Heide",
    link: "https://www.ndr.de/nachrichten/schleswig-holstein/spiegel-drohnen-ueber-schleswig-holstein-sollen-kritische-infrastruktur-ausgespaeht-haben,drohnen-182.html",
    country: "Heide, Germany 🇩🇪",
  },


  {
    lat: 54.20812,
    lng: 9.57218,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2025',
     month: '09',
    popupType: 'Drone sighting', // shown in popup
    date: ' 25 Sep 2025 ',
    details: "Drones have flew over the Kiel canal from East to West",
    link: "https://www.ndr.de/nachrichten/schleswig-holstein/spiegel-drohnen-ueber-schleswig-holstein-sollen-kritische-infrastruktur-ausgespaeht-haben,drohnen-182.html",
    country: "Kiel Canal, Germany 🇩🇪",
  },

  {
    lat: 54.32271,
    lng: 10.13556,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'infrastructure',
    year: '2025',
     month: '09',
    popupType: 'Drone sighting', // shown in popup
    date: '25 Sep 2025, starting at ~21:00',
    details: "Two drones were first spotted over a TKMS plant in Kiel. Shortly afterwards, a drone cluster with mother drone was reported at the University clinic of the University of Kiel. Later multiple drones were spotted at the Kiel fjord, where they were flying in parallel paths and measuring the fjord. <br> The state parliament and the coastal power station in Kiel also had drone sightings",
    link: "https://www.ndr.de/nachrichten/schleswig-holstein/spiegel-drohnen-ueber-schleswig-holstein-sollen-kritische-infrastruktur-ausgespaeht-haben,drohnen-182.html",
    country: "Kiel, Germany 🇩🇪",
  },

  {
    lat: 54.08870,
    lng: 12.14049,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'militarybases',
    year: '2025',
     month: '09',
    popupType: 'Drone sighting', // shown in popup
    date: '25? Sep 2025',
    details: "Coordinated and connected drones were spotted over the overseas port and the marine command in Rostock",
    link: "https://www.ndr.de/nachrichten/schleswig-holstein/spiegel-drohnen-ueber-schleswig-holstein-sollen-kritische-infrastruktur-ausgespaeht-haben,drohnen-182.html",
    country: "Rostock, Germany 🇩🇪",
    note: "Spiegel also reported a sighting over the Bundeswehr location in Sanitz, Mecklenburg-Vorpommern, which was denied by the Bundeswehr",
  },

{
  lat: 48.35396,
  lng: 11.77859,
  type: 'drone',        // used for filtering
  risk: 'yellow',
  place: 'airports',
   year: ['2025', '2026'],
  month: ['10', '05'],
  country: "Munich Airport, Germany 🇩🇪",

  note: "The Oktoberfest was taking place during both October incidents",

  incidents: [
    {
      popupType: 'Drone sighting / airport closure',
      date: '02  Oct 2025, sightings 20:30 - ~00:00, airspace closed 22:18 after the first drone sighting on airport territory at 22:10',
      details: "An unknown amount of drones was reported near and at the airport but the police wasn't able to find any suspects.",
      link: "https://www.munich-airport.de/presse-drohnensichtung-am-flughafen-muenchen-35699498"
    },
    {
      popupType: 'Drone sighting / airport closure',
      date: '03 Oct 2025, airspace closed: 21:36',
      details: "Two drones were spotted near the runways but disappeared before they were identified",
      link: "https://www.tagesschau.de/inland/muenchen-flughafen-drohnen-102.html"
    },
    {
      popupType: 'Unverified drone sighting / airport closure',
      date: '30 May 2026, 09:00am - 10:05am',
      details: "Pilots reported an suspicious sighting. Police wasn't able to verify this sighting.",
      link: "https://www.tagesschau.de/inland/flughafen-muenchen-drohnen-100.html'"
    },
  ]
},

  {
    lat: 50.80317,
    lng: 6.48208,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2025',
     month: '10',
    popupType: 'Drone sighting', // shown in popup
    date: '03 Oct 2025, 01:45',
    details: " The 15 drones from the Elsenborn military base were last spotted over DÃ¼ren by the police",
    link: "https://www.vrt.be/vrtnws/en/2025/10/03/drones-spotted-above-belgian-military-bases/",
    country: "Düren, Germany 🇩🇪",
    note: "The Belgian security service considers Russia to be behind the drones",
    noteLink: "https://www.vrt.be/vrtnws/en/2025/11/05/belgian-security-services-convinced-russia-is-behind-the-drone-i/"
  },

   {
    lat: 52.38492,
    lng: 10.53923,
    type: 'drone',      // used for filtering
    risk: 'green',
    place: 'others',
    year: '2025',
    month: '10',
    popupType: 'Drone sighting', // shown in popup
    date: '04 Oct 2025, ~21:00',
    details: "Police got a report of three drones flying in a formation flight up to 100km/h at a height of ~100m. The federal police has a flight squadron in Gifhorn (10km from Meine)",
    link: "https://www.zeit.de/news/2025-10/04/drohnensichtung-nahe-gifhorn-gemeldet",
    country: "Meine, Germany 🇩🇪",
  },

   {
  lat: 52.36593,
   lng: 13.48864,
   type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'airports',
  year: ['2025', '2026'],
  month: ['10', '09'],
  country: "Berlin-Brandenburg Airport, Germany 🇩🇪",

  incidents: [
    {
      popupType: 'Drone sighting / airport closure', // shown in popup
       date: ' 31 Oct 2025, ~20:00 - ~22:00',
       details: "Police confirmed a drone sighting at BER but the drone later disappeared despite using police helicopters",
       link: "https://www.rbb24.de/panorama/beitrag/2025/10/ber-flughafen-unterbrochen-drohne-polizei.html",
     },
    {
      popupType: 'Drone sighting / airport closure',
      date: '23 Sep 2026, 20:20 - 21:05',
      details: "A drone was reported on the northern runway of the airport at 8pm causing the airspace over the airport to be closed between 20:20 and 21:05 forcing multiple flights to divert to Leipzig and Dresden. According to one of the pilots of a diverted flights, three drones were spotted. So far police only confirmed that multiple people have reported drones at the airport. ",
      link: "https://www.bild.de/news/maschinen-teils-umgeleitet-drohnen-alarm-am-berliner-flughafen-6ab423834e1356a4e00bc29c?t_ref=https%3A%2F%2Ft.co%2F"
    },
  ]
},

{
  lat: 53.04534,
  lng: 8.78964,
  type: 'drone',        // used for filtering
  risk: 'yellow',
  place: 'airports',
  year: ['2025', '2026'],
  month: ['11', '02'],
  country: "Bremen Airport, Germany 🇩🇪",

  incidents: [
    {
      popupType: 'Drone sighting / airport closure', // shown in popup
      date: '2 Nov 2025, airspace  was closed in the evening for 40 minutes',
      details: "Drone sighting reported. The police won't give information about the drone. Espionage is unlikely but not ruled out according to the investigators",
      link: "https://www.butenunbinnen.de/nachrichten/drohne-flughafen-bremen-102.html",
    },
    {
      popupType: 'Drone sighting / airport closure',
      date: '26 Feb 2026, 18:45',
      details: "A drone was reported on the approach path of the airport. According to first investigations, the drone flew multiple times around the 'Huchting' district which neighbors the airport. <br> It is unknown who flew the drone. ",
      link: "https://www.presseportal.de/blaulicht/pm/35235/6225547"
    },
  ]
},

{
  lat: 52.46144,
  lng: 9.68633,
  type: 'drone',      // used for filtering
  risk: 'yellow',
  place: 'airports',
  year: ['2025', '2026'],
  month: ['11', '12', '01', '08'],
  country: "Hannover Airport, Germany 🇩🇪",

  incidents: [
    {
    popupType: 'Drone sighting / airport closure', // shown in popup
    date: '5 Nov 2025, 22:00 - 22:45',
    details: "A pilot sighted a drone while landing at the airport which caused the airport to close it's airspace. The drone reportedly flew over an industrial area next to the airport",
    link: "https://www.bild.de/news/flug-nach-muenchen-umgeleitet-drohnen-alarm-am-flughafen-hannover-690bce570580923d09988aec",
    },
    {
      popupType: 'Drone sighting / airport closure',
      date: '26 Dec 2025, 21:47 - 00:16',
      details: "At least five drones were reported near the airport disrupting air traffic. One of the drones was seen at the aerodrome near the airport. The airport was aproached by at least two of them",
      link: "https://www.dw.com/en/germany-drones-disrupt-air-traffic-in-hanover/a-75316744"
    },
    {
      popupType: 'Drone sighting / airport closure',
      date: '08 - 12 Jan 2026',
      details: "Five sightings were reported on multiple days in or near the borders of the drone flight restriction area. <br> The police identified two of those sightings as DJI-made drones, the other three sightings were not confirmed so far and are based on witness reports. ",
      link: "https://www.welt.de/politik/deutschland/plus698ed22a616e1cbb1fcd4be2/sabotage-drohnen-brandanschlaege-geheimpapier-zeigt-das-ausmass-der-angriffe-in-deutschland.html"
    },
    {
      popupType: 'Drone sighting / airport closure',
      date: '11 Aug 2026, shortly before 4:00 - 5:20',
      details: "Shortly before 4:00 an employee of DB Schenker spotted a drone flying above the site at Hannover airport resulting in closing the southern runaway and later the entire airport. <br> The northern runway was opened shortly before the drone was seen again above the TUI FLY building right at the runways. <br> The airport opened again 05:20 after the last reported sighting at 04:40. <br><br> A „hybrid attack“ can‘t be ruled out at the moment ",
      link: "https://www.spiegel.de/panorama/hannover-sperrte-flughafen-wegen-drohnensichtung-a-4f6de16e-5b2e-470d-a0c0-173614b7933e"
    },
  ]
},
    
  {
    lat: 52.59799,
    lng: 10.03044,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'militarybases',
    year: '2025',
    month: '12',
    popupType: 'Drone sighting', // shown in popup
    date: '11 Dec 2025, 19:00 - 23:00',
    details: "Up to 25 drones flew over the barracks for multiple hours. The police says that it was a professional actor. According to the colonel, the drones were supposed to be seen as they had all lights on <br> The drones were large and flew in formation <br><br> The Bundeswehr didn't shoot them down or chase them away because there was nothing to spy on and no danger to the public or air traffic ",
    link: "https://www.haz.de/der-norden/luftalarm-bei-der-bundeswehr-zwei-dutzend-drohnen-kreisen-ueber-celler-kaserne-73NJM63WX5E45P4QOAUCX23OC4.html",
    country: "Immelmann barracks, Celle, Germany 🇩🇪",
    note: "The colonel suspects those drones to be Russian",
    noteLink: "https://www.haz.de/der-norden/luftalarm-bei-der-bundeswehr-zwei-dutzend-drohnen-kreisen-ueber-celler-kaserne-73NJM63WX5E45P4QOAUCX23OC4.html",
  },

  {
    lat: 52.91350,
    lng: 10.18650,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'militarybases',
    year: '2025',
     month: '12',
    popupType: 'Drone sighting', // shown in popup
    date: '15 Dec 2025',
    details: "Security personnel has spotted multiple drones over the northern part of the Air Base. The drones flew in formation and disappeared eastwards shortly afterwards. <br><br> Police and Bundeswehr didn't react to those drones because they didn't pose any immediate threat",
    link: "https://www.cz.de/lokales/celle-lk/celle/provokationen-gehen-weiter-unbekannte-drohnen-jetzt-auch-beim-bundeswehr-fliegerhorst-fassberg-QCF3BDQLM5DRJMUGOGQRZCJWEA.html",
    country: "Faßberg Air Base, Germany 🇩🇪",
    note: "Faßberg is home to the Air Force Technical Training Center",
  },

   {
  lat: 51.81460,
   lng: 13.21903,
   type: 'drone',      // used for filtering
   risk: 'yellow',
   place: 'militarybases',
  year: ['2025', '2026'],
  month: ['12', '09'],
  country: " Schönewalde/Holzdorf, Germany 🇩🇪",

  incidents: [
    {
   popupType: 'Drone sighting', // shown in popup
    date: '01 Dec 2025, 16:40',
    details: "Three drones of an unknown type were spotted above an Arrow 3, only two days before its commissioning. One of the drones was visually confirmed by a Bundeswehr drone and an attemt to shoot the drones down failed. <br><br> According to Bundeswehr it is already the second suspicious drone sighting over this weapon system and it is assumed that this incident was intended.",
    link: "https://www.tagesschau.de/investigativ/ndr-wdr/drohnenabwehr-120.html",
   },
    {
      popupType: 'Drone sighting',
      date: '05 Sep 2026, 21:45',
      details: "According to investigative journalist Florian Flade, a one-meter-long drone was seen over the airbase in Schönewalde/Holzdorf at 21:45. Drone jammers were placed at the bunker facilities, which the drone flew over before, but were unsuccessful due to the distance. A second drone appeared shortly afterwards on the same route as the first drone but turned around. <br><br> The base had new components for the Arrow 3 systems delivered only one week before the incident. ",
      link: "https://x.com/FlorianFlade/status/2103031238366040171?s=20",
    },
  ]
},

  {
    lat: 50.979722,
    lng: 10.958056,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'airports',
    year: '2025',
     month: '10',
    popupType: 'Drone sighting / airport closure', // shown in popup
    date: '22 Oct 2025, 00:30 - 01:49',
    details: "Five drones have been spotted in the area of the airport and an helicopter of the federal police was used. <br><br> According to MDR ThÃ¼ringen, Investigators consider this case to be special since it was the first time this many drones were seen at a German airport.",
    link: "https://www.mdr.de/nachrichten/thueringen/mitte-thueringen/erfurt/flughafen-drohne-flugzeug-reise-102.html",
    country: "Erfurt-Weimar Airport, Germany 🇩🇪",
  },


  {
    lat: 50.87845,
    lng: 10.97222,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2025',
     month: '10',
    popupType: 'Drone sighting', // shown in popup
    date: '22 Oct 2025, sometime between 00:30 and 01:49',
    details: "Two drones were seen in the area of Amt Wachsenburg-Arnstadt, at the same time as the incident at Erfurt-Weimar Airport <br><br> It is unknown if this sighting is connected to the sighting at Erfurt-Weimar Airport",
    link: "https://www.mdr.de/nachrichten/thueringen/mitte-thueringen/erfurt/flughafen-drohne-flugzeug-reise-102.html",
    country: "Amt Wachsenburg-Arnstadt, Germany 🇩🇪",
  },

  {
    lat: 54.43683,
    lng: 11.19755,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
     month: '01',
    popupType: 'Drone sighting', // shown in popup
    date: '11 Jan 2026, around 01:00 a.m. - around 03:00 a.m.',
    details: "A vessel of the federal police spotted multiple drone-like objects with blinking red-green lights. The naval coastal station on Fehrmarn confirmed the sighting of six objects and lost sight of them at around 03:00 a.m.. <br><br> The sanctioned Russian tanker 'KRITI VIGOR' was passing trough at the Fehrmarn Belt during this incident. ",
    link: "https://www.welt.de/politik/deutschland/plus698ed22a616e1cbb1fcd4be2/sabotage-drohnen-brandanschlaege-geheimpapier-zeigt-das-ausmass-der-angriffe-in-deutschland.html",
    country: "Fehmarn, Germany 🇩🇪",
  },

      {
    lat: 51.423992,
    lng: 12.236383,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2026',
     month: '08',
    popupType: 'Drone sighting', // shown in popup
    date: '04 Aug 2026, 23:40',
    details: "A drone equipped with explosives was found near a Ukrainian Antonov plane, belonging to the Ukrainian Airforce, at Leipzig/Halle Airport resulting in the airport closing its airspace. The bus driver of a tourist bus spotted the drone and downed it. <br><br> A DHL plane collided with an unknown object shortly before finding the drone on the groud. Slight damage was reportedly found on the plane after it landed in Hannover  <br><br> UPDATE 25/08/2026 <br> It was made public that a third drone carrying explosives was found at the airport by investigators",
    link: "https://www.zeit.de/politik/deutschland/2026-08/flughafen-leipzig-halle-drohne-ermittlungen-ukraine-russland",
    country: "Leipzig/Halle Airport, Germany 🇩🇪",
        note: "Leipzig/Halle airport is a major logistic center and major hub for military aid to Ukraine",
  },

  {
    lat: 50.591389,
    lng: 6.653056,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
     month: '08',
    popupType: 'Drone sighting', // shown in popup
    date: '06 Aug 2026, 22:00 - 05:00',
    details: "Security spotted at least six drones flying over the „Patriot-Werft“ in Mechernich. <br> Police from Euskirchen was able to confirm one of the sightings. Military police observed the drone from approximately 40 metres away and assessed that it was likely a Fly-380 VTOL drone. ",
    link: "https://www.tagesschau.de/investigativ/drohnenueberfluge-100.html",
    country: "Patriot-Werft, Mechernich, Germany 🇩🇪",
    note: "The Patriot-Werft is a major logistics center for the Bundeswehr and the facility where Patriot rockets are being maintained",
  },

      {
    lat: 52.95,
    lng: 8.266667,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
     month: '08',
    popupType: 'Drone sighting', // shown in popup
    date: '09 Aug 2026',
    details: "A security guard spotted drones at the natural gas processing plant in Großkneten, Landkreis Oldenburg. He then drove around the facility to search for pilots. After talking to two masked persons, the head of the guard was hit on the hood of the car. <br><br> The manhunt was unsuccessful",
    link: "https://www.tagesschau.de/investigativ/ndr-wdr/bka-lagebericht-sabotage-100.html",
    country: "Großkneten, Germany 🇩🇪",
  },

  {
    lat: 48.1994,
    lng: 11.4801,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2026',
     month: '08',
    popupType: 'Drone sighting / espionage', // shown in popup
    date: '15 July 2026',
    details: "A Moldovan citizen was arrested for flying a drone over the KNDS plant in Munich. The footage was most likely intended for Russia.",
    link: "https://www.bild.de/politik/inland/muenchen-moldauer-soll-ruestungsunternehmen-knds-ausspioniert-haben-6a5a10ab29b150f031b162f2",
    country: "KNDS plant, Munich, Germany 🇩🇪",
  },

   
  {
    lat: 47.566667,
    lng: 10.7,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
     month: '09',
    popupType: 'Drone sighting', // shown in popup
    date: '07 Sep 2026, 21:30 - 22:30',
    details: "Police was able to confirm the sighting of multiple drones between Füssen and Halblech but they were not able to locate a pilot.",
    link: "https://www.allgaeuer-zeitung.de/fuessen/ueber-halblech-im-allgaeu-wurde-ein-drohnenschwarm-gesichtet-und-die-polizei-in-fuessen-und-kempten-tappt-im-dunkeln-115198255",
    country: "Füssen, Germany 🇩🇪",
   note: "Füssen is home to Bundeswehr barracks which host the Aufklärungsbataillon 10, which is a reconnaissance unit"
  },
   
     {
    lat: 47.576667,
    lng: 10.735278,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
     month: '09',
    popupType: 'Drone sighting', // shown in popup
    date: '08 Sep 2026, evening',
    details: "The police in Füssen confirmed getting a report about a sighting of up to 15 drones north of Schwangau",
    link: "https://www.allgaeuer-zeitung.de/fuessen/drohnensichtungen-im-allgaeu-weitere-drohnen-am-dienstag-bei-schwangau-gemeldet-a-115209915",
    country: "Schwangau, Germany 🇩🇪",
   note: "Füssen is home to Bundeswehr barracks which host the Aufklärungsbataillon 10, which is a reconnaissance unit <br><br> The distance between Schwangau and Füssen is about 3.5 kilometers"
  },

   {
    lat: 52.4275,
    lng: 9.429444,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
     month: '09',
    popupType: 'Drone sighting', // shown in popup
    date: '14 Sep 2026, evening',
    details: "On Monday, 14 Sep, the Landeskriminalamt received reports of drone debris near Wunstorf/Steinhuder Meer. Since Tuesday morning (15 Sep) the police is searching for the remaining, assumingly small, parts of the drone in an uninhabitet boggy area. The drone is reportedly the same type of drone as the drone used in the incident at Leipzig/Halle airport. The actor is unknown. <br><br> UPDATE 23/09/2026 <br> Prosecutors found a suspicious substance near the wreckage suspecting it to be explosives. Prosecutors also believe that the wreckage could be two years old already.",
    link: "https://www.ndr.de/nachrichten/niedersachsen/hannover_weser-leinegebiet/drohne-stuerzt-nahe-steinhuder-meer-ab-grosseinsatz-der-polizei,drohne-458.html",
    country: "Wunstorf, Germany 🇩🇪",
   note: "The Fliegerhorst Wunstorf is home to all A400M transport aircrafts of the Bundeswehr, which are used for transportation and mid-air refueling and is about one kilometer from the search area."
  },

      {
    lat: 50.865917,
    lng: 7.142744,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
     month: '11',
    popupType: 'Drone sighting / airport closure', // shown in popup
    date: '27 Nov 2026, 22:00 - 00:30',
    details: "A drone has been reported over the grounds of the airport shortly before 22:00 causing all departures and arrivals to be cancelled. The airspace was opened again at 00:30",
    link: "https://www.ksta.de/koeln/flughafen-koeln-bonn-flugbetrieb-nach-drohnensichtung-gestoppt-1427246",
    country: "Köln-Bonn Airport, Germany 🇩🇪",
    },
    
   /* =========================
       I R E L A N D
    ========================= */
    {
    lat: 53.42829,
    lng: -6.24727,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'airports',
    year: '2025',
     month: '12',
    popupType: 'Drone sighting', // shown in popup
    date: '01 Dec 2025, shortly before 23:00',
    details: "Four military grade drones flew near the airport when Zelensky´s plane was supposed to land. The lights were on therefore authorities assume that it was only supposed to be a disruption of the landing, not threaten the plane<br>The drones were likely launched near Howth, from where they first flew above a naval vessel and then towards the location where Zelensky´s plane was supposed to be but his plane was slightly ahead of schedule<br><br>Authorities believe the drones were quadcopters",
    link: "https://www.thejournal.ie/drones-dublin-ireland-hybrid-warfare-russia-6893104-Dec2025/",
    country: "Dublin Airport, Ireland 🇮🇪"
  },

   /* =========================
       I T A L Y
    ========================= */

   {
    lat: 40.508993,
    lng: 17.207589,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'infrastructure',
    year: '2025',
     month: '09',
    popupType: 'Drone sighting', // shown in popup
    date: '19 Sep 2025, 21:00',
    details: "Four drones have been spotted over the plant. The plant immediately called the Carabineri as the plant is considered critical infrastructure. The drones are describes to be professional models.",
    link: "https://www.rainews.it/articoli/2025/09/droni-non-autorizzati-volano-sopra-lex-ilva-di-taranto-massima-allerta-per-la-sicurezza-50580e35-2a02-46ee-9b33-692c09075262.html?utm",
    country: "Ilva Taranto, Taranto, Italy 🇮🇹"
  },

   
   {
    lat: 40.48947,
    lng: 17.19333,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'infrastructure',
    year: '2025',
     month: '09',
    popupType: 'Drone sighting', // shown in popup
    date: '20 Sep 2025, late evening',
    details: "A drone has been seen over the refinery. The drones are describes to be professional models. Prosecurots are not excluding any actor.",
    link: "https://bari.corriere.it/notizie/cronaca/25_settembre_25/taranto-forse-un-unica-regia-dietro-l-incursione-dei-droni-sugli-impianti-ex-ilva-ed-eni-potenziata-la-sicurezza-dd87366f-6fac-4ee6-9ab0-9470d25bdxlk.shtml?utm",
    country: "Eni Taranto Refinery, Taranto, Italy 🇮🇹"
  },

      {
    lat: 44.413333,
    lng: 8.8375,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'airports',
    year: '2026',
     month: '11',
    popupType: 'Drone sighting / airspace closure', // shown in popup
    date: '19 Nov 2026, 20:10 - shortly after 22:00',
    details: "The control tower at Genoa airport spotted three drones flying near the runway causing the airspace to be closed. One ITA-Airways flight headed to Rome could not take off.",
    link: "https://www.ansa.it/liguria/notizie/2026/11/19/droni-sullaeroporto-di-genova-scalo-chiuso-per-due-ore_4c7afe60-b6ad-4fbf-94b6-bea357ac80c3.html",
    country: "Genoa Airport, Italy 🇮🇹"
  },

    /* =========================
       J E R S E Y
    ========================= */

      {
    lat: 49.207947,
    lng: -2.195508,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'airports',
    year: '2026',
     month: '10',
    popupType: 'Drone sighting / airport closure', // shown in popup
    date: '30 Oct 2026, 20:20 - 22:30',
    details: "Three flights had to be cancelled following multiple drone sightings in the vincinity of Jersey Airport. So far, police has not been able to identify the drone operator. ",
    link: "https://www.facebook.com/JerseyPolice/posts/press-release-police-appeal-for-witnesses-following-drone-reports-near-jersey-ai/1546641590827221/",
    country: "Jersey Airport, Jersey 🇯🇪"
  },

 /* =========================
       L A T V I A
    ========================= */

  {
    lat: 55.895833,
    lng: 27.1625,
    type: 'drone',      // used for filtering
    risk: 'brown',
    place: 'others',
    year: '2026',
     month: '03',
    popupType: 'Crash site', // shown in popup
    date: '25 Mar 2026',
    details: "A drone entered Latvian airspace from Russian airspace. It has been confirmed to be of Ukrainian origin.",
    link: "https://eng.lsm.lv/article/society/defence/25.03.2026-drone-that-crashed-in-latvia-confirmed-as-ukrainian.a640380/",
    country: "Krāslava, Latvia 🇱🇻"
  },

  {
    lat: 57.132911,
    lng: 27.265411,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2026',
     month: '06',
    popupType: 'Drone incursion', // shown in popup
    date: '08 Jun 2026, airspace warning lifted at 10:30 am',
    details: "A drone entered Latvian airspace from Russia causing an airspace alert to be declared in the eastern regions Ludza, Balvi and Alūksne. French fighter jets then shot down the drone, marking the first time a drone was shot down in Latvia.",
    link: "https://www.euronews.com/my-europe/2026/06/08/drone-from-russia-shot-down-in-eastern-latvia-military-spokesperson-says",
    country: "Eastern Latvia, Latvia 🇱🇻"
  },

  {
    lat: 57.2855,
    lng: 21.5405,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2025',
    month: '09',
    popupType: 'Drone incursion', // shown in popup
    date: '18 Sep 2025',
    details: "The debris of a Russian Gerbera drone was found on the shore on a beach. The drone was not armed with explosives.",
    link: "https://eng.lsm.lv/article/society/defence/19.09.2025-decoy-drone-tail-washed-up-on-beach-near-ventspils-latvia.a614975/",
    country: "Vārve parish, Latvia 🇱🇻"
  },

  {
    lat: 57.75,
    lng: 24.358333,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2025',
    month: '10',
    popupType: 'Drone incursion', // shown in popup
    date: '05 Oct 2025',
    details: "A drone debris was washed up to the beach. Latvian authorities believe that this debris could be part of the same drone which was found on Sep 18 in Vārve parish, while the Armed Forces say it is an Geran drone, opposed to the Gerbera drone found on Sep 18.",
    link: "https://eng.lsm.lv/article/society/defence/06.10.2025-drone-wing-washed-up-on-salacgriva-beach-latvia.a617240/",
    country: "Salacgrīva beach, Latvia 🇱🇻"
  },

  {
    lat: 56.999444,
    lng: 27.126944,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '08',
    popupType: 'Drone incursion / crash site', // shown in popup
    date: '14 Aug 2026, around 04:00',
    details: "An air threat alert was called in Eastern Latvia following an unidentified drone entering Latvian airspace at around 04:00. Italian jets stationed in Lithuania and Turkish jets stationed in Estonia were scrambled and one of the Italian jets shot the drone down. <br><br> So far it is unknown wether it was a Russian drone or a jammed Ukrainian drone. Latvian forces are currently searching for the reamains around Rugāji, around 35 kilometers from the border.",
    link: "https://www.reuters.com/business/aerospace-defense/latvia-shoots-down-drone-its-airspace-finland-restricts-parts-baltic-sea-2026-08-14/",
    country: "Rugāji, Latvia 🇱🇻"
  },

     {
    lat: 57.13,
    lng: 27.263889,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '11',
    popupType: 'Drone incursion / crash site', // shown in popup
    date: '03 Nov 2026, around 00:13 - 00:35',
    details: "At around 00:13 Latvian Armed Forces reported an threat to Latvian airspace in the Balvi and Ludza districts. Interceptor drones and NATO jets were scrambled. <br> The object reportedly crashed in the Balvi district causing the threat to the airspace being lifted at 00:35 local time.",
    link: "https://www.mil.lv/lv/zinas/izsludinats-gaisa-telpas-apdraudejums-balvu-un-ludzas-novados",
    country: "Balvi district, Latvia 🇱🇻"
  },
    
     /* =========================
       L I T H U A N I A
    ========================= */

  {
  lat: 54.63497,
  lng: 25.29054,
  type: 'balloon',        // used for filtering
  risk: 'yellow',
  place: 'airports',
  year: ['2025', '2026'],
  month: ['10', '11', '12', '09'],  
  country: "Vilnius Airport, Lithuania 🇱🇹",

  note: "List is scrollable due to too many incidents",

  incidents: [
    {
      popupType: 'Weather balloons / Smuggle balloons / Airport closure',
      date: ' 04 Oct 2025, 22:16 - 04:50',
      details: "Air traffic was halted due to balloons moving in he direction of Vilnius Airport",
      link: "https://www.vilnius-airport.lt/en/news/flights-and-operations-at-vilnius-airport-fully-resumed-on-sunday-morning-delays-possible-throughout-the-day"
    },
    {
      popupType: 'Weather balloons / Smuggle balloons / Airport closure',
      date: '21 Oct 2025, 22:23 - 06:40',
      details: "Air traffic was halted due to balloons moving in he direction of Vilnius Airport",
      link: "https://www.vilnius-airport.lt/en/news/flights-and-operations-at-vilnius-airport-fully-resumed-on-wednesday-morning-delays-possible-throughout-the-day"
    },
     {
      popupType: 'Weather balloons / Smuggle balloons / Airport closure',
      date: '  24 Oct 2025, 20:31 - 02:35',
      details: "Air traffic was halted due to balloons moving in he direction of Vilnius Airport",
      link: "https://www.vilnius-airport.lt/en/news/on-saturday-night-flight-operations-at-vilnius-and-kaunas-airports-were-fully-restored-although-flight-delays-may-occur-throughout-the-day"
    },
    {
      popupType: 'Weather balloons / Smuggle balloons / Airport closure',
      date: '25 Oct 2025, 21:35 - 03:30',
      details: "Air traffic was halted due to balloons moving in he direction of Vilnius Airport",
      link: "https://www.vilnius-airport.lt/en/news/on-sunday-night-flight-operations-at-vilnius-airport-were-fully-restored-some-flight-delays-may-still-occur-throughout-the-day"
    },
       {
      popupType: 'Weather balloons / Smuggle balloons / Airport closure',
      date: '26 Oct 2025, 21:42 - 04:30',
      details: "Air traffic was halted due to balloons moving in he direction of Vilnius Airport",
      link: "https://www.vilnius-airport.lt/en/news/on-monday-night-flights-and-operations-at-vilnius-airport-were-fully-resumed-however-flight-delays-may-occur-throughout-the-day"
    },
    {
      popupType: 'Weather balloons / Smuggle balloons / Airport closure',
      date: '30 Oct 2025, 20:10 - 22:43',
      details: "Air traffic was halted due to balloons moving in he direction of Vilnius Airport",
      link: "https://www.vilnius-airport.lt/en/news/flights-and-operations-fully-resumed-at-vilnius-airport-overnight-minor-delays-possible-during-the-day"
    },
     {
      popupType: 'Weather balloons / Smuggle balloons / Airport closure',
      date: ' 08 Nov 2025, 20:45 - 21:50',
      details: "Air traffic was halted due to balloons moving in he direction of Vilnius Airport",
      link: "https://www.vilnius-airport.lt/en/news/vilnius-airport-operations-temporarily-disrupted-on-saturday-evening-have-been-restored"
    },
    {
      popupType: 'Weather balloons / Smuggle balloons / Airport closure',
      date: '23 / 24 Nov 2025, 18:55 - 00:25; 01:40 - 03:25',
      details: "Air traffic was halted due to balloons moving in he direction of Vilnius Airport",
      link: "https://www.vilnius-airport.lt/en/news/vilnius-airport-operations-disrupted-on-november-23-24"
    },
    {
      popupType: 'Weather balloons / Smuggle balloons / Airport closure',
      date: ' 28 Nov 2025, 23:15 - 07:03',
      details: "Air traffic was halted due to balloons moving in he direction of Vilnius Airport",
      link: "https://www.vilnius-airport.lt/en/news/airspace-restrictions-at-vilnius-airport-on-november-28-29"
    },
     {
      popupType: 'Weather balloons / Smuggle balloons / Airport closure',
      date: '30 Nov 2025, 18:09 - 05:00 ',
      details: "Air traffic was halted due to balloons moving in he direction of Vilnius Airport",
      link: "https://www.vilnius-airport.lt/en/news/temporary-airspace-restrictions-above-vilnius-airport-lifted-operations-restored"
    },
    {
      popupType: 'Weather balloons / Smuggle balloons / Airport closure',
      date: '03 / 04 Dec 2025, 19:36 - 21:06; 22:24 - 00:56; 01:15 - 02:30',
      details: "Air traffic was halted due to balloons moving in the direction of Vilnius Airport <br>The report by the airport called this attack a 'hybrid attack by Belarus'",
      link: "https://www.vilnius-airport.lt/en/news/temporary-disruptions-at-vilnius-airport-resolved"
    },
   {
      popupType: 'Smuggle balloons / Airport closure',
      date: '21 Sep 2026, 23:25 - 02:40',
      details: "Air traffic was halted due to balloons moving from Belarus in the direction of Vilnius Airport ",
      link: "https://www.lrt.lt/en/news-in-english/19/3060081/vilnius-airport-forced-to-impose-airspace-restrictions-over-threat-of-smuggling-balloons?srsltid=AU7gw4XaozhD-wjXTTOwWR5G2dIoikxAR-6erkEB8OEHkPgw4YCoN6Ce"
    },
  ]
},

{
    lat: 55.10704,
    lng: 21.91684,
    type: 'jet',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2025',
    month: '10',
    popupType: 'Airspace incursion', // shown in popup
    date: '23 Oct 2025, 17:00',
    details: "Two Russian military aircraft (SU-30 fighter jet & Il-78 refueling tanker) entered Lithuanian airspace for ~18 seconds",
    link: "https://www.euronews.com/2025/10/23/two-russian-military-aircraft-enter-nato-member-lithuanias-airspace-military-says",
    country: "Border region with Kaliningrad, Lithuania 🇱🇹"
  },

{
    lat: 54.96462,
    lng: 24.08813,
    type: 'balloon',      // used for filtering
    risk: 'yellow',
    place: 'airports',
    year: '2025',
    month: '10',
    popupType: 'Weather balloons / Smuggle balloons / Airport closure', // shown in popup
    date: '24 Oct 2025, 20:36 - 02:35',
    details: "Air traffic was halted due to balloons moving in he direction of Kaunas Airport",
    link: "https://www.vilnius-airport.lt/en/news/on-saturday-night-flight-operations-at-vilnius-and-kaunas-airports-were-fully-restored-although-flight-delays-may-occur-throughout-the-day",
    country: "Kaunas Airport, Lithuania 🇱🇹"
  },

  {
    lat: 54.211111,
    lng: 24.572222,
    type: 'drone',      // used for filtering
    risk: 'brown',
    place: 'others',
    year: '2026',
    month: '03',
    popupType: 'Crash site', // shown in popup
    date: '23 Mar 2026',
    details: "A Ukrainian drone crashed in Lithuania after entering it through Belarusian airspace which likely targeted Russia's oil loading terminal in Primorsk.",
    link: "https://www.reuters.com/world/drone-that-crashed-lithuania-came-ukraine-lithuanian-pm-says-2026-03-24/",
    country: "Varėna district, Lithuania 🇱🇹"
  },

   
  {
    lat: 54.7752,
    lng: 24.1991,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '09',
    popupType: 'Airspace incursion / crash site', // shown in popup
    date: '15 Sep 2026, shortly after midnight',
    details: "Shortly after midnight a drone entered Lithuanian airspace from Belarus. Vilnius airport was closed and a level 2 warning was send to citizens in the Vilnius region. NATO jets were scrambled and shot down the drone. <br><br> UPDATE 15.09.2026 <br> Defence Minister Robertas Kaunas confirmed that the drone was equipped with explosives",
    link: "https://www.lrt.lt/naujienos/lietuvoje/2/3052419/nkvc-tikslina-nato-naikintuvai-drona-sunaikino-kaisiadoriu-rajono-teritorijoje",
    country: "Pratkūnai, Lithuania 🇱🇹"
  },

     {
    lat:  56.153141,
    lng:  24.5376169,
    type: 'drone',      // used for filtering
    risk: 'brown',
    place: 'others',
    year: '2026',
    month: '10',
    popupType: 'Airspace incursion / crash site', // shown in popup
    date: '18 Oct 2026, 07:00 - 08:11',
    details: "Lithuanian radars spotted a drone coming from Poland in the direction of Lithuania causing NATO jets to  be scrambled. Citizens in Šiauliai and Panevėžys districts were forced to evacuate into bunkers. The debris of the drone was later found near the village of Juodžionys. <br> According to Lithuanian authorities the drone was part of Ukraine's attack on St. Petersburg ",
    link: "https://www.lrt.lt/en/news-in-english/19/3087078/lithuanian-minister-says-sunday-drone-crash-was-part-of-ukrainian-attack-on-st-petersburg?srsltid=AU7gw4WGa8_UIa-jxZMmR0sV72tILEzuH0N853b4GxLlEKWt0xVrDRL0",
    country: "Juodžionys, Lithuania 🇱🇹"
  },

   /* =========================
        L U X E M B O U R G
    ========================= */

  {
    lat: 49.6268,
    lng: 6.2121,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'airports',
    year: '2026',
    month: '09',
    popupType: 'Drone sighting / airport closure', // shown in popup
    date: '18 Sep 2026, 21:45 - 00:30',
    details: "Unauthorized drone activity was reported at the airport causing the airport to be closed. 19 flights had to be diverted.",
    link: "https://today.rtl.lu/news/luxembourg/drone-activity-over-luxembourg-airport-forces-19-flights-to-divert-962305685",
    country: "Luxembourg airport, Luxembourg 🇱🇺"
  },

{
  lat: 49.809444,
  lng: 6.215556,
  type: 'drone',        // used for filtering
  risk: 'yellow',
  place: 'others',
  year: ['2026'],
  month: ['09'],
  country: "Medernach, Luxembourg 🇱🇺",

  incidents: [
    {
      popupType: 'Drone sighting', // shown in popup
      date: '15 Sep 2026',
      details: "Citizens reported the sighting of suspicious drones. The government convened a drone task force following this incident.",
      link: "https://www.wort.lu/luxemburg/stadaland/drohnenmeldungen-im-luxemburgischen-luftraum-in-der-region-medernach/161616744.html",
    },
    {
      popupType: 'Drone sighting', // shown in popup
      date: '16 Sep 2026',
      details: "Citizens reported the sighting of suspicious drones. The government convened a drone task force following this incident.",
      link: "https://www.wort.lu/luxemburg/stadaland/drohnenmeldungen-im-luxemburgischen-luftraum-in-der-region-medernach/161616744.html",
    },
  ]
},

{
    lat: 49.7625,
    lng: 6.033889,
    type: 'drone',      // used for filtering
    risk: 'green',
    place: 'others',
    year: '2026',
    month: '09',
    popupType: 'Possible drone sighting', // shown in popup
    date: '18 Sep 2026, evening',
    details: "According to videos obtained by RTL, suspicious lightings have been observed in multiple locations across northern and north-eastern Luxembourg prior to the incident at Luxembourg airport. Authorities have not yet commented on these incidents",
    link: "https://today.rtl.lu/news/luxembourg/drone-activity-over-luxembourg-airport-forces-19-flights-to-divert-962305685",
    country: "Grevenknapp, Luxembourg 🇱🇺"
  },

   {
    lat: 49.750556,
    lng: 6.006667,
    type: 'drone',      // used for filtering
    risk: 'green',
    place: 'others',
    year: '2026',
    month: '09',
    popupType: 'Possible drone sighting', // shown in popup
    date: '18 Sep 2026, evening',
    details: "According to videos obtained by RTL, suspicious lightings have been observed in multiple locations across northern and north-eastern Luxembourg prior to the incident at Luxembourg airport. Authorities have not yet commented on these incidents",
    link: "https://today.rtl.lu/news/luxembourg/drone-activity-over-luxembourg-airport-forces-19-flights-to-divert-962305685",
    country: "Buschdorf, Luxembourg 🇱🇺"
  },

{
    lat: 49.737222,
    lng: 6.018889,
    type: 'drone',      // used for filtering
    risk: 'green',
    place: 'others',
    year: '2026',
    month: '09',
    popupType: 'Possible drone sighting', // shown in popup
    date: '18 Sep 2026, evening',
    details: "According to videos obtained by RTL, suspicious lightings have been observed in multiple locations across northern and north-eastern Luxembourg prior to the incident at Luxembourg airport. Authorities have not yet commented on these incidents",
    link: "https://today.rtl.lu/news/luxembourg/drone-activity-over-luxembourg-airport-forces-19-flights-to-divert-962305685",
    country: "Brouch, Luxembourg 🇱🇺"
  },

   {
    lat: 49.868611,
    lng: 6.16,
    type: 'drone',      // used for filtering
    risk: 'green',
    place: 'others',
    year: '2026',
    month: '09',
    popupType: 'Possible drone sighting', // shown in popup
    date: '18 Sep 2026, evening',
    details: "According to videos obtained by RTL, suspicious lightings have been observed in multiple locations across northern and north-eastern Luxembourg prior to the incident at Luxembourg airport. Authorities have not yet commented on these incidents",
    link: "https://today.rtl.lu/news/luxembourg/drone-activity-over-luxembourg-airport-forces-19-flights-to-divert-962305685",
    country: "Diekirch, Luxembourg 🇱🇺"
  },

      {
    lat: 49.811939,
    lng: 6.098153,
    type: 'drone',      // used for filtering
    risk: 'green',
    place: 'others',
    year: '2026',
    month: '09',
    popupType: 'Possible drone sighting', // shown in popup
    date: '18 Sep 2026, evening',
    details: "According to videos obtained by RTL, suspicious lightings have been observed in multiple locations across northern and north-eastern Luxembourg prior to the incident at Luxembourg airport. Authorities have not yet commented on these incidents",
    link: "https://today.rtl.lu/news/luxembourg/drone-activity-over-luxembourg-airport-forces-19-flights-to-divert-962305685",
    country: "Colmar-Berg, Luxembourg 🇱🇺"
  },

   /* =========================
        M O L D O V A
    ========================= */

     {
    lat: 46.9277,
    lng: 28.9317,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '09',
    popupType: 'Drone incursion', // shown in popup
    date: '08 Sep 2026',
    details: "A drone almost hit President Zelenskyy‘s plane departing from Chișinău to Oslo. <br> According to Norwegian Prime Minister Jonas Gahr Støre the incident almost ended in a tragedy",
    link: "https://www.reuters.com/world/europe/zelenskiys-plane-almost-hit-by-drone-tuesday-norway-pm-says-2026-09-09/",
    country: "Chișinău Airport, Moldova 🇲🇩"
  },

            {
    lat: 47.90917,
    lng: 28.64444,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '09',
    popupType: 'Drone incursion', // shown in popup
    date: '24 Sep 2026, 06:58 - 07:11',
    details: "At 06:58 another drone entered Moldovan airspace flying from Kodyma, Vinnytsia Oblast towards Socola, Șoldănești District. The drone disappeared from the radars at 07:11 near Cunicea, Camenca District.",
    link: "https://www.army.md/index.php/en/press-releases/inform-19",
    country: "Cunicea, Moldova 🇲🇩"
  },

   
         {
    lat: 47.890,
    lng: 28.355,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '09',
    popupType: 'Drone incursion', // shown in popup
    date: '24 Sep 2026, 06:35 - 06:45',
    details: "At 06:35 another drone entered Moldovan airspac from Pridnistreanske, Vinnytsia Oblast flying towards Volovița, Soroca. Citizens reported the sighting after spotting the drone flying along the route Gura Căinarului–Lunga–Băhrinești–Gura Camencii in the Florești district.",
    link: "https://www.army.md/index.php/en/press-releases/inform-19",
    country: "Gura Camencii, Moldova 🇲🇩"
  },

         {
    lat: 48.138333,
    lng: 28.421389,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '09',
    popupType: 'Drone incursion', // shown in popup
    date: '24 Sep 2026, 05:21',
    details: "A border police patrol spotted a drone entering Moldovan airspace at 05:21 from the direction of Velyke Koshnytsia, Vinnytsia Oblast before leaving it again.",
    link: "https://www.army.md/index.php/en/press-releases/inform-19",
    country: "Vasilcău, Moldova 🇲🇩"
  },

      {
    lat: 48.372222,
    lng: 26.843333,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '09',
    popupType: 'Drone incursion', // shown in popup
    date: '24 Sep 2026, 06:14 - 06:16',
    details: "At 06:14 a drone entered Moldovan airspace from Chelymentsi Chernivtsi Oblast, flying towards Larga, Briceni district. The drone left flying back towards Chelymentsi, Chernivtsi Oblast",
    link: "https://www.army.md/index.php/en/press-releases/inform-19",
    country: "Larga, Moldova 🇲🇩"
  },

         {
    lat: 46.85,
    lng: 29.35,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '09',
    popupType: 'Crash site', // shown in popup
    date: '30 Sep 2026, 05:43',
    details: "A drone entered Moldovan airspace and exploded at 05:43 outside of Hîrbovăț, Anenii Noi district.",
    link: "https://www.army.md/en/press-releases/inform-22",
    country: "Hîrbovăț, Moldova 🇲🇩"
  },

         {
    lat: 47.248889,
    lng: 29.173056,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '09',
    popupType: 'Drone incursion', // shown in popup
    date: '30 Sep 2026, 10:26 - 11:07',
    details: "At 10:26 a drone entered Moldovan airspace in the area of Lunga, Dubăsari district, before heading north and disappearing from the radars at 11:07 near Arionești, Dondușeni district. The airspace in the Northern and Central zone was closed",
    link: "https://www.army.md/en/press-releases/inform-22",
    country: "Lunga, Moldova 🇲🇩"
  },

                     {
    lat: 47.304167,
    lng: 28.925278,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '09',
    popupType: 'Drone incursion', // shown in popup
    date: '30 Sep 2026, 20:45 - 21:07',
    details: "A drone entered Moldovan airspace near Slobozia-Rașcov, Transnistria from Shershentsi Vinnytsia Oblast. The drone then continued flying towards Țipova, Rezina District before disappearing from the radars around Brănești, Orhei district. ",
    link: "https://www.army.md/index.php/en/press-releases/inform-23",
    country: "Brănești, Moldova 🇲🇩"
  },

      {
    lat: 46.455,
    lng: 29.985833,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
  year: ['2026'],
  month: ['10, 11'],
 country: "Crocmaz, Moldova 🇲🇩",

  incidents: [
         {
       popupType: 'Crash site', // shown in popup
       date: '03 Oct 2026, 07:53',
       details: "Two drones and three rockets entered Moldovan airspace between 07:45 and 08:00 before crashing in Moldova. The explosion occured at 07:53 while the crash site was identified at 08:20. <br> No casualties were reported.",
       link: "https://unimedia.info/ro/news/7c784254b8d568b4/cronologia-deflagratiilor-minut-cu-minut-cand-si-unde-exact-au-explodat-cele-5-drone-politia-a-securizat-zonele",
    },
       {
       popupType: 'Drone incursion', // shown in popup
       date: '20 Nov 2026, 14:48 - 14:49',
       details: "A drone entered Moldovan airspace from Yaski, Ukraine in the direction of Crocmaz at 14:48 and left again a minute later near Tudora flying towards Udobnoe in the Odesa region of Ukraine.",
       link: "https://www.army.md/index.php/en/press-releases/inform-41",
    },
     
    {
       popupType: 'Drone incursion', // shown in popup
       date: '28 Nov 2026, 14:58 - 15:00',
       details: "At 14:58 a drone entered Moldovan airspace near Crocmaz before leaving at 15:00 near Palanca towards Ukraine.",
       link: "https://www.army.md/index.php/en/press-releases/inform-44",
    },
  ]
},
   
         {
    lat: 47.083333,
    lng: 29.3,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '10',
    popupType: 'Crash site', // shown in popup
    date: '03 Oct 2026, 08:00',
    details: "Two drones and three rockets entered Moldovan airspace between 07:45 and 08:00 before crashing in Moldova. One of the objects crashed between the villages of Delacău and Puhăceni at 08:00 and was identified at 08:30. <br> No casualties were reported.",
    link: "https://unimedia.info/ro/news/7c784254b8d568b4/cronologia-deflagratiilor-minut-cu-minut-cand-si-unde-exact-au-explodat-cele-5-drone-politia-a-securizat-zonele",
    country: "Delacău, Moldova 🇲🇩"
  },

            {
    lat: 46.633333,
    lng: 29.4,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '10',
    popupType: 'Crash site', // shown in popup
    date: '03 Oct 2026, 07:50',
    details: "Two drones and three rockets entered Moldovan airspace between 07:45 and 08:00 before crashing in Moldova. The drone crashed at 07:50 and was the crash site was found at 08:15. <br> No casualties were reported.",
    link: "https://unimedia.info/ro/news/7c784254b8d568b4/cronologia-deflagratiilor-minut-cu-minut-cand-si-unde-exact-au-explodat-cele-5-drone-politia-a-securizat-zonele",
    country: "Căușeni, Moldova 🇲🇩"
  },

   
            {
    lat: 46.701111,
    lng: 29.089167,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '10',
    popupType: 'Crash site', // shown in popup
    date: '03 Oct 2026, 08:24',
    details: "Two drones and three rockets entered Moldovan airspace between 07:45 and 08:00 before crashing in Moldova. The explosion occured in the outskirts of Constantinovca at 08:24 and was located at 09:15. <br> No casualties were reported.",
    link: "https://unimedia.info/ro/news/7c784254b8d568b4/cronologia-deflagratiilor-minut-cu-minut-cand-si-unde-exact-au-explodat-cele-5-drone-politia-a-securizat-zonele",
    country: "Constantinovca, Moldova 🇲🇩"
  },

               {
    lat: 46.749167,
    lng: 28.606111,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '10',
    popupType: 'Crash site', // shown in popup
    date: '03 Oct 2026, 08:03',
    details: "Two drones and three rockets entered Moldovan airspace between 07:45 and 08:00 before crashing in Moldova. One of the explosions occured in the outskirts of Dubovca at 08:03. The crash site was identified at 08:40. <br> No casualties were reported.",
    link: "https://unimedia.info/ro/news/7c784254b8d568b4/cronologia-deflagratiilor-minut-cu-minut-cand-si-unde-exact-au-explodat-cele-5-drone-politia-a-securizat-zonele",
    country: "Dubovca, Moldova 🇲🇩"
  },

   {
    lat: 46.409444,
    lng: 30.093056,
   type: 'drone',      // used for filtering
   risk: 'yellow',
   place: 'others',
  year: ['2026'],
  month: ['09, 10'],
country: "Palanca, Moldova 🇲🇩",

  incidents: [
         {
         popupType: 'Drone incursion', // shown in popup
         date: '21 Sep 2026, 12:34 - 12:36 ',
         details: "At 12:34 a drone entered Moldovan airspace from Maiaki, Odesa Oblast, and left again at 12:36 in the direction of Biliaivka, Odesa Oblast.",
         link: "https://www.army.md/en/press-releases/inform-18",
    },
    {
       popupType: 'Drone incursion', // shown in popup
       date: '03 Oct 2026, 08:04 - 08:05',
       details: "An object entered Moldovan airspace at 08:04 from Udobnoe, Odesa Oblast, and left a minute later in the direction of Bilyaivka, Odesa Oblast.",
       link: "https://www.army.md/index.php/en/press-releases/clarification",
    },
  ]
},

   {
  lat: 47.667778,
  lng: 29.211389,
  type: 'drone',        // used for filtering
  risk: 'yellow',
  place: 'others',
  year: ['2026'],
  month: ['09, 10'],
  country: "Pervomaisc, Moldova 🇲🇩",

  incidents: [
         {
      popupType: 'Airspace incursion', // shown in popup
      date: '26 Sep 2026, 11:16 - 11:18 ',
     details: "A drone entered Moldovan airspace at 11:16 from Stepanivka, Odesa Oblast in the area of Novocotovsc, Transnistria. It left at 11:18 near Pervomaisc, Transnistria towards Lymanske, Odesa Oblast.",
      link: "https://www.army.md/en/press-releases/inform-20",
    },
    {
      popupType: 'Airspace incursion', // shown in popup
      date: '07 Oct 2026, 08:43 - 08:44 ',
     details: "A drone entered Moldovan airspace at 08:43 near Pervomaisc before leaving the airspace a minute later in the direction of Limanske, Odesa Oblast. ",
      link: "https://www.army.md/index.php/en/press-releases/inform-25",
    },
    {
      popupType: 'Airspace Incursion', // shown in popup
    date: '07 Oct 2026, 20:04 - 20:05',
    details: "A drone entered Moldovan airspace at 20:04 near Pervomaisc before leaving the airspace a minute later in the direction of Limanske, Odesa Oblast. ",
    link: "https://www.army.md/index.php/en/press-releases/inform-26",
    },
         {
       popupType: 'Rocket incursion', // shown in popup
    date: '11 Nov 2026, 06:06 - 06:10',
    details: "Two Russian Banderol missiles entered Moldovan airspace. The first missile crossed into Moldovan airspace near Pervomaisc from Lymanske at 06:06. At 06:10 the missile left again in the direction of Razdelnaya",
    link: "https://www.army.md/index.php/en/press-releases/inform-37",
    },
  ]
},

                  {
    lat: 46.8207151,
    lng: 29.1390186,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '10',
    popupType: 'Crash site', // shown in popup
    date: '10 Oct 2026',
    details: "A drone entered Moldovan airspace at night and was followed by an explosion outside of the towns of Geamăna and Văratic",
    link: "https://www.army.md/en/press-releases/inform-28",
    country: "Geamăna, Moldova 🇲🇩"
  },
   
   {
    lat: 46.538889,
    lng: 29.856667,
    type: 'drone',      // used for filtering
    risk: 'yellow',
  place: 'others',
  year: ['2026'],
  month: ['10, 11'],
country: "Purcari, Moldova 🇲🇩",

  incidents: [
         {
      popupType: 'Airspace incursion', // shown in popup
    date: '15 Oct 2026, 01:43 - 01:51',
    details: "A drone entered Moldovan airspace at 01:43 from Hradynivka, Odesa Oblast. At 01:51 it left the airspace again in the direction of Starokazachye, Odesa Oblast.",
    link: "https://www.army.md/en/press-releases/inform-29",
    },
    {
       popupType: 'Drone incursion', // shown in popup
    date: '21 Nov 2026, 11:20 - 11:25 / 11:31 - 11:32',
    details: "A drone entered Moldovan airspace near Purcari from Troitske in Ukraine. It left Moldovan airspace at 11:25 near Pervomaisc moving towards Troitske in Ukraine before reentering Moldova at 11:31 near Purcari, where it stayed for a minute and left once again towards Troitske.",
    link: "https://www.army.md/index.php/en/press-releases/inform-42",
    },
  ]
},


            {
    lat: 47.8775949,
    lng: 29.1736613,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '10',
    popupType: 'Airspace incursion', // shown in popup
    date: '15 Oct 2026, 23:02 - 23:20',
    details: "A drone entered Moldovan airspace at 23:02 near Ivanovca, Transnistria from Tymkove, Odesa Oblast. At 23:20 it left Moldovan airspace again via Bronnytsia, Vinnytsia Oblast.",
    link: "https://www.army.md/en/press-releases/inform-30",
    country: "Ivanovca, Moldova 🇲🇩"
  },

      {
    lat: 46.435,
    lng: 30.0425,
    type: 'drone',      // used for filtering
    risk: 'orange',
  place: 'others',
  year: ['2026'],
  month: ['10, 11'],
  country: "Tudora, Moldova 🇲🇩",

  incidents: [
         {
       popupType: 'Airspace incursion', // shown in popup
    date: '16 Oct 2026, 03:37 - 03:38',
    details: "A drone entered Moldovan airspace around Tudora from Starokazachye, Odesa Oblast and left Moldova a minute later on the same trajectory., ",
    link: "https://www.army.md/en/press-releases/inform-30",
         },
    {
       popupType: 'Rocket incursion', // shown in popup
    date: '11 Nov 2026, 06:04 - 06:09',
    details: "Two Russian Banderol missiles entered Moldovan airspace. The first missile crossed into Moldovan airspace near Tudora from Yaski at 06:04. At 06:09 the missile left again in the direction of Starokazachye",
    link: "https://www.army.md/index.php/en/press-releases/inform-37",
    },
  ]
},

                  {
    lat: 48.433333,
    lng: 27.8,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '10',
    popupType: 'Airspace incursion', // shown in popup
    date: '16 Oct 2026, 03:46 - 03:48',
    details: "A drone entered Moldovan airspace around Otaci from Mohyliv-Podilskyi, Vinnytsia Oblast. It left at 03:48 near Hadarauti, Ocnița district.",
    link: "https://www.army.md/en/press-releases/inform-30",
    country: "Otaci, Moldova 🇲🇩"
  },

         {
    lat: 46.494444,
    lng: 29.923611,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '10',
    popupType: 'Airspace incursion', // shown in popup
    date: '16 Oct 2026, 05:59 - 06:10',
    details: "A drone entered Moldovan airspace at 05:59 near Căplani before leaving at 06:00 near Olănești. At 06:09 it reentered Moldovan airspace near Purcari, Ștefan Vodă and left at 06:10 via Dnestrovsc, Transnistria in direction of Hradenytsi, Odesa Oblast.",
    link: "https://www.army.md/en/press-releases/inform-30",
    country: "Olănești, Moldova 🇲🇩"
  },

      {
    lat: 48.143333,
    lng: 27.572778,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '10',
    popupType: 'Crash site', // shown in popup
    date: '16 Oct 2026, 16:22',
    details: "A drone entered Moldovan airspace near Sobari, Soroca District. The drone later crashed near Codrenii Noi, near the village of Scaieni, Dondușeni District. ",
    link: "https://www.army.md/en/press-releases/inform-31",
    country: "Codrenii Noi, Moldova 🇲🇩"
  },

      {
    lat: 47.570278,
    lng: 28.663333,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '10',
    popupType: 'Crash site', // shown in popup
    date: '23 Oct 2026, 13:59 - 14:12 ',
    details: "A Geran-4 type drone entered Moldovan airspace at 13:50 around Frunzeuca, Transnistria and disappeared from the radars at 14:10 around Pepeni, Sîngerei District. It reappeared at 14:12 near Meșeni, Rezina District. It later crashed in Chiștelnița, Telenești District near a house.",
    link: "https://www.army.md/en/press-releases/inform-32",
    country: "Chiștelnița, Moldova 🇲🇩"
  },

            {
    lat: 47.373056,
    lng: 28.371667,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '10',
    popupType: 'Drone incursion', // shown in popup
    date: '31 Oct 2026, 16:24 - 16:54 ',
    details: "A drone has entered Moldovan airspace at 16:24 near Plopi, Transnistria before continuing further towards Țibirica, Călărași District, where it disappeared from the radars. It was later confirmed that it left Moldovan airspace. <br> It is possible that it is the same drone as the drones in the two incidents in Northeastern Romania later this evening.",
    link: "https://www.army.md/index.php/en/press-releases/inform-34",
    country: "Țibirica, Moldova 🇲🇩"
  },
   
               {
    lat: 48.094722,
    lng: 27.044722,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '10',
    popupType: 'Drone incursion', // shown in popup
    date: '31 Oct 2026, 17:50 - 18:12 ',
    details: "A drone entered Moldovan airspace near Sobor, Soroca district and continued its way towards Viișoara, Edineț district, where it left Moldovan airspace. <br> It is possible that it is the same drone as the drones in the two incidents in Northeastern Romania later this evening.",
    link: "https://www.army.md/index.php/en/press-releases/inform-34",
    country: "Viișoara, Moldova 🇲🇩"
  },

                  {
    lat: 46.6,
    lng: 29.933333,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '11',
    popupType: 'Drone incursion', // shown in popup
    date: '23 Nov 2026, 18:44 ',
    details: "A drone entered Moldovan airspace at 18:44 near Nezavertailovka from Hradenytsi in Ukraine. It disappeared from the radars near the Cuciurgan Power Plant.",
    link: "https://www.army.md/index.php/en/press-releases/inform-43",
    country: "Nezavertailovka, Moldova 🇲🇩"
  },

   
                  {
    lat: 47.065556,
    lng: 28.924444,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2026',
    month: '11',
    popupType: 'Crash site', // shown in popup
    date: '17 Nov 2026, 15:45 - 18:10 ',
    details: "Up to seven drones have been reported in Moldovan airspace on November 17th. One of these crashed in Cheltuitori. ",
    link: "https://www.army.md/en/press-releases/inform-39",
    country: "Cheltuitori, Moldova 🇲🇩"
  },

                     {
    lat: 47.373611,
    lng: 28.884444,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2026',
    month: '11',
    popupType: 'Crash site', // shown in popup
    date: '17 Nov 2026, 15:45 - 18:10 ',
    details: "Up to seven drones have been reported in Moldovan airspace on November 17th. One of these crashed in Pohorniceni. ",
    link: "https://www.army.md/en/press-releases/inform-39",
    country: "Pohorniceni, Moldova 🇲🇩"
  },

                        {
    lat: 47.55,
    lng: 28.916667,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2026',
    month: '11',
    popupType: 'Crash site', // shown in popup
    date: '17 Nov 2026, 15:45 - 18:10 ',
    details: "Up to seven drones have been reported in Moldovan airspace on November 17th. One of these crashed in Pohrebeni. ",
    link: "https://www.army.md/en/press-releases/inform-39",
    country: "Pohrebeni, Moldova 🇲🇩"
  },

                           {
    lat: 47.929444,
    lng: 28.591944,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2026',
    month: '11',
    popupType: 'Crash site', // shown in popup
    date: '17 Nov 2026, 15:45 - 18:10 ',
    details: "Up to seven drones have been reported in Moldovan airspace on November 17th. One of these crashed in Cuhureștii de Jos. ",
    link: "https://www.army.md/en/press-releases/inform-39",
    country: "Cuhureștii de Jos, Moldova 🇲🇩"
  },

                             {
    lat: 48.116667,
    lng: 28.1,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2026',
    month: '11',
    popupType: 'Crash site', // shown in popup
    date: '17 Nov 2026, 15:45 - 18:10 ',
    details: "Up to seven drones have been reported in Moldovan airspace on November 17th. One of these crashed in Băxani. ",
    link: "https://www.army.md/en/press-releases/inform-39",
    country: "Băxani, Moldova 🇲🇩"
  },

                                {
    lat: 48.416667,
    lng: 27.5,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2026',
    month: '11',
    popupType: 'Crash site', // shown in popup
    date: '17 Nov 2026, 15:45 - 18:10 ',
    details: "Up to seven drones have been reported in Moldovan airspace on November 17th. A possible crash has been reported in the Ocnița district. ",
    link: "https://www.army.md/en/press-releases/inform-39",
    country: "Ocnița, Moldova 🇲🇩"
  },

                                   {
    lat: 46.483333,
    lng: 28.25,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2026',
    month: '11',
    popupType: 'Crash site', // shown in popup
    date: '17 Nov 2026, 15:45 - 18:10 ',
    details: "Up to seven drones have been reported in Moldovan airspace on November 17th. One of the drones have been reported near the town of Leova, where it dissappeared from the radars. ",
    link: "https://www.army.md/en/press-releases/inform-39",
    country: "Leova, Moldova 🇲🇩"
  },

   {
    lat: 48.323333,
    lng: 27.689167,
    type: 'balloon',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '11',
    popupType: 'Airspace incursion', // shown in popup
    date: '07 Nov 2026, 09:15 - 09:22 ',
    details: "An aerostat entered Moldovan airspace near Moșana at 09:15 and left again near Elizavetovca at 09:22 ",
    link: "https://www.army.md/en/press-releases/inform-36",
    country: "Moșana, Moldova 🇲🇩"
  },

   {
    lat: 48.323333,
    lng: 27.689167,
    type: 'balloon',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '11',
    popupType: 'Airspace incursion', // shown in popup
    date: '07 Nov 2026, 10:35 - 10:36 ',
    details: "A balloon entered Moldovan airspace near Elizavetovca at 10:35 and left again near Ruslanovca at 10:36 ",
    link: "https://www.army.md/en/press-releases/inform-36",
    country: "Elizavetovca, Moldova 🇲🇩"
  },

      {
    lat: 48.065278,
    lng: 28.515000,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2026',
    month: '11',
    popupType: 'Drone incursion', // shown in popup
    date: '04 Nov 2026, 04:23 - 04:25 ',
    details: "A drone entered Moldovan airspace from Zahnitkiv towards Camenca in the Transnistria region. It left Moldova two minutes later in the area of Vărăncău.",
    link: "https://www.army.md/en/press-releases/inform-35",
    country: "Vărăncău, Moldova 🇲🇩"
  },

         {
    lat: 47.696111,
    lng: 28.801111,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2026',
    month: '12',
    popupType: 'Drone incursion', // shown in popup
    date: '09 Dec 2026, 06:43 - 06:50',
    details: "A drone entered Moldovan airspace from Cremine, Ukraine and flew towards Naslavcea. The drone later disappeared from the radars near Gordinești. ",
    link: "https://www.army.md/en/press-releases/inform-45",
    country: "Gordinești, Moldova 🇲🇩"
  },

            {
    lat: 48.283333,
    lng: 26.883333,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2026',
    month: '12',
    popupType: 'Drone incursion', // shown in popup
    date: '09 Dec 2026, Between 06:43 - 07:06 and 06:50 - 07:06',
    details: "A second drone entered Moldovan airspace from Cremine, Ukraine between 06:43 and 06:50 and flew towards Naslavcea. At 07:06 the drone left Moldovan airspace and flew towards Podvirivka, Ukraine. ",
    link: "https://www.army.md/en/press-releases/inform-45",
    country: "Hlinaia, Moldova 🇲🇩"
  },

               {
    lat: 48.155833,
    lng: 28.584167,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2026',
    month: '12',
    popupType: 'Drone incursion', // shown in popup
    date: '15 Dec 2026, 18:16 - 18:28',
    details: "A drone entered Moldovan airspace at 18:16 in the direction of Rîbnița before leaving near Frunzăuca at 18:28.",
    link: "https://www.army.md/en/press-releases/unauthorized-flight-recorded-airspace-republic-moldova",
    country: "Frunzăuca, Moldova 🇲🇩"
  },

   
               {
    lat: 48.125278,
    lng: 28.232778,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2026',
    month: '12',
    popupType: 'Crash site', // shown in popup
    date: '23 Dec 2026',
    details: "A drone was found near the village of Țepilova in the Soroca district. Around 200 meters from the drone, investigators found a 90 kilogram heavy thermobaric warhead.",
    link: "https://newsmaker.md/ru/dron-v-sorokskom-raione-pravoohraniteli-obnarujili-boevuyu-chast-massoi-okolo-90-kg-gotovitsya-kontroliruemyi-vzryv",
    country: "Țepilova, Moldova 🇲🇩"
  },

                  {
    lat: 45.539167,
    lng: 28.442778,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2026',
    month: '12',
    popupType: 'Drone incursion', // shown in popup
    date: '30 Dec 2026, 12:11 - 12:12',
    details: "A jet-powered drone entered Moldovan airspace moving towards Etulia before leaving a minute later towards Reni, in the Odesa region.",
    link: "https://www.army.md/index.php/en/press-releases/aerial-object-crossed-airspace-republic-moldova-without-authorization-southern-part",
    country: "Etulia, Moldova 🇲🇩"
  },

   
                  {
    lat: 47.33041,
    lng: 29.567113,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2026',
    month: '12',
    popupType: 'Drone incursion', // shown in popup
    date: '27 Dec 2026, 19:28 - 19:29',
    details: "A jet-proppeller drone entered Moldovan airspace towards Carmanova, Transnistria before leaving leaving the airspace a minute later near Colosova and flying towards Vasylivka, Ukraine.",
    link: "https://www.army.md/index.php/en/press-releases/inform-49",
    country: "Colosova, Moldova 🇲🇩"
  },

                     {
    lat: 48.433333,
    lng: 27.333333,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2026',
    month: '12',
    popupType: 'Drone incursion', // shown in popup
    date: '27 Dec 2026, 08:51 - 09:02',
    details: "A drone entered Moldovan airspace near Rudi, Soroca district from Mironovka, Vinnytsia in Ukraine. The drone then flew towards Naslavcea and Clocușna before leaving near Grimăncăuți, Briceni flying towards Kelmentsi, Chernivtsi in Ukraine.",
    link: "https://www.army.md/index.php/en/press-releases/inform-48",
    country: "Clocușna, Moldova 🇲🇩"
  },

{
    lat: 48.069722,
    lng: 27.901667,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2026',
    month: '12',
    popupType: 'Drone incursion', // shown in popup
    date: '27 Dec 2026, 07:28 - 07:54',
    details: "A drone entered Moldovan airspace from Domnytsia in the Odesa region of Ukraine towards Colbasna, continuing over Plopi and Zaluceni in Transnistria. It then passed Chetrosu (Drochia district) and Rujnița (Ocnița district) towards Colicăuți and Cotiujeni, before leaving near Larga, Briceni flying towards Kelmentsi, Chernivtsi in Ukraine.",
    link: "https://www.army.md/index.php/en/press-releases/inform-47",
    country: "Chetrosu, Moldova 🇲🇩"
  },

     {
    lat: 48.313333,
    lng: 27.554444,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2026',
    month: '12',
    popupType: 'Drone incursion', // shown in popup
    date: '27 Dec 2026, 02:02 - 02:13',
    details: "A jet-powered drone entered Moldovan airspace from Mohyliv-Podilskyi in the Vinnytsia region of Ukraine towards Otaci. It headed towards Edineț, then changed direction back to its original route before disappearing from radar near Cernoleuca, Dondușeni district.",
    link: "https://www.army.md/index.php/en/press-releases/inform-46",
    country: "Cernoleuca, Moldova 🇲🇩"
  },
     /* =========================
        N E T H E R L A N D S
    ========================= */

{
  lat: 51.65831,
  lng: 5.69801,
  type: 'drone',        // used for filtering
  risk: 'yellow',
  place: 'militarybases',
  year: '2025',
  month: '11',
  country: "Volkel Air Base, Netherlands 🇳🇱",

  note: "Volkel is believed to be home to Dutch F-35 jets and US nuclear weapons",

  incidents: [
    {
      popupType: 'Drone sighting',
      date: '20 Nov 2025, sightings between 19:00 and 21:00',
      details: "An unspecified number of drones was spotted over Volkel Air Base and were subsequently chased away.",
      link: "https://www.rtl.nl/nieuws/binnenland/artikel/5540368/drones-eindhoven-volkel-tuinman-brekelmans-verjaagd"
    },
    {
      popupType: 'Drone sighting',
      date: '22 Nov 2025',
      details: "Additional unidentified drones were observed near sensitive infrastructure in the area.",
      link: "https://www.rtl.nl/nieuws/binnenland/artikel/5540368/drones-eindhoven-volkel-tuinman-brekelmans-verjaagd"
    }
  ]
},

  {
    lat: 51.45190,
    lng: 5.37488,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'airports',
    year: '2025',
    month: '11',
    popupType: 'Drone sighting / airport closure', // shown in popup
    date: '22 Nov 2025,  ~19:00 - 23:00',
    details: "Air traffic was halted following the sighting of multiple drones at the airport ",
    link: "https://www.rtl.nl/nieuws/binnenland/artikel/5540318/vliegverkeer-eindhoven-airport-weer-hervat-na-eerdere-sluiting",
    country: "Eindhoven Airport, Netherlands 🇳🇱",
    note: "Eindhoven airport is both a publicly and militarily used airport",
  },

 {
    lat: 52.24350,
    lng: 5.63432,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2025',
     month: '12',
    popupType: 'Drone sighting', // shown in popup
    date: '07 Dec 2025, 10:20',
    details: "A drone entered Dutch airspace on an level where identification is required. The lack of it triggered the Quick Reaction Alert and two F-35 jets were scrambled. The drone left Dutch airspace ",
    link: "https://www.defensie.nl/actueel/nieuws/2025/12/07/f-35-gevechtsvliegtuigen-ingezet-voor-onbekend-object",
    country: "Netherlands 🇳🇱",
  },

     {
    lat: 52.511389,
    lng: 6.353056,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2025',
     month: '11',
    popupType: 'Drone sighting', // shown in popup
    date: '21 Nov 2025',
    details: "Multiple drones have been spotted over the Gasunie site in Vilsteren, Ommen muncipality. The police could not identify their origin or say what the drones did. <br><br> The muncipality decided not to inform the public in November.",
    link: "https://nos.nl/regio/overijssel/artikel/719487-drone-mysterie-boven-gasunie-in-ommen-herkomst-onbekend-gemeente-zweeg-na-melding",
    country: "Vilsteren, Netherlands 🇳🇱",
  },
   
{
  lat: 51.338056,
lng: 3.8275,
  type: 'drone',        // used for filtering
  risk: 'yellow',
  place: 'infrastructure',
  year: '2025',
  month: '11',
 country: "Port of Terneuzen, Netherlands 🇳🇱",

  incidents: [
    {
      popupType: 'Drone sighting',
     date: '12 Nov 2025, around midnight',
    details: "Around midnight four drones have been reported over Vlissingen and Terneuzen. Wether this incident is connected to the ones in Borssele and Domburg, which happened on that evening, is unknown.",
    link: "https://www.ad.nl/binnenland/vorig-jaar-ook-zwerm-onbekende-drones-bij-kerncentrale-borssele~a28e1b8d/?slug_rd=1",
    
    },
    {
      popupType: 'Drone sighting',
    date: '17 Nov 2025',
    details: "According to the port authority NSP, 'an unprecedented amount of drones' was seen over the port. Drones were seen over the chemical company Dow. The police was unable to independently verify those sightings",
    link: "https://nos.nl/artikel/2591151-drones-gezien-boven-havengebied-terneuzen-politie-vindt-niets",
    },
  ]
},

  {
    lat: 51.566433,
    lng: 3.550519,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2025',
     month: '11',
    popupType: 'Drone sighting', // shown in popup
    date: '12 Nov 2025, 19:00',
    details: "The coast guard spotted an unknown amount of drone(s). Police and coast guard were unable to find the drones later again.",
    link: "https://www.omroepzeeland.nl/nieuws/17958150/kustwacht-ziet-meerdere-drones-voor-zeeuwse-kust-vliegen",
    country: "Oostkapelle, Netherlands 🇳🇱",
  },

  {
    lat: 51.567222,
    lng: 4.931667,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'militarybases',
    year: '2025',
     month: '11',
    popupType: 'Drone sighting', // shown in popup
    date: '05 Nov 2025',
    details: "An air traffic controller spotted a drone over the control tower and calls it 'potentially espionage'. The drone was already gone once the police arrived",
    link: "https://www.volkskrant.nl/buitenland/de-spookdrone-die-angst-en-vertwijfeling-oproept-is-het-ultieme-russische-wapen~b89dcb62/",
    country: "Gilze-Rijen, Netherlands 🇳🇱",
  },

  {
    lat: 52.134167,
    lng: 5.283056,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2025',
     month: '11',
    popupType: 'Drone sighting', // shown in popup
    date: '22 Nov 2025',
    details: "A drone has been spotted at Camp New Amsterdam, where the Dutch Central Bank stores more than 14,000 tonnes of gold.",
    link: "https://www.brusselstimes.com/2071336/secret-drone-sightings-near-dutch-palace-raise-security-questions",
    country: "Camp New Amsterdam, Netherlands 🇳🇱",
  },

  {
    lat: 52.179722,
    lng: 5.227222,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2025',
     month: '11',
    popupType: 'Drone sighting', // shown in popup
    date: '22 Nov 2025',
    details: "A drone has been spotted over Drakensteyn Castle which is home to former Queen Beatrix. ",
    link: "https://www.brusselstimes.com/2071336/secret-drone-sightings-near-dutch-palace-raise-security-questions",
    country: "Drakensteyn Castle, Netherlands 🇳🇱",
  },

{
  lat: 53.448333,
  lng: 6.831111,
  type: 'drone',        // used for filtering
  risk: 'yellow',
  place: 'infrastructure',
  year: '2026',
  month: '10',
  country: "Port of Eemshaven , Netherlands 🇳🇱",

  note: "Eemshaven is a major industrial port and home to critical infrastructure and data centers. It is also an important port for NATO logistics and LNG terminals.",

  incidents: [
    {
      popupType: 'Drone sighting',
      date: '03 Oct 2026, sightings between 00:30 and 07:30',
      details: "An employee at the port reports seeing drones on multiple nights. Police was called and was able to confirm the sighting. <br> Groningen Seaports was able to confirm that these drones did not belong to them.",
      link: "https://www.rtvnoord.nl/112/1444701/onbekende-drones-gespot-boven-de-eemshaven-baart-ons-wel-zorgen"
    },
   {
      popupType: 'Drone sighting',
      date: '10 Oct 2026, sightings between 00:30 and 07:30',
      details: "The police received multiple reports of drone sightings over the weekend. After arriving at the scene the officers were able to confirm the sighting. <br> Groningen Seaports was able to confirm that these drones did not belong to them.",
      link: "https://omroepeemsdelta.nl/drones-boven-de-eemshaven-politie-doet-onderzoek-update/"
    },
        {
      popupType: 'Drone sighting',
      date: '11 Oct 2026, sightings between 00:30 and 07:30',
      details: "The police received multiple reports of drone sightings over the weekend. After arriving at the scene the officers were able to confirm the sighting. <br> Groningen Seaports was able to confirm that these drones did not belong to them.",
      link: "https://omroepeemsdelta.nl/drones-boven-de-eemshaven-politie-doet-onderzoek-update/"
    },
             {
      popupType: 'Drone sighting',
      date: '13 Oct 2026, sightings between 00:30 and 07:30',
      details: "Police once again received reports of a drone sighting. According to reports, a large mothership was seen out of which smaller drones emerged. <br> Groningen Seaports was able to confirm that these drones did not belong to them.",
      link: "https://omroepeemsdelta.nl/drones-boven-de-eemshaven-politie-doet-onderzoek-update/"
    },
             {
      popupType: 'Drone sighting',
      date: '17/18 Oct 2026, sightings between 00:30 and 07:30',
      details: "Police once again received reports of a drone sighting. <br> Groningen Seaports was able to confirm that these drones did not belong to them.",
      link: "https://www.zeelandnet.nl/nieuws/weer-drones-boven-eemshavengebied-in-groningen?utm_source=chatgpt.com"
    },
  ]
},

     {
    lat: 53.1625,
    lng: 6.860556,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'infrastructure',
    year: '2026',
     month: '10',
    popupType: 'Drone sighting', // shown in popup
    date: 'Reported on 20 Oct 2026, date of the incident unknown',
    details: "Multiple drone sightings have been reported in East Groningen. <br> Zuidbroek is one of the locations and is home to a nitrogen facotry which prepares imported gas for later use by households and comapnies. ",
    link: "https://www.telegraaf.nl/binnenland/onbekende-drones-boven-oost-groningen-gesignaleerd/163330927.html",
    country: "Zuidbroek, Netherlands 🇳🇱",
  },

        {
    lat: 53.1682,
    lng: 6.9212,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'infrastructure',
    year: '2026',
     month: '10',
    popupType: 'Drone sighting', // shown in popup
    date: 'Reported on 20 Oct 2026, date of the incident unknown',
    details: "Multiple drone sightings have been reported in East Groningen. <br> Zonnepark Eekerpolder is one of the locations and is the largest solar park in the Netherlands. ",
    link: "https://www.telegraaf.nl/binnenland/onbekende-drones-boven-oost-groningen-gesignaleerd/163330927.html",
    country: "Zonnepark Eekerpolder, Netherlands 🇳🇱",
  },

           {
    lat: 53.139167,
    lng: 6.925833,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'infrastructure',
    year: '2026',
     month: '10',
    popupType: 'Drone sighting', // shown in popup
    date: 'Reported on 20 Oct 2026, date of the incident unknown',
    details: "Multiple drone sightings have been reported in East Groningen. <br> Meeden is one of the locations and hosts a major high-voltage substation. ",
    link: "https://www.telegraaf.nl/binnenland/onbekende-drones-boven-oost-groningen-gesignaleerd/163330927.html",
    country: "Meeden, Netherlands 🇳🇱",
  },

              {
    lat: 51.4,
    lng: 3.716667,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'infrastructure',
    year: '2025',
     month: '11',
    popupType: 'Drone sighting', // shown in popup
    date: '09 Nov 2025',
    details: "The martime pilot of the US-flagged MAERSK MONTANA reported three drones flying over the vessel which was headed towards Antwerp. The drones disappeared shortly afterwards.",
    link: "https://www.ad.nl/binnenland/vorig-jaar-ook-zwerm-onbekende-drones-bij-kerncentrale-borssele~a28e1b8d/?slug_rd=1",
    country: "MAERSK MONTANA, Western Scheldt, Netherlands 🇳🇱",
  },

   {
    lat: 51.563333,
    lng: 3.499833,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'infrastructure',
    year: '2025',
     month: '11',
    popupType: 'Drone sighting', // shown in popup
    date: '12 Nov 2025, early evening',
    details: "Six or seven drones were seen around Domburg. Wether this incident is connected to the ones in Terneuzen, Vlissingen, and Borssele, which happened later that evening, is unknown.",
    link: "https://www.ad.nl/binnenland/vorig-jaar-ook-zwerm-onbekende-drones-bij-kerncentrale-borssele~a28e1b8d/?slug_rd=1",
    country: "Domburg, Netherlands 🇳🇱",
  },

   
   {
    lat: 51.446389,
    lng: 3.579722,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'infrastructure',
    year: '2025',
     month: '11',
    popupType: 'Drone sighting', // shown in popup
    date: '12 Nov 2025, around midnight',
    details: "Around midnight four drones have been reported over Vlissingen and Terneuzen. Wether this incident is connected to the ones in Borssele and Domburg, which happened on that evening, is unknown.",
    link: "https://www.ad.nl/binnenland/vorig-jaar-ook-zwerm-onbekende-drones-bij-kerncentrale-borssele~a28e1b8d/?slug_rd=1",
    country: "Vlissingen, Netherlands 🇳🇱",
  },

      {
    lat: 51.43194,
    lng: 3.71667,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'infrastructure',
    year: '2025',
     month: '11',
    popupType: 'Drone sighting', // shown in popup
    date: '12 Nov 2025, evening',
    details: "A swarm of drones was seen near the power plant and it most likely breached the no-fly zone. After flying around the power plant at an altitude of 500 meters, the swarm flew towards the sea. The drones reportedly did not pose a threat to the power plant. <br> Wether this incident is connected to the ones in Terneuzen, Vlissingen, and Domburg, which happened on that evening, is unknown.",
    link: "https://www.ad.nl/binnenland/vorig-jaar-ook-zwerm-onbekende-drones-bij-kerncentrale-borssele~a28e1b8d/?slug_rd=1",
    country: "Borssele NPP, Netherlands 🇳🇱",
  },
    
     /* =========================
       N O R W A Y
    ========================= */

    {
    lat: 60.19315,
    lng: 11.09682,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'airports',
    year: '2025',
    month: '09',
    popupType: 'Drone sighting / airport closure', // shown in popup
    date: '23 Sep 2025, 00:30-04:00',
    details: "The airspace was closed following a drone sighting. A few hours earlier two foreign nationals were arrested for operating a different drone <br> Authorities do not rule out a connection to the incident in Copenhagen",
    link: "https://www.dr.dk/nyheder/indland/droner-set-over-koebenhavns-lufthavn",
    country: "Oslo Gardermoen Airport, Norway 🇳🇴"
  },

  {
    lat: 69.05483,
    lng: 18.54067,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'airports',
    year: '2025',
     month: '09',
    popupType: 'Drone sighting / airport closure', // shown in popup
    date: '28 Sep 2025, 20:18',
    details: "Two Chinese nationals have been arrested for flying a drone",
    link: "https://www.nrk.no/norge/fly-omdirigert-etter-droneobservasjon-1.17589626",
    country: "Bardufoss Airport, Norway 🇳🇴",
    note: "The area is surrounded by fjords, a popular tourist attraction",
  },

  {
    lat: 65.45869,
    lng: 12.21145,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'airports',
    year: '2025',
     month: '09',
    popupType: 'Drone sighting / airport closure', // shown in popup
    date: '29 Sep 2025, 20:18',
    details: "The police confirms the drone sighting and say that it has seen five to six drone in the sky. The police lost sight of the drones. <br><br>The police considers the Ørland incident, which was reported at the same time, as a likely false alarm",
    link: "https://www.nrk.no/nordland/politiet-om-droner-ved-bronnoysund-lufthavn_-_-sa-fem-seks-stykker-1.17590655#:~:text=Nyhetssenter%20Nordland-,Politiet%20om%20droner%20ved%20BrÃ¸nnÃ¸ysund%20lufthavn%3A%20â€“%20SÃ¥%20fem%2Dseks,vei%20fra%20BodÃ¸%20til%20Trondheim.",
    country: "Brønnøysund Airport, Norway 🇳🇴"
  },
    
     /* =========================
        P O L A N D
    ========================= */

 {
    lat: 54.07913,
    lng: 19.28654,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2025',
    month: '09',
    popupType: 'Drone incursion / crash site', // shown in popup
    date: ' 09/10 Sep 2025, ~23:30-06:45',
    details: "Russian drone crashed here (23 overall). Airspace closures affected Warsaw Chopin, Warsaw Modlin, Lublin, and Rzeszów-Jasionka airports. <br> Multiple drones were shot down by Polish and Dutch jets. <br> Drones crashed up to 450 km from the Ukrainian border and 300 km from the Belarusian border and entered Polish airspace from both Ukrainian and Belarusian airspace. <br><br> NATO Article 4 was invoked following this incident",
    link: "https://tvpworld.com/88854104/russian-drone-incursion-into-poland-factbox",
    country: "Oleśno, Poland 🇵🇱",
    note: "It is suspected that at least some of the drones were equipped with explosives",
    noteLink: "https://www.rp.pl/wojsko/art43326881-gen-maciej-klisz-w-wyrykach-po-zniszczeniu-domu-zapadla-decyzja-ze-bierzemy-to-na-klate"
  },

 {
    lat: 54.17067,
    lng: 21.14419,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2025',
    month: '09',
    popupType: 'Drone incursion / crash site', // shown in popup
    date: ' 09/10 Sep 2025, ~23:30-06:45',
    details: "Russian drone crashed here (23 overall). Airspace closures affected Warsaw Chopin, Warsaw Modlin, Lublin, and Rzeszów-Jasionka airports. <br> Multiple drones were shot down by Polish and Dutch jets. <br> Drones crashed up to 450 km from the Ukrainian border and 300 km from the Belarusian border and entered Polish airspace from both Ukrainian and Belarusian airspace. <br><br> NATO Article 4 was invoked following this incident",
    link: "https://tvpworld.com/88854104/russian-drone-incursion-into-poland-factbox",
    country: "Korsze, Poland 🇵🇱",
    note: "It is suspected that at least some of the drones were equipped with explosives",
    noteLink: "https://www.rp.pl/wojsko/art43326881-gen-maciej-klisz-w-wyrykach-po-zniszczeniu-domu-zapadla-decyzja-ze-bierzemy-to-na-klate"
  },

 {
    lat: 52.41383,
    lng: 21.78624,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2025',
    month: '09',
    popupType: 'Drone incursion / crash site', // shown in popup
    date: ' 09/10 Sep 2025, ~23:30-06:45',
    details: "Russian drone crashed here (23 overall). Airspace closures affected Warsaw Chopin, Warsaw Modlin, Lublin, and Rzeszów-Jasionka airports. <br> Multiple drones were shot down by Polish and Dutch jets. <br> Drones crashed up to 450 km from the Ukrainian border and 300 km from the Belarusian border and entered Polish airspace from both Ukrainian and Belarusian airspace. <br><br> NATO Article 4 was invoked following this incident",
    link: "https://tvpworld.com/88854104/russian-drone-incursion-into-poland-factbox",
    country: "Rabiany, Poland 🇵🇱",
    note: "It is suspected that at least some of the drones were equipped with explosives",
    noteLink: "https://www.rp.pl/wojsko/art43326881-gen-maciej-klisz-w-wyrykach-po-zniszczeniu-domu-zapadla-decyzja-ze-bierzemy-to-na-klate"
  },

 {
    lat: 52.03402,
    lng: 21.97834,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2025',
    month: '09',
    popupType: 'Drone incursion / crash site', // shown in popup
    date: ' 09/10 Sep 2025, ~23:30-06:45',
    details: "Russian drone crashed here (23 overall). Airspace closures affected Warsaw Chopin, Warsaw Modlin, Lublin, and Rzeszów-Jasionka airports. <br> Multiple drones were shot down by Polish and Dutch jets. <br> Drones crashed up to 450 km from the Ukrainian border and 300 km from the Belarusian border and entered Polish airspace from both Ukrainian and Belarusian airspace. <br><br> NATO Article 4 was invoked following this incident",
    link: "https://tvpworld.com/88854104/russian-drone-incursion-into-poland-factbox",
    country: "Wodynie, Poland 🇵🇱 ",
    note: "It is suspected that at least some of the drones were equipped with explosives",
    noteLink: "https://www.rp.pl/wojsko/art43326881-gen-maciej-klisz-w-wyrykach-po-zniszczeniu-domu-zapadla-decyzja-ze-bierzemy-to-na-klate"
  },

 {
    lat: 51.71693,
    lng: 21.10515,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2025',
    month: '09',
    popupType: 'Drone incursion / crash site', // shown in popup
    date: ' 09/10 Sep 2025, ~23:30-06:45',
    details: "Russian drone crashed here (23 overall). Airspace closures affected Warsaw Chopin, Warsaw Modlin, Lublin, and Rzeszów-Jasionka airports. <br> Multiple drones were shot down by Polish and Dutch jets. <br> Drones crashed up to 450 km from the Ukrainian border and 300 km from the Belarusian border and entered Polish airspace from both Ukrainian and Belarusian airspace. <br><br> NATO Article 4 was invoked following this incident",
    link: "https://tvpworld.com/88854104/russian-drone-incursion-into-poland-factbox",
    country: "Biała Góra, Poland 🇵🇱",
    note: "It is suspected that at least some of the drones were equipped with explosives",
    noteLink: "https://www.rp.pl/wojsko/art43326881-gen-maciej-klisz-w-wyrykach-po-zniszczeniu-domu-zapadla-decyzja-ze-bierzemy-to-na-klate"
  },

 {
    lat: 51.61669,
    lng: 20.57962,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2025',
    month: '09',
    popupType: 'Drone incursion / crash site', // shown in popup
    date: ' 09/10 Sep 2025, ~23:30-06:45',
    details: "Russian drone crashed here (23 overall). Airspace closures affected Warsaw Chopin, Warsaw Modlin, Lublin, and Rzeszów-Jasionka airports. <br> Multiple drones were shot down by Polish and Dutch jets. <br> Drones crashed up to 450 km from the Ukrainian border and 300 km from the Belarusian border and entered Polish airspace from both Ukrainian and Belarusian airspace. <br><br> NATO Article 4 was invoked following this incident",
    link: "https://tvpworld.com/88854104/russian-drone-incursion-into-poland-factbox",
    country: "Nowe Miasto nad Pilicą, Poland 🇵🇱",
    note: "It is suspected that at least some of the drones were equipped with explosives",
    noteLink: "https://www.rp.pl/wojsko/art43326881-gen-maciej-klisz-w-wyrykach-po-zniszczeniu-domu-zapadla-decyzja-ze-bierzemy-to-na-klate"
  },

 {
    lat: 51.37017,
    lng: 20.03559,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2025',
    month: '09',
    popupType: 'Drone incursion / crash site', // shown in popup
    date: ' 09/10 Sep 2025, ~23:30-06:45',
    details: "Russian drone crashed here (23 overall). Airspace closures affected Warsaw Chopin, Warsaw Modlin, Lublin, and Rzeszów-Jasionka airports. <br> Multiple drones were shot down by Polish and Dutch jets. <br> Drones crashed up to 450 km from the Ukrainian border and 300 km from the Belarusian border and entered Polish airspace from both Ukrainian and Belarusian airspace. <br><br> NATO Article 4 was invoked following this incident",
    link: "https://tvpworld.com/88854104/russian-drone-incursion-into-poland-factbox",
    country: "Mniszków, Poland 🇵🇱",
    note: "It is suspected that at least some of the drones were equipped with explosives",
    noteLink: "https://www.rp.pl/wojsko/art43326881-gen-maciej-klisz-w-wyrykach-po-zniszczeniu-domu-zapadla-decyzja-ze-bierzemy-to-na-klate"
  },

     {
    lat: 50.81616,
    lng: 20.87094,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2025',
    month: '09',
    popupType: 'Drone incursion / crash site', // shown in popup
    date: ' 09/10 Sep 2025, ~23:30-06:45',
    details: "Russian drone crashed here (23 overall). Airspace closures affected Warsaw Chopin, Warsaw Modlin, Lublin, and Rzeszów-Jasionka airports. <br> Multiple drones were shot down by Polish and Dutch jets. <br> Drones crashed up to 450 km from the Ukrainian border and 300 km from the Belarusian border and entered Polish airspace from both Ukrainian and Belarusian airspace. <br><br> NATO Article 4 was invoked following this incident",
    link: "https://tvpworld.com/88854104/russian-drone-incursion-into-poland-factbox",
    country: "Smyków, Poland 🇵🇱",
    note: "It is suspected that at least some of the drones were equipped with explosives",
    noteLink: "https://www.rp.pl/wojsko/art43326881-gen-maciej-klisz-w-wyrykach-po-zniszczeniu-domu-zapadla-decyzja-ze-bierzemy-to-na-klate"
  },

     {
    lat: 50.48317,
    lng: 20.99855,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2025',
    month: '09',
    popupType: 'Drone incursion / crash site', // shown in popup
    date: ' 09/10 Sep 2025, ~23:30-06:45',
    details: "Russian drone crashed here (23 overall). Airspace closures affected Warsaw Chopin, Warsaw Modlin, Lublin, and Rzeszów-Jasionka airports. <br> Multiple drones were shot down by Polish and Dutch jets. <br> Drones crashed up to 450 km from the Ukrainian border and 300 km from the Belarusian border and entered Polish airspace from both Ukrainian and Belarusian airspace. <br><br> NATO Article 4 was invoked following this incident",
    link: "https://tvpworld.com/88854104/russian-drone-incursion-into-poland-factbox",
    country: "Czyżów, Poland 🇵🇱",
    note: "It is suspected that at least some of the drones were equipped with explosives",
    noteLink: "https://www.rp.pl/wojsko/art43326881-gen-maciej-klisz-w-wyrykach-po-zniszczeniu-domu-zapadla-decyzja-ze-bierzemy-to-na-klate"
  },

     {
    lat: 50.79509,
    lng: 21.68261,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2025',
    month: '09',
    popupType: 'Drone incursion / crash site', // shown in popup
    date: ' 09/10 Sep 2025, ~23:30-06:45',
    details: "Russian drone crashed here (23 overall). Airspace closures affected Warsaw Chopin, Warsaw Modlin, Lublin, and Rzeszów-Jasionka airports. <br> Multiple drones were shot down by Polish and Dutch jets. <br> Drones crashed up to 450 km from the Ukrainian border and 300 km from the Belarusian borderand entered Polish airspace from both Ukrainian and Belarusian airspace. <br><br> NATO Article 4 was invoked following this incident",
    link: "https://tvpworld.com/88854104/russian-drone-incursion-into-poland-factbox",
    country: "Sobótka, Poland 🇵🇱",
    note: "It is suspected that at least some of the drones were equipped with explosives",
    noteLink: "https://www.rp.pl/wojsko/art43326881-gen-maciej-klisz-w-wyrykach-po-zniszczeniu-domu-zapadla-decyzja-ze-bierzemy-to-na-klate"
  },

     {
    lat: 50.70306,
    lng: 23.44076,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2025',
     month: '09',   
    popupType: 'Drone incursion / crash site', // shown in popup
    date: ' 09/10 Sep 2025, ~23:30-06:45',
    details: "Russian drone crashed here (23 overall). Airspace closures affected Warsaw Chopin, Warsaw Modlin, Lublin, and Rzeszów-Jasionka airports. <br> Multiple drones were shot down by Polish and Dutch jets. <br> Drones crashed up to 450 km from the Ukrainian border and 300 km from the Belarusian border and entered Polish airspace from both Ukrainian and Belarusian airspace. <br><br> NATO Article 4 was invoked following this incident",
    link: "https://tvpworld.com/88854104/russian-drone-incursion-into-poland-factbox",
    country: "Cześniki, Poland 🇵🇱",
    note: "It is suspected that at least some of the drones were equipped with explosives",
    noteLink: "https://www.rp.pl/wojsko/art43326881-gen-maciej-klisz-w-wyrykach-po-zniszczeniu-domu-zapadla-decyzja-ze-bierzemy-to-na-klate"
  },

     {
    lat: 50.87200,
    lng: 23.31099,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2025',
    month: '09',
    popupType: 'Drone incursion / crash site', // shown in popup
    date: ' 09/10 Sep 2025, ~23:30-06:45',
    details: "Russian drone crashed here (23 overall). Airspace closures affected Warsaw Chopin, Warsaw Modlin, Lublin, and Rzeszów-Jasionka airports. <br> Multiple drones were shot down by Polish and Dutch jets. <br> Drones crashed up to 450 km from the Ukrainian border and 300 km from the Belarusian border and entered Polish airspace from both Ukrainian and Belarusian airspace. <br><br> NATO Article 4 was invoked following this incident",
    link: "https://tvpworld.com/88854104/russian-drone-incursion-into-poland-factbox",
    country: "Sulmice, Poland 🇵🇱",
    note: "It is suspected that at least some of the drones were equipped with explosives",
    noteLink: "https://www.rp.pl/wojsko/art43326881-gen-maciej-klisz-w-wyrykach-po-zniszczeniu-domu-zapadla-decyzja-ze-bierzemy-to-na-klate"
  },

     {
    lat: 51.06694,
    lng: 22.53167,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2025',
     month: '09',   
    popupType: 'Drone incursion / crash site', // shown in popup
    date: ' 09/10 Sep 2025, ~23:30-06:45',
    details: "Russian drone crashed here (23 overall). Airspace closures affected Warsaw Chopin, Warsaw Modlin, Lublin, and Rzeszów-Jasionka airports. <br> Multiple drones were shot down by Polish and Dutch jets. <br> Drones crashed up to 450 km from the Ukrainian border and 300 km from the Belarusian border and entered Polish airspace from both Ukrainian and Belarusian airspace. <br><br> NATO Article 4 was invoked following this incident",
    link: "https://tvpworld.com/88854104/russian-drone-incursion-into-poland-factbox",
    country: "Bychawka Trzecia, Poland 🇵🇱",
    note: "It is suspected that at least some of the drones were equipped with explosives",
    noteLink: "https://www.rp.pl/wojsko/art43326881-gen-maciej-klisz-w-wyrykach-po-zniszczeniu-domu-zapadla-decyzja-ze-bierzemy-to-na-klate"
  },

     {
    lat: 51.48374,
    lng: 23.20494,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2025',
    month: '09',    
    popupType: 'Drone incursion / crash site', // shown in popup
    date: ' 09/10 Sep 2025, ~23:30-06:45',
    details: "Russian drone crashed here (23 overall). Airspace closures affected Warsaw Chopin, Warsaw Modlin, Lublin, and Rzeszów-Jasionka airports. <br> Multiple drones were shot down by Polish and Dutch jets. <br> Drones crashed up to 450 km from the Ukrainian border and 300 km from the Belarusian border and entered Polish airspace from both Ukrainian and Belarusian airspace. <br><br> NATO Article 4 was invoked following this incident",
    link: "https://tvpworld.com/88854104/russian-drone-incursion-into-poland-factbox",
    country: "Wielki Łan, Poland 🇵🇱",
    note: "It is suspected that at least some of the drones were equipped with explosives",
    noteLink: "https://www.rp.pl/wojsko/art43326881-gen-maciej-klisz-w-wyrykach-po-zniszczeniu-domu-zapadla-decyzja-ze-bierzemy-to-na-klate"
  },

     {
    lat: 51.56174,
    lng: 23.36537,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2025',
     month: '09',   
    popupType: 'Drone incursion / crash site', // shown in popup
    date: ' 09/10 Sep 2025, ~23:30-06:45',
    details: "Russian drone crashed here (23 overall). Airspace closures affected Warsaw Chopin, Warsaw Modlin, Lublin, and Rzeszów-Jasionka airports. <br> Multiple drones were shot down by Polish and Dutch jets. <br> Drones crashed up to 450 km from the Ukrainian border and 300 km from the Belarusian border and entered Polish airspace from both Ukrainian and Belarusian airspace. <br><br> NATO Article 4 was invoked following this incident",
    link: "https://tvpworld.com/88854104/russian-drone-incursion-into-poland-factbox",
    country: "Wyryki-Wola, Poland 🇵🇱",
    note: "It is suspected that at least some of the drones were equipped with explosives",
    noteLink: "https://www.rp.pl/wojsko/art43326881-gen-maciej-klisz-w-wyrykach-po-zniszczeniu-domu-zapadla-decyzja-ze-bierzemy-to-na-klate"
  },

         {
    lat: 51.59417,
    lng: 23.15667,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2025',
     month: '09',       
    popupType: 'Drone incursion / crash site', // shown in popup
    date: ' 09/10 Sep 2025, ~23:30-06:45',
    details: "Russian drone crashed here (23 overall). Airspace closures affected Warsaw Chopin, Warsaw Modlin, Lublin, and Rzeszów-Jasionka airports. <br> Multiple drones were shot down by Polish and Dutch jets. <br> Drones crashed up to 450 km from the Ukrainian border and 300 km from the Belarusian border and entered Polish airspace from both Ukrainian and Belarusian airspace. <br><br> NATO Article 4 was invoked following this incident",
    link: "https://tvpworld.com/88854104/russian-drone-incursion-into-poland-factbox",
    country: "Krzywowierzba-Kolonia, Poland 🇵🇱",
    note: "It is suspected that at least some of the drones were equipped with explosives",
    noteLink: "https://www.rp.pl/wojsko/art43326881-gen-maciej-klisz-w-wyrykach-po-zniszczeniu-domu-zapadla-decyzja-ze-bierzemy-to-na-klate"
  },

         {
    lat: 51.61859,
    lng: 23.16541,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2025',
     month: '09',       
    popupType: 'Drone incursion / crash site', // shown in popup
    date: ' 09/10 Sep 2025, ~23:30-06:45',
    details: "Russian drone crashed here (23 overall). Airspace closures affected Warsaw Chopin, Warsaw Modlin, Lublin, and Rzeszów-Jasionka airports. <br> Multiple drones were shot down by Polish and Dutch jets. <br> Drones crashed up to 450 km from the Ukrainian border and 300 km from the Belarusian border and entered Polish airspace from both Ukrainian and Belarusian airspace. <br><br> NATO Article 4 was invoked following this incident",
    link: "https://tvpworld.com/88854104/russian-drone-incursion-into-poland-factbox",
    country: "Wyhalew, Poland 🇵🇱",
    note: "It is suspected that at least some of the drones were equipped with explosives",
    noteLink: "https://www.rp.pl/wojsko/art43326881-gen-maciej-klisz-w-wyrykach-po-zniszczeniu-domu-zapadla-decyzja-ze-bierzemy-to-na-klate"
  },

         {
    lat: 51.75623,
    lng: 22.78631,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2025',
     month: '09',       
    popupType: 'Drone incursion / crash site', // shown in popup
    date: ' 09/10 Sep 2025, ~23:30-06:45',
    details: "Russian drone crashed here (23 overall). Airspace closures affected Warsaw Chopin, Warsaw Modlin, Lublin, and Rzeszów-Jasionka airports. <br> Multiple drones were shot down by Polish and Dutch jets. <br> Drones crashed up to 450 km from the Ukrainian border and 300 km from the Belarusian border and entered Polish airspace from both Ukrainian and Belarusian airspace. <br><br> NATO Article 4 was invoked following this incident",
    link: "https://tvpworld.com/88854104/russian-drone-incursion-into-poland-factbox",
    country: "Wohyń, Poland 🇵🇱",
    note: "It is suspected that at least some of the drones were equipped with explosives",
    noteLink: "https://www.rp.pl/wojsko/art43326881-gen-maciej-klisz-w-wyrykach-po-zniszczeniu-domu-zapadla-decyzja-ze-bierzemy-to-na-klate"
  },

         {
    lat: 52.01447,
    lng: 23.22587,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2025',
    month: '09',
    popupType: 'Drone incursion / crash site', // shown in popup
    date: ' 09/10 Sep 2025, ~23:30-06:45',
    details: "Russian drone crashed here (23 overall). Airspace closures affected Warsaw Chopin, Warsaw Modlin, Lublin, and Rzeszów-Jasionka airports. <br> Multiple drones were shot down by Polish and Dutch jets. <br> Drones crashed up to 450 km from the Ukrainian border and 300 km from the Belarusian border and entered Polish airspace from both Ukrainian and Belarusian airspace. <br><br> NATO Article 4 was invoked following this incident",
    link: "https://tvpworld.com/88854104/russian-drone-incursion-into-poland-factbox",
    country: "Czosnówka, Poland 🇵🇱",
    note: "It is suspected that at least some of the drones were equipped with explosives",
    noteLink: "https://www.rp.pl/wojsko/art43326881-gen-maciej-klisz-w-wyrykach-po-zniszczeniu-domu-zapadla-decyzja-ze-bierzemy-to-na-klate"
  },

         {
    lat: 51.84140,
    lng: 23.57214,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2025',
    month: '09',
    popupType: 'Drone incursion / crash site', // shown in popup
    date: ' 09/10 Sep 2025, ~23:30-06:45',
    details: "Russian drone crashed here (23 overall). Airspace closures affected Warsaw Chopin, Warsaw Modlin, Lublin, and Rzeszów-Jasionka airports. <br> Multiple drones were shot down by Polish and Dutch jets. <br> Drones crashed up to 450 km from the Ukrainian border and 300 km from the Belarusian border and entered Polish airspace from both Ukrainian and Belarusian airspace. <br><br> NATO Article 4 was invoked following this incident",
    link: "https://tvpworld.com/88854104/russian-drone-incursion-into-poland-factbox",
    country: "Zabłocie-Kolonia, Poland 🇵🇱",
    note: "It is suspected that at least some of the drones were equipped with explosives",
    noteLink: "https://www.rp.pl/wojsko/art43326881-gen-maciej-klisz-w-wyrykach-po-zniszczeniu-domu-zapadla-decyzja-ze-bierzemy-to-na-klate"
  },

    
    {
    lat: 55.40000,
    lng: 18.72167,
    type: 'jet',      // used for filtering
    risk: 'blue',
    place: 'infrastructure',
    year: '2025',
    month: '09',
    popupType: 'Safety-zone violation', // shown in popup
    date: ' 19 Sep 2025, Twitter statement at 18:54; no time of the incident published',
    details: "Two Russian jets performed a low pass over the Petrobaltic platform at ~150m altitude, violating the platform's safety zone in the Polish EEZ.",
    link: "https://www.polskieradio.pl/395/7784/artykul/3582003,russian-fighter-jets-make-low-pass-over-polish-offshore-platform?",
    country: "Petrobaltic platform, Poland 🇵🇱",
    note: "This was not a violation of Polish airspace but a violation of the safety zone of the platform",
  },
  {
    lat: 53.26685,
    lng: 22.85258,
    type: 'balloon',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2025',
    month: '12',
    popupType: 'Weather balloons / Smuggle balloons / Airport closure', // shown in popup
    date: ' 24 Dec 2025, 20:08 - 04:30',
    details: "Balloons, most likely smuggler balloons, entered Polish airspace from Belarus <br><br> On the morning of Dec 25, Polish Airforce escorted an Russian reconnaissance plane flying close to Polish borders. The plane did not enter Polish airspace and such flights are an regular occurrence",
    link: "https://www.polsatnews.pl/wiadomosc/2025-12-25/dowodztwo-operacyjne-informuje-o-incydentach-rosyjski-samolot-przechwycony/",
    country: "Eastern Poland, Poland 🇵🇱",
    note: "Source for the time:",
    noteLink: "https://x.com/PANSA_PL/status/2004141048017330265?s=20"
  },

      {
    lat: 53.016667,
    lng: 20.883333,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'militarybases',
    year: '2026',
     month: '01',
    popupType: 'Drone sighting / crash site', // shown in popup
    date: '28 Jan 2026, ~18:00',
    details: "The drone was flying above the base and later crashed 70 meters from the weapons depot. <br><br> It is suspected that it was an reconnaissance drone scanning antena field devices.",
    link: "https://wiadomosci.radiozet.pl/polska/niezidentyfikowany-dron-spadl-na-jednostke-wojskowa-w-przasnyszu-ujawniamy-szczegoly",
    country: "Przasnysz, Poland 🇵🇱",
    note: "The Przasnysz military unit is specialised in reconnaissance and radioelectronic warfare and responsible for monitoring radio spectrum in North-Eastern Poland, including the well known Suwałki Gap"
  },

  {
    lat: 51.994444,
    lng: 19.161667,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'militarybases',
    year: '2026',
    month: '02',
    popupType: 'Drone sighting / crash site', // shown in popup
    date: '06 Feb 2026, public informed at 12:07',
    details: "A drone crashed into the 1st Air Cavalry Battalion in Leźnica Wielka",
    link: "https://wiadomosci.onet.pl/kraj/dron-spadl-na-jednostke-wojskowa-jest-sledztwo/js7nfhw",
    country: "Leźnica Wielka, Poland 🇵🇱",
    note: "A 22 year old Pole was arrested for flying this drone",
    noteLink: "https://x.com/zandarmeria/status/2019782967770366384?s=61"
  },

  {
    lat: 52.470833,
    lng: 18.546667,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '03',
    popupType: 'Crash site', // shown in popup
    date: '12 Mar 2026, around 11:00',
    details: "A miner found a drone in a mine. The drone was unarmed and it is possible that this drone already crashed back in September 2025",
    link: "https://www.tvp.info/92067845/galczyce-dron-prokurator-pracujacy-na-miejscu-potwierdza-ze-nie-byl-uzbrojony",
    country: "Galczyce, Poland 🇵🇱",
  },

      {
    lat: 50.853611,
    lng: 22.6525,
    type: 'rocket',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2026',
    month: '07',
    popupType: 'Crash site', // shown in popup
    date: '30 Jul 2026, 03:46',
    details: "Sirens sounded arounded Lublin at around 03:50, as a Russian Ch-101 rocket, armed with significant explosives, entered Polish airspace. One F-16 jet was scrambled which, according to Prime Minister Donald Tusk, was ready to shoot the rocket down but decided against because of it not being a danger to anyone. <br><br> Tarnawa-Kolonia is around 100km from the Ukrainian border.",
    link: "https://wiadomosci.wp.pl/mon-ujawnil-nowe-informacje-w-kierunku-polski-lecialo-wiecej-rakiet-7313133095090176a",
    country: "Tarnawa-Kolonia, Poland 🇵🇱",
  },

{
    lat: 54.5125,
    lng: 16.516111,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2026',
    month: '09',
    popupType: 'Crash site', // shown in popup
    date: '14 Sep 2026',
    details: "Polish navy spotted what seems to be a Russian Gerbera drone at the beach of Rusinowo near Jarosławiec. The drone was armed. ",
    link: "https://www.polsatnews.pl/wiadomosc/2026-09-14/wojskowy-dron-z-rosji-na-plazy-w-rusinowie-szef-mon-potwierdza/",
    country: "Rusinowo, Poland 🇵🇱",
    note: "Rusinowo is about 10km from Wicko Morskie, which is a military base focused on air defense"
  },

   {
    lat: 54.472778,
    lng: 17.123056,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'militarybases',
    year: '2026',
    month: '09',
    popupType: 'Drone sighting', // shown in popup
    date: '15 Sep 2026, in the afternoon',
    details: "A drone flew near the base in Redzikowo for about five minutes. The unit stationed there called the police but the Polish ministry of defense refused to say wether anti drone systems or other neutralisation efforts were taken. The location from where the drone was flown was established but it is unknown wether they were able to catch the pilot.",
    link: "https://wiadomosci.onet.pl/tylko-w-onecie/nad-amerykanska-baza-pojawil-sie-dron-wojsko-zadzwonilo-na-numer-alarmowy-112/0099s50",
    country: "Redzikowo, Poland 🇵🇱",
    note: "Redzikowo is one of the locations where the American 'Aegis Ashore' missile defense systems are stationed"
  },

      {
    lat: 54.430833,
    lng: 19.771111,
    type: 'jet',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2026',
    month: '09',
    popupType: 'Airspace incursion', // shown in popup
    date: '23 Sep 2026, 11:08 ',
    details: "A Russian Mi-8 helicopter entered Polish airspace from Kaliningrad for 42 seconds and up to 300 meters deep before leaving it again. Polish radar systems monitored the helicopter. ",
    link: "https://wiadomosci.onet.pl/tylko-w-onecie/nad-amerykanska-baza-pojawil-sie-dron-wojsko-zadzwonilo-na-numer-alarmowy-112/0099s50",
    country: "Nowa Pasłęka, Poland 🇵🇱",
  },

   
      {
    lat: 50.433333,
    lng: 22.816667,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2026',
    month: '11',
    popupType: 'Crash site', // shown in popup
    date: '20 Nov 2026, around 06:30 ',
    details: "A Russian Kh-101 missile crashed in a field near Nowy Lipowiec, about 200 - 300 meters from the closest buildings, and started burning. No casualties were caused. <br> Polish F-16s and Swedish Gripens were active throughout the night and the control tower at Rzeszów airport was evacuated.",
    link: "https://wiadomosci.onet.pl/kraj/obiekty-naruszyly-polska-przestrzen-jest-reakcja-msz-ukrainy-relacja-na-zywo/snk07c8",
    country: "Nowy Lipowiec, Poland 🇵🇱",
  },

      {
    lat: 50.44324,
    lng: 22.24879,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2026',
    month: '11',
    popupType: 'Crash site', // shown in popup
    date: '20 Nov 2026, before 7:00 ',
    details: "A Russian Kh-101 crashed in the area of Rudnik nad Sanem. No casualties were caused. <br> Polish F-16s and Swedish Gripens were active throughout the night and the control tower at Rzeszów airport was evacuated.",
    link: "https://wiadomosci.onet.pl/rzeszow/szkoly-w-rudniku-nad-sanem-odwolaly-lekcje-trwa-akcja-sluzb/wdt9qwv",
    country: "Rudnik nad Sanem, Poland 🇵🇱",
  },

         {
    lat: 50.155556,
    lng: 22.817778,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2026',
    month: '11',
    popupType: 'Crash site', // shown in popup
    date: '20 Nov 2026, around 08:30 ',
    details: "At around 08:30 police reveived reports of debris scattered in the area of Mołodycz. The object turned out to be a Russian Kh-101 misisle. No casualties were caused. <br> Polish F-16s and Swedish Gripens were active throughout the night and the control tower at Rzeszów airport was evacuated.",
    link: "https://wiadomosci.onet.pl/rzeszow/metalowe-elementy-porozrzucane-na-polu-akcja-sluzb-na-podkarpaciu/2tj55w5",
    country: "Mołodycz, Poland 🇵🇱",
  },

            {
    lat: 51.096389,
    lng: 23.373333,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2026',
    month: '11',
    popupType: 'Drone incursion', // shown in popup
    date: '23 Nov 2026, 23:50 - 23:58 ',
    details: "At 23:50 a Russian drone flew up to 25 kilometers deep into Polish airspace, coming close to the city of Chełm. The drone flew into Ukrainian airspace after eight minutes. <br> The Polish army was allowed to shoot the drone down but decided against to avoid collateral damage.",
    link: "https://wiadomosci.wp.pl/mial-dotrzec-az-w-okolice-chelma-nowe-informacje-o-rosyjskim-dronie-7354384486713344a",
    country: "Ludwinów, Poland 🇵🇱",
  },

   
            {
    lat: 50.659722,
    lng: 23.816944,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2026',
    month: '12',
    popupType: 'Drone incursion / crash site', // shown in popup
    date: '26 Dec 2026, 19:24 - 19:26 ',
    details: "A Russian drone entered Polish airspace from Ukraine and flew for two and a half minutes before crashing in Miętkie-Kolonia, around 13 kilometers from Hrubieszów. According to the Polish army, the drone might have crossed into Poland due to Ukrainian electronic warfare measures. ",
    link: "https://wiadomosci.onet.pl/kraj/rosyjski-dron-naruszyl-polska-przestrzen-powietrzna-trwa-akcja-poszukiwawcza/2v64kpk",
    country: "Miętkie-Kolonia, Poland 🇵🇱",
  },
   
     /* =========================
       R O M A N I A
    ========================= */

    {
  lat: 45.16667,
  lng: 28.80000,
  type: 'drone',      // used for filtering
  risk: 'red',
  place: 'others',
 year: ['2025', '2026'],  
  month: ['09', '07', '10'],  
 country: "Tulcea county, Romania 🇷🇴",

  incidents: [
    {
      popupType: 'Drone incursion', // shown in popup
      date: '3 Sep 2025, spotted at 18:23',
      details: "Russian drone flew up to ~10â€¯km into Romanian airspace before returning to Ukrainian airspace. Spotted and tracked by Romanian Fâ€‘16 jets",
      link: "https://www.reuters.com/world/drone-breaches-romanian-airspace-during-russian-attack-neighboring-ukraine-2025-09-13/",
  },
    {
      popupType: 'Drone incursion',
      date: ' 30 July 2026, 21:14',
      details: "An unidentified flying object was spotted by radars close to the Romanian border. Two F-16 jets were scrabmled at 21:12. The object crossed into Romanian airspace for 20 seconds before returning to Ukraine and detonating there. ",
      link: "https://x.com/MApNRomania/status/2082896900320264703?s=20",
     },
    {
      popupType: 'Drone incursion',
      date: ' 13 Aug 2026, 09:02',
      details: "At 09:02 a drone was detected near the border to Romania with two F-16s being scrambled at 09:20. The drone entered Romanian airspace for two minutes before reentering Ukrainian airspace, where explosions were reported shortly afterwards.",
      link: "https://x.com/MApNRomania/status/2087788637597426113?s=20",
     },
         {
      popupType: 'Drone incursion',
      date: ' 14 Oct 2026, 20:04 - 20:13',
      details: "Two objects entered Romanian airspace at 20:04. Contact was lost with one of the objects while the other left Romanian airspace for Ukraine at 20:13. Two Spanish F-18 aircraft were scrambled. ",
      link: "https://english.mapn.ro/cpresa/6886_press-information",
     },
  ]
},

  {
    lat: 45.40710,
    lng: 28.20130,
    type: 'drone',      // used for filtering
    risk: 'red',
place: 'others',
  year: ['2025', '2026'],  
  month: ['11', '08'],  
  country: "Grindu, Romania 🇷🇴",

  incidents: [
    {
     popupType: 'Drone incursion / crash site', // shown in popup
    date: '11 Nov 2025',
    details: "Russian drone entered Romanian airspace but due to the weather NATO jets weren't able to be scrambled. The remains were found 5km deep in Romania's territory",
    link: "https://www.reuters.com/business/aerospace-defense/romania-finds-suspected-drone-fragments-after-russian-attack-ukraine-2025-11-11/",
   },
    
    {
      popupType: 'Drone incursion',
      date: ' 20 Aug 2026, 03:20 - 03:24',
      details: "A drone entered Romanian airspace at 03:21 which caused two Spanish F-18 jets to be scrambled. The drone crashed at 03:24 4 kilometers north east of Grindu. An air alert was active between 03:20 and 03:52",
      link: "https://english.mapn.ro/cpresa/6843_press-information",
    },
  ]
},
    
{
lat: 45.41417,
lng: 29.28919,
type: 'drone',      // used for filtering
risk: 'red',
place: 'others',
  year: ['2025', '2026'],  
  month: ['11', '08', '09'],  
  country: "Chilia Veche, Romania 🇷🇴´",

  incidents: [
    {
    popupType: 'Drone incursion', // shown in popup
    date: '19 Nov 2025, 00:20 - 01:00 ',
    details: "Russian drone flew up to ~8km into Romanian airspace where it disappeared from the radars. The drone later reappeared in Moldovan airspace from where it reentered Romania and was spotted in Foltești, Galați county again. Two German Eurofighters were scrambled <br> It is unknown what eventually happened to it",
    link: "https://www.digi24.ro/stiri/actualitate/mapn-a-ridicat-doua-avioane-de-lupta-in-timpul-noptii-dupa-ce-o-drona-a-intrat-in-spatiul-aerian-national-a-fost-emis-mesaj-ro-alert-3509181",  
    },
    
    {
      popupType: 'Drone incursion',
      date: ' 13 Aug 2026, 15:17',
      details: "A drone entered Romania through Ukrainian airspace about 3,5 kilometers from Chilia Veche and remained in Romanian airspace before returning to Ukraine. Two Spanish F-16s were scrambled and a RO-alert was sent out. <br><br> This marks the third drone incursion / fourth incient on August 13th",
      link: "https://www.digi24.ro/stiri/actualitate/a-treia-alerta-de-drona-in-tulcea-intr-o-singura-zi-avioane-f-18-ale-fortelor-aeriene-si-spatiale-spaniole-au-fost-ridicate-in-aer-3905283",
    },
  ]
},

   {
    lat: 46.42270,
    lng: 27.48516,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2025',
     month: '11',
    popupType: 'Drone incursion', // shown in popup
    date: '25 Nov 2025, ',
    details: "Two Russian drones flew into Romanian airspace through Ukraine and Moldova. Two German Eurofighters were scrambled and given permission to shot the drones down, but they didn't to avoid colateral damage. One of them flew back into Ukrainian airspace, the other crashed in Puiești, despite being spotted further inside the country earlier (Galati county)",
    link: "https://www.reuters.com/world/romania-scrambles-fighter-jets-after-drones-breach-its-airspace-2025-11-25/",
    country: "Puiești, Romania 🇷🇴",
  },

   {
    lat: 45.43252,
    lng: 25.13196,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2025',
     month: '12',
    popupType: 'Drone incursion / crash site', // shown in popup
    date: ' 21 Dec 2025, 10:40, ',
    details: "Police was notified about a crashed drone by a local citizen on a hunting trip. The drone is two meters wide, has a parachute attached, and is intact.",
    link: "https://www.digi24.ro/stiri/actualitate/evenimente/drona-de-2-metri-cu-o-parasuta-atasata-gasita-agatata-in-copacii-de-pe-muntele-stramtu-in-leresti-arges-3556063",
    country: "Strâmtu Mountain, Argeș County, Romania 🇷🇴",
  },

    {
  lat: 44.89644,
  lng: 29.59387,
  type: 'drone',      // used for filtering
  risk: 'red',
  place: 'others',
  year: '2026',
  month: ['02', '07'],  
  country: "​​Sfântu Gheorghe, Tulcea County, Romania 🇷🇴",

  incidents: [
    {
      popupType: 'Drone incursion', // shown in popup
      date: ' 25 Feb 2026, 17:50',
      details: "A drone briefly entered Romanian territory during an attack on Ukrainian drones. Two F-16 aircraft were scrambled from the Feteşti Air Base. The drone returned into Ukrainian airspace.",
      link: "https://english.mapn.ro/cpresa/6713_press-information",
    },
    {
      popupType: 'Drone incursion',
      date: ' 25 July 2026, 08:22-08:30',
      details: "A drone was reported at the Ukrainian border and shortly afterwards shot down by the same pilot who shot down the drone one day earlier. The incident happened about 10km west of Sfântu Gheorghe",
      link: "https://www.kyivpost.com/post/81050",
     },
  ]
},

{
  lat: 45.433611,
  lng: 28.055278,
  type: 'drone',      // used for filtering
  risk: 'red',
  place: 'others',
  year: '2026',
  month: ['04', '05'],  
  country: "​​Galați, Romania 🇷🇴",

  incidents: [
    {
      popupType: 'Drone sighting / crash site', // shown in popup
      date: '24 Apr 2026, ',
      details: "A drone damaged an electricity pole and one household annex, marking the first time a Russian drone has damaged NATO/EU territory.",
      link: "https://tvpworld.com/92906241/drone-fragments-damage-property-in-romania-during-russian-strikes-on-ukraine",
    },
    {
      popupType: 'Drone incursion / crash site',
      date: ' 29 May 2026, early morning',
      details: "An presumably Russian drone entered Romanian airspace during an attack on Ukrainian. The drone hit an apartment building an hurt two people. <br><br> This is the first attack on NATO/EU territory by Russia which injured people.",
      link: "https://www.digi24.ro/stiri/o-drona-s-a-prabusit-pe-un-bloc-din-galati-doua-persoane-au-fost-ranite-usor-precizarile-mapn-3790645",
     },
  ]
},
    
  {
    lat: 44.173333,
    lng: 28.638333,
    type: 'drone',      // used for filtering
    risk: 'brown',
    place: 'infrastructure',
    year: '2026',
     month: '06',
    popupType: 'Crash site', // shown in popup
    date: ' 05 Jun 2026, 10:30 am',
    details: "A Ukrainian naval drone, which was jammed by Russia, lost control, entered Romanian airspace and exploded at the port, injuring no one. Three other drones detonated themselves outside the port. <br><br> Ukrainian armed forces confirmed that it was one of their drones. ",
    link: "https://apnews.com/article/drone-romania-black-sea-explosion-ukraine-defc53b2383a67475230c8349a47d7c6",
    country: "​​Port of Constanta, Romania 🇷🇴",
  },

  {
    lat: 47.480556,
    lng: 23.146111,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
     month: '05',
    popupType: 'Crash site', // shown in popup
    date: ' 28 May 2026',
    details: "The drone was not armed with explosives and has a wingspan of 3 meters.",
    link: "https://tvrinfo.ro/o-drona-de-mari-dimensiuni-a-cazut-in-maramures-pe-raza-localitatii-basesti/",
    country: "​​Băsești, Maramureș County, Romania 🇷🇴",
  },

  {
    lat: 44.833333,
    lng: 27.116667,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'others',
  year: ['2026',],  
  month: ['07', '09'],  
  country: "​​Padina, Buzău County, Romania 🇷🇴",

  incidents: [
    {
   popupType: 'Crash site', // shown in popup
    date: ' 24 July 2026',
    details: "A Shahed drone entered Romanian airspace and caused F-16 jets to destroy the drone near Padina.",
    link: "https://www.digi24.ro/stiri/actualitate/social/nicusor-dan-un-avion-f-16-a-doborat-o-drona-in-spatiul-aerian-romanesc-3876755",
    },
    
    {
      popupType: 'Drone incursion',
      date: ' 26 Sep 2026, 23:32 - 00:48',
      details: "A RO-alert was called at 23:32 in northern Tulcea county. Two Spanish F-18 jets and a Romanian IAR-330 SOCAT helicopter were scrambled. The drone entered Romanian airspace near Chilia Veche for a few minutes before radars lost signal in the Pardina area. The RO-alert ended at 00:48. ",
      link: "https://english.mapn.ro/cpresa/6874_Press-Information",
    },
  ]
},

    {
    lat: 45.154167,
    lng: 29.663889,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2026',
     month: ['04', '05', '09', '10'],
  country: "​​Sulina / Sulina–Chilia area, Romania 🇷🇴",

  incidents: [
    {
      popupType: 'Crash site', // shown in popup
    date: ' 26 July 2026, 10:13',
    details: "Romanian airforce intercepted the drone at 10:13 in the morning. <br><br> This marks the third day in a row that Romanian forces had to shoot down a drone ",
    link:  "https://www.euronews.com/my-europe/2026/07/26/romanian-forces-shoot-down-third-drone-in-three-days", 
    },
    {
      popupType: 'Drone incursion',
      date: ' 27 Jul 2026, 08:53',
      details: "A drone entered Romanian territoriy through Ukraine forcing Romania to scramble jets. The drone returned into Ukrainian airspace shortly after entering Romania. <br><br> Romania expelled a Russian diplomat following the drone incidents on four consecutive days. ",
      link: "https://www.romaniajournal.ro/society-people/new-drone-enters-romanian-airspace-returns-to-ukraine/",
     },
   {
      popupType: 'Crash site',
      date: ' 11 Sep 2026, 13:30',
      details: "Drone debris was found between Sulina and Sfântu Gheorghe. The drone was not armed with explosives",
      link: "https://www.digi24.ro/stiri/actualitate/social/fragmente-de-drone-unele-cu-explozibil-gasite-in-constanta-si-tulcea-dar-si-in-marea-neagra-interventii-ale-specialistilor-3944583",
     },

        {
      popupType: 'Drone incursion',
      date: ' 14 Oct 2026, 10:19 - 11:22',
      details: "A drone entered Romanian airspace shortly before reentering Ukrainian airspace where it was shot down. A RO-alert was called 10:19 and ceased at 11:22.",
      link: "https://english.mapn.ro/cpresa/6884_press-release",
     },

      {
      popupType: 'Drone incursion',
      date: ' 14 Oct 2026, 17:38 - 17:46',
      details: "An aerial object entered Romanian airspace about 22 kilometers northeast of Sulina and left at 17:46. A RO-alert was called at 17:39 and ceased at 19:03.",
      link: "https://english.mapn.ro/cpresa/6885_press-information",
     },

           {
      popupType: 'Drone incursion',
      date: ' 15 Oct 2026, 01:34 - 01:35',
      details: "An aerial object entered Romanian airspace southeast of Sulina for approximately one minute before it disappeared from the radars.",
      link: "https://english.mapn.ro/cpresa/6887_press-release",
     },
  ]
},


   {
    lat: 43.73,
    lng: 30.9048,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'infrastructure',
    year: '2026',
     month: '08',
 country: "​​Neptun Deep Project, Black Sea, Romania 🇷🇴",

  incidents: [
    {
      popupType: 'Crash site', // shown in popup
    date: ' 11 Aug 2026, around 08:00 ',
    details: "Two Gerbera drones were found drifting in the sea near the Neptun Deep offshore gas Project by a civillian vessel. <br> Romania`s coastal guard and army destroyed the drones in a controlled manner. <br> According to Romania`s armed forces, Ukrainian forces confirmed that the drones did not belong to them. ",
    link: "https://www.mapn.ro/cpresa/19344_informație-de-presa",
      },
      { 
      popupType: 'Crash site',
      date: ' 16 Aug 2026',
      details: "Drone debris was found near the site ",
      link: "https://www.antena3.ro/actualitate/obiecte-suspecte-in-portul-tomis-din-constanta-si-la-eforie-nord-la-1-5-km-de-tarm-ar-fi-o-drona-navala-autoritatile-intervin-799621.html",
     },
  {
      popupType: 'Crash site',
      date: ' 20 Aug 2026',
      details: "A drone, equipped with explosives, was spotted near the Neptun site. Two F-16 jets were scrambled and had the order to shoot the drone. <br><br> President Nicușor Dan blames Russia for this incident ",
      link: "https://www.digi24.ro/stiri/actualitate/evenimente/drona-maritima-de-langa-neptun-deep-concluziile-unui-expert-international-care-a-analizat-componentele-aparatului-pas-cu-pas-3915955",
     },
  ]
},


     {
    lat: 45.3,
    lng: 28.966667,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2026',
     month: '08',
    popupType: 'Drone incursion', // shown in popup
    date: ' 13 Aug 2026, 01:27 ',
    details: "At 01:27 five objects were detected on the Ukrainian side, near the border river to Romania. One of these later entered Romanian airspace 2 kilometers south of Pardina, where it stayed for 10 minutes before reentering Ukrainian airspace. The drone exploded in Ukraine ",
    link: "https://english.mapn.ro/cpresa/6835_press-release",
    country: "​​Pardina, Romania 🇷🇴",
  },

    {
    lat: 43.950954,
    lng: 28.601225,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
  year: '2026',
  month: '08' ,
  country: "Costinești, Romania 🇷🇴",

  incidents: [
    {
      popupType: 'Crash site', // shown in popup
    date: ' 13 Aug 2026, 08:30 ',
    details: "At 8:30, the Romanian Ministry of National Defense was informed about the fragment of a drone in the Terasa Tineretului area, only 15 meters from breakwater blocks. The fragment did not contain explosive material. ",
    link: "https://english.mapn.ro/cpresa/6836_Press-Information",
    },
    {
     popupType: 'Crash site', // shown in popup
    date: ' 22 Aug 2026',
    details: "A Gerbera drone was found on the coast of Costineşti. The drone did not contain explosives",
    link: "https://www.digi24.ro/stiri/actualitate/alerta-la-costinesti-o-drona-de-tip-gerbera-a-fost-gasita-in-mare-anuntul-mapn-3917857",
     },
  ]
},

   {
    lat: 45.183333,
    lng: 28.233333,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2026',
     month: '08',
    popupType: 'Crash site', // shown in popup
    date: ' 14 Aug 2026, around 11:45 ',
    details: "A drone entered Romania through Ukrainian airspace and crashed in a forest near Luncavița, around 5 kilometers from the Ukrainian border. The drone was flying at a low altitude and was not detected by Romanian radars. A RO-Alert was issued in Tulcea County around 11:45. <br><br> The wreckage was found in the Măcin mountains, near the village of Greci",
    note: "This marks the fourth drone incursion into Romania within 48 hours",
    link: "https://english.mapn.ro/cpresa/6838_press-information",
    country: "Greci, Romania 🇷🇴",
  },

  {
    lat: 43.826667,
    lng: 28.588889,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
     month: '08',
    popupType: 'Crash site', // shown in popup
    date: ' 14 Aug 2026, around 18:15 ',
    details: "Drone debris has been found on the beach in Saturn. Visitors and tourists have been evacuated from the area and entrance restricted. The type of drone is currently unknown.",
    note: "This marks the second drone related incident on August 14th in Romania",
    link: "https://www.digi24.ro/amphtml/stiri/actualitate/video-fragment-de-drona-gasit-pe-plaja-din-saturn-turistii-au-fost-evacuati-3906961",
    country: "Saturn, Romania 🇷🇴",
  },
       {
  lat: 45.32358,
  lng: 28.82937,
  type: 'drone',      // used for filtering
  risk: 'yellow',
  place: 'others',
  year: '2026',
  month: ['08', '10'],  
  country: "Plauru, Romania 🇷🇴",

  incidents: [
    {
    popupType: 'Crash site', // shown in popup
    date: ' 14 Aug 2026, around 18:20 ',
    details: "A drone was discovered near Plauru in Tulcea County. Specialists were already sent to the area to determine the type of drone and who it belongs to. <br> Plauru is located 2 kilometers from the Ukrainian border. <br><br> This marks the third drone related incident on August 14th in Romania",
    link: "https://www.euronews.ro/articole/inca-o-drona-gasita-de-ministerul-apararii-in-aceeasi-zi-aparatul-de-zbor-a-fost",
    },
    {
      popupType: 'Drone incursion',
      date: '02 Oct 2026, around 05:00',
      details: "An unknown aerial object, presumably a drone, in the area of Plauru and caused a fire. No material damage or casualties were reported.",
      link: "https://english.mapn.ro/cpresa/6878_press-information",
     },
  ]
},

          {
    lat: 45.783333,
    lng: 27.7,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
     month: '08',
    popupType: 'Crash site', // shown in popup
    date: ' 16 Aug 2026, 04:44 - 05:01',
    details: "A Spanish F-18 jet was scrambled and shot down the drone which entered Romanian airspace via Moldovan airspace. The debris was found between Cudalbi and Băleni",
    link: "https://x.com/mapnromania/status/2088849498432774591?s=46",
    country: "Cudalbi, Romania 🇷🇴",
  },

  {
    lat: 44.1764,
    lng: 28.6617,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
     month: '08',
    popupType: 'Crash site', // shown in popup
    date: ' 16 Aug 2026',
    details: "Debris of a drone were found around 1.5 kilometers off the coast of Port Tomis. More debris were found near Eforie Sud, Năvodari, and Zoom Beach in Constanta",
    link: "https://www.antena3.ro/actualitate/obiecte-suspecte-in-portul-tomis-din-constanta-si-la-eforie-nord-la-1-5-km-de-tarm-ar-fi-o-drona-navala-autoritatile-intervin-799621.html",
    country: "Port Tomis, Romania 🇷🇴",
  },


      {
    lat: 44.00039,
    lng: 28.66224,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
     month: '08',
    popupType: 'Crash site', // shown in popup
    date: ' 22 Aug 2026',
    details: "A drone was found at Tuzla Beach which was equipped with explosives. The charge was neutralised by controlled detonation under safe conditions.",
    link: "https://agerpres.ro/english/2026/08/22/mapn-explosive-charge-found-in-drone-fragments-reported-at-tuzla-beach-neutralised-in-safe-condition--1586992",
    country: "Tuzla Beach, Romania 🇷🇴",
  },

        {
    lat: 45.78637,
    lng: 27.30922,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
     month: '08',
    popupType: 'Crash site', // shown in popup
    date: ' 24 Aug 2026, around 06:00',
    details: "At around 06:00 a drone entered Romania in Cahul area through Moldova. After four hours the drone was believed to have crashed. At 15:00 an inhabitant of Ciușlea called the police because of a drone being stuck in a tree in his yard. The drone did not carry any explosives ",
    link: "https://www.antena3.ro/actualitate/o-drona-a-intrat-in-spatiul-aerian-radarele-mapn-au-detectat-semnale-aeriene-intermitente-in-zona-cahul-unul-a-aparut-apoi-in-galati-800488.html",
    country: "Ciușlea, Romania 🇷🇴",
  },

    
  {
    lat: 43.87521,
    lng: 28.60291,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
     month: '08',
    popupType: 'Crash site', // shown in popup
    date: ' 26 Aug 2026, around 09:00',
    details: "Pieces of a drone were washed up on Olimp beach. The drone contained explosives and was safely detonated",
    link: "https://www.antena3.ro/actualitate/alerta-la-malul-marii-toata-plaja-din-olimp-a-fost-inchisa-dupa-ce-a-fost-descoperita-o-bucata-de-drona-800817.html",
    country: "Olimp, Romania 🇷🇴",
  },

    {
    lat: 46.38,
    lng: 27.88,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
     month: '09',
    popupType: 'Crash site', // shown in popup
    date: ' 01 Sep 2026',
    details: "A drone debris has been found in a field in Viișoara, Vaslui County",
    link: "https://www.digi24.ro/stiri/actualitate/o-drona-prabusita-a-fost-gasita-pe-un-camp-din-vaslui-autoritatile-fac-cercetari-3930135",
    country: "Viișoara, Romania 🇷🇴",
  },

   {
    lat: 46.93,
    lng: 26.93,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
     month: '09',
    popupType: 'Drone sighting', // shown in popup
    date: ' 09 Sep 2026, 16:37 - 17:02',
    details: "At 16:33 a RO-alert was activated following a drone in Moldovan airspace flying westwards. The drone entered Romanian airspace at 16:37 30km from Iași causing two Spanish F-18 fighters to be scrambled at 16:39. The drone was later reported 18 kilometers north of the town of Roman and contact was lost at 17:02 on the border between Iași county and Botoșani county. The drone later crashed in Moldova, 25 kilometers east of the Romanian border.",
    link: "https://english.mapn.ro/cpresa/6861_Updated-Press-Information",
    country: "Roman, Romania 🇷🇴",
  },

   {
    lat: 44.383333,
    lng: 28.65,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
     month: '09',
    popupType: 'Crash site', // shown in popup
    date: '09 Sep 2026, around 20:00',
    details:  "Tourists reported drone debris at the beach of Corbu at around 20:00 but due to darkness further operations were postponed until the next day.. The drone measured around 1 meter and was found next to an object which looked like the wing. The drone did not contain explosives",
    link: "https://www.digi24.ro/stiri/drona-gasita-pe-plaja-din-corbu-3942105",
    country: "Corbu, Romania 🇷🇴",
  },

   {
    lat: 47.875278,
    lng: 26.105833,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
     month: '09',
    popupType: 'Crash site', // shown in popup
    date: '12 Sep 2026',
    details:  "A RO-alert was sent at 16:20 and later a drone debris was found in a cornfield. Two Romanian F-16 jets were scrambled to monitor the situation",
    link: "https://www.digi24.ro/stiri/botosani-mesaj-ro-alert-pentru-populatie-privind-o-posibila-incursiune-de-drone-3945285",
    country: "Botoșanița Mare, Romania 🇷🇴",
  },

      {
    lat: 44.736389,
    lng: 29.035556,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
     month: '09',
    popupType: 'Crash site', // shown in popup
    date: '11 Sep 2026, 9:30',
    details:  "Around 09:30 border guards notified the army that two drones were found on the beach. At 15:18 secret forces arrived to the scene and defused one of the drones which was equipped with explosives.",
    link: "https://www.digi24.ro/stiri/actualitate/social/fragmente-de-drone-unele-cu-explozibil-gasite-in-constanta-si-tulcea-dar-si-in-marea-neagra-interventii-ale-specialistilor-3944583",
    country: "Periteașca, Romania 🇷🇴",
  },

   {
  lat: 44.260412,
lng: 30.046451,
 type: 'drone',      // used for filtering
 risk: 'yellow',
place: 'others',
  year: '2026',
  month: ['09'],  
  country: "Black Sea, Romania 🇷🇴",

  incidents: [
    {
   popupType: 'Crash site', // shown in popup
    date: '11 Sep 2026',
    details:  "A merchant vessel reported two drone fragments. The drones did not contain explosives and were recovered by the naval guard.",
    link: "https://www.digi24.ro/stiri/actualitate/social/fragmente-de-drone-unele-cu-explozibil-gasite-in-constanta-si-tulcea-dar-si-in-marea-neagra-interventii-ale-specialistilor-3944583",
   },
    {
      popupType: 'Crash site',
      date: ' 20 Sep 2026, 17:30 / 19:00',
      details: "Three drone fragments were found in different locations of the exclusive economic zone of Romania in the Black Sea following reports from merchant vessels. None of these were loaded with explosives. The fragments were found each 33, 37, and 42 nautical miles from Constanta",
      link: "https://www.digi24.ro/stiri/fragmente-de-drona-au-fost-gasite-in-trei-locuri-diferite-din-marea-neagra-in-zona-exclusiv-economica-a-romaniei-anuntul-mapn-3956163",
     },
  ]
},

   {
    lat: 44.55805,
    lng: 28.8949,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
     month: '09',
    popupType: 'Crash site', // shown in popup
    date: '11 Sep 2026, 17:55',
    details:  "Four drones were found in Edighiol-Periboina, of which one was equipped with explosives.",
    link: "https://www.digi24.ro/stiri/actualitate/social/fragmente-de-drone-unele-cu-explozibil-gasite-in-constanta-si-tulcea-dar-si-in-marea-neagra-interventii-ale-specialistilor-3944583",
    country: "Edighiol-Periboina, Romania 🇷🇴"
      },

   
   {
    lat: 47.699722,
    lng: 25.8375,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
     month: '09',
    popupType: 'Crash site', // shown in popup
    date: '24 Sep 2026, morning',
    details:  "A small-sized drone has been flying in Romanian airspace for approximately four minutes before crashing near Solca. No damage has been reported. A RO-alert has been issued at 06:26. ",
    link: "https://english.mapn.ro/cpresa/6871_Update-–-Press-Release",
    country: "Solca, Romania 🇷🇴"
   },

      {
    lat: 45.183333,
    lng: 28.666667,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
     month: '09',
    popupType: 'Drone incursion', // shown in popup
    date: '27 Sep 2026, 20:35 - 22:05',
    details: "A RO-alert was sent to residents of Tulcea county at 20:35 after a drone was detected on the Ukrainian side near Chilia Veche. The drone entered Romanian airspace near Ceatalchioi and stayed for 10 minutes before disappearing from Romanian radars near Somova. The RO-alert ended at 22:05",
    link: "https://english.mapn.ro/cpresa/6875_Press-Information",
    country: "Somova, Romania 🇷🇴"
   },

      {
    lat: 45.021667,
    lng: 28.049167,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
     month: '09',
    popupType: 'Crash site', // shown in popup
    date: '29 Sep 2026, morning',
    details: "A citizen reported debris, of what seems to be a drone, on arable land. No damage or casualties were caused.",
    link: "https://english.mapn.ro/cpresa/6876_press-information",
    country: "Insula Mare a Brăilei, Romania 🇷🇴"
   },

   {
    lat: 44.395833,
    lng: 29.592778,
    type: 'vessel',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2026',
     month: '10',
    popupType: 'Vessel attack', // shown in popup
    date: '05 Oct 2026, around 11:00',
    details: "Royad Mammadov, a Turkish-owned vessels travelling from Ismail, Ukraine to Ravenna, Italy was hit by a drone causing a fire, The Santi Kitts and Nevis-flagged ship was carrying grain and was hit by aerial and sea drones. Two crew members were killed, three were wounded, and one is still missing.",
    link: "https://www.euronews.com/2026/10/05/drone-reportedly-hits-ship-in-black-sea-killing-two-and-injuring-11",
    country: "ROYAD MAMMADOV 🇹🇷, Romanian EEZ, Romania 🇷🇴"
   },

         {
    lat: 45.16,
    lng: 29.96,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2026',
     month: '10',
    popupType: 'Vessel attack', // shown in popup
    date: '15 Oct 2026, 04:00',
    details: "A drone hit the San Marino-flagged chemical tanker 'WINE TRADER' and set it on fire. According to authorities the cargo was empty at the time. According to NATO sources, the drones found inside of the tanker were of Russian origin. <br> Seven of the sailors went missing.",
    link: "https://www.theguardian.com/world/2026/oct/15/sailors-missing-drone-strike-tankers-romania-black-sea-coast",
    country: "WINE TRADER 🇸🇲, Romanian territorial waters, Romania 🇷🇴"
   },

      {
    lat: 44.70,
    lng: 30.45,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
     month: '10',
    popupType: 'Drone incursion / Crash site', // shown in popup
    date: '17 Oct 2026, 17:59 - 18:05',
    details: "Two drones entered Romanian airspace and both have been shot down over Romanian waters by Romanian F-16s. <br> The first drone entered at 17:59 and was shot down at 18:01. <br> The second drone entered at 18:01 and shot down at 18:05",
    link: "https://english.mapn.ro/cpresa/6888_Press-Release",
    country: "Romanian territorial waters, Romania 🇷🇴"
   },

   {
    lat: 45.11972,
    lng: 27.14861,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
     month: '10',
    popupType: 'Crash site', // shown in popup
    date: '21 Oct 2026',
    details: "A local resident called the police at 11:28 after finding a drone wreckage in a field outside of Moșești. One wing of the drone has a span of 2 meters and the drone had yellow numerical markings. The debris has been found in a radius of 100 meters. <br> The drone wasn't detected by Romanian radars. It is unknown when the drone crashed or who it belongs to.",
    link: "https://www.digi24.ro/stiri/actualitate/drona-prabusita-in-judetul-buzau-un-localnic-a-sunat-la-112-iar-specialisti-mapn-si-sri-fac-verificari-4002091",
    country: "Moșești, Romania 🇷🇴"
   },

      {
    lat: 44.17293,
    lng: 28.94021,
    type: 'vessel',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2026',
     month: '10',
    popupType: 'Vessel attack', // shown in popup
    date: '23 Oct 2026, around 10:00',
    details: "A drone has hit the Comoros-flagged vessel 'KHORYV' which sailed from Eregli, 🇹🇷 to Sulina, 🇷🇴. The incident happened 13 nautical miles off Constanța, right outside of Romanian territorial waters. <br> One of the sailors is dead while three are missing. <br><br> Romanian President Dan blames Russia for this incident and calls it a 'part ‌of ⁠Russia's escalation process in its war in Ukraine' ",
    link: "https://www.reuters.com/world/romania-blames-russia-drone-that-sinks-cargo-ship-1-killed-3-missing-2026-10-23/",
    country: "KHORYV 🇰🇲, Romanian EEZ, Romania 🇷🇴"
   },

      {
    lat: 47.8333,
    lng: 26.8167,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
     month: '10',
    popupType: 'Drone incursion', // shown in popup
    date: '31 Oct 2026, evening',
    details:  "Two drones entered Romanian airspace. One of those left shortly afterwards. Four F-16 fighterjets have been scrambled.",
    link: "https://x.com/MApNRomania/status/2116598630811332944?a=1_B6IaCQQVFYpLafAPg&s=20",
    country: "Northeastern Romania, Romania 🇷🇴"
   },

         {
    lat: 46.42,
    lng: 26.78,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
     month: '10',
    popupType: 'Drone incursion', // shown in popup
    date: '31 Oct 2026, evening',
    details:  "Two drones entered Romanian airspace. One of those drones was last seen on the radars between Bacău and Vaslui county. So far no drone crashes have been reported",
    link: "https://x.com/MApNRomania/status/2116598630811332944?a=1_B6IaCQQVFYpLafAPg&s=20",
    country: "Bacău County, Romania 🇷🇴"
   },

   
   {
    lat: 44.98,
    lng: 29.73,
    type: 'vessel',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '11',
    popupType: 'Vessel attack', // shown in popup
    date: '13 Nov 2026, 21:40',
    details:  "The Palau-flagged vessel was on its way towards Ukraine before being hit by drones within Romanian territorial waters, which destroyed the cargo crane. According to the captain there have been no injuries.",
    link: "https://www.digi24.ro/stiri/actualitate/evenimente/nava-lovita-de-o-drona-in-marea-neagra-la-12-kilometri-de-sfantu-gheorghe-ministrul-apararii-nu-sunt-pierderi-de-vieti-omenesti-4036381",
    country: "LARISSA 1 🇵🇼, Romanian territorial waters, Romania 🇷🇴"
   },

   {
    lat: 45.1096,
    lng: 29.7263,
    type: 'vessel',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '11',
    popupType: 'Vessel attack', // shown in popup
    date: '14 Nov 2026, 21:10',
    details:  "The Greek-flagged oil tanker 'Evia Petrol V' was hit by drones shortly after 21:00. A fire broke out which was extinguished by the crew. <br> No casualties were reported",
    link: "https://www.facebook.com/mapn.ro/posts/1662399092591875?ref=embed_post",
    country: "EVIA PETROL V 🇬🇷, Romanian territorial waters, Romania 🇷🇴"
   },

      {
    lat: 45.0994,
    lng: 29.7501,
    type: 'vessel',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '11',
    popupType: 'Vessel attack', // shown in popup
    date: '14 Nov 2026, 21:45',
    details:  "The St. Kitts and Nevis-flagged bulk carrier 'MARSOL' was hit by drones around 21:45. A fire broke out which was extinguished by the crew. <br> No casualties were reported",
    link: "https://www.facebook.com/mapn.ro/posts/1662399092591875?ref=embed_post",
    country: "MARSOL 🇰🇳, Romanian territorial waters, Romania 🇷🇴"
   },

         {
    lat: 45.10,
    lng: 29.75,
    type: 'vessel',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '11',
    popupType: 'Vessel attack', // shown in popup
    date: '14 Nov 2026, night',
    details:  "The St. Kitts and Nevis-flagged vessel 'ALI NAJAFOV' was hit by drones. A fire broke out which was extinguished by the crew. <br> No casualties were reported",
    link: "https://www.facebook.com/mapn.ro/posts/1662399092591875?ref=embed_post",
    country: "ALI NAJAFOV 🇰🇳, Romanian territorial waters, Romania 🇷🇴"
   },

   
         {
    lat: 43.8172,
    lng: 29.6215,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
    month: '11',
    popupType: 'Crash site', // shown in popup
    date: '15 Nov 2026',
    details:  "On November 15 a French aircraft reported drone debris drifting about 45 nautical miles east of Mangalia. The coast guard was supposed to asses the the debris on November 16 but had to postpone the operation due to bad weather conditions.",
    link: "https://www.digi24.ro/stiri/actualitate/misiunea-de-evaluare-a-dronelor-care-plutesc-in-deriva-in-marea-neagra-amanata-din-cauza-conditiilor-meteo-4039017",
    country: "Romanian EEZ, Romania 🇷🇴"
   },

            {
    lat: 45.050,
    lng: 29.767,
    type: 'vessel',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2026',
    month: '12',
    popupType: 'Vessel attack', // shown in popup
    date: '18 Dec 2026, around 14:00',
    details:  "A drone hit the Panama-flagged tanker 'ORIS SOFI'. 13 crew members were rescued while the Turkish captain is still missing. <br> The Romanian SAR Apollo rescue vessel was almost hit by a second drone during rescue opearions at the ORIS SOFI. <br> According to Romanian President Dan, 'there is no doubt, this is Russian aggression on commercial ships'",
    link: "https://www.politico.eu/article/three-ships-hit-by-drones-black-sea-coast-romania/",
    country: "ORIS SOFI 🇵🇦, Romanian territorial waters, Romania 🇷🇴"
   },

               {
    lat: 45.0776,
    lng: 29.7032,
    type: 'vessel',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2026',
    month: '12',
    popupType: 'Vessel attack', // shown in popup
    date: '18 Dec 2026, around 18:44',
    details:  "The Cypriot vessel 'QUEEN B II' was hit by a drone approximately two minutes after the 'GMA SULTAN' was hit. The vessel did not ask for emergency assistance as the ship did not catch fire. <br> According to Romanian President Dan, 'there is no doubt, this is Russian aggression on commercial ships'",
    link: "https://www.politico.eu/article/three-ships-hit-by-drones-black-sea-coast-romania/",
    country: "QUEEN B II 🇨🇾, Romanian territorial waters, Romania 🇷🇴"
   },

                  {
    lat: 45.100,
    lng: 29.767,
    type: 'vessel',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2026',
    month: '12',
    popupType: 'Vessel attack', // shown in popup
    date: '18 Dec 2026, around 18:40',
    details:  "The Togo-flagged vessel 'GMA SULTAN' was hit by a drone. <br> According to Romanian President Dan, 'there is no doubt, this is Russian aggression on commercial ships'",
    link: "https://www.politico.eu/article/three-ships-hit-by-drones-black-sea-coast-romania/",
    country: "GMA SULTAN 🇹🇬, Romanian territorial waters, Romania 🇷🇴"
   },

    /* =========================
       S E R B I A
    ========================= */

    {
    lat: 44.655556,
    lng: 20.259167,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'infrastructure',
    year: '2026',
     month: '12',
    popupType: 'Crash site', // shown in popup
    date: '12 Dec 2026, 03:14 - 03:55',
    details: "A fire was spotted at 03:14 which was followed by multiple explosions at 03:38 at the Prva Iskra explosives manufacturing plant in Barič. The explosion killed 20 and injured 1772 people. <br> According to 'The Times', the plant stored 16 tonnes of pentolite, which was supposed to be delivered to the Czech STV Group, which regularly supplies ammunition to Ukraine. <br><br> According to Western intelligence officials, armed drones attacked the Prva Iskra explosives manufacturing plant in Barič on behalf of Russia's military intelligence service GRU. <br> If confirmed, this would mark the first deadly attack in Russia’s “hybrid” war since the beginning of the full scale invasion of Ukraine  ",
    link: "https://www.nytimes.com/2026/12/22/world/europe/serbia-explosions-russia-drones.html",
    country: "Prva Iskra, Barič, Serbia 🇷🇸 "
  },
   
 /* =========================
       S P A I N
    ========================= */

    {
    lat: 39.55322,
    lng: 2.72903,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'airports',
    year: '2025',
     month: '10',
    popupType: 'Drone sighting / airport closure', // shown in popup
    date: '19 Oct 2025, 19:00 - ~19:30',
    details: "Multiple pilots reported a drone which resulted in the airport being closed. Police unsuccessfully used their own drone to localize the drone",
    link: "https://www.ondacero.es/emisoras/baleares/mallorca/noticias/aeropuerto-palma-opera-normalidad-cerrar-este-domingo-trafico-aereo-avistamiento-dron_2025102068f5e4db76c80d35b5f0b84e.html",
    country: "Palma de Mallorca Airport, Spain 🇪🇸"
  },

   {
    lat: 38.28757,
    lng: -0.55278,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'airports',
    year: '2025',
     month: '10',
    popupType: 'Drone sighting / airport closure', // shown in popup
    date: '27 Oct 2025, 20:53 - ~23:00',
    details: " A drone has been seen near the runway. The perpatrator hasn't been found",
    link: "https://elpais.com/espana/comunidad-valenciana/2025-10-28/un-dron-cerca-de-la-pista-de-despegue-obliga-a-cerrar-el-aeropuerto-de-alicante-durante-casi-dos-horas.html",
    country: "Alicante Airport, Spain 🇪🇸"
  },
     /* =========================
       S W E D E N  
    ========================= */

 {
    lat: 55.60529,
    lng: 13.00016,
    type: 'drone',      // used for filtering
    risk: 'green',
    place: 'others',
    year: '2025',
   month: '09',
    popupType: 'Drone sighting', // shown in popup
    date: '22 Sep 2025, ~21:00',
    details: "A couple from Malmö reported seeing a large drone from their balcony. The drone headed eastwards <br> The police confirmed getting multiple calls about drone sighting but couldn't verify those reports themselves",
    link: "https://www.aftonbladet.se/nyheter/a/AvjRoE/flera-dronarlarm-till-malmopolisen",
    country: "Malmö, Sweden 🇸🇪"
  },

  {
    lat: 56.15935,
    lng: 15.57863,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'militarybases',
    year: '2025',
    month: '09',
    popupType: 'Drone sighting', // shown in popup
    date: '26 Sep 2025, at night',
    details: "An unidentified drone was seen about a mile from the naval base. The drone did not fly over any restricted objects",
    link: "https://www.sverigesradio.se/artikel/suspected-drones-spotted-near-karlskrona-naval-base",
    country: "Karlskrona naval base, Sweden 🇸🇪"
  },

  {
    lat: 57.66242,
    lng: 12.28776,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'airports',
    year: '2025',
    month: '11',
    popupType: 'Drone sighting / airport closure', // shown in popup
    date: '06 Nov 2025, 17:41 - 21:30',
    details: "One or more drones have been observed at the coast, close to the airport. Air traffic resumed at around 21:30",
    link: "https://www.reuters.com/world/traffic-halted-swedish-city-gothenburgs-airport-after-drone-sighting-daily-2025-11-06/",
    country: "Gothenburg Landvetter Airport, Sweden 🇸🇪",
  },

  {
    lat: 55.62063,
    lng: 13.00378,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'militarybases',
    year: '2026',
    month: '02',
    popupType: 'Drone sighting', // shown in popup
    date: '26 Feb 2026',
    details: "A drone flew to the French nuclear-powered aircraft carrier 'Charles de Gaulle'. According to Defence Minister Pål Jonson, the drone very likely started on a Russian vessel nearby. <br> A Swedish Navy vessel observed a drone and countermeasures were taken to disrupt the drone. It is unknown what happened to the drone once it disappeared. ",
    link: "https://www.svt.se/nyheter/inrikes/rysk-dronare-narmade-sig-hangarfartyget-charles-de-gaulle",
    country: "Malmö harbour, Sweden 🇸🇪",
    note: "Swedish Armed Forces can now confirm that the drone started from the Russian vessel",
    noteLink: "https://www.svt.se/nyheter/inrikes/forsvaret-dronaren-var-rysk"
  },

     /* =========================
       S W I T Z E R L A N D
    ========================= */

   
  {
    lat: 46.8500,
    lng: 7.7006,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'militarybases',
    year: '2026',
    month: '02',
    popupType: 'Drone sighting', // shown in popup
    date: 'Multiple days in Feb 2026',
    details: "Multiple drones flew over the military base in formation during the first week of February 2026. It is unknown wether the pilot has been found. <br> Swiss generals suspect espionage. No charges were filed so far.",
    link: "https://www.srf.ch/news/schweiz/armee-aeussert-spionageverdacht-hier-flogen-die-mysterioesen-drohnen-ueber-militaeranlagen",
    country: "Jassbach / Wolfrichti, Switzerland 🇨🇭",
    note: "Jassbach is the main location for training the army`s cyber specialists and signal intelligence. There is also the Wolfrichti intercept station right next to the base.",
  },

    {
    lat: 46.74028,
    lng: 8.11000,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'militarybases',
    year: '2026',
    month: '07',
    popupType: 'Drone sighting', // shown in popup
    date: '2025 - 2026',
    details: "Multiple incidents have been reported at the base throughout 2025 and into 2026, but no exact dates have been given; placed here in the first week of July 2026, when the incidents were reported. The army suspects some of the incidents to be espionage due to Meiringen hosting F-35 jets. No charges were filed.",
    link: "https://www.blick.ch/politik/hat-die-armee-geschlafen-drohnen-ueber-luftwaffenstuetzpunkt-in-meiringen-be-id22083425.html",
    country: "Meiringen air base, Switzerland 🇨🇭",
    note: "Meiringen is in the touristy part of the alps which is why some incidents are considered to be caused by tourists",
  },
    
     /* =========================
       T U R K E Y
    ========================= */

   {
    lat: 39.93011,
    lng: 32.85744,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2025',
    popupType: 'Drone incursion', // shown in popup
    date: '15 Dec 2025',
    month: '12',
    details: " Turkish F-16 fighters shot down an out-of-control unidentified UAV. The drone was shot down near Ankara",
    link: "https://www.trtworld.com/article/efc330793d51",
    country: "Ankara Region, Türkiye 🇹🇷"
  },

   {
    lat: 40.86296,
    lng: 30.02798,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2025',
     month: '12',
    popupType: 'Drone incursion / crash site', // shown in popup
    date: '19 Dec 2025',
    details: "A crashed, unidentified UAV was found by citizens in the rural Çubuklubala neighborhood in Izmit. The camera is still working. <br> The drone is an Russian-made Orlan-10 drone, which is used for surveillance and reconnaissance ",
    link: "https://www.trtworld.com/article/82a95c0936d0",
    country: "Izmit, Türkiye 🇹🇷"
  },


   {
    lat: 40.04769,
    lng: 27.96799,
    type: 'drone',      // used for filtering
    risk: 'red',
    place: 'others',
    year: '2025',
     month: '12',
    popupType: 'Drone incursion / crash site', // shown in popup
    date: ' 10 Dec 2025,  evening',
    details: "A crashed, unidentified UAV was found by citizens in the Balıkesir’s Manyas district in an uninhabited field. <br> The drone is an Russian Merlin VR drone, which is used for reconnaissance and has a range of ~600km ",
    link: "https://www.hurriyet.com.tr/gundem/balikesirde-insansiz-hava-araci-dustu-inceleme-icin-ankaraya-gonderildi-43060797",
    country: "Manyas, Türkiye 🇹🇷",
  },

  {
    lat: 41.84444,
    lng: 32.75028,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
   year: '2026',
   month: ['06', '08'],  
  country: "Kapisuyu, Türkiye 🇹🇷",

  incidents: [
    {
    popupType: 'Crash site', // shown in popup
    date: ' 14 Jun 2026',
    details: "A Russian made drone was found off the coast of Kapisuyu. It did not contain any ammunition or explosives",
    link: "https://www.iha.com.tr/bartin-haberleri/bartinda-5-gun-icinde-ikinci-insansiz-hava-araci-bulundu-441043181",
    },
      {
    popupType: 'Crash site', // shown in popup
    date: ' 25 Aug 2026, around 19:00',
    details: "Locals swimming on the beach spotted the Gerbera drone on the coast of Kapisuyu. The fuselage and wings of the drone were made of styrofoam, the propellers of wood, and the fastening screws of plastic. The drone did not carry explosives or ammunition",
    link: "https://www.turkiyetoday.com/nation/stray-drone-crashes-into-police-station-in-turkiyes-black-sea-city-of-trabzon-3226365?s=1",
    },
  ]
},

   {
    lat: 41.7795,
    lng: 32.4835,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2026',
     month: '06',
    popupType: 'Crash site', // shown in popup
    date: ' 19 Jun 2026, around 16:00',
    details: "A Russian made drone was found off the coast of Kapisuyu. It did not contain any ammunition or explosives",
    link: "https://www.iha.com.tr/bartin-haberleri/bartinda-5-gun-icinde-ikinci-insansiz-hava-araci-bulundu-441043181",
    country: "Çakraz, Türkiye 🇹🇷",
  },

       {
    lat: 41.01,
    lng: 28.960278,
    type: 'drone',      // used for filtering
    risk: 'orange',
    place: 'others',
    year: '2026',
     month: '07',
    popupType: 'Crash site', // shown in popup
    date: ' 20 Jul 2026',
    details: "Debris of a kamikaze drone was found on the shore of Istanbul's Arnavutkoy district. The drone was armed with explosives",
    link: "https://www.turkiyetoday.com/nation/suspected-kamikaze-drone-washes-up-on-istanbul-coast-3224257?s=1",
    country: "Istanbul, Türkiye 🇹🇷",
  },

       {
    lat: 40.84,
    lng: 31.16,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'others',
    year: '2026',
     month: '08',
    popupType: 'Crash site', // shown in popup
    date: ' 10 Aug 2026, around 16:00',
    details: "Vacationers spotted at drone near Cinar Beach in Düzce",
    link: "https://english.almayadeen.net/news/politics/suspected-drone-found-off-turkey-s-black-sea-coast",
    country: "Düzce, Türkiye 🇹🇷",
  },
    
  {
    lat: 41.006389,
    lng: 39.730556,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'infrastructure',
    year: '2026',
     month: '08',
    popupType: 'Drone incursion / crash site', // shown in popup
    date: ' 19 Aug 2026, around 19:00',
    details: "A drone crashed into a police station in Trabzon injuring no one but damaging four vehicles and shattering surrounding windows",
    link: "https://www.turkiyetoday.com/nation/stray-drone-crashes-into-police-station-in-turkiyes-black-sea-city-of-trabzon-3226365?s=1",
    country: "Trabzon, Türkiye 🇹🇷",
  },

   /* =========================
       U N I T E D  K I N G D O M
    ========================= */

     {
    lat: 52.408333,
    lng: 0.556667,
    type: 'drone',      // used for filtering
    risk: 'yellow',
    place: 'militarybases',
    year: '2026',
     month: '11',
    popupType: 'Drone sighting', // shown in popup
    date: ' 13 Nov 2026, evening',
    details: "Residents of a nearby village reported sirens sounding which turned out to be most likely due to a drone sighting. <br> No personnel, aircraft, or infrastructure was affected.  ",
    link: "https://www.bbc.com/news/articles/c6jd75geegzyo",
    country: "RAF Lakenheath, United Kingdom 🇬🇧",
  },
   
];

