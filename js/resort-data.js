// Our Extra Weeks – villa and resort details shown on the week pages (/week.html?ref=…).
// Edit the text here; both the week pages and the home page read this file.
//
// Villa lookup tries  resortKey|roomtype|view  first (view = the Weeks tab "view", lowercased, letters only,
// e.g. "pv|2br|panoramic"), then  resortKey|roomtype  (e.g. "north|studio", "pv|1br", "kaan|2br").
// resortKey: kaan, north, kier, pv, cancun, cabos.

const ROOM_DETAILS = {
 "note": "Details are from the resort's information at the time of booking and are a guide only. Resorts and cities can change amenities, fees, taxes and layouts at any time without prior notice, so check with the resort for the latest.",
 "villa": {
  "kaan|2br": [
   "2-bedroom lock-off villa: a 1-bedroom villa plus a connecting studio, over 1,100 sq ft",
   "2 king beds and 2 queen sofa beds, sleeps 8",
   "2 bathrooms; the main bath has a separate whirlpool tub and shower",
   "Full kitchen, plus a kitchenette in the studio side",
   "Washer and dryer in the villa",
   "Furnished lanai or balcony",
   "Free Wi-Fi"
  ],
  "north|2br": [
   "2-bedroom lock-off villa: a 1-bedroom villa plus a connecting studio, up to about 1,230 sq ft",
   "2 king beds and 2 queen sofa beds, sleeps 8",
   "2 bathrooms; the main bath has a separate whirlpool tub and shower",
   "Full kitchen, plus a kitchenette in the studio side",
   "Washer and dryer in the villa",
   "Furnished lanai or balcony",
   "Free Wi-Fi"
  ],
  "north|studio": [
   "Premium studio: king bed and a sofa sitting area in one room, sleeps 4",
   "Bathroom with a whirlpool tub and a separate shower",
   "Kitchenette for light cooking",
   "Washer and dryer in the studio",
   "Lanai with a small table and chairs",
   "Free Wi-Fi"
  ],
  "north|studio|oceanfront": [
   "Premium studio: king bed and a sofa sitting area in one room, sleeps 4",
   "Bathroom with a whirlpool tub and a separate shower",
   "Kitchenette for light cooking",
   "Washer and dryer in the studio",
   "Lanai with a small table and chairs",
   "Free Wi-Fi",
   "Parking: the resort charges about US$35 per day for this reservation (the free owners' self-parking doesn't apply), paid to the resort"
  ],
  "north|studio|oceanview": [
   "Premium studio: king bed and a sofa sitting area in one room, sleeps 4",
   "Bathroom with a whirlpool tub and a separate shower",
   "Kitchenette for light cooking",
   "Washer and dryer in the studio",
   "Lanai with a small table and chairs",
   "Free Wi-Fi",
   "Parking: the resort charges about US$35 per day for this reservation (the free owners' self-parking doesn't apply), paid to the resort"
  ],
  "pv|1br": [
   "1-bedroom oceanfront suite, 1,545 sq ft",
   "King bed plus a sofa bed in the living room, sleeps 4",
   "2 bathrooms: the main one has a whirlpool tub, a separate shower and a walk-in closet; a second bathroom is off the hall",
   "Full gourmet kitchen with stainless steel appliances, plus a dining room",
   "Washer and dryer",
   "Private terrace with an oversized hammock and dining table",
   "Air conditioning, ceiling fans and flat-screen TV",
   "Wi-Fi for all guests, safe, daily housekeeping",
   "The resort assigns the exact suite and building at check-in"
  ],
  "pv|2br": [
   "2-bedroom oceanfront beach suite, about 2,083 sq ft, with a large wraparound terrace",
   "King bed in the main bedroom, 2 queen beds in the second, plus a sofa bed, sleeps 6",
   "3 bathrooms: one for each bedroom plus one off the hall; the main bath has a whirlpool tub, a separate shower and a walk-in closet",
   "Full gourmet kitchen with granite and marble counters, plus a dining room",
   "Washer and dryer",
   "Terrace with an oversized hammock, dining table and loungers",
   "Air conditioning, ceiling fans and flat-screen TVs",
   "Wi-Fi for all guests, safe, daily housekeeping",
   "The resort assigns the exact suite and building at check-in"
  ],
  "pv|2br|panoramic": [
   "2-bedroom Panoramic suite, 3,229 sq ft, with views over Banderas Bay and the Sierra Madre (not oceanfront)",
   "King bed in the main bedroom, 2 queen beds in the second, plus a sofa bed, sleeps 6",
   "3 bathrooms: one for each bedroom plus one off the foyer; the main bath has a soaking tub, a separate shower and dual vanities",
   "Private terrace off the main bedroom with its own hot tub",
   "Wraparound terrace with an oversized hammock, dining table and loungers",
   "Full kitchen with a granite island, pantry and laundry area",
   "Flat-screen TV in each bedroom, Wi-Fi included",
   "The resort assigns the exact suite and building at check-in"
  ]
 },
 "resort": {
  "kaan": [
   "On Kāʻanapali Beach, set in 26 acres of gardens",
   "Two heated oceanfront pools with waterfalls and whirlpools",
   "Kids' pool area and a kids' club (fee)",
   "Spa Helani and a WestinWORKOUT fitness studio",
   "Lighted tennis courts",
   "Restaurants and markets on site",
   "Hawaii occupancy fee of about US$45 per night (2-bedroom), paid to the resort; free self-parking for owners' guests, valet about US$40 per night"
  ],
  "north": [
   "On North Kāʻanapali Beach, set in 26 acres of gardens",
   "Pools with waterfalls and a waterslide, plus whirlpools",
   "Kids' pool area",
   "WestinWORKOUT fitness studio",
   "Kai Ala Market and a restaurant on site",
   "Next door to its sister resort, the Westin Kāʻanapali Ocean Resort Villas",
   "Hawaii occupancy fee of about US$36 per night (2-bedroom), paid to the resort; free self-parking for owners' guests, valet about US$35 per night"
  ],
  "pv": [
   "White-sand beach on Banderas Bay, about 40 minutes south of Puerto Vallarta airport",
   "Infinity pools and heated outdoor whirlpools",
   "Spa Imagine and an ocean-view gym",
   "Blanca Blue (Mexican fine dining), BocaDos Steak House and Aquazul pool and beach bar; Christmas dinner bookings usually open about a month before",
   "Kids' club for ages 4–12, open 10 am to 5 pm (activities about US$5 per child, up to US$27 with a meal)",
   "Optional all-inclusive add-on, bought from the resort and not included in your rental price, per person per night: adults about US$155 with alcohol or US$132 without; teens (13–17) US$132 and children (12 and under) about US$78, both non-alcoholic. Minimum 3 consecutive nights, 10% off for 5 nights or more. If you add the plan, everyone in the suite must have it for the same nights",
   "Room service 7 am to 11 pm and a 24-hour concierge",
   "Free parking. Airport transfers aren't included: book them through the resort (from about US$112 round trip) or a transfer company of your choice",
   "Check-in 4 pm, check-out 11 am; minimum check-in age 18",
   "Hotel Mousai next door is a separate adults-only hotel and isn't included"
  ]
 }
};

// Photos for the week pages. Add entries when photos are ready; the gallery appears automatically.
// Keys: a villa key as above ("pv|2br"), or just a resortKey ("pv") for resort-wide photos.
// Put the files in /img/photos/ and list them like:
//   'pv|2br': [ { src: '/img/photos/gb-2br-living-1200.jpg', alt: 'Living room of the 2-bedroom suite' } ],
const PHOTOS = {
};

// Official resort websites
const RESORT_URL = {
  kaan: 'https://www.marriott.com/en-us/hotels/oggws-the-westin-kaanapali-ocean-resort-villas/overview/',
  north: 'https://www.marriott.com/en-us/hotels/oggwn-the-westin-kaanapali-ocean-resort-villas-north/overview/',
  kier: 'https://www.marriott.com/en-us/hotels/phxwk-the-westin-kierland-villas-scottsdale/overview/',
  pv: 'https://www.garzablancaresort.com/puerto-vallarta',
  cancun: 'https://cancun.garzablancaresort.com/',
  cabos: 'https://www.garzablancaresort.com/los-cabos'
};
