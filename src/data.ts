import { Product, GalleryImage, Testimonial } from './types';

export const products: Product[] = [
  // FRUITS (All types of fruits, specially mentioning all mango varieties)
  {
    id: "mango-alphonso",
    name: "Alphonso Mango",
    shortDescription: "The king of mangoes. Note: All types of mangoes are available with us.",
    fullDescription: "Premium Alphonso mangoes, known globally for their rich, creamy, tender texture and delicate, non-fibrous, juicy pulp. We proudly offer ALL varieties of mangoes for export.",
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=800",
    category: "Fruits",
    features: ["All Varieties Available", "Rich Taste", "Aromatic"],
    specifications: { "Variety": "Alphonso", "Origin": "India" }
  },
  {
    id: "mango-banganapalli",
    name: "Banganapalli Mango",
    shortDescription: "Sweet, fiberless, and premium quality Banganapalli mangoes.",
    fullDescription: "Large-sized mangoes with golden-yellow skin and fiberless firm flesh. Perfect for slicing and desserts. We supply all varieties of Indian mangoes.",
    image: "https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?auto=format&fit=crop&q=80&w=800",
    category: "Fruits",
    features: ["All Varieties Available", "Fiberless", "Sweet"],
    specifications: { "Variety": "Banganapalli", "Origin": "India" }
  },
  {
    id: "mango-kesar",
    name: "Kesar Mango",
    shortDescription: "Famous for its vibrant saffron color and distinct sweet flavor.",
    fullDescription: "Gir Kesar mangoes are highly sought after for their intense aroma and divine sweetness. We cater to all your mango requirements, offering every commercial variety.",
    image: "https://images.unsplash.com/photo-1591073113125-e46713c829ed?auto=format&fit=crop&q=80&w=800",
    category: "Fruits",
    features: ["All Varieties Available", "Saffron Hue", "Intense Aroma"],
    specifications: { "Variety": "Kesar", "Origin": "India" }
  },
  {
    id: "mango-totapuri",
    name: "Totapuri Mango",
    shortDescription: "Distinct beak-shaped mangoes, excellent for pulping and processing.",
    fullDescription: "Known for its unique shape and sweet-tart flavor, Totapuri is the premier choice for processing. Reminding you once again, all types of mangoes are available with us.",
    image: "https://images.unsplash.com/photo-1605027628030-9142aa459309?auto=format&fit=crop&q=80&w=800",
    category: "Fruits",
    features: ["Pulping Grade", "Unique Flavor", "All Varieties Available"],
    specifications: { "Variety": "Totapuri", "State": "Firm" }
  },
  {
    id: "mango-dasheri",
    name: "Dasheri Mango",
    shortDescription: "Long, yellow, and incredibly sweet Dasheri mangoes.",
    fullDescription: "Originating from Northern India, perfectly sweet and aromatic Dasheri mangoes. We supply every type of mango you need.",
    image: "https://images.unsplash.com/photo-1620601955700-11235deed0fa?auto=format&fit=crop&q=80&w=800",
    category: "Fruits",
    features: ["Sweet", "Aromatic", "All Varieties Available"],
    specifications: { "Variety": "Dasheri", "Origin": "North India" }
  },
  {
    id: "fruit-banana",
    name: "Premium Banana",
    shortDescription: "Energy-rich G9 and Cavendish bananas.",
    fullDescription: "Export quality bananas, naturally ripened and rich in potassium.",
    image: "https://images.unsplash.com/photo-1571501711181-deaf0afbb3ee?auto=format&fit=crop&q=80&w=800",
    category: "Fruits",
    features: ["Energy Rich", "Healthy", "Fresh"],
    specifications: { "Type": "Cavendish", "Quality": "Export" }
  },
  {
    id: "fruit-apple",
    name: "Fresh Apple",
    shortDescription: "Crisp and juicy apples from select orchards.",
    fullDescription: "Vibrant red apples noted for their crunchiness and balanced sweetness.",
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6faa6?auto=format&fit=crop&q=80&w=800",
    category: "Fruits",
    features: ["Crispy", "Juicy", "Nutritious"],
    specifications: { "Variety": "Royal Gala", "Quality": "Premium" }
  },
  {
    id: "fruit-pomegranate",
    name: "Pomegranate",
    shortDescription: "Deep red pomegranates with juicy, sweet arils.",
    fullDescription: "Premium grade pomegranates loaded with antioxidants and deep red juicy seeds.",
    image: "https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&q=80&w=800",
    category: "Fruits",
    features: ["Antioxidant Rich", "Sweet", "Red Arils"],
    specifications: { "Variety": "Bhagwa", "Origin": "India" }
  },
  {
    id: "fruit-grapes-black",
    name: "Black Grapes",
    shortDescription: "Sweet, seedless black grapes.",
    fullDescription: "Freshly harvested seedless black grapes full of flavor and nutrients.",
    image: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&q=80&w=800",
    category: "Fruits",
    features: ["Seedless", "Sweet", "Fresh"],
    specifications: { "Type": "Black Seedless", "Origin": "Local Orchards" }
  },
  {
    id: "fruit-grapes-green",
    name: "Green Grapes",
    shortDescription: "Crispy and sweet green grapes.",
    fullDescription: "Refreshing, crisp green grapes perfect for snacking and exports.",
    image: "https://images.unsplash.com/photo-1596363505729-ea2be556d773?auto=format&fit=crop&q=80&w=800",
    category: "Fruits",
    features: ["Green", "Crispy", "Seedless"],
    specifications: { "Variety": "Thompson", "Origin": "India" }
  },
  {
    id: "fruit-watermelon",
    name: "Watermelon",
    shortDescription: "Hydrating, sweet red-fleshed watermelons.",
    fullDescription: "Large, juicy watermelons perfect for hot seasons with incredibly sweet red flesh.",
    image: "https://images.unsplash.com/photo-1589984662646-e7b2e4962f18?auto=format&fit=crop&q=80&w=800",
    category: "Fruits",
    features: ["Hydrating", "Sweet", "Fresh"],
    specifications: { "Flesh Color": "Deep Red", "Type": "Striped" }
  },
  {
    id: "fruit-papaya",
    name: "Papaya",
    shortDescription: "Sweet tropical papayas rich in enzymes.",
    fullDescription: "Deliciously sweet papayas packed with vitamins and digestive enzymes.",
    image: "https://images.unsplash.com/photo-1617112848504-783fb7cabaa7?auto=format&fit=crop&q=80&w=800",
    category: "Fruits",
    features: ["Tropical", "Digestive", "Sweet"],
    specifications: { "Variety": "Red Lady", "Flesh": "Orange" }
  },
  {
    id: "fruit-guava",
    name: "Guava",
    shortDescription: "Fresh, aromatic green guavas.",
    fullDescription: "Highly nutritious guavas with a crisp texture and distinct tropical aroma.",
    image: "https://images.unsplash.com/photo-1536511132770-e5058c7efcb1?auto=format&fit=crop&q=80&w=800",
    category: "Fruits",
    features: ["Vitamin C", "Crisp", "Aromatic"],
    specifications: { "Color": "Green", "Flesh": "White/Pink" }
  },
  {
    id: "fruit-orange",
    name: "Orange",
    shortDescription: "Citrusy, sweet and tangy fresh oranges.",
    fullDescription: "Juicy oranges bursting with Vitamin C, perfect for juicing or eating fresh.",
    image: "https://images.unsplash.com/photo-1549888834-3ec93abae044?auto=format&fit=crop&q=80&w=800",
    category: "Fruits",
    features: ["Juicy", "Citrus", "Tangy"],
    specifications: { "Variety": "Nagpur/Kinnow", "Grade": "Premium" }
  },
  {
    id: "fruit-custard-apple",
    name: "Custard Apple (Sitaphal)",
    shortDescription: "Creamy, exquisitely sweet custard apples.",
    fullDescription: "Locally sourced premium Sitaphal with sweet, creamy white flesh and incredible flavor.",
    image: "https://images.unsplash.com/photo-1598030304671-5aa1d6f21128?auto=format&fit=crop&q=80&w=800",
    category: "Fruits",
    features: ["Creamy", "Sweet", "Exotic"],
    specifications: { "Type": "Sitaphal", "Taste": "Very Sweet" }
  },

  // VEGETABLES (Telangana Names)
  {
    id: "veg-sorakaya",
    name: "Sorakaya (Bottle Gourd)",
    shortDescription: "Fresh farm-grown Sorakaya.",
    fullDescription: "Tender and highly nutritious Sorakaya (Bottle Gourd), organically grown and carefully picked.",
    image: "https://images.unsplash.com/photo-1678129712061-073004386926?auto=format&fit=crop&q=80&w=800",
    category: "Vegetables",
    features: ["Fresh", "Organic", "Hydrating"],
    specifications: { "Local Name": "Sorakaya", "Type": "Gourd" }
  },
  {
    id: "veg-birakaya",
    name: "Bira Kaya (Ridge Gourd)",
    shortDescription: "Young, green Bira Kaya with distinct ridges.",
    fullDescription: "Premium Bira Kaya (Ridge Gourd) offering great taste and high fiber content for traditional cooking.",
    image: "https://images.unsplash.com/photo-1595856411933-2a4faee206cb?auto=format&fit=crop&q=80&w=800",
    category: "Vegetables",
    features: ["High Fiber", "Traditional", "Green"],
    specifications: { "Local Name": "Bira Kaya", "Quality": "Tender" }
  },
  {
    id: "veg-vankaya",
    name: "Vankaya (Brinjal)",
    shortDescription: "Glossy, fresh purple Vankaya.",
    fullDescription: "Freshly harvested Vankaya (Brinjal/Eggplant) available in various shapes and perfect for curries.",
    image: "https://images.unsplash.com/photo-1605335198902-60144d2d6b38?auto=format&fit=crop&q=80&w=800",
    category: "Vegetables",
    features: ["Glossy", "Farm Fresh", "Versatile"],
    specifications: { "Local Name": "Vankaya", "Variety": "Purple" }
  },
  {
    id: "veg-bendakaya",
    name: "Bendakaya (Okra)",
    shortDescription: "Crispy and tender Bendakaya.",
    fullDescription: "Green and tender Bendakaya (Lady Finger) grown without harmful pesticides. Perfect for daily meals.",
    image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&q=80&w=800",
    category: "Vegetables",
    features: ["Tender", "Green", "Healthy"],
    specifications: { "Local Name": "Bendakaya", "Type": "Okra" }
  },
  {
    id: "veg-dondakaya",
    name: "Dondakaya (Ivy Gourd)",
    shortDescription: "Fresh and crisp Dondakaya.",
    fullDescription: "Small, green, and incredibly crispy Dondakaya (Ivy Gourd) directly from local farms.",
    image: "https://images.unsplash.com/photo-1644318728956-fcd05179373d?auto=format&fit=crop&q=80&w=800",
    category: "Vegetables",
    features: ["Crisp", "Fresh", "Traditional"],
    specifications: { "Local Name": "Dondakaya", "Type": "Ivy Gourd" }
  },
  {
    id: "veg-kakarakaya",
    name: "Kakarakaya (Bitter Gourd)",
    shortDescription: "Medicinally rich green Kakarakaya.",
    fullDescription: "Dark green, ridged Kakarakaya (Bitter Gourd) famous for managing health and distinct flavor.",
    image: "https://images.unsplash.com/photo-1595856411933-2a4faee206cb?auto=format&fit=crop&q=80&w=800",
    category: "Vegetables",
    features: ["Medicinal", "Organic", "Fresh"],
    specifications: { "Local Name": "Kakarakaya", "Type": "Bitter Gourd" }
  },
  {
    id: "veg-potlakaya",
    name: "Potlakaya (Snake Gourd)",
    shortDescription: "Long, traditional Potlakaya.",
    fullDescription: "Freshly cut Potlakaya (Snake Gourd), known for its light texture and unique taste.",
    image: "https://images.unsplash.com/photo-1678129712061-073004386926?auto=format&fit=crop&q=80&w=800",
    category: "Vegetables",
    features: ["Long", "Traditional", "Light"],
    specifications: { "Local Name": "Potlakaya", "Type": "Snake Gourd" }
  },
  {
    id: "veg-tomato",
    name: "Tomato",
    shortDescription: "Red, juicy and plump farm tomatoes.",
    fullDescription: "High-quality red tomatoes picked at peak ripeness for ultimate juiciness and flavor.",
    image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=800",
    category: "Vegetables",
    features: ["Red", "Juicy", "Fresh"],
    specifications: { "Type": "Tomato", "Quality": "Premium" }
  },
  {
    id: "veg-ullipaya",
    name: "Ullipaya (Onion)",
    shortDescription: "Premium quality red Ullipaya.",
    fullDescription: "Dry, perfectly cured red Ullipaya (Onions) that add the perfect pungent flavor to any cuisine.",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&q=80&w=800",
    category: "Vegetables",
    features: ["Pungent", "Dry", "Essential"],
    specifications: { "Local Name": "Ullipaya", "Type": "Red Onion" }
  },
  {
    id: "veg-pachimirchi",
    name: "Pachimirchi (Green Chilli)",
    shortDescription: "Spicy and vibrant Pachimirchi.",
    fullDescription: "Freshly picked Pachimirchi (Green Chillies) to bring the heat and flavor of Telangana to your food.",
    image: "https://images.unsplash.com/photo-1600171092672-026601a4e521?auto=format&fit=crop&q=80&w=800",
    category: "Vegetables",
    features: ["Spicy", "Vibrant", "Fresh"],
    specifications: { "Local Name": "Pachimirchi", "Type": "Green Chilli" }
  },
  {
    id: "veg-karivepaku",
    name: "Karivepaku (Curry Leaves)",
    shortDescription: "Aromatic and fresh Karivepaku.",
    fullDescription: "Essential Karivepaku (Curry Leaves) packed with unparalleled aroma and medicinal properties.",
    image: "https://images.unsplash.com/photo-1636209590815-581d4a65bba9?auto=format&fit=crop&q=80&w=800",
    category: "Vegetables",
    features: ["Aromatic", "Medicinal", "Fresh"],
    specifications: { "Local Name": "Karivepaku", "Type": "Leaves" }
  },
  {
    id: "veg-kothimeera",
    name: "Kothimeera (Coriander)",
    shortDescription: "Fragrant and farm-fresh Kothimeera.",
    fullDescription: "Green and highly fragrant Kothimeera (Coriander) leaves used for garnishing and chutneys.",
    image: "https://images.unsplash.com/photo-1588401340156-f56f4d6d6da2?auto=format&fit=crop&q=80&w=800",
    category: "Vegetables",
    features: ["Fragrant", "Garnish", "Fresh"],
    specifications: { "Local Name": "Kothimeera", "Type": "Herb" }
  },

  // SPICES
  {
    id: "spice-turmeric",
    name: "Turmeric Powder",
    shortDescription: "Golden, pure and aromatic turmeric.",
    fullDescription: "High-curcumin pure turmeric powder, naturally processed from the finest Indian rhizomes.",
    image: "https://images.unsplash.com/photo-1615486171448-4fdced71eb1b?auto=format&fit=crop&q=80&w=800",
    category: "Spices",
    features: ["High Curcumin", "Pure", "Golden"],
    specifications: { "Form": "Powder", "Purity": "100%" }
  },
  {
    id: "spice-chilli",
    name: "Red Chilli Powder",
    shortDescription: "Fiery red and intensely spicy chilli powder.",
    fullDescription: "Authentic, bright red chilli powder made from premium dried chillies. High heat value.",
    image: "https://images.unsplash.com/photo-1596662951482-0c4ba74a6df6?auto=format&fit=crop&q=80&w=800",
    category: "Spices",
    features: ["Spicy", "Bright Red", "Authentic"],
    specifications: { "Form": "Powder", "Heat": "High" }
  },
  {
    id: "spice-coriander",
    name: "Coriander Powder",
    shortDescription: "Earthy and aromatic coriander powder.",
    fullDescription: "Finely ground coriander seeds offering a citrusy and earthy flavor to curries.",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=800",
    category: "Spices",
    features: ["Earthy", "Citrusy aroma", "Pure"],
    specifications: { "Form": "Powder", "Origin": "India" }
  },
  {
    id: "spice-jeera",
    name: "Cumin Seeds (Jeera)",
    shortDescription: "Premium whole cumin seeds.",
    fullDescription: "Intensely aromatic whole cumin seeds, an essential base for almost every Indian dish.",
    image: "https://images.unsplash.com/photo-1606913615951-6df7bebdd3d1?auto=format&fit=crop&q=80&w=800",
    category: "Spices",
    features: ["Whole Seeds", "Aromatic", "Essential"],
    specifications: { "Form": "Whole", "Type": "Jeera" }
  },
  {
    id: "spice-black-pepper",
    name: "Black Pepper",
    shortDescription: "Bold and pungent black peppercorns.",
    fullDescription: "The king of spices. Bold, pungent, and aromatic black peppercorns from South India.",
    image: "https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&q=80&w=800",
    category: "Spices",
    features: ["Bold", "Pungent", "King of Spices"],
    specifications: { "Form": "Whole", "Origin": "South India" }
  },
  {
    id: "spice-cardamom",
    name: "Cardamom (Elaichi)",
    shortDescription: "Fragrant green cardamom pods.",
    fullDescription: "Premium green cardamom with intense sweet and floral aromas.",
    image: "https://images.unsplash.com/photo-1616877995166-512fb449dbdf?auto=format&fit=crop&q=80&w=800",
    category: "Spices",
    features: ["Floral", "Sweet Aroma", "Green Pods"],
    specifications: { "Form": "Whole", "Type": "Green" }
  },
  {
    id: "spice-cloves",
    name: "Cloves (Laung)",
    shortDescription: "Strong, warm and sweet cloves.",
    fullDescription: "Handpicked dried flower buds with a highly aromatic, warm, and sweet flavor.",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=800",
    category: "Spices",
    features: ["Aromatic", "Warm", "Handpicked"],
    specifications: { "Form": "Whole", "Type": "Laung" }
  },
  {
    id: "spice-cinnamon",
    name: "Cinnamon (Dalchini)",
    shortDescription: "Sweet and woody cinnamon sticks.",
    fullDescription: "High-quality cinnamon bark with a delicate, sweet, and woody flavor.",
    image: "https://images.unsplash.com/photo-1559141042-3e2b2fbda40a?auto=format&fit=crop&q=80&w=800",
    category: "Spices",
    features: ["Woody", "Sweet", "Bark"],
    specifications: { "Form": "Sticks", "Quality": "Premium" }
  },
  {
    id: "spice-mustard",
    name: "Mustard Seeds",
    shortDescription: "Pungent black mustard seeds.",
    fullDescription: "Tiny, robust black mustard seeds used widely for tempering and pickling.",
    image: "https://images.unsplash.com/photo-1606913615951-6df7bebdd3d1?auto=format&fit=crop&q=80&w=800",
    category: "Spices",
    features: ["Pungent", "Tempering", "Tiny"],
    specifications: { "Form": "Whole", "Color": "Black" }
  },
  {
    id: "spice-fenugreek",
    name: "Fenugreek Seeds",
    shortDescription: "Bitter-sweet golden fenugreek seeds.",
    fullDescription: "Golden-brown seeds known for their slight bitterness and numerous health benefits.",
    image: "https://images.unsplash.com/photo-1615486171448-4fdced71eb1b?auto=format&fit=crop&q=80&w=800",
    category: "Spices",
    features: ["Bitter-Sweet", "Healthy", "Golden"],
    specifications: { "Form": "Whole", "Type": "Methi" }
  },

  // COFFEE & TEA
  {
    id: "bev-assam-tea",
    name: "Premium Assam Tea",
    shortDescription: "Strong, malty and full-bodied black tea.",
    fullDescription: "Rich and robust black tea leaves sourced directly from the finest estates in Assam.",
    image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&q=80&w=800",
    category: "Coffee & Tea",
    features: ["Strong", "Malty", "Black Tea"],
    specifications: { "Type": "Loose Leaf", "Origin": "Assam" }
  },
  {
    id: "bev-darjeeling-tea",
    name: "Darjeeling Tea",
    shortDescription: "The 'Champagne of Teas' with floral notes.",
    fullDescription: "Light, floral, and highly aromatic Darjeeling tea for the perfect afternoon cup.",
    image: "https://images.unsplash.com/photo-1563822249548-9a72b6353cd1?auto=format&fit=crop&q=80&w=800",
    category: "Coffee & Tea",
    features: ["Floral", "Aromatic", "Premium"],
    specifications: { "Type": "Loose Leaf", "Origin": "Darjeeling" }
  },
  {
    id: "bev-filter-coffee",
    name: "South Indian Filter Coffee",
    shortDescription: "Authentic roasted coffee blended with chicory.",
    fullDescription: "The traditional strong South Indian filter coffee powder for a perfect morning brew.",
    image: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=800",
    category: "Coffee & Tea",
    features: ["Strong", "Authentic Blend", "Roasted"],
    specifications: { "Type": "Powder", "Blend": "Coffee & Chicory" }
  },
  {
    id: "bev-green-tea",
    name: "Organic Green Tea",
    shortDescription: "Healthy, antioxidant-rich green tea.",
    fullDescription: "Unfermented organic green tea leaves promoting health, wellness, and a refreshing taste.",
    image: "https://images.unsplash.com/photo-1627435601361-ec2ce5072fac?auto=format&fit=crop&q=80&w=800",
    category: "Coffee & Tea",
    features: ["Healthy", "Antioxidants", "Organic"],
    specifications: { "Type": "Loose Leaf", "Processing": "Unfermented" }
  },
  {
    id: "bev-arabica",
    name: "Arabica Coffee Beans",
    shortDescription: "Smooth, premium whole Arabica beans.",
    fullDescription: "High-altitude grown Arabica beans with a smooth, sweet, and complex flavor profile.",
    image: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=800",
    category: "Coffee & Tea",
    features: ["Smooth", "Whole Beans", "Premium"],
    specifications: { "Form": "Whole Bean", "Type": "Arabica" }
  },

  // MARINE PRODUCTS
  {
    id: "marine-prawns",
    name: "Fresh Prawns",
    shortDescription: "Juicy, premium export-quality prawns.",
    fullDescription: "Freshly caught, cleaned, and perfectly frozen premium prawns ready for global export.",
    image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&q=80&w=800",
    category: "Marine Products",
    features: ["Export Grade", "Fresh", "Cleaned"],
    specifications: { "Type": "Seafood", "State": "Frozen/Fresh" }
  },
  {
    id: "marine-rohu",
    name: "Rohu Fish",
    shortDescription: "Fresh river Rohu fish.",
    fullDescription: "Highly popular freshwater Rohu fish noted for its excellent taste and nutritional value.",
    image: "https://images.unsplash.com/photo-1511248666579-2af4e2a6d7b2?auto=format&fit=crop&q=80&w=800",
    category: "Marine Products",
    features: ["Freshwater", "Popular", "Nutritious"],
    specifications: { "Type": "Fish", "Habitat": "River" }
  },
  {
    id: "marine-katla",
    name: "Katla Fish",
    shortDescription: "Large, tasty freshwater Katla.",
    fullDescription: "Premium Katla fish sourced from hygienic aquatic farms. Renowned for its soft texture.",
    image: "https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?auto=format&fit=crop&q=80&w=800",
    category: "Marine Products",
    features: ["Freshwater", "Soft Texture", "Healthy"],
    specifications: { "Type": "Fish", "Origin": "Farmed/River" }
  },
  {
    id: "marine-crabs",
    name: "Fresh Crabs",
    shortDescription: "Meaty, hard-shell crabs.",
    fullDescription: "High-quality, meaty crabs caught fresh and processed stringently for export.",
    image: "https://images.unsplash.com/photo-1560205847-f58c7349b1ff?auto=format&fit=crop&q=80&w=800",
    category: "Marine Products",
    features: ["Meaty", "Export Grade", "Fresh"],
    specifications: { "Type": "Crab", "Quality": "Premium" }
  },
  {
    id: "marine-pomfret",
    name: "Pomfret Fish",
    shortDescription: "Delicate and highly sought-after Pomfret.",
    fullDescription: "Silver and Black Pomfret available, known for their delicate flavor and single bone.",
    image: "https://images.unsplash.com/photo-1511248666579-2af4e2a6d7b2?auto=format&fit=crop&q=80&w=800",
    category: "Marine Products",
    features: ["Delicate Flavor", "Single Bone", "Premium"],
    specifications: { "Type": "Fish", "Variety": "Silver/Black" }
  },
  {
    id: "marine-seer",
    name: "Seer Fish (Vanjaram)",
    shortDescription: "Thick, fleshy King Fish.",
    fullDescription: "Also known as Vanjaram, this King Fish is famous for its thick slices and high omega-3 content.",
    image: "https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?auto=format&fit=crop&q=80&w=800",
    category: "Marine Products",
    features: ["Fleshy", "Omega-3", "King Fish"],
    specifications: { "Type": "Fish", "Cuts": "Steak/Whole" }
  },
  {
    id: "marine-dry-fish",
    name: "Dried Fish",
    shortDescription: "Traditionally sun-dried seafood.",
    fullDescription: "Authentic, naturally sun-dried fish preserved using traditional salting methods without chemicals.",
    image: "https://images.unsplash.com/photo-1622350702172-c5186b4ee9eb?auto=format&fit=crop&q=80&w=800",
    category: "Marine Products",
    features: ["Sun-Dried", "Traditional", "Chemical Free"],
    specifications: { "Type": "Dried Seafood", "Preservation": "Salted" }
  },
  {
    id: "marine-squid",
    name: "Squid (Calamari)",
    shortDescription: "Cleaned, high-quality squid rings/tubes.",
    fullDescription: "Tender and flavorful squid, processed and frozen rapidly to retain its ocean-fresh taste.",
    image: "https://images.unsplash.com/photo-1579893963242-b3531bfa2550?auto=format&fit=crop&q=80&w=800",
    category: "Marine Products",
    features: ["Tender", "Cleaned", "Frozen"],
    specifications: { "Type": "Squid", "Form": "Tubes/Rings" }
  },

  // COW DUNG & OTHERS
  {
    id: "cow-dung-cake",
    name: "Cow Dung Cake",
    shortDescription: "Traditional sun-dried organic fuel and soil conditioner.",
    fullDescription: "Authentic, sun-dried cow dung cakes prepared using traditional methods. Ideal for organic farming.",
    image: "/images/cow_dung_cake.png",
    category: "Organic Fertilizers & Others",
    features: ["100% Natural", "Sun-Dried", "Chemical Free"],
    specifications: { "Moisture": "<10%", "Burning Rate": "Steady" }
  },
  {
    id: "cow-dung-powder",
    name: "Cow Dung Powder",
    shortDescription: "Premium pulverized organic fertilizer.",
    fullDescription: "Our Cow Dung Powder is processed from pure organic cow dung, dried under controlled conditions.",
    image: "/images/cow_dung_powder.png",
    category: "Organic Fertilizers & Others",
    features: ["Fine Powder", "Rapid Absorption", "NPK Rich"],
    specifications: { "NPK Ratio": "3:2:2", "Texture": "Fine Pulverized" }
  },
  {
    id: "cow-dung-herbal-compost",
    name: "Cow Dung Herbal Compost",
    shortDescription: "Enriched organic compost infused with herbs.",
    fullDescription: "A specialized organic fertilizer combining cow dung compost with herbal enhancements.",
    image: "/images/cow_dung_herbal_compost.png",
    category: "Organic Fertilizers & Others",
    features: ["Herbal Enriched", "Soil Rejuvenation", "Pathogen Free"],
    specifications: { "Composition": "Enriched Compost", "pH Level": "6.5-7.5" }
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
    role: "Agricultural Scientist, Singapore",
    content: "The quality of organic fertilizer provided by Glencoee xim is exceptional. Our soil tests showed significant improvements in microbial activity within just one season.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "2",
    name: "Elena Rodriguez",
    role: "Greenhouse Owner, Spain",
    content: "We've been importing their vermicompost for over two years now. The consistency in quality and timely delivery makes them our favorite partner for organic farming.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "3",
    name: "John Miller",
    role: "Import Director, USA",
    content: "The fresh produce, especially the mangoes, are of superior grade. Our clients in the US are highly satisfied with the sweetness and quality of the Banganapalli variety.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "4",
    name: "Sarah Tanaka",
    role: "Organic Trader, Japan",
    content: "Japanese standards for organic imports are very strict. Glencoee xim has consistently met all our phytosanitary requirements with their premium spices.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "5",
    name: "Ahmed Al-Farsi",
    role: "Supply Chain Manager, Dubai",
    content: "Their logistics for marine products are seamless. The freshness of the prawns and fish delivered to our distribution centers is unparalleled.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "6",
    name: "Marie Dubois",
    role: "Culinary Consultant, France",
    content: "The spices from Glencoee xim bring an authentic Indian flavor to our gourmet dishes. The turmeric and cardamom are particularly potent and aromatic.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "7",
    name: "David Smith",
    role: "Retail Chain Buyer, UK",
    content: "Consistently high-quality vegetables. The okra and cluster beans arrive as if they were just picked from the farm. Outstanding service.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "8",
    name: "Linda van der Berg",
    role: "Agriculture Investor, Netherlands",
    content: "Investing in sustainable solutions like their cow dung products has shown great results in soil health in our European testing grounds.",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "9",
    name: "Michael Chang",
    role: "Tea & Coffee Importer, Taiwan",
    content: "The Assam and Darjeeling tea selections are world-class. It's rare to find such authentic tea leaves with this level of flavor consistency.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "10",
    name: "Sofia Rossi",
    role: "Food Safety Auditor, Italy",
    content: "Glencoee xim's commitment to food safety and organic standards is evident in every batch. They are leaders in sustainable agricultural exports.",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e16fd3c?auto=format&fit=crop&q=80&w=150"
  }
];
