// ============================================================
// data.js — All business data for Lahore Food Directory
// This file stores every restaurant, brand, and company.
// To add a new business, just copy a block and fill in details.
// ============================================================

const RESTAURANTS = [
  {
    id: "r1",
    name: "Cuckoo's Den",
    category: "Fine Dining",
    description:
      "A legendary rooftop restaurant inside a haveli in the Walled City, famous for its Pakistani cuisine with a breathtaking view of the Badshahi Mosque. One of the most iconic dining experiences in Lahore.",
    address: "Opposite Badshahi Mosque, Fort Road, Walled City, Lahore",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.0!2d74.3101!3d31.5881!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391904e9c1ff6d13%3A0xa8bde97c85e9c03e!2sCuckoo's%20Den!5e0!3m2!1sen!2spk!4v1",
    mapLink: "https://maps.google.com/?q=Cuckoo's+Den+Lahore",
    phone: "+92-42-3722-0145",
    website: "https://www.cuckoos.com.pk",
    hours: "12:00 PM – 12:00 AM (Daily)",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80",
    rating: 4.5,
    reviews: 1240,
    tags: ["Rooftop", "Pakistani", "Heritage", "Walled City"],
  },
  {
    id: "r2",
    name: "Café Aylanto",
    category: "Continental",
    description:
      "An upscale café-restaurant in Gulberg offering continental and Pakistani fusion cuisine. Known for its elegant ambiance, great steaks, and extensive menu. A favourite for business lunches and family dinners.",
    address: "13-C/1, M.M. Alam Road, Gulberg III, Lahore",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.0!2d74.3587!3d31.5074!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391904b0a3b5b26f%3A0x12cd8b2ad1b3!2sCafe%20Aylanto!5e0!3m2!1sen!2spk!4v1",
    mapLink: "https://maps.google.com/?q=Cafe+Aylanto+Gulberg+Lahore",
    phone: "+92-42-3578-2525",
    website: null,
    hours: "12:00 PM – 1:00 AM (Daily)",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80",
    rating: 4.3,
    reviews: 2100,
    tags: ["Continental", "Fusion", "Gulberg", "Fine Dining"],
  },
  {
    id: "r3",
    name: "Andaaz Restaurant",
    category: "Pakistani",
    description:
      "A rooftop restaurant in the heart of Gulberg, famous for traditional Pakistani BBQ, karahi, and sajji. One of the most popular spots for lahori food lovers. The open-air setup gives a wonderful dining experience.",
    address: "13-A, Jail Road, Gulberg, Lahore",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.5!2d74.3402!3d31.5041!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391904c3c3c3c3c3%3A0x1!2sAndaaz+Restaurant+Lahore!5e0!3m2!1sen!2spk!4v1",
    mapLink: "https://maps.google.com/?q=Andaaz+Restaurant+Lahore",
    phone: "+92-42-3571-1234",
    website: null,
    hours: "12:00 PM – 2:00 AM (Daily)",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
    rating: 4.2,
    reviews: 870,
    tags: ["BBQ", "Pakistani", "Rooftop", "Karahi"],
  },
  {
    id: "r4",
    name: "Butt Karahi",
    category: "Pakistani",
    description:
      "An iconic Lahori street food landmark that has been serving legendary mutton karahi for over 40 years. Located in Mozang, this place is a pilgrimage site for karahi lovers. Always packed with locals and tourists.",
    address: "Mozang Chungi, Lahore",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.0!2d74.3400!3d31.5600!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919047c3c3c3c3c%3A0x1!2sButt+Karahi+Lahore!5e0!3m2!1sen!2spk!4v1",
    mapLink: "https://maps.google.com/?q=Butt+Karahi+Mozang+Lahore",
    phone: null,
    website: null,
    hours: "6:00 PM – 3:00 AM (Daily)",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600&q=80",
    rating: 4.7,
    reviews: 3400,
    tags: ["Karahi", "Street Food", "Mozang", "Local Favourite"],
  },
  {
    id: "r5",
    name: "Haveli Restaurant",
    category: "Pakistani",
    description:
      "Set inside a beautifully restored haveli in the Walled City, this restaurant offers authentic Lahori cuisine in a heritage setting. The food dhol, live music, and stunning architecture make it a must-visit tourist spot.",
    address: "Haveli Baroodkhana, Chowk Wazir Khan, Walled City, Lahore",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.2!2d74.3230!3d31.5820!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190517c3c3c3c3%3A0x1!2sHaveli+Restaurant+Lahore!5e0!3m2!1sen!2spk!4v1",
    mapLink: "https://maps.google.com/?q=Haveli+Restaurant+Walled+City+Lahore",
    phone: "+92-300-844-4020",
    website: "https://www.havelirestaurant.pk",
    hours: "12:00 PM – 11:00 PM (Daily)",
    image: "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?w=600&q=80",
    rating: 4.4,
    reviews: 1860,
    tags: ["Heritage", "Walled City", "Pakistani", "Tourist Spot"],
  },
  {
    id: "r6",
    name: "Cooco's Café",
    category: "Café",
    description:
      "A chic, artistic café in the Walled City that is a haven for artists, writers, and intellectuals. Serves great coffee, chai, and light meals in a bohemian setting decorated with traditional Lahori art and crafts.",
    address: "Chowk Wazir Khan, Gali Surjan Singh, Walled City, Lahore",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.2!2d74.3230!3d31.5820!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190517c3c3c3c3%3A0x2!2sCoocos+Cafe+Lahore!5e0!3m2!1sen!2spk!4v1",
    mapLink: "https://maps.google.com/?q=Cooco's+Cafe+Lahore",
    phone: "+92-300-000-0000",
    website: null,
    hours: "10:00 AM – 10:00 PM (Daily)",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&q=80",
    rating: 4.1,
    reviews: 620,
    tags: ["Café", "Artistic", "Walled City", "Coffee"],
  },
  {
    id: "r7",
    name: "Saloos",
    category: "Pakistani",
    description:
      "A timeless institution serving some of the finest nihari and paye in Lahore since decades. Located near the Data Darbar area, it draws food pilgrims from across the city for its slow-cooked, aromatic breakfast dishes.",
    address: "Near Data Darbar, Lahore",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.0!2d74.3100!3d31.5700!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391904a0a0a0a0a0%3A0x1!2sSaloos+Lahore!5e0!3m2!1sen!2spk!4v1",
    mapLink: "https://maps.google.com/?q=Saloos+Restaurant+Lahore",
    phone: null,
    website: null,
    hours: "6:00 AM – 12:00 PM (Daily)",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80",
    rating: 4.6,
    reviews: 2800,
    tags: ["Nihari", "Breakfast", "Traditional", "Data Darbar"],
  },
  {
    id: "r8",
    name: "The Pantry",
    category: "Café",
    description:
      "A cozy modern café in DHA that is loved for its all-day breakfast, homemade baked goods, and excellent specialty coffee. The warm interiors and friendly staff make it a neighborhood favourite for brunch.",
    address: "15-Y, Commercial Area, DHA Phase 3, Lahore",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3404.0!2d74.3900!3d31.4800!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190601c3c3c3c3%3A0x1!2sThe+Pantry+DHA+Lahore!5e0!3m2!1sen!2spk!4v1",
    mapLink: "https://maps.google.com/?q=The+Pantry+DHA+Lahore",
    phone: "+92-302-866-8877",
    website: null,
    hours: "8:00 AM – 11:00 PM (Daily)",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
    rating: 4.3,
    reviews: 940,
    tags: ["Brunch", "Coffee", "DHA", "Bakery"],
  },
];

