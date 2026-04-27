import { Product, GalleryImage, Testimonial } from './types';

export const products: Product[] = [
  // FRUITS (All types of fruits, specially mentioning all mango varieties)
  {
    id: "mango-alphonso",
    name: "Alphonso Mango (అల్ఫోన్సో మామిడి)",
    shortDescription: "The king of mangoes. Note: All types of mangoes are available with us.",
    fullDescription: "Premium Alphonso mangoes, known globally for their rich, creamy, tender texture and delicate, non-fibrous, juicy pulp. We proudly offer ALL varieties of mangoes for export.",
    image: "/images/products/alphonso_mango.jpg",
    category: "Fruits",
    features: ["All Varieties Available", "Rich Taste", "Aromatic"],
    specifications: { "Variety": "Alphonso", "Origin": "India" }
  },
  {
    id: "mango-banganapalli",
    name: "Banganapalli Mango (బంగినపల్లి మామిడి)",
    shortDescription: "Sweet, fiberless, and premium quality Banganapalli mangoes.",
    fullDescription: "Large-sized mangoes with golden-yellow skin and fiberless firm flesh. Perfect for slicing and desserts. We supply all varieties of Indian mangoes.",
    image: "/images/products/banganapalli_mango.jpg",
    category: "Fruits",
    features: ["All Varieties Available", "Fiberless", "Sweet"],
    specifications: { "Variety": "Banganapalli", "Origin": "India" }
  },
  {
    id: "mango-kesar",
    name: "Kesar Mango (కేసర్ మామిడి)",
    shortDescription: "Famous for its vibrant saffron color and distinct sweet flavor.",
    fullDescription: "Gir Kesar mangoes are highly sought after for their intense aroma and divine sweetness. We cater to all your mango requirements, offering every commercial variety.",
    image: "/images/products/kesar_mango.jpg",
    category: "Fruits",
    features: ["All Varieties Available", "Saffron Hue", "Intense Aroma"],
    specifications: { "Variety": "Kesar", "Origin": "India" }
  },
  {
    id: "mango-totapuri",
    name: "Totapuri Mango (తోటపురి మామిడి)",
    shortDescription: "Distinct beak-shaped mangoes, excellent for pulping and processing.",
    fullDescription: "Known for its unique shape and sweet-tart flavor, Totapuri is the premier choice for processing. Reminding you once again, all types of mangoes are available with us.",
    image: "/images/products/totapuri.png",
    category: "Fruits",
    features: ["Pulping Grade", "Unique Flavor", "All Varieties Available"],
    specifications: { "Variety": "Totapuri", "State": "Firm" }
  },
  {
    id: "mango-dasheri",
    name: "Dasheri Mango (దసేరి మామిడి)",
    shortDescription: "Long, yellow, and incredibly sweet Dasheri mangoes.",
    fullDescription: "Originating from Northern India, perfectly sweet and aromatic Dasheri mangoes. We supply every type of mango you need.",
    image: "/images/products/dasheri.jpg",
    category: "Fruits",
    features: ["Sweet", "Aromatic", "All Varieties Available"],
    specifications: { "Variety": "Dasheri", "Origin": "North India" }
  },
  {
    id: "fruit-banana",
    name: "Premium Banana (అరటి పండు)",
    shortDescription: "Energy-rich G9 and Cavendish bananas.",
    fullDescription: "Export quality bananas, naturally ripened and rich in potassium.",
    image: "/images/products/banana.png",
    category: "Fruits",
    features: ["Energy Rich", "Healthy", "Fresh"],
    specifications: { "Type": "Cavendish", "Quality": "Export" }
  },
  {
    id: "fruit-apple",
    name: "Fresh Apple (ఆపిల్ పండు)",
    shortDescription: "Crisp and juicy apples from select orchards.",
    fullDescription: "Vibrant red apples noted for their crunchiness and balanced sweetness.",
    image: "/images/products/apple.jpg",
    category: "Fruits",
    features: ["Crispy", "Juicy", "Nutritious"],
    specifications: { "Variety": "Royal Gala", "Quality": "Premium" }
  },
  {
    id: "fruit-pomegranate",
    name: "Pomegranate",
    shortDescription: "Deep red pomegranates with juicy, sweet arils.",
    fullDescription: "Premium grade pomegranates loaded with antioxidants and deep red juicy seeds.",
    image: "/images/products/pomegranate.png",
    category: "Fruits",
    features: ["Antioxidant Rich", "Sweet", "Red Arils"],
    specifications: { "Variety": "Bhagwa", "Origin": "India" }
  },
  {
    id: "fruit-grapes-black",
    name: "Black Grapes (నల్ల ద్రాక్ష)",
    shortDescription: "Sweet, seedless black grapes.",
    fullDescription: "Freshly harvested seedless black grapes full of flavor and nutrients.",
    image: "/images/products/black_grapes.jpg",
    category: "Fruits",
    features: ["Seedless", "Sweet", "Fresh"],
    specifications: { "Type": "Black Seedless", "Origin": "Local Orchards" }
  },
  {
    id: "fruit-grapes-green",
    name: "Green Grapes (పచ్చ ద్రాక్ష)",
    shortDescription: "Crispy and sweet green grapes.",
    fullDescription: "Refreshing, crisp green grapes perfect for snacking and exports.",
    image: "/images/products/green_grapes.jpg",
    category: "Fruits",
    features: ["Green", "Crispy", "Seedless"],
    specifications: { "Variety": "Thompson", "Origin": "India" }
  },
  {
    id: "fruit-watermelon",
    name: "Watermelon (పుచ్చకాయ)",
    shortDescription: "Hydrating, sweet red-fleshed watermelons.",
    fullDescription: "Large, juicy watermelons perfect for hot seasons with incredibly sweet red flesh.",
    image: "/images/products/watermelon.jpg",
    category: "Fruits",
    features: ["Hydrating", "Sweet", "Fresh"],
    specifications: { "Flesh Color": "Deep Red", "Type": "Striped" }
  },
  {
    id: "fruit-papaya",
    name: "Papaya (బొప్పాయి పండు)",
    shortDescription: "Sweet tropical papayas rich in enzymes.",
    fullDescription: "Deliciously sweet papayas packed with vitamins and digestive enzymes.",
    image: "/images/products/papaya.png",
    category: "Fruits",
    features: ["Tropical", "Digestive", "Sweet"],
    specifications: { "Variety": "Red Lady", "Flesh": "Orange" }
  },
  {
    id: "fruit-guava",
    name: "Guava (జామకాయ)",
    shortDescription: "Fresh, aromatic green guavas.",
    fullDescription: "Highly nutritious guavas with a crisp texture and distinct tropical aroma.",
    image: "/images/products/guava.jpg",
    category: "Fruits",
    features: ["Vitamin C", "Crisp", "Aromatic"],
    specifications: { "Color": "Green", "Flesh": "White/Pink" }
  },
  {
    id: "fruit-orange",
    name: "Orange (నారింజ పండు)",
    shortDescription: "Citrusy, sweet and tangy fresh oranges.",
    fullDescription: "Juicy oranges bursting with Vitamin C, perfect for juicing or eating fresh.",
    image: "/images/products/orange.jpg",
    category: "Fruits",
    features: ["Juicy", "Citrus", "Tangy"],
    specifications: { "Variety": "Nagpur/Kinnow", "Grade": "Premium" }
  },
  {
    id: "fruit-custard-apple",
    name: "Custard Apple (సీతాఫలం)",
    shortDescription: "Creamy, exquisitely sweet custard apples.",
    fullDescription: "Locally sourced premium Sitaphal with sweet, creamy white flesh and incredible flavor.",
    image: "/images/products/custard_apple.jpg",
    category: "Fruits",
    features: ["Creamy", "Sweet", "Exotic"],
    specifications: { "Type": "Sitaphal", "Taste": "Very Sweet" }
  },
 
  // VEGETABLES (Telangana Names)
  {
    id: "veg-sorakaya",
    name: "Bottle Gourd (సొరకాయ)",
    shortDescription: "Fresh farm-grown Sorakaya.",
    fullDescription: "Tender and highly nutritious Sorakaya (Bottle Gourd), organically grown and carefully picked.",
    image: "/images/products/sorakaya.jpg",
    category: "Vegetables",
    features: ["Fresh", "Organic", "Hydrating"],
    specifications: { "Local Name": "Sorakaya", "Type": "Gourd" }
  },
  {
    id: "veg-birakaya",
    name: "Ridge Gourd (బీరకాయ)",
    shortDescription: "Young, green Bira Kaya with distinct ridges.",
    fullDescription: "Premium Bira Kaya (Ridge Gourd) offering great taste and high fiber content for traditional cooking.",
    image: "/images/products/birakaya.png",
    category: "Vegetables",
    features: ["High Fiber", "Traditional", "Green"],
    specifications: { "Local Name": "Bira Kaya", "Quality": "Tender" }
  },
  {
    id: "veg-vankaya",
    name: "Brinjal (వంకాయ)",
    shortDescription: "Glossy, fresh purple Vankaya.",
    fullDescription: "Freshly harvested Vankaya (Brinjal/Eggplant) available in various shapes and perfect for curries.",
    image: "/images/products/vankaya.jpg",
    category: "Vegetables",
    features: ["Glossy", "Farm Fresh", "Versatile"],
    specifications: { "Local Name": "Vankaya", "Variety": "Purple" }
  },
  {
    id: "veg-bendakaya",
    name: "Okra (బెండకాయ)",
    shortDescription: "Crispy and tender Bendakaya.",
    fullDescription: "Green and tender Bendakaya (Lady Finger) grown without harmful pesticides. Perfect for daily meals.",
    image: "/images/products/bendakaya.jpg",
    category: "Vegetables",
    features: ["Tender", "Green", "Healthy"],
    specifications: { "Local Name": "Bendakaya", "Type": "Okra" }
  },
  {
    id: "veg-dondakaya",
    name: "Ivy Gourd (దొండకాయ)",
    shortDescription: "Fresh and crisp Dondakaya.",
    fullDescription: "Small, green, and incredibly crispy Dondakaya (Ivy Gourd) directly from local farms.",
    image: "/images/products/dondakaya.png",
    category: "Vegetables",
    features: ["Crisp", "Fresh", "Traditional"],
    specifications: { "Local Name": "Dondakaya", "Type": "Ivy Gourd" }
  },
  {
    id: "veg-kakarakaya",
    name: "Bitter Gourd (కాకరకాయ)",
    shortDescription: "Medicinally rich green Kakarakaya.",
    fullDescription: "Dark green, ridged Kakarakaya (Bitter Gourd) famous for managing health and distinct flavor.",
    image: "/images/products/kakarakaya.jpg",
    category: "Vegetables",
    features: ["Medicinal", "Organic", "Fresh"],
    specifications: { "Local Name": "Kakarakaya", "Type": "Bitter Gourd" }
  },
  {
    id: "veg-potlakaya",
    name: "Snake Gourd (పొట్లకాయ)",
    shortDescription: "Long, traditional Potlakaya.",
    fullDescription: "Freshly cut Potlakaya (Snake Gourd), known for its light texture and unique taste.",
    image: "/images/products/potlakaya.jpg",
    category: "Vegetables",
    features: ["Long", "Traditional", "Light"],
    specifications: { "Local Name": "Potlakaya", "Type": "Snake Gourd" }
  },
  {
    id: "veg-tomato",
    name: "Tomato (టొమాటో)",
    shortDescription: "Red, juicy and plump farm tomatoes.",
    fullDescription: "High-quality red tomatoes picked at peak ripeness for ultimate juiciness and flavor.",
    image: "/images/products/tomato.jpg",
    category: "Vegetables",
    features: ["Red", "Juicy", "Fresh"],
    specifications: { "Type": "Tomato", "Quality": "Premium" }
  },
  {
    id: "veg-ullipaya",
    name: "Onion (ఉల్లిపాయ)",
    shortDescription: "Premium quality red Ullipaya.",
    fullDescription: "Dry, perfectly cured red Ullipaya (Onions) that add the perfect pungent flavor to any cuisine.",
    image: "/images/products/ullipaya.png",
    category: "Vegetables",
    features: ["Pungent", "Dry", "Essential"],
    specifications: { "Local Name": "Ullipaya", "Type": "Red Onion" }
  },
  {
    id: "veg-pachimirchi",
    name: "Green Chilli (పచ్చిమిర్చి)",
    shortDescription: "Spicy and vibrant Pachimirchi.",
    fullDescription: "Freshly picked Pachimirchi (Green Chillies) to bring the heat and flavor of Telangana to your food.",
    image: "/images/products/pachimirchi.webp",
    category: "Vegetables",
    features: ["Spicy", "Vibrant", "Fresh"],
    specifications: { "Local Name": "Pachimirchi", "Type": "Green Chilli" }
  },
  {
    id: "veg-karivepaku",
    name: "Curry Leaves (కరివేపాకు)",
    shortDescription: "Aromatic and fresh Karivepaku.",
    fullDescription: "Essential Karivepaku (Curry Leaves) packed with unparalleled aroma and medicinal properties.",
    image: "/images/products/karivepaku.png",
    category: "Vegetables",
    features: ["Aromatic", "Medicinal", "Fresh"],
    specifications: { "Local Name": "Karivepaku", "Type": "Leaves" }
  },
  {
    id: "veg-kothimeera",
    name: "Coriander Leaves (కొత్తిమీర)",
    shortDescription: "Fragrant and farm-fresh Kothimeera.",
    fullDescription: "Green and highly fragrant Kothimeera (Coriander) leaves used for garnishing and chutneys.",
    image: "/images/products/kothimeera.jpg",
    category: "Vegetables",
    features: ["Fragrant", "Garnish", "Fresh"],
    specifications: { "Local Name": "Kothimeera", "Type": "Herb" }
  },
 
  // SPICES
  {
    id: "spice-cumin",
    name: "Cumin Seeds (జీలకర్ర)",
    shortDescription: "Premium whole cumin seeds from Rajasthan and Gujarat.",
    fullDescription: "Intensely aromatic whole cumin seeds sourced from the finest farms in Rajasthan and Gujarat. An essential base for global cuisines.",
    image: "/images/products/cumin_seeds.png",
    category: "Spices",
    features: ["Aromatic", "Premium Grade", "Fresh Harvest"],
    specifications: { "Variety": "Jeera", "Origin": "Rajasthan/Gujarat" }
  },
  {
    id: "spice-chilli",
    name: "Red Chilli Powder (కారం పొడి)",
    shortDescription: "Sannam S4, Byadgi, and Guntur variants available.",
    fullDescription: "Fiery red and intensely spicy chilli powder made from premium variants like Sannam S4, Byadgi, and Guntur chillies.",
    image: "/images/products/red_chilli.png",
    category: "Spices",
    features: ["Spicy", "Bright Red", "Authentic"],
    specifications: { "Variants": "Sannam S4, Byadgi, Guntur", "Heat": "High" }
  },
  {
    id: "spice-turmeric",
    name: "Turmeric (పసుపు)",
    shortDescription: "Alleppey and Madras variety turmeric with high curcumin.",
    fullDescription: "Pure and aromatic turmeric available in Alleppey and Madras varieties, known for high curcumin content.",
    image: "/images/products/turmeric.png",
    category: "Spices",
    features: ["High Curcumin", "Pure", "Medicinal"],
    specifications: { "Variety": "Alleppey/Madras", "Purity": "100%" }
  },
  {
    id: "spice-black-pepper",
    name: "Black Pepper (మిరియాలు)",
    shortDescription: "Bold Malabar black peppercorns.",
    fullDescription: "The king of spices. Bold, pungent, and aromatic black peppercorns sourced from the Malabar region.",
    image: "/images/products/black_pepper.png",
    category: "Spices",
    features: ["Bold", "Pungent", "King of Spices"],
    specifications: { "Variety": "Malabar", "Form": "Whole" }
  },
  {
    id: "spice-coriander",
    name: "Coriander Seeds (ధనియాలు)",
    shortDescription: "Earthy and aromatic coriander seeds and powder.",
    fullDescription: "Finely ground coriander seeds offering a citrusy and earthy flavor, essential for traditional cooking.",
    image: "/images/products/coriander_powder.webp",
    category: "Spices",
    features: ["Earthy", "Citrusy aroma", "Pure"],
    specifications: { "Form": "Whole/Powder", "Origin": "India" }
  },
  {
    id: "spice-ginger",
    name: "Ginger (అల్లం)",
    shortDescription: "Premium Cochin ginger with intense flavor.",
    fullDescription: "High-quality Cochin ginger, known for its strong aroma and sharp, spicy flavor profile.",
    image: "/images/products/ginger.jpg",
    category: "Spices",
    features: ["Intense Aroma", "Spicy", "Fresh"],
    specifications: { "Variety": "Cochin", "Origin": "India" }
  },
  {
    id: "spice-fenugreek",
    name: "Fenugreek Seeds (మెంతులు)",
    shortDescription: "Bitter-sweet golden fenugreek seeds.",
    fullDescription: "Golden-brown seeds known for their slight bitterness and numerous health benefits.",
    image: "/images/products/fenugreek_seeds.png",
    category: "Spices",
    features: ["Bitter-Sweet", "Healthy", "Golden"],
    specifications: { "Local Name": "Methi", "Type": "Seeds" }
  },
  {
    id: "spice-fennel",
    name: "Fennel Seeds (సోంపు)",
    shortDescription: "Sweet and aromatic fennel seeds.",
    fullDescription: "High shipment volumes to USA and Canada. Sweet, aromatic seeds used in culinary and medicinal applications.",
    image: "/images/products/fennel.jpg",
    category: "Spices",
    features: ["Sweet", "Digestive", "Aromatic"],
    specifications: { "Variety": "Saunf", "Export": "USA/Canada" }
  },
  {
    id: "spice-cardamom",
    name: "Cardamom (యాలకులు)",
    shortDescription: "Premium green cardamom from Kerala.",
    fullDescription: "Premium green cardamom with intense sweet and floral aromas, sourced from the lush plantations of Kerala.",
    image: "/images/products/cardamom.png",
    category: "Spices",
    features: ["Floral", "Sweet Aroma", "Green Pods"],
    specifications: { "Origin": "Kerala", "Type": "Green" }
  },
  {
    id: "spice-mustard",
    name: "Mustard Seeds (ఆవాలు)",
    shortDescription: "Strong demand in USA and Australia.",
    fullDescription: "Tiny, robust mustard seeds and oil, widely used for tempering and as a flavor enhancer in global cuisines.",
    image: "/images/products/mustard_seeds.png",
    category: "Spices",
    features: ["Pungent", "Robust", "Premium"],
    specifications: { "Type": "Seeds/Oil", "Export": "USA/Australia" }
  },
 
  // COFFEE
  {
    id: "coffee-malabar",
    name: "Monsooned Malabar Coffee (మలబార్ కాఫీ)",
    shortDescription: "Aged Robusta with earthy notes.",
    fullDescription: "Unique aged Robusta coffee from the Malabar coast, known for its distinct earthy profile and low acidity.",
    image: "/images/products/monsooned_malabar.jpg",
    category: "Coffee & Tea",
    features: ["Aged", "Earthy", "Low Acidity"],
    specifications: { "Type": "Robusta", "Process": "Monsooned" }
  },
  {
    id: "coffee-kaapi",
    name: "Kaapi Royale (కాఫీ రాయల్)",
    shortDescription: "Premium Robusta for espresso crema.",
    fullDescription: "Premium Robusta beans perfect for creating a rich espresso crema with a bold flavor.",
    image: "/images/products/kaapi_royale.jpg",
    category: "Coffee & Tea",
    features: ["Bold", "Espresso Grade", "Rich Crema"],
    specifications: { "Type": "Robusta", "Grade": "Premium" }
  },
  {
    id: "coffee-araku",
    name: "Araku Valley Arabica (అరకు వ్యాలీ అరాబికా)",
    shortDescription: "Specialty organic Arabica.",
    fullDescription: "Sustainably grown specialty organic Arabica coffee from the Araku Valley, known for its mild and fruity notes.",
    image: "/images/products/araku_arabica.jpg",
    category: "Coffee & Tea",
    features: ["Organic", "Specialty", "Fruity Notes"],
    specifications: { "Type": "Arabica", "Origin": "Araku Valley" }
  },
  {
    id: "coffee-mysore",
    name: "Mysore Nuggets (మైసూర్ నగ్గెట్స్)",
    shortDescription: "Fine Arabica with nutty flavor.",
    fullDescription: "Premium Arabica nuggets from Mysore, offering a smooth body and a distinct nutty finish.",
    image: "/images/products/mysore_nuggets.jpg",
    category: "Coffee & Tea",
    features: ["Smooth Body", "Nutty", "Fine Grade"],
    specifications: { "Type": "Arabica", "Grade": "Nuggets" }
  },
  {
    id: "coffee-coorg",
    name: "Coorg Robusta (కూర్గ్ రోబస్టా)",
    shortDescription: "Bold, high-yield export staple.",
    fullDescription: "Bold and strong Robusta coffee from Coorg, a staple in global coffee exports.",
    image: "/images/products/coorg_robusta.webp",
    category: "Coffee & Tea",
    features: ["Bold", "Strong", "Export Staple"],
    specifications: { "Type": "Robusta", "Origin": "Coorg" }
  },
  {
    id: "coffee-chikmagalur",
    name: "Chikmagalur Arabica (చిక్కమగళూరు అరాబికా)",
    shortDescription: "Mild, floral profile Arabica.",
    fullDescription: "Premium Arabica from the historic Chikmagalur region, known for its mild flavor and floral aroma.",
    image: "/images/products/chikmagalur_arabica.jpg",
    category: "Coffee & Tea",
    features: ["Mild", "Floral", "Historic"],
    specifications: { "Type": "Arabica", "Origin": "Chikmagalur" }
  },
  {
    id: "coffee-wayanad",
    name: "Wayanad Robusta (వయనాడ్ రోబస్టా)",
    shortDescription: "Disease-resistant, strong body.",
    fullDescription: "Robust and strong-bodied coffee from Wayanad, known for its resistance and consistent quality.",
    image: "/images/products/wayanad_robusta.jpg",
    category: "Coffee & Tea",
    features: ["Strong Body", "Resilient", "Natural"],
    specifications: { "Type": "Robusta", "Origin": "Wayanad" }
  },
  {
    id: "coffee-koraput",
    name: "Koraput Arabica (కోరాపుట్ అరాబికా)",
    shortDescription: "Emerging Odisha specialty.",
    fullDescription: "An emerging specialty Arabica from the Koraput region in Odisha, gaining global recognition.",
    image: "/images/products/koraput_arabica.jpg",
    category: "Coffee & Tea",
    features: ["Specialty", "Emerging", "Unique"],
    specifications: { "Type": "Arabica", "Origin": "Koraput, Odisha" }
  },
  {
    id: "coffee-bababudangiri",
    name: "Bababudangiri Arabica (బాబాబుదన్ గిరి అరాబికా)",
    shortDescription: "Historic, high-altitude Arabica.",
    fullDescription: "Historic high-altitude Arabica from the birthplace of coffee in India, Bababudangiri hills.",
    image: "/images/products/bababudangiri_arabica.jpg",
    category: "Coffee & Tea",
    features: ["High Altitude", "Historic", "Premium"],
    specifications: { "Type": "Arabica", "Origin": "Bababudangiri" }
  },
  {
    id: "coffee-hue",
    name: "Hue Hue Puilo (హ్యూ హ్యూ ప్యూలో)",
    shortDescription: "Rare Robusta variant.",
    fullDescription: "A rare and sought-after Robusta variant known for its unique flavor profile.",
    image: "/images/products/hue_hue_puilo.jpg",
    category: "Coffee & Tea",
    features: ["Rare", "Unique", "Gourmet"],
    specifications: { "Type": "Robusta", "Variety": "Hue Hue Puilo" }
  },
 
  // MARINE
  {
    id: "marine-vannamei",
    name: "Frozen Vannamei Shrimp (వనామీ రొయ్యలు)",
    shortDescription: "India's top exported shrimp variety.",
    fullDescription: "Premium export-quality Vannamei shrimp, frozen at source to maintain peak freshness and texture.",
    image: "/images/products/vannamei_shrimp.jpg",
    category: "Marine Products",
    features: ["Top Exporter", "Fresh Frozen", "Premium"],
    specifications: { "Type": "Vannamei", "State": "Frozen" }
  },
  {
    id: "marine-black-tiger",
    name: "Frozen Black Tiger Shrimp (బ్లాక్ టైగర్ రొయ్యలు)",
    shortDescription: "Large, flavorful Black Tiger shrimp.",
    fullDescription: "Highly sought-after Black Tiger shrimp known for its large size and intense flavor.",
    image: "/images/products/black_tiger_shrimp.jpg",
    category: "Marine Products",
    features: ["Large Size", "Flavorful", "Export Grade"],
    specifications: { "Type": "Black Tiger", "State": "Frozen" }
  },
  {
    id: "marine-whiteleg",
    name: "Frozen Whiteleg Shrimp (వైట్‌లెగ్ రొయ్యలు)",
    shortDescription: "Popular and versatile whiteleg shrimp.",
    fullDescription: "Consistent quality whiteleg shrimp, perfect for a variety of culinary applications.",
    image: "/images/products/whiteleg_shrimp.jpg",
    category: "Marine Products",
    features: ["Versatile", "Consistent Quality", "Fresh"],
    specifications: { "Type": "Whiteleg", "State": "Frozen" }
  },
  {
    id: "marine-indian-white",
    name: "Frozen Indian White Shrimp (తెల్ల రొయ్యలు)",
    shortDescription: "Authentic Indian white shrimp.",
    fullDescription: "Premium Indian white shrimp sourced from clean coastal waters and frozen for export.",
    image: "/images/products/indian_white_shrimp.jpg",
    category: "Marine Products",
    features: ["Authentic", "Coastal Sourced", "Fresh"],
    specifications: { "Type": "Indian White", "State": "Frozen" }
  },
  {
    id: "marine-ribbonfish",
    name: "Frozen Ribbonfish (రిబ్బన్ ఫిష్)",
    shortDescription: "Premium finfish for global markets.",
    fullDescription: "Export-grade Ribbonfish, carefully processed and frozen to preserve its delicate flavor.",
    image: "/images/products/ribbonfish.jpg",
    category: "Marine Products",
    features: ["Premium Finfish", "Export Grade", "Cleaned"],
    specifications: { "Type": "Ribbonfish", "State": "Frozen" }
  },
  {
    id: "marine-mackerel",
    name: "Frozen Indian Mackerel (కానగర్తలు)",
    shortDescription: "Flavorful and nutritious mackerel.",
    fullDescription: "Freshly caught Indian Mackerel, rich in Omega-3 and perfectly frozen for export.",
    image: "/images/products/mackerel.jpg",
    category: "Marine Products",
    features: ["Omega-3 Rich", "Flavorful", "Nutritious"],
    specifications: { "Type": "Mackerel", "State": "Frozen" }
  },
  {
    id: "marine-squid",
    name: "Frozen Squid (స్క్విడ్)",
    shortDescription: "Whole and cleaned squid varieties.",
    fullDescription: "Premium quality squid available in whole or cleaned versions for diverse market needs.",
    image: "/images/products/squid.jpg",
    category: "Marine Products",
    features: ["Whole/Cleaned", "Tender", "Fresh"],
    specifications: { "Type": "Squid", "State": "Frozen" }
  },
  {
    id: "marine-cuttlefish",
    name: "Frozen Cuttlefish (కటిల్ ఫిష్)",
    shortDescription: "Whole or sliced cuttlefish.",
    fullDescription: "Export-quality cuttlefish processed into whole or slice forms as per requirement.",
    image: "/images/products/cuttlefish.jpg",
    category: "Marine Products",
    features: ["Whole/Sliced", "Export Quality", "Fresh"],
    specifications: { "Type": "Cuttlefish", "State": "Frozen" }
  },
  {
    id: "marine-octopus",
    name: "Frozen Octopus (అక్టోపస్)",
    shortDescription: "Premium frozen octopus.",
    fullDescription: "Carefully selected and frozen octopus, maintaining its natural texture and flavor.",
    image: "/images/products/octopus.jpg",
    category: "Marine Products",
    features: ["Premium", "Natural Texture", "Fresh"],
    specifications: { "Type": "Octopus", "State": "Frozen" }
  },
  {
    id: "marine-dry-shrimp",
    name: "Dried Shrimp (ఎండు రొయ్యలు)",
    shortDescription: "Value-added sun-dried shrimp.",
    fullDescription: "Traditionally sun-dried shrimp, offering an intense flavor and long shelf life.",
    image: "/images/products/dried_shrimp.jpg",
    category: "Marine Products",
    features: ["Sun-Dried", "Value-Added", "Flavorful"],
    specifications: { "Type": "Dried Shrimp", "Process": "Sun-Dried" }
  },
  {
    id: "marine-fish-meal",
    name: "Fish Meal (చేపల మేత)",
    shortDescription: "High-protein aquatic feed.",
    fullDescription: "Premium grade fish meal and shrimp feed for sustainable aquaculture.",
    image: "/images/products/fish_meal.jpg",
    category: "Marine Products",
    features: ["High Protein", "Aquaculture Grade", "Nutritious"],
    specifications: { "Type": "Feed", "Protein Content": "High" }
  },
  {
    id: "marine-lobster",
    name: "Live/Chilled Lobsters (రొయ్యలు - లోబ్స్టర్స్)",
    shortDescription: "Premium lobsters for gourmet markets.",
    fullDescription: "Freshly caught live or chilled lobsters, processed for premium global markets.",
    image: "/images/products/lobsters.jpg",
    category: "Marine Products",
    features: ["Live/Chilled", "Gourmet Grade", "Fresh"],
    specifications: { "Type": "Lobster", "State": "Live/Chilled" }
  },
  {
    id: "marine-hilsa",
    name: "Basmati Patta / Hilsa Fish (పులస చేప)",
    shortDescription: "The king of fish, Hilsa.",
    fullDescription: "Premium Hilsa fish, highly valued for its unique taste and delicate texture.",
    image: "/images/products/hilsa_fish.jpg",
    category: "Marine Products",
    features: ["King of Fish", "Unique Taste", "Delicate"],
    specifications: { "Type": "Hilsa", "Local Name": "Basmati Patta" }
  },
  {
    id: "marine-pangasius",
    name: "Freshwater Pangasius (పంగేసియస్ చేప)",
    shortDescription: "Versatile freshwater fish.",
    fullDescription: "Hygienically farmed Pangasius fish, known for its mild flavor and white fillets.",
    image: "/images/products/pangasius.png",
    category: "Marine Products",
    features: ["Farmed", "Mild Flavor", "White Fillets"],
    specifications: { "Type": "Pangasius", "Origin": "Freshwater" }
  },
  {
    id: "marine-aquarium",
    name: "Ornamental Aquarium Fish (అలంకరణ చేపలు)",
    shortDescription: "Vibrant ornamental fish for export.",
    fullDescription: "A wide variety of vibrant and healthy ornamental aquarium fish for global markets.",
    image: "/images/products/aquarium_fish.jpg",
    category: "Marine Products",
    features: ["Vibrant", "Healthy", "Wide Variety"],
    specifications: { "Type": "Ornamental", "Target": "Aquariums" }
  },
  // COW DUNG & OTHERS
  {
    id: "cow-dung-cake",
    name: "Cow Dung Cake (పిడకలు)",
    shortDescription: "Traditional sun-dried organic fuel and soil conditioner.",
    fullDescription: "Authentic, sun-dried cow dung cakes prepared using traditional methods. Ideal for organic farming.",
    image: "/images/cow_dung_cake.png",
    category: "Organic Fertilizers & Others",
    features: ["100% Natural", "Sun-Dried", "Chemical Free"],
    specifications: { "Moisture": "<10%", "Burning Rate": "Steady" }
  },
  {
    id: "cow-dung-powder",
    name: "Cow Dung Powder (ఆవు పేడ పొడి)",
    shortDescription: "Premium pulverized organic fertilizer.",
    fullDescription: "Our Cow Dung Powder is processed from pure organic cow dung, dried under controlled conditions.",
    image: "/images/cow_dung_powder.png",
    category: "Organic Fertilizers & Others",
    features: ["Fine Powder", "Rapid Absorption", "NPK Rich"],
    specifications: { "NPK Ratio": "3:2:2", "Texture": "Fine Pulverized" }
  },
  {
    id: "cow-dung-herbal-compost",
    name: "Cow Dung Herbal Compost (ఆయుర్వేద ఎరువు)",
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
  { id: "2", url: "/images/gallery/farm_harvesting.jpg", title: "Sustainable Farm Harvesting", category: "Farming" },
  { id: "3", url: "/images/gallery/veg_export.jpg", title: "Fresh Vegetables Export", category: "Products" },
  { id: "4", url: "https://images.unsplash.com/photo-1590505681530-1838adcad056?auto=format&fit=crop&q=80&w=800", title: "Quality Sorted Lemons", category: "Quality" },
  { id: "5", url: "/images/gallery/mango_sorting.jpg", title: "Premium Mango Sorting", category: "Packaging" },
  { id: "6", url: "https://images.unsplash.com/photo-1530507629858-e4977d33e9e9?auto=format&fit=crop&q=80&w=800", title: "Global Logistics Network", category: "Logistics" }
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Dr. Robert Chen",
    role: "Agricultural Scientist, Singapore",
    content: "The quality of organic fertilizer provided by GLENCOE EXIM is exceptional. Our soil tests showed significant improvements in microbial activity within just one season.",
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
    content: "Japanese standards for organic imports are very strict. GLENCOE EXIM has consistently met all our phytosanitary requirements with their premium spices.",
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
    content: "The spices from GLENCOE EXIM bring an authentic Indian flavor to our gourmet dishes. The turmeric and cardamom are particularly potent and aromatic.",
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
    content: "GLENCOE EXIM's commitment to food safety and organic standards is evident in every batch. They are leaders in sustainable agricultural exports.",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e16fd3c?auto=format&fit=crop&q=80&w=150"
  }
];
