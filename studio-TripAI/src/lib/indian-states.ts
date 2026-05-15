export type IndianState = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  imageHint: string;
  capital: string;
  mapQuery: string;
  touristPlaces: { name: string; type: string }[];
};

export const indianStates: IndianState[] = [
  {
    slug: "bihar",
    name: "Bihar",
    tagline: "Land of Kings, Scholars, and the Struggle",
    description:
      "Famous for its profound ancient history, Bihar is the birthplace of Buddhism and Jainism. From the majestic ruins of Nalanda to the spiritual Mahabodhi Temple, it is a land of resilience and deep intellectual heritage.",
    image: "https://picsum.photos/seed/bihar-heritage/800/600",
    imageHint: "bihar heritage mahabodhi",
    capital: "Patna",
    mapQuery: "Bihar, India",
    touristPlaces: [
      { name: "Mahabodhi Temple, Bodh Gaya", type: "Spiritual" },
      { name: "Nalanda University Ruins", type: "Heritage" },
      { name: "Rajgir Hot Springs", type: "Nature" },
      { name: "Vikramshila Ruins", type: "Heritage" },
      { name: "Patna Sahib Gurudwara", type: "Spiritual" },
    ],
  },
  {
    slug: "uttar-pradesh",
    name: "Uttar Pradesh",
    tagline: "Bharat ka Anokha Pradesh",
    description:
      "Home to the world-famous Taj Mahal in Agra and the spiritual hubs of Varanasi and Ayodhya, Uttar Pradesh is a unique blend of ancient traditions and rapid modern development.",
    image: "https://picsum.photos/seed/up-city-heritage/800/600",
    imageHint: "uttar pradesh skyline",
    capital: "Lucknow",
    mapQuery: "Uttar Pradesh, India",
    touristPlaces: [
      { name: "Taj Mahal, Agra", type: "Wonder" },
      { name: "Varanasi Ghats", type: "Spiritual" },
      { name: "Ayodhya Ram Mandir", type: "Spiritual" },
      { name: "Sarnath Buddhist Site", type: "Heritage" },
      { name: "Fatehpur Sikri", type: "Monument" },
    ],
  },
  {
    slug: "rajasthan",
    name: "Rajasthan",
    tagline: "The Land of Kings",
    description:
      'Known as the "Land of Kings," it is world-famous for its majestic forts, desert safaris, and vibrant royal culture in cities like Jaipur and Udaipur.',
    image: "https://picsum.photos/seed/rajasthan-fort-view/800/600",
    imageHint: "rajasthan palace",
    capital: "Jaipur",
    mapQuery: "Rajasthan, India",
    touristPlaces: [
      { name: "Amber Fort, Jaipur", type: "Fort" },
      { name: "Lake Palace, Udaipur", type: "Palace" },
      { name: "Jaisalmer Fort", type: "Fort" },
      { name: "Thar Desert Safari", type: "Adventure" },
      { name: "Hawa Mahal", type: "Monument" },
    ],
  },
  {
    slug: "maharashtra",
    name: "Maharashtra",
    tagline: "India's Economic Powerhouse",
    description:
      "India's economic powerhouse, known for housing the financial capital, Mumbai, as well as the historic Ajanta and Ellora caves.",
    image: "https://picsum.photos/seed/mumbai-heritage/800/600",
    imageHint: "mumbai gateway",
    capital: "Mumbai",
    mapQuery: "Maharashtra, India",
    touristPlaces: [
      { name: "Gateway of India, Mumbai", type: "Monument" },
      { name: "Ajanta Caves", type: "UNESCO" },
      { name: "Ellora Caves", type: "UNESCO" },
      { name: "Lonavala Hill Station", type: "Nature" },
      { name: "Shirdi Sai Baba Temple", type: "Spiritual" },
    ],
  },
  {
    slug: "tamil-nadu",
    name: "Tamil Nadu",
    tagline: "Land of Dravidian Arts",
    description:
      "Located in the south, this state is revered for its towering Dravidian-style temple architecture, rich classical arts, and bustling metropolitan capital, Chennai.",
    image: "https://picsum.photos/seed/tamil-temple/800/600",
    imageHint: "madurai temple",
    capital: "Chennai",
    mapQuery: "Tamil Nadu, India",
    touristPlaces: [
      { name: "Meenakshi Temple, Madurai", type: "Temple" },
      { name: "Rameswaram", type: "Spiritual" },
      { name: "Ooty Hill Station", type: "Nature" },
      { name: "Mahabalipuram Shore Temple", type: "Heritage" },
      { name: "Kanyakumari", type: "Coastal" },
    ],
  },
  {
    slug: "west-bengal",
    name: "West Bengal",
    tagline: "Cultural Capital",
    description:
      "The cultural capital of the east, celebrated for its grand Durga Puja festivals, literary history, and the mangrove forests of the Sundarbans.",
    image: "https://picsum.photos/seed/wb-howrah/800/600",
    imageHint: "howrah bridge",
    capital: "Kolkata",
    mapQuery: "West Bengal, India",
    touristPlaces: [
      { name: "Victoria Memorial, Kolkata", type: "Monument" },
      { name: "Sundarbans National Park", type: "Wildlife" },
      { name: "Darjeeling Tea Gardens", type: "Nature" },
      { name: "Howrah Bridge", type: "Landmark" },
      { name: "Kalighat Temple", type: "Spiritual" },
    ],
  },
  {
    slug: "kerala",
    name: "Kerala",
    tagline: "God's Own Country",
    description:
      'Known as "God\'s Own Country," it draws tourists for its tranquil backwaters, Ayurvedic wellness centers, and pristine palm-lined beaches.',
    image: "https://picsum.photos/seed/kerala-backwater-boat/800/600",
    imageHint: "kerala houseboat",
    capital: "Thiruvananthapuram",
    mapQuery: "Kerala, India",
    touristPlaces: [
      { name: "Alleppey Backwaters", type: "Nature" },
      { name: "Munnar Tea Hills", type: "Hill Station" },
      { name: "Fort Kochi", type: "Heritage" },
      { name: "Wayanad Wildlife", type: "Wildlife" },
      { name: "Kovalam Beach", type: "Beach" },
    ],
  },
  {
    slug: "punjab",
    name: "Punjab",
    tagline: "Land of Five Rivers",
    description:
      "Famous for its rich agricultural heritage, vibrant folk music, and the iconic Golden Temple located in Amritsar.",
    image: "https://picsum.photos/seed/punjab-golden/800/600",
    imageHint: "golden temple",
    capital: "Chandigarh",
    mapQuery: "Punjab, India",
    touristPlaces: [
      { name: "Golden Temple, Amritsar", type: "Spiritual" },
      { name: "Jallianwala Bagh", type: "Heritage" },
      { name: "Wagah Border Ceremony", type: "Experience" },
      { name: "Rock Garden, Chandigarh", type: "Garden" },
      { name: "Anandpur Sahib", type: "Spiritual" },
    ],
  },
  {
    slug: "gujarat",
    name: "Gujarat",
    tagline: "The Jewel of Western India",
    description:
      "Known for its long coastline, the famous Rann of Kutch salt flats, and being the birthplace of Mahatma Gandhi.",
    image: "https://picsum.photos/seed/gujarat-rann/800/600",
    imageHint: "rann kutch",
    capital: "Gandhinagar",
    mapQuery: "Gujarat, India",
    touristPlaces: [
      { name: "Rann of Kutch", type: "Desert" },
      { name: "Statue of Unity", type: "Monument" },
      { name: "Somnath Temple", type: "Spiritual" },
      { name: "Gir National Park", type: "Wildlife" },
      { name: "Sabarmati Ashram, Ahmedabad", type: "Heritage" },
    ],
  },
  {
    slug: "himachal-pradesh",
    name: "Himachal Pradesh",
    tagline: "Himalayan Wonderland",
    description:
      "A breathtaking mountainous state in the Himalayas, famous for its scenic hill stations like Shimla, Manali, and thrilling adventure sports.",
    image: "https://picsum.photos/seed/himachal-snow/800/600",
    imageHint: "himachal mountains",
    capital: "Shimla",
    mapQuery: "Himachal Pradesh, India",
    touristPlaces: [
      { name: "Shimla Ridge", type: "Hill Station" },
      { name: "Manali Solang Valley", type: "Adventure" },
      { name: "Dharamshala McLeodganj", type: "Spiritual" },
      { name: "Spiti Valley", type: "Nature" },
      { name: "Kasol Parvati Valley", type: "Trekking" },
    ],
  },
];

export function getStateBySlug(slug: string): IndianState | undefined {
  return indianStates.find((s) => s.slug === slug);
}

export function getGoogleMapsUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