const FOOD_BRANDS = [
  {
    id: "b1",
    name: "K&Ns Foods",
    category: "Poultry & Frozen Foods",
    description:
      "Pakistan's largest poultry and processed food company, founded in Lahore. K&Ns is known for its high-quality chicken products, ready-to-cook frozen meals, and halal-certified products exported globally. A household name in Pakistani kitchens.",
    address: "K&Ns Head Office, 130-G, Gulberg III, Lahore",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.0!2d74.3587!3d31.5074!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391904b5b5b5b5b5%3A0x1!2sK%26Ns+Foods+Lahore!5e0!3m2!1sen!2spk!4v1",
    mapLink: "https://maps.google.com/?q=K&Ns+Foods+Lahore",
    phone: "+92-42-3576-0001",
    website: "https://www.kandns.com",
    hours: "Mon–Sat: 9:00 AM – 6:00 PM",
    image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=600&q=80",
    rating: 4.5,
    reviews: 5600,
    tags: ["Poultry", "Frozen Foods", "Halal", "National Brand"],
  },
  {
    id: "b2",
    name: "Shezan International",
    category: "Beverages & Foods",
    description:
      "One of Pakistan's oldest and most beloved food and beverage brands, headquartered in Lahore. Famous for its fruit juices, squashes, jams, pickles, and ketchup. Shezan has been a trusted name in Pakistani homes for over 60 years.",
    address: "Shezan International Ltd., Ferozpur Road, Lahore",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3403.0!2d74.3200!3d31.4900!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391905e5e5e5e5e5%3A0x1!2sShezan+International+Lahore!5e0!3m2!1sen!2spk!4v1",
    mapLink: "https://maps.google.com/?q=Shezan+International+Lahore",
    phone: "+92-42-3533-0011",
    website: "https://www.shezan.com.pk",
    hours: "Mon–Fri: 9:00 AM – 5:00 PM",
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=600&q=80",
    rating: 4.4,
    reviews: 3200,
    tags: ["Beverages", "Juices", "Heritage Brand", "National"],
  },
  {
    id: "b3",
    name: "Gourmet Foods",
    category: "Bakery & FMCG",
    description:
      "A beloved Lahori brand that started as a small bakery and has grown into a major FMCG company. Famous across Punjab for its bread, biscuits, milk, and packaged snacks. Gourmet has hundreds of outlets across Lahore and Punjab.",
    address: "Gourmet Foods Head Office, Ferozepur Road, Lahore",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3403.5!2d74.3000!3d31.4850!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391905f5f5f5f5f5%3A0x1!2sGourmet+Foods+Lahore!5e0!3m2!1sen!2spk!4v1",
    mapLink: "https://maps.google.com/?q=Gourmet+Foods+Lahore",
    phone: "+92-42-3531-1211",
    website: "https://www.gourmetfoods.com.pk",
    hours: "Mon–Sat: 8:00 AM – 8:00 PM",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=80",
    rating: 4.3,
    reviews: 7800,
    tags: ["Bakery", "Snacks", "Bread", "Punjab Brand"],
  },
  {
    id: "b4",
    name: "Shan Foods",
    category: "Spices & Masala",
    description:
      "A globally recognized spice and food brand from Lahore, founded in 1981. Shan's recipe masalas are exported to over 60 countries and are found in Pakistani kitchens worldwide. The brand revolutionized home cooking in Pakistan.",
    address: "Shan Foods, S.I.T.E., Lahore",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3403.0!2d74.3100!3d31.4950!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391905d5d5d5d5d5%3A0x1!2sShan+Foods+Lahore!5e0!3m2!1sen!2spk!4v1",
    mapLink: "https://maps.google.com/?q=Shan+Foods+Lahore",
    phone: "+92-42-3111-742-682",
    website: "https://www.shanfoods.com",
    hours: "Mon–Fri: 9:00 AM – 5:00 PM",
    image: "https://images.unsplash.com/photo-1532336414038-cf19250c5757?w=600&q=80",
    rating: 4.6,
    reviews: 9100,
    tags: ["Spices", "Masala", "Global Brand", "Export"],
  },
  {
    id: "b5",
    name: "Ravi Restaurant Chain",
    category: "Pakistani Fast Food Chain",
    description:
      "A Lahori institution since 1951, Ravi Restaurant on The Mall is legendary for its affordable, hearty Pakistani food. Known for its classic nihari, biryani, and fried fish. The original Mall Road branch is a heritage landmark.",
    address: "The Mall Road, Lahore (Multiple Branches)",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.5!2d74.3290!3d31.5650!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919053d3d3d3d3d%3A0x1!2sRavi+Restaurant+Lahore!5e0!3m2!1sen!2spk!4v1",
    mapLink: "https://maps.google.com/?q=Ravi+Restaurant+Mall+Road+Lahore",
    phone: "+92-42-3636-0121",
    website: null,
    hours: "7:00 AM – 12:00 AM (Daily)",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80",
    rating: 4.2,
    reviews: 4500,
    tags: ["Chain", "Nihari", "Classic", "Mall Road"],
  },
  {
    id: "b6",
    name: "McDonald's Pakistan",
    category: "International Fast Food",
    description:
      "The iconic American fast food chain with its Pakistani operations headquartered in Lahore. Offers its classic burgers, fries, and McNuggets alongside Pakistan-exclusive items like the McArabia and spicy options. 30+ branches across Lahore.",
    address: "Head Office: 25-B, Gulberg II, Lahore (Multiple Branches Citywide)",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.0!2d74.3587!3d31.5074!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391904c6c6c6c6c6%3A0x1!2sMcDonalds+Lahore!5e0!3m2!1sen!2spk!4v1",
    mapLink: "https://maps.google.com/?q=McDonald's+Lahore",
    phone: "+92-111-MCDONALD",
    website: "https://www.mcdonalds.com.pk",
    hours: "Open 24 Hours (Most Branches)",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80",
    rating: 4.0,
    reviews: 22000,
    tags: ["Fast Food", "International", "Burgers", "Chain"],
  },
];

