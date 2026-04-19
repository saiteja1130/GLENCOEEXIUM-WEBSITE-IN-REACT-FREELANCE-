import { Product, GalleryImage, Testimonial } from './types';

export const products: Product[] = [
  // FERTILIZERS
  {
    id: "cow-dung-cake",
    name: "Cow Dung Cake",
    shortDescription: "Traditional sun-dried organic fuel and soil conditioner.",
    fullDescription: "Authentic, sun-dried cow dung cakes prepared using traditional methods. Ideal for organic farming, soil enrichment, and traditional heating. Our cakes are 100% natural, free from any chemical additives, and undergo a thorough drying process to ensure low moisture content and high carbon value.",
    image: "/images/cow_dung_cake.png",
    category: "Organic Fertilizer",
    features: ["100% Natural", "Sun-Dried", "Chemical Free", "Soil Enhancer"],
    specifications: { "Moisture": "<10%", "Burning Rate": "Steady", "Origin": "Indian Breed Cows" }
  },
  {
    id: "cow-dung-powder",
    name: "Cow Dung Powder",
    shortDescription: "Premium pulverized organic fertilizer for immediate nutrient release.",
    fullDescription: "Our Cow Dung Powder is processed from pure organic cow dung, dried under controlled conditions and pulverized to a fine consistency. It serves as an excellent natural fertilizer that improves soil structure, enhances water retention, and provides essential Nitrogen, Phosphorus, and Potassium for healthy plant growth.",
    image: "/images/cow_dung_powder.png",
    category: "Organic Fertilizer",
    features: ["Fine Powder", "Rapid Absorption", "Odor Free", "NPK Rich"],
    specifications: { "NPK Ratio": "3:2:2", "Texture": "Fine Pulverized", "Packaging": "Customizable" }
  },
  {
    id: "cow-dung-herbal-compost",
    name: "Cow Dung Herbal Compost",
    shortDescription: "Enriched organic compost infused with beneficial herbal extracts.",
    fullDescription: "A specialized organic fertilizer that combines the power of cow dung compost with herbal enhancements. This premium blend promotes vigorous root development, increases plant immunity against common diseases, and significantly boosts crop yield in organic farming systems.",
    image: "/images/cow_dung_herbal_compost.png",
    category: "Organic Fertilizer",
    features: ["Herbal Enriched", "Soil Rejuvenation", "Pathogen Free", "Environment Friendly"],
    specifications: { "Composition": "Enriched Compost", "pH Level": "6.5-7.5", "Usage": "All Crops" }
  },

  // VEGETABLES & FRUITS
  {
    id: "okra",
    name: "Okra (Lady Finger)",
    shortDescription: "Fresh, tender, and fiber-rich organic Lady Finger.",
    fullDescription: "Premium export quality Okra, harvested at the peak of freshness. Our Okra is green, tender, and free from pests. It is rich in vitamins A and C, fiber, and folate, making it a healthy addition to any diet.",
    image: "/images/okra.png",
    category: "Fresh Farm Produce",
    features: ["Fiber Rich", "Tender Texture", "Pesticide Free"],
    specifications: { "Type": "Organic", "Storage": "5-10°C", "Length": "3-5 inches" }
  },
  {
    id: "gawar",
    name: "Gawar (Cluster Beans)",
    shortDescription: "Crispy and fresh cluster beans directly from our organic farms.",
    fullDescription: "Gawar or Cluster Beans are a staple in Indian cuisine. Our beans are harvested early to ensure they are tender and sweet. They are packed with protein and dietary fiber, perfect for healthy cooking.",
    image: "/images/gawar.png",
    category: "Fresh Farm Produce",
    features: ["High Protein", "Farm Fresh", "Tender"],
    specifications: { "Variety": "Guar", "Packaging": "Corrugated Boxes" }
  },
  {
    id: "lemon",
    name: "Juicy Lemon",
    shortDescription: "Zesty, thin-skinned juicy lemons rich in Vitamin C.",
    fullDescription: "Bright yellow, juicy lemons with high citric acid content. Our lemons are carefully picked based on size and juice content, ensuring you get the most refreshing flavor and highest Vitamin C levels.",
    image: "/images/lemon.png",
    category: "Fresh Farm Produce",
    features: ["Juicy", "Thin Skinned", "Vitamin C Rich"],
    specifications: { "Grade": "A-Grade", "Juice Content": "Min 35%" }
  },
  {
    id: "suran",
    name: "Suran (Elephant Foot Yam)",
    shortDescription: "Nutritious and large Elephant Foot Yam for staple meals.",
    fullDescription: "Organic Elephant Foot Yam harvested for its earthy flavor and versatility. Suran is a great source of complex carbohydrates and minerals, commonly used in stews and curries across the globe.",
    image: "https://images.unsplash.com/photo-1615484477778-ca3b77940c25?auto=format&fit=crop&q=80&w=800",
    category: "Fresh Farm Produce",
    features: ["Energy Rich", "Long Shelf Life", "Starchy Texture"],
    specifications: { "Weight": "0.5 - 2kg per piece", "Condition": "Fresh/Uncut" }
  },
  {
    id: "vellary",
    name: "Vellary (Yellow Cucumber)",
    shortDescription: "Refreshing yellow cucumber, perfect for cooling dishes.",
    fullDescription: "A unique organic yellow cucumber known for its cooling properties and mild flavor. Highly valued in tropical regions, it's perfect for salads, curries, and traditional side dishes.",
    image: "https://images.unsplash.com/photo-1596333526630-9c299a6d2171?auto=format&fit=crop&q=80&w=800",
    category: "Fresh Farm Produce",
    features: ["Cooling Property", "High Water Content", "Organic"],
    specifications: { "Shape": "Oval/Oblong", "Color": "Bright Yellow" }
  },
  {
    id: "drumstick",
    name: "Drumstick (Moringa)",
    shortDescription: "Ultra-nutritious moringa pods packed with minerals.",
    fullDescription: "Export-grade Drumsticks (Moringa) known for their immense health benefits. High in vitamins, iron, and calcium, these pods are an essential ingredient for nutritious ethnic soups and stews.",
    image: "https://images.unsplash.com/photo-1582294101235-ef059b8676d5?auto=format&fit=crop&q=80&w=800",
    category: "Fresh Farm Produce",
    features: ["Superfood", "Mineral Rich", "Authentic Flavor"],
    specifications: { "Length": "30-50 cm", "Packaging": "Vented Boxes" }
  },
  {
    id: "tindly",
    name: "Tindly (Ivy Gourd)",
    shortDescription: "Crispy green ivy gourds harvested with care.",
    fullDescription: "Small, oval, green ivy gourds that are crunchy and delightful when cooked. Our Tindly is harvested young to ensure there are no hard seeds, offering the best taste and texture.",
    image: "https://images.unsplash.com/photo-1596333526630-9c299a6d2171?auto=format&fit=crop&q=110&w=800",
    category: "Fresh Farm Produce",
    features: ["Crunchy", "Young Harvest", "Pesticide Checked"],
    specifications: { "Variety": "Coccinia", "Shelf Life": "5-7 Days" }
  },
  {
    id: "papdi",
    name: "Papdi (Flat Beans)",
    shortDescription: "Fresh and tender flat beans for traditional recipes.",
    fullDescription: "Nutritious flat beans, also known as Papdi, grown in optimal soil conditions. They are a good source of fiber and protein, often used in festive dishes and daily organic cooking.",
    image: "https://images.unsplash.com/photo-1518562180175-34a163b1a9a6?auto=format&fit=crop&q=120&w=800",
    category: "Fresh Farm Produce",
    features: ["Nutrient Dense", "Fresh Selection", "Fiber Rich"],
    specifications: { "Type": "Broad/Flat", "Packing": "LDPE Bags" }
  },
  {
    id: "green-peas",
    name: "Fresh Green Peas",
    shortDescription: "Sweet and tender green peas in pods.",
    fullDescription: "Bright green, sweet garden peas harvested and packed quickly to retain their natural sweetness. These peas are full of antioxidants and essential vitamins.",
    image: "https://images.unsplash.com/photo-1587996833651-01a23466d1f5?auto=format&fit=crop&q=80&w=800",
    category: "Fresh Farm Produce",
    features: ["Sweet Taste", "Antioxidant Rich", "Firm Pods"],
    specifications: { "Pod Count": "7-9 Peas/Pod", "Color": "Vibrant Green" }
  },
  {
    id: "bitter-gourd",
    name: "Bitter Gourd",
    shortDescription: "Health-focused bitter gourd with distinct ridges.",
    fullDescription: "High-quality bitter gourd known for its medicinal properties, especially in managing blood sugar. Our variety is dark green with sharp ridges, indicating its organic purity and potency.",
    image: "https://images.unsplash.com/photo-1628151015968-3a4429e9ef04?auto=format&fit=crop&q=130&w=800",
    category: "Fresh Farm Produce",
    features: ["Medicinal Value", "Blood Purifier", "Organic Grown"],
    specifications: { "Surface": "Ridged/Bumpy", "Length": "15-25 cm" }
  },
  {
    id: "amla",
    name: "Amla (Gooseberry)",
    shortDescription: "Potent Indian gooseberry, the king of Vitamin C.",
    fullDescription: "Fresh, green Amla fruits known for their immense Ayurvedic benefits. They are sour, astringent, and incredibly rich in Vitamin C and antioxidants, supporting immunity and hair health.",
    image: "https://images.unsplash.com/photo-1622329381673-909796062f68?auto=format&fit=crop&q=80&w=800",
    category: "Fresh Farm Produce",
    features: ["Immunity Booster", "Vitamin C Overload", "Ayurvedic"],
    specifications: { "Variety": "NA-7 / Banarasi", "Condition": "Hard/Juicy" }
  },
  {
    id: "french-beans",
    name: "French Beans",
    shortDescription: "Slender and snappy green French beans.",
    fullDescription: "Premium slender French beans that are crisp and flavorful. These are harvested and sorted meticulously to ensure uniform size, making them ideal for gourmet cooking and international exports.",
    image: "https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&q=80&w=800",
    category: "Fresh Farm Produce",
    features: ["Low Calorie", "Crisp Texture", "Uniform Size"],
    specifications: { "Type": "Pole/Bush", "Diameter": "6-9 mm" }
  },
  {
    id: "banana-g9",
    name: "Banana-G9 Solapur",
    shortDescription: "Premium G9 variety bananas from the fertile Solapur region.",
    fullDescription: "Large, nutrient-rich Grand Naine (G9) bananas with a wonderful aroma and sweet taste. These are carefully processed and ripening-controlled for export to maintain perfect texture and color.",
    image: "https://images.unsplash.com/photo-1571771894821-ad99026.1347?auto=format&fit=crop&q=80&w=800",
    category: "Fresh Farm Produce",
    features: ["Energy Booster", "Potassium Rich", "Uniform Ripening"],
    specifications: { "Variety": "Grand Naine", "Finger Length": "18-20 cm" }
  },
  {
    id: "bottle-gourd",
    name: "Bottle Gourd",
    shortDescription: "Light and hydrating organic bottle gourd.",
    fullDescription: "Long, smooth-skinned bottle gourds that are incredibly hydrating and easy to digest. Grown without synthetic pesticides, these are perfect for juices and health-conscious meals.",
    image: "https://images.unsplash.com/photo-1625244743845-743ac246b7d1?auto=format&fit=crop&q=80&w=800",
    category: "Fresh Farm Produce",
    features: ["Low Fat", "Hydrating", "Versatile"],
    specifications: { "Length": "30-60 cm", "Skin": "Light Green/Smooth" }
  },
  {
    id: "snake-gourd",
    name: "Snake Gourd",
    shortDescription: "Unique and fresh snake gourd with cooling effects.",
    fullDescription: "Authentic organic snake gourd harvested for its tender flesh and high water content. It is a staple in many cuisines and is prized for its cooling properties and dietary benefits.",
    image: "https://images.unsplash.com/photo-1596333526630-9c299a6d2171?auto=format&fit=crop&q=140&w=800",
    category: "Fresh Farm Produce",
    features: ["Water Rich", "Digestive Aid", "Fiber Packed"],
    specifications: { "Length": "Up to 1.5m", "Stripe Pattern": "Visible" }
  },
  {
    id: "badami-mangoes",
    name: "Badami Mangoes",
    shortDescription: "The 'Alphonso' of Karnataka - sweet, pulpy, and divine.",
    fullDescription: "Badami mangoes are known for their golden-yellow skin and incredibly sweet, fiberless pulp. Harvested during the height of the mango season, these are some of the most sought-after fruits in the export market.",
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=800",
    category: "Fresh Farm Produce",
    features: ["Aromatic", "Fiberless Pulp", "Exquisite Sweetness"],
    specifications: { "Variety": "Badami", "Weight": "250-400g per fruit" }
  },
  {
    id: "pointed-gourd",
    name: "Pointed Gourd (Parwal)",
    shortDescription: "Nutritious pointed gourd for authentic regional delicacies.",
    fullDescription: "Parwal or Pointed Gourd is a highly nutritious vegetable known for its cooling nature. It is rich in vitamins and minerals, helping in blood purification and digestive health.",
    image: "https://images.unsplash.com/photo-1596333526630-9c299a6d2171?auto=format&fit=crop&q=150&w=800",
    category: "Fresh Farm Produce",
    features: ["Vitamins Rich", "Blood Purifier", "Organic Control"],
    specifications: { "Length": "5-10 cm", "Texture": "Firm/Seedy" }
  }
];

