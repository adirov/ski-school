// Статьи, проживание, услуги и «About us» по-английски: с almaty-travel.kz/en (ноябрь 2026), тексты как есть.
import type { TourProgram } from './programs'

export const INFO_META: Record<string, { badge: string; src: string; pos: string; theme: string }> = {
  "g-lakes": {
    "badge": "Travel guide",
    "src": "/almaty/kolsay-summer.webp",
    "pos": "50% 60%",
    "theme": "lake"
  },
  "g-charyn": {
    "badge": "Travel guide",
    "src": "/almaty/charyn-sunlight.webp",
    "pos": "50% 50%",
    "theme": "canyon"
  },
  "g-booking": {
    "badge": "Travel guide",
    "src": "/almaty/vehicles.webp",
    "pos": "50% 60%",
    "theme": "ring"
  },
  "g-yurts": {
    "badge": "Travel guide",
    "src": "/almaty/yurt-camp.webp",
    "pos": "50% 62%",
    "theme": "ring"
  },
  "about": {
    "badge": "About us",
    "src": "/almaty/vehicles.webp",
    "pos": "50% 60%",
    "theme": "ring"
  },
  "yurts": {
    "badge": "Accommodation",
    "src": "/almaty/yurt-camp.webp",
    "pos": "50% 62%",
    "theme": "ring"
  },
  "stay-saty": {
    "badge": "Accommodation",
    "src": "/almaty/saty-dinner.webp",
    "pos": "50% 45%",
    "theme": "lake"
  },
  "stay-basshi": {
    "badge": "Accommodation",
    "src": "/almaty/basshi-room.webp",
    "pos": "50% 62%",
    "theme": "dune"
  },
  "meals": {
    "badge": "Meals",
    "src": "/almaty/meal-manti.webp",
    "pos": "50% 45%",
    "theme": "canyon"
  },
  "driver": {
    "badge": "Service",
    "src": "/almaty/vehicles.webp",
    "pos": "50% 60%",
    "theme": "ring"
  },
  "air": {
    "badge": "Service",
    "src": "/almaty/tours/airplane-03.webp",
    "pos": "50% 50%",
    "theme": "snow"
  },
  "buggy": {
    "badge": "Service",
    "src": "/almaty/bao-turquoise.webp",
    "pos": "50% 45%",
    "theme": "lake"
  },
  "horses": {
    "badge": "Service",
    "src": "/almaty/tours/altyn-emel-horses-steppe.webp",
    "pos": "50% 60%",
    "theme": "dune"
  },
  "translator": {
    "badge": "Service",
    "src": "/almaty/charyn-travellers.webp",
    "pos": "50% 75%",
    "theme": "canyon"
  }
}

