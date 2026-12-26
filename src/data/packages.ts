import { Package } from '../types';

export const ALL_PACKAGES: Package[] = [
  // ================= PILGRIMAGE PACKAGES =================
  {
    id: 'shirdi-regular',
    title: 'Shirdi Tour Package from Bangalore – Direct Flight & VIP Darshan',
    shortTitle: 'Direct Shirdi Flight Yatra',
    seoH1: 'Shirdi Tour Package from Bangalore – Direct Flight & VIP Darshan',
    category: 'pilgrimage',
    destination: 'Shirdi & Shani Shingnapur',
    duration: '1N/2D',
    price: '₹19,999/-',
    numericPrice: 19999,
    minPax: 2,
    featured: true,
    image: '/shirdi-flight-tour-package-from-bangalore-1.webp',
    images: [
      '/shirdi-flight-tour-package-from-bangalore-1.webp',
      '/shirdi-flight-tour-package-from-bangalore-2.webp',
      '/shirdi-flight-tour-package-from-bangalore-3.webp'
    ],
    description: 'Direct Flight Shirdi Yatra from Bangalore to Shirdi Airport & return: Special Early Morning 5:00 AM Kakad Aarti at Baba Samadhi Mandir, VIP Darshan, Gurusthan, Museum, Dwarakamai, Chavadi, and holy visit to Shani Shingnapur.',
    highlights: [
      'Direct Flights: Bangalore to Shirdi Airport & Return to Bangalore',
      'Special Early Morning Kakad Aarti (5:00 AM) at Sai Baba Samadhi Mandir',
      'VIP Darshan at Sai Baba Samadhi Mandir',
      'Visit Gurusthan, Museum, Dwarakamai & Chavadi',
      'Shani Shingnapur (Lord Shani Temple) Darshan',
      'Dedicated AC Vehicle, 3-Star Hotel Stay & Pure Veg Meals'
    ],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: true,
      flights: true,
      sightseeing: true
    },
    placesBadge: '2 Days Direct Bangalore to Shirdi Flight Yatra',
    placesList: [
      { name: 'Shirdi (Sai Baba Samadhi Mandir - VIP Darshan & Kakad Aarti)' },
      { name: 'Dwarakamai, Chavadi, Gurusthan & Museum' },
      { name: 'Shani Shingnapur (Lord Shani Temple)' }
    ],
    inclusions: [
      'Air fares (Bangalore to Shirdi & Shirdi to Bangalore Direct Flights)',
      'Transfers and sightseeing by dedicated A/c vehicle',
      '3-star Premium Accommodation on a Twin/Double sharing basis for 01 night',
      'Meals as per itinerary (Dinner on Day 1; Breakfast & Enroute Lunch on Day 2)',
      'VIP Darshan in Shirdi Sai Baba Samadhi Mandir',
      'Special Kakad Aarti darshan assistance at Baba Samadhi Mandir'
    ],
    exclusions: [
      'Seat selection and meals are not included in the flight journey',
      'Mineral water, Coffee/Tea, Shopping',
      'Travel Insurance, Tips, Laundry, etc.',
      'Any medical or evacuation expenses, and expenses due to natural climate',
      'Any service not included in the inclusions or itinerary'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Bangalore - Shanisignapur-Shirdi',
        detail: 'Bangalore to Shirdi Departure (By Flight), On arrival at Shirdi airport, Board the vehicle and proceed towards Shani Shingnapura (Shani temple). Later return to shirdi Check-in to the Hotel, Fresh up, In the evening you can visit Sai Mandir to have a Sai Baba samadhi mandir Darshan (VIP Darshan), Gurusthan, Museum, Dwarakamai, and Chawadi then return back to hotel, dinner and overnight stay at hotel in Shirdi.',
        meals: 'Dinner'
      },
      {
        day: 'Day 2',
        title: 'Shirdi - Bangalore',
        detail: 'Early in the Morning *4:00 AM* proceed to BABA Samadhi Mandir for Special KAKAD AARTHI. Kakad Aarti is the first early-morning ritual performed at 5:00 AM to wake up Shri Sai Baba at the Shree Saibaba Sansthan Trust, Shirdi temple later return back to hotel have breakfast and checkout Enroute Lunch. Then Drop to Shirdi Airport and back to Bangalore With a Blessings of Sai Baba',
        meals: 'Breakfast, Lunch'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: 'Days 0-15', fee: '100%' },
        { days: '15 Days & Above', fee: '50%' }
      ],
      notes: [
        'Sai Samarth Tours will not refund any claims for delay or cancellation of flight, mechanical problems, strikes, bandhs, or weather changes.',
        'Flight timings are subject to availability at the time of booking.',
        'Seats in the flights will be auto assigned by respective airlines.'
      ]
    },
    remarks: [
      'All meals are provided by Sai Samarth Tours in case the flight reaches destination early morning or leaves late in the evening.',
      'The tour price mentioned for this tour is for Indian nationals only. Rates vary for NRIs or foreign nationals.',
      'NRIs & Foreign nationals must convey proper identity and submit passport copies to booking executive.',
      'Standard Check-in time of hotels in India is generally 1:30 PM and Check-out time is 10:00 AM.'
    ],
    detailedContent: {
      overview: 'Experience the divine grace of Shri Sai Baba and Lord Shani Dev with our Direct Shirdi Flight Package from Bangalore. Enjoy direct flights landing right at Shirdi Airport, an unforgettable early-morning Kakad Aarti at 5:00 AM, pre-arranged VIP Darshan at Samadhi Mandir, Dwarakamai, and Chavadi, and a holy visit to Shani Shingnapur.',
      significance: 'Direct flights directly to Shirdi Airport eliminate tedious multi-hour road journeys from Mumbai or Pune, offering the fastest and most peaceful pilgrimage specially suited for elderly devotees and families.',
      bestTimeToVisit: 'Shirdi welcomes devotees year-round with divine peace and comfortable weather.',
      placesCovered: [
        'Shirdi Airport Transfers',
        'Shani Shingnapur (Lord Shani Temple)',
        'Sai Baba Samadhi Mandir (VIP Darshan)',
        'Special 5:00 AM Kakad Aarti at Baba Samadhi Mandir',
        'Dwarakamai, Chavadi, Gurusthan & Museum'
      ],
      travelTips: [
        'Pre-arranged VIP Darshan and Kakad Aarti passes provided for fast & comfortable Darshan.',
        'Mobiles and electronics are strictly prohibited inside the main Samadhi Mandir.',
        'Traditional attire is recommended: Kurta Pyjama for men and Saree/Salwar Kameez for women.'
      ],
      whyChooseUs: [
        'Direct flights from Bangalore to Shirdi Airport & return with zero long highway drives',
        'Early morning 5:00 AM Kakad Aarti & VIP Darshan at Baba Samadhi Mandir',
        'Comfortable 3-star hotel stay close to temple with all pure veg meals'
      ]
    },
    faqs: [
      {
        question: "What is the flight route for Direct Shirdi Package?",
        answer: "This tour flies directly from Bangalore (BLR) to Shirdi Airport (SAG) on Day 1, and returns directly from Shirdi Airport (SAG) to Bangalore (BLR) on Day 2."
      },
      {
        question: "Is the early morning Kakad Aarti included?",
        answer: "Yes, on Day 2 early morning at 4:00 AM, devotees proceed for the sacred 5:00 AM Kakad Aarti at Sai Baba Samadhi Mandir."
      },
      {
        question: "How is VIP Darshan arranged in Shirdi?",
        answer: "We arrange VIP Darshan for you at Sai Baba Samadhi Mandir, ensuring minimal waiting time and a comfortable Darshan experience."
      }
    ],
    coordinates: { x: 38, y: 55 }
  },
  {
    id: 'shirdi-via-mumbai',
    title: 'Shirdi Tour Package from Bangalore via Mumbai – Siddhivinayak, Mahalakshmi & VIP Darshan',
    shortTitle: 'Shirdi via Mumbai Yatra',
    seoH1: 'Shirdi Tour Package from Bangalore via Mumbai – Siddhivinayak, Mahalakshmi & VIP Darshan',
    category: 'pilgrimage',
    destination: 'Mumbai, Trimbakeshwar, Shirdi, Shani Shingnapur, Ranjangaon & Pune',
    duration: '1N/2D',
    price: '₹20,999/-',
    numericPrice: 20999,
    minPax: 2,
    featured: true,
    image: '/shirdi-via-mumbai-tour-package-from-bangalore-1.webp',
    images: [
      '/shirdi-via-mumbai-tour-package-from-bangalore-1.webp',
      '/shirdi-via-mumbai-tour-package-from-bangalore-2.webp',
      '/shirdi-via-mumbai-tour-package-from-bangalore-3.webp'
    ],
    description: 'Special Bangalore to Shirdi Yatra via Mumbai: Visit Siddhivinayak Temple, Mahalaxmi Temple, Gateway of India, Trimbakeshwar Jyotirlinga, Shirdi Sai Baba VIP Darshan, Dwarkamai, Chavadi, Gurusthan, Museum, Shani Shingnapur & Ranjangaon Mahaganapati.',
    highlights: [
      'Bangalore to Mumbai & Pune to Bangalore Flight Tickets',
      'Siddivinayaka Temple & Mumbai Mahalaxmi Temple Darshan',
      'Gateway Of India & Taj Hotel Sightseeing',
      'Trimbakeshwar Jyothirlinga VIP Darshan',
      'Shirdi Sai Baba Samadhi Mandir VIP Darshan',
      'Dwarkamai, Chawadi, Gurusthan & Museum Visit',
      'Shani Shingnapur & Ranjangaon Mahaganapathi Temple'
    ],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: true,
      flights: true,
      sightseeing: true
    },
    placesBadge: '2 Days Mumbai, Trimbakeshwar & Shirdi Flight Yatra',
    placesList: [
      { name: 'Mumbai (Siddhivinayak, Mahalaxmi, Gateway of India & Taj Hotel)' },
      { name: 'Nasik (Trimbakeshwar Jyotirlinga - VIP Darshan)' },
      { name: 'Shirdi (Sai Baba Samadhi Mandir, Dwarkamai, Chawadi, Gurusthan, Museum)' },
      { name: 'Shani Shingnapur & Ranjangaon Mahaganapathi Temple' }
    ],
    inclusions: [
      'Air fares (Bangalore to Mumbai & Pune to Bangalore)',
      'Transfers and sightseeing by A/c vehicle',
      '3-star Premium Accommodation on Twin/Double sharing basis for 01 night',
      'All Meals as per itinerary (Breakfast, Lunch & Dinner)',
      'VIP Darshan pass in Shirdi Sai Baba Temple & Trimbakeshwar',
      'Tour Manager guidance throughout the yatra'
    ],
    exclusions: [
      'Seat selection and meals in the flight journey',
      'Mineral water, Coffee/Tea, personal shopping & laundry',
      'Travel Insurance, tips, and personal expenses',
      'Any medical or evacuation expenses',
      'Anything not explicitly mentioned in inclusions'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Bangalore - Mumbai - Trimbakeshwar - Shirdi',
        detail: 'Arrive in Mumbai by flight from Bengaluru (BLR) and begin your pilgrimage with darshan at the Shri Siddhivinayak Temple, followed by a visit to the revered Mahalaxmi Temple. Later, enjoy a photo stop at the iconic Gateway of India before proceeding on a scenic drive to Trimbakeshwar, where you will have VIP Darshan at the sacred Trimbakeshwar Jyotirlinga. After completing the darshan, continue your drive to Shirdi, check in to your hotel, and stay overnight.',
        meals: 'Dinner'
      },
      {
        day: 'Day 2',
        title: 'Shirdi - Pune - Bangalore',
        detail: 'Begin the day with VIP Darshan at the Shri Sai Baba Temple in Shirdi. After darshan, enjoy some free time until the afternoon for shopping, exploring the local market, or relaxing at the hotel. Later, drive to the famous Shani Shingnapur Temple and seek the blessings of Lord Shani. Continue your journey to the Shri Kshetra Ranjangaon Mahaganpati Temple, one of the revered Ashtavinayak temples dedicated to Lord Ganesha. After darshan, proceed to Pune and board your return flight to Bengaluru (BLR), concluding your spiritual pilgrimage.',
        meals: 'Breakfast, Lunch'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: 'Days 0-15', fee: '100%' },
        { days: '15 Days & Above', fee: '50%' }
      ],
      notes: [
        'Sai Samarth Tours will not refund any claims for delay or cancellation of flight, mechanical problems, strikes, bandhs, or weather changes.',
        'Flight timings are subject to availability at the time of booking.',
        'Seats in the flights will be auto assigned by respective airlines.'
      ]
    },
    remarks: [
      'All meals are provided by Sai Samarth Tours in case the flight reaches destination early morning or leaves late in the evening.',
      'The tour price mentioned for this tour is for Indian nationals only.',
      'NRIs & Foreign nationals must convey proper identity and submit passport copies to booking executive.',
      'Standard Check-in time of hotels in India is generally 1:30 PM and Check-out time is 10:00 AM.'
    ],
    detailedContent: {
      overview: 'Conclude a deeply divine pilgrimage from Bangalore covering Mumbai Siddhivinayak, Mahalaxmi, Gateway of India, Trimbakeshwar Jyotirlinga, Shirdi Sai Baba VIP Darshan, Shani Shingnapur, and Ranjangaon Mahaganapati with all-inclusive flights and AC transfers.',
      significance: 'Experience the divine grace of Lord Ganesha at Siddhivinayak & Ranjangaon, Goddess Mahalaxmi, Lord Shiva at Trimbakeshwar Jyotirlinga, and Sadguru Sai Baba in Shirdi in a seamless 2-day yatra.',
      bestTimeToVisit: 'Year-round comfortable pilgrimage weather across Maharashtra.',
      placesCovered: [
        'Siddhivinayak Temple & Mahalaxmi Temple (Mumbai)',
        'Gateway of India & Taj Hotel Photo Stop',
        'Trimbakeshwar Jyotirlinga (VIP Darshan)',
        'Shirdi Sai Baba Samadhi Mandir (VIP Darshan)',
        'Dwarkamai, Chawadi, Gurusthan & Museum',
        'Shani Shingnapur Temple',
        'Ranjangaon Ashtavinayak Mahaganapati Temple'
      ],
      travelTips: [
        'Pre-arranged VIP Darshan passes provided in Shirdi & Trimbakeshwar.',
        'Traditional modest attire required for all temple visits.'
      ],
      whyChooseUs: [
        'Round-trip flights (Bangalore-Mumbai & Pune-Bangalore)',
        'VIP Darshan in Shirdi with zero waiting hassle',
        'Handpicked 3-star hotel accommodations'
      ]
    },
    faqs: [
      {
        question: "What is covered in the Shirdi Via Mumbai package?",
        answer: "This package covers Bangalore to Mumbai flight, Mumbai Siddhivinayak, Mahalaxmi, Gateway of India, Trimbakeshwar Jyotirlinga VIP Darshan, Shirdi Sai Baba VIP Darshan, Shani Shingnapur, Ranjangaon Mahaganapati, and return flight from Pune to Bangalore."
      },
      {
        question: "Are VIP Darshan passes included?",
        answer: "Yes, VIP Darshan passes for Sai Baba Samadhi Mandir in Shirdi and Trimbakeshwar Jyotirlinga are included."
      }
    ],
    coordinates: { x: 38, y: 55 }
  },
  {
    id: 'shirdi-via-pune',
    title: 'Shirdi Tour Package from Bangalore via Pune – Flight, Shani Shingnapur & VIP Darshan',
    shortTitle: 'Shirdi via Pune Yatra',
    seoH1: 'Shirdi Tour Package from Bangalore via Pune – Flight, Shani Shingnapur & VIP Darshan',
    category: 'pilgrimage',
    destination: 'Pune, Grishneshwar, Ellora, Shirdi & Shani Shingnapur',
    duration: '1N/2D',
    price: '₹18,999/-',
    numericPrice: 18999,
    minPax: 2,
    featured: true,
    image: '/shirdi-via-pune-tour-package-from-bangalore-1.webp',
    images: [
      '/shirdi-via-pune-tour-package-from-bangalore-1.webp',
      '/shirdi-via-pune-tour-package-from-bangalore-2.webp',
      '/shirdi-via-pune-tour-package-from-bangalore-3.webp'
    ],
    description: 'The Shirdi Via Pune Flight Package from Bangalore offers a deeply divine spiritual journey across Maharashtra. Includes round-trip Bangalore-Pune flights, darshan at Wagaleshwar Shiva Temple, sacred Grishneshwar Jyotirlinga, UNESCO Ellora Caves, Bhadra Maruti Temple, VIP Darshan at Shri Sai Baba Temple in Shirdi, Shani Shingnapur, and Ranjangaon Mahaganpati Temple with hotel stay, pure veg meals, and AC transfers.',
    highlights: [
      'Round-trip Flights: Bangalore to Pune & Pune to Bangalore',
      'VIP Darshan at Shri Sai Baba Temple in Shirdi',
      'Sacred Grishneshwar Jyotirlinga & Ellora Caves',
      'Wagaleshwar Shiva Temple & Bhadra Maruti Temple',
      'Shani Shingnapur Temple & Ranjangaon Mahaganpati (If Time Permits)',
      'Comfortable Hotel Stay, Delicious Meals & Dedicated AC Vehicle'
    ],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: true,
      flights: true,
      sightseeing: true
    },
    placesBadge: '2 Days Bangalore - Pune - Grishneshwar - Shirdi Flight Pilgrimage',
    placesList: [
      { name: 'Wagaleshwar Shiva Temple' },
      { name: 'Grishneshwar Jyotirlinga' },
      { name: 'Ellora Caves & Bhadra Maruti Temple' },
      { name: 'Shirdi (Shri Sai Baba Temple - VIP Darshan)' },
      { name: 'Shani Shingnapur (Lord Shani Temple)' },
      { name: 'Shri Kshetra Ranjangaon Mahaganpati Temple' }
    ],
    inclusions: [
      'Round-trip flight tickets (Bangalore – Pune & Pune – Bangalore)',
      'Transfers and sightseeing by dedicated A/C vehicle throughout the tour',
      'Comfortable Hotel Accommodation on Twin/Double sharing basis for 01 Night in Shirdi',
      'Meals as per itinerary (Dinner on Day 1; Breakfast & Enroute Lunch on Day 2)',
      'VIP Darshan at Shri Sai Baba Temple in Shirdi',
      'Sightseeing as per itinerary (Wagaleshwar, Grishneshwar, Ellora Caves, Bhadra Maruti, Shani Shingnapur & Ranjangaon)'
    ],
    exclusions: [
      'Entry fee to any monument, park, etc. (Ellora Caves entry ticket)',
      'Additional sightseeing not mentioned in the itinerary',
      'Any sort of rickshaw / auto fare',
      'Any personal expenses by own (laundry, telephone, shopping, porterage)',
      'Services which are not mentioned in "Inclusions"',
      'Airline seat selection & in-flight meals'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Bangalore – Pune – Grishneshwar Jyothirlinga – Ellora – Shirdi',
        detail: 'Arrive in Pune by flight from Bengaluru (BLR) and proceed to the Wagaleshwar Shiva Temple for darshan. After seeking blessings, begin your drive towards Ellora upon arrival, visit the sacred Grishneshwar Jyotirlinga, explore the magnificent Ellora Caves, and seek blessings at the Bhadra Maruti Temple. After completing the sightseeing, continue your drive to Shirdi, Hotel check In. Have delicious dinner and overnight stay.',
        meals: 'Dinner'
      },
      {
        day: 'Day 2',
        title: 'Shirdi – Pune – Bangalore',
        detail: 'Begin the day with VIP Darshan at the Shri Sai Baba Temple in Shirdi. After darshan, enjoy some free time until the afternoon for shopping, exploring the local market, or relaxing at the hotel. Later, drive to the famous Shani Shingnapur Temple and seek the blessings of Lord Shani. Continue your journey to the Shri Kshetra Ranjangaon Mahaganpati Temple (If Time Permits), one of the revered Ashta Vinayak temples dedicated to Lord Ganesha. After darshan, proceed to Pune and board your return flight to Bengaluru (BLR), with beautiful memories and Sai BABA Blessings.',
        meals: 'Breakfast, Enroute Lunch'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: 'Days 0-15', fee: '100%' },
        { days: '15 Days & Above', fee: '50%' }
      ],
      notes: [
        'Sai Samarth Tours will not refund any claims for delay or cancellation of flight, mechanical problems, strikes, bandhs, or weather changes.',
        'Flight timings are subject to availability at the time of booking.',
        'Seats in the flights will be auto assigned by respective airlines.'
      ]
    },
    remarks: [
      'All meals are provided by Sai Samarth Tours in case the flight reaches destination early morning or leaves late in the evening.',
      'The tour price mentioned for this tour is for Indian nationals only.',
      'NRIs & Foreign nationals must convey proper identity and submit passport copies to booking executive.',
      'Standard Check-in time of hotels in India is generally 1:30 PM and Check-out time is 10:00 AM.'
    ],
    detailedContent: {
      overview: 'Experience an unforgettable pilgrimage with the Shirdi Via Pune Flight Package from Bangalore. Arrive in Pune by flight, receive blessings at Wagaleshwar Shiva Temple, and journey towards Ellora to visit the sacred Grishneshwar Jyotirlinga, explore the ancient Ellora Caves, and seek blessings at Bhadra Maruti Temple. Arrive in Shirdi for hotel check-in, dinner, and overnight stay. On Day 2, experience VIP Darshan at Shri Sai Baba Temple, enjoy free time for shopping and exploring Shirdi, visit the famed Shani Shingnapur Temple, and pay homage at Shri Kshetra Ranjangaon Mahaganpati Temple before catching your return flight from Pune to Bengaluru.',
      significance: 'This journey unites visits to one of the 12 sacred Jyotirlingas (Grishneshwar), the revered Ashta Vinayak temple at Ranjangaon, Lord Shani Dev at Shani Shingnapur, the historic Bhadra Maruti Temple, and Sadguru Sai Baba at Shirdi for complete divine peace and fulfillment.',
      bestTimeToVisit: 'Accessible and pleasant throughout the year with swift morning and evening flights between Bangalore and Pune.',
      placesCovered: [
        'Wagaleshwar Shiva Temple (Pune)',
        'Grishneshwar Jyotirlinga (Lord Shiva)',
        'UNESCO World Heritage Ellora Caves',
        'Bhadra Maruti Temple (Khuldabad)',
        'Shirdi Shri Sai Baba Temple (VIP Darshan)',
        'Shani Shingnapur (Lord Shani Temple)',
        'Shri Kshetra Ranjangaon Mahaganpati Temple'
      ],
      travelTips: [
        'Pre-booked VIP Darshan passes provided in Shirdi for minimal queue waiting.',
        'Devotees are requested to wear traditional modest attire for all temple visits.',
        'Carry valid photo identification (Aadhaar / Voter ID / Passport) for flights and hotel check-in.'
      ],
      whyChooseUs: [
        'Round-trip flights (Bangalore-Pune & Pune-Bangalore) with prompt transfers',
        'Guaranteed VIP Darshan at Shri Sai Baba Temple in Shirdi with zero queue stress',
        'Visits to holy Grishneshwar Jyotirlinga, Ellora, Shani Shingnapur & Ranjangaon Ganpati',
        'Handpicked hotel stay with delicious pure vegetarian meals',
        'Dedicated AC vehicle and tour manager guidance throughout the yatra'
      ]
    },
    faqs: [
      {
        question: 'What is covered in the Bangalore to Shirdi via Pune tour package?',
        answer: 'This package covers round-trip Bangalore-Pune flights, AC vehicle transfers, visits to Wagaleshwar Shiva Temple, Grishneshwar Jyotirlinga, Ellora Caves, Bhadra Maruti Temple, VIP Darshan at Shri Sai Baba Temple in Shirdi, Shani Shingnapur Temple, and Ranjangaon Mahaganpati Temple (if time permits), hotel accommodation, and meals.'
      },
      {
        question: 'Is VIP Darshan included at Shirdi Sai Baba Temple?',
        answer: 'Yes, VIP Darshan pass at the holy Shri Sai Baba Temple in Shirdi is completely included in this package for a smooth and peaceful spiritual experience.'
      },
      {
        question: 'What category of accommodation is provided in this package?',
        answer: 'We provide comfortable hotel accommodation in Shirdi with modern amenities, comfortable beds, elevator access, and pure vegetarian meals as per the itinerary.'
      },
      {
        question: 'Is this tour suitable for senior citizens and families?',
        answer: 'Absolutely! The Shirdi via Pune route is well-paced with morning flight arrivals, sanitized AC vehicles, VIP darshan passes, and attentive tour assistance, making it ideal for senior citizens and families.'
      },
      {
        question: 'What are the flight timings between Bangalore and Pune?',
        answer: 'We schedule convenient morning flights from Bangalore to Pune on Day 1 and evening return flights from Pune to Bangalore on Day 2, maximizing your darshan and sightseeing time.'
      }
    ],
    coordinates: { x: 39, y: 56 }
  },
  {
    id: 'shirdi-3-jyothirlinga',
    title: 'Shirdi with 3 Jyotirlinga Tour Package from Bangalore – Flight & VIP Darshan',
    shortTitle: 'Shirdi 3 Jyotirlinga Yatra',
    seoH1: 'Shirdi with 3 Jyotirlinga Tour Package from Bangalore – Flight & VIP Darshan',
    category: 'pilgrimage',
    destination: 'Maharashtra (Shirdi, Trimbakeshwar, Grishneshwar, Bhimashankar)',
    duration: '2N/3D',
    price: '₹24,999/-',
    numericPrice: 24999,
    minPax: 2,
    featured: true,
    image: '/shirdi-with-3-jyotirlinga-tour-package-from-bangalore-1.webp',
    images: [
      '/shirdi-with-3-jyotirlinga-tour-package-from-bangalore-1.webp',
      '/shirdi-with-3-jyotirlinga-tour-package-from-bangalore-2.webp',
      '/shirdi-with-3-jyotirlinga-tour-package-from-bangalore-3.webp'
    ],
    description: 'Sacred Maharashtra Pilgrimage Yatra: Visit 3 revered Shiva Jyotirlingas (Bhimashankar, Trimbakeshwar & Ghrishneshwar), Shirdi Sai Baba VIP Darshan, Panchavati in Nashik, UNESCO Ellora Caves, Bhadra Maruti Temple, and Shani Shingnapur.',
    highlights: [
      'Trimbakeshwar Jyotirlinga (Three-Faced Trinity Shivlinga)',
      'Bhimashankar Jyotirlinga (6th Self-Emanated Jyotirlinga)',
      'Grishneshwar Jyotirlinga (Lord of Compassion Shrine)',
      'Shirdi Sai Baba VIP Special Darshan',
      'UNESCO World Heritage Ellora Caves & Shani Shingnapur'
    ],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: true,
      flights: true,
      sightseeing: true
    },
    placesBadge: '3 Days 3 Jyotirlingas Yatra',
    placesList: [
      { name: 'Bhimashankar Jyotirlinga' },
      { name: 'Shirdi (Sai Baba VIP Darshan)' },
      { name: 'Trimbakeshwar & Panchavati (Nashik)' },
      { name: 'Ghrishneshwar, Ellora Caves & Shani Shingnapur' }
    ],
    inclusions: [
      'To and from economy class air travel for Bangalore-to-Bangalore tour guests (Airfare, Airport taxes & Visa Fees)',
      'Baggage Allowance as per airline policy',
      'Tour Manager Services throughout the tour',
      'Entrance fees of all sightseeing places visited from inside',
      'All Meals (Breakfast, Lunch & Dinner)',
      'Transfers and sightseeing by A/C coach',
      'Accommodation on Twin/Double sharing basis for 02 nights in Shirdi',
      'Govt Tax of 5% over and above the Tour Cost mentioned'
    ],
    exclusions: [
      'Seat selection and meals not included in the flight journey',
      'Visa fees, Airport taxes, Govt taxes, Fuel Surcharges & new Govt tax applicability',
      'Up gradation in Airline class or hotel room category',
      'Cost of Air ticket deviation charges',
      'Increase in rate of exchange leading to land arrangement cost increase prior to departure',
      'Cost of pre or post tour hotel accommodation',
      'Extra expenses (route change, airline change, date change, accommodation) due to force majeure',
      'Porterage, laundry, telephone, shopping, alcoholic beverages & personal food/drinks',
      'Individual medical, accident, hospitalization, or personal emergency costs',
      'Anything not explicitly mentioned in the Inclusions column'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Bangalore – Pune – Bhimashankar – Shirdi',
        detail: 'Bangalore to Pune departure. On arrival at Pune airport, board the vehicle and proceed towards Bhimashankar. On arrival at Bhimashankar, get a good darshan in famous Bhimashankar Jyotirlinga (the ancient Shiva temple home to the sixth self-emanated Jyotirlinga). Then proceed towards Shirdi. Dinner and overnight stay at hotel in Shirdi.',
        meals: 'Dinner'
      },
      {
        day: 'Day 2',
        title: 'Shirdi – Nashik (Trimbakeshwar) – Shirdi',
        detail: 'Early in the morning (6am) move to Sai Mandir to have Sai Baba Darshan (VIP), Gurusthan, Museum, Dwarakamai and Chavadi. Return back to hotel, have breakfast and visit famous Trimbakeshwar Jyotirlinga (one of the 12 Jyotirlingas with three faces embodying Brahma, Vishnu, and Shiva). After lunch proceed towards Nashik, visit Panchavati (Sita Guha, Kalaram, Goraram temple & Triveni Sangama where Godavari unites with Varuni and Taruni). Return to Shirdi, dinner and overnight stay at Shirdi.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 3',
        title: 'Shirdi – Ellora (Ghrishneshwar) – Shani Shingnapur – Pune Departure',
        detail: 'After breakfast, checkout and proceed to Ellora. Visit famous Ghrishneshwar Jyotirlinga (Lord of Compassion shrine in Shiva Purana) and UNESCO World Heritage Ellora Caves (rock-cut Hindu, Buddhist, and Jain monument complex). After lunch transfer to Bhadra Maruti Temple, after darshan visit Shani Shingnapur, then proceed to Pune airport for your return journey to Bangalore with the blessings of Sai Baba.',
        meals: 'Breakfast, Lunch'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: 'Days 0-15', fee: '100%' },
        { days: '15 Days & Above', fee: '50%' }
      ],
      notes: [
        'Sai Samarth Tours will not refund any claims for delay or cancellation of flight, mechanical problems, strikes, bandhs, or weather changes.',
        'Flight timings are subject to availability at the time of booking.',
        'Seats in the flights will be auto assigned by respective airlines.'
      ]
    },
    remarks: [
      'All meals are provided by Sai Samarth Tours in case the flight reaches destination early morning or leaves late in the evening.',
      'The tour price mentioned for this tour is for Indian nationals only. Rates vary for NRIs or foreign nationals.',
      'NRIs & Foreign nationals must convey proper identity and submit passport copies to booking executive.',
      'Standard Check-in time of hotels in India is generally 1:30 PM and Check-out time is 10:00 AM.'
    ],
    detailedContent: {
      overview: 'The Shirdi with 3 Jyothirlinga tour is one of Maharashtra\'s most sacred spiritual circuits. Designed specifically for devotees seeking ultimate peace and blessings, this yatra covers the serene abode of Sadguru Sai Baba in Shirdi along with three venerable Jyothirlingas of Lord Shiva: Trimbakeshwar (Nashik), Grishneshwar (Ellora), and Bhimashankar (Sahyadri Mountains).',
      significance: 'Visiting three Jyothirlingas along with Shirdi Sai Baba brings immense spiritual merit. Trimbakeshwar represents the divine Trinity (Brahma, Vishnu, Maheshwara), Grishneshwar is the 12th and last Jyothirlinga symbolizing devotion and humility, while Bhimashankar is a revered seat of Lord Shiva in its natural mountain glory.',
      bestTimeToVisit: 'October to March is the ideal season when the weather across Maharashtra is pleasant and comfortable for temple visits and road journeys.',
      placesCovered: [
        'Bhimashankar Jyotirlinga',
        'Shirdi Sai Baba Samadhi Mandir & VIP Darshan',
        'Trimbakeshwar Jyotirlinga (Nashik)',
        'Panchavati (Sita Guha, Kalaram & Triveni Sangama)',
        'Ghrishneshwar Jyotirlinga & Ellora Caves',
        'Bhadra Maruti Temple & Shani Shingnapur'
      ],
      travelTips: [
        'Dress Code: Traditional modest attire is mandatory at all temples.',
        'Senior Citizens: Wheelchairs and assistance available for smooth Darshan.',
        'VIP Darshan Passes: Pre-booked VIP pass guidance provided for Shirdi Samadhi Mandir.'
      ],
      whyChooseUs: [
        'End-to-end AC vehicle transfers with experienced devotional drivers',
        'Sanitised, premium hotels close to temple complexes',
        'All meals included (Breakfast, Lunch, Dinner)'
      ]
    },
    faqs: [
      {
        question: "How is Darshan arranged at Shirdi and the 3 Jyothirlingas?",
        answer: "We provide guidance and pre-booking support for VIP / Special Darshan tickets at Shirdi Sai Baba Temple to save waiting time."
      },
      {
        question: "Is this package suitable for senior citizens?",
        answer: "Yes, absolutely! Our Shirdi with 3 Jyothirlinga package is specially crafted with comfortable AC vehicles and hotels close to temple gates."
      },
      {
        question: "What type of accommodation and meals are included?",
        answer: "You will stay in handpicked, hygienic 3-star deluxe hotels with modern amenities. Pure vegetarian breakfast and dinner are included daily in your package."
      },
      {
        question: "Can we customize the itinerary to add Shanishingnapur or Ajanta?",
        answer: "Yes! All our tour packages are 100% customizable. You can easily add Shanishingnapur, Muktidham, Panchavati, or Ajanta Caves by mentioning your preference in the enquiry form or calling us."
      }
    ],
    coordinates: { x: 36, y: 58 }
  },
  {
    id: 'shirdi-2-jyothirlinga',
    title: 'Shirdi with 2 Jyotirlinga Tour Package from Bangalore – Bhimashankar & Grishneshwar Flight Yatra',
    shortTitle: 'Shirdi 2 Jyotirlinga Yatra',
    seoH1: 'Shirdi with 2 Jyotirlinga Tour Package from Bangalore – Bhimashankar & Grishneshwar Flight Yatra',
    category: 'pilgrimage',
    destination: 'Maharashtra (Pune, Bhimashankar, Shirdi, Grishneshwar)',
    duration: '1N/2D',
    price: '₹19,999/-',
    numericPrice: 19999,
    minPax: 2,
    featured: true,
    image: '/shirdi-with-2-jyotirlinga-tour-package-from-bangalore-1.webp',
    images: [
      '/shirdi-with-2-jyotirlinga-tour-package-from-bangalore-1.webp',
      '/shirdi-with-2-jyotirlinga-tour-package-from-bangalore-2.webp',
      '/shirdi-with-2-jyotirlinga-tour-package-from-bangalore-3.webp'
    ],
    description: 'Divine Maharashtra Pilgrimage Yatra (1N/2D): Visit 2 sacred Shiva Jyotirlingas (Bhimashankar & Ghrishneshwar), Shirdi Sai Baba VIP Darshan, UNESCO Ellora Caves, Bhadra Maruti Temple, and Shani Shingnapur.',
    highlights: [
      'Bhimashankar Jyotirlinga',
      'Grishneshwar Jyotirlinga',
      'Sai Baba Temple',
      'Ellora Caves'
    ],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: true,
      flights: true,
      sightseeing: true
    },
    placesBadge: '2 Days 2 Jyotirlingas Yatra',
    placesList: [
      { name: 'Bhimashankar Jyotirlinga' },
      { name: 'Shirdi (Sai Baba VIP Darshan)' },
      { name: 'Ghrishneshwar Jyotirlinga' },
      { name: 'Ellora Caves, Bhadra Maruti & Shani Shingnapur' }
    ],
    inclusions: [
      'To and from economy class air travel for \'Bangalore to Bangalore Tour\' guests as mentioned in the itinerary Airfare, Airport taxes and Visa Fees',
      'Baggage Allowance as per the airline policy',
      'Tour Manager Services throughout the tour',
      'Entrance fees of all sightseeing places to be visited from inside',
      'All Meals – Breakfast, Lunch, Dinner.',
      'Cost of internal airfare as mentioned in the itinerary',
      'Transfers and sightseeing\'s by A/C coach',
      'Accommodation on Twin/Double sharing basis for 01 night',
      'Govt Tax of 5% over and above the Tour Cost mentioned'
    ],
    exclusions: [
      'Seat selection and meals are not included in the flight journey',
      'Visa fees, Airport taxes, Govt Taxes, Fuel Surcharges and any applicability of new taxes from Govt',
      'Any up gradation in Airline class or hotel room category',
      'Cost of Air ticket deviation charges',
      'Any Increase in the rate of exchange leading to an increase in all land arrangements which may come in to effect prior to departure',
      'Cost of pre or post tour hotel accommodation',
      'Any extra expense such as route change, Airline change, Date change, Accommodation facilities, etc incurred due to the unforeseen, unavoidable forced majeure circumstances during the tour',
      'Porterage, laundry, telephone charges, shopping, wines & alcoholic beverages, items of personal nature and food or drink which is not part of a set group menu',
      'Any extra cost incurred on behalf of an individual due to illness, accident, hospitalization, or any personal emergency',
      'Any services or activity charges other than those included in the group tour itinerary',
      'To and fro Air fare, Airport transfers, visa fees to Bangalore'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Day 1 | Bangalore- Pune-Bhimashankar',
        detail: 'Bangalore to Pune Departure, On arrival at Pune airport, have Board the vehicle and proceed towards Bhimashankar, On arrival at Bhimashankar, get a good darshan in famous Bhimashankar Jyotirlinga (Bhimshankar is not just a pilgrimage site but also a heavenly escape into nature\'s paradise. The ancient Shiva temple is home to the sixth Shivlinga among the 12 self-emanated Jyotirlingas of Mahadev) then proceed towards Shirdi, Dinner and overnight stay at hotel in Shirdi.',
        meals: 'Dinner'
      },
      {
        day: 'Day 2',
        title: 'Day 2 | Shirdi-Ellora (Ghrishneshwar)-Pune',
        detail: 'Early in the morning (6am) move to Sai Mandir to have a Sai Baba Darshan (VIP), Gurusthan, Museum, Dwarakamai and Chawadi After breakfast, checkout and proceed to Ellora, Visit famous Ghrishneshwar Jyotirlinga, (This is one of the shrines dedicated to Lord Shiva that is referenced in the Shiva Purana. The word Ghrineshwara means "lord of compassion"). Then Visit Ellora caves, (Ellora is a UNESCO World Heritage Site., It is one of the largest rock-cut Hindu temple cave complexes in the world, featuring Buddhist and Jain monuments with art work dating from the period 600-1000 CE.) After Lunch transfer to Badra Maruti Temple after dharshan visit Shani Shingnapura then proceed to pune airport for your return journey to Bangalore with the blessings of Sai Baba.',
        meals: 'Breakfast, Lunch'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: 'Days 0-15', fee: '100%' },
        { days: '15 Days & Above', fee: '50%' }
      ],
      notes: [
        'Sai Samarth Tours will not refund any claims for delay or cancellation of flight, mechanical problems, strikes, bandhs, or weather changes.',
        'Flight timings are subject to availability at the time of booking.',
        'Seats in the flights will be auto assigned by respective airlines.'
      ]
    },
    remarks: [
      'All meals are provided by Sai Samarth Tours in case the flight reaches destination early morning or leaves late in the evening.',
      'The tour price mentioned for this tour is for Indian nationals only. Rates vary for NRIs or foreign nationals.',
      'NRIs & Foreign nationals must convey proper identity and submit passport copies to booking executive.',
      'Standard Check-in time of hotels in India is generally 1:30 PM and Check-out time is 10:00 AM.'
    ],
    detailedContent: {
      overview: 'The Shirdi with 2 Jyothirlinga (1N/2D) tour offers a powerful compact spiritual pilgrimage covering Sadguru Sai Baba\'s abode in Shirdi along with 2 venerated Shiva Jyotirlingas: Bhimashankar (the 6th self-emanated shrine) and Grishneshwar (the 12th Jyotirlinga at Ellora). Enjoy seamless Bangalore-to-Pune flights, VIP Darshan, deluxe accommodation, and comfortable AC coach travel.',
      significance: 'Bhimashankar is situated amidst the lush Sahyadri hills, enshrining one of the most revered self-manifested Shiva lingams. Grishneshwar represents the Lord of Compassion and is adjacent to the UNESCO World Heritage Ellora Caves. Together with Sai Baba Samadhi Mandir and Shani Shingnapur, this 2-day tour offers complete spiritual fulfillment.',
      bestTimeToVisit: 'Year-round pilgrimage with pleasant weather especially between September and March.',
      placesCovered: [
        'Bhimashankar Jyotirlinga',
        'Shirdi Sai Baba Samadhi Mandir (VIP Darshan)',
        'Dwarkamai, Chavadi & Gurusthan',
        'Ghrishneshwar Jyotirlinga',
        'UNESCO World Heritage Ellora Caves',
        'Bhadra Maruti Temple & Shani Shingnapur'
      ],
      travelTips: [
        'Traditional modest attire is required for entering temple sanctums.',
        'Pre-booked VIP passes are arranged for Shirdi Samadhi Mandir.',
        'Comfortable walking footwear is recommended for temple visits.'
      ],
      whyChooseUs: [
        'Direct flight connectivity with Bangalore pick-up & drop',
        'VIP Darshan access for senior citizen comfort',
        'Pure vegetarian meals and dedicated tour manager'
      ]
    },
    faqs: [
      {
        question: "Which two Jyotirlingas are covered in this 1N/2D package?",
        answer: "This package covers Bhimashankar Jyotirlinga and Grishneshwar Jyotirlinga, along with Shirdi Sai Baba Samadhi Mandir (VIP Darshan), Ellora Caves, and Shani Shingnapur."
      },
      {
        question: "Are flight tickets and meals included in the price?",
        answer: "Yes, Bangalore-to-Bangalore flights, AC coach transfers, 1 night deluxe accommodation, and all vegetarian meals (Breakfast, Lunch, Dinner) are included."
      }
    ],
    coordinates: { x: 37, y: 57 }
  },
  {
    id: 'kholapur-pandarpur',
    title: 'Kolhapur & Pandharpur Tour Package from Bangalore – Mahalaxmi & Vitthal Darshan',
    shortTitle: 'Kolhapur & Pandharpur Yatra',
    seoH1: 'Kolhapur & Pandharpur Tour Package from Bangalore – Mahalaxmi & Vitthal Darshan',
    category: 'pilgrimage',
    destination: 'Maharashtra (Pune, Kolhapur, Tuljapur, Akkalkot, Pandharpur)',
    duration: '2N/3D',
    price: '₹23,999/-',
    numericPrice: 23999,
    minPax: 2,
    featured: true,
    image: '/kolhapur-pandharpur-tour-package-from-bangalore-1.webp',
    images: [
      '/kolhapur-pandharpur-tour-package-from-bangalore-1.webp',
      '/kolhapur-pandharpur-tour-package-from-bangalore-2.webp',
      '/kolhapur-pandharpur-tour-package-from-bangalore-3.webp'
    ],
    description: 'Devotional Yatra from Bangalore to Pune, Kolhapur (Shri Mahalakshmi Temple & Chhatrapati Shahu Palace, Jyotiba Temple), Tuljapur (Tulja Bhavani Temple), Akkalkot (Swami Samarth Temple), and Pandharpur (Vitthal-Rukmini Mandir).',
    highlights: [
      'Bangalore to Pune Flight with AC Vehicle Transfers',
      'Shri Mahalakshmi (Ambabai) Temple Darshan (Kolhapur)',
      'Chhatrapati Shahu Palace & Jyotiba Temple (Kolhapur)',
      'Goddess Tulja Bhavani Temple Visit (Tuljapur)',
      'Shri Swami Samarth Temple Darshan (Akkalkot)',
      'Lord Vitthal & Rukmini Temple Darshan (Pandharpur)'
    ],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: true,
      flights: true,
      sightseeing: true
    },
    placesBadge: '3 Days Pune, Kolhapur, Tuljapur, Akkalkot & Pandharpur Yatra',
    placesList: [
      { name: 'Kolhapur (Mahalaxmi Temple, Shahu Palace & Jyotiba Temple)' },
      { name: 'Tuljapur (Tulja Bhavani Temple)' },
      { name: 'Akkalkot (Swami Samarth Temple)' },
      { name: 'Pandharpur (Vitthal & Rukmini Temple)' }
    ],
    inclusions: [
      'To and from economy class air travel for Bangalore-to-Bangalore tour guests (Airfare & Airport taxes)',
      'Baggage Allowance as per airline policy',
      'Tour Manager Services throughout the tour',
      'Entrance fees of all sightseeing places visited from inside',
      'All Meals (Breakfast, Lunch & Dinner)',
      'Transfers and sightseeing by A/C coach / vehicle',
      'Accommodation on Twin/Double sharing basis for 02 nights',
      'Govt Tax of 5% over and above the Tour Cost mentioned'
    ],
    exclusions: [
      'Visa fees, Airport taxes, Govt taxes, Fuel Surcharges & new Govt tax applicability',
      'Up gradation in Airline class or hotel room category',
      'Cost of Air ticket deviation charges',
      'Increase in rate of exchange leading to land arrangement cost increase prior to departure',
      'Cost of pre or post tour hotel accommodation',
      'Extra expenses (route change, airline change, date change, accommodation) due to force majeure',
      'Porterage, laundry, telephone, shopping, alcoholic beverages & personal food/drinks',
      'Individual medical, accident, hospitalization, or personal emergency costs',
      'Anything not explicitly mentioned in the Inclusions column'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Pune - Kolhapur',
        detail: 'Bangalore to Pune departure, on arrival at Pune airport, We will proceed towards Kolhapur. Procced to visit Chatrapati shahu palace, Then visit Jyothibaa Temple Check in to hotel, Refresh and then proceed to visit Shri Maha Laxmi Temple, (The Kolhapur Mahalakshmi Temple was beautified in the 11th century by King Gandharaditya of the Silahara dynasty, he built a circumambulatory path to circumambulate Goddess Mahalakshmi. and return back to the hotel have dinner and overnight Stay',
        meals: 'Dinner'
      },
      {
        day: 'Day 2',
        title: 'Tuljapur - Akalkot- Pandrapur',
        detail: 'After breakfast, Checkout and proceed towards Tuljapur (45Km from Solapur) to visit famous Tuljabhavani temple then proceed to Akkalkot to visit Swami Samarth Temple (Swami Samarth is famous for his spiritual teachings and miracles. He is believed to be an incarnation of Lord Dattatreya. Later proceed to Pandrapur. Hotel checkin . Have dinner and overnight stay',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 3',
        title: 'Pandrapur - Pune',
        detail: 'Early in the morning proceed to visit The Vittal temple, Rukmini temple then proceed to Pune airport for your return journey with the blessings and sweet memories of the trip.',
        meals: 'Breakfast, Lunch'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: 'Days 0-15', fee: '100%' },
        { days: '15 Days & Above', fee: '50%' }
      ],
      notes: [
        'Sai Samarth Tours will not refund any claims for delay or cancellation of flight, mechanical problems, strikes, bandhs, or weather changes.',
        'Flight timings are subject to availability at the time of booking.',
        'Seats in the flights will be auto assigned by respective airlines.'
      ]
    },
    remarks: [
      'All meals are provided by Sai Samarth Tours in case the flight reaches destination early morning or leaves late in the evening.',
      'The tour price mentioned for this tour is for Indian nationals only. Rates vary for NRIs or foreign nationals.',
      'NRIs & Foreign nationals must convey proper identity and submit passport copies to booking executive.',
      'Standard Check-in time of hotels in India is generally 1:30 PM and Check-out time is 10:00 AM.'
    ],
    detailedContent: {
      overview: 'Experience ultimate devotional bliss with our Kolhapur & Pandharpur Pilgrimage Yatra from Bangalore. Visit the revered Shakti Peeth of Goddess Mahalaxmi and Chhatrapati Shahu Palace in Kolhapur, Jyotiba Temple, Goddess Tulja Bhavani in Tuljapur, Shri Swami Samarth in Akkalkot, and Lord Vitthal-Rukmini at Pandharpur.',
      significance: 'Kolhapur Mahalaxmi is one of the premier Shakti Peeths where Goddess Lakshmi resides in her glorious form. Pandharpur is the spiritual heartland of Maharashtra dedicated to Lord Vitthal, and Akkalkot is blessed by Swami Samarth Maharaj.',
      bestTimeToVisit: 'October to March is the best time for pleasant weather during temple visits and road travel.',
      placesCovered: ['Kolhapur Mahalaxmi Temple', 'Chhatrapati Shahu Palace', 'Jyotiba Temple', 'Tuljapur Tulja Bhavani Temple', 'Akkalkot Swami Samarth Temple', 'Pandharpur Vitthal & Rukmini Temple'],
      travelTips: [
        'Traditional modest attire is required for temple entries.',
        'Keep slip-on footwear handy for temple visits.',
        'Senior citizen wheelchair assistance available.'
      ],
      whyChooseUs: [
        'Comfortable AC transfers with devotional drivers',
        'Hygienic deluxe hotel stays close to temples',
        'All meals included (Breakfast, Lunch, Dinner)'
      ]
    },
    faqs: [
      {
        question: "How is Darshan arranged at Kolhapur Mahalaxmi & Pandharpur?",
        answer: "Our experienced drivers and tour guides assist you near temple counters for smooth, hassle-free Darshan at both Kolhapur Mahalaxmi and Pandharpur Vitthal Rukmini Mandir."
      },
      {
        question: "Are all meals included in the package?",
        answer: "Yes, pure vegetarian Breakfast, Lunch, and Dinner are fully included as per the itinerary."
      }
    ]
  },
  {
    id: 'puri-jagannath',
    title: 'Puri Jagannath Konark Tour Package from Bangalore – Direct Flight & Temple Darshan',
    shortTitle: 'Puri Jagannath & Konark',
    seoH1: 'Puri Jagannath Konark Tour Package from Bangalore – Direct Flight & Temple Darshan',
    category: 'pilgrimage',
    destination: 'Odisha (Puri, Konark, Bhubaneswar)',
    duration: '2N/3D',
    price: '₹31,999/-',
    numericPrice: 31999,
    minPax: 2,
    featured: true,
    image: '/puri-jagannath-konark-tour-package-from-bangalore-1.webp',
    images: [
      '/puri-jagannath-konark-tour-package-from-bangalore-1.webp',
      '/puri-jagannath-konark-tour-package-from-bangalore-2.webp',
      '/puri-jagannath-konark-tour-package-from-bangalore-3.webp'
    ],
    description: 'Sacred Odisha Pilgrimage Yatra: Visit Lord Jagannath Temple in Puri, Sakshi Gopal Temple, UNESCO World Heritage Konark Sun Temple, Dhauli Peace Pagoda, Lingaraj Temple, Kala Bhoomi Odisha Crafts Museum, and Udayagiri Jain Caves.',
    highlights: [
      'Jagannath Temple Puri (Lord Jagannath Evening Darshan)',
      'Konark Sun Temple (UNESCO World Heritage Site)',
      'Lingaraj Temple (Dedicated to Hari Hara form of Shiva & Vishnu)',
      'Puri Beach & Boyanika / Utkalika Handloom Shopping',
      'Bhubaneswar Temples, Dhauli Peace Pagoda & Udayagiri Caves'
    ],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: true,
      flights: true,
      sightseeing: true
    },
    placesBadge: '3 Days Sacred Odisha Yatra',
    placesList: [
      { name: 'Puri (Jagannath Temple & Puri Beach)' },
      { name: 'Konark (Sun Temple UNESCO Site)' },
      { name: 'Bhubaneswar (Lingaraj Temple & Dhauli Pagoda)' },
      { name: 'Udayagiri Caves & Kala Bhoomi Museum' }
    ],
    inclusions: [
      'Airfares (Both Onward and Return)',
      'Transfers and Sightseeing by A/C Coach',
      '3-star Premium Accommodation on a Twin/Double sharing basis',
      'All Meals included (Breakfast, Lunch & Dinner)',
      'Packaged drinking water (1 ltr per person per day)',
      'Professional Tourist Guide'
    ],
    exclusions: [
      'Pooja charges if any',
      'Seat selection and meals are not included in the flight journey',
      'Mineral water, Coffee/Tea, Shopping',
      'Travel Insurance, Tips, Laundry, etc.',
      'Any medical or evacuation expenses, and expenses due to natural climate'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Bangalore – Bhubaneswar – Puri',
        detail: 'Tour begins with a warm welcome at Kempegowda International Airport, Bangalore. Flight journey to Bhubaneswar Airport. Upon arrival, board AC vehicle and have breakfast. Visit Sakshi Gopal (renowned Lord Krishna temple), then proceed towards Puri Jagannath Temple. Check in to hotel, have lunch. In the evening have divine Lord Jagannath Darshan. Return to hotel for dinner and overnight stay in Puri.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 2',
        title: 'Puri – Konark – Bhubaneswar',
        detail: 'Day starts with delicious breakfast and visit to UNESCO World Heritage Konark Sun Temple. Proceed towards Dhauli Temple (Peace Pagoda). Enroute lunch, followed by shopping at Boyanika or Utkalika for authentic hand-woven Odisha Sarees and handlooms. Proceed to Bhubaneswar for dinner and overnight stay.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 3',
        title: 'Bhubaneswar Sightseeing – Bangalore Departure',
        detail: 'After breakfast and checkout, visit Lingaraj Temple (dedicated to Hari Hara form of Shiva and Vishnu). Enroute lunch and proceed to Kala Bhoomi (Odisha Crafts Museum) and Udayagiri Jain Caves (18 rock-cut caves). Transfer to Bhubaneswar airport for return flight to Bangalore with the blessings of Lord Jagannath.',
        meals: 'Breakfast, Lunch'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: 'Days 0-15', fee: '100%' },
        { days: '15 Days & Above', fee: '50%' }
      ],
      notes: [
        'Sai Samarth Tours will not refund any claims for delay or cancellation of flight, mechanical problems, strikes, bandhs, or weather changes.',
        'Flight timings are subject to availability at the time of booking.',
        'Seats in the flights will be auto assigned by respective airlines.'
      ]
    },
    remarks: [
      'All meals are provided by Sai Samarth Tours in case the flight reaches destination early morning or leaves late in the evening.',
      'The tour price mentioned for this tour is for Indian nationals only. Rates vary for NRIs or foreign nationals.',
      'NRIs & Foreign nationals must convey proper identity and submit passport copies to booking executive.',
      'Standard Check-in time of hotels in India is generally 1:30 PM and Check-out time is 10:00 AM.'
    ],
    detailedContent: {
      overview: 'Embark on a divine journey to Puri Jagannath, one of the holy Char Dhams of India. Explore the architectural marvel of Konark Sun Temple (UNESCO World Heritage Site), sacred Lingaraj Temple in Bhubaneswar, Dhauli Peace Pagoda, and traditional Odisha handlooms.',
      significance: 'Puri Jagannath is a paramount pilgrimage shrine dedicated to Lord Jagannath (Vishnu/Krishna), along with brother Balabhadra and sister Subhadra.',
      bestTimeToVisit: 'October to March offers pleasant weather for temple visits and coastal tours.',
      placesCovered: [
        'Puri Jagannath Temple',
        'Sakshi Gopal Temple',
        'Konark Sun Temple',
        'Dhauli Peace Pagoda',
        'Lingaraj Temple',
        'Kala Bhoomi Crafts Museum',
        'Udayagiri Jain Caves'
      ],
      travelTips: [
        'Leather items and mobile phones are strictly prohibited inside Puri Jagannath Temple.',
        'Dress modestly for all temple visits.',
        'Guides assist in smooth queue management.'
      ],
      whyChooseUs: [
        'Direct flight transfers from Bangalore with airport assistance',
        'Handpicked 3-star premium hotel accommodation',
        'All meals included (Breakfast, Lunch, Dinner)'
      ]
    },
    faqs: [
      {
        question: "What are the rules for entering Puri Jagannath Temple?",
        answer: "Only Indian Hindus are allowed inside the main temple. Leather items, belts, wallets, cameras, and mobiles are strictly not allowed inside."
      },
      {
        question: "Are flight tickets from Bangalore included?",
        answer: "Yes, onward and return economy airfares between Bangalore and Bhubaneswar are included."
      }
    ]
  },
  {
    id: 'kamakhya',
    slug: 'kamakhya-temple-tour-package-from-bangalore',
    title: 'Kamakhya Temple Guwahati Tour Package from Bangalore – Flight Yatra & VIP Darshan',
    shortTitle: 'Kamakhya Temple Yatra',
    seoH1: 'Kamakhya Temple Guwahati Tour Package from Bangalore – Flight Yatra & VIP Darshan',
    category: 'pilgrimage',
    destination: 'Assam (Guwahati)',
    duration: '1N/2D',
    price: '₹31,999/-',
    numericPrice: 31999,
    minPax: 2,
    featured: true,
    image: '/kamakhya-temple-guwahati-nilachal-hill.webp',
    images: [
      '/kamakhya-temple-guwahati-nilachal-hill.webp',
      '/guwahati-umananda-temple-peacock-island.webp',
      '/kamakhya-temple-tour-package-from-bangalore-2.webp'
    ],
    description: 'Sacred Assam Shakti Peeth Yatra: Direct flight from Bangalore to Guwahati, visit famous Maa Kamakhya Temple (revered Shakti Peeth), Vasistha Temple, Balaji Temple, Umananda Temple on Peacock Island in Brahmaputra River, and Navagraha Temple.',
    highlights: [
      'Maa Kamakhya Temple Darshan (Revered Shakti Peeth)',
      'Umananda Temple (Peacock Island in Brahmaputra River)',
      'Vasistha Temple & Grand Balaji Temple Visit',
      'Navagraha Temple & Assam State Museum',
      'Direct Round-Trip Flights from Bangalore'
    ],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: true,
      flights: true,
      sightseeing: true
    },
    placesBadge: '2 Days Sacred Kamakhya Yatra',
    placesList: [
      { name: 'Guwahati (Maa Kamakhya Shakti Peeth)' },
      { name: 'Peacock Island (Umananda Temple & Brahmaputra)' },
      { name: 'Vasistha Ashram & Balaji Temple' },
      { name: 'Navagraha Temple & Assam State Museum' }
    ],
    inclusions: [
      'All Meals (Breakfast, Lunch & Dinner)',
      'Airfares (Both Onward and Return)',
      'Transfers and Sightseeing by A/C Coach',
      '3-star Accommodation on a Twin/Double sharing basis for 01 night',
      'Packaged drinking water (1 ltr per person per day)',
      'Professional Tourist Guide',
      'Entry tickets as per the itinerary'
    ],
    exclusions: [
      'Seat selection and meals are not included in the flight journey',
      'Mineral water, Coffee/Tea, Shopping',
      'Travel Insurance, Tips, Laundry, etc.',
      'Any medical or evacuation expenses, and expenses due to natural climate',
      'Any service not included in the inclusions or itinerary',
      'Pooja charges if any'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Bangalore – Guwahati – Kamakhya Temple',
        detail: 'Bangalore International Airport to Guwahati airport by flight. Upon arrival in Guwahati, begin your journey by visiting the serene Vasistha Temple and the grand Balaji Temple. Enjoy lunch, then proceed to the famous Kamakhya Temple, one of the most revered Shakti Peethas. End the day with dinner and an overnight stay at the hotel in Guwahati.',
        meals: 'Lunch, Dinner'
      },
      {
        day: 'Day 2',
        title: 'Guwahati City Tour – Bangalore Departure',
        detail: 'After breakfast, check out from the hotel and visit the beautiful Umananda Temple, located on Peacock Island in the middle of the Brahmaputra River. Then visit Navagraha Temple followed by a visit to the historical Assam State Museum (if time permits). Post lunch, transfer to the Guwahati airport for your return flight to Bangalore.',
        meals: 'Breakfast, Lunch'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: 'Days 0-15', fee: '100%' },
        { days: '15 Days & Above', fee: '50%' }
      ],
      notes: [
        'Sai Samarth Tours will not refund any claims for delay or cancellation of flight, mechanical problems, strikes, bandhs, or weather changes.',
        'Flight timings are subject to availability at the time of booking.',
        'Seats in the flights will be auto assigned by respective airlines.'
      ]
    },
    remarks: [
      'All meals are provided by Sai Samarth Tours in case the flight reaches destination early morning or leaves late in the evening.',
      'The tour price mentioned for this tour is for Indian nationals only. Rates vary for NRIs or foreign nationals.',
      'NRIs & Foreign nationals must convey proper identity and submit passport copies to booking executive.',
      'Standard Check-in time of hotels in India is generally 1:30 PM and Check-out time is 10:00 AM.'
    ],
    detailedContent: {
      overview: 'Experience divine cosmic energy at Maa Kamakhya Temple in Guwahati, Assam. Situated on Nilachal Hill overlooking the mighty Brahmaputra River, this yatra includes visits to Umananda Shiva Temple on Peacock Island, Vasistha Temple, Balaji Temple, and Navagraha Temple with round-trip flights from Bangalore.',
      significance: 'Kamakhya Temple is the supreme center of Tantric Shakti worship and one of the oldest 51 Shakti Peethas where Goddess Sati\'s Yoni fell.',
      bestTimeToVisit: 'October to April is the best season for visiting Guwahati and Kamakhya Temple.',
      placesCovered: [
        'Maa Kamakhya Temple',
        'Umananda Temple (Peacock Island)',
        'Vasistha Temple',
        'Balaji Temple',
        'Navagraha Temple',
        'Assam State Museum'
      ],
      travelTips: [
        'Special VIP Pass / VIP pass entry counter assistance provided for fast Darshan.',
        'Comfortable footwear is recommended for walking up temple inclines.',
        'Ferries / motorboats operate between Guwahati bank and Peacock Island.'
      ],
      whyChooseUs: [
        'Direct flight transfers from Bangalore with airport assistance',
        'Hygienic 3-star hotel stay in Guwahati',
        'All meals included (Breakfast, Lunch, Dinner)'
      ]
    },
    faqs: [
      {
        question: "How is Darshan arranged at Kamakhya Temple?",
        answer: "We provide guidance and priest assistance near temple counters for smooth Darshan at Kamakhya Temple."
      },
      {
        question: "How do we reach Umananda Temple?",
        answer: "Umananda Temple is located on Peacock Island in the Brahmaputra River. Motorized ferry boat transfers from Guwahati river bank are arranged."
      }
    ]
  },
  {
    id: 'kamakhya-meghalaya',
    slug: 'kamakhya-with-meghalaya-tour-package-from-bangalore',
    title: 'Maa Kamakhya with Meghalaya Tour Package from Bangalore – Shillong, Cherrapunji & Dawki',
    shortTitle: 'Kamakhya with Meghalaya',
    seoH1: 'Maa Kamakhya with Meghalaya Tour Package from Bangalore – Shillong, Cherrapunji & Dawki',
    category: 'pilgrimage',
    destination: 'Assam & Meghalaya (Guwahati, Shillong, Cherrapunji, Dawki)',
    duration: '4N/5D',
    price: '₹54,999/-',
    numericPrice: 54999,
    minPax: 1,
    featured: true,
    image: '/kamakhya-with-meghalaya-tour-package-from-bangalore.webp',
    images: [
      '/kamakhya-with-meghalaya-tour-package-from-bangalore.webp',
      '/kamakhya-temple-guwahati-nilachal-hill.webp',
      '/meghalaya-cherrapunji-nohkalikai-falls.webp',
      '/guwahati-umananda-temple-peacock-island.webp',
      '/meghalaya-dawki-umngot-river-crystal-waters.webp'
    ],
    brochureImages: [
      '/kamakhya-meghalaya-brochure-1.png',
      '/kamakhya-meghalaya-brochure-2.jpg',
      '/kamakhya-meghalaya-brochure-3.jpg',
      '/kamakhya-meghalaya-brochure-4.jpg',
      '/kamakhya-meghalaya-brochure-5.png'
    ],
    description: 'All-inclusive 4 Nights / 5 Days Maa Kamakhya & Meghalaya Group Tour from Bangalore by direct flights. Sacred VIP Darshan at Maa Kamakhya Temple (revered Shakti Peeth), Umananda Peacock Island Shiva Temple on Brahmaputra River, Vasistha & Balaji Temples, Shillong Peak, Elephant Falls, Cherrapunji (Nohkalikai Falls, Seven Sisters Falls, Mawsmai Cave, Garden of Caves), crystal-clear Dawki Umngot River boat ride, and Mawlynnong (Asia’s Cleanest Village & Single Decker Living Root Bridge). Includes round-trip flights, 3-star AC accommodation, all meals buffet (AP Plan), and A/C pushback coach.',
    highlights: [
      'Economy Onwards & Return Flights from Bangalore included',
      'VIP Darshan at Sacred Maa Kamakhya Temple (Revered Shakti Peeth)',
      'Umananda Temple Boat Ride & Ferry on Mighty Brahmaputra River',
      'Cherrapunji: Nohkalikai Falls (340m), Seven Sisters Falls, Garden of Caves & Mawsmai Cave',
      'Dawki: Crystal-Clear Emerald Umngot River Boat Ride (Floating Boat Experience)',
      'Mawlynnong Village (Asia’s Cleanest Village) & Single Decker Living Root Bridge',
      'Elephant Falls, Shillong Peak & Shopping at Police Bazaar',
      '4 Nights 3-Star AC Hotel Accommodation on Twin/Double Sharing (1N Guwahati + 3N Shillong)',
      'AP Meal Plan: Unlimited Breakfast, Lunch & Dinner Buffet Included',
      'Sanitized A/C Pushback Bus / Coach & Dedicated Tour Manager Throughout'
    ],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: true,
      flights: true,
      sightseeing: true
    },
    placesBadge: '4N/5D Sacred Shakti Peeth & Meghalaya Wonders',
    placesList: [
      { name: 'Guwahati (Maa Kamakhya Shakti Peeth, Vasistha & Balaji Temples)' },
      { name: 'Peacock Island (Umananda Shiva Temple & Brahmaputra Boat Ride)' },
      { name: 'Shillong (Police Bazaar, Elephant Falls & Shillong Peak)' },
      { name: 'Cherrapunji (Nohkalikai Falls, Seven Sisters Falls & Mawsmai Cave)' },
      { name: 'Dawki (Crystal-Clear Umngot River Floating Boat Ride)' },
      { name: 'Mawlynnong (Asia’s Cleanest Village & Living Root Bridge)' }
    ],
    inclusions: [
      'Economy Onwards and Returns flights tickets (Bangalore – Guwahati – Bangalore)',
      'Tour Manager Services throughout the tour',
      'All transfers and sightseeing by Deluxe Sanitized A/C Pushback Bus',
      '3-Star Accommodation on twin/double sharing basis for 4 nights (1 Night Guwahati, 3 Nights Shillong)',
      'AP Plan – Breakfast, Lunch, Dinner unlimited buffet included',
      'VIP DARSHAN AT MAA KAMAKHYA',
      'Umananda Boat and Museum entry and ferry tickets included in the package',
      '1Ltr water bottle with Tea and Coffee in the evenings is included in the package',
      'Govt Tax of 5% over and above the Tour Cost mentioned'
    ],
    exclusions: [
      'Seat selection and meals are not included in the flight journey',
      'Any Entrance tickets to any monuments or Museums not specified in inclusions',
      'Travel insurance, tips, laundry, and personal shopping',
      'Any extra cost incurred on behalf of an individual due to illness, accident, hospitalization, or any personal emergency',
      'Any Increase in the rate of exchange leading to an increase in all land arrangements which may come into effect prior to departure',
      'Any other thing which is not mentioned in above itinerary'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Bangalore – Guwahati – Kamakhya Temple',
        detail: 'Bangalore International Airport to Guwahati airport by Flight, Upon Arrive in Guwahati and begin your journey by visiting the serene Vasistha Temple and the Grand Balaji Temple. Later hotel check In, proceed to the famous Kamakhya Temple, one of the most revered Shakti Peethas. End the day with dinner and an overnight stay at the hotel in Guwahati.',
        meals: 'Lunch, Dinner'
      },
      {
        day: 'Day 2',
        title: 'Guwahati – Shillong – 120 kms',
        detail: 'Early in the Morning visit Umananda Temple (on Peacock Island) — accessible by a short boat ride on the Brahmaputra River. Visit Navagraha Temple is an ancient temple located at Chitrachal Hills in the city of Guwahati. on the way have lunch & proceed to Shillong. Check in to the hotel, freshen up In the evening, followed by local market shopping at Police Bazaar (if time permits). Dinner & overnight stay in Shillong.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 3',
        title: 'Shillong to Cherrapunji – 60 kms',
        detail: 'After breakfast, drive towards Cherrapunji, known for its lush greenery and waterfalls. Visit garden of caves, Mawsmai Cave, Seven Sisters Falls – Seven Sisters Falls (Nohsngithiang Falls) in Meghalaya known for its seven-segmented cascade representing the Northeast states, and Eco Park. Visit Nohkalikai Falls is India\'s tallest plunge waterfall, dropping 340 meters (1,115 ft) near Cherrapunji, Meghalaya, known for its striking turquoise pool fed by rainwater. Return to Shillong by evening. Dinner & overnight stay in Shillong.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 4',
        title: 'Shillong – Dawki – Mawlynnong – 100 kms',
        detail: 'After breakfast, drive towards Dawki – where you can experience a breathtaking boat ride on the crystal-clear Umngot River – The Umngot River, also called the Dawki River, flows through Dawki in Meghalaya, India, famous for its exceptionally clear, emerald green water that makes boats seem to float on air, acting as a natural border, and visit Mawlynnong, acclaimed as Asia’s Cleanest Village. visit single decker living root bridge before driving back to Shillong by evening. Dinner & overnight stay in Shillong.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 5',
        title: 'Shillong – Guwahati – Bangalore',
        detail: 'After breakfast, check out the hotel and proceed to visit Elephant Falls and Shillong Peak for panoramic views of the hill city, later proceed to Guwahati airport for return journey with the sweet memories of the trip....',
        meals: 'Breakfast, Lunch'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: '0 – 15 days', fee: '100% cancellation fee applicable on Net tour price' },
        { days: 'More than 15 days', fee: '50% cancellation fee applicable on Net tour price' }
      ],
      notes: [
        'Sai Samarth Tours will not be responsible for, or liable to refund claims arising from, flight delays or cancellations, mechanical issues, strikes/bandhs, or changes in weather conditions.',
        'Payment terms: Package above ₹50,000 – ₹50,000 registration amount per person at booking; balance due 45 days before departure.',
        'Last-minute bookings (received within 45 days of departure) – full payment at the time of booking.',
        'All modes of payment are accepted (online and offline).',
        'Seats in the flights will be auto-assigned by respective airlines.'
      ]
    },
    remarks: [
      'All meals are provided by Sai Samarth Tours under AP Plan (unlimited buffet: Breakfast, Lunch, Dinner).',
      '1Ltr water bottle with Tea and Coffee in the evenings is included in the package.',
      'Govt Tax of 5% over and above the tour cost is included.',
      'The tour price mentioned for this tour is for Indian nationals only. Rates vary for NRIs or foreign nationals.',
      'NRIs & Foreign nationals must convey proper identity and submit passport copies to booking executive.',
      'Standard Check-in time of hotels in India is generally 1:30 PM and Check-out time is 10:00 AM.'
    ],
    detailedContent: {
      overview: 'Embark on a sacred and breathtaking 5-day journey from Bangalore combining divine cosmic blessings at Maa Kamakhya Temple with the wondrous natural beauty of Meghalaya. Marvel at Nilachal Hill, cross the Brahmaputra River to Peacock Island’s Umananda Temple, gaze upon Nohkalikai Falls and Seven Sisters Falls in Cherrapunji, glide across the crystal-clear emerald waters of the Dawki Umngot River, and walk across the living root bridges in Mawlynnong.',
      significance: 'Kamakhya Temple is the supreme center of Tantric Shakti worship and one of the oldest 51 Shakti Peethas where Goddess Sati\'s Yoni fell. Meghalaya, known as the "Abode of Clouds", is home to living root bridges, cleanest villages in Asia, and natural border rivers with transparent waters.',
      bestTimeToVisit: 'October to May is the most ideal season for visiting Guwahati, Shillong, Cherrapunji, and Dawki with crystal clear river visibility and pleasant weather.',
      placesCovered: [
        'Maa Kamakhya Temple (VIP Darshan)',
        'Umananda Temple (Peacock Island on Brahmaputra River)',
        'Vasistha Temple & Grand Balaji Temple',
        'Navagraha Temple on Chitrachal Hills',
        'Police Bazaar Shillong',
        'Cherrapunji (Nohkalikai Falls & Seven Sisters Falls)',
        'Mawsmai Cave, Garden of Caves & Eco Park',
        'Dawki Umngot River (Crystal Clear Boat Ride)',
        'Mawlynnong (Asia’s Cleanest Village & Single Decker Living Root Bridge)',
        'Elephant Falls & Shillong Peak'
      ],
      travelTips: [
        'VIP Darshan at Maa Kamakhya Temple is included in this package for comfortable, queue-free entry.',
        'Pack comfortable walking shoes with grip for cave exploration and living root bridge paths in Meghalaya.',
        'Carry a light warm jacket or sweater as Shillong and Cherrapunji evenings can be cool.',
        'Dawki Umngot River offers peak glass-clear water visibility during winter and early spring months.'
      ],
      whyChooseUs: [
        'Round-trip direct flights from Bangalore with airport coordination',
        'AP Plan: Unlimited Breakfast, Lunch, and Dinner buffet included with evening tea/coffee',
        'Dedicated Tour Coordinator / Manager traveling with the group throughout',
        'Comfortable 3-star AC hotel stays and sanitized A/C pushback coach'
      ]
    },
    faqs: [
      {
        question: "What is included in the Maa Kamakhya with Meghalaya tour package from Bangalore?",
        answer: "The package is all-inclusive at ₹54,999/-: round-trip direct flights from Bangalore, 4 nights 3-star AC hotel stay (1N Guwahati + 3N Shillong), AP Plan (unlimited buffet Breakfast, Lunch, Dinner, 1L packaged drinking water & evening tea/coffee), VIP Darshan at Maa Kamakhya Temple, Umananda boat & ferry tickets, Dawki Umngot river crystal-clear boat ride, Cherrapunji waterfalls and caves tour, Mawlynnong living root bridge, sanitized A/C pushback bus, and a dedicated Tour Coordinator."
      },
      {
        question: "How is Darshan arranged at Maa Kamakhya Temple?",
        answer: "VIP Darshan is included in our package. Our dedicated tour coordinator arranges VIP entry tickets and priest assistance so pilgrims avoid long general queues and enjoy peaceful, divine darshan."
      },
      {
        question: "Is the Dawki River crystal-clear boat ride included?",
        answer: "Yes! A breathtaking boat ride on the crystal-clear emerald-green Umngot River in Dawki, where wooden boats appear to float on air, is completely included in the itinerary."
      },
      {
        question: "What is the payment and cancellation policy?",
        answer: "For this ₹54,999/- package, a registration amount of ₹50,000 per person is required at booking, with the balance due 45 days before departure (full payment if booking within 45 days). Cancellations 0–15 days before departure incur a 100% cancellation fee; cancellations more than 15 days before departure incur a 50% fee."
      }
    ]
  },
  {
    id: 'kashi-ayodhya-prayagraj',
    title: 'Kashi Ayodhya Prayagraj Tour Package from Bangalore – Direct Flight & Ganga Aarti',
    shortTitle: 'Kashi Ayodhya Prayagraj',
    seoH1: 'Kashi Ayodhya Prayagraj Tour Package from Bangalore – Direct Flight & Ganga Aarti',
    category: 'pilgrimage',
    destination: 'Bihar & Uttar Pradesh (Bodhgaya, Varanasi, Prayagraj, Ayodhya)',
    duration: '4N/5D',
    price: '₹41,999/-',
    numericPrice: 41999,
    minPax: 2,
    featured: true,
    image: '/kashi-ayodhya-prayagraj-bodhgaya-tour-package-from-bangalore-1.webp',
    images: [
      '/kashi-ayodhya-prayagraj-bodhgaya-tour-package-from-bangalore-1.webp',
      '/kashi-ayodhya-prayagraj-bodhgaya-tour-package-from-bangalore-2.webp',
      '/kashi-ayodhya-prayagraj-bodhgaya-tour-package-from-bangalore-3.webp'
    ],
    description: 'Sacred Kashi, Ayodhya, Prayagraj & Gaya Dham Pilgrimage Yatra: Visit Vishnupad Temple (Gaya Pind Daan & Shradh), Bodhi Tree & Mahabodhi Temple in Gaya Bihar; Kashi Vishwanath VIP Darshan, Annapurna Temple, Vishalakshi Temple & Evening Ganga Aarti boat ride in Kashi (Varanasi); Triveni Sangam holy dip & Asthi Visarjan / Boat Pooja in Prayagraj (Allahabad); and Shri Ram Janmabhoomi Mandir, Hanuman Garhi, Kanak Bhawan, Ram Darbar & Saryu River in Ayodhya.',
    highlights: [
      'Gaya Dham: Vishnupad Temple, Bodhi Tree, Mahabodhi Temple & Gaya Pind Daan / Shradh',
      'Kashi (Varanasi): Kashi Vishwanath VIP Darshan & Evening Ganga Aarti Boat Ride',
      'Prayagraj (Allahabad): Triveni Sangam Holy Dip, Asthi Visarjan & Boat Pooja',
      'Ayodhya: Shri Ram Janmabhoomi Mandir, Hanuman Garhi, Kanak Bhawan & Saryu Aarti',
      'Direct Bangalore Round-Trip Flights via Patna/Ranchi & Lucknow | Verified AC Stays'
    ],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: true,
      flights: true,
      sightseeing: true
    },
    placesBadge: '5 Days Bodhgaya, Kashi, Prayagraj & Ayodhya Yatra',
    placesList: [
      { name: 'Bodhgaya (Mahabodhi Temple, Bodhi Tree & Vishnupad Temple)' },
      { name: 'Varanasi (Kashi Vishwanath VIP Darshan, Ghats & Ganga Aarti)' },
      { name: 'Prayagraj (Triveni Sangam Boat Pooja & Bada Hanuman Mandir)' },
      { name: 'Ayodhya (Ram Janmabhoomi, Hanuman Garhi & Sarayu River)' }
    ],
    inclusions: [
      'To and from economy class air travel for Bangalore-to-Bangalore tour guests (Airfare, Airport taxes & Visa Fees)',
      'Baggage Allowance as per airline policy',
      'Tour Manager Services throughout the tour',
      'Entrance fees of all sightseeing places visited from inside',
      'All Meals (Breakfast, Lunch & Dinner)',
      'Transfers and sightseeing by A/C coach',
      'Accommodation on Twin/Double sharing basis for 04 nights',
      'Private boat ride for Evening Ganga Aarti & Sangam Pooja',
      'Govt Tax of 5% over and above the Tour Cost mentioned'
    ],
    exclusions: [
      'Seat selection and meals are not included in the flight journey',
      'Visa fees, Airport taxes, Govt taxes, Fuel Surcharges & new Govt tax applicability',
      'Up gradation in Airline class or hotel room category',
      'Cost of Air ticket deviation charges',
      'Increase in rate of exchange leading to land arrangement cost increase prior to departure',
      'Cost of pre or post tour hotel accommodation',
      'Extra expenses (route change, airline change, date change, accommodation) due to force majeure',
      'Porterage, laundry, telephone, shopping, alcoholic beverages & personal food/drinks',
      'Individual medical, accident, hospitalization, or personal emergency costs',
      'Anything not explicitly mentioned in the Inclusions column'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Patna / Ranchi – Bodhgaya (200 Kms / 4 Hours)',
        detail: 'Meet and greet at Bangalore International Airport with tour agency. Proceed to board the flight to Patna/Ranchi. Upon arrival, board the vehicle to Bodhgaya, with an en route lunch. Places to visit in Bodhgaya: Lord Buddha Temple (Mahabodhi Temple), Bodhi Tree, and Great Buddha Statue. Check in at the hotel and have dinner. Overnight stay at a hotel in Bodhgaya.',
        meals: 'Lunch, Dinner'
      },
      {
        day: 'Day 2',
        title: 'Bodhgaya – Varanasi (270 Kms / 6 Hours)',
        detail: 'Visit the Vishnupad Temple (sacred among Hindus and dedicated to Lord Vishnu, housing the holy footprints of Lord Vishnu). Return to the hotel for breakfast. Checkout and proceed to Varanasi with an en route lunch. Check in at the hotel and have dinner. Overnight stay at a hotel in Varanasi.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 3',
        title: 'Varanasi (Kashi Vishwanath VIP Darshan & Ganga Aarti)',
        detail: 'Early in the morning (5:30 AM), proceed to Ganga Ghat for a holy Ganga bath. See all the Ganga Ghats through a boat ride. Visit the most religious temples: Kashi Vishwanath Temple (VIP Darshan), Annapurna Temple, Vishalakshi Temple, and Kalabhairava Temple. Return to the hotel for afternoon lunch and rest for a while. In the afternoon, proceed to visit Sankat Mochan (Hanuman Temple) and Durga Devi Temple. In the evening, prepare for one of the most memorable moments of your life: enjoy Ganga Aarti at River Ganga (option to experience the Ganga Aarti by boat). Return to the hotel for dinner. Overnight stay at a hotel in Varanasi.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 4',
        title: 'Varanasi – Prayagraj – Ayodhya (260 Kms / 3 Hours)',
        detail: 'After breakfast, proceed to Prayagraj. Visit Triveni Sangam (meeting point of the three rivers - Ganga, Yamuna & Saraswati) overlooked by the eastern ramparts of the fort. Observe the point where the brown Ganges meets the greenish Yamuna and perform Pooja by traveling in a boat. Visit Bada Hanuman Temple and Alopi Devi Shakti Peeth. Proceed to Ayodhya. Enjoy dinner and overnight stay at a hotel in Ayodhya.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 5',
        title: 'Ayodhya – Lucknow (135 Kms / 3.5 Hours) – Bangalore Departure',
        detail: 'After breakfast, check out and proceed for sightseeing in Ayodhya. Visit notable sites in Ayodhya, believed to be the birthplace of Lord Rama: Ram Janmabhoomi, Hanuman Garhi, Rama Darbar Mandir, and Sarayu River. Have lunch. Drive to Lucknow. Fly from Lucknow to Bangalore, carrying sweet memories of the tour.',
        meals: 'Breakfast, Lunch'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: 'Days 0-15', fee: '100%' },
        { days: '15 Days & Above', fee: '50%' }
      ],
      notes: [
        'Sai Samarth Tours will not refund any claims for delay or cancellation of flight, mechanical problems, strikes, bandhs, or weather changes.',
        'Flight timings are subject to availability at the time of booking.',
        'Seats in the flights will be auto assigned by respective airlines.'
      ]
    },
    remarks: [
      'All meals are provided by Sai Samarth Tours in case the flight reaches destination early morning or leaves late in the evening.',
      'The tour price mentioned for this tour is for Indian nationals only. Rates vary for NRIs or foreign nationals.',
      'NRIs & Foreign nationals must convey proper identity and submit passport copies to booking executive.',
      'Standard Check-in time of hotels in India is generally 1:30 PM and Check-out time is 10:00 AM.'
    ],
    detailedContent: {
      overview: 'Embark on a sacred 4N/5D pilgrimage covering Gaya Dham (Bodhgaya), Kashi (Varanasi), Prayagraj (Allahabad), and Ayodhya. Experience the divine Mahabodhi Temple, Bodhi Tree, and Vishnupad Temple in Gaya (renowned for Gaya Pind Daan, Gaya Shradh, and Pinda Pradanam), VIP Darshan at Kashi Vishwanath with Ganga boat ride & Evening Aarti, holy dip & Asthi Visarjan / Boat Pooja at Triveni Sangam in Prayagraj, and darshan of Ram Lalla at Shri Ram Janmabhoomi Mandir, Hanuman Garhi, Kanak Bhawan, and Saryu River in Ayodhya.',
      significance: 'This grand Kashi Ayodhya Yatra connects Gaya Tirth (enlightenment land of Lord Buddha & holy footprint of Lord Vishnu at Vishnupad Gaya), Kashi (Lord Shiva\'s Moksha Puri), Prayagraj (Tirthraj Triveni Sangam confluence of holy rivers), and Ayodhya (sacred birthplace of Lord Rama and Ayodhya Kand of the Ramayana).',
      bestTimeToVisit: 'October to March offers pleasant weather for temple visits, river ghat walks, Gaya Pind Daan rituals, and boat rides.',
      placesCovered: [
        'Mahabodhi Temple, Bodhi Tree & Great Buddha Statue (Bodhgaya / Gaya Bihar)',
        'Vishnupad Temple, Sita Kund & Phalgu River (Gaya Dham)',
        'Kashi Vishwanath Temple (VIP Darshan), Annapurna & Vishalakshi Temple',
        'Ganga Ghat Bath, Boat Ride & Evening Ganga Aarti (Varanasi / Kashi UP)',
        'Sankat Mochan & Durga Devi Temple (Varanasi)',
        'Triveni Sangam Boat Pooja, Asthi Visarjan, Bada Hanuman & Alopi Devi (Prayagraj)',
        'Shri Ram Janmabhoomi, Hanuman Garhi, Kanak Bhawan, Ram Darbar & Saryu River (Ayodhya)'
      ],
      travelTips: [
        'Mobile phones and electronic items are restricted inside Shri Ram Janmabhoomi & Kashi Vishwanath inner sanctums.',
        'Wear comfortable slip-on footwear for walking along ghats and temple corridors.',
        'Boating at Triveni Sangam and Dashashwamedh Ghat is arranged with safety lifejackets.'
      ],
      whyChooseUs: [
        'Round-trip flight transfers from Bangalore with dedicated tour manager',
        'Hygienic 3-star deluxe hotel stays in Bodhgaya, Varanasi & Ayodhya',
        'All meals included (Breakfast, Lunch, Dinner)'
      ]
    },
    faqs: [
      {
        question: "How is Darshan arranged at Kashi Vishwanath & Shri Ram Janmabhoomi?",
        answer: "Our team assists with queue management and pre-booking slots for smooth Darshan at both Kashi Vishwanath Corridor and Shri Ram Janmabhoomi Mandir."
      },
      {
        question: "What places are visited in Bodhgaya?",
        answer: "In Bodhgaya, you will visit the Lord Buddha Temple (Mahabodhi Temple), the sacred Bodhi Tree, the Great Buddha Statue, and the sacred Vishnupad Temple."
      },
      {
        question: "Is the Ganga Aarti boat ride and Sangam boat Pooja included?",
        answer: "Yes! Private boat ride to view the Evening Ganga Aarti in Varanasi and boat ride at Triveni Sangam in Prayagraj are included in the package."
      }
    ]
  },
  {
    id: 'kashi-ayodhya',
    title: 'Kashi with Ayodhya Tour Package from Bangalore – Ram Mandir & Kashi Vishwanath Flight Yatra',
    shortTitle: 'Kashi with Ayodhya Yatra',
    seoH1: 'Kashi with Ayodhya Tour Package from Bangalore – Ram Mandir & Kashi Vishwanath Flight Yatra',
    category: 'pilgrimage',
    destination: 'Uttar Pradesh (Varanasi & Ayodhya)',
    duration: '2N/3D',
    price: '₹32,999/-',
    numericPrice: 32999,
    minPax: 2,
    featured: true,
    image: '/kashi-ayodhya-tour-package-from-bangalore-1.webp',
    images: [
      '/kashi-ayodhya-tour-package-from-bangalore-1.webp',
      '/kashi-ayodhya-tour-package-from-bangalore-2.webp',
      '/kashi-ayodhya-tour-package-from-bangalore-3.webp'
    ],
    description: 'Focused Sacred Pilgrimage: Visit Kashi Vishwanath Temple Corridor, Annapurna Temple, Evening Ganga Aarti boat ride in Varanasi, Sarnath Stupa, and divine Ram Lalla Darshan at Shri Ram Janmabhoomi Mandir & Hanuman Garhi in Ayodhya.',
    highlights: [
      'Kashi Vishwanath Corridor & Annapurna Temple Darshan',
      'Dashashwamedh Ghat Evening Ganga Aarti Private Boat Ride',
      'Shri Ram Janmabhoomi Temple & Hanuman Garhi (Ayodhya)',
      'Sarnath Buddhist Heritage & Banarasi Silk Weaving Visit',
      'Direct Round-Trip Flights from Bangalore'
    ],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: true,
      flights: true,
      sightseeing: true
    },
    placesBadge: '3 Days Sacred Kashi & Ayodhya Yatra',
    placesList: [
      { name: 'Varanasi (Kashi Vishwanath Corridor & Evening Ganga Aarti)' },
      { name: 'Sarnath (Dhamek Stupa & Buddha Temple)' },
      { name: 'Ayodhya (Shri Ram Janmabhoomi & Hanuman Garhi)' },
      { name: 'Ram Ki Paidi & Saryu River Ghats' }
    ],
    inclusions: [
      'To and from economy class air travel for Bangalore-to-Bangalore tour guests (Airfare, Airport taxes & Visa Fees)',
      'Baggage Allowance as per airline policy',
      'Tour Manager Services throughout the tour',
      'Entrance fees of all sightseeing places visited from inside',
      'All Meals (Breakfast, Lunch & Dinner)',
      'Transfers and sightseeing by A/C coach',
      'Accommodation on Twin/Double sharing basis for 02 nights',
      'Private boat ride for Evening Ganga Aarti in Varanasi',
      'Govt Tax of 5% over and above the Tour Cost mentioned'
    ],
    exclusions: [
      'Seat selection and meals are not included in the flight journey',
      'Visa fees, Airport taxes, Govt taxes, Fuel Surcharges & new Govt tax applicability',
      'Up gradation in Airline class or hotel room category',
      'Cost of Air ticket deviation charges',
      'Increase in rate of exchange leading to land arrangement cost increase prior to departure',
      'Cost of pre or post tour hotel accommodation',
      'Extra expenses (route change, airline change, date change, accommodation) due to force majeure',
      'Porterage, laundry, telephone, shopping, alcoholic beverages & personal food/drinks',
      'Individual medical, accident, hospitalization, or personal emergency costs',
      'Anything not explicitly mentioned in the Inclusions column'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Bangalore – Lucknow – Ayodhya',
        detail: 'Departure from Bangalore International Airport to Lucknow airport by flight. Board vehicle and proceed towards Ayodhya, check in to the hotel and proceed to cover the sightseeing of Ayodhya city (birthplace of Lord Rama). Visit Ram Janmabhoomi, Hanuman Garhi, Ram Darbar Mandir (depicting Lord Sri Ram, Goddess Sita, Hanuman Ji, and Lord Lakshman, symbolizing the bond between family), Sarayu River, etc. Return back to hotel for overnight stay in Ayodhya.',
        meals: 'Breakfast, Lunch & Dinner'
      },
      {
        day: 'Day 2',
        title: 'Varanasi – Ayodhya',
        detail: 'After breakfast, check out of the hotel and proceed towards Varanasi. Check-in to the hotel, fresh up, have lunch and in the evening get ready to experience one of the most memorable moments of your life at River Ganga. Enjoy Ganga Aarti (by boat). Return back to hotel for dinner & overnight stay at hotel in Varanasi.',
        meals: 'Breakfast, Lunch & Dinner'
      },
      {
        day: 'Day 3',
        title: 'Varanasi – Bangalore',
        detail: 'Early morning proceed to visit the most religious Kashi Vishwanath Temple (VIP Darshan), Annapurna Temple, Vishalakshi Temple, and Kalabhairava Temple. Return back to the hotel and have lunch, then check out and proceed towards Sarnath (where Gautama Buddha first taught the Dharma, & where the Buddhist Sangha came into existence through the enlightenment of Kondanna). Transfer to Varanasi airport for your return journey to Bangalore by flight with sweet memories of the tour.',
        meals: 'Breakfast, Lunch'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: 'Days 0-15', fee: '100%' },
        { days: '15 Days & Above', fee: '50%' }
      ],
      notes: [
        'Sai Samarth Tours will not refund any claims for delay or cancellation of flight, mechanical problems, strikes, bandhs, or weather changes.',
        'Flight timings are subject to availability at the time of booking.',
        'Seats in the flights will be auto assigned by respective airlines.'
      ]
    },
    remarks: [
      'All meals are provided by Sai Samarth Tours in case the flight reaches destination early morning or leaves late in the evening.',
      'The tour price mentioned for this tour is for Indian nationals only. Rates vary for NRIs or foreign nationals.',
      'NRIs & Foreign nationals must convey proper identity and submit passport copies to booking executive.',
      'Standard Check-in time of hotels in India is generally 1:30 PM and Check-out time is 10:00 AM.'
    ],
    detailedContent: {
      overview: 'Experience a focused 3-day spiritual pilgrimage covering Kashi Vishwanath Corridor in Varanasi and Shri Ram Janmabhoomi Mandir in Ayodhya. Marvel at the grand Evening Ganga Aarti from a private boat, explore ancient Sarnath, and receive blessings from Lord Shiva and Lord Rama.',
      significance: 'Varanasi is the timeless abode of Mahadev Kashi Vishwanath, while Ayodhya is the divine Janmabhoomi of Lord Shri Ram.',
      bestTimeToVisit: 'October to March offers pleasant weather for temple visits and river ghat walks.',
      placesCovered: [
        'Kashi Vishwanath Corridor & Annapurna Temple',
        'Dashashwamedh Ghat Evening Ganga Aarti (Private Boat)',
        'Sarnath Dhamek Stupa & Buddha Temple',
        'Shri Ram Janmabhoomi Mandir & Hanuman Garhi (Ayodhya)',
        'Kanak Bhawan & Saryu River Ghats'
      ],
      travelTips: [
        'Mobiles and cameras are restricted inside Shri Ram Janmabhoomi inner sanctum.',
        'Wear comfortable slip-on footwear for walking along ghats.',
        'Boating at Dashashwamedh Ghat is equipped with lifejackets.'
      ],
      whyChooseUs: [
        'Direct round-trip flights from Bangalore with seamless transfers',
        'Hygienic 3-star deluxe hotel accommodation',
        'All meals included (Breakfast, Lunch, Dinner)'
      ]
    },
    faqs: [
      {
        question: "How is Darshan arranged at Kashi Vishwanath & Shri Ram Janmabhoomi?",
        answer: "We assist with queue management and pre-booking slots for smooth Darshan at both Kashi Vishwanath Corridor and Shri Ram Janmabhoomi Mandir."
      },
      {
        question: "Is the Ganga Aarti boat ride included?",
        answer: "Yes! A private boat ride to view the world-famous Evening Ganga Aarti at Dashashwamedh Ghat is included."
      }
    ]
  },
  {
    id: 'indore-ujjain',
    title: 'Ujjain Omkareshwar Mahakaleshwar Tour Package from Bangalore – Bhasma Aarti & Flight',
    shortTitle: 'Ujjain & Omkareshwar',
    seoH1: 'Ujjain Omkareshwar Mahakaleshwar Tour Package from Bangalore – Bhasma Aarti & Flight',
    category: 'pilgrimage',
    destination: 'Madhya Pradesh (Indore, Ujjain, Omkareshwar)',
    duration: '2N/3D',
    price: '₹32,999/-',
    numericPrice: 32999,
    minPax: 2,
    featured: true,
    image: '/indore-ujjain-omkareshwar-tour-package-from-bangalore-1.webp',
    images: [
      '/indore-ujjain-omkareshwar-tour-package-from-bangalore-1.webp',
      '/indore-ujjain-omkareshwar-tour-package-from-bangalore-2.webp',
      '/indore-ujjain-omkareshwar-tour-package-from-bangalore-3.webp'
    ],
    description: 'Sacred 2 Jyotirlingas Pilgrimage Yatra: Visit Mahakaleshwar Jyotirlinga (3rd Jyotirlinga) with Mahakal Corridor in Ujjain, Omkareshwara Jyotirlinga (4th Jyotirlinga) & Mamaleshwara on the Narmada river, Pitreshwar Hanuman Mandir, Khajrana Ganesh, Sandipani Ashram, and Gadh Kalika in Indore.',
    highlights: [
      'Shri Mahakaleshwar Jyotirlinga (3rd Jyotirlinga) & VIP Darshan',
      'Shri Omkareshwara Jyotirlinga (4th Jyotirlinga) & Mamaleshwara',
      'Mahakal Lok Corridor (900m long with 200 Shiva idols)',
      'Pitreshwar Hanuman Mandir (Tallest Sitting Hanuman Statue)',
      'Khajrana Ganesh Temple & Sandipani Mahamuni Ashram'
    ],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: true,
      flights: true,
      sightseeing: true
    },
    placesBadge: '3 Days 2 Jyotirlingas Yatra',
    placesList: [
      { name: 'Ujjain (Mahakaleshwar & Mahakal Corridor)' },
      { name: 'Indore (Pitreshwar Hanuman & Khajrana Ganesh)' },
      { name: 'Omkareshwar (Omkareshwara & Mamaleshwara)' },
      { name: 'Sandipani Ashram & Gadh Kalika Mandir' }
    ],
    inclusions: [
      'Air fares (Both Onward & Return)',
      'Transfers and sightseeing\'s by A/C coach',
      'Accommodation on Twin/Double sharing basis for 02 nights',
      'All meals (Breakfast, Lunch and Dinner)',
      'Professional tourist Guide',
      'VIP Darshan in Mahakaleshwar and Omkareshwar temples'
    ],
    exclusions: [
      'Mineral water, Coffee / Tea, Shopping',
      'Travel Insurance / Tips, Laundry etc.',
      'Any medical, evacuation expenses & expenses occur due to natural climate',
      'Services which are not in the INCLUSIONS'
    ],
    sampleItinerary: [
      {
        day: 'DAY 1',
        title: 'Indore – Ujjain (Arrival & Sightseeing)',
        detail: 'On arrival meet & assistance at Indore airport. Board the vehicle and proceed towards Ujjain. Check in to hotel, fresh up and transfer to sightseeing: visit Sandipani Mahamuni Ashram (where Lord Krishna was educated with Balarama and Sudhama by Maharishi Sandipani), Gadh Kalika Mandir, Mangla Mandir (Mars), and Sri Kalabhairava temple. In the evening visit Mahakal Corridor (measuring over 900m long built around Rudrasagar Lake with 200 Shiva idols). Return back to hotel, dinner and overnight stay at Ujjain.',
        meals: 'Lunch, Dinner'
      },
      {
        day: 'DAY 2',
        title: 'Ujjain – Indore (Mahakaaleshwar & Indore Shrines)',
        detail: 'Early in the morning proceed to visit famous Mahakaaleshwar Temple (3rd Jyotirlinga), Bada Ganesh Mandir, and Har Siddhi Mata temple. Return to hotel, have breakfast, check out and proceed towards Indore. Visit Pitreshwar Hanuman Mandir (Pitreshwar Hanuman Dham in Indore is famous for the tallest statue of Sitting Hanuman Ji in the country on Pitra Parvat). Check in to hotel, have lunch, relax, and in the evening visit famous Khajrana Ganesh Temple (built by Maharani Ahilyabai Holkar of the Holkar Dynasty). Return to hotel, dinner and overnight stay at Indore.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'DAY 3',
        title: 'Indore – Omkareshwar – Bangalore Departure',
        detail: 'After breakfast check out and proceed towards Omkareshwar. Visit Omkareshwara Jyotirlinga temple (4th Jyotirlinga) and Mamaleshwara Temple situated on the banks of Narmada river. Return to Indore airport for your return journey to Bangalore carrying sweet memories of the tour.',
        meals: 'Breakfast, Lunch'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: 'Days 0-15', fee: '100%' },
        { days: '15 Days & Above', fee: '50%' }
      ],
      notes: [
        'Sai Samarth Tours will not refund any claims for delay or cancellation of flight, mechanical problems, strikes, bandhs, or weather changes.',
        'Flight timings are subject to availability at the time of booking.',
        'Seats in the flights will be auto assigned by respective airlines.'
      ]
    },
    remarks: [
      'All meals are provided by Sai Samarth Tours in case the flight reaches destination early morning or leaves late in the evening.',
      'The tour price mentioned for this tour is for Indian nationals only. Rates vary for NRIs or foreign nationals.',
      'NRIs & Foreign nationals must convey proper identity and submit passport copies to booking executive.',
      'Standard Check-in time of hotels in India is generally 1:30 PM and Check-out time is 10:00 AM.'
    ]
  },
  {
    id: 'vaishnodevi',
    title: 'Vaishno Devi & Golden Temple Tour Package from Bangalore – Flight & Yatra Pass',
    shortTitle: 'Vaishno Devi & Golden Temple',
    seoH1: 'Vaishno Devi & Golden Temple Tour Package from Bangalore – Flight & Yatra Pass',
    category: 'pilgrimage',
    destination: 'Katra, Jammu & Amritsar',
    duration: '3N/4D',
    price: '₹37,999/-',
    numericPrice: 37999,
    minPax: 2,
    featured: true,
    image: '/mata-vaishnodevi-golden-temple-tour-package-from-bangalore-1.webp',
    images: [
      '/mata-vaishnodevi-golden-temple-tour-package-from-bangalore-1.webp',
      '/mata-vaishnodevi-golden-temple-tour-package-from-bangalore-2.webp',
      '/mata-vaishnodevi-golden-temple-tour-package-from-bangalore-3.webp'
    ],
    description: 'Sacred Pilgrimage Yatra: Ascend to Mata Vaishnodevi Temple in Katra, Bhairo Baba Temple via ropeway, Raghunath Ji Temple in Jammu, Golden Temple & Jallianwala Bagh in Amritsar, and Wagah Border Retreat Ceremony.',
    highlights: [
      'Famous Mata Vaishnodevi Holy Shrine Darshan (Katra)',
      'Bhairo Baba Temple & Day-time Ropeway View',
      'Golden Temple (Harmandir Sahib) & Jallianwala Bagh (Amritsar)',
      'India-Pakistan Wagah Border Retreat Ceremony',
      'Raghunath Ji Temple Visit in Jammu'
    ],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: true,
      flights: true,
      sightseeing: true
    },
    placesBadge: '4 Days Katra & Amritsar Yatra',
    placesList: [
      { name: 'Katra (Mata Vaishnodevi & Bhairo Baba)' },
      { name: 'Jammu (Raghunath Ji Temple)' },
      { name: 'Amritsar (Golden Temple & Jallianwala Bagh)' },
      { name: 'Wagah Border (Sunset Retreat Ceremony)' }
    ],
    inclusions: [
      'Airfares (Both Onward and Return)',
      'Transfers and Sightseeing by A/C Coach',
      '3-star premium accommodation on a twin/double sharing basis',
      'Packaged drinking water (1 ltr per person per day)',
      'Professional Tourist Guide',
      'Entry tickets as per the itinerary',
      'Bairo baba rope way tickets (Bhawan - Bhairav Nath)',
      'All Meals (Dinner, Breakfast and Lunch)'
    ],
    exclusions: [
      'Seat selection and meals are not included in the flight journey',
      'Mineral water, Coffee/Tea, Shopping',
      'Travel Insurance, Tips, Laundry, etc.',
      'Any medical or evacuation expenses, and expenses due to natural climate',
      'Any service not included in the inclusions or itinerary',
      'Pooja charges if any',
      'Helicopter service, Horse, Palki is not included in the Package'
    ],
    sampleItinerary: [
      {
        day: 'DAY 1',
        title: 'Bangalore – Amritsar – Katra',
        detail: 'On arrival at Sri Guru Ram Dass Jee International Airport, Amritsar. Board vehicle and proceed towards Katra (260Km / 5Hr), enroute visit Raghunath Ji Temple in Jammu. Proceed to Katra, check in to hotel, dinner and overnight stay at Katra.',
        meals: 'Dinner'
      },
      {
        day: 'DAY 2',
        title: 'Katra – Mata Vaishnodevi Darshan',
        detail: 'After breakfast, proceed towards famous Mata Vaishnodevi Temple (combined energies of Kali, Lakshmi, and Saraswati). Options available for trek: Doli, horse ride, and helicopter (@customer own cost). Visit Bhairo Baba Temple (2km upward trek or day-time ropeway option). Dinner and overnight stay at Katra.',
        meals: 'Breakfast, Dinner'
      },
      {
        day: 'DAY 3',
        title: 'Katra – Jammu – Amritsar (Wagah Border & Golden Temple)',
        detail: 'After breakfast, proceed towards Amritsar with midway lunch. Visit India-Pakistan Wagah Border and watch the famous retreat ceremony performed every evening before sunset. Proceed to Amritsar, visit Golden Temple, dinner and overnight stay at Amritsar.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'DAY 4',
        title: 'Amritsar Sightseeing – Bangalore Departure',
        detail: 'After breakfast, visit Golden Temple and Jallianwala Bagh. Free time for shopping, then proceed to Amritsar airport and depart towards Bangalore with sweet memories of the tour.',
        meals: 'Breakfast'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: 'Days 0-15', fee: '100%' },
        { days: '15 Days & Above', fee: '50%' }
      ],
      notes: [
        'Important Note: Kindly carry POST-PAID SIM CARD for your travel, as pre-paid SIM cards will not function in Jammu & Kashmir.',
        'Sai Samarth Tours will not refund any claims for delay or cancellation of flight, mechanical problems, strikes, bandhs, or weather changes.',
        'Flight timings are subject to availability at the time of booking.',
        'Seats in the flights will be auto assigned by respective airlines.'
      ]
    },
    remarks: [
      'Important Note: Kindly carry POST-PAID SIM CARD for your travel, as pre-paid SIM cards will not function in Jammu & Kashmir.',
      'All meals are provided by Sai Samarth Tours in case the flight reaches destination early morning or leaves late in the evening.',
      'The tour price mentioned for this tour is for Indian nationals only. Rates vary for NRIs or foreign nationals.',
      'NRIs & Foreign nationals must convey proper identity and submit passport copies to booking executive.',
      'Standard Check-in time of hotels in India is generally 1:30 PM and Check-out time is 10:00 AM.'
    ]
  },
  {
    id: 'baidyanath',
    title: 'Baidyanath Dham Deoghar Tour Package from Bangalore – Jyotirlinga Flight Yatra',
    shortTitle: 'Baidyanath Dham Yatra',
    seoH1: 'Baidyanath Dham Deoghar Tour Package from Bangalore – Jyotirlinga Flight Yatra',
    category: 'pilgrimage',
    destination: 'Jharkhand (Deoghar)',
    duration: '1N/2D',
    price: '₹28,999/-',
    numericPrice: 28999,
    minPax: 2,
    image: '/baidyanath-dham-tour-package-from-bangalore-1.webp',
    images: [
      '/baidyanath-dham-tour-package-from-bangalore-1.webp',
      '/baidyanath-dham-tour-package-from-bangalore-2.webp',
      '/baidyanath-dham-tour-package-from-bangalore-3.webp'
    ],
    description: 'Visit Baba Baidyanath Dham (Baba Dham) in Deoghar, one of the 12 sacred Jyothirlingas known for granting divine health & fulfillment. Explore Basukinath, Thapovan, and Jayadurga Shakthipeeta.',
    highlights: ['Baba Baidyanath Jyothirlinga Darshan', 'Basukinath Temple Visit', 'Jayadurga Shakthipeeta', 'Thapovan Visit'],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: true,
      flights: true,
      sightseeing: true
    },
    placesBadge: '1 Trip 4 Places',
    placesList: [
      { name: 'Basukinath Dham' },
      { name: 'Baidhyanath Dham' },
      { name: 'Thapovan' },
      { name: 'Jayadurga Shakthipeeta' }
    ],
    inclusions: [
      'To and from economy class air travel for Bangalore-to-Bangalore tour guests (Airfare, Airport taxes & Visa Fees)',
      'Baggage Allowance as per airline policy',
      'All Meals (Breakfast, Lunch and Dinner)',
      'Cost of internal airfare as mentioned in itinerary',
      'Transfers and sightseeing by A/C Vehicle',
      'Accommodation on Twin/Double sharing basis',
      'Govt Tax of 5% over and above the Tour Cost mentioned'
    ],
    exclusions: [
      'Up gradation in Airline class or hotel room category',
      'Cost of Air ticket deviation charges',
      'Increase in rate of exchange leading to land arrangement cost increase prior to departure',
      'Cost of pre or post tour hotel accommodation',
      'Extra expenses (route change, airline change, date change, accommodation) due to force majeure',
      'Porterage, laundry, telephone, shopping, alcoholic beverages & personal food/drinks',
      'Individual medical, accident, hospitalization, or personal emergency costs',
      'Activity charges or services other than those included in group tour itinerary',
      'Airfare, airport transfers, visa fees to join/leave group independently',
      'Ropeway / Horse ride charges (paid on own)',
      'Anything not explicitly mentioned in the Inclusions column'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Bangalore - Deoghar',
        detail: "Upon arrival, receive meet and assistance at Deoghar airport. Board the vehicle and proceed to Baba Baidyanath temple (Vaidyanatha Jyotirlinga temple, also known as Baba Baidyanath dham and Baidyanath dham is one of the twelve Jyotirlingas, the most sacred abodes of Shiva. It is located in Deoghar in the Santhal Parganas division of the state of Jharkhand) . And visit Jayadurga Shakthipeeta [ one among 108 shakthi peeta where Sati's Heart fell here] .Dinner and Overnight Stay at Deoghar",
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 2',
        title: 'Return to Bangalore',
        detail: "Early In the Morning Proceed to Basuki Nath Temple [Vasuki, the serpent who adorns Mahadev's neck alongwith other Nagas from the Nagaloka offered sacrifices to Mahadev during the Sagar Manthan at this place. So Mahadev is established here as the lord of Vasuki hence Basukinath alongwith Goddess Parvati.] Back to Hotel After Breakfast Checkout and visit, Thapovan [It is also believed that King Ravana visited here for Lord Shiva's boon. He was unsuccessful because Hanuman broke his meditation. While Raban was doing penance, the gods instructed Hanuman to break Ravan's meditation. Afterward, return to Deoghar airport for your return journey toBangalore, carrying with you the sweet memories of the tour",
        meals: 'Breakfast, Lunch'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: 'Days 0-15', fee: '100%' },
        { days: 'Days 15 & Above', fee: '50%' }
      ],
      notes: [
        'Sai Samarth Tours will not refund any claims for delay or cancellation of flight, mechanical problems, strikes, bandhs, or weather changes.',
        'Flight timings are subject to availability at the time of booking.',
        'Seats in the flights will be auto assigned by respective airlines.'
      ]
    },
    remarks: [
      'All meals are provided by Sai Samarth Tours in case the flight reaches destination early morning or leaves late in the evening.',
      'The tour price mentioned for this tour is for Indian nationals only. Rates vary for NRIs or foreign nationals.',
      'NRIs & Foreign nationals must convey proper identity and submit passport copies to booking executive.',
      'Standard Check-in time of hotels in India is generally 1:30 PM and Check-out time is 10:00 AM.'
    ],
    detailedContent: {
      overview: 'Baba Baidyanath Dham in Deoghar, Jharkhand, is one of the 12 sacred Jyotirlingas of Lord Shiva and a revered Shakti Peeth (Jayadurga). This 2-day tour offers complete darshan of Baba Dham, Basukinath Temple, Thapovan, and Jayadurga Shakthipeeta with flight transfers, hotel stays, and full meals.',
      significance: 'Baidyanath Dham is believed to be the spot where King Ravana worshipped Lord Shiva to attain extraordinary boons. It is also home to Jayadurga Shakti Peeth where Sati\'s heart fell.',
      bestTimeToVisit: 'October to March is ideal for visiting Deoghar due to pleasant weather.',
      placesCovered: ['Baidhyanath Dham', 'Basukinath Dham', 'Thapovan', 'Jayadurga Shakthipeeta'],
      travelTips: [
        'Carry government photo ID (Aadhaar/Passport) for flight & hotel check-ins.',
        'Traditional modest dress code is mandatory for temple darshans.',
        'Early morning timing is best suited for peaceful Jyotirlinga darshan.'
      ],
      whyChooseUs: [
        'Direct flight transfers from Bangalore with airport assistance',
        'All meals included (Breakfast, Lunch, Dinner)',
        'Private AC vehicle for comfortable sightseeing',
        'Senior citizen friendly arrangements & dedicated tour support'
      ]
    },
    faqs: [
      {
        question: 'Which 4 major places are covered in this Baidyanath Dham package?',
        answer: 'This package covers 4 sacred places: 1) Baba Baidyanath Dham Jyotirlinga, 2) Basukinath Dham, 3) Thapovan, and 4) Jayadurga Shakthipeeta.'
      },
      {
        question: 'Are all meals and flights included in the package?',
        answer: 'Yes! The package includes economy class return airfare from Bangalore, AC vehicle transfers, hotel accommodation, and all daily meals (Breakfast, Lunch, and Dinner).'
      },
      {
        question: 'What is the cancellation policy for the Baidyanath tour?',
        answer: 'For cancellations 0 to 15 days before departure, a 100% cancellation fee applies. For cancellations 15 days and above prior to departure, a 50% fee applies. Airline ticket cancellation charges are extra as per airline policies.'
      }
    ],
    coordinates: { x: 72, y: 44 }
  },
  {
    id: 'rameshwaram',
    title: 'Rameshwaram Madurai Kanyakumari Tour Package from Bangalore – Flight Yatra',
    shortTitle: 'Rameshwaram & Madurai',
    seoH1: 'Rameshwaram Madurai Kanyakumari Tour Package from Bangalore – Flight Yatra',
    category: 'pilgrimage',
    destination: 'Tamil Nadu & Kerala (Trichy, Thanjavur, Madurai, Rameshwaram, Kanyakumari, Thiruvananthapuram)',
    duration: '4N/5D',
    price: '₹35,999/-',
    numericPrice: 35999,
    minPax: 2,
    featured: true,
    image: '/rameshwaram-madurai-kanyakumari-tour-package-from-bangalore-1.webp',
    images: [
      '/rameshwaram-madurai-kanyakumari-tour-package-from-bangalore-1.webp',
      '/rameshwaram-madurai-kanyakumari-tour-package-from-bangalore-2.webp',
      '/rameshwaram-madurai-kanyakumari-tour-package-from-bangalore-3.webp'
    ],
    description: 'Grand South India Temple Pilgrimage: Visit Brihadeeswara Temple in Thanjavur, Srirangam Ranganathaswamy Temple, Madurai Meenakshi Temple, Rameshwaram Ramanathaswamy Temple with 22 Holy Theertham Wells & Spatika Linga Darshan, Dhanushkodi, Thiruchendur Murugan Temple, Kanyakumari Vivekananda Rock & Sunset, Suchindram Temple, and Sree Padmanabhaswamy Temple in Thiruvananthapuram.',
    highlights: [
      'Srirangam Ranganathaswamy & UNESCO Brihadeeswara Temple',
      'Madurai Meenakshi Amman Temple Darshan',
      'Ramanathaswamy Temple (Spatika Linga & 22 Holy Theertham Wells Bath)',
      'Dhanushkodi, Kodanda Rama Temple & Pamban Bridge',
      'Thiruchendur Murugan Temple & Kanyakumari Vivekananda Rock Memorial',
      'Sree Anantha Padmanabhaswamy Temple, Kovalam & Hawa Beach'
    ],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: true,
      flights: true,
      sightseeing: true
    },
    placesBadge: '5 Days South India Grand Temple Yatra',
    placesList: [
      { name: 'Trichy & Thanjavur (Brihadeeswara & Srirangam)' },
      { name: 'Madurai (Meenakshi Amman Temple)' },
      { name: 'Rameshwaram (Ramanathaswamy, Spatika Linga & Dhanushkodi)' },
      { name: 'Kanyakumari (Vivekananda Rock & Sunset Point)' },
      { name: 'Thiruvananthapuram (Sree Padmanabhaswamy & Kovalam Beach)' }
    ],
    inclusions: [
      'Airfares (Both Onward and Return)',
      'Transfers and Sightseeing by A/C Coach',
      '3-star Premium Accommodation on a Twin/Double sharing basis for 04 nights',
      'Professional Tourist Guide',
      'Entry tickets as per the itinerary',
      'All Meals included (Breakfast, Lunch & Dinner)',
      'Mineral water, Coffee/Tea, Shopping'
    ],
    exclusions: [
      'Travel Insurance, Tips, Laundry, etc.',
      'Any medical or evacuation expenses, and expenses due to natural climate',
      'Any service not included in the inclusions or itinerary',
      'Pooja charges if any',
      'Seat selection and meals are not included in the flight journey',
      'Boating entry tickets'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Bangalore – Trichy – Thanjavur – Madurai',
        detail: 'Bangalore International Airport to Trichy (Tiruchirappalli) International Airport. Upon arrival, proceed towards Thanjavur and visit Brihadeeswara Temple (UNESCO World Heritage Site). After lunch, proceed to visit Lord Srirangam Temple. Proceed towards Madurai, dinner and overnight stay in Madurai.',
        meals: 'Lunch, Dinner'
      },
      {
        day: 'Day 2',
        title: 'Madurai – Rameshwaram',
        detail: 'Early in the morning visit Madurai Meenakshi Temple. After darshan, proceed towards Rameshwaram. Upon arrival, proceed to visit Rameshwaram local sightseeing like Dhanushkodi, Kodanda Rama Temple, and other temples. Return back to hotel for overnight stay in Rameshwaram.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 3',
        title: 'Rameshwaram – Thiruchendur – Kanyakumari',
        detail: 'Early in the morning visit Spatika Linga Darshan, 22 Thirth Wells Bath, and Ramanathaswamy Darshan. Post breakfast proceed towards Thiruchendur Murugan Temple. Proceed towards Kanyakumari. Upon arrival, visit Vivekananda Rock Memorial Center. Evening visit Sunset Point, dinner and overnight stay in Kanyakumari.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 4',
        title: 'Kanyakumari – Suchindram – Thiruvananthapuram',
        detail: 'Early morning visit Sunrise Point and Kanyakumari Temple. After breakfast checkout from hotel and proceed towards Suchindram Temple & Nagarcoil Temple. Proceed to Thiruvananthapuram, dinner and overnight stay in Thiruvananthapuram.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 5',
        title: 'Thiruvananthapuram – Bangalore Departure',
        detail: 'After breakfast proceed towards Thiruvananthapuram Sree Anantha Padmanabhaswamy Temple. Enjoy sightseeing at Kovalam Beach and Hawa Beach. After sightseeing, proceed to Thiruvananthapuram Airport for your return flight to Bangalore.',
        meals: 'Breakfast, Lunch'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: 'Days 0-15', fee: '100%' },
        { days: '15 Days & Above', fee: '50%' }
      ],
      notes: [
        'Sai Samarth Tours will not refund any claims for delay or cancellation of flight, mechanical problems, strikes, bandhs, or weather changes.',
        'Flight timings are subject to availability at the time of booking.',
        'Seats in the flights will be auto assigned by respective airlines.'
      ]
    },
    remarks: [
      'All meals are provided by Sai Samarth Tours in case the flight reaches destination early morning or leaves late in the evening.',
      'The tour price mentioned for this tour is for Indian nationals only. Rates vary for NRIs or foreign nationals.',
      'NRIs & Foreign nationals must convey proper identity and submit passport copies to booking executive.',
      'Standard Check-in time of hotels in India is generally 1:30 PM and Check-out time is 10:00 AM.'
    ],
    detailedContent: {
      overview: 'Embark on a grand pilgrimage across Tamil Nadu and Kerala covering Trichy, Thanjavur, Madurai, Rameshwaram, Kanyakumari, and Thiruvananthapuram. Visit sacred Jyotirlinga at Rameshwaram, 22 Holy Theerthams, Spatika Linga, Madurai Meenakshi, Vivekananda Rock, and Sree Padmanabhaswamy Temple.',
      significance: 'Rameshwaram is one of the 12 sacred Jyotirlingas and part of the Char Dham pilgrimage circuit. Combined with Srirangam, Madurai Meenakshi, and Sree Padmanabhaswamy Temple, this tour offers unprecedented spiritual merit.',
      bestTimeToVisit: 'October to March is ideal with pleasant climate along southern coastlines.',
      placesCovered: [
        'Brihadeeswara Temple (Thanjavur)',
        'Srirangam Ranganathaswamy Temple (Trichy)',
        'Meenakshi Amman Temple (Madurai)',
        'Ramanathaswamy Temple & Spatika Linga (Rameshwaram)',
        '22 Holy Theerthams & Dhanushkodi',
        'Thiruchendur Murugan Temple',
        'Vivekananda Rock Memorial & Sunset Point (Kanyakumari)',
        'Suchindram & Nagarcoil Temples',
        'Sree Anantha Padmanabhaswamy Temple & Kovalam Beach (Thiruvananthapuram)'
      ],
      travelTips: [
        'Traditional modest Indian attire is mandatory at all South Indian temples.',
        'Dhoti/Vesti is mandatory for men at Sree Padmanabhaswamy Temple in Trivandrum.',
        'Carry extra set of dry clothes for 22 Theertham holy well baths at Rameshwaram.'
      ],
      whyChooseUs: [
        'Round-trip flights with seamless airport pick-up in Trichy & drop at Trivandrum',
        'Comfortable AC coach transfers throughout the tour',
        'Handpicked 3-star premium hotel stays in Madurai, Rameshwaram, Kanyakumari & Trivandrum'
      ]
    },
    faqs: [
      {
        question: "What is the procedure for 22 Holy Theertham baths at Rameshwaram?",
        answer: "Devotees take holy dips at 22 sacred wells inside the Ramanathaswamy Temple complex. Our guide will assist you with tickets and instructions."
      },
      {
        question: "What is the dress code for Padmanabhaswamy Temple in Thiruvananthapuram?",
        answer: "Men must wear a Dhoti (Mundu) around the waist without shirts. Women must wear Saree, Set-Mundu, or Pavada."
      }
    ]
  },
  {
    id: 'gujarat',
    title: 'Gujarat Somnath Dwarka Tour Package from Bangalore – Flight & Statue of Unity',
    shortTitle: 'Gujarat Somnath & Dwarka',
    seoH1: 'Gujarat Somnath Dwarka Tour Package from Bangalore – Flight & Statue of Unity',
    category: 'pilgrimage',
    destination: 'Gujarat (Ahmedabad, Dwarka, Porbandar, Somnath, Gir Forest, Bhavnagar, Statue of Unity)',
    duration: '6N/7D',
    price: '₹46,999/-',
    numericPrice: 46999,
    minPax: 2,
    featured: true,
    image: '/grand-gujarat-statue-of-unity-tour-package-from-bangalore-1.webp',
    images: [
      '/grand-gujarat-statue-of-unity-tour-package-from-bangalore-1.webp',
      '/grand-gujarat-statue-of-unity-tour-package-from-bangalore-2.webp',
      '/grand-gujarat-statue-of-unity-tour-package-from-bangalore-3.webp'
    ],
    description: 'Grand Gujarat Sacred & Heritage Yatra: Direct flight from Bangalore to Ahmedabad, Sabarmati Ashram, Adalaj Stepwell, Akshardham, Shree Dwarkadhish Temple (Char Dham), Bet Dwarka, Nageshwar Jyotirlinga, Rukmini Temple, Kirti Mandir & Sudama Mandir in Porbandar, Somnath Jyotirlinga & Light/Sound Show, Gir Forest National Park Safari, Nishkalank Mahadev Temple in sea, World\'s Tallest Statue of Unity (182m), Valley of Flowers, and Sardar Sarovar Dam.',
    highlights: [
      'Shree Dwarkadhish Temple (Holy Char Dham) & Bet Dwarka',
      'Nageshwar Jyotirlinga & Somnath Jyotirlinga (Light & Sound Show)',
      'World\'s Tallest Statue of Unity (182m) & Sardar Sarovar Dam',
      'Nishkalank Mahadev Sea Temple (5 Pandava Shivlings)',
      'Gir Forest National Park Safari Ride',
      'Sabarmati Ashram, Adalaj Stepwell & Akshardham Temple'
    ],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: true,
      flights: true,
      sightseeing: true
    },
    placesBadge: '7 Days Grand Gujarat & Statue of Unity Yatra',
    placesList: [
      { name: 'Ahmedabad & Gandhinagar (Sabarmati, Adalaj & Akshardham)' },
      { name: 'Dwarka (Dwarkadhish Temple, Bet Dwarka & Nageshwar)' },
      { name: 'Porbandar & Somnath (Kirti Mandir & Somnath Jyotirlinga)' },
      { name: 'Gir Forest & Bhavnagar (Gir Safari & Nishkalank Mahadev)' },
      { name: 'Statue of Unity (182m Statue, Valley of Flowers & Dam)' }
    ],
    inclusions: [
      'Airfares (Both Onward and Return)',
      '3-star Premium Accommodation on twin and double sharing basis for 06 nights',
      'Packed drinking water (1 ltr per person per day)',
      'Professional Tour Manager (group packages / if included for customised)',
      'All meals included (Breakfast, Lunch, Dinner & Tea/Coffee for group packages)',
      'Entry tickets as mentioned (Akshardham light show, Gir Safari Devaliya national park local coach, SOU Viewing gallery)',
      'A/C Coach transfers and sightseeing'
    ],
    exclusions: [
      'Seat selection and meals are not included in the flight journey',
      'Travel Insurance, Tips, Laundry, etc.',
      'Any medical or evacuation expenses, and expenses due to natural climate',
      'Any service not included in the inclusions or itinerary',
      'Pooja charges if any',
      'Pooja / Dhan is excluded',
      'Gir Safari Tickets not included'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Bangalore – Ahmedabad – Gandhinagar',
        detail: 'Meet and Greet at KIAL Airport Bangalore. Board flight to Ahmedabad. On arrival at Ahmedabad Airport, board vehicle and after breakfast proceed towards Adalaj Vav (Adalaj Stepwell / Rudabai Stepwell). Visit Sabarmati Ashram, and in the evening visit Akshardham (Sri Swaminarayan Temple) in Gandhinagar. Return to Ahmedabad for dinner and overnight stay.',
        meals: 'Breakfast, Dinner'
      },
      {
        day: 'Day 2',
        title: 'Ahmedabad – Dwarka',
        detail: 'After breakfast, checkout from hotel and proceed towards Dwarka (about 450 km) with enroute lunch. On arrival in Dwarka, check in to hotel, fresh up. In the evening visit Shree Dwarkadhish Temple (holy Char Dham destination). Return back to hotel, dinner and overnight stay at Dwarka.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 3',
        title: 'Dwarka – Bet Dwarka – Nageshwar Jyotirlinga',
        detail: 'After breakfast transfer to Bet Dwarka. On return visit Gopi Talav, Nageshwar Jyotirlinga (8th Jyotirlinga), and Rukmini Temple. Return to hotel. In the evening, get another divine Darshan at Shree Dwarkadhish Temple. Dinner and overnight stay at hotel in Dwarka.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 4',
        title: 'Dwarka – Porbandar – Somnath',
        detail: 'After breakfast, checkout and proceed to Porbandar (about 100 km). Visit Kirti Mandir (birthplace of Mahatma Gandhi) and Sudama Mandir. Proceed to Somnath, check in to hotel. Visit Triveni Sangam (where Hiren, Kapila & Saraswati meet the Arabian Sea), Geetha Mandir & Bhalka Theerth. Visit Somnath Jyotirlinga Temple and enjoy the evening Light & Sound show. Dinner and overnight stay in Somnath.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 5',
        title: 'Somnath – Gir Forest – Bhavnagar',
        detail: 'After breakfast, checkout and proceed to Sasan Gir Forest (Gir Forest National Park wildlife sanctuary) to enjoy a safari ride. Proceed to Bhavnagar with enroute lunch. Dinner and overnight stay at Bhavnagar.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 6',
        title: 'Bhavnagar – Nishkalank Mahadev – Statue of Unity',
        detail: 'After breakfast, checkout and proceed to visit Nishkalank Mahadev Temple (Lord Shiva temple in the sea with 5 Shivlings worshipped by Pandavas, accessible during low tides). Proceed to Statue of Unity. Dinner and overnight stay at hotel near Statue of Unity.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 7',
        title: 'Statue of Unity – Ahmedabad Departure',
        detail: 'After breakfast, checkout and visit World\'s Tallest Statue of Unity (Sardar Vallabhbhai Patel 182m bronze statue), Valley of Flowers, and Sardar Sarovar Dam. Enroute lunch, then proceed to Ahmedabad airport for return flight to Bangalore with sweet memories.',
        meals: 'Breakfast, Lunch'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: 'Days 0-15', fee: '100%' },
        { days: '15 Days & Above', fee: '50%' }
      ],
      notes: [
        'Sai Samarth Tours will not refund any claims for delay or cancellation of flight, mechanical problems, strikes, bandhs, or weather changes.',
        'Flight timings are subject to availability at the time of booking.',
        'Seats in the flights will be auto assigned by respective airlines.'
      ]
    },
    remarks: [
      'All meals are provided by Sai Samarth Tours in case the flight reaches destination early morning or leaves late in the evening.',
      'The tour price mentioned for this tour is for Indian nationals only. Rates vary for NRIs or foreign nationals.',
      'NRIs & Foreign nationals must convey proper identity and submit passport copies to booking executive.',
      'Standard Check-in time of hotels in India is generally 1:30 PM and Check-out time is 10:00 AM.'
    ],
    detailedContent: {
      overview: 'Discover Gujarat\'s grand spiritual and heritage treasures on this 7-day yatra. Visit two sacred Jyotirlingas (Nageshwar & Somnath), Char Dham Dwarkadhish Mandir, Bet Dwarka, Porbandar, Gir Forest National Park, Nishkalank Mahadev sea temple, and the world\'s tallest Statue of Unity (182m).',
      significance: 'Dwarka is one of the four cardinal Char Dhams established by Adi Shankaracharya. Somnath is the first of the 12 Jyotirlingas, while Nageshwar is the 8th Jyotirlinga. Nishkalank Mahadev holds ancient Pandava heritage.',
      bestTimeToVisit: 'October to March offers pleasant weather for sightseeing and wildlife safaris across Gujarat.',
      placesCovered: [
        'Sabarmati Ashram & Adalaj Stepwell (Ahmedabad)',
        'Akshardham Swaminarayan Temple (Gandhinagar)',
        'Shree Dwarkadhish Temple & Bet Dwarka',
        'Nageshwar Jyotirlinga, Gopi Talav & Rukmini Temple',
        'Kirti Mandir & Sudama Mandir (Porbandar)',
        'Somnath Jyotirlinga, Triveni Sangam & Bhalka Theerth',
        'Sasan Gir Forest National Park Safari',
        'Nishkalank Mahadev Temple (Koliyak Sea)',
        'Statue of Unity (182m), Valley of Flowers & Sardar Sarovar Dam'
      ],
      travelTips: [
        'Nishkalank Mahadev sea temple is visited during low tide timings.',
        'Carry official government ID cards (Aadhaar / Passport) for Gir Safari entry and Statue of Unity viewing gallery.',
        'Wear comfortable walking shoes for stepwells and temple complexes.'
      ],
      whyChooseUs: [
        'Round-trip flight transfers from Bangalore to Ahmedabad',
        'Comfortable AC coach transfers across the 7-day Gujarat circuit',
        'Handpicked 3-star premium hotel stays and all meals included'
      ]
    },
    faqs: [
      {
        question: "How do we reach Bet Dwarka?",
        answer: "Bet Dwarka is reached by a short boat ride or via the new Sudarshan Setu cable bridge from Okha port."
      },
      {
        question: "Is the Statue of Unity viewing gallery included?",
        answer: "Yes, ticket entry for the Statue of Unity Viewing Gallery, Valley of Flowers, and Sardar Sarovar Dam is included."
      }
    ]
  },

  // ================= BUS TOUR PACKAGES =================
  {
    id: 'panch-bootha-balaji-bus-tour',
    slug: 'panch-bootha-yatra-tirumala-balaji-bus-tour-from-bangalore',
    title: 'Panch Bootha Yatra & Tirumala Balaji – 2N/3D A/C Pushback Bus Tour',
    shortTitle: 'Panch Bootha & Balaji Bus Yatra',
    seoH1: 'Panch Bootha Yatra & Tirumala Balaji Bus Tour Package from Bangalore – 16,999/-',
    category: 'bus',
    destination: 'Thiruvannamalai, Tiruchirappalli, Srirangam, Thanjavur, Chidambaram, Kanchipuram, Sri Kalahasthi & Tirupati Balaji',
    duration: '2N/3D',
    price: '₹16,999/-',
    numericPrice: 16999,
    minPax: 1,
    featured: true,
    image: '/panch-bootha-bus-yatra-1.webp',
    images: [
      '/panch-bootha-bus-yatra-1.webp',
      '/panch-bootha-bus-yatra-2.webp',
      '/panch-bootha-bus-yatra-3.webp',
      '/tirupati-balaji-tour-package-from-bangalore.webp'
    ],
    brochureImages: [
      '/panch-bootha-brochure-1.png',
      '/panch-bootha-brochure-2.png',
      '/panch-bootha-brochure-3.png',
      '/panch-bootha-brochure-4.png'
    ],
    description: 'Exclusive 2 Nights / 3 Days all-inclusive Deluxe A/C Pushback Bus Tour from Bangalore covering all 5 Sacred Pancha Bhootha Shiva Sthalams (Fire, Water, Space, Earth, Air), Srirangam Ranganathaswamy, Thanjavur Brihadeeswarar Big Temple, Kanchi Kamakshi Amman, and Lord Venkateshwara Swamy Darshan at Tirumala Balaji.',
    highlights: [
      'Travel in sanitized Deluxe A/C Pushback Coach Bus from Bangalore & Return',
      'All 5 Pancha Bhootha Shiva Sthalams: Fire (Arunachaleswarar), Water (Jambukeswarar), Space (Thillai Nataraja), Earth (Ekambareswarar) & Air (Sri Kalahasthi)',
      'Special Darshan at Sri Ranganathaswamy (Srirangam) & Brihadeeswarar Temple (Thanjavur)',
      'Holy Darshan of Lord Venkateshwara Balaji & Sri Padmavathi Ammavari in Tirupati',
      'Dedicated Experienced Tour Manager Services throughout the 3 days',
      'Comfortable 3-Star AC Hotel Stays on Twin/Double Sharing Basis for 2 Nights',
      'Wholesome All Meals Included: Daily Breakfast, Lunch & Dinner',
      'All Sightseeing Entrance Fees & 5% Govt Tax Included in package'
    ],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: true,
      flights: false,
      sightseeing: true
    },
    placesBadge: '2N/3D Pancha Bootha & Tirumala Balaji Bus Yatra',
    placesList: [
      { name: 'Thiruvannamalai (Arunachaleeswarar Temple - Fire / Agni Sthalam)' },
      { name: 'Tiruchirappalli (Arulmigu Jambukeswarar Temple - Water / Appu Sthalam)' },
      { name: 'Srirangam (Sri Ranganathaswamy Temple - 108 Divya Desam)' },
      { name: 'Thanjavur (Brihadeeswarar Big Temple - UNESCO World Heritage)' },
      { name: 'Chidambaram (Thillai Nataraja Temple - Space / Akasa Sthalam)' },
      { name: 'Kanchipuram (Kanchi Kamakshi Amman & Ekambareswarar Temple - Earth / Prithvi Sthalam)' },
      { name: 'Sri Kalahasthi (Sri Kalahastheeswara Temple - Air / Vayu Sthalam)' },
      { name: 'Tirumala & Tirupati (Sri Balaji Venkateshwara Swamy & Padmavathi Ammavari Temple)' }
    ],
    inclusions: [
      'A/C PUSHPACK BUS: Sanitized 2+2 pushback coach for all travel and intercity transfers from Bangalore',
      'Tour Manager Services throughout the tour for assistance and personalized care',
      'Accommodation on twin/double sharing basis for 2 nights in verified 3-Star hotels',
      'All Meals – Wholesome, hygienic Breakfast, Lunch, and Dinner throughout the journey',
      'Entrance fees of all sightseeing places to be visited from inside',
      'Govt Tax of 5% over and above the Tour Cost mentioned'
    ],
    exclusions: [
      'Travel insurance, tips, laundry, etc.',
      'Any extra cost incurred on behalf of an individual due to illness, accident, hospitalization, or any personal emergency',
      'Visa fees, Airport taxes, Govt Taxes, Fuel Surcharges and any applicability of new taxes from Govt',
      'Any increase in the rate of exchange leading to an increase in all land arrangements which may come into effect prior to departure',
      'Any other thing which is not mentioned in above itinerary'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Bangalore – Thiruvannamalai – Tiruchirappalli',
        detail: 'Bangalore to Thiruvannamalai Departure at Night 10:00 PM. On early morning arrival at Thiruvannamalai freshen up and proceed to Arunachaleeswarar temple (Fire / Agni) darshan. After darshan have breakfast and later proceed to Tiruchirappalli. On arrival have lunch and later proceed to Arulmigu Jambukeswarar Temple (Water / Appu), Thiruvanaikoil. Have good darshan at Jambukeswarar Temple, proceed to Tiruchirappalli. Hotel check IN, have dinner and overnight stay in the hotel.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 2',
        title: 'Tiruchirappalli – Srirangam – Thanjavur – Chidambaram',
        detail: 'Early in the morning (5:00 AM) proceed to Sri Ranganathaswamy Temple, Srirangam. Have good darshan, return to hotel, have breakfast, check out rooms and proceed to Brihadeeswarar Temple, Thanjavur. After exploring the temple proceed to Chidambaram hotel check-in and later proceed to Thillai Nataraja Temple (Space / Akasa) have good darshan. Return back to hotel, have dinner and overnight stay.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 3',
        title: 'Chidambaram – Kanchipuram',
        detail: 'Check out rooms after having breakfast and proceed to Kanchipuram. Hotel check IN, have lunch and proceed to Kanchi Kamakshi Amman Temple. After darshan proceed to Ekambareswarar Temple (Earth / Prithvi). Later in the evening if time permits shopping for authentic silk sarees. Return back to hotel, have dinner and overnight stay.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 4',
        title: 'Kanchipuram – Sri Kalahasthi – Tirupati / Tirumala',
        detail: 'Check out rooms after having breakfast and proceed to Sri Kalahasthi Temple (Air / Vayu). After darshan have lunch, later proceed to Tirumala. Hotel check IN, Dinner and Overnight stay in Tirumala.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 5',
        title: 'Tirupati – Tirumala – Bangalore',
        detail: 'Early in the morning proceed to Tirumala for Sri Balaji Venkateshwara Temple. If time permits will visit Sri Padmavathi Ammavari Temple. Later with good darshan return back to Bangalore with blessings and beautiful memories.',
        meals: 'Breakfast, Lunch'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: '0 – 15 days before departure', fee: '100% on Net tour price' },
        { days: 'More than 15 days before departure', fee: '50% on Net tour price' }
      ],
      notes: [
        'Sai Samarth Tours will not be responsible for, or liable to refund claims arising from, flight delays or cancellations, mechanical issues, strikes/bandhs, or changes in weather conditions.',
        'Payment Policy: Package below ₹25,000 – full payment at the time of booking.',
        'Package below ₹50,000 – ₹25,000 registration amount per person at booking; balance due 45 days before departure.',
        'Package above ₹50,000 – ₹50,000 registration amount per person at booking; balance due 45 days before departure.',
        'Last-minute bookings (received within 45 days of departure) – full payment at the time of booking.'
      ]
    },
    remarks: [
      'Travel with Faith. Journey with Comfort.',
      'Personalized Service: Thoughtful planning with attention to customer comfort.',
      'Spiritual Journeys: Pilgrimage and temple tours across sacred destinations.',
      'Travel Coordination: Experienced tour coordination throughout the journey.',
      'Comfort & Clarity: Carefully planned stays, transport, meals and darshan arrangements.'
    ],
    detailedContent: {
      overview: 'Experience the quintessential spiritual pilgrimage of South India with Sai Samarth Tours. Our all-inclusive 2 Nights / 3 Days Panch Bootha Yatra & Tirumala Balaji Bus Tour departs directly from Bangalore in a sanitized, luxury A/C Pushback tourist coach. This pilgrimage covers all five cosmic elemental manifestations of Lord Shiva (Fire at Thiruvannamalai, Water at Thiruvanaikaval, Space at Chidambaram, Earth at Kanchipuram, and Air at Srikalahasti), along with the magnificent Srirangam Ranganathaswamy, Thanjavur Brihadeeswarar Big Temple, Kanchi Kamakshi Amman Shakti Peetham, and the blissful darshan of Lord Sri Venkateshwara Balaji at Tirumala.',
      significance: 'The Pancha Bhootha Sthalams represent the five primordial elements of nature: Agni (Fire), Appu (Water), Akasa (Space), Prithvi (Earth), and Vayu (Air). Completing this circuit brings profound spiritual cleansing and divine grace, complemented by the supreme blessings of Sri Balaji at Tirumala.',
      bestTimeToVisit: 'Departures operate regularly throughout the year from Bangalore, ideally timed for pleasant morning temple visits and seamless highway transit.',
      placesCovered: [
        'Arunachaleeswarar Temple, Thiruvannamalai (Agni / Fire Lingam)',
        'Arulmigu Jambukeswarar Temple, Thiruvanaikoil (Appu / Water Lingam)',
        'Sri Ranganathaswamy Temple, Srirangam',
        'Brihadeeswarar Temple, Thanjavur (Big Temple)',
        'Thillai Nataraja Temple, Chidambaram (Akasa / Space Lingam)',
        'Sri Kanchi Kamakshi Amman Temple, Kanchipuram',
        'Ekambareswarar Temple, Kanchipuram (Prithvi / Earth Lingam)',
        'Sri Kalahasthi Temple, Srikalahasti (Vayu / Air Lingam)',
        'Sri Balaji Venkateshwara Temple, Tirumala',
        'Sri Padmavathi Ammavari Temple, Tiruchanur'
      ],
      travelTips: [
        'A/C Pushback bus features reclining comfortable seating, ideal for relaxing during highway stretches.',
        'Traditional temple dress code is required: Dhoti/Kurta for men and Saree/Churidar with Dupatta for women.',
        'All three meals (Breakfast, Lunch, Dinner) are provided in hygienic restaurants, strictly pure vegetarian.',
        'Carry a valid Govt Photo ID card (Aadhaar Card) mandatory for Tirumala Balaji temple entry.'
      ],
      whyChooseUs: [
        'Complete circuit of all 5 Pancha Bhootha Temples plus Tirumala Balaji in one seamless 5-day tour',
        'Deluxe A/C Pushback Bus with dedicated Tour Manager on board assisting every step',
        'Verified 3-Star Hotel AC Accommodations (4 Nights) and All Meals Included for just ₹16,999/-'
      ]
    },
    faqs: [
      {
        question: 'What is the boarding point and departure time in Bangalore?',
        answer: 'The A/C Pushback bus departs from Bangalore at Night 10:00 PM on Day 1. Convenient boarding points across Bangalore include Yelahanka, Majestic / Anand Rao Circle, and Electronic City / Silk Board.'
      },
      {
        question: 'Are all meals included in the ₹16,999/- package price?',
        answer: 'Yes! All pure vegetarian meals (Breakfast, Lunch, and Dinner) are included throughout the 5 days, starting from Day 1 morning freshen-up and breakfast until Day 5 lunch en route to Bangalore.'
      },
      {
        question: 'What kind of bus vehicle is provided for this yatra?',
        answer: 'You will travel in a sanitized, air-conditioned 2+2 Pushback tourist coach with high back reclining seats, ample legroom, air-suspension comfort, and large panoramic windows, accompanied by an experienced tour manager and professional drivers.'
      },
      {
        question: 'What are the 5 Pancha Bhootha temples covered in this itinerary?',
        answer: '1. Arunachaleeswarar (Thiruvannamalai) - Fire (Agni), 2. Jambukeswarar (Thiruvanaikaval) - Water (Appu), 3. Thillai Nataraja (Chidambaram) - Space (Akasa), 4. Ekambareswarar (Kanchipuram) - Earth (Prithvi), and 5. Sri Kalahasthi - Air (Vayu).'
      },
      {
        question: 'How is Tirumala Balaji darshan arranged on Day 5?',
        answer: 'On Day 4 evening, the group reaches Tirumala for hotel check-in and overnight stay. Early morning on Day 5, devotees proceed for Sri Balaji Venkateshwara Swamy Darshan with tour manager guidance, followed by Padmavathi Ammavari temple visit before returning to Bangalore.'
      }
    ],
    coordinates: { x: 49, y: 76 }
  },
  {
    id: 'shirdi-saptashrungi-kolhapur-bus-tour',
    slug: 'shirdi-saptha-shrungi-kolhapur-bus-tour-from-bangalore',
    title: 'Shirdi – Saptha Shrungi – Triyambhakeshwar – 4N/5D A/C Pushback Bus Tour',
    shortTitle: 'Shirdi, Saptashrungi & Triyambhakeshwar Bus Tour',
    seoH1: 'Shirdi – Saptha Shrungi – Triyambhakeshwar Bus Tour Package from Bangalore – 15,999/-',
    category: 'bus',
    destination: 'Ganagapur, Akkalkot, Tuljapur, Pandharpur, Shani Shingnapur, Shirdi, Saptashrungi, Triyambhakeshwar, Nashik, Mumbai, Pune & Kolhapur',
    duration: '4N/5D',
    price: '₹15,999/-',
    numericPrice: 15999,
    minPax: 1,
    featured: true,
    image: '/shirdi-flight-tour-package-from-bangalore-1.webp',
    images: [
      '/shirdi-flight-tour-package-from-bangalore-1.webp',
      '/kolhapur-pandharpur-tour-package-from-bangalore-1.webp',
      '/kolhapur-pandharpur-tour-package-from-bangalore-2.webp',
      '/shirdi-via-mumbai-tour-package-from-bangalore-1.webp',
      '/kolhapur-pandharpur-tour-package-from-bangalore-3.webp'
    ],
    brochureImages: [
      '/shirdi-kolhapur-bus-brochure-1.png',
      '/shirdi-kolhapur-bus-brochure-2.png',
      '/shirdi-kolhapur-bus-brochure-3.png',
      '/shirdi-kolhapur-bus-brochure-4.png'
    ],
    description: 'Exclusive 4 Nights / 5 Days all-inclusive Deluxe A/C Pushback Bus Tour from Bangalore covering Ganagapur Dattatreya Nirgun Math, Akkalkot Swami Samarth Maharaj, Tuljapur Bhavani Devi, Pandharpur Vitthal Rukmini, Shani Shingnapur, Shirdi Sai Baba Samadhi Mandir, Saptashrungi Nivasini Devi (Vani), Nashik Panchavati, Mumbai Siddhivinayak & Mahalakshmi, Pune Balaji, Kolhapur Ambabai Mahalakshmi & Savadatti Renuka Yellamma.',
    highlights: [
      'Travel in sanitized Deluxe 2+2 A/C Pushback Coach Bus from Bangalore & Return',
      'Cover 12+ sacred shrines across Karnataka & Maharashtra in one seamless yatra',
      'Ganagapura Dattatreya Temple (Nirgun Math) & Shri Swami Samarth Maharaj Akkalkot',
      'Holy Shakti Peeth Darshan at Tuljapur Bhavani Mata & Kolhapur Ambabai Mahalakshmi',
      'Pandharpur Shri Vitthal Rukmini Temple & Holy Shani Shingnapur Devasthan',
      'Early morning Shirdi Sai Baba Samadhi Mandir Darshan, Dwarakamai, Chavadi & Gurusthan',
      'Shri Saptashrungi Nivasini Devi Temple (Vani) & Nashik Panchavati (Kalaram, Sita Gufa)',
      'Mumbai Sightseeing: Shree Siddhivinayak, Mahalakshmi Temple & Gateway of India, plus Pune Balaji',
      'Shri Renuka Yellamma Devi Temple, Savadatti with divine return to Bangalore',
      'Dedicated Experienced Tour Manager Services throughout the 5 days',
      'Comfortable 3-Star AC Hotel Accommodations on Twin/Double Sharing Basis for 4 Nights',
      'Wholesome All Meals Included: Daily pure vegetarian Breakfast, Lunch & Dinner',
      'All Sightseeing Entrance Fees & 5% Govt Tax Included in ₹15,999/- tour price'
    ],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: true,
      flights: false,
      sightseeing: true
    },
    placesBadge: '4N/5D Shirdi, Saptashrungi, Kolhapur & Pandharpur Bus Yatra',
    placesList: [
      { name: 'Ganagapur (Sri Kshetra Dattatreya Nirgun Math)' },
      { name: 'Akkalkot (Shri Swami Samarth Maharaj Temple)' },
      { name: 'Tuljapur (Shri Tulja Bhavani Mata Temple - Shakti Peeth)' },
      { name: 'Pandharpur (Shri Vitthal Rukmini Temple)' },
      { name: 'Shani Shingnapur (Shri Shaneshwar Devasthan)' },
      { name: 'Shirdi (Shri Sai Samadhi Mandir, Dwarakamai, Chavadi & Gurusthan)' },
      { name: 'Saptashrungi (Shri Saptashrungi Nivasini Devi Temple - Vani)' },
      { name: 'Nashik Panchavati (Kalaram, Goraram, Sita Gufa & Triveni Sangam)' },
      { name: 'Mumbai (Shri Siddhivinayak, Mahalakshmi Temple & Gateway of India)' },
      { name: 'Pune (Prati Balaji Temple, Ketkawale)' },
      { name: 'Kolhapur (Shri Mahalakshmi Ambabai Temple - Shakti Peeth)' },
      { name: 'Savadatti (Shri Renuka Yellamma Devi Temple)' }
    ],
    inclusions: [
      'A/C PUSHPACK BUS: Sanitized 2+2 pushback coach for all travel and intercity transfers from Bangalore & return',
      'Tour Manager Services throughout the tour for assistance and personalized care',
      'Accommodation on twin/double sharing basis for 4 nights in verified 3-Star hotels',
      'All Meals – Wholesome, hygienic Breakfast, Lunch, and Dinner throughout the journey',
      'Entrance fees of all sightseeing places to be visited from inside',
      'Govt Tax of 5% over and above the Tour Cost mentioned'
    ],
    exclusions: [
      'Travel insurance, tips, laundry, etc.',
      'Any extra cost incurred on behalf of an individual due to illness, accident, hospitalization, or any personal emergency',
      'Visa fees, Airport taxes, Govt Taxes, Fuel Surcharges and any applicability of new taxes from Govt',
      'Any Increase in the rate of exchange leading to an increase in all land arrangements which may come in to effect prior to departure',
      'Any other thing which is not mentioned in above itinerary'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Bangalore – Ganagapur – Akkolkot – Tuljapur – Pandrapura',
        detail: 'Leave Bangalore, Overnight journey towards Ganagapur freshen up and proceed to visit Sri Kshetra Ganagapura Dattatreya Temple (Nirgun Math). Return to hotel have breakfast and proceed to Shri Swami Samarth Maharaj Temple, Akkalkot. After lunch proceed to Shri Tulja Bhavani Temple, Tuljapur. After darshan proceed to Pandrapur. Hotel check In, Have dinner and overnight stay in Pandrapur.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 2',
        title: 'Pandrapur – Shani Shingnapur – Shirdi',
        detail: 'Early in the morning (5:00 AM) proceed to visit Shri Vitthal Rukmini Temple, Pandharpur, After darshan return back to hotel have breakfast check out rooms and proceed to Shani Shingnapur Temple, Enroute Lunch. After darshan proceed to Shirdi. Hotel check In. Free time in Shirdi for shopping. Have dinner and overnight stay.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 3',
        title: 'Shirdi – Saptha Shrungi – Triyambhakeshwar – Nasik',
        detail: 'Early in the morning (5:00 AM) proceed to visit Shri Sai Samadi Mandir, and also visit Dwarakamai, Chawadi, Gurusthan and return back to hotel have breakfast and check out rooms. Later proceed to Shri Saptashrungi Nivasini Devi Temple. Return back to Nasik to visit sacred Triyambhakeshwar (Trimbakeshwar) Jyotirlinga and Panchavati (Kalaram, Goreram, Sita Gufa and Triveni Sangam). Return to hotel check IN. Have dinner and overnight stay in Nasik.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 4',
        title: 'Nasik – Mumbai – Pune – Kholapur',
        detail: 'Early in the Morning before breakfast proceed to Mumbai sightseeing Enroute Breakfast. Visit the famous siddhivinayak, Mahalakshmi Temple and Gateway of India and proceed to visit Pune Balaji Temple. After visiting proceed to kholapur hotel chekin. Have dinner and Overnight stay in Kholapur.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 5',
        title: 'Kholapur – Savadatti Yallamma – Bangalore',
        detail: 'Early in the morning proceed to visit Shri Mahalakshmi (Ambabai) Temple, Kolhapur. Return back to hotel have breakfast and check out rooms. Later proceed to visit Shri Renuka Yellamma Temple, Savadatti after darshan return back to Bengaluru with blessings and beautiful memories.',
        meals: 'Breakfast, Lunch'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: '0 – 15 days before departure', fee: '100% on Net tour price' },
        { days: 'More than 15 days before departure', fee: '50% on Net tour price' }
      ],
      notes: [
        'Sai Samarth Tours will not be responsible for, or liable to refund claims arising from, flight delays or cancellations, mechanical issues, strikes/bandhs, or changes in weather conditions.',
        'Payment Policy: Package below ₹25,000 – full payment at the time of booking.',
        'Package below ₹50,000 – ₹25,000 registration amount per person at booking; balance due 45 days before departure.',
        'Package above ₹50,000 – ₹50,000 registration amount per person at booking; balance due 45 days before departure.',
        'Last-minute bookings (received within 45 days of departure) – full payment at the time of booking.'
      ]
    },
    remarks: [
      'Travel with Faith. Journey with Comfort.',
      'Personalized Service: Thoughtful planning with attention to customer comfort.',
      'Spiritual Journeys: Pilgrimage and temple tours across sacred destinations.',
      'Travel Coordination: Experienced tour coordination throughout the journey.',
      'Comfort & Clarity: Carefully planned stays, transport, meals and darshan arrangements.'
    ],
    detailedContent: {
      overview: 'Embark on an all-inclusive 4 Nights / 5 Days spiritual yatra through Karnataka and Maharashtra with Sai Samarth Tours. Traveling from Bangalore in a sanitized, luxury A/C Pushback coach, devotees visit Ganagapur Dattatreya, Akkalkot Swami Samarth Maharaj, Tuljapur Bhavani Mata, Pandharpur Vitthal Rukmini, Shani Shingnapur, Shirdi Sai Baba Samadhi Mandir, Saptashrungi Nivasini Devi, Nashik Panchavati, Mumbai Siddhivinayak & Mahalakshmi, Pune Prati Balaji, Kolhapur Mahalakshmi Ambabai, and Savadatti Renuka Yellamma.',
      significance: 'This grand circuit combines the divine grace of Shri Sai Baba and Shri Swami Samarth Maharaj with holy Shakti Peethams (Tuljapur, Kolhapur, Saptashrungi, Savadatti) and the revered Lord Vitthal of Pandharpur, bringing supreme peace and prosperity.',
      bestTimeToVisit: 'Operates on scheduled weekly and weekend departures throughout the year directly from Bangalore.',
      placesCovered: [
        'Sri Kshetra Ganagapura Dattatreya Temple (Nirgun Math)',
        'Shri Swami Samarth Maharaj Temple, Akkalkot',
        'Shri Tulja Bhavani Temple, Tuljapur (Shakti Peeth)',
        'Shri Vitthal Rukmini Temple, Pandharpur',
        'Shri Shani Shingnapur Temple',
        'Shri Sai Baba Samadhi Mandir, Dwarakamai & Chavadi, Shirdi',
        'Shri Saptashrungi Nivasini Devi Temple, Vani',
        'Panchavati (Kalaram, Goraram, Sita Gufa & Triveni Sangam), Nashik',
        'Shree Siddhivinayak & Mahalakshmi Temple, Mumbai',
        'Gateway of India, Mumbai',
        'Pune Prati Balaji Temple, Ketkawale',
        'Shri Mahalakshmi (Ambabai) Temple, Kolhapur (Shakti Peeth)',
        'Shri Renuka Yellamma Devi Temple, Savadatti'
      ],
      travelTips: [
        'Sanitized 2+2 A/C Pushback coach with reclining seats ensures relaxing highway transit.',
        'Pure vegetarian wholesome Breakfast, Lunch, and Dinner provided daily throughout the tour.',
        'Traditional dress code is required for temple darshan (Dhoti/Kurta for men and Saree/Salwar for women).',
        'Experienced Tour Manager accompanies the group from Bangalore for queue coordination and hotel arrangements.'
      ],
      whyChooseUs: [
        'Complete 12+ sacred temple circuit across Maharashtra & North Karnataka in 5 well-paced days',
        'Verified 3-Star AC Accommodations (4 Nights) and Wholesome All Meals Included for ₹15,999/-',
        'Dedicated on-board Tour Manager and comfortable A/C Pushback bus from Bangalore'
      ]
    },
    faqs: [
      {
        question: 'What is the boarding point and departure time in Bangalore?',
        answer: 'The A/C Pushback coach departs Bangalore in the evening for an overnight journey to Ganagapur. Boarding points include Yelahanka, Majestic / Anand Rao Circle, Yeshwanthpur, and Nelamangala toll gate. Departure details are confirmed prior to trip.'
      },
      {
        question: 'Are all meals included in the ₹15,999/- package price?',
        answer: 'Yes! 100% of your meals (pure vegetarian Breakfast, Lunch, and Dinner) are included throughout the 5 days, starting with freshen-up and breakfast on Day 1 morning until Day 5 lunch en route to Bangalore.'
      },
      {
        question: 'Which cities do we stay overnight in during the 4 nights?',
        answer: 'The 4 nights hotel stays are in verified 3-Star AC hotels: Night 1 in Pandharpur, Night 2 in Shirdi, Night 3 in Nashik, and Night 4 in Kolhapur on twin/double sharing basis.'
      },
      {
        question: 'What is the payment and cancellation policy?',
        answer: 'Full payment is required at the time of booking for packages under ₹25,000. Cancellations received more than 15 days before departure attract a 50% cancellation fee on the net tour price, while cancellations within 0–15 days are subject to a 100% cancellation fee.'
      },
      {
        question: 'Is this tour senior-citizen and family friendly?',
        answer: 'Yes! Over 60% of our pilgrims are families and senior citizens. The coach has reclining pushback seating with air-suspension comfort, regular highway rest stops, and a dedicated tour manager assisting at every temple.'
      }
    ],
    coordinates: { x: 38, y: 55 }
  },
  {
    id: 'south-india-yatra-bus-tour',
    slug: 'south-india-yatra-bus-tour-from-bangalore',
    title: 'South India Yatra – 5N/6D A/C Pushback Bus Tour',
    shortTitle: 'South India Bus Yatra',
    seoH1: 'South India Yatra Bus Tour Package from Bangalore – 25,999/-',
    category: 'bus',
    destination: 'Thiruvannamalai, Tiruchirappalli, Madurai, Rameshwaram, Kanyakumari, Thiruvananthapuram, Alleppey & Guruvayoor',
    duration: '5N/6D',
    price: '₹25,999/-',
    numericPrice: 25999,
    minPax: 1,
    featured: true,
    image: '/rameshwaram-madurai-kanyakumari-tour-package-from-bangalore-1.webp',
    images: [
      '/rameshwaram-madurai-kanyakumari-tour-package-from-bangalore-1.webp',
      '/rameshwaram-madurai-kanyakumari-tour-package-from-bangalore-2.webp',
      '/rameshwaram-madurai-kanyakumari-tour-package-from-bangalore-3.webp',
      '/kerala-tour-package-from-bangalore.webp',
      '/rameshwaram-madurai-kanyakumari-tour-package-from-bangalore.webp'
    ],
    brochureImages: [
      '/south-india-yatra-bus-brochure-1.png',
      '/south-india-yatra-bus-brochure-2.png',
      '/south-india-yatra-bus-brochure-3.png',
      '/south-india-yatra-bus-brochure-4.png'
    ],
    description: 'Exclusive 5 Nights / 6 Days all-inclusive Deluxe A/C Pushback Bus Tour from Bangalore covering Thiruvannamalai Arunachaleeswarar (Fire Lingam), Thanjavur Brihadeeswara Temple, Srirangam Ranganathaswamy, Madurai Meenakshi Amman, Rameshwaram Ramanathaswamy (22 Theerthams bath & Spatika Linga), Dhanushkodi, Thiruchendur Murugan, Kanyakumari Amman & Vivekananda Rock, Suchindram, Thiruvananthapuram Sree Padmanabhaswamy, Jatayu Earth Center, Alleppey Backwaters & Guruvayur Sri Krishna Temple.',
    highlights: [
      'Travel in sanitized Deluxe 2+2 A/C Pushback Coach Bus from Bangalore & Return',
      'Arunachaleeswarar Temple (Agni / Fire Lingam) at Thiruvannamalai & Thanjavur Brihadeeswara Temple',
      'Sri Ranganathaswamy Temple (Srirangam) & World-Renowned Madurai Meenakshi Amman Temple',
      'Rameshwaram: Spatika Linga Darshan, 22 Sacred Wells Snan & Dhanushkodi Sightseeing',
      'Thiruchendur Murugan Sea-Shore Temple & Kanyakumari Vivekananda Rock Memorial Center & Sunset',
      'Suchindram Thanumalayan Temple & Nagercoil Nagaraja Temple',
      'Sree Anantha Padmanabhaswamy Temple in Thiruvananthapuram & Jatayu Earth Center',
      'Alleppey Backwaters Boat House Experience & Chottanikkara Bhagavathy Temple',
      'Divine Darshan of Lord Guruvayurappan at Sri Krishna Temple, Guruvayoor',
      'Dedicated Experienced Tour Manager Services throughout the 6 days',
      'Comfortable 3-Star AC Hotel Accommodations on Twin/Double Sharing Basis for 5 Nights',
      'Wholesome All Meals Included: Daily Pure Vegetarian Breakfast, Lunch & Dinner',
      '1 Litre Water Bottle Daily, Sightseeing Entry Fees & 5% Govt Tax Included'
    ],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: true,
      flights: false,
      sightseeing: true
    },
    placesBadge: '5N/6D Grand South India Bus Yatra',
    placesList: [
      { name: 'Thiruvannamalai (Arunachaleeswarar Temple - Agni / Fire Lingam)' },
      { name: 'Thanjavur (Brihadeeswara Big Temple - UNESCO Heritage)' },
      { name: 'Tiruchirappalli (Sri Ranganathaswamy Temple, Srirangam)' },
      { name: 'Madurai (Sri Meenakshi Amman & Sundareswarar Temple)' },
      { name: 'Rameshwaram (Spatika Linga, 22 Theerthams & Ramanathaswamy Temple)' },
      { name: 'Dhanushkodi (Former Indo-Ceylon Border & Kodanda Rama Temple)' },
      { name: 'Thiruchendur (Subramanya Swamy Seashore Temple)' },
      { name: 'Kanyakumari (Kanyakumari Amman Temple & Vivekananda Rock Memorial)' },
      { name: 'Suchindram & Nagercoil (Thanumalayan Temple & Nagaraja Temple)' },
      { name: 'Thiruvananthapuram (Sree Anantha Padmanabha Swamy Temple)' },
      { name: 'Jatayu Earth Center (World’s Largest Bird Sculpture)' },
      { name: 'Alleppey (Backwaters Boat House Experience)' },
      { name: 'Chottanikkara (Bhagavathy Amman Temple)' },
      { name: 'Guruvayoor (Sri Krishna Temple Darshan)' }
    ],
    inclusions: [
      'A/C PUSHPACK BUS: Sanitized 2+2 pushback coach for all travel and intercity transfers from Bangalore & return',
      'Tour Manager Services throughout the tour for assistance and personalized care',
      'Accommodation on twin/double sharing basis for 5 nights in verified 3-Star hotels',
      'All Meals (Pure Veg) – Wholesome, hygienic Breakfast, Lunch, and Dinner throughout the journey',
      'Entrance fees of all sightseeing places except Alleppey and Guruvayoor',
      'Govt Tax of 5% over and above the Tour Cost mentioned',
      '1 litre water bottle per person daily'
    ],
    exclusions: [
      'VIP Darshan at Guruvayoor',
      'House Boat ride at Alleppey (At Own Cost)',
      'Any extra cost incurred on behalf of an individual due to illness, accident, hospitalization, or any personal emergency',
      'Visa fees, Airport taxes, Govt Taxes, Fuel Surcharges and any applicability of new taxes from Govt',
      'Any increase in the rate of exchange leading to an increase in all land arrangements which may come into effect prior to departure',
      'Any other thing which is not mentioned in above itinerary'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Bangalore – Thiruvannamalai – Tiruchirappalli – Madurai',
        detail: 'Bangalore to Thiruvannamalai Departure at Night 10:00 PM. On early morning arrival at Thiruvannamalai freshen up and proceed to Arunachaleeswarar temple (Fire / Agni) darshan. After darshan have breakfast and later proceed to Brihadeeswara Temple (Thanjavur). After darshan have lunch, later proceed to visit Sri Ranganathaswamy Temple (Srirangam). After darshan later proceed to Madurai. Hotel check In. Have dinner and overnight stay in Madurai.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 2',
        title: 'Madurai – Rameshwaram',
        detail: 'Early in the morning visit Madurai Meenakshi Temple. After darshan, proceed towards Rameshwaram. Upon arrival proceed to visit Rameshwaram local sightseeing like Dhanushkodi, Kodanda Rama Temple, and other sacred temples. Return back to hotel stay in Rameshwaram. Dinner and overnight stay.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 3',
        title: 'Rameshwaram – Kanyakumari',
        detail: 'Early in the morning visit Spatika Linga Darshan and take holy bath in 22 sacred Theerth Wells, followed by Ramanathaswamy Darshan. Post breakfast proceed towards visiting Thiruchendur Murugan Temple. Proceed towards Kanyakumari. Upon arrival visit Vivekananda Rock Memorial Center. Evening visit Sunset view point. Dinner and overnight stay in Kanyakumari.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 4',
        title: 'Kanyakumari – Thiruvananthapuram',
        detail: 'Early morning visit sunrise and Kanyakumari Temple. After breakfast check out of the hotel and proceed towards Suchindram Temple & Nagercoil Nagaraja Temple. Proceed to Thiruvananthapuram. Have dinner and overnight stay in Thiruvananthapuram.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 5',
        title: 'Thiruvananthapuram – Jatayu – Alleppey',
        detail: 'Before breakfast proceed towards Thiruvananthapuram Sree Anantha Padmanabha Swamy Temple. After darshan return back to hotel, have breakfast and check out rooms. Proceed to visit Jatayu Earth Center. Later proceed to the world-famous Alleppey. Enjoy the boat house ride (at own cost). Return back to hotel, have dinner and overnight stay.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 6',
        title: 'Alleppey – Guruvayoor – Bangalore',
        detail: 'Morning after breakfast proceed towards Chottanikkara Bhagavathy Temple. After darshan proceed to Guruvayur Sri Krishna Temple (VIP darshan at own cost). After having darshan, later proceed back to Bangalore with beautiful memories and divine blessings.',
        meals: 'Breakfast, Lunch'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: '0 – 15 days before departure', fee: '100% on Net tour price' },
        { days: 'More than 15 days before departure', fee: '50% on Net tour price' }
      ],
      notes: [
        'Sai Samarth Tours will not be responsible for, or liable to refund claims arising from, flight delays or cancellations, mechanical issues, strikes/bandhs, or changes in weather conditions.',
        'Payment Policy: Package below ₹25,000 – full payment at the time of booking.',
        'Package below ₹50,000 – ₹25,000 registration amount per person at booking; balance due 45 days before departure.',
        'Package above ₹50,000 – ₹50,000 registration amount per person at booking; balance due 45 days before departure.',
        'Last-minute bookings (received within 45 days of departure) – full payment at the time of booking.'
      ]
    },
    remarks: [
      'Travel with Faith. Journey with Comfort.',
      'Personalized Service: Thoughtful planning with attention to customer comfort.',
      'Spiritual Journeys: Pilgrimage and temple tours across sacred destinations.',
      'Travel Coordination: Experienced tour coordination throughout the journey.',
      'Comfort & Clarity: Carefully planned stays, transport, meals and darshan arrangements.'
    ],
    detailedContent: {
      overview: 'Embark on the ultimate spiritual circuit of South India with Sai Samarth Tours. Our all-inclusive 5 Nights / 6 Days South India Yatra Deluxe Bus Tour departs directly from Bangalore in a sanitized, luxury 2+2 A/C Pushback coach. Covering Tamil Nadu and Kerala’s most renowned sacred shrines—Thiruvannamalai Arunachaleeswarar (Agni Sthalam), Brihadeeswara Temple, Srirangam Ranganathaswamy, Madurai Meenakshi, Rameshwaram Ramanathaswamy (22 Theerthams bath & Spatika Linga), Dhanushkodi, Thiruchendur Murugan, Kanyakumari Amman & Vivekananda Rock, Suchindram, Thiruvananthapuram Sree Padmanabhaswamy, Jatayu Nature Park, Alleppey backwaters, Chottanikkara Bhagavathy, and Guruvayur Sri Krishna Temple.',
      significance: 'This grand yatra synthesizes Shaivite, Vaishnavite, and Shakta traditions across Tamil Nadu and Kerala. From the fire element at Arunachala to the holy island of Rameshwaram, the land’s end at Kanyakumari, and the cosmic wealth of Lord Padmanabha and Guruvayurappan, pilgrims receive complete spiritual fulfilment.',
      bestTimeToVisit: 'Departures operate regularly throughout the year from Bangalore, ideally timed for early morning temple darshans and comfortable scenic highway journeys.',
      placesCovered: [
        'Arunachaleeswarar Temple, Thiruvannamalai (Agni / Fire Lingam)',
        'Brihadeeswara Temple, Thanjavur (Big Temple - UNESCO World Heritage)',
        'Sri Ranganathaswamy Temple, Srirangam (108 Divya Desam)',
        'Sri Meenakshi Amman Temple, Madurai',
        'Ramanathaswamy Jyotirlinga & 22 Sacred Wells, Rameshwaram',
        'Dhanushkodi Border & Kodanda Rama Temple',
        'Subramanya Swamy Seashore Temple, Thiruchendur',
        'Kanyakumari Amman Temple & Vivekananda Rock Memorial',
        'Thanumalayan Temple, Suchindram & Nagaraja Temple, Nagercoil',
        'Sree Anantha Padmanabha Swamy Temple, Thiruvananthapuram',
        'Jatayu Earth Center, Chadayamangalam',
        'Alleppey Backwaters & Boat House',
        'Chottanikkara Bhagavathy Temple',
        'Guruvayur Sri Krishna Temple'
      ],
      travelTips: [
        'Sanitized 2+2 A/C Pushback coach features high-back reclining seats and ample legroom for relaxed highway transit.',
        'Traditional temple dress code is required: Dhoti/Kurta for men and Saree/Salwar for women (Kerala temples like Padmanabhaswamy require traditional Mundu/Dhoti for men).',
        'All three meals (Breakfast, Lunch, Dinner) are provided in hygienic restaurants, strictly pure vegetarian.',
        '1 Litre packaged drinking water bottle provided daily per person.'
      ],
      whyChooseUs: [
        'Grand 6-Day circuit covering 14+ legendary shrines across Tamil Nadu and Kerala from Bangalore',
        'Sanitized Deluxe A/C Pushback Bus with dedicated Tour Manager on board assisting every step',
        'Verified 3-Star AC Accommodations (5 Nights) and Wholesome All Meals Included for ₹25,999/-'
      ]
    },
    faqs: [
      {
        question: 'What is the boarding point and departure time in Bangalore?',
        answer: 'The A/C Pushback bus departs from Bangalore at Night 10:00 PM on Day 1. Convenient boarding points across Bangalore include Yelahanka, Majestic / Anand Rao Circle, and Electronic City / Silk Board.'
      },
      {
        question: 'Are all meals included in the ₹25,999/- package price?',
        answer: 'Yes! All pure vegetarian meals (Breakfast, Lunch, and Dinner) are included throughout the tour, starting from Day 1 morning freshen-up and breakfast until Day 6 return transit.'
      },
      {
        question: 'What is the dress code for Padmanabhaswamy and Guruvayoor temples?',
        answer: 'For Sree Padmanabhaswamy Temple and Guruvayur Temple, men must wear a traditional Dhoti (Mundu) around the waist without shirts/vests, while women wear Sarees, Set Mundu, or traditional long skirts with blouses.'
      },
      {
        question: 'Is the 22 Theertham bathing in Rameshwaram assisted by the tour manager?',
        answer: 'Yes! Our tour manager assists the group with the 22 holy wells (Theerthams) snanam and Spatika Linga morning darshan at Ramanathaswamy Temple.'
      },
      {
        question: 'What is the payment and cancellation policy?',
        answer: 'For packages below ₹25,000, 100% full payment is required at the time of booking. Cancellations received more than 15 days before departure attract a 50% fee on net tour price; cancellations within 0–15 days attract a 100% cancellation fee.'
      }
    ],
    coordinates: { x: 50, y: 88 }
  },
  // ================= DOMESTIC JOURNEYS =================
  {
    id: 'andaman',
    title: 'Andaman Tour Package from Bangalore – Havelock Island, Radhanagar Beach & Flights',
    shortTitle: 'Andaman Islands Tour',
    seoH1: 'Andaman Tour Package from Bangalore – Havelock Island, Radhanagar Beach & Flights',
    category: 'domestic',
    destination: 'Andaman Islands (Port Blair, Havelock Island & Ross Island)',
    duration: '4N/5D',
    price: '₹44,999/-',
    numericPrice: 44999,
    minPax: 2,
    featured: true,
    image: '/andaman-islands-tour-package-from-bangalore.webp',
    description: 'Tropical Island Paradise: Direct round-trip flights from Bangalore to Port Blair, Corbyn\'s Cove Beach, historic Cellular Jail with Light & Sound Show, scenic cruise to Havelock Island, Radhanagar Beach (Asia\'s finest), Kalapathar Beach, Elephant Beach speed boat excursion, inter-island cruise ferry, and Ross Island (Netaji Subhash Chandra Bose Island).',
    highlights: [
      'Cellular Jail Visit & Captivating Light and Sound Show',
      'Radhanagar Beach (Asia\'s Finest Beach) & Kalapathar Beach',
      'Elephant Beach Speed Boat Cruise & Water Sports Hub',
      'Ross Island (Netaji Subhash Chandra Bose Island Colonial Ruins)',
      'Direct Round-Trip Flights from Bangalore & Cruise Ferry Tickets'
    ],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: true,
      flights: true,
      sightseeing: true
    },
    placesBadge: '5 Days Tropical Andaman Island Yatra',
    placesList: [
      { name: 'Port Blair (Cellular Jail, Corbyn\'s Cove & Light & Sound Show)' },
      { name: 'Havelock Island (Radhanagar Beach & Kalapathar Beach)' },
      { name: 'Elephant Beach (Speedboat Cruise & Coral Reefs)' },
      { name: 'Ross Island (Netaji Subhash Chandra Bose Island Ruins)' }
    ],
    inclusions: [
      'Roundtrip Airfares from Bengaluru (Bangalore to Port Blair roundtrip flights)',
      'All sightseeing and transfers by A/C coach',
      'Accommodation on twin/double sharing basis for 04 nights',
      'All sightseeing entry fees (including Cellular Jail Light & Sound show)',
      'Meals as mentioned in itinerary (Breakfast, Lunch, Dinner)',
      'Tour Manager service throughout',
      'Govt. taxes (5%)',
      'Ferry / Cruise Tickets between islands included',
      'Entry tickets included as per itinerary',
      'Professional Tour Manager',
      'Mineral water, coffee & tea'
    ],
    exclusions: [
      'Seat selection and meals are not included in the flight journey',
      'TCS (5% or 10%) on GST-inclusive price',
      'Water sports / activity entry fees (e.g., snorkeling, sea walking, scuba diving, jet skiing)',
      'Any personal expenses (laundry, shopping, alcohol, etc.)',
      'Expenses due to unforeseen circumstances',
      'Any services not mentioned in the inclusions'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Port Blair – Corbyn\'s Cove & Cellular Jail Light & Sound Show',
        detail: 'Airport pickup at Veer Savarkar International Airport Port Blair. Warm welcome and escort to hotel. Afternoon visit Corbyn\'s Cove Beach (9 km from city, popular for beach activities). Visit historic Cellular Jail (iconic freedom struggle monument). Evening witness the captivating 30-minute Light and Sound Show at Cellular Jail showcasing freedom struggle history. Dinner and overnight stay in Port Blair.',
        meals: 'Lunch, Dinner'
      },
      {
        day: 'Day 2',
        title: 'Port Blair – Cruise to Havelock Island (Radhanagar & Kalapathar Beaches)',
        detail: 'Transfer to Port Blair Jetty and board scenic sea cruise to Havelock Island across Bay of Bengal. Arrive in Havelock and visit Radhanagar Beach (Beach No. 7, rated among Asia\'s finest beaches for breathtaking sunset view). Visit serene Kalapathar Beach (lined with black coral rocks and golden shores). Dinner and overnight stay in Havelock.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 3',
        title: 'Havelock Island – Elephant Beach Speed Boat Excursion',
        detail: 'After breakfast, take an exhilarating speed boat ride to Elephant Beach (famous for crystal-clear turquoise waters and vibrant coral reefs). Spend day exploring white sand shores with optional water activities like snorkeling, glass-bottom boat rides, sea walks, scuba diving, and jet skiing. Evening return to resort for dinner and overnight stay in Havelock.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 4',
        title: 'Havelock – Cruise to Port Blair – Ross Island Tour',
        detail: 'After breakfast checkout and board ferry cruise back to Port Blair. Afternoon short boat ride to Ross Island (Netaji Subhash Chandra Bose Island, former British administrative headquarters). Explore colonial ruins of church, bakery, hospital, chief commissioner\'s residence reclaimed by banyan roots, freely roaming deer & peacocks, and Indian Navy museum. Return to Port Blair for dinner and overnight stay.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 5',
        title: 'Port Blair – Departure to Bangalore',
        detail: 'After breakfast, checkout from hotel and transfer to Veer Savarkar International Airport Port Blair for return flight journey to Bangalore with unforgettable memories of the Andaman Islands.',
        meals: 'Breakfast'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: 'Days 0-15', fee: '100%' },
        { days: '15 Days & Above', fee: '50%' }
      ],
      notes: [
        'Sai Samarth Tours will not refund any claims for delay or cancellation of flight, ferry cruises, weather changes, or naval harbor restrictions.',
        'Flight timings and inter-island ferry timings are subject to availability and weather conditions at the time of booking.',
        'Seats in flights and inter-island cruises will be auto assigned.'
      ]
    },
    remarks: [
      'Water Activities Note: Water sports such as scuba diving, sea walk, jet ski, and snorkeling at Elephant Beach are excluded from base package fare.',
      'All meals are provided by Sai Samarth Tours in case the flight reaches destination early morning or leaves late in the evening.',
      'The tour price mentioned for this tour is for Indian nationals only. Rates vary for NRIs or foreign nationals.',
      'NRIs & Foreign nationals must convey proper identity and submit passport copies to booking executive.',
      'Standard Check-in time of hotels in India is generally 1:30 PM and Check-out time is 10:00 AM.'
    ],
    detailedContent: {
      overview: 'Explore the tropical paradise of the Andaman Islands on this 5-day tour. Enjoy direct round-trip flights from Bangalore, visit historic Cellular Jail with Light & Sound Show in Port Blair, cruise across blue Bay of Bengal waters to Havelock Island, relax at Asia\'s famed Radhanagar Beach, visit Elephant Beach speed boat hub, and explore colonial British ruins on Ross Island.',
      significance: 'Andaman is a land of supreme natural beauty and deep national heritage—home to Cellular Jail where freedom fighters were exiled, pristine coral reefs, and untouched tropical islands.',
      bestTimeToVisit: 'October to May provides clear blue skies, calm sea cruises, and ideal water visibility for beach trips.',
      placesCovered: [
        'Cellular Jail & Light and Sound Show',
        'Corbyn\'s Cove Beach',
        'Radhanagar Beach (Beach No. 7 Havelock)',
        'Kalapathar Beach Havelock',
        'Elephant Beach Speedboat Cruise',
        'Ross Island (Netaji Subhash Chandra Bose Island)',
        'Veer Savarkar Airport Port Blair'
      ],
      travelTips: [
        'Carry valid government photo ID proof (Aadhaar / Passport) at all times for jetty harbor security checks.',
        'Water activities are optional; wear quick-dry clothing and carry extra towels for beach trips.',
        'Sunscreen, sunglasses, hat, and waterproof phone pouches are recommended for island cruises.'
      ],
      whyChooseUs: [
        'Round-trip flight tickets from Bangalore to Port Blair included',
        'Pre-booked premium Catamaran / Ferry cruise tickets for inter-island transfers',
        'All meals included (Breakfast, Lunch, Dinner)'
      ]
    },
    faqs: [
      {
        question: "Are inter-island ferry tickets included?",
        answer: "Yes, luxury catamaran/ferry cruise tickets between Port Blair and Havelock Island are included."
      },
      {
        question: "Are water sports at Elephant Beach included?",
        answer: "The speedboat ride transfer to Elephant Beach is included. Individual water sports like scuba diving or sea walk are optional at customer's own cost."
      }
    ]
  },
  {
    id: 'kashmir',
    title: 'Kashmir Tour Package from Bangalore – Srinagar Houseboat, Gulmarg Gondola & Flights',
    shortTitle: 'Kashmir Paradise Tour',
    seoH1: 'Kashmir Tour Package from Bangalore – Srinagar Houseboat, Gulmarg Gondola & Flights',
    category: 'domestic',
    destination: 'Kashmir (Srinagar, Gulmarg, Sonamarg, Pahalgam)',
    duration: '5N/6D',
    price: '₹51,999/-',
    numericPrice: 51999,
    minPax: 2,
    featured: true,
    image: '/kashmir-tour-package-from-bangalore.webp',
    description: 'Paradise on Earth: Direct round-trip flight from Bangalore, 1 night in luxury Dal Lake Houseboat & 4 nights in 3-star premium hotels, Gulmarg Gondola Cable Car Ride to Khalinmarg, Sonamarg Meadow of Gold, Pahalgam Valley (Aru, Betaab & Chandanwari), Mughal Gardens, Hazratbal Shrine, Pari Mahal, Dal Lake Shikara Ride, and Shankaracharya Temple.',
    highlights: [
      'Dal Lake Houseboat Stay & Shikara Ride',
      'Gulmarg Gondola Cable Car Ride to Khalinmarg',
      'Pahalgam Valley (Aru Valley, Betaab Valley & Chandanwari)',
      'Sonamarg (Meadow of Gold & Thajiwas Glacier View)',
      'Mughal Gardens (Nishat Bagh), Hazratbal Shrine, Pari Mahal & Shankaracharya Temple'
    ],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: true,
      flights: true,
      sightseeing: true
    },
    placesBadge: '6 Days Kashmir Paradise Yatra',
    placesList: [
      { name: 'Srinagar (Dal Lake Houseboat, Mughal Gardens & Shankaracharya Temple)' },
      { name: 'Gulmarg (Gondola Cable Car Ride & Khalinmarg)' },
      { name: 'Sonamarg (Meadow of Gold & Sindh River Valley)' },
      { name: 'Pahalgam (River Lidder, Aru Valley & Betaab Valley)' }
    ],
    inclusions: [
      'Airfares (Both Onward and Return)',
      'Transfers and Sightseeing by AC / Private vehicle',
      '3-star Premium Accommodation on a Twin/Double sharing basis (1 night stay in Houseboat in Srinagar and 4 nights stay in 3-star Premium Hotels)',
      'Entry tickets as per the itinerary',
      'Professional tour guide',
      'Gulmarg Gondola Cable Car Ride',
      'Mineral Water (1 Ltr per person per day)',
      'All Meals (Breakfast, Lunch & Dinner) For Group Packages',
      'Dal Lake Shikara Ride'
    ],
    exclusions: [
      'Travel Insurance, Tips, Laundry, etc.',
      'Any medical or evacuation expenses, and expenses due to natural climate',
      'Any service not included in the inclusions or itinerary',
      'Horse, palki, Helicopter charges',
      'Any Snow Activities in Kashmir',
      'Seat selection and meals are not included in the flight journey'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Bangalore – Srinagar (Arrival & Local Market Walk)',
        detail: 'Meeting and greeting at Kempegowda International Airport Bangalore. On arrival at Srinagar airport, transfer to check-in at hotel. Welcome drink Kashmiri Kehwa. Evening free to relax. Later in the evening enjoy local market by walk. Overnight stay in Srinagar.',
        meals: 'Dinner'
      },
      {
        day: 'Day 2',
        title: 'Srinagar – Gulmarg Gondola Ride – Srinagar',
        detail: 'After breakfast, checkout from hotel and proceed towards Gulmarg (one of the most beautiful summer resorts in the valley). On arrival at Gulmarg, check in to hotel and relax. In the afternoon, proceed to enjoy the Gondola cable car ride from Gulmarg to Khalinmarg. Return back to hotel for dinner and overnight stay in Srinagar.',
        meals: 'Breakfast, Dinner'
      },
      {
        day: 'Day 3',
        title: 'Srinagar – Sonamarg Excursion – Srinagar',
        detail: 'After breakfast, leave for a full-day excursion to Sonamarg (located at an altitude of about 9,000 ft, popularly called the "Meadow of Gold"). Enjoy the spectacular drive through valleys and mountains along the Sindh River. Option to hire ponies to visit Thajiwas Glacier. After sightseeing, return to Srinagar for dinner and overnight stay.',
        meals: 'Breakfast, Dinner'
      },
      {
        day: 'Day 4',
        title: 'Srinagar – Pahalgam (Aru & Betaab Valleys)',
        detail: 'After breakfast proceed to Pahalgam ("Valley of Shepherds"). Enjoy nature and walk around the banks of River Lidder (base camp for Amarnath Yatra). Visit Aru Valley, Betaab Valley, Chandanwari, and optional horse riding to Baisaran meadows. Overnight stay at hotel in Pahalgam.',
        meals: 'Breakfast, Dinner'
      },
      {
        day: 'Day 5',
        title: 'Pahalgam – Srinagar (Mughal Gardens & Dal Lake Shikara Ride)',
        detail: 'After breakfast transfer to Srinagar. Visit Mughal Gardens, Hazratbal Shrine (opposite Nishat Bagh on Dal Lake), and Pari Mahal. In the afternoon enjoy a scenic Shikara ride on Dal Lake to experience the beauty compared to Venice. Check in to Dal Lake Houseboat for overnight stay.',
        meals: 'Breakfast, Dinner'
      },
      {
        day: 'Day 6',
        title: 'Srinagar (Shankaracharya Temple) – Bangalore Departure',
        detail: 'After breakfast transfer to visit Shankaracharya Temple (Takht-e-Suleiman hill, dedicated to Lord Shiva, oldest shrine in Kashmir valley). Transfer to Srinagar airport to board flight for return journey to Bangalore with sweet memories.',
        meals: 'Breakfast'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: 'Days 0-15', fee: '100%' },
        { days: '15 Days & Above', fee: '50%' }
      ],
      notes: [
        'Important Note: Kindly carry POST-PAID SIM CARD for your travel, as pre-paid SIM cards will not function in Jammu & Kashmir.',
        'Sai Samarth Tours will not refund any claims for delay or cancellation of flight, mechanical problems, strikes, bandhs, or weather changes.',
        'Flight timings are subject to availability at the time of booking.',
        'Seats in the flights will be auto assigned by respective airlines.'
      ]
    },
    remarks: [
      'Important Note: Kindly carry POST-PAID SIM CARD for your travel, as pre-paid SIM cards will not function in Jammu & Kashmir.',
      'All meals are provided by Sai Samarth Tours in case the flight reaches destination early morning or leaves late in the evening.',
      'The tour price mentioned for this tour is for Indian nationals only. Rates vary for NRIs or foreign nationals.',
      'NRIs & Foreign nationals must convey proper identity and submit passport copies to booking executive.',
      'Standard Check-in time of hotels in India is generally 1:30 PM and Check-out time is 10:00 AM.'
    ],
    detailedContent: {
      overview: 'Experience Paradise on Earth with our 6-day Kashmir Paradise Tour Package. Enjoy direct flight transfers from Bangalore, stay 1 night in a traditional Dal Lake Houseboat and 4 nights in 3-star premium hotels, ride the famous Gulmarg Gondola Cable Car to Khalinmarg, explore Sonamarg Meadow of Gold, Pahalgam valleys, Mughal Gardens, and historic Shankaracharya Temple.',
      significance: 'Kashmir is celebrated worldwide for its breathtaking alpine scenery, tranquil Dal Lake, ancient Shiva shrines like Shankaracharya Temple, and rich Assamese & Kashmiri heritage.',
      bestTimeToVisit: 'April to October offers lush greenery and blooming flowers, while December to February transforms Kashmir into a white snow wonderland.',
      placesCovered: [
        'Dal Lake Houseboat & Shikara Ride',
        'Gulmarg Gondola Cable Car Ride (Khalinmarg)',
        'Sonamarg (Meadow of Gold & Sindh River)',
        'Pahalgam (River Lidder, Aru Valley & Betaab Valley)',
        'Mughal Gardens (Nishat Bagh & Shalimar Bagh)',
        'Hazratbal Shrine & Pari Mahal',
        'Shankaracharya Temple (Takht-e-Suleiman)'
      ],
      travelTips: [
        'Important: Pre-paid SIM cards do not work in Jammu & Kashmir; carry a post-paid SIM card.',
        'Carry warm clothing / jacket even during summer months for high altitude spots like Gulmarg & Sonamarg.',
        'Follow tour manager guidelines during horse riding and pony rides in Pahalgam.'
      ],
      whyChooseUs: [
        'Round-trip flight transfers from Bangalore with airport assistance',
        'Authentic 1-night Dal Lake Houseboat stay included',
        'Gulmarg Gondola cable car ride tickets included in package'
      ]
    },
    faqs: [
      {
        question: "Is Gulmarg Gondola cable car ticket included in the package?",
        answer: "Yes, Gondola cable car ride tickets are included in the package as mentioned in the itinerary."
      },
      {
        question: "Does pre-paid SIM card work in Kashmir?",
        answer: "No, pre-paid SIM cards from other states will not work in J&K due to security regulations. Please carry a post-paid SIM card."
      }
    ]
  },
  {
    id: 'leh-ladakh',
    title: 'Leh Ladakh Tour Package from Bangalore – Pangong Lake, Nubra Valley & Flights',
    shortTitle: 'Leh Ladakh Expedition',
    seoH1: 'Leh Ladakh Tour Package from Bangalore – Pangong Lake, Nubra Valley & Flights',
    category: 'domestic',
    destination: 'Ladakh (Leh, Khardung La, Nubra Valley, Turtuk, Pangong Lake)',
    duration: '6N/7D',
    price: '₹60,999/-',
    numericPrice: 60999,
    minPax: 2,
    featured: true,
    image: '/leh-ladakh-tour-package-from-bangalore.webp',
    description: 'The Land of High Passes: Direct round-trip flight to Leh, acclimatization stay, Hall of Fame, Gurudwara Pathar Sahib, Magnetic Hill, Indus-Zanskar Sangam, Alchi & Hemis Monasteries, Shanti Stupa, Leh Palace, Rancho School (3 Idiots), Khardung La Pass (highest motorable road), Nubra Valley, Turtuk Village (India-Pakistan border), and day trip to Pangong Lake via Chang La Pass.',
    highlights: [
      'Pangong Lake Day Trip via Chang La Pass',
      'Nubra Valley & Khardung La Pass (Highest Motorable Road)',
      'Turtuk Village (Last Indian Village on Indo-Pak Border)',
      'Hall of Fame Light & Sound Show, Magnetic Hill & Sangam',
      'Shanti Stupa, Leh Palace, Hemis & Alchi Monasteries'
    ],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: true,
      flights: true,
      sightseeing: true
    },
    placesBadge: '7 Days Leh Ladakh High Altitude Expedition',
    placesList: [
      { name: 'Leh (Shanti Stupa, Leh Palace, Hemis & Alchi Monasteries)' },
      { name: 'Magnetic Hill & Sangam (Confluence of Zanskar & Indus)' },
      { name: 'Nubra Valley via Khardung La Pass' },
      { name: 'Turtuk Village (Indo-Pak Border)' },
      { name: 'Pangong Lake via Chang La Pass' }
    ],
    inclusions: [
      'Airfares (Both Onward & Return)',
      'Baggage Allowance as per airline policy',
      'Travel by comfortable non-A/C small vehicles (for mountain terrain)',
      'Accommodation in comfortable hotels on twin/triple/single sharing basis for 06 nights',
      'All Meals – Morning tea/coffee, breakfast, lunch, evening tea/coffee with cookies/snacks, dinner and Water Bottle (1 Litre) per person per day',
      'Guide & driver tips, hotel & restaurant tips, permits/entrance fees for all sightseeing places to be visited',
      'Entry tickets included as per itinerary'
    ],
    exclusions: [
      'Seat selection and meals are not included in the flight journey',
      'Increase in rate of exchange leading to land arrangement cost increase prior to departure',
      'Cost of pre or post tour hotel accommodation',
      'Extra expenses (route change, airline change, date change, accommodation) due to unforeseen force majeure',
      'Cost of insurance for 60 years and above',
      'Porterage, laundry, telephone charges, shopping, wines & alcoholic beverages, personal items/drinks',
      'Extra costs incurred on behalf of an individual due to illness, accident, hospitalization, or personal emergency'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Leh & Acclimatization Rest',
        detail: 'Morning arrival at Leh Airport. Warm welcome by representative and transfer to hotel. Check-in and rest to acclimatize to high altitude. Afternoon lunch at hotel. Post-lunch continue resting or gentle stroll. Evening welcome briefing and leisure time. Dinner and overnight stay at hotel in Leh.',
        meals: 'Lunch, Dinner'
      },
      {
        day: 'Day 2',
        title: 'Local Leh Sightseeing (Hall of Fame, Magnetic Hill & Sangam)',
        detail: 'Morning breakfast at hotel. Visit Hall of Fame Museum (maintained by Indian Army), Gurudwara Pathar Sahib, gravity-defying Magnetic Hill, and Sangam (Confluence of Zanskar & Indus Rivers). Afternoon lunch en route. Explore ancient Alchi Monastery. Evening attend Light & Sound Show at Hall of Fame. Dinner and overnight stay at hotel in Leh.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 3',
        title: 'Leh Heritage Tour (Shanti Stupa, Leh Palace & Hemis)',
        detail: 'Morning breakfast at hotel. Visit white-domed Shanti Stupa for panoramic views, historic Leh Palace, Sindhu Ghat, and Rancho School (Druk White Lotus School from "3 Idiots"). Afternoon lunch. Visit Hemis Monastery (largest and wealthiest monastery in Ladakh). Return to Leh for dinner and overnight stay.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 4',
        title: 'Leh to Nubra Valley via Khardung La Pass',
        detail: 'Morning breakfast at hotel. Depart for Nubra Valley, crossing Khardung La Pass (one of the highest motorable roads in the world). Afternoon lunch en route. Check-in at Nubra Valley hotel/camp. Optional camel rides or ATV rides. Dinner and overnight stay in Nubra Valley.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 5',
        title: 'Nubra Valley – Visit Turtuk Village – Leh',
        detail: 'Morning breakfast at hotel/camp. Visit Turtuk Village, the last village on the Indian side of the border with Pakistan. Afternoon lunch in Turtuk Village. Return drive to Leh. Evening dinner and overnight stay at hotel in Leh.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 6',
        title: 'Day Trip to Pangong Lake via Chang La Pass – Leh',
        detail: 'Morning early breakfast at hotel. Depart for a day trip to Pangong Lake via Chang La Pass. Afternoon lunch at a scenic spot near Pangong Lake. Enjoy mesmerizing views of the blue lake and surrounding mountains. Return to Leh for dinner and overnight stay.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 7',
        title: 'Checkout & Leh Airport Departure',
        detail: 'Morning breakfast at hotel. Checkout from hotel and transfer to Leh Airport for return flight departure to Bangalore carrying unforgettable memories.',
        meals: 'Breakfast'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: 'Days 0-15', fee: '100%' },
        { days: '15 Days & Above', fee: '50%' }
      ],
      notes: [
        'Sai Samarth Tours will not refund any claims for delay or cancellation of flight, mechanical problems, strikes, bandhs, or weather changes.',
        'Flight timings are subject to availability at the time of booking.',
        'Seats in the flights will be auto assigned by respective airlines.'
      ]
    },
    remarks: [
      'High Altitude Note: Complete rest on Day 1 is mandatory to acclimatize to high altitude oxygen levels in Leh.',
      'All meals are provided by Sai Samarth Tours in case the flight reaches destination early morning or leaves late in the evening.',
      'The tour price mentioned for this tour is for Indian nationals only. Rates vary for NRIs or foreign nationals.',
      'NRIs & Foreign nationals must convey proper identity and submit passport copies to booking executive.',
      'Standard Check-in time of hotels in India is generally 1:30 PM and Check-out time is 10:00 AM.'
    ],
    detailedContent: {
      overview: 'Conquer the high-altitude wilderness of Ladakh on this 7-day expedition. Experience the high-altitude blue waters of Pangong Lake via Chang La, cross Khardung La Pass (highest motorable road), explore double-hump camel sand dunes in Nubra Valley, visit Turtuk Village on the Indo-Pak border, Magnetic Hill, Sangam, and historic Buddhist monasteries.',
      significance: 'Ladakh is known as "Little Tibet", home to ancient Vajrayana Buddhist monasteries (Hemis, Alchi), serene stupas, and dramatic high-altitude Himalayan landscapes.',
      bestTimeToVisit: 'May to September offers comfortable weather, clear roads across Khardung La & Chang La, and blooming mountain valleys.',
      placesCovered: [
        'Pangong Lake & Chang La Pass',
        'Khardung La Pass & Nubra Valley',
        'Turtuk Village (Indo-Pak Border)',
        'Hall of Fame & Light/Sound Show',
        'Magnetic Hill & Sangam (Zanskar & Indus)',
        'Shanti Stupa & Historic Leh Palace',
        'Sindhu Ghat & Rancho School',
        'Hemis & Alchi Monasteries'
      ],
      travelTips: [
        'Mandatory Acclimatization: Rest completely on Day 1 to avoid Acute Mountain Sickness (AMS).',
        'Stay well hydrated throughout the tour with water and warm beverages.',
        'Carry sunscreen, sunglasses, lip balm, and warm layers for high altitude passes.'
      ],
      whyChooseUs: [
        'Round-trip flight transfers from Bangalore to Leh with airport transfers',
        'Experienced mountain drivers and local guides',
        'All meals included (Morning tea/coffee, Breakfast, Lunch, Evening snacks, Dinner)'
      ]
    },
    faqs: [
      {
        question: "Is acclimatization required on arrival in Leh?",
        answer: "Yes, Day 1 is completely reserved for rest and acclimatization to high altitude oxygen levels in Leh."
      },
      {
        question: "Are inner line permits and entry tickets included?",
        answer: "Yes, inner line permits, guide tips, driver tips, hotel tips, and entry tickets for all itinerary places are included."
      }
    ]
  },
  {
    id: 'golden-triangle',
    title: 'Golden Triangle Tour Package from Bangalore – Delhi, Agra Taj Mahal, Jaipur & Flights',
    shortTitle: 'Golden Triangle Tour',
    seoH1: 'Golden Triangle Tour Package from Bangalore – Delhi, Agra Taj Mahal, Jaipur & Flights',
    category: 'domestic',
    destination: 'Rajasthan, UP & Delhi (Jaipur, Agra, Mathura, Vrindavan, Delhi)',
    duration: '5N/6D',
    price: '₹44,999/-',
    numericPrice: 44999,
    minPax: 2,
    featured: true,
    image: '/golden-triangle-tour-package-from-bangalore.webp',
    description: 'Iconic Golden Triangle & Braj Bhoomi Circuit: Direct flight from Bangalore to Jaipur, Hawa Mahal, Jantar Mantar, City Palace, Amber Fort, Jaigarh Fort, Nahargarh Fort, World-famous Taj Mahal & Agra Fort, Shri Krishna Janmabhoomi in Mathura, Prem Mandir & Bankey Bihari in Vrindavan, Red Fort, Rajghat, India Gate, Rashtrapati Bhavan, Akshardham, Qutub Minar, and Lotus Temple in Delhi.',
    highlights: [
      'Jaipur Forts & Palaces (Amber Fort, Jaigarh, Nahargarh & City Palace)',
      'World-Famous Taj Mahal & Agra Fort on Yamuna River',
      'Shri Krishna Janmabhoomi (Mathura) & Prem Mandir (Vrindavan)',
      'Red Fort, Rajghat, India Gate & Rashtrapati Bhavan (Delhi)',
      'Akshardham Temple, UNESCO Qutub Minar & Lotus Temple'
    ],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: true,
      flights: true,
      sightseeing: true
    },
    placesBadge: '6 Days Golden Triangle Heritage Tour',
    placesList: [
      { name: 'Jaipur (Hawa Mahal, City Palace, Amber & Jaigarh Forts)' },
      { name: 'Agra (World-Famous Taj Mahal & Agra Fort)' },
      { name: 'Mathura & Vrindavan (Shri Krishna Janmabhoomi & Prem Mandir)' },
      { name: 'Delhi (Red Fort, India Gate, Akshardham & Qutub Minar)' }
    ],
    inclusions: [
      'To and from economy class air travel for Bangalore to Bangalore tour guests (Airfare, Airport taxes & Visa Fees)',
      'Baggage Allowance as per airline policy',
      'Entry tickets if any',
      'Tour Manager services throughout the trip',
      'Entrance fees of all sightseeing places to be visited from inside',
      'All Meals – Breakfast, Lunch & Dinner',
      'Cost of internal airfare as mentioned in itinerary',
      'Transfers and sightseeing by A/C coach',
      'Accommodation on Twin/Double sharing basis for 05 nights',
      'Govt Tax of 5% over and above the Tour Cost mentioned'
    ],
    exclusions: [
      'Seat selection and meals are not included in the flight journey',
      'Any increase in Airfare, Airport taxes, Govt Taxes, Fuel Surcharges & new Govt tax applicability',
      'Any up gradation in Airline class or hotel room category',
      'Increase in rate of exchange leading to land arrangement cost increase prior to departure',
      'Cost of pre or post tour hotel accommodation',
      'Entry tickets for water games and activities',
      'Extra expenses (route change, airline change, date change, accommodation) due to force majeure',
      'Porterage, laundry, telephone charges, shopping, alcoholic beverages & personal items/drinks',
      'Extra costs incurred on behalf of an individual due to illness, accident, hospitalization, or personal emergency',
      'Services or activity charges other than those included in group tour itinerary',
      'Entry Tickets inside the Taj Mahal'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Bangalore – Jaipur (Hawa Mahal, Jantar Mantar & City Palace)',
        detail: 'On arrival at Jaipur International Airport (JAI), receive a warm reception and transfer to Jaipur sightseeings. Visit Hawa Mahal ("Palace of Winds"), Jantar Mantar (astronomical observatory built by Maharaja Sawai Jai Singh II). Post lunch check in to hotel, fresh up and visit City Palace, Birla Mandir, and local shopping. Dinner and overnight stay in Jaipur.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 2',
        title: 'Jaipur Forts Sightseeing (Amber Fort, Jaigarh & Nahargarh)',
        detail: 'After breakfast, proceed for Jaipur fort sightseeings: Amber Fort (fortified palace built by Raja Man Singh), Jaigarh Fort (built by Jai Singh II to protect Amer Fort complex), and Nahargarh Fort (standing on Aravalli Hills edge). Return to hotel for dinner and overnight stay in Jaipur.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 3',
        title: 'Jaipur – Agra (Taj Mahal & Agra Fort)',
        detail: 'In the morning checkout and proceed to Agra (230 km / 4.5 hrs). On arrival in Agra, check in to hotel, fresh up and visit world-famous Taj Mahal, followed by Agra Fort (historic seat of Mughal Empire on Yamuna River). Dinner and overnight stay in Agra.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 4',
        title: 'Agra – Mathura – Vrindavan – Delhi',
        detail: 'After breakfast, checkout and proceed to Mathura. Visit Shri Krishna Janmabhoomi Temple. Proceed to Vrindavan (10 km) to visit Prem Mandir (stunning white marble temple) and Bankey Bihari Temple. Transfer to Delhi for dinner and overnight stay in Delhi.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 5',
        title: 'Full Day Delhi Sightseeing',
        detail: 'After breakfast, proceed for Delhi sightseeings: Red Fort, Rajghat (Mahatma Gandhi memorial), India Gate (WWI soldier memorial), drive past Rashtrapati Bhavan & Parliament House, and visit Akshardham Temple in the evening. Dinner and overnight stay in Delhi.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 6',
        title: 'Delhi Sightseeing (Qutub Minar & Lotus Temple) – Bangalore Departure',
        detail: 'After breakfast, checkout and visit 12th-century Qutub Minar (UNESCO World Heritage Site) and Lotus Temple. Post lunch, leisure time for shopping before transfer to Indira Gandhi International Airport (DEL) for return flight to Bangalore with sweet memories.',
        meals: 'Breakfast, Lunch, Dinner'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: 'Days 0-15', fee: '100%' },
        { days: '15 Days & Above', fee: '50%' }
      ],
      notes: [
        'Sai Samarth Tours will not refund any claims for delay or cancellation of flight, mechanical problems, strikes, bandhs, or weather changes.',
        'Flight timings are subject to availability at the time of booking.',
        'Seats in the flights will be auto assigned by respective airlines.'
      ]
    },
    remarks: [
      'All meals are provided by Sai Samarth Tours in case the flight reaches destination early morning or leaves late in the evening.',
      'The tour price mentioned for this tour is for Indian nationals only. Rates vary for NRIs or foreign nationals.',
      'NRIs & Foreign nationals must convey proper identity and submit passport copies to booking executive.',
      'Standard Check-in time of hotels in India is generally 1:30 PM and Check-out time is 10:00 AM.'
    ],
    detailedContent: {
      overview: 'Experience India\'s iconic Golden Triangle circuit combined with sacred Braj Bhoomi (Mathura & Vrindavan). Marvel at Jaipur\'s majestic pink architecture & hilltop forts, Agra\'s eternal Taj Mahal & Agra Fort, Mathura & Vrindavan\'s Lord Krishna shrines, and Delhi\'s historic UNESCO monuments.',
      significance: 'The Golden Triangle connects three of India\'s most historically and culturally significant cities (Jaipur, Agra, Delhi) alongside the holy birthplace of Lord Krishna in Mathura.',
      bestTimeToVisit: 'October to March offers pleasant weather for walking through forts, palaces, and monument complexes.',
      placesCovered: [
        'Hawa Mahal, City Palace & Jantar Mantar (Jaipur)',
        'Amber Fort, Jaigarh Fort & Nahargarh Fort',
        'Taj Mahal & Agra Fort (Agra)',
        'Shri Krishna Janmabhoomi (Mathura) & Prem Mandir (Vrindavan)',
        'Red Fort, Rajghat, India Gate & Rashtrapati Bhavan (Delhi)',
        'Akshardham Temple, Qutub Minar & Lotus Temple'
      ],
      travelTips: [
        'Entry tickets inside the Taj Mahal main mausoleum are excluded / optional.',
        'Wear comfortable walking shoes for fort inclines and large monument grounds.',
        'Respect dress codes when visiting active temples in Vrindavan, Mathura & Delhi.'
      ],
      whyChooseUs: [
        'Round-trip flight transfers from Bangalore to Jaipur & return from Delhi',
        'Hygienic 3-star deluxe hotel stays across Jaipur, Agra & Delhi',
        'All meals included (Breakfast, Lunch, Dinner)'
      ]
    },
    faqs: [
      {
        question: "Is entry inside Taj Mahal included?",
        answer: "Sightseeing of Taj Mahal from outside/premises is included. Main mausoleum inner entry tickets are optional/extra as per ASI guidelines."
      },
      {
        question: "Are Mathura and Vrindavan visited during the trip?",
        answer: "Yes, on Day 4 we visit Shri Krishna Janmabhoomi in Mathura and Prem Mandir & Bankey Bihari in Vrindavan en route to Delhi."
      }
    ]
  },
  {
    id: 'rajasthan',
    title: 'Rajasthan Tour Package from Bangalore – Royal Forts, Desert Safari & Flights',
    shortTitle: 'Royal Rajasthan Tour',
    seoH1: 'Rajasthan Tour Package from Bangalore – Royal Forts, Desert Safari & Flights',
    category: 'domestic',
    destination: 'Rajasthan (Udaipur, Nathdwara, Jodhpur, Jaisalmer, Pushkar, Jaipur)',
    duration: '7N/8D',
    price: '₹60,999/-',
    numericPrice: 60999,
    minPax: 2,
    featured: true,
    image: '/rajasthan-tour-package-from-bangalore.webp',
    description: 'Grand Royal Odyssey of Rajasthan: Direct round-trip flights from Bangalore, Srinathji Temple & 369ft Statue of Belief in Nathdwara, City Palace & Fateh Sagar boat ride in Udaipur, Umaid Bhawan Palace & Mehrangarh Fort in Jodhpur, Sam Sand Dunes desert stay & Patwon Ki Haveli in Jaisalmer, sacred Brahma Temple & Lake in Pushkar, Jal Mahal, Hawa Mahal, Jantar Mantar, Jaigarh Fort & Amber Fort in Jaipur.',
    highlights: [
      'Nathdwara Shrinathji Temple & World\'s 369ft Tallest Shiva Statue (Statue of Belief)',
      'Udaipur City Palace, Jagdish Mandir & Fateh Sagar Lake Boat Ride',
      'Jodhpur Mehrangarh Fort & Umaid Bhawan Palace Art-Deco Heritage',
      'Jaisalmer Golden Fort, Patwon Ki Haveli & Sam Sand Dunes Desert Stay',
      'World\'s Only Brahma Temple & Holy Lake Dip in Pushkar',
      'Jaipur Heritage (Amber Fort, Jaigarh Fort, Jal Mahal, Hawa Mahal & Jantar Mantar)'
    ],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: true,
      flights: true,
      sightseeing: true
    },
    placesBadge: '8 Days Grand Royal Rajasthan Yatra',
    placesList: [
      { name: 'Udaipur & Nathdwara (City Palace & Shrinathji Temple)' },
      { name: 'Jodhpur (Mehrangarh Fort & Umaid Bhawan Palace)' },
      { name: 'Jaisalmer (Golden Fort & Sam Sand Dunes Desert Stay)' },
      { name: 'Pushkar (World\'s Only Lord Brahma Temple & Sacred Lake)' },
      { name: 'Jaipur (Amber Fort, Jaigarh, Jal Mahal & Hawa Mahal)' }
    ],
    inclusions: [
      'To and from economy class air travel for Bangalore-to-Bangalore tour guests (Airfare, Airport taxes & Visa Fees)',
      'Baggage Allowance as per airline policy',
      'Tour Manager Services throughout the tour',
      'Entrance fees of all sightseeing places to be visited from inside',
      'All Meals – Breakfast, Lunch & Dinner',
      'Cost of internal airfare as mentioned in itinerary',
      'Transfers and sightseeing by A/C vehicle',
      'Accommodation on Twin/Double sharing basis for 07 nights in 3-star Premium Hotels / Desert Tents',
      'Govt Tax of 5% over and above the Tour Cost mentioned',
      'Professional Tour Manager throughout the tour'
    ],
    exclusions: [
      'TCS (5% or 10%) applicable on GST inclusive price',
      'Any increase in Airfare, Airport taxes, Govt Taxes, Fuel Surcharges & new Govt tax applicability',
      'Entry tickets for optional activities, horse ride, river rafting, desert camel safari / Jeep safari ride at Sam sand dunes (Own cost)',
      'Up gradation in Airline class or hotel room category',
      'Cost of Air ticket deviation charges & Safari ride at Ranthambore National Park',
      'Increase in rate of exchange leading to land arrangement cost increase prior to departure',
      'Cost of pre or post tour hotel accommodation',
      'Extra expenses (route change, airline change, date change, accommodation) due to force majeure',
      'Porterage, laundry, telephone charges, shopping, wines & alcoholic beverages, personal items',
      'Extra costs incurred on behalf of an individual due to illness, accident, hospitalization, or personal emergency',
      'Seat selection and meals are not included in the flight journey'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Bangalore – Udaipur – Nathdwara Excursion (Shrinathji & Statue of Belief)',
        detail: 'Flight from Bangalore to Udaipur Airport. Meet and greet on arrival. Have breakfast and proceed towards Nathdwara (46 km). Visit Srinathji Temple (7-year-old child avatar of Lord Krishna, 12th-century self-manifested black stone deity). Visit "Statue of Belief" (awe-inspiring 369 ft tall Shiva statue, one of the largest in the world). Transfer to hotel for check-in. Dinner and overnight stay in Udaipur.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 2',
        title: 'Udaipur Full Day City of Lakes Sightseeing',
        detail: 'After breakfast, proceed to visit City Palace, Jagdish Mandir, and Saheliyon ki Bari. Enjoy evening boat ride over Fateh Sagar Lake witnessing scenic Aravalli mountain reflections. Return to hotel for dinner and overnight stay in Udaipur.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 3',
        title: 'Udaipur – Jodhpur Transfer (Umaid Bhawan & Mehrangarh Fort)',
        detail: 'After breakfast, checkout and proceed to Jodhpur (249 km / 5 hrs). On arrival, check in to hotel and visit Umaid Bhawan Palace (built in 1944 in art-deco and Indo-colonial style). Visit grand Mehrangarh Fort (one of India\'s largest forts with rich museum artifacts). Dinner and overnight stay in Jodhpur.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 4',
        title: 'Jodhpur – Jaisalmer Sand Dunes & Desert Camp Stay',
        detail: 'After breakfast, checkout and proceed to Jaisalmer (266 km / 5 hrs). Arrive at Sam Sand Dunes. Experience desert sunset views with optional camel ride or Jeep safari ride (own cost). Check in for an authentic desert tent / hotel stay with traditional Rajasthani folk music, dance & dinner. Overnight stay in Jaisalmer.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 5',
        title: 'Jaisalmer Golden Fort Tour – Return to Jodhpur',
        detail: 'Visit Jaisalmer Fort (famous living Golden Fort built of yellow sandstone shimmering like a mirage). Visit Patwon Ki Haveli (group of 5 intricately carved 18th-century Jain mansions). Post sightseeing, proceed to Jodhpur (180 km / 4 hrs). Check in to hotel for dinner and overnight stay in Jodhpur.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 6',
        title: 'Jodhpur – Pushkar (Brahma Temple & Sacred Lake Dip)',
        detail: 'After breakfast, checkout and proceed to Pushkar (180 km / 3.5 hrs). Check in to hotel, fresh up. In the evening visit famous Rangji Temple, Gayatri Temple (Shakti Peeth), Saraswati Temple, and sacred Pushkar Lake. Visit world\'s only Brahma Temple (dedicated to Lord Brahma in white marble). Dinner and overnight stay in Pushkar.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 7',
        title: 'Pushkar – Jaipur Pink City Tour (Jal Mahal, Hawa Mahal & City Palace)',
        detail: 'Travel to Jaipur, the Pink City (142 km / 3 hrs). Start sightseeing at Jal Mahal (palace in the middle of Man Sagar Lake). Visit famous Hawa Mahal ("Palace of Winds"), Jantar Mantar (UNESCO World Heritage astronomical site), and serene white marble City Palace. Dinner and overnight stay in Jaipur.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 8',
        title: 'Jaipur Forts Sightseeing (Amber Fort & Jaigarh) – Bangalore Departure',
        detail: 'After breakfast, checkout and visit Jaigarh Fort (home to world\'s largest cannon on wheels Jaivana), Amber Fort (majestic hilltop fortress with Maota Lake view), Albert Hall Museum (oldest museum in Rajasthan), and Birla Temple. Transfer to Jaipur International Airport for return flight to Bangalore with royal memories.',
        meals: 'Breakfast, Lunch'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: 'Days 0-15', fee: '100%' },
        { days: '15 Days & Above', fee: '50%' }
      ],
      notes: [
        'Sai Samarth Tours will not refund any claims for delay or cancellation of flight, mechanical problems, strikes, bandhs, or weather changes.',
        'Flight timings are subject to availability at the time of booking.',
        'Seats in the flights will be auto assigned by respective airlines.'
      ]
    },
    remarks: [
      'All meals are provided by Sai Samarth Tours in case the flight reaches destination early morning or leaves late in the evening.',
      'The tour price mentioned for this tour is for Indian nationals only. Rates vary for NRIs or foreign nationals.',
      'NRIs & Foreign nationals must convey proper identity and submit passport copies to booking executive.',
      'Standard Check-in time of hotels in India is generally 1:30 PM and Check-out time is 10:00 AM.'
    ],
    detailedContent: {
      overview: 'Embark on the ultimate 8-day royal journey across Rajasthan. Fly directly from Bangalore to explore 5 iconic destinations: Udaipur\'s serene lakes, Nathdwara\'s Shrinathji & 369ft Statue of Belief, Jodhpur\'s towering Mehrangarh Fort, Jaisalmer\'s Golden Fort & Sam Sand Dunes, Pushkar\'s sacred Brahma Temple, and Jaipur\'s grand hilltop forts.',
      significance: 'Rajasthan represents the pinnacle of Indian royalty, bravery, and architectural splendor—featuring UNESCO World Heritage hill forts, sacred pilgrimage lakes, and golden desert traditions.',
      bestTimeToVisit: 'October to March offers cool desert breezes and ideal weather for sightseeing across forts and palaces.',
      placesCovered: [
        'Nathdwara Shrinathji Temple & Statue of Belief (369 ft)',
        'Udaipur City Palace, Jagdish Temple & Fateh Sagar Lake',
        'Jodhpur Mehrangarh Fort & Umaid Bhawan Palace',
        'Jaisalmer Golden Fort & Sam Sand Dunes Desert Camp',
        'Patwon Ki Haveli Jaisalmer',
        'Pushkar Brahma Temple & Sacred Pushkar Lake',
        'Jaipur Jal Mahal, Hawa Mahal & Jantar Mantar',
        'Amber Fort, Jaigarh Fort & Albert Hall Museum'
      ],
      travelTips: [
        'Camel / Jeep safari at Sam Sand Dunes is optional at customer\'s own expense.',
        'Wear comfortable slip-on shoes for temple visits in Pushkar and Nathdwara.',
        'Sunscreen, hat, and sunglasses are recommended for daytime desert excursions.'
      ],
      whyChooseUs: [
        'Round-trip flight transfers from Bangalore to Udaipur & return from Jaipur',
        'Handpicked 3-star premium hotel stay + 1-night authentic desert tent stay in Jaisalmer',
        'All meals included throughout the 8-day tour'
      ]
    },
    faqs: [
      {
        question: "Is desert camp stay included in Jaisalmer?",
        answer: "Yes! On Day 4 we provide an authentic desert tent / hotel stay at Sam Sand Dunes with Rajasthani cultural music and dance."
      },
      {
        question: "Is the Statue of Belief in Nathdwara visited?",
        answer: "Yes, on Day 1 we visit the 369 ft tall Statue of Belief (Lord Shiva statue) in Nathdwara alongside Shrinathji Temple."
      }
    ]
  },
  {
    id: 'kerala',
    title: 'Kerala Tour Package from Bangalore – Munnar, Alleppey Houseboat & Flights',
    shortTitle: 'Kerala Tour Package',
    seoH1: 'Kerala Tour Package from Bangalore – Munnar, Alleppey Houseboat & Flights',
    category: 'domestic',
    destination: 'Kerala (Cochin, Munnar, Thekkady, Alleppey)',
    duration: '4N/5D',
    price: '₹34,999/-',
    numericPrice: 34999,
    minPax: 2,
    featured: true,
    image: "/kerala-tour-package-from-bangalore.webp",
    description: 'God\'s Own Country Tour: Round-trip flights from Bangalore to Cochin, scenic drive to Munnar tea & spice plantations, Cheeyappara Waterfalls, Eravikulam National Park (Rajamalai), Mattupetty Dam, Echo Point, Periyar Wildlife Sanctuary Tiger Reserve & Lake boat cruise in Thekkady, and overnight luxury Alleppey Houseboat Backwater Cruise.',
    highlights: [
      'Munnar Tea Plantations, Tea Museum & Cheeyappara Waterfalls',
      'Rajamalai Eravikulam National Park & Anamudi Peak View',
      'Mattupetty Dam, Lake Boating & Echo Point',
      'Thekkady Periyar Wildlife Sanctuary & Spice Plantations',
      'Overnight Deluxe Alleppey Houseboat Backwater Cruise (All Meals Onboard)'
    ],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: true,
      flights: true,
      sightseeing: true
    },
    placesBadge: '5 Days Scenic Kerala Backwaters & Hill Station Yatra',
    placesList: [
      { name: 'Munnar (Tea Gardens, Eravikulam & Mattupetty Dam)' },
      { name: 'Thekkady (Periyar Wildlife Sanctuary & Spice Tour)' },
      { name: 'Alleppey (Luxury Houseboat Backwater Cruise)' },
      { name: 'Cochin (Airport Transfers & Fort Kochi Enroute)' }
    ],
    inclusions: [
      'Airfares (Both Onward and Return)',
      'Transfers and Sightseeing by A/C Coach / Private vehicle',
      '3-star Premium Accommodation on a Twin/Double sharing basis (Including 1 night overnight stay in Alleppey Houseboat)',
      'Entry tickets as per the itinerary',
      'Meals - (MAPAI Plan: Breakfast & Dinner, plus All Meals onboard Houseboat)',
      'Mineral water (1 Litre per person per day)',
      'Professional tour guide service',
      'Roundtrip Air Fares'
    ],
    exclusions: [
      'Any medical or evacuation expenses, and expenses due to natural climate',
      'Any service not included in the inclusions or itinerary',
      'Seat selection and meals are not included in the flight journey',
      'Travel Insurance, Tips, Laundry, etc.'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Bangalore – Cochin – Munnar',
        detail: 'Flight from Bangalore to Cochin Airport. On arrival at Cochin airport, meet and assist by representative. Proceed to Munnar (130 km / 4 hrs). Enroute visit tea and spice plantations, Cheeyappara Waterfalls, and scenic mountain viewpoints. Arrive in Munnar, check into hotel. Enjoy evening at leisure. Dinner and overnight stay at hotel in Munnar.',
        meals: 'Dinner'
      },
      {
        day: 'Day 2',
        title: 'Full Day Munnar Sightseeing',
        detail: 'After breakfast, proceed for full-day sightseeing across Munnar: Echo Point, Kundala Lake and Kundala Dam, Mattupetty Lake and Mattupetty Dam, Munnar Tea Gardens, Tea Museum & Factory, Blossom Park, Pothamedu View Point, Hydel Park, and Rajamalai Eravikulam National Park (home to endangered Nilgiri Tahr). Optional Kathakali & Kalaripayattu performance at Punarjani Village. Dinner and overnight stay at hotel in Munnar.',
        meals: 'Breakfast, Dinner'
      },
      {
        day: 'Day 3',
        title: 'Munnar – Thekkady (Periyar Tiger Reserve)',
        detail: 'After breakfast, proceed to Thekkady (90 km / 3 hrs). Check in to hotel and relax. In the afternoon, visit Periyar Wildlife Sanctuary & Tiger Reserve. Enjoy boat cruise on Periyar Lake to spot wild elephants, deer, and birds. Visit cardamom, pepper, tea, and coffee spice plantations. Dinner and overnight stay at hotel in Thekkady.',
        meals: 'Breakfast, Dinner'
      },
      {
        day: 'Day 4',
        title: 'Thekkady – Alleppey (Houseboat Backwater Cruise)',
        detail: 'Morning after breakfast, proceed to Alleppey (140 km / 4 hrs). Check in for an overnight stay on a traditional Kerala Houseboat. Sail through a maze of backwater canals witnessing village scenes, paddy fields, coconut palms, and local life. Meals onboard: Lunch, Evening Tea & Snacks, Dinner, and next morning\'s Breakfast. Overnight stay on houseboat anchored in backwaters.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 5',
        title: 'Alleppey – Cochin Airport – Bangalore Departure',
        detail: 'After breakfast on the houseboat, checkout and transfer to Cochin International Airport for your return flight to Bangalore with sweet memories of God\'s Own Country.',
        meals: 'Breakfast'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: 'Days 0-15', fee: '100%' },
        { days: '15 Days & Above', fee: '50%' }
      ],
      notes: [
        'Sai Samarth Tours will not refund any claims for delay or cancellation of flight, mechanical problems, strikes, bandhs, or weather changes.',
        'Flight timings are subject to availability at the time of booking.',
        'Seats in the flights will be auto assigned by respective airlines.'
      ]
    },
    remarks: [
      'All meals are provided by Sai Samarth Tours in case the flight reaches destination early morning or leaves late in the evening.',
      'The tour price mentioned for this tour is for Indian nationals only. Rates vary for NRIs or foreign nationals.',
      'NRIs & Foreign nationals must convey proper identity and submit passport copies to booking executive.',
      'Standard Check-in time of hotels in India is generally 1:30 PM and Check-out time is 10:00 AM.'
    ],
    detailedContent: {
      overview: 'Experience God\'s Own Country on this 5-day tour of Kerala. Take direct flights from Bangalore to Cochin, drive through rolling tea estates in Munnar, explore Periyar Tiger Reserve in Thekkady, and cruise the peaceful backwaters of Alleppey on a private deluxe houseboat.',
      significance: 'Kerala is renowned as God\'s Own Country for its emerald backwaters, lush Western Ghats, spice gardens, Ayurvedic heritage, and traditional art forms like Kathakali.',
      bestTimeToVisit: 'September to March offers cool mountain climate in Munnar and ideal backwater cruising conditions in Alleppey.',
      placesCovered: [
        'Munnar Tea Gardens & Tea Museum',
        'Rajamalai Eravikulam National Park (Nilgiri Tahr)',
        'Mattupetty Dam, Lake & Echo Point',
        'Thekkady Periyar Wildlife Sanctuary & Lake Cruise',
        'Cardamom, Pepper & Coffee Spice Plantations',
        'Alleppey Backwaters Luxury Houseboat Cruise'
      ],
      travelTips: [
        'Houseboat check-in time is 12:00 PM and check-out is 9:00 AM next morning.',
        'Carry light cottons for backwaters and light woolens/sweaters for Munnar hill station nights.',
        'Eravikulam National Park entry tickets require advance online slot allocation during peak tourist seasons.'
      ],
      whyChooseUs: [
        'Round-trip flight transfers from Bangalore to Cochin with dedicated AC cab',
        'Overnight Deluxe Houseboat stay in Alleppey backwaters with all meals onboard included',
        'Hygienic 3-star deluxe hotel stays in Munnar & Thekkady'
      ]
    },
    faqs: [
      {
        question: "Are all meals included during the Alleppey Houseboat stay?",
        answer: "Yes! Welcome drink, Lunch, Evening Tea & Snacks, Dinner, and Breakfast are fully included onboard the houseboat."
      },
      {
        question: "Are flight tickets from Bangalore included?",
        answer: "Yes, round-trip economy airfares between Bangalore and Cochin are included in the package."
      }
    ]
  },
  {
    id: 'goa',
    title: 'Goa Tour Package from Bangalore – North & South Goa Beaches, Resort & Flights',
    shortTitle: 'Goa Beach Tour',
    seoH1: 'Goa Tour Package from Bangalore – North & South Goa Beaches, Resort & Flights',
    category: 'domestic',
    destination: 'Goa (North Goa & South Goa)',
    duration: '2N/3D',
    price: '₹19,999/-',
    numericPrice: 19999,
    minPax: 2,
    featured: true,
    image: '/goa-beach-tour-package-from-bangalore.webp',
    description: 'Sun, Sand & Heritage Gateway: Round-trip flights from Bangalore, North Goa beaches (Calangute, Baga & Anjuna), historic Fort Aguada, South Goa heritage (UNESCO Basilica of Bom Jesus & Se Cathedral), authentic Goan cuisine, and vibrant seaside markets.',
    highlights: [
      'North Goa Famous Beaches (Calangute, Baga & Anjuna)',
      'South Goa UNESCO Heritage Monuments (Basilica of Bom Jesus)',
      '17th Century Portuguese Fort Aguada & Lighthouse View',
      'Thrilling Watersports & Authentic Goan Seafood/Cuisine',
      'Direct Round-Trip Flights from Bangalore'
    ],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: true,
      flights: true,
      sightseeing: true
    },
    placesBadge: '3 Days Goa Coastal Getaway',
    placesList: [
      { name: 'North Goa (Calangute, Baga & Fort Aguada)' },
      { name: 'South Goa (Old Goa UNESCO Churches & Miramar Beach)' },
      { name: 'Panjim (Mandovi Riverfront & Local Shopping)' }
    ],
    inclusions: [
      'Airfares (Both Onward and Return)',
      'Transfers and Sightseeing by A/C vehicle',
      '3-star Premium Accommodation on a Twin/Double sharing basis for 02 nights',
      'Entry tickets as per the itinerary',
      'Meals - (MAPI Plan: Breakfast, Lunch & Dinner)'
    ],
    exclusions: [
      'Seat selection and meals are not included in the flight journey',
      'Professional Tourist Guide',
      'Mineral water, Coffee/Tea, Shopping',
      'Travel Insurance, Tips, Laundry, etc.',
      'Any medical or evacuation expenses, and expenses due to natural climate',
      'Any service not included in the inclusions or itinerary',
      'Water sports activities & Mandovi river cruise ticket charges'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Bangalore – Arrival in Goa & Evening Market Exploration',
        detail: 'Flight from Bangalore to Goa Airport (Dabolim / MOPA). On arrival, airport pickup and transfer to 3-star premium resort/hotel. Check-in and relax. Evening free at leisure to explore local area, beach shacks, and vibrant flea markets. Dinner and overnight stay at hotel in Goa.',
        meals: 'Dinner'
      },
      {
        day: 'Day 2',
        title: 'Full Day Goa Sightseeing (North & South Goa Highlights)',
        detail: 'After breakfast, proceed for full-day sightseeing in Goa. Visit Fort Aguada (17th-century Portuguese lighthouse and fortress), famous North Goa beaches (Calangute, Baga, Anjuna), and South Goa UNESCO heritage sites including Basilica of Bom Jesus and Se Cathedral in Old Goa. Enjoy authentic Goan cuisine for lunch. Evening free for beach activities and sunset viewing. Dinner and overnight stay at hotel in Goa.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 3',
        title: 'Goa Shopping & Departure to Bangalore',
        detail: 'After breakfast, check out from hotel. Enjoy free time for last-minute souvenir shopping in Panjim or local beach flea markets. Transfer to Goa Airport for return journey to Bangalore carrying fond memories of sun, sand, and sea.',
        meals: 'Breakfast'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: 'Days 0-15', fee: '100%' },
        { days: '15 Days & Above', fee: '50%' }
      ],
      notes: [
        'Sai Samarth Tours will not refund any claims for delay or cancellation of flight, mechanical problems, strikes, bandhs, or weather changes.',
        'Flight timings are subject to availability at the time of booking.',
        'Seats in the flights will be auto assigned by respective airlines.'
      ]
    },
    remarks: [
      'All meals are provided by Sai Samarth Tours in case the flight reaches destination early morning or leaves late in the evening.',
      'The tour price mentioned for this tour is for Indian nationals only. Rates vary for NRIs or foreign nationals.',
      'NRIs & Foreign nationals must convey proper identity and submit passport copies to booking executive.',
      'Standard Check-in time of hotels in India is generally 1:30 PM and Check-out time is 10:00 AM.'
    ],
    detailedContent: {
      overview: 'Unwind in India\'s favorite beach capital on this 3-day Goa Tour. Enjoy direct flights from Bangalore, stay in 3-star premium beach accommodation, explore historic Fort Aguada, marvel at UNESCO-listed Basilica of Bom Jesus in Old Goa, and soak in the sun at Baga and Calangute beaches.',
      significance: 'Goa is famous for its unique blend of Indian and Portuguese cultures, centuries-old churches, golden palm-fringed coastlines, and laid-back beach lifestyle.',
      bestTimeToVisit: 'November to February for pleasant beach weather, vibrant festivals, and water sports activities.',
      placesCovered: [
        'Fort Aguada & Lighthouse View',
        'Calangute, Baga & Anjuna Beaches',
        'Basilica of Bom Jesus (UNESCO Heritage)',
        'Se Cathedral & Old Goa Monuments',
        'Panjim City & Mandovi River Promenade'
      ],
      travelTips: [
        'Carry light beachwear, flip-flops, sunscreen, and sunglasses.',
        'Water sports like banana ride, jet ski, and parasailing are optional at customer\'s own cost.',
        'Maintain reverence when visiting sacred heritage churches in Old Goa.'
      ],
      whyChooseUs: [
        'Round-trip flight transfers from Bangalore to Goa with airport assistance',
        '3-star premium resort stay near North Goa beaches',
        'Included meal plan (Breakfast, Lunch, Dinner)'
      ]
    },
    faqs: [
      {
        question: "Are flight tickets from Bangalore included?",
        answer: "Yes, onward and return flight airfares between Bangalore and Goa are included."
      },
      {
        question: "Is water sports included in the package?",
        answer: "Water sports activities are optional at beach spots at customer's own expense."
      }
    ]
  },
  {
    id: 'himachal',
    title: 'Himachal Pradesh Tour Package from Bangalore – Shimla, Manali, Rohtang & Flights',
    shortTitle: 'Himachal Pradesh Tour',
    seoH1: 'Himachal Pradesh Tour Package from Bangalore – Shimla, Manali, Rohtang & Flights',
    category: 'domestic',
    destination: 'Himachal Pradesh (Shimla, Kullu, Manali, Solang Valley, Chandigarh)',
    duration: '6N/7D',
    price: '₹39,999/-',
    numericPrice: 39999,
    minPax: 2,
    featured: true,
    image: '/himachal-pradesh-tour-package-from-bangalore.webp',
    description: 'Majestic Himalayan Mountain Tour: Round-trip flights from Bangalore, colonial charm of Shimla & Kufri, scenic Pinjore Gardens, Kullu Valley rafting & shawl factories, snow-capped Solang Valley & Atal Tunnel in Manali, Hadimba Devi Temple, Vashisht Hot Springs, and Rock Garden in Chandigarh.',
    highlights: [
      'Shimla Mall Road, Ridge & Kufri Snow Point Sightseeing',
      'Solang Valley Snow Sports, Zorbing & Paragliding',
      'Atal Tunnel (World\'s Longest Highway Tunnel at 10,000 ft)',
      'Kullu Valley Rafting, Saffron Fields & Shawl Weaving Centers',
      'Hadimba Devi Temple, Vashisht Hot Springs & Chandigarh Rock Garden'
    ],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: true,
      flights: true,
      sightseeing: true
    },
    placesBadge: '7 Days Scenic Himachal & Manali Valley Tour',
    placesList: [
      { name: 'Shimla & Kufri (Mall Road, Ridge & Green Valley)' },
      { name: 'Kullu (Kullu Valley Rafting & Vaishno Devi Temple)' },
      { name: 'Manali (Hadimba Temple, Vashisht & Club House)' },
      { name: 'Solang Valley & Atal Tunnel' },
      { name: 'Chandigarh (Rock Garden & Sukhna Lake)' }
    ],
    inclusions: [
      'To and from economy class air travel for Bangalore-to-Bangalore tour guests (Airfare, Airport taxes & Visa Fees)',
      'Baggage Allowance as per airline policy',
      'Tour Manager Services throughout the tour',
      'Entrance fees of all sightseeing places visited from inside',
      'All Meals (Breakfast, Lunch & Dinner)',
      'Transfers and sightseeing by A/C coach / private vehicle',
      'Accommodation on Twin/Double sharing basis for 06 nights',
      'Govt Tax of 5% over and above the Tour Cost mentioned'
    ],
    exclusions: [
      'Seat selection and meals are not included in the flight journey',
      'Visa fees, Airport taxes, Govt taxes, Fuel Surcharges & new Govt tax applicability',
      'Up gradation in Airline class or hotel room category',
      'Cost of Air ticket deviation charges',
      'Increase in rate of exchange leading to land arrangement cost increase prior to departure',
      'Cost of pre or post tour hotel accommodation',
      'Extra expenses (route change, airline change, date change, accommodation) due to force majeure',
      'Porterage, laundry, telephone, shopping, alcoholic beverages & personal food/drinks',
      'Individual medical, accident, hospitalization, or personal emergency costs',
      'Anything not explicitly mentioned in the Inclusions column',
      'Rohtang Pass NGT permit & adventure activity charges (paragliding, skiing, zorbing)'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Bangalore – Chandigarh – Shimla',
        detail: 'Flight from Bangalore to Chandigarh Airport. On arrival, meet our representative and transfer to Shimla (110 km / 4 hrs). Enroute visit Pinjore Gardens and enjoy scenic views of the Shivalik Hills. Check in to hotel, fresh up. Evening walk on Shimla Mall Road, Ridge, and Christ Church. Dinner and overnight stay in Shimla.',
        meals: 'Lunch, Dinner'
      },
      {
        day: 'Day 2',
        title: 'Shimla & Kufri Excursion',
        detail: 'After breakfast, proceed for a full-day excursion to Kufri (famous winter sports destination and apple orchards). Visit Himalayan Wildlife Zoo, Mahasu Peak, and Green Valley viewpoint. Return to Shimla for shopping at Lakkar Bazaar and Scandal Point. Dinner and overnight stay in Shimla.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 3',
        title: 'Shimla – Kullu Valley – Manali',
        detail: 'After breakfast, checkout and proceed to Manali (250 km / 7 hrs) via Kullu Valley. Enroute visit Pandoh Dam, Hanogi Mata Temple, Kullu Vaishno Devi Temple, and famous Kullu Shawl Weaving Factory. Option for white-water river rafting in River Beas. Arrive in Manali, check in to hotel for dinner and overnight stay.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 4',
        title: 'Manali Local Sightseeing',
        detail: 'After breakfast, visit famous Hadimba Devi Temple (surrounded by majestic Deodar cedar forests), Vashisht Hot Sulphur Springs and Temple, Club House, Tibetan Monastery, and Van Vihar. Evening stroll and shopping at Manali Mall Road. Dinner and overnight stay in Manali.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 5',
        title: 'Manali – Solang Valley & Atal Tunnel Excursion',
        detail: 'After breakfast, proceed to Solang Valley (famous for adventure sports such as paragliding, zorbing, cable car rides, and snow activities). Drive through engineering marvel Atal Tunnel (world\'s longest highway tunnel above 10,000 ft) to Sissu in Lahaul Valley. Return to Manali for dinner and overnight stay.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 6',
        title: 'Manali – Chandigarh Transfer',
        detail: 'After breakfast, checkout from hotel and proceed to Chandigarh (300 km / 8 hrs). Enroute lunch. Arrive in Chandigarh, visit Rose Garden or Sukhna Lake in the evening. Check in to hotel for dinner and overnight stay in Chandigarh.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 7',
        title: 'Chandigarh (Rock Garden) – Bangalore Departure',
        detail: 'After breakfast, checkout from hotel and visit famous Rock Garden (created by Nek Chand out of industrial waste) and Sukhna Lake. Post lunch, transfer to Chandigarh Airport for return flight to Bangalore with wonderful memories of Himachal.',
        meals: 'Breakfast, Lunch'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: 'Days 0-15', fee: '100%' },
        { days: '15 Days & Above', fee: '50%' }
      ],
      notes: [
        'Sai Samarth Tours will not refund any claims for delay or cancellation of flight, mechanical problems, strikes, bandhs, or weather changes.',
        'Flight timings are subject to availability at the time of booking.',
        'Seats in the flights will be auto assigned by respective airlines.'
      ]
    },
    remarks: [
      'All meals are provided by Sai Samarth Tours in case the flight reaches destination early morning or leaves late in the evening.',
      'The tour price mentioned for this tour is for Indian nationals only. Rates vary for NRIs or foreign nationals.',
      'NRIs & Foreign nationals must convey proper identity and submit passport copies to booking executive.',
      'Standard Check-in time of hotels in India is generally 1:30 PM and Check-out time is 10:00 AM.'
    ],
    detailedContent: {
      overview: 'Experience the magic of Himachal Pradesh on this comprehensive 7-day tour. From colonial British architecture on Shimla Mall Road to snow adventures in Solang Valley, scenic drives through Atal Tunnel to Lahaul, Kullu river rafting, and Chandigarh Rock Garden.',
      significance: 'Himachal Pradesh is Devbhumi (Land of Gods), boasting pristine Himalayan peaks, sacred rivers (Beas, Sutlej), ancient wood-carved temples like Hadimba Devi, and serene pine forests.',
      bestTimeToVisit: 'March to June for pleasant summer weather and flower blooms; October to February for snow experiences.',
      placesCovered: [
        'Shimla Ridge, Mall Road & Christ Church',
        'Kufri Snow Point & Himalayan Zoo',
        'Kullu Valley, Beas River & Shawl Factories',
        'Hadimba Temple, Vashisht Hot Springs & Club House (Manali)',
        'Solang Valley & Atal Tunnel (10,000 ft)',
        'Chandigarh Rock Garden & Sukhna Lake'
      ],
      travelTips: [
        'Carry warm woolens and jackets as temperatures drop in evening hours across Shimla and Manali.',
        'Pre-booking of Rohtang Pass NGT permits or electric vehicle passes is required for Rohtang trips.',
        'Wear comfortable sports/walking shoes for mountain trails and step inclines.'
      ],
      whyChooseUs: [
        'Round-trip flight transfers from Bangalore to Chandigarh with private AC cab',
        'Handpicked 3-star premium hotel stays in Shimla, Manali & Chandigarh',
        'All meals included (Breakfast, Lunch, Dinner)'
      ]
    },
    faqs: [
      {
        question: "Is Atal Tunnel visited during the trip?",
        answer: "Yes! On Day 5 we drive through Atal Tunnel (world's longest highway tunnel above 10,000 ft) to Sissu in Lahaul Valley."
      },
      {
        question: "Are adventure activities in Solang Valley included?",
        answer: "Sightseeing transfers to Solang Valley are included. Individual adventure sports like paragliding, zorbing, or skiing are optional at customer's own cost."
      }
    ]
  },

  // ================= INTERNATIONAL JOURNEYS =================
  {
    id: 'bhutan',
    title: 'Bhutan Tour Package from Bangalore – Thimphu, Paro Tiger’s Nest & Flights',
    shortTitle: 'Bhutan Tour Package',
    seoH1: 'Bhutan Tour Package from Bangalore – Thimphu, Paro Tiger’s Nest & Flights',
    category: 'international',
    destination: 'Bhutan (Phuentsholing, Thimphu, Punakha, Paro)',
    duration: '6N/7D',
    price: '₹65,999/-',
    numericPrice: 65999,
    minPax: 2,
    featured: true,
    image: '/bhutan-tour-package-from-bangalore.webp',
    description: 'Land of the Thunder Dragon (Bhutan): Scenic road transfers from Bagdogra/Phuentsholing to Thimphu, Punakha Dzong, Dochu-La-Pass, Chhimi Lhakhang Fertility Temple, and the iconic Tiger\'s Nest (Paro Taktsang) hike.',
    highlights: [
      'Tiger\'s Nest Monastery (Paro Taktsang) Hike',
      'Punakha Dzong & Suspension Bridge',
      'Dochu-La-Pass (3,150m) Himalayan Panorama View',
      'Chhimi Lhakhang (Temple of Fertility)',
      'Kuensel Phodrang (Buddha Statue) & Folk Heritage Museum'
    ],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: true,
      flights: true,
      sightseeing: true
    },
    placesBadge: '7 Days 15+ Sightseeings',
    placesList: [
      { name: 'Phuentsholing (Gateway of Bhutan)' },
      { name: 'Thimphu (Capital City)' },
      { name: 'Punakha & Wangdue' },
      { name: 'Paro Valley & Tiger Nest' }
    ],
    inclusions: [
      'Airfares (Both Onward & Return)',
      'Transfers and sightseeing by A/c Coach',
      'Accommodation on Twin/Double sharing basis for 06 nights',
      'All Breakfast, Lunch and Dinner meals included',
      'Professional Tourist Guide',
      'Packaged drinking water per day 1ltr per person'
    ],
    exclusions: [
      'Coffee / Tea, Shopping',
      'Travel Insurance / Tips, Laundry etc.',
      'Auto charges if any',
      'Entry fee if any',
      'Any medical, evacuation expenses & expenses occur due to natural climate',
      'Any other services which are not included in INCLUSIONS.'
    ],
    sampleItinerary: [
      {
        day: 'Day 01',
        title: 'Bagdogra – Phuentsholing',
        detail: 'Arrival at Bagdogra International Airport and transfer to Phuentsholing (The Gateway of Bhutan by road from India). Phuentsholing is a thriving commercial center on the northern edge of the Indian Plains. Check-in to the hotel, dinner and overnight stay at Phuentsholing.\n\nSightseeing Notes:\n1. Kharbandi Gate :- Free\n2. Gompa Mandir :- Free',
        meals: 'Dinner'
      },
      {
        day: 'Day 02',
        title: 'Phuentsholing – Thimphu (170 kms / 6 hr)',
        detail: 'After breakfast complete the immigration formalities and transfer to Thimphu (7,710 ft.) – (170 KMS. 6 hrs Approx) the capital city of Bhutan. Check in at the hotel, dinner and overnight stay at Thimphu.\n\nSightseeing Notes:\n1. Waterfall :- Free\n2. Chukha Dam View :- Free\n3. Gedu Business College :- Free',
        meals: 'Breakfast, Dinner'
      },
      {
        day: 'Day 03',
        title: 'Thimphu – Punakha – Night Stay Paro',
        detail: 'After breakfast drive to Punakha / Wangdue, on the way stop at Dochu-La-Pass (3150 mts.) to view higher Himalayas. Arrival at Punakha, check in at hotel and later by afternoon visit Punakha Dzong - built in 1637 by Zhabdrung Ngawang Namgyal, for many years until the time of the second king, it served as the seat of the Government. The Dzong was named Druk Pungthang Dechen Phodrang (Palace of Great Happiness). Punakha is still the winter residence of Je-Khenpo and King Jigme Dorji Wangchuck convened the first National Assembly here in 1952, after that take a short excursion trip to visit Chhimi Lhakhang - "The Temple of Fertility" built by Lama Drukpa Kuenley, and return back to hotel, dinner and stay overnight at Paro.\n\nSightseeing Notes & Entry Fees:\n1. Punakha Dzong :- Rs. 500/-\n2. Dochula Pass :- Free\n3. Suspension Bridge :- Free\n4. River Rafting :- Rs. 1700/- (6pax – Rs. 10,000)\n5. Fertility Temple Entrance Fee :- Rs. 500/- (For those not doing river rafting)',
        meals: 'Breakfast, Dinner'
      },
      {
        day: 'Day 04',
        title: 'Thimphu local Sightseeing',
        detail: 'Thimphu the capital of Bhutan is home of Royal family. After breakfast start for Thimphu sightseeing, a short fresh n up and for visit Kuensel Phodrang (Buddha Statue) a place for refreshing with a huge statue of Buddha, National Memorial Chorten (Monument) & Folk Heritage Museum, afternoon visit Sangaygang View Point, Changangkha Monastery, Tribal dance at Paro resort, dinner and stay overnight at Thimphu.\n\nSightseeing Notes & Entry Fees:\n1. Buddha Point :- Free\n2. Sangaygang View :- Free\n3. Tashi Chho Dzong View :- Free\n4. Zilukha Nunnery :- Free\n5. Memorial Chorten :- Fee Rs. 500/-\n6. National Museum Fee :- Rs. 300/-',
        meals: 'Breakfast, Dinner'
      },
      {
        day: 'Day 05',
        title: 'Paro local sightseeing (Tiger Nest Hike)',
        detail: 'After breakfast visit Hiking the Tiger nest (those who will not be going to Tiger nest can do Chele la Pass – entry free), lunch after that local Paro shopping visit. Overnight stay at Paro.\n\nSightseeing Notes & Entry Fees:\n1. Ta Dzong :- Rs. 500/-\n2. National Museum :- Rs. 300/-\n3. Rinpung Dzong :- Rs. 300/-\n4. Tiger Nest :- Rs. 1000/-',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 06',
        title: 'Paro – Phuentsholing (180 kms / 7 hr)',
        detail: 'Early morning breakfast, transfer from Paro to Phuentsholing - A drive of nearly 160 km, check-in to hotel, lunch enroute stop at Santokhe village visit, and later in the evening proceed to Phuentsholing shopping and return back to the hotel, dinner, stay overnight at the hotel in Phuentsholing.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 07',
        title: 'Phuentsholing – IXB Airport (Bagdogra)',
        detail: 'After Breakfast, finish the immigration formalities, checkout from the Hotel and transfer to Bagdogra International Airport with the sweet memories of the tour.',
        meals: 'Breakfast'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: 'Days 0-15', fee: '100%' },
        { days: '15 Days & Above', fee: '50%' }
      ],
      notes: [
        'Sai Samarth Tours will not refund any claims for delay or cancellation of flight, mechanical problems, strikes, bandhs, or weather changes.',
        'Flight timings are subject to availability at the time of booking.',
        'Seats in the flights will be auto assigned by respective airlines.'
      ]
    },
    remarks: [
      'All meals are provided by Sai Samarth Tours in case the flight reaches destination early morning or leaves late in the evening.',
      'The tour price mentioned for this tour is for Indian nationals only. Rates vary for NRIs or foreign nationals.',
      'NRIs & Foreign nationals must convey proper identity and submit passport copies to booking executive.',
      'Standard Check-in time of hotels in India is generally 1:30 PM and Check-out time is 10:00 AM.'
    ]
  },
  {
    id: 'nepal',
    title: 'Nepal Tour Package from Bangalore – Pashupatinath, Muktinath Temple & Flights',
    shortTitle: 'Nepal Pilgrimage Tour',
    seoH1: 'Nepal Tour Package from Bangalore – Pashupatinath, Muktinath Temple & Flights',
    category: 'international',
    destination: 'Nepal (Kathmandu, Pokhara, Muktinath, Jomsom, Lumbini, Bhairahawa)',
    duration: '6N/7D',
    price: '₹75,999/-',
    numericPrice: 75999,
    minPax: 2,
    featured: true,
    image: '/nepal-muktinath-pashupatinath-tour-package-from-bangalore.webp',
    description: 'Sacred Himalayan Pilgrimage: Pashupatinath Temple, Jalnarayan Temple, Muktinath Dham Pilgrimage, Manakamana Cable Car, Lumbini (Birthplace of Gautam Buddha), Fewa Lake boat ride, and Gorakhnath Temple via Gorakhpur.',
    highlights: [
      'Pashupatinath Temple & Guheshwori Shakti Peeth Darshan',
      'Muktinath Dham Pilgrimage (200km from Pokhara by Scorpio Jeep)',
      'Manakamana Temple Visit by Scenic Cable Car / Ropeway',
      'Lumbini - Birthplace of Gautam Buddha',
      'Fewa Lake Boat Ride & Gupteshwor Mahadev Cave'
    ],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: true,
      flights: true,
      sightseeing: true
    },
    placesBadge: '7 Days Complete Nepal Yatra',
    placesList: [
      { name: 'Kathmandu (Pashupatinath & Durbar Sq)' },
      { name: 'Pokhara (Fewa Lake & Bindavasini)' },
      { name: 'Muktinath & Jomsom (Himalayan Dham)' },
      { name: 'Lumbini (Gautam Buddha Birthplace)' }
    ],
    inclusions: [
      'Pick up from Gorakhpur by Tempo Traveler / bus or similar vehicle',
      'Nepal Transfers & sightseeing by 35 seated bus',
      'Pokhara Muktinath by Non AC Scorpio (5 pax each in Jeep)',
      'Permit for Muktinath',
      'Daily Breakfast & Dinner at Hotel',
      'Lunch on the way at outside restaurant',
      'Hotel stay on Dbl/Triple sharing basis as per program (Kathmandu: Hotel Le Himalaya 2N, Pokhara: Hotel Lakeside Retreat 2N, Jomsom: Hotel Sunrise 1N, Bhairahawa: Hotel Asian Buddha 1N)',
      'Entrance fee at Monuments',
      'Professional tourist Guide',
      'Ropeway ride at Manakamana',
      'Boat ride in Fewa Lake',
      'Daily 1ltr water bottle in Bus'
    ],
    exclusions: [
      'Laundry Service, Bottled drinks',
      'Tips for staff, guide & driver, Personal Travel Insurance',
      'Your personal Expenses, Extra activities',
      'Any other services which are not included in INCLUSIONS.'
    ],
    sampleItinerary: [
      {
        day: 'Day 01',
        title: 'Arrival & Transfer to Kathmandu',
        detail: 'Upon arrival at Airport, you will be met by our representative & before check in you will be briefed about your tour program, then transfer to hotel, check in to the hotel, dinner and overnight stay at the hotel in Kathmandu (Hotel Le Himalaya or similar).',
        meals: 'Dinner'
      },
      {
        day: 'Day 02',
        title: 'Kathmandu City Tour',
        detail: 'After breakfast proceeds for the Kathmandu city tour which covers Pashupatinath Temple, Jalnaryan Temple, Guheshwori, Kathmandu Durbar Square & Swoyambhunath Stupa, then return back to the hotel, dinner and stay overnight at the hotel in Kathmandu.',
        meals: 'Breakfast, Dinner'
      },
      {
        day: 'Day 03',
        title: 'Kathmandu – Manakamana – Pokhara',
        detail: 'After breakfast, proceed to visit the most famous Manakamana Temple Visit by rope way, and then proceed to Pokhara, check in to the hotel, dinner and stay overnight at the hotel in Pokhara (Hotel Lakeside Retreat or similar).',
        meals: 'Breakfast, Dinner'
      },
      {
        day: 'Day 04',
        title: 'Pokhara – Mukthinath – Jomsom',
        detail: 'Today early morning at 6am, take packed breakfast & transfer to Muktinath (200Km from Pokhara which takes 8 hrs to reach by 4x4 Scorpio Jeep), take darshan & return to Jomsom, check in to the hotel, dinner and stay overnight at the hotel in Jomsom (Hotel Sunrise or similar).',
        meals: 'Breakfast, Dinner'
      },
      {
        day: 'Day 05',
        title: 'Jomsom – Pokhara Sightseeing',
        detail: 'After breakfast, proceed to visit most famous Bindavasini temple, Gupteshwor mahadev & Fewa Lake (with boat ride), and then return back to the hotel, dinner and stay overnight at the hotel in Pokhara.',
        meals: 'Breakfast, Dinner'
      },
      {
        day: 'Day 06',
        title: 'Pokhara – Lumbini – Bhairahawa',
        detail: 'After Breakfast, check out from the hotel, and visit Lumbini (birthplace of Gautam Buddha), and then proceed to Bhairahawa, check in to the hotel, relax, have dinner and stay overnight at the hotel in Bhairahawa (Hotel Asian Buddha or similar).',
        meals: 'Breakfast, Dinner'
      },
      {
        day: 'Day 07',
        title: 'Bhairahawa – Gorakhpur Departure',
        detail: 'After breakfast, proceed to visit Bhairahawa, via Gorakhnath Temple, later Sunauli border, clear border formalities, then transfer to Gorakhpur airport for your return journey with the blessings of Muktinath and sweet memories of the trip.',
        meals: 'Breakfast'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: 'Days 0-15', fee: '100%' },
        { days: '15 Days & Above', fee: '50%' }
      ],
      notes: [
        'Sai Samarth Tours will not refund any claims for delay or cancellation of flight, mechanical problems, strikes, bandhs, or weather changes.',
        'Flight timings are subject to availability at the time of booking.',
        'Seats in the flights will be auto assigned by respective airlines.'
      ]
    },
    remarks: [
      'Hotel Accommodations: Kathmandu (Hotel Le Himalaya 2N), Pokhara (Hotel Lakeside Retreat 2N), Jomsom (Hotel Sunrise 1N), Bhairahawa (Hotel Asian Buddha 1N).',
      'All meals are provided by Sai Samarth Tours in case the flight reaches destination early morning or leaves late in the evening.',
      'The tour price mentioned for this tour is for Indian nationals only. Rates vary for NRIs or foreign nationals.',
      'NRIs & Foreign nationals must convey proper identity and submit passport copies to booking executive.',
      'Standard Check-in time of hotels in India is generally 1:30 PM and Check-out time is 10:00 AM.'
    ]
  },
  {
    id: 'sri-lanka',
    title: 'Sri Lanka Tour Package from Bangalore – Ramayana Trail, Colombo, Kandy & Flights',
    shortTitle: 'Sri Lanka Ramayana Trail',
    seoH1: 'Sri Lanka Tour Package from Bangalore – Ramayana Trail, Colombo, Kandy & Flights',
    category: 'international',
    destination: 'Sri Lanka (Colombo, Kandy, Nuwara Eliya & Bentota)',
    duration: '5N/6D',
    price: '₹48,999/-',
    numericPrice: 48999,
    minPax: 2,
    image: '/sri-lanka-tour-package-from-bangalore.webp',
    description: 'Walk the sacred footsteps of the Ramayana and discover emerald tea plantations, ancient Buddhist temples, and pristine golden beaches in Sri Lanka from Bangalore.',
    highlights: [
      'Sacred Ramayana Trail Sites (Seetha Amman Temple & Ashok Vatika)',
      'Temple of the Sacred Tooth Relic in Kandy',
      'Scenic Nuwara Eliya Tea Gardens & Ramboda Falls',
      'Madu River Mangrove Boat Safari & Bentota Beach Stay',
      'Colombo City Heritage Tour & Gangaramaya Temple'
    ],
    inclusions: [
      'Round-trip economy flights from Bangalore (BLR to CMB to BLR)',
      '5 Nights Deluxe AC Accommodation in 3-Star/4-Star Hotels',
      'Daily Buffet Breakfast and Indian Vegetarian Dinners',
      'All Sightseeing and intercity transfers by Private AC Coach',
      'English/Hindi speaking professional tour guide throughout',
      'Entry tickets to Kandy Tooth Relic Temple and Pinnawala Elephant Sanctuary'
    ],
    exclusions: [
      'Sri Lanka ETA Tourist Visa fee',
      'Any personal expenses, laundry, tips or beverages',
      'Lunches and items not specified in inclusions',
      'Travel insurance and excess baggage charges'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Colombo – Pinnawala Elephant Orphanage – Transfer to Kandy',
        desc: 'Board your morning flight from Bangalore to Colombo Bandaranaike International Airport. Meet our Sai Samarth tour manager upon arrival and proceed towards Kandy. En route visit Pinnawala Elephant Orphanage to observe elephants bathing and feeding. Check into your deluxe hotel in Kandy. Enjoy an evening cultural dance show and a peaceful dinner.'
      },
      {
        day: 'Day 2',
        title: 'Kandy Temple of the Tooth Relic – Nuwara Eliya & Seetha Amman Temple',
        desc: 'Visit the revered Sri Dalada Maligawa (Temple of the Sacred Tooth Relic) in Kandy. Drive up through misty hills to Nuwara Eliya (Little England). Visit a world-famous Ceylon tea factory and tea gardens. Stop at Seetha Amman Temple in Seetha Eliya, believed to be the exact location where Goddess Sita was held captive in Lanka. Overnight stay in Nuwara Eliya.'
      },
      {
        day: 'Day 3',
        title: 'Ashok Vatika (Hakgala Gardens) – Divurumpola – Ravana Falls & Ella',
        desc: 'After breakfast, visit Hakgala Botanical Garden, identified as part of the legendary Ashok Vatika where Lord Hanuman first met Sita Devi. Proceed to Divurumpola, the revered site of Sita Agni Pariksha. View the dramatic Ravana Falls and Ravana Caves. Enjoy authentic Indian dinner and rest.'
      },
      {
        day: 'Day 4',
        title: 'Nuwara Eliya to Bentota – Coastal Beach Relaxation & Turtle Hatchery',
        desc: 'Descend from the central highlands towards the tropical coastal paradise of Bentota. Visit the Kosgoda Sea Turtle Conservation project on the way. Check in to your beach resort in Bentota. Spend a leisurely evening walking on golden sand beaches watching the Indian Ocean sunset.'
      },
      {
        day: 'Day 5',
        title: 'Madu River Mangrove Safari – Water Sports – Transfer to Colombo',
        desc: 'Experience a scenic motorboat safari along the tranquil Madu River through ancient mangrove tunnels, visiting Cinnamon Island. Optional water sports at Bentota lagoon. In the afternoon, drive to Colombo. Embark on a panoramic city orientation tour covering Galle Face Green, Independence Square, Gangaramaya Temple, and Pettah bazaar. Overnight in Colombo.'
      },
      {
        day: 'Day 6',
        title: 'Colombo Souvenir Shopping – Departure to Bangalore',
        desc: 'Enjoy a relaxed breakfast. Visit Odel or House of Fashions for authentic Ceylon tea, spices, and handcrafted souvenirs. Transfer to Colombo International Airport for your return flight to Bangalore with divine Ramayana memories and photographic treasures.'
      }
    ]
  },
  {
    id: 'bali',
    title: 'Bali Tour Package from Bangalore – Ubud, Kuta Beaches, Waterfalls & Flights',
    shortTitle: 'Bali Cultural Paradise',
    seoH1: 'Bali Tour Package from Bangalore – Ubud, Kuta Beaches, Waterfalls & Flights',
    category: 'international',
    destination: 'Indonesia (Kuta, Ubud, Nusa Penida & Tanah Lot)',
    duration: '5N/6D',
    price: '₹54,999/-',
    numericPrice: 54999,
    minPax: 2,
    image: '/bali-tour-package-from-bangalore.webp',
    description: 'Immerse yourself in Bali’s ancient Hindu temples, terraced emerald rice fields, breathtaking cliffside sunsets, and turquoise island waters directly from Bangalore.',
    highlights: [
      'Iconic Sunset at Tanah Lot Sea Temple & Uluwatu Cliff Temple',
      'Spectacular Full-Day Nusa Penida Island Speedboat Excursion',
      'Ubud Sacred Monkey Forest & Tegalalang Emerald Rice Terraces',
      'Exciting Bali Jungle Swing & Kintamani Batur Volcano Panorama',
      'Water sports at Tanjung Benoa (Banana Boat & Parasailing)'
    ],
    inclusions: [
      'Round-trip international flights from Bangalore to Denpasar (DPS)',
      '5 Nights Accommodation in 4-Star Resort with Daily Breakfast',
      'Roundtrip Speedboat transfers and Private Tour in Nusa Penida',
      'Tanjung Benoa Watersports Package with safety equipment',
      'All Temple Entry tickets, Sarong rentals, and AC transfers',
      'English-speaking local guide and dedicated tour assistance'
    ],
    exclusions: [
      'Indonesia Visa on Arrival (approx $35 USD payable at airport)',
      'Bali Tourist Levy ($10 USD)',
      'Lunches, personal beverages, spa packages',
      'Tipping for drivers and guides'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Denpasar, Bali – Traditional Welcome – Kuta Check-in',
        desc: 'Fly from Kempegowda International Airport Bangalore to Ngurah Rai International Airport, Denpasar. Enjoy a warm Balinese flower garland welcome by our local representative. Transfer to your deluxe resort in Kuta/Seminyak. Rest and enjoy free time exploring bustling local markets and beachfront cafes.'
      },
      {
        day: 'Day 2',
        title: 'Tanjung Benoa Watersports – Uluwatu Temple & Sunset Kecak Dance',
        desc: 'Head to Tanjung Benoa beach for thrilling water activities including Banana Boat ride and parasailing. In the afternoon, visit the magnificent Uluwatu Temple perched 70 meters above roaring Indian Ocean waves on a steep cliff. Witness the world-renowned traditional Kecak fire dance performance against a glowing sunset backdrop.'
      },
      {
        day: 'Day 3',
        title: 'Full Day West Nusa Penida Island Tour by Speedboat',
        desc: 'Board a scenic morning speedboat from Sanur Harbour to the exotic Nusa Penida Island. Visit the awe-inspiring Kelingking T-Rex cliff viewpoint, natural limestone infinity pool at Angel’s Billabong, and the natural rock arch of Broken Beach. Enjoy an island lunch before cruising back to mainland Bali.'
      },
      {
        day: 'Day 4',
        title: 'Ubud Cultural Exploration – Tegalalang Rice Terraces, Bali Swing & Kintamani',
        desc: 'Journey to the cultural heartland of Ubud. Walk through the Sacred Monkey Forest Sanctuary. Marvel at the cascading green Tegalalang Rice Terraces and take iconic photos on the famous Bali Jungle Swing. Continue to Kintamani to admire panoramic vistas of Mount Batur active volcano and Lake Batur.'
      },
      {
        day: 'Day 5',
        title: 'Ulun Danu Beratan Lake Temple – Handara Gate – Tanah Lot Sunset',
        desc: 'Visit the postcard-perfect Pura Ulun Danu Beratan water temple on Lake Bratan in the misty Bedugul highlands. Snap memorable photos at the famous Bali Handara Gate. End the afternoon at the world-famous Tanah Lot Temple, dramatically situated on an offshore rock formation amidst crashing ocean tides.'
      },
      {
        day: 'Day 6',
        title: 'Relaxing Balinese Massage – Souvenir Shopping – Flight to Bangalore',
        desc: 'Indulge in an optional authentic Balinese herbal spa massage. Shop for Balinese batik, coffee, silver jewelry, and wooden handicrafts at Krishna Souvenir Center. Transfer to Denpasar airport for your return flight to Bangalore.'
      }
    ]
  },
  {
    id: 'malaysia',
    title: 'Malaysia Tour Package from Bangalore – Kuala Lumpur, Batu Caves, Genting & Flights',
    shortTitle: 'Malaysia Tour Package',
    seoH1: 'Malaysia Tour Package from Bangalore – Kuala Lumpur, Batu Caves, Genting & Flights',
    category: 'international',
    destination: 'Malaysia (Kuala Lumpur, Putrajaya & Genting Highlands)',
    duration: '3N/4D',
    price: '₹45,999/-',
    numericPrice: 45999,
    minPax: 2,
    featured: true,
    image: '/malaysia-tour-package-from-bangalore.webp',
    description: 'Truly Asia Gateway: Stay at Verdant Hill / Similar Hotel, enroute Putrajaya City Tour & Pink Mosque, Aquaria KLCC Park, KL Tower & Petronas Twin Towers observation deck, Batu Caves Lord Murugan Shrine, and Genting Highlands Skyway Cable Car ride.',
    highlights: [
      'Petronas Twin Towers Observation Deck (Entrance Ticket Included)',
      'KL Tower Observatory (Entrance Ticket Included)',
      'Batu Caves Lord Murugan Statue & Limestone Caves',
      'Genting Highlands Scenic Skyway Cable Car Ride',
      'Putrajaya Administrative Capital, Pink Mosque & Aquaria KLCC'
    ],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: true,
      flights: false,
      sightseeing: true
    },
    placesBadge: '4 Days Malaysia Truly Asia Highlights',
    placesList: [
      { name: 'Putrajaya (Administrative Capital & Pink Mosque)' },
      { name: 'Kuala Lumpur (Petronas Twin Towers, KL Tower & Aquaria KLCC)' },
      { name: 'Batu Caves (Golden Lord Murugan Statue & Limestone Shrines)' },
      { name: 'Genting Highlands (Skyway Cable Car Ride & Mountain Resort)' }
    ],
    inclusions: [
      '03 Nights Stay at Verdant Hill / Similar Hotel in Kuala Lumpur',
      'Daily Breakfast & Indian Dinners at authentic Indian restaurants',
      'All Sightseeing & Transfers by A/C vehicle as per itinerary',
      'All entrance tickets mentioned included (Petronas Twin Towers ticket, KL Tower ticket & Genting Cable Car ticket)',
      'Visa Free on Arrival (as per current Malaysian government regulations)',
      'Travel Insurance free for guests up to the age of 59 years'
    ],
    exclusions: [
      'Seat selection and meals are not included in the flight journey',
      '5% GST extra on package cost',
      '5% TCS on GST-inclusive package amount',
      'Airfare (International roundtrip flight tickets)',
      'Personal Expenses: Laundry, telephone calls, room service, and items of personal nature. Tips for guides, drivers, and hotel staff',
      'Optional Tours & Activities: Indoor & Outdoor Theme Park Tickets in Genting Highlands, or any activity not mentioned in inclusions',
      'Tourist Tax: KL Tourism tax (approx MYR 10 per room per night) to be paid directly at hotel by guest',
      'Extra expenses incurred due to unforeseen circumstances like flight delays, natural calamities, or weather changes'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Kuala Lumpur – Putrajaya City Tour & Aquaria KLCC',
        detail: 'Arrive at Kuala Lumpur International Airport (KLIA). Meet our representative and proceed for enroute Putrajaya City Tour—explore Malaysia\'s modern administrative capital, Putrajaya Lake, and the famous Pink Mosque (Masjid Putra). Enjoy Indian breakfast en route. Check-in at Verdant Hill / Similar Hotel and rest. In the evening, visit Aquaria KLCC Park beneath the Twin Towers. Delicious Indian dinner at restaurant and overnight stay in Kuala Lumpur.',
        meals: 'Breakfast, Dinner'
      },
      {
        day: 'Day 2',
        title: 'Kuala Lumpur City Tour + KL Tower + Petronas Twin Towers',
        detail: 'After breakfast at hotel, proceed for full-day Kuala Lumpur City Tour—visit King\'s Palace (Istana Negara), National Monument, Independence Square (Dataran Merdeka), and National Mosque. Visit KL Tower with included entrance tickets to enjoy 360-degree city views. Visit iconic Petronas Twin Towers with included skybridge & observation deck entrance tickets. Indian dinner at restaurant and overnight stay in Kuala Lumpur.',
        meals: 'Breakfast, Dinner'
      },
      {
        day: 'Day 3',
        title: 'Batu Caves Excursion + Genting Highlands Skyway Cable Car',
        detail: 'After breakfast at hotel, proceed to visit Batu Caves Temple—marvel at the iconic 140-foot golden Lord Murugan statue and climb the 272 colorful steps to the limestone cave shrines. Continue drive up to Genting Highlands and enjoy the scenic Genting Skyway Cable Car ride over ancient rainforests. Free time to explore Genting Casino & Awana SkyCentral (theme park tickets optional at own cost). Return to KL for Indian dinner and overnight stay.',
        meals: 'Breakfast, Dinner'
      },
      {
        day: 'Day 4',
        title: 'Hotel Checkout & Departure from Kuala Lumpur',
        detail: 'After breakfast at hotel, check out from hotel. Transfer to Kuala Lumpur International Airport (KLIA) for your onward return flight carrying wonderful memories of Malaysia.',
        meals: 'Breakfast'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: 'Days 0-15', fee: '100%' },
        { days: '15 Days & Above', fee: '50%' }
      ],
      notes: [
        'Sai Samarth Tours will not refund any claims for delay or cancellation of flight, mechanical problems, strikes, bandhs, or weather changes.',
        'Flight timings are subject to availability at the time of booking.',
        'Seats in the flights will be auto assigned by respective airlines.'
      ]
    },
    remarks: [
      'All meals are provided by Sai Samarth Tours in case the flight reaches destination early morning or leaves late in the evening.',
      'The tour price mentioned for this tour is for Indian nationals only. Rates vary for NRIs or foreign nationals.',
      'NRIs & Foreign nationals must convey proper identity and submit passport copies to booking executive.',
      'Standard Check-in time of hotels in Malaysia is generally 3:00 PM and Check-out time is 12:00 PM.'
    ],
    detailedContent: {
      overview: 'Discover the vibrant capital of Malaysia with our 4-day Malaysia Truly Asia Tour Package. Experience modern skyscrapers, rich cultural heritage, and misty hill stations. Stay at Verdant Hill / Similar Hotel, visit Putrajaya Pink Mosque, KL Tower, Petronas Twin Towers, Batu Caves Lord Murugan Temple, and ride the Genting Skyway Cable Car.',
      significance: 'Malaysia offers a rich tapestry of Malay, Chinese, Indian, and indigenous cultures, famous for iconic modern architecture like Petronas Twin Towers alongside ancient spiritual shrines like Batu Caves.',
      bestTimeToVisit: 'November to August provides dry weather and ideal conditions for sightseeing across Kuala Lumpur and Genting Highlands.',
      placesCovered: [
        'Petronas Twin Towers Observation Deck & Skybridge',
        'KL Tower Observatory Deck',
        'Aquaria KLCC Oceanarium',
        'Putrajaya Administrative Capital & Pink Mosque',
        'King\'s Palace, National Monument & Independence Square',
        'Batu Caves Lord Murugan Shrine',
        'Genting Highlands Skyway Cable Car'
      ],
      travelTips: [
        'Modest dress code (covered shoulders and knees) is required while climbing Batu Caves steps.',
        'KL Tourism tax (MYR 10 per room per night) is payable directly at hotel check-in.',
        'Carry light cotton clothing for KL city and a light jacket/sweater for cool Genting Highlands.'
      ],
      whyChooseUs: [
        'Hygienic stay at Verdant Hill / Similar premium hotel in KL central location',
        'Included entrance tickets for Petronas Twin Towers, KL Tower, and Genting Cable Car',
        'Authentic Indian dinners included daily'
      ]
    },
    faqs: [
      {
        question: "Are Petronas Twin Towers and KL Tower tickets included?",
        answer: "Yes! Entrance tickets for both Petronas Twin Towers observation deck and KL Tower observatory are included."
      },
      {
        question: "Is visa required for Indian passport holders traveling to Malaysia?",
        answer: "Currently, Indian passport holders enjoy Visa-Free entry to Malaysia for stays up to 30 days (subject to government regulations)."
      }
    ]
  },
  {
    id: 'maldives',
    title: 'Maldives Tour Package from Bangalore – Kaani Beach Resort & Flights',
    shortTitle: 'Maldives Island Paradise',
    seoH1: 'Maldives Tour Package from Bangalore – Kaani Beach Resort & Flights',
    category: 'international',
    destination: 'Maldives (South Malé Atoll, Maafushi Island)',
    duration: '4N/5D',
    price: '₹85,999/-',
    numericPrice: 85999,
    minPax: 2,
    featured: true,
    image: '/maldives-tour-package-from-bangalore.webp',
    description: 'Tropical Paradise Gateway: 4 nights stay at Kaani Village & Spa in Deluxe Double Room with Pool View, Half-Board Dining (Breakfast + Lunch/Dinner), Shared Speedboat transfers across South Malé Atoll, free 30-day Visa on Arrival, IMUGA declaration assistance, and 24x7 WhatsApp support.',
    highlights: [
      'Four Nights Stay at Kaani Village & Spa (Deluxe Double Room with Pool View)',
      'Half-Board Meal Plan Included (Daily Breakfast + Lunch or Dinner at Resort)',
      'Shared Speedboat Transfers (Velana International Airport ⇆ Maafushi)',
      'Maafushi\'s Bikini Beach, House Reef & Poolside Relaxation',
      'Free 30-Day Maldives Visa on Arrival & IMUGA Traveller Declaration Assistance'
    ],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: false,
      flights: false,
      sightseeing: true
    },
    placesBadge: '5 Days Maldives Island Gateway',
    placesList: [
      { name: 'Velana International Airport (Malé)' },
      { name: 'South Malé Atoll (Scenic Speedboat Cruise)' },
      { name: 'Maafushi Island (Kaani Village & Spa)' },
      { name: 'Maafushi Bikini Beach & House Reef' }
    ],
    inclusions: [
      '4 nights accommodation at Kaani Village & Spa, Maafushi in Deluxe Double Room with Pool View for 2 adults',
      'Half-board meal plan (MAP) – daily breakfast plus one main meal (lunch or dinner) at the resort',
      'Return shared (SIC) speedboat transfers (Velana International Airport ⇆ Maafushi)',
      'Meet-and-assist by the resort representative at airport arrivals hall',
      'Applicable Maldivian TGST and Green Tax on hotel and transfer services listed',
      'Maldives visa on arrival – free of charge for 30 days with no advance filing',
      'IMUGA Traveller Declaration filed with assistance before flight',
      '24×7 on-tour WhatsApp support from Sai Samarth Tours team'
    ],
    exclusions: [
      'Return airfare Bengaluru ⇆ Malé – quoted live and ticketed at confirmation',
      'GST 5% and TCS as per Government of India norms',
      'The third meal of the day, and all beverages including bottled water taken with meals',
      'All excursions and water sports – sandbank & turtle snorkeling trips, island hopping, dolphin cruise, jet ski, parasailing, fishing – bookable at resort tour desk',
      'Spa treatments and anything at floating bars offshore',
      'Travel insurance – available on request and strongly recommended',
      'Early check-in before 2:00 PM and late check-out beyond 12:00 noon',
      'A night in Malé if flight arrives after 15:00 hrs or departs before 09:00 hrs',
      'Tips to boat crew and resort staff; laundry, telephone and personal expenses',
      'Anything not specifically mentioned under Package Inclusions'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in the Maldives — Speedboat to Maafushi',
        detail: 'Arrive at Velana International Airport, Malé; free 30-day visa on arrival stamped in passport. Meet Kaani representative at arrivals hall and board shared (SIC) speedboat transfer across South Malé Atoll (30-45 mins). Check in at Kaani Village & Spa in Deluxe Double Room with Pool View (available from 2:00 PM). Rest of day free to enjoy pool, beach loungers, and first walk to Maafushi\'s bikini beach. Dinner at resort under half-board plan. Overnight on Maafushi.',
        meals: 'Dinner'
      },
      {
        day: 'Day 2',
        title: 'Sandbank, Turtles & Coral Garden Excursion',
        detail: 'Breakfast at resort. Morning leisure by pool. Suggested optional outing—half-day sandbank, turtle point, and coral garden snorkeling trip (bookable at resort desk). Snorkeling gear issued at jetty; shallow reef stops ideal for first-timers. Return by afternoon for lunch or dinner under half-board plan. Evening free to enjoy soft warm sunset light over turquoise waters. Overnight on Maafushi.',
        meals: 'Breakfast + one main meal (Lunch or Dinner)'
      },
      {
        day: 'Day 3',
        title: 'A Full Day of Maldivian Blue & Sunset Dolphin Cruise',
        detail: 'Breakfast at resort. Day free for optional activities: island hopping to local/resort islands, water sports session (jet ski, parasailing, banana boat), or relaxing by pool & spa. In late afternoon, optional sunset dolphin cruise to witness wild dolphins riding bow waves. One main meal at resort under half-board plan. Overnight on Maafushi.',
        meals: 'Breakfast + one main meal (Lunch or Dinner)'
      },
      {
        day: 'Day 4',
        title: 'At Leisure on Maafushi Island',
        detail: 'Breakfast at your own pace. Scheduled free day to relax by pool, loungers, house reef, or resort spa treatment. Optional dusk fishing trip with local crew or short island walk through Maafushi village & craft shops. One main meal at resort. Last unhurried evening by the water. Overnight on Maafushi.',
        meals: 'Breakfast + one main meal (Lunch or Dinner)'
      },
      {
        day: 'Day 5',
        title: 'Maafushi to Malé — Airport Departure',
        detail: 'Breakfast at resort; final morning swim in calm lagoon waters. Check out by 12:00 noon (luggage storage available at reception). Board shared speedboat back to Velana International Airport, Malé, timed for return flight to Bengaluru carrying unforgettable island memories.',
        meals: 'Breakfast'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: 'Days 0-15', fee: '100%' },
        { days: '15 Days & Above', fee: '50%' }
      ],
      notes: [
        'Sai Samarth Tours will not refund any claims for delay or cancellation of flight, speedboat transfers due to sea conditions, or weather changes.',
        'Speedboat departure timings are fixed according to resort schedule and boats do not wait beyond designated departure time.',
        'Rooms and speedboat seats will be allocated upon arrival.'
      ]
    },
    remarks: [
      'All meals under Half-Board Plan are served at the resort main restaurant.',
      'The tour price mentioned for this tour is for Indian nationals only. Rates vary for NRIs or foreign nationals.',
      'NRIs & Foreign nationals must convey proper identity and submit passport copies to booking executive.',
      'Standard Check-in time at Kaani Village & Spa is 2:00 PM and Check-out time is 12:00 PM.'
    ],
    detailedContent: {
      overview: 'Escape to the pristine tropical islands of the Maldives with our 5-day Maafushi Island Package. Stay 4 nights at Kaani Village & Spa in a Deluxe Double Room with Pool View, enjoy Half-Board dining, speed boat transfers across South Malé Atoll, free 30-day Visa on Arrival, and optional sandbank, turtle snorkeling & dolphin cruises.',
      significance: 'The Maldives is world-renowned for crystal-clear turquoise lagoons, vibrant coral reefs, pristine white sandbanks, and serene island living.',
      bestTimeToVisit: 'November to April offers dry sunny weather, calm seas, and crystal-clear underwater visibility.',
      placesCovered: [
        'Velana International Airport Malé',
        'South Malé Atoll Speedboat Route',
        'Kaani Village & Spa Resort (Maafushi)',
        'Maafushi Bikini Beach & Lagoon',
        'Sandbank, Turtle Point & Coral Gardens'
      ],
      travelTips: [
        'Free 30-day Visa on Arrival is stamped at Malé Airport—no advance visa filing required.',
        'IMUGA Traveller Declaration must be submitted online within 96 hours before arrival flight.',
        'Speedboat transfers operate during daylight hours; ensure flight lands in Malé before 15:00 hrs.'
      ],
      whyChooseUs: [
        '4 nights stay at Kaani Village & Spa in Deluxe Double Room with Pool View',
        'Half-Board Meal Plan (Breakfast + Lunch or Dinner) included daily',
        'Pre-arranged round-trip shared speedboat transfers & 24x7 WhatsApp support'
      ]
    },
    faqs: [
      {
        question: "Is visa required prior to traveling to Maldives for Indian citizens?",
        answer: "No, a free 30-day Visa on Arrival is stamped in your passport at Malé Airport upon presentation of valid return tickets and hotel voucher."
      },
      {
        question: "What meal plan is included in this package?",
        answer: "This package includes Half-Board (MAP) meal plan, featuring daily breakfast plus one main meal (lunch or dinner) at the resort."
      }
    ]
  },
  {
    id: 'dubai',
    title: 'Dubai Tour Package from Bangalore – Burj Khalifa, Desert Safari & Flights',
    shortTitle: 'Dubai & Abu Dhabi Tour',
    seoH1: 'Dubai Tour Package from Bangalore – Burj Khalifa, Desert Safari & Flights',
    category: 'international',
    destination: 'UAE (Dubai & Abu Dhabi)',
    duration: '4N/5D',
    price: '₹49,999/-',
    numericPrice: 49999,
    minPax: 2,
    image: '/dubai-tour-package-from-bangalore.webp',
    description: 'Experience futuristic luxury, majestic golden desert dunes, the world’s tallest tower Burj Khalifa, and the serene Sheikh Zayed Grand Mosque with curated flights from Bangalore.',
    highlights: [
      'Burj Khalifa 124th Floor Observation Deck & Dubai Fountain Show',
      'Thrilling Red Dunes Desert Safari with BBQ Dinner & Tanoura Show',
      'Marina Dhow Cruise with International Buffet Dinner',
      'Day Excursion to Abu Dhabi with Sheikh Zayed Grand Mosque & BAPS Hindu Mandir',
      'Dubai Gold Souk, Spice Souk & Dubai Mall Shopping Extravaganza'
    ],
    inclusions: [
      'Round-trip international flights from Bangalore to Dubai (DXB)',
      '4 Nights Deluxe Accommodation in 4-Star City Hotel (Bur Dubai / Deira)',
      'Daily Buffet Breakfast and Indian Dinners as per itinerary',
      'UAE 30-Day Single Entry Tourist Visa with COVID-19 Insurance',
      'Burj Khalifa 124th Floor Off-Peak Entry Ticket',
      '4x4 Desert Safari with Dune Bashing, Camel Ride, Henna & BBQ Dinner',
      'Full Day Abu Dhabi City Tour with BAPS Mandir & Grand Mosque entry',
      'All inter-city transfers and airport pick-up & drop by AC coach'
    ],
    exclusions: [
      'Dubai Tourism Dirham Fee (approx 15 AED per room per night at hotel)',
      'Personal expenses, shopping, laundry, porterage',
      'Lunches and optional excursions (e.g. Museum of the Future / Atlantis Aquaventure)'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Dubai – Check-in – Luxury Marina Dhow Cruise Dinner',
        desc: 'Depart Bangalore on your flight to Dubai International Airport. Meet our representative for private transfer to your 4-star hotel. Relax during the afternoon. In the evening, board a luxury illuminated traditional wooden Dhow cruise along Dubai Marina. Enjoy an international buffet dinner while admiring glittering skyscrapers and soft Arabic music.'
      },
      {
        day: 'Day 2',
        title: 'Half-Day Dubai City Tour – Dubai Mall, Burj Khalifa & Dancing Fountains',
        desc: 'Begin with a guided panoramic tour of Dubai: photo stops at Burj Al Arab, Jumeirah Mosque, Dubai Frame, and Palm Jumeirah Atlantis. In the afternoon, visit the iconic Dubai Mall. Ascend to the 124th floor observation deck of Burj Khalifa, the tallest building on earth, for breathtaking 360-degree city views. Watch the mesmerizing Dubai Fountain music & light show.'
      },
      {
        day: 'Day 3',
        title: 'Morning at Leisure / Gold Souk – Thrilling Desert Safari with BBQ Dinner',
        desc: 'Spend the morning exploring Dubai’s traditional Gold Souk and aromatic Spice Souk in Deira. In the afternoon, embark on an exhilarating 4x4 Land Cruiser Desert Safari. Experience roller-coaster dune bashing on crimson sand dunes, enjoy camel riding, sunset photography, sandboarding, and relax at a bedouin-style camp with live Belly Dance, Tanoura fire show, and a lavish BBQ dinner.'
      },
      {
        day: 'Day 4',
        title: 'Full Day Abu Dhabi Tour – Sheikh Zayed Grand Mosque & BAPS Hindu Mandir',
        desc: 'Travel to the UAE capital, Abu Dhabi. Visit the architectural masterpiece Sheikh Zayed Grand Mosque with its 82 white marble domes and world’s largest hand-knotted carpet. Visit the newly inaugurated BAPS Hindu Mandir, a magnificent hand-carved stone temple. Drive past Abu Dhabi Corniche and Emirates Palace before returning to Dubai.'
      },
      {
        day: 'Day 5',
        title: 'Last-minute Souvenir Shopping – Departure to Bangalore',
        desc: 'Enjoy your final buffet breakfast. Check out of the hotel and enjoy last-minute shopping at Meena Bazaar or Mall of the Emirates. Transfer to Dubai International Airport for your direct return flight to Bangalore with wonderful Arabian memories.'
      }
    ]
  },
  {
    id: 'europe',
    title: 'Europe Tour Package from Bangalore – Paris Eiffel Tower, Swiss Alps & Flights',
    shortTitle: 'Glimpse of Europe',
    seoH1: 'Europe Tour Package from Bangalore – Paris Eiffel Tower, Swiss Alps & Flights',
    category: 'international',
    destination: 'Europe (Paris & Switzerland - Zurich, Lucerne, Interlaken)',
    duration: '6N/7D',
    price: '₹1,45,999/-',
    numericPrice: 145999,
    minPax: 2,
    image: '/europe-tour-package-from-bangalore.webp',
    description: 'The romantic charm of Paris combined with the snow-capped majesty of the Swiss Alps in one seamless, curated journey departing directly from Bangalore.',
    highlights: [
      'Eiffel Tower 2nd Level Access & Romantic Seine River Cruise in Paris',
      'Panoramic Paris City Tour: Arc de Triomphe, Champs-Élysées & Louvre exterior',
      'Scenic High-Speed TGV Train Journey across French-Swiss countryside',
      'Mount Titlis Rotair 360° Revolving Cable Car, Ice Flyer & Glacier Cave',
      'Lucerne Chapel Bridge, Lion Monument & Lake Lucerne views',
      'Spectacular Rhine Falls Boat Ride & Zurich City Orientation'
    ],
    inclusions: [
      'Round-trip international flights from Bangalore to Paris / Zurich to Bangalore',
      '6 Nights Deluxe Accommodation (2N Paris, 4N Switzerland)',
      'Daily Continental Breakfast and Indian Vegetarian/Jain Dinners',
      'High-Speed TGV Lyria Train Ticket from Paris to Switzerland',
      'Eiffel Tower 2nd Level Ticket & 1-Hour River Seine Sightseeing Cruise',
      'Mount Titlis Excursion Ticket with Rotair Cable Car & Ice Flyer',
      'All coach transfers, professional tour manager, and sightseeing fees'
    ],
    exclusions: [
      'Schengen Visa processing fee and travel insurance',
      'City taxes payable directly at hotels (approx €3-€5 per night)',
      'Lunches and optional excursions (e.g. Jungfraujoch Top of Europe / Disneyland Paris)'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Paris (CDG) – Check-in – Romantic Seine River Cruise',
        desc: 'Depart Bangalore on your flight to Paris Charles de Gaulle Airport. Meet your Sai Samarth European tour manager upon arrival and transfer to your hotel. In the evening, enjoy a relaxing 1-hour cruise on the River Seine, admiring illuminated Parisian landmarks such as Notre-Dame Cathedral and the Pont des Arts. Enjoy an authentic Indian dinner.'
      },
      {
        day: 'Day 2',
        title: 'Paris City Highlights & Eiffel Tower 2nd Level Ascent',
        desc: 'Embark on a guided city tour covering Arc de Triomphe, Champs-Élysées, Place de la Concorde, Opera Garnier, and photo stop at the Louvre Pyramid. In the afternoon, ascend to the 2nd level of the iconic Eiffel Tower for panoramic views over Paris. Spend the evening exploring Montmartre or shopping at Galeries Lafayette.'
      },
      {
        day: 'Day 3',
        title: 'High-Speed TGV Train Paris to Switzerland (Zurich / Lucerne)',
        desc: 'Board the ultra-modern TGV Lyria high-speed train, gliding through scenic French vineyards into the picturesque Swiss countryside. Arrive in central Switzerland and check into your Alpine hotel. Enjoy an evening walk through cobblestone streets alongside crystal-clear Swiss lakes.'
      },
      {
        day: 'Day 4',
        title: 'Mount Titlis Eternal Snow Experience & Historic Lucerne Tour',
        desc: 'Ascend Mount Titlis aboard the world’s first revolving cable car, Titlis Rotair. Experience the Glacier Cave, walk the Titlis Cliff Walk (Europe’s highest suspension bridge), and ride the Ice Flyer chairlift over glacial crevices. In the afternoon, explore historic Lucerne: cross the 14th-century wooden Chapel Bridge and pay homage at the Lion Monument.'
      },
      {
        day: 'Day 5',
        title: 'Interlaken Alpine Gateway & Optional Jungfraujoch Excursion',
        desc: 'Travel to Interlaken, nestled between Lake Thun and Lake Brienz with magnificent vistas of the Eiger, Mönch, and Jungfrau peaks. Choose an optional journey on the cogwheel railway to Jungfraujoch – The Top of Europe (3,454m), or explore Interlaken town for Swiss watches and chocolates.'
      },
      {
        day: 'Day 6',
        title: 'Roaring Rhine Falls Boat Ride & Zurich City Orientation',
        desc: 'Visit Europe’s largest plain waterfall, the Rhine Falls at Schaffhausen. Take an exciting boat ride close to the roaring central rock. In the afternoon, tour Zurich: Bahnhofstrasse luxury shopping boulevard, Lake Zurich promenade, and Grossmünster cathedral. Festive farewell Indian dinner.'
      },
      {
        day: 'Day 7',
        title: 'Swiss Chocolate Shopping – Return Flight to Bangalore',
        desc: 'Enjoy breakfast with Swiss Alpine views. Final stop at Lindt Home of Chocolate or duty-free shop. Transfer to Zurich International Airport (ZRH) for your return flight to Bangalore, carrying lifetime memories of Europe.'
      }
    ]
  },
  {
    id: 'singapore',
    title: 'Singapore Malaysia Tour Package from Bangalore – Universal Studios & Flights',
    shortTitle: 'Singapore & Malaysia Tour',
    seoH1: 'Singapore Malaysia Tour Package from Bangalore – Universal Studios & Flights',
    category: 'international',
    destination: 'Singapore & Malaysia (Singapore, Sentosa, Kuala Lumpur, Genting Highlands, Putrajaya)',
    duration: '6N/7D',
    price: '₹79,999/-',
    numericPrice: 79999,
    minPax: 2,
    featured: true,
    image: '/singapore-malaysia-tour-package-from-bangalore.webp',
    description: 'Ultimate South East Asia Twin Country Experience: 3 nights at Hotel Boss / Similar in Singapore & 3 nights at Verdant Hill / Similar in Kuala Lumpur, Temple of Tooth Relic, Night Safari with Indian dinner at Ulu Ulu Safari Restaurant, City Tour (Merlion Park, Marina Bay Sands, Gardens by the Bay domes & Light Show), full day Universal Studios, Sentosa Island (SEA Aquarium, Cable Car & Wings of Time), luxury coach transfer to KL, Batu Caves, Genting Highlands Cable Car, and Putrajaya Pink Mosque.',
    highlights: [
      'Night Safari Experience with Dinner at Ulu Ulu Safari Restaurant (Singapore)',
      'Universal Studios Full-Day Theme Park Tour (Entry Ticket Included)',
      'Sentosa Island (Cable Car Ride, SEA Aquarium & Wings of Time Show)',
      'Gardens by the Bay 2 Domes Visit & Evening Light Show',
      'Petronas Twin Towers, KL Tower, Batu Caves & Genting Cable Car (Malaysia)'
    ],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: true,
      flights: false,
      sightseeing: true
    },
    placesBadge: '7 Days Singapore & Malaysia Grand Duo Tour',
    placesList: [
      { name: 'Singapore (Merlion Park, Night Safari, Sentosa & Universal Studios)' },
      { name: 'Gardens by the Bay (Flower Dome & Cloud Forest)' },
      { name: 'Kuala Lumpur (Petronas Twin Towers & KL Tower)' },
      { name: 'Batu Caves & Genting Highlands (Two-way Cable Car)' },
      { name: 'Putrajaya (Pink Mosque & Administrative Capital)' }
    ],
    inclusions: [
      '3 Nights Accommodation at Hotel Boss / Similar in Singapore',
      '3 Nights Accommodation at Verdant Hill Hotel / Similar in Kuala Lumpur',
      'Daily Indian Breakfast at hotels and Indian Lunches/Dinners at local authentic restaurants',
      'Special Indian Dinner at Ulu Ulu Safari Restaurant (Night Safari, Singapore)',
      'Night Safari entrance tickets with tram ride',
      'Full-day visit to Universal Studios Singapore with entry tickets',
      'Sentosa Island visit including Cable Car Ride, SEA Aquarium, Madame Tussauds & Wings of Time show',
      'Singapore City Tour (Merlion Park, Marina Bay Sands, Gardens by the Bay Domes, drive past Singapore Flyer)',
      'Inter-country transfer from Singapore to Kuala Lumpur (Shared luxury coach / flight)',
      'Kuala Lumpur City Tour covering KL Tower, Petronas Twin Towers, King\'s Palace, National Mosque & Independence Square',
      'Batu Caves visit & Genting Highlands including two-way Cable Car Ride',
      'Putrajaya City Tour on departure day',
      'All transfers and sightseeing by private A/C vehicle',
      'English-speaking local guide for all tours and Sai Samarth Tour Manager assistance'
    ],
    exclusions: [
      'Seat selection and meals are not included in the flight journey',
      '5% GST extra on package cost',
      '5% TCS on GST-inclusive package amount',
      'Airfare: International flight tickets to/from Singapore and Kuala Lumpur (unless specified)',
      'Visa Fees: Singapore Visa and Malaysia Visa fees',
      'Personal Expenses: Laundry, telephone calls, room service, tips for guides, drivers & hotel staff',
      'Optional Tours & Activities: Any optional tours/activities not mentioned in inclusions',
      'Travel Insurance: Guests advised to purchase medical/trip cancellation insurance',
      'Tourist Tax: KL Tourism tax (MYR 10/room/night) to be paid directly at hotel'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Singapore – Temple of Tooth Relic & Night Safari with Ulu Ulu Dinner',
        detail: 'Morning arrival at Singapore Changi Airport. Enjoy an Indian breakfast. Visit iconic Temple of Tooth Relic Singapore. Check in to Hotel Boss / Similar and enjoy Indian lunch. Evening experience the world\'s first Night Safari with tram ride through nocturnal wildlife habitats, followed by Indian dinner at Ulu Ulu Safari Restaurant. Overnight stay in Singapore.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 2',
        title: 'Singapore City Tour & Sentosa Island Excursion',
        detail: 'Morning explore Singapore landmarks: Merlion Park, Marina Bay Sands, drive past Singapore Flyer & Civic District. Enjoy Indian lunch at local restaurant. Afternoon head to Sentosa Island via scenic Cable Car. Visit S.E.A. Aquarium, Madame Tussauds, and witness the captivating Wings of Time multi-sensory laser & fountain show. Indian dinner and overnight stay in Singapore.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 3',
        title: 'Full Day Universal Studios & Gardens by the Bay',
        detail: 'Spend the day at world-famous Universal Studios Singapore with thrilling movie-themed rides (Hollywood, Sci-Fi City, Ancient Egypt, Far Far Away). Indian lunch included. Evening visit Gardens by the Bay—explore Flower Dome & Cloud Forest greenhouses and enjoy the evening Garden Rhapsody Light Show. Indian dinner and overnight stay in Singapore.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 4',
        title: 'Singapore to Kuala Lumpur Transfer by Shared Luxury Coach',
        detail: 'After breakfast, checkout from hotel in Singapore. Board luxury shared coach transfer to Kuala Lumpur (approx 5-6 hrs). Complete border immigration formalities at Tuas / Woodlands checkpoint. Evening arrival in Kuala Lumpur, check in to Verdant Hill Hotel / Similar. Overnight stay in Kuala Lumpur.',
        meals: 'Breakfast'
      },
      {
        day: 'Day 5',
        title: 'Kuala Lumpur City Tour – Petronas Twin Towers & KL Tower',
        detail: 'Morning half-day Kuala Lumpur City Tour: King\'s Palace (Istana Negara), National Monument, Independence Square (Dataran Merdeka), and National Mosque. Indian lunch at local restaurant. Visit iconic Petronas Twin Towers and KL Tower observatory. Evening relax and enjoy Indian dinner. Overnight stay in Kuala Lumpur.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 6',
        title: 'Batu Caves & Genting Highlands Two-Way Cable Car Excursion',
        detail: 'Morning stop at Batu Caves (2-hour visit to 140ft golden Lord Murugan statue & limestone cave temples). Continue to Genting Highlands and enjoy the two-way Awana Skyway Cable Car ride over mountain rainforests. Indian lunch during tour. Return to Kuala Lumpur in the evening followed by Indian dinner. Overnight stay in Kuala Lumpur.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 7',
        title: 'Putrajaya City Tour – Departure to Airport',
        detail: 'Morning check out from hotel in Kuala Lumpur. Enjoy Indian lunch. Afternoon explore Putrajaya administrative capital and Pink Mosque on a city tour. Evening transfer to Kuala Lumpur International Airport (KLIA) for return flight (in-flight dinner). Return home carrying magnificent memories of Singapore & Malaysia.',
        meals: 'Breakfast, Lunch'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: 'Days 0-15', fee: '100%' },
        { days: '15 Days & Above', fee: '50%' }
      ],
      notes: [
        'Sai Samarth Tours will not refund any claims for delay or cancellation of flight, coach transfers, or weather changes.',
        'Flight/coach timings are subject to availability at the time of booking.',
        'Seats in flights/coaches will be auto assigned by respective operators.'
      ]
    },
    remarks: [
      'All meals are provided by Sai Samarth Tours in case the flight reaches destination early morning or leaves late in the evening.',
      'The tour price mentioned for this tour is for Indian nationals only. Rates vary for NRIs or foreign nationals.',
      'NRIs & Foreign nationals must convey proper identity and submit passport copies to booking executive.',
      'Standard Check-in time of hotels in Singapore & Malaysia is 3:00 PM and Check-out time is 12:00 PM.'
    ],
    detailedContent: {
      overview: 'Experience the ultimate South East Asia twin-country holiday with our 7-day Singapore & Malaysia Grand Duo Tour. Enjoy 3 nights in Singapore at Hotel Boss and 3 nights in Kuala Lumpur at Verdant Hill Hotel. Includes Night Safari, Universal Studios, Sentosa Cable Car, Gardens by the Bay Domes, Petronas Twin Towers, KL Tower, Batu Caves, Genting Cable Car, and Putrajaya.',
      significance: 'Singapore and Malaysia combine futuristic urban architecture, world-class theme parks, pristine island resorts, and rich multicultural heritage in a single seamless itinerary.',
      bestTimeToVisit: 'November to August offers pleasant weather and vibrant city illuminations across Singapore and Kuala Lumpur.',
      placesCovered: [
        'Night Safari & Ulu Ulu Restaurant (Singapore)',
        'Sentosa Island, SEA Aquarium & Wings of Time',
        'Universal Studios Singapore Full Day',
        'Gardens by the Bay Domes & Light Show',
        'Petronas Twin Towers & KL Tower (Kuala Lumpur)',
        'Batu Caves Lord Murugan Shrine',
        'Genting Highlands Skyway Cable Car',
        'Putrajaya Pink Mosque'
      ],
      travelTips: [
        'Ensure valid visas for both Singapore and Malaysia prior to departure (if applicable).',
        'Wear comfortable walking shoes for Universal Studios theme park day.',
        'Carry light jackets for Genting Highlands and AC coach transfers.'
      ],
      whyChooseUs: [
        '3 nights stay at Hotel Boss Singapore + 3 nights at Verdant Hill Hotel KL',
        'All major entrance tickets included (Night Safari, Universal Studios, Sentosa, Cable Cars, Gardens by the Bay, Twin Towers & KL Tower)',
        'Indian breakfasts, lunches, and dinners included daily throughout the trip'
      ]
    },
    faqs: [
      {
        question: "Are entrance tickets for Universal Studios and Night Safari included?",
        answer: "Yes! Full-day entry tickets for Universal Studios Singapore and Night Safari tickets with tram ride and Ulu Ulu dinner are fully included."
      },
      {
        question: "How is transfer between Singapore and Kuala Lumpur arranged?",
        answer: "Inter-country transfer between Singapore and Kuala Lumpur is arranged via luxury shared coach / flight with border immigration assistance."
      }
    ]
  },
  {
    id: 'thailand',
    title: 'Thailand Tour Package from Bangalore – Bangkok, Pattaya Coral Island & Flights',
    shortTitle: 'Thailand Tour Package',
    seoH1: 'Thailand Tour Package from Bangalore – Bangkok, Pattaya Coral Island & Flights',
    category: 'international',
    destination: 'Thailand (Bangkok & Pattaya)',
    duration: '4N/5D',
    price: '₹42,999/-',
    numericPrice: 42999,
    minPax: 2,
    featured: true,
    image: '/thailand-tour-package-from-bangalore.webp',
    description: 'Land of Smiles Gateway: 2 nights in Pattaya beach resort & 2 nights in Bangkok city hotel, Coral Island speed boat excursion with Indian lunch, Alcazar Cabaret Show, Golden Buddha (Wat Traimit) & Marble Temple (Wat Benchamabophit), Chao Phraya River Cruise & Gems Gallery.',
    highlights: [
      'Speedboat Tour to Coral Island (Koh Larn) with Indian Buffet Lunch',
      'World-Famous Alcazar Cabaret Show in Pattaya',
      'Bangkok Temple Tour (Golden Buddha Wat Traimit & Marble Temple Wat Benchamabophit)',
      'Gems Gallery International & World\'s Largest Jewellery Store',
      'Chao Phraya Princess River Cruise Dinner & Shopping at Pratunam Markets'
    ],
    tourIncludes: {
      hotels: true,
      transport: true,
      allMeals: true,
      flights: false,
      sightseeing: true
    },
    placesBadge: '5 Days Thailand Beach & Temple Fiesta',
    placesList: [
      { name: 'Pattaya (Coral Island Speedboat, Alcazar Show & Walking Street)' },
      { name: 'Bangkok (Golden Buddha, Marble Temple & Chao Phraya Cruise)' },
      { name: 'Pratunam & MBK Shopping District' }
    ],
    inclusions: [
      '02 Nights accommodation at 3-star Deluxe Resort in Pattaya',
      '02 Nights accommodation at 3-star Deluxe City Hotel in Bangkok',
      'Daily Breakfast at hotels and Indian Lunches / Dinners at authentic Indian restaurants',
      'Speedboat transfer to Coral Island with Indian Buffet Lunch',
      'Alcazar Cabaret Show normal seat tickets in Pattaya',
      'Bangkok City & Temple Tour (Wat Traimit Golden Buddha & Wat Benchamabophit Marble Temple)',
      'Gems Gallery visit with free souvenir & tram tour',
      'All transfers & sightseeing by private A/C vehicle',
      'English-speaking local guide assistance & Sai Samarth Tour Manager support'
    ],
    exclusions: [
      'Seat selection and meals are not included in the flight journey',
      '5% GST extra on package cost',
      '5% TCS on GST-inclusive package amount',
      'International Airfare (Bengaluru / India ⇆ Bangkok roundtrip flight tickets)',
      'Thailand Visa Fee (Visa on Arrival / E-visa fee if applicable)',
      'Water sports activities on Coral Island (parasailing, sea walk, banana boat, jet ski)',
      'Personal expenses (laundry, telephone, minibar, tips for guide/driver)',
      'Anything not explicitly mentioned under Inclusions column'
    ],
    sampleItinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Bangkok – Transfer to Pattaya & Evening Alcazar Show',
        detail: 'Arrive at Suvarnabhumi / Don Mueang International Airport in Bangkok. Meet & assist by representative and transfer to coastal resort city of Pattaya (approx 2 hrs). Check into hotel and fresh up. Evening proceed to watch the spectacular Alcazar Cabaret Show (glitz, glamour, dance & music performance). Indian dinner at restaurant and overnight stay in Pattaya.',
        meals: 'Dinner'
      },
      {
        day: 'Day 2',
        title: 'Coral Island (Koh Larn) Speedboat Excursion with Indian Lunch',
        detail: 'After breakfast at hotel, board speed boat to Coral Island (Koh Larn). Enjoy clear turquoise waters, white sand beaches, and optional water sports (parasailing, sea walk, jet ski, banana boat ride). Enjoy delicious Indian buffet lunch on the island. Afternoon return to hotel. Evening free to explore Pattaya Beach Road and Walking Street. Indian dinner and overnight stay in Pattaya.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 3',
        title: 'Pattaya to Bangkok Transfer – Gems Gallery & City Temple Tour',
        detail: 'After breakfast, checkout from Pattaya hotel and proceed to Bangkok. Enroute visit World\'s Largest Jewellery Store & Museum at Gems Gallery. On arrival in Bangkok, proceed for City Temple Tour: Golden Buddha Temple (Wat Traimit housing 5.5-ton solid gold statue) and Marble Temple (Wat Benchamabophit). Check into Bangkok hotel. Evening optional Chao Phraya River Cruise with dinner. Overnight stay in Bangkok.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 4',
        title: 'Bangkok Shopping Extravaganza (Pratunam & MBK Center)',
        detail: 'After breakfast at hotel, full day kept for shopping in Bangkok\'s famous shopping districts: Pratunam Wholesale Market, Platinum Fashion Mall, MBK Center, and CentralWorld. Enjoy Indian lunch during shopping tour. Evening free for leisure or street food tasting. Indian dinner and overnight stay in Bangkok.',
        meals: 'Breakfast, Lunch, Dinner'
      },
      {
        day: 'Day 5',
        title: 'Hotel Checkout & Departure from Bangkok',
        detail: 'After breakfast at hotel, check out from hotel. Transfer to Bangkok International Airport (BKK/DMK) for return flight journey to India carrying wonderful memories of Thailand.',
        meals: 'Breakfast'
      }
    ],
    cancellationPolicy: {
      table: [
        { days: 'Days 0-15', fee: '100%' },
        { days: '15 Days & Above', fee: '50%' }
      ],
      notes: [
        'Sai Samarth Tours will not refund any claims for delay or cancellation of flight, speedboat transfers due to sea conditions, or weather changes.',
        'Flight/speedboat timings are subject to availability at the time of booking.',
        'Seats in flights and transfer vehicles will be auto assigned.'
      ]
    },
    remarks: [
      'All meals are provided by Sai Samarth Tours in case the flight reaches destination early morning or leaves late in the evening.',
      'The tour price mentioned for this tour is for Indian nationals only. Rates vary for NRIs or foreign nationals.',
      'NRIs & Foreign nationals must convey proper identity and submit passport copies to booking executive.',
      'Standard Check-in time of hotels in Thailand is 2:00 PM and Check-out time is 12:00 PM.'
    ],
    detailedContent: {
      overview: 'Experience the magic of Thailand with our 5-day Thailand Delights Tour Package. Stay 2 nights in Pattaya and 2 nights in Bangkok, cruise to Coral Island on a speed boat, watch the world-famous Alcazar Cabaret Show, visit historic Buddhist temples, explore Gems Gallery, and shop in Pratunam market.',
      significance: 'Thailand is celebrated as the "Land of Smiles", famous for sacred golden Buddha shrines, pristine tropical islands, world-class nightlife, and vibrant shopping bazaars.',
      bestTimeToVisit: 'November to April offers dry cool weather and ideal beach conditions in Pattaya and Coral Island.',
      placesCovered: [
        'Coral Island (Koh Larn) White Sand Beach',
        'Alcazar Cabaret Show (Pattaya)',
        'Golden Buddha Temple (Wat Traimit)',
        'Marble Temple (Wat Benchamabophit)',
        'Gems Gallery International Store',
        'Pratunam Wholesale Market & MBK Center'
      ],
      travelTips: [
        'Modest dress code (covered shoulders and knees) is strictly enforced in Bangkok Buddhist temples.',
        'Water sports on Coral Island are optional at customer\'s own cost.',
        'Keep passports and departure cards safe for airport immigration.'
      ],
      whyChooseUs: [
        '2 nights deluxe resort stay in Pattaya + 2 nights city hotel in Bangkok',
        'Speedboat transfer & Indian buffet lunch at Coral Island included',
        'Authentic Indian breakfasts, lunches, and dinners included daily'
      ]
    },
    faqs: [
      {
        question: "Is visa required for Indian citizens traveling to Thailand?",
        answer: "Thailand currently offers Visa Exemption / Visa on Arrival for Indian passport holders (subject to government regulations)."
      },
      {
        question: "Is Coral Island speedboat tour included?",
        answer: "Yes, speedboat transfers to Coral Island and Indian buffet lunch on the island are fully included."
      }
    ]
  },

];

export const PILGRIMAGE_PACKAGES = ALL_PACKAGES.filter(p => p.category === 'pilgrimage');
export const DOMESTIC_PACKAGES = ALL_PACKAGES.filter(p => p.category === 'domestic');
export const INTERNATIONAL_PACKAGES = ALL_PACKAGES.filter(p => p.category === 'international');