const FOOD_COMPANIES = [
  {
    id: "c1",
    name: "Nestle Pakistan",
    category: "FMCG / Food & Beverage",
    description:
      "The Pakistan operations of the world's largest food and beverage company, with a major production presence in Lahore. Products include Nescafé, Milo, Nestlé Pure Life water, Maggi, KitKat, and dairy products. A pillar of Pakistan's food industry.",
    address: "Nestle Pakistan Ltd., 308-Upper Mall, Lahore",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.8!2d74.3300!3d31.5400!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391904d4d4d4d4d4%3A0x1!2sNestle+Pakistan+Lahore!5e0!3m2!1sen!2spk!4v1",
    mapLink: "https://maps.google.com/?q=Nestle+Pakistan+Lahore",
    phone: "+92-42-111-637-853",
    website: "https://www.nestle.com.pk",
    hours: "Mon–Fri: 9:00 AM – 5:30 PM",
    image: "https://images.unsplash.com/photo-1576186726115-4d51596775d1?w=600&q=80",
    rating: 4.4,
    reviews: 1100,
    tags: ["Multinational", "Dairy", "Beverages", "FMCG"],
  },
  {
    id: "c2",
    name: "Mitchell's Fruit Farms",
    category: "Fruits & Processed Foods",
    description:
      "A heritage Pakistani company established in 1933, famous for its jams, marmalades, pickles, sauces, and canned fruits. Mitchell's products are a staple in Pakistani households and have maintained consistent quality for nearly a century.",
    address: "Mitchell's Fruit Farms Ltd., 8-Race Course Road, Lahore",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.7!2d74.3320!3d31.5450!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391904e4e4e4e4e4%3A0x1!2sMitchells+Fruit+Farms+Lahore!5e0!3m2!1sen!2spk!4v1",
    mapLink: "https://maps.google.com/?q=Mitchell's+Fruit+Farms+Lahore",
    phone: "+92-42-3631-5100",
    website: "https://www.mitchells.com.pk",
    hours: "Mon–Fri: 9:00 AM – 5:00 PM",
    image: "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=600&q=80",
    rating: 4.3,
    reviews: 870,
    tags: ["Heritage", "Jams", "Pickles", "Canned Foods"],
  },
  {
    id: "c3",
    name: "Rafhan Maize Products",
    category: "Agro Processing",
    description:
      "A major food ingredient and starch company in Lahore, producing corn starch, glucose syrup, dextrose, and animal feed. Rafhan serves as a key raw material supplier to Pakistan's food, beverage, and pharmaceutical industries.",
    address: "Rafhan Maize Products Co. Ltd., 12-km Sheikhupura Road, Lahore",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.0!2d74.2800!3d31.5800!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391904f4f4f4f4f4%3A0x1!2sRafhan+Maize+Lahore!5e0!3m2!1sen!2spk!4v1",
    mapLink: "https://maps.google.com/?q=Rafhan+Maize+Products+Lahore",
    phone: "+92-42-3584-0301",
    website: "https://www.rafhan.com",
    hours: "Mon–Fri: 8:00 AM – 5:00 PM",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&q=80",
    rating: 4.0,
    reviews: 320,
    tags: ["Starch", "Agro Processing", "B2B", "Industrial"],
  },
  {
    id: "c4",
    name: "EBM (English Biscuit Manufacturers)",
    category: "Bakery & Biscuits",
    description:
      "One of Pakistan's largest biscuit and bakery product manufacturers, with major operations linked to Lahore. Famous for brands like Peek Freans, Rio, Marie, and Sooper. EBM's biscuits are found in every corner of the country.",
    address: "EBM Office, Lahore (Factory: Karachi, Distribution: Lahore)",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.0!2d74.3500!3d31.5100!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391904a4a4a4a4a4%3A0x1!2SEBM+Lahore!5e0!3m2!1sen!2spk!4v1",
    mapLink: "https://maps.google.com/?q=English+Biscuit+Manufacturers+Pakistan",
    phone: "+92-42-3581-0001",
    website: "https://www.ebm.com.pk",
    hours: "Mon–Fri: 9:00 AM – 5:00 PM",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&q=80",
    rating: 4.2,
    reviews: 1540,
    tags: ["Biscuits", "Bakery", "National Brand", "FMCG"],
  },
];

// Export all data for use in other files
window.RESTAURANTS = RESTAURANTS;
window.FOOD_BRANDS = FOOD_BRANDS;
window.FOOD_COMPANIES = FOOD_COMPANIES;