export const galleryImages: GalleryImage[] = [
  { id: "1", url: "https://images.unsplash.com/photo-1592919016327-51968d9d5ca4?auto=format&fit=crop&q=80&w=800", title: "Organic Fertilizer Production", category: "Facility" },
  { id: "2", url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800", title: "Sustainable Farm Harvesting", category: "Farming" },
  { id: "3", url: "https://images.unsplash.com/photo-1628151015968-3a4429e9ef04?auto=format&fit=crop&q=80&w=800", title: "Fresh Vegetables Export", category: "Products" },
  { id: "4", url: "https://images.unsplash.com/photo-1590505681530-1838adcad056?auto=format&fit=crop&q=80&w=800", title: "Quality Sorted Lemons", category: "Quality" },
  { id: "5", url: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=800", title: "Premium Mango Sorting", category: "Packaging" },
  { id: "6", url: "https://images.unsplash.com/photo-1530507629858-e4977d33e9e9?auto=format&fit=crop&q=80&w=800", title: "Global Logistics Network", category: "Logistics" }
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Dr. Robert Chen",
    role: "Agricultural Scientist",
    content: "The quality of organic fertilizer provided by Glencoeexium is exceptional. Our soil tests showed significant improvements in microbial activity within just one season.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "2",
    name: "Elena Rodriguez",
    role: "Commercial Greenhouse Owner",
    content: "We've been exporting their vermicompost for over two years now. The consistency in quality and timely delivery makes them our favorite partner for organic farming.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150"
  }
];
