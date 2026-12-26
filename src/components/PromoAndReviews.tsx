import React from 'react';
import { Users, Camera, Map, ShieldCheck, ArrowRight, Star, Quote, CheckCircle2 } from 'lucide-react';

export function PromoAndReviews() {
  const whyChooseUs = [
    {
      icon: Users,
      title: 'Expert Devotional Guide',
      desc: 'Dedicated tour managers ensuring smooth VIP Darshan & guidance.'
    },
    {
      icon: Map,
      title: 'Customizable Itineraries',
      desc: 'Tailor-made flight & AC coach packages for senior citizens & families.'
    },
    {
      icon: Camera,
      title: 'Memorable Expeditions',
      desc: 'Seamless travel, handpicked 3-star hotels & 100% vegetarian meals.'
    },
    {
      icon: ShieldCheck,
      title: 'Trusted by Thousands',
      desc: 'Over 20,000+ happy pilgrims guided with care over 10+ years.'
    }
  ];

  const testimonials = [
    {
      name: "Haniya Kk",
      location: "Google Review • 1 Review • 4 Photos",
      packageTag: "Mumbai & Shirdi Tour",
      avatar: "https://ui-avatars.com/api/?name=Haniya+Kk&background=114088&color=F59E0B&bold=true",
      text: "An unforgettable journey – a lifetime of beautiful memories! From the beginning to the end, everything was simply outstanding: arrangements, hospitality, hotel accommodation, transportation, and overall management. Every meal was delicious, and our tour guide was so friendly, caring, knowledgeable, and professional. If anyone is planning a Mumbai–Shirdi trip, I would wholeheartedly recommend Sai Samarth Tours!",
      rating: 5,
      date: "Verified Google Review",
      reviewUrl: "https://www.google.com/maps/contrib/106131693364929491783/reviews?hl=en-GB"
    },
    {
      name: "Yashaswini Yashu",
      location: "Google Review • 1 Review",
      packageTag: "All-Inclusive Yatra",
      avatar: "https://ui-avatars.com/api/?name=Yashaswini+Yashu&background=0B1E3F&color=F59E0B&bold=true",
      text: "Smooth planning from start to finish — great hotels, delicious food, on-time pickups, and zero stress. Would definitely book again. Thank you so much for organizing such a wonderful trip.",
      rating: 5,
      date: "Verified Google Review",
      reviewUrl: "https://www.google.com/maps/contrib/113696188720915365734/reviews?hl=en-GB"
    },
    {
      name: "Vishwa Moni",
      location: "Google Review • 3 Reviews • 3 Photos",
      packageTag: "Kamakhya Package",
      avatar: "https://ui-avatars.com/api/?name=Vishwa+Moni&background=114088&color=F59E0B&bold=true",
      text: "I recently traveled Kamakhya package — it was very well organised and Sparsha darshan was amazing. Our family enjoyed the trip, everyone was well treated and taken care of. Food was very tasty and healthy. Highly recommend Sai Samarth Tours, super service given by Swathi!",
      rating: 5,
      date: "Verified Google Review",
      reviewUrl: "https://www.google.com/maps/contrib/114475340435287058091/reviews?hl=en-GB"
    },
    {
      name: "Manjunath M",
      location: "Local Guide • 56 Reviews • 364 Photos",
      packageTag: "Verified Pilgrim Tour",
      avatar: "https://ui-avatars.com/api/?name=Manjunath+M&background=0B1E3F&color=F59E0B&bold=true",
      text: "Had an absolutely amazing experience with Sai Samarth Tours! From start to finish, everything was perfectly organised and well planned. The best part was the importance they gave to passenger safety, proper arrangements, and quality food throughout the trip. Highly recommended to everyone looking for a safe, well-organised, and memorable travel experience.",
      rating: 5,
      date: "Verified Google Review",
      reviewUrl: "https://www.google.com/maps/contrib/102915173986218727677/reviews?hl=en-GB"
    },
    {
      name: "Swathi Reddy Swathi",
      location: "Google Review • 5 Reviews",
      packageTag: "Kamakhya Devi Darshan",
      avatar: "https://ui-avatars.com/api/?name=Swathi+Reddy&background=114088&color=F59E0B&bold=true",
      text: "Kamakhya Devi darshan trip was organised very well. My dream to visit this place was successfully completed through Sai Samarth Tours. Naveen's coordination was very responsive. Thank you team.",
      rating: 5,
      date: "Verified Google Review",
      reviewUrl: "https://www.google.com/maps/contrib/116650648381477577171/reviews?hl=en-GB"
    },
    {
      name: "Niveditha S",
      location: "Google Review • 9 Reviews • 8 Photos",
      packageTag: "Shirdi with 2 Jyotirlinga",
      avatar: "https://ui-avatars.com/api/?name=Niveditha+S&background=0B1E3F&color=F59E0B&bold=true",
      text: "Very well organised tour package of Shirdi with 2 Jyotirlinga. The arrangements were top notch, the food for all 3 times was so good, and the stay hygiene was great. Our tour manager Naveen was so interactive, responsive, and well organised. Thank you Sai Samarth Tours, looking forward to travel more trips!",
      rating: 5,
      date: "Verified Google Review",
      reviewUrl: "https://www.google.com/maps/contrib/100619457334979347228/reviews?hl=en-GB"
    },
    {
      name: "Nagendra Kumar",
      location: "Google Review • 9 Reviews • 3 Photos",
      packageTag: "Pilgrimage Tour",
      avatar: "https://ui-avatars.com/api/?name=Nagendra+Kumar&background=114088&color=F59E0B&bold=true",
      text: "Very good experience. Enjoyed a lot.",
      rating: 5,
      date: "Verified Google Review",
      reviewUrl: "https://share.google/cC7nj14Q1CJ4Lvwl1"
    }
  ];

  return (
    <section className="w-full py-16 md:py-24 bg-[#FBF9F5] border-b border-gray-200 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ================= 1. WHY CHOOSE US ================= */}
        <div className="text-center mb-12">
          <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-widest text-[#EA580C] bg-amber-50 px-3.5 py-1.5 rounded-full border border-amber-200/80 inline-block mb-3 shadow-2xs">
            ⭐ Why Choose Sai Samarth Tours
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif text-[#114088] mb-3">
            Why Choose Sai Samarth Tours?
          </h2>
          <p className="text-xs sm:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
            From seamless VIP temple darshan to pre-booked flights, pure vegetarian meals, and 3-star accommodations, here is why over 20,000+ devotees choose us.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-[#F59E0B] to-[#EA580C] mx-auto mt-5 rounded-full"></div>
        </div>

        {/* Promo Banner + Why Choose Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20 items-stretch">
          
          {/* Promo Card (Left 5 cols) */}
          <div className="lg:col-span-5 rounded-3xl overflow-hidden relative shadow-xl min-h-[300px] lg:min-h-[340px] group flex flex-col justify-between p-8 text-white">
            <img 
              src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=75" 
              alt="Special pilgrimage tour discount packages from Bangalore - Sai Samarth Tours" 
              width={600}
              height={340}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F2A4A] via-[#0F2A4A]/80 to-transparent"></div>
            
            <div className="relative z-10">
              <span className="inline-block bg-amber-500 text-white font-extrabold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full mb-3 shadow-sm">
                Special Pilgrimage Offers
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold leading-tight mb-2">
                Embark on Your Divine Yatra Today
              </h3>
              <p className="text-xs sm:text-sm text-gray-200 max-w-xs leading-relaxed">
                Avail special group discounts & early bird VIP Darshan booking perks for Shirdi, Kashi & Char Dham circuits.
              </p>
            </div>
            
            <div className="relative z-10 pt-6 border-t border-white/20 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-amber-300 font-semibold block uppercase">All-Inclusive Flight Yatras</span>
                <span className="text-lg font-bold text-white">Starting from ₹18,999/-</span>
              </div>
              <a 
                href="#featured" 
                className="bg-gradient-to-r from-[#F59E0B] to-[#EA580C] text-white font-bold py-2.5 px-5 rounded-xl text-xs hover:shadow-lg transition-all flex items-center gap-1.5 active:scale-95"
              >
                Book Yatra
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Feature Grid (Right 7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {whyChooseUs.map((item, idx) => (
              <div 
                key={idx} 
                className="bg-white p-5 rounded-2xl border border-gray-200/80 hover:border-amber-500/40 shadow-2xs hover:shadow-lg transition-all duration-300 group flex flex-col justify-between"
              >
                <div className="flex items-center gap-3.5 mb-3">
                  <div className="p-3 bg-amber-50 rounded-xl text-[#EA580C] group-hover:bg-[#114088] group-hover:text-amber-300 transition-colors duration-300">
                    <item.icon className="w-5 h-5" strokeWidth={2} />
                  </div>
                  <h4 className="font-serif font-bold text-[#114088] text-base group-hover:text-[#EA580C] transition-colors">
                    {item.title}
                  </h4>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed pl-0.5">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

        </div>

        {/* ================= 2. WHAT OUR TRAVELERS SAY (NEW STRUCTURE) ================= */}
        <div className="pt-4">
          
          {/* Header & Rating Summary */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-gray-200/80 gap-4">
            <div>
              <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-widest text-[#EA580C] bg-amber-50 px-3.5 py-1.5 rounded-full border border-amber-200/80 inline-block mb-3 shadow-2xs">
                💬 Pilgrim Testimonials & Reviews
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#114088]">
                Customer Reviews
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">
                Real feedback from devotees who experienced seamless yatras with us.
              </p>
            </div>

            {/* Overall Rating Badge */}
            <div className="bg-white px-5 py-3 rounded-2xl border border-amber-300 shadow-sm flex items-center gap-3 self-start md:self-auto">
              <div className="text-center border-r border-gray-200 pr-3">
                <span className="text-2xl font-extrabold text-[#114088] leading-none block">4.9</span>
                <span className="text-[9px] text-gray-400 font-bold uppercase">out of 5</span>
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  ))}
                </div>
                <span className="text-[10px] font-bold text-gray-700 block mt-0.5">
                  500+ Verified Pilgrim Reviews
                </span>
              </div>
            </div>
          </div>

          {/* 3-Column Testimonial Grid Structure */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((test, idx) => (
              <div 
                key={idx} 
                className="bg-white rounded-2xl p-6 border border-gray-200/80 hover:border-amber-500/50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group overflow-hidden"
              >
                {/* Decorative Quote Icon Background */}
                <Quote className="absolute top-4 right-4 w-12 h-12 text-amber-500/10 pointer-events-none group-hover:text-amber-500/20 transition-colors" />

                <div>
                  {/* Top Row: Package Tag + Rating Stars */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="bg-amber-50 text-[#EA580C] px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-wider border border-amber-200/80 truncate max-w-[200px]">
                      {test.packageTag}
                    </span>
                    <div className="flex items-center gap-0.5">
                      {[...Array(test.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      ))}
                    </div>
                  </div>

                  {/* Review Text */}
                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed italic mb-6 relative z-10">
                    "{test.text}"
                  </p>
                </div>

                {/* Footer: User Avatar & Info */}
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-3">
                    <img 
                      src={test.avatar} 
                      alt={`${test.name} - Happy Traveler Review for Sai Samarth Tours`} 
                      width={40}
                      height={40}
                      loading="lazy"
                      decoding="async"
                      className="w-10 h-10 rounded-full object-cover border-2 border-amber-400/80 shadow-xs" 
                    />
                    <div>
                      <h4 className="font-bold text-[#114088] text-xs sm:text-sm flex items-center gap-1">
                        {test.reviewUrl ? (
                          <a
                            href={test.reviewUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline"
                          >
                            {test.name}
                          </a>
                        ) : (
                          test.name
                        )}
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 fill-emerald-100 shrink-0" />
                      </h4>
                      <p className="text-[10px] text-gray-400 font-medium">
                        {test.location}
                      </p>
                    </div>
                  </div>

                  <span className="text-[9px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    {test.date}
                  </span>
                </div>

              </div>
            ))}
          </div>

          {/* Google Business Profile / Verified Reviews Trust Banner */}
          <div className="mt-12 bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 text-center sm:text-left">
              <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
                <Star className="w-7 h-7 text-[#F59E0B] fill-[#F59E0B]" />
              </div>
              <div>
                <div className="flex items-center gap-2 justify-center sm:justify-start">
                  <span className="text-xl font-bold font-serif text-[#114088]">4.9 out of 5 Stars</span>
                  <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                    Verified On Google
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">
                  Over 500+ happy travelers from Bangalore rated our pilgrimage & holiday services.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <a
                href="https://share.google/cC7nj14Q1CJ4Lvwl1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#114088] hover:bg-[#0B1E3F] text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all shadow-md"
              >
                <span>Read All Google Reviews</span>
                <span>↗</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