export const INFO: Record<string, TourProgram> = {
  "g-lakes": {"title": "Kolsai and Kaindy from Almaty: One Day or Two?", "intro": ["The one-day express combines Kaindy, Kolsai and Charyn with an early start and a late return. The two-day tour splits the journey with a night in Saty village."], "days": [], "sections": [{"title": "What does the one-day trip involve?", "list": [], "text": ["The current itinerary lists hotel departure at 06:00 and return to Almaty at 23:00. Stops are Kaindy, Kolsai and Charyn Canyon, in that order. Expect a long day with driving and walking rather than a short city excursion."]}, {"title": "What changes with two days?", "list": [], "text": ["Day one covers Charyn Canyon, Kolsai-1 and an overnight stay in Saty. Day two covers Kaindy and the return to Almaty with stops at Black Canyon viewpoints. You stay in a guesthouse or a yurt; accommodation and meals are paid separately or booked as the All inclusive package."]}, {"title": "Which option should you choose?", "list": [], "text": ["Consider the express if you have only one free day and an early departure and late return suit you. Compare the overnight option if you have two days. Tell the manager about your group, preferred walking pace and any time constraints."]}, {"title": "What should you confirm before booking?", "list": [], "text": ["Send your dates, party size, meeting point in Almaty and accommodation preferences. Ask about route availability, walking sections, optional horse riding, meals and the final list of services. We reply with a price for your group."]}], "included": [], "includedNote": "", "faq": [], "photos": [{"src": "/almaty/tours/kaindy-lake-sunken-forest.webp", "alt": "Sunken forest at Lake Kaindy"}]},
  "g-charyn": {"title": "Charyn Canyon: choosing an itinerary and walking level", "intro": ["Charyn Canyon as a day trip from Almaty or combined with the Kolsai and Kaindy lakes: how the tours differ and how much walking to expect."], "days": [], "sections": [{"title": "Charyn alone or a combined trip?", "list": [], "text": ["The dedicated day trip focuses on the canyon. The express with Kaindy and Kolsai combines several distant stops in one day. Compare the sequence and driving times as well as the list of sights."]}, {"title": "How much walking is involved?", "list": [], "text": ["The two-day Charyn, Kolsai and Kaindy itinerary lists a 2.5 km descent into the canyon and a return uphill by local taxi. On other tours the walking part can be shorter or longer: tell us how much you want to walk."]}, {"title": "How should you prepare?", "list": [], "text": ["Wear comfortable closed shoes and bring a hat and sun protection; drinking water is provided in the car. Check the forecast for your date and dress for the weather. Mention any difficulty with descents or uphill walking before agreeing on a programme."]}, {"title": "What needs confirmation?", "list": [], "text": ["Send dates, group size, meeting point and preferred activity level. Confirm meals, transport inside the canyon, return time and the final price. A dedicated day trip and a multi-day itinerary may have different arrangements."]}], "included": [], "includedNote": "", "faq": [], "photos": [{"src": "/almaty/tours/charyn-valley-of-castles.webp", "alt": "Valley of Castles in Charyn Canyon"}]},
  "g-booking": {"title": "How to Book a Private Tour from Almaty", "intro": ["Send us your dates, group size, the places you want to see and how much time you have. We reply on WhatsApp with a price for your group."], "days": [], "sections": [{"title": "What should your first message include?", "list": [], "text": ["Share dates, the number of adults and children, the itinerary you are interested in and where you are staying in Almaty. If dates are undecided, give an approximate period. Do not send passport or payment details in your initial enquiry."]}, {"title": "Already staying in Almaty?", "list": [], "text": ["Explain how many free days you have, where you would like to depart from and when you must return. Our driver-guides speak English. A separate interpreter is a different service."]}, {"title": "What does the price include?", "list": [], "text": ["The tour price includes the private 4x4 SUV and all transport costs, an English-speaking driver-guide, hotel pickup and drop-off in Almaty, national park tickets and eco fees, and drinking water. Meals and accommodation are paid separately or booked as the All inclusive package. Discuss payment, cancellation and possible route changes before you confirm."]}, {"title": "Can you discuss a custom trip?", "list": [], "text": ["Describe the places you want to see and your preferred pace. We can plan a route around your dates and interests, or adapt one of our ready-made tours."]}], "included": [], "includedNote": "", "faq": [], "photos": [{"src": "/almaty/tours/tour-car-land-cruiser.webp", "alt": "SUV for a private tour"}]},
  "g-yurts": {"title": "Yurt stays near Kolsai: what to confirm before travelling", "intro": ["We arrange yurt stays near the Kolsai lakes on private tours from Almaty. Send your dates, and we confirm the location and facilities of your yurt."], "days": [], "sections": [{"title": "Where is the overnight stop?", "list": [], "text": ["Several Kolsai and Kaindy itineraries include a stop in Saty. Not every yurt stands on the lakeshore, so we tell you the exact location and driving time when we plan your trip."]}, {"title": "What are the yurts like?", "list": [], "text": ["Photos of the yurt camp are on our yurt stays page. Tell us what matters to you, such as the bathroom, heating, number of beds or meals, and we will confirm the details for your dates."]}, {"title": "What should you ask before booking?", "list": [], "text": ["Check the location, availability, sleeping arrangements, bathroom facilities, meals, heating in cool weather and check-in and check-out times. Mention children or specific needs in advance."]}, {"title": "How does a stay fit into a tour?", "list": [], "text": ["Compare the two-day Charyn, Kolsai and Kaindy trip with longer programmes. Tell us whether you prefer a yurt or a guesthouse, and we will include it in your tour plan."]}], "included": [], "includedNote": "", "faq": [], "photos": [{"src": "/almaty/tours/yurt-08.webp", "alt": "Yurt near the Kolsai lakes"}]},
  "about": {"title": "About Kazakhstan Travel", "intro": ["Private tours from Almaty with a driver-guide. Contact us to discuss your itinerary."], "days": [], "sections": [{"title": "About us", "list": [], "text": ["Kazakhstan Travel is a licensed tour operator based in Almaty. Since 2011 we have been running custom jeep tours across Kazakhstan.", "We do not run mass tours: every itinerary is built around the guest, so we host about 700–1,000 travellers a year. You travel only with your own party in an SUV with an experienced driver-guide, with no crowded buses or rushed schedules.", "We choose the best hotels, guesthouses and restaurants available and have worked with the same trusted partners for many years. Rooms always have private facilities. We take care of national park permits and tickets."]}, {"title": "Tailored to your request", "list": ["Every tour can be customised: route, pace and stops are planned around you", "Hiking is optional: we can add walks or leave them out completely", "Suitable for any age, no restrictions", "Transport with a driver-guide only is also available", "Private trips and groups of up to 50 people"], "text": ["The main season is summer. We also work in winter, depending on the weather and open roads; Charyn Canyon and the lakes are open all year."]}], "included": ["Private 4x4 SUV and all transport costs", "English-speaking driver-guide", "Pickup and drop-off at your hotel in Almaty", "National park entrance tickets and eco fees", "Drinking water"], "includedNote": "Meals and accommodation are paid separately, or choose the All inclusive package with hotels in the national parks and meals.", "faq": [], "photos": [{"src": "/almaty/tours/transport-11.webp", "alt": "Kazakhstan Travel transport"}, {"src": "/almaty/tours/transport-12.webp", "alt": "Kazakhstan Travel transport"}, {"src": "/almaty/tours/transport-13.webp", "alt": "Kazakhstan Travel transport"}, {"src": "/almaty/tours/transport-14.webp", "alt": "Kazakhstan Travel transport"}, {"src": "/almaty/tours/transport-15.webp", "alt": "Kazakhstan Travel transport"}, {"src": "/almaty/tours/transport-16.webp", "alt": "Kazakhstan Travel transport"}]},
  "yurts": {"title": "Yurt Stays near Kolsai Lakes", "intro": ["Explore yurt stays at Kolsai. View the exterior and interior photographs, then message us with your travel dates and number of guests."], "days": [], "sections": [], "included": [], "includedNote": "", "faq": [], "photos": [{"src": "/almaty/tours/yurt-08.webp", "alt": "Yurts: exterior and interior"}, {"src": "/almaty/tours/yurt-04.webp", "alt": "Yurts: exterior and interior"}, {"src": "/almaty/tours/yurt-05.webp", "alt": "Yurts: exterior and interior"}, {"src": "/almaty/tours/yurt-06.webp", "alt": "Yurts: exterior and interior"}, {"src": "/almaty/tours/yurt-07.webp", "alt": "Yurts: exterior and interior"}, {"src": "/almaty/tours/yurt-09.webp", "alt": "Yurts: exterior and interior"}]},
  "driver": {"title": "Private Driver-Guide in Almaty", "intro": ["Book a private driver-guide in Almaty: you travel only with your own group in our 4x4 SUV, with an English-speaking driver-guide who meets you at your hotel, drives the route at your pace and tells you about the places on the way.", "Use it for a private tour to Charyn Canyon, the Kolsai and Kaindy lakes or Altyn-Emel, for a day in the mountains around Almaty, or simply as transport with a driver-guide. The tour price includes the car and fuel, the driver-guide, park tickets and eco fees, water and hotel pickup; meals and accommodation are separate or come as an All inclusive package.", "Send your dates, the number of travellers and the route on WhatsApp, and we will reply with a price."], "days": [], "sections": [{"title": "Our cars on the road", "list": [], "text": ["We use our own 4x4 SUVs, suitable for mountain and gravel roads to the lakes and national parks."]}, {"title": "Driver-guide or a full private tour?", "list": [], "text": ["A driver-guide drives our 4x4 and also shows you the places: he knows the roads, the trails and the best viewpoints, and speaks English. You can book him for one of our ready routes, for your own route, or simply as transport with a driver. A private tour is the same car and driver-guide plus a planned programme and, if you like, booked hotels and meals (All inclusive). Either way, only your group is in the car."]}, {"title": "When a driver-guide is the best choice", "list": ["You want to set your own pace and stops, for example for photography", "You travel with children or older relatives and need a flexible day", "You are combining several places, such as Charyn, Kolsai and Altyn-Emel, over a few days", "You want local help with park tickets, roads and timing"], "text": []}], "included": [], "includedNote": "", "faq": [{"q": "Does the driver-guide speak English?", "a": "Yes."}, {"q": "Is fuel included?", "a": "Yes. The price includes the car and all transport costs, the driver-guide, park tickets and eco fees, water and hotel pickup."}, {"q": "Do I need an SUV for Kolsai and Kaindy?", "a": "The roads to the lakes include mountain and gravel sections, which is why we use 4x4 vehicles."}, {"q": "Can the driver-guide stay with us for several days?", "a": "Yes, for multi-day routes such as the Golden Ring."}, {"q": "Can we change the route on the day?", "a": "Within reason, yes: discuss it with your driver-guide. Big changes are best agreed in advance on WhatsApp."}, {"q": "Are meals and hotels included?", "a": "No, they are paid separately or booked as the All inclusive package."}], "photos": [{"src": "/almaty/tours/transport-11.webp", "alt": "Kazakhstan Travel transport"}, {"src": "/almaty/tours/transport-12.webp", "alt": "Kazakhstan Travel transport"}, {"src": "/almaty/tours/transport-13.webp", "alt": "Kazakhstan Travel transport"}, {"src": "/almaty/tours/transport-14.webp", "alt": "Kazakhstan Travel transport"}, {"src": "/almaty/tours/transport-15.webp", "alt": "Kazakhstan Travel transport"}, {"src": "/almaty/tours/transport-16.webp", "alt": "Kazakhstan Travel transport"}]},
  "air": {"title": "Airplane and helicopter flights", "intro": ["Airplane flights and helicopter rides over the Almaty mountains. Send us your dates and group size and we will suggest an option."], "days": [], "sections": [{"title": "What we arrange", "list": ["Airplane flights", "Helicopter flights"], "text": []}], "included": [], "includedNote": "", "faq": [], "photos": [{"src": "/almaty/tours/airplane-03.webp", "alt": "Aircraft and views from a flight"}, {"src": "/almaty/tours/airplane-01.webp", "alt": "Aircraft and views from a flight"}, {"src": "/almaty/tours/airplane-02.webp", "alt": "Aircraft and views from a flight"}]},
  "buggy": {"title": "Buggy and ATV Routes near Almaty", "intro": ["Route 1: 1 hour, 13 km. Paved road: Alma-Arasan dam and Ayusai visitor centre.", "Route 2: 2 hours, 22–25 km. Paved road: Alma-Arasan springs, dam, Ayusai and waterfall.", "Route 3: 1.5 hours, 15–20 km. Off-road: Kazachka River gorge and panoramic meadow.", "Big Almaty Lake: 3 hours, off-road. Original passport or identity document required.", "Drivers must be 18 or older on routes 1–3. Instruction, guide support and basic protective equipment are included."], "days": [], "sections": [], "included": [], "includedNote": "", "faq": [], "photos": []},
  "horses": {"title": "Horse Riding in the Mountains near Almaty", "intro": ["We operate in Medeo gorge. The duration of the tour is 2h, 3h, 4h, 5–6h.", "Kim-asar gorge — 12 km. Butakovsky waterfall.", "Kok-zhailau — with climbing the spurs with a view of the city.", "Furmanov Peak — visit the famous Swing.", "Lake Manshuk Mametova — in the Maloalmatsky gorge, at 3550 metres above sea level.", "Upper Gorelnik — visit a hot spring.", "Chimbulak.", "2-hour walk through pine and birch groves.", "You will be accompanied by a guide responsible for the horses and your safety."], "days": [], "sections": [], "included": [], "includedNote": "", "faq": [], "photos": []},
  "translator": {"title": "Guiding and interpreter requests", "intro": ["English-speaking driver-guide service is described in the private tour programs. A separate interpreter for meetings or other tasks is arranged individually. Tell us the language, dates and purpose of your request."], "days": [], "sections": [], "included": [], "includedNote": "", "faq": [], "photos": []},
  "stay-basshi": {"title": "Guesthouse in Basshi", "intro": ["In a guesthouse in Basshi village. Accommodation and meals are paid separately or booked as the All inclusive package.", "We choose the best hotels, guesthouses and restaurants available and have worked with the same trusted partners for many years. Rooms always have private facilities. We take care of national park permits and tickets."], "days": [], "sections": [], "included": [], "includedNote": "", "faq": [], "photos": [{"src": "/almaty/tours/basshi-guesthouse-room.webp", "alt": "Guesthouse in Basshi"}, {"src": "/almaty/tours/basshi-guesthouse-room-2.webp", "alt": "Guesthouse in Basshi"}, {"src": "/almaty/tours/basshi-guesthouse-hall.webp", "alt": "Guesthouse in Basshi"}, {"src": "/almaty/tours/basshi-guesthouse-bathroom.webp", "alt": "Guesthouse in Basshi"}]},
  "stay-saty": {"title": "Overnight in Saty", "intro": ["The night is spent in Saty village, in a guesthouse or a yurt. Accommodation and meals are paid separately or booked as the All inclusive package; tell us which you prefer.", "We choose the best hotels, guesthouses and restaurants available and have worked with the same trusted partners for many years. Rooms always have private facilities. We take care of national park permits and tickets."], "days": [], "sections": [], "included": [], "includedNote": "", "faq": [{"q": "Can we stay in a yurt?", "a": "Yes, yurt stays near Kolsai can be arranged for the night in Saty."}], "photos": [{"src": "/almaty/tours/saty-guesthouse-dinner.webp", "alt": "Overnight in Saty"}, {"src": "/almaty/tours/yurt-camp-day.webp", "alt": "Overnight in Saty"}, {"src": "/almaty/tours/yurt-camp-interior.webp", "alt": "Overnight in Saty"}]},
  "meals": {"title": "Meals on tour", "intro": ["Meals and accommodation are paid separately, or choose the All inclusive package with hotels in the national parks and meals.", "We choose the best hotels, guesthouses and restaurants available and have worked with the same trusted partners for many years. Rooms always have private facilities. We take care of national park permits and tickets."], "days": [], "sections": [], "included": [], "includedNote": "", "faq": [], "photos": [{"src": "/almaty/tours/tour-meal-manti.webp", "alt": "Meals on tour"}, {"src": "/almaty/tours/saty-guesthouse-dinner.webp", "alt": "Meals on tour"}]},
}
