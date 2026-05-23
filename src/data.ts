import { MenuItem, Review } from './types';

export const RESTAURANT_INFO = {
  name: "Yubi's 78 Restaurant",
  tagline: "Fine Italian Dining in Jersey City",
  founded: "Luis Yubi",
  address: "578 Newark Avenue, Jersey City, NJ 07306",
  addressShort: "578 Newark Ave, Jersey City",
  phone: "(201) 360-0467",
  phoneRaw: "+12013600467",
  email: "reservations@yubis78.com",
  instagram: "@yubis78restaurant",
  whatsappUrl: "https://wa.me/12013600467?text=Hello,%20I'd%20like%20to%20inquire%20about%20booking%20a%20table%20at%20Yubi's%2078.",
  mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.2359556855523!2d-74.05940003058814!3d40.732155255066!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25761e093dc4f%3A0x4cf38e2286931569!2sYubi's%2078%20Restaurant!5e0!3m2!1sen!2sus!4v1716490333000!5m2!1sen!2sus",
  hours: [
    { days: "Monday", time: "Closed" },
    { days: "Tuesday - Thursday", time: "4:00 PM - 10:00 PM" },
    { days: "Friday - Saturday", time: "12:00 PM - 11:00 PM" },
    { days: "Sunday", time: "12:00 PM - 9:00 PM" }
  ],
  rating: 4.8,
  reviewCount: 142
};


export const MENU_ITEMS: MenuItem[] = [
  // APPETIZERS
  {
    id: "app-1",
    name: "Polpo alla Griglia",
    description: "Tender charred Spanish octopus served with parsnip puree, high-quality olive oil infusion, citrus zest, and wild herbs.",
    price: 24,
    category: "appetizer",
    imageUrl: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFXsDJOnoV2Ud7P8-pU0IWGYzpJByoeKvcjeoCfwIVUiTZA8ugY4JkrPHOBw5wWZVZWRs6X6P_tR8BcxA_QBd2sDzyDf76fFkgEPiUCGOePOiXffXWx3criuRiX_7hfJdmcNgMK=w344-h448-p-k-no",
    popular: true,
    rating: 4.9
  },
  {
    id: "app-2",
    name: "Calamari Fritti",
    description: "Crispy rings of golden flour-dusted squid tossed with hot cherry peppers, served with our slow-simmered house marinara sauce.",
    price: 18,
    category: "appetizer",
    imageUrl: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEdFKkovxu-7Wc9xMsOnnAuy_TxM86-GT5yloRee8C-RXvlilVaszbbIEkSxi5KmruP7JW_YYTHDBsuKMlyo7VqxKifNdl5nFlzh2YyrRzSiyGHFLbPGDDdTyezDPQJI-NOA6ue=w344-h448-p-k-no",
    popular: true
  },
  {
    id: "app-3",
    name: "Pane all'Aglio d'Oro",
    description: "Seductive toasted artisan Italian bread seasoned with fresh roasted garlic confit, creamy grass-fed butter, fine parsley, and melted pecorino cheese.",
    price: 10,
    category: "appetizer",
    imageUrl: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGoaN1iV8-QAI9TXYGZg8MK07d7mNr0GYElbBmfoOsQIPfMRzB7_hQhnvxm8TvJJaxAHGaCuirFuMSclU8vEY77wofHGBzp4fvS6Hp8_jOCZiakmHp0PZ4A2jyllcObw13pNZl_TA=w344-h448-p-k-no",
    popular: true
  },
  {
    id: "app-4",
    name: "Polpette Classiche",
    description: "Savory traditional house-made meatballs in sweet Pomodoro sauce, topped with shaved parmigiano-reggiano and fresh basil.",
    price: 15,
    category: "appetizer",
    imageUrl: ""
  },
  {
    id: "app-5",
    name: "Bruschetta Classica",
    description: "Toasted Italian artisan crostini rubbed with fresh garlic, topped with vine-ripened plum tomatoes, sweet basil, and extra virgin olive oil.",
    price: 12,
    category: "appetizer",
    imageUrl: ""
  },
  {
    id: "app-6",
    name: "Burrata d'Abruzzo",
    description: "Heavenly creamy centered burrata ball served over heirloom tomatoes with aged balsamic glaze and sweet basil-nut pesto.",
    price: 18,
    category: "appetizer",
    imageUrl: "",
    popular: true
  },
  {
    id: "app-7",
    name: "Insalata Caesar",
    description: "Crisp romaine crowns tossed in premium Caesar dressing with garlic-herb croutons and fine parmigiano-reggiano shavings.",
    price: 14,
    category: "appetizer",
    imageUrl: ""
  },

  // PASTAS
  {
    id: "pasta-1",
    name: "Fettuccine alla Carbonara",
    description: "House-made recipe with beaten organic egg yolks, crispy cured guanciale cubes, pecorino romano, and freshly cracked black pepper.",
    price: 26,
    category: "pasta",
    imageUrl: "",
    popular: true,
    rating: 5.0
  },
  {
    id: "pasta-2",
    name: "Rigatoni alla Bolognese",
    description: "Fresh rigatoni tubes blanketed with an elite slow-cooked, rich braised beef and pork ragu, topped with aged Grana Padano.",
    price: 25,
    category: "pasta",
    imageUrl: ""
  },
  {
    id: "pasta-3",
    name: "Penne alla Vodka",
    description: "Artisanal penne pasta tossed in a velvety pink tomato vodka cream reduction.",
    price: 22,
    category: "pasta",
    imageUrl: ""
  },
  {
    id: "pasta-4",
    name: "Gnocchi alla Sorrentina",
    description: "Soft potato gnocchi baked with high-quality sweet marinara sauce, sweet basil leaves, and blanketing layers of melted mozzarella.",
    price: 24,
    category: "pasta",
    imageUrl: ""
  },
  {
    id: "pasta-5",
    name: "Linguine con Vongole",
    description: "Stunning linguine pasta tossed with tender, fresh littleneck clams, garlic confit, white wine reduction, parsley, and select extra virgin olive oil.",
    price: 28,
    category: "pasta",
    imageUrl: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFJA8vcBqEd3iHpORe_vgLdA-qlHawzPwbtVsLa9q-4GKVx2C7oTO0tmynw0ysnSBDF8arSlNtwlf0ECmLkvMNrNFoH93RRakrky7peiZFGCREHe2EljQINA2SoTUh_dwyS99bJ=w344-h448-p-k-no",
    popular: true
  },
  {
    id: "pasta-6",
    name: "Spaghetti con Polpette",
    description: "Traditional thin spaghetti pasta coated in home-style tomato marinara sauce, loaded with our legendary house-rolled meatballs.",
    price: 24,
    category: "pasta",
    imageUrl: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFKwdQEHO052ysXfuSln-UWYEoyMp7luPYLt_lMo8BlFYbD9bcBytLBKOtHI1owrJT1I3NDKDnQGy8utexNK2Jo1f2XTuSwp9EV4NbVdDgr-to1NoeLM_K86W-z1eLtZbSACK7b=w344-h448-p-k-no"
  },
  {
    id: "pasta-7",
    name: "Risotto di Mare",
    description: "Rich seafood saffron-infused arborio rice slow-cooked with fresh clams, toasted mussels, calamari, and colossal shrimp.",
    price: 36,
    category: "pasta",
    imageUrl: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFC8VlScO0tz-SPvQGbFq_-6pq-clNbTsZRLQduIJtwy_CUB116vDjeN8E1WDtJou7VlIGIQIqIX1tS5Er27qUSzN8U3ZgbVKMEwdAARky1NY9MbBLYAqLnpdkHVKjCE2AFt3F3=w344-h448-p-k-no",
    popular: true,
    rating: 4.9
  },
  {
    id: "pasta-8",
    name: "Fettuccine ai Frutti di Mare",
    description: "Exquisite hand-crafted egg fettuccine tossed with fresh, succulent calamari, sweet mussels, clams, and deep-sea prawns in garlic-infused tomato wine broth.",
    price: 34,
    category: "pasta",
    imageUrl: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEaBY4S6r2kWgwd-SUrfiTfZ0Si-l6OPwRfdp1kcHAT-c0mk9yvwXSm55FjOwjQFumylzIo2pWvYZItkoEF31Cte1Z5YmnaKww2GeHDbU_xP-r99_DE5puTGUiTkMBkxXHtVBUr=w344-h448-p-k-no",
    popular: true
  },

  // ENTREES
  {
    id: "entree-1",
    name: "Pollo alla Parmigiana",
    description: "Classic hand-breaded crispy chicken breast baked with robust marinara, melted mozzarella cheese, served with penne pasta.",
    price: 27,
    category: "entree",
    imageUrl: "",
    popular: true,
    rating: 4.8
  },
  {
    id: "entree-2",
    name: "Pollo alla Marsala",
    description: "Tender, pan-seared chicken breast sautéed with forest mushrooms in a rich Marsala sweet wine glaze.",
    price: 26,
    category: "entree",
    imageUrl: ""
  },
  {
    id: "entree-3",
    name: "Salmone alla Griglia",
    description: "Perfectly seasoned grilled salmon fillet set over pan-roasted seasonal market vegetables and a subtle lemon infusion drizzle.",
    price: 31,
    category: "entree",
    imageUrl: ""
  },
  {
    id: "entree-4",
    name: "Branzino al Limone",
    description: "Delicate pan-seared Mediterranean sea bass fillet finished with extra virgin olive oil, squeezed organic lemons, and seasonal asparagus.",
    price: 34,
    category: "entree",
    imageUrl: ""
  },
  {
    id: "entree-5",
    name: "Costoletta di Vitello",
    description: "Exceptional grid-marked premium Veal Chop Steak grilled to medium perfection, completed with rosemary-roasted baby potatoes and herb butter.",
    price: 42,
    category: "entree",
    imageUrl: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGxB86FE0oCJeH22UjUtnL5GoLQwDFKbUZa911PAjaT3PPqafPCThE-pAE0IHHLyE0rOSEh00oxO1odCdFKGjfY_3nP_KQcMVzTUlYlw1Vid0-KFj6j_-At49CD0VwmJhmWqalX=w344-h448-p-k-no",
    popular: true
  },
  {
    id: "entree-6",
    name: "Milk-Braised Short Ribs",
    description: "Famous slow-simmered, bone-tender short ribs braised in fragrant milk and rich pan juices until fork-tender and rich.",
    price: 38,
    category: "entree",
    imageUrl: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFl-sv8fNWwU1ljSvytvEYs4ewxLOrftZjNPnXaqRfoHvBJn-3GbXsIk_fOqW_vWT7vhbfcz2civAQumaAu8AB7v9ii9iSd8B9ZnUwKqtOkh3JpEP9ET9bxpQv46a0_1cXbf5Bo0w=w344-h448-p-k-no",
    popular: true
  },

  // DESSERTS
  {
    id: "dessert-1",
    name: "Tiramisu della Casa",
    description: "Delicate espresso-soaked ladyfingers layered with whipped mascarpone clouds and cocoa dusting.",
    price: 11,
    category: "dessert",
    imageUrl: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGxghiawQX2y7Xqvyq82hWnUl5hkjZCr3Cmu27pbUGSpvayM8nTcGk7coV5WKAqGFlK31tELBkQEBlaf0wIdQoXnq8s8JpAUF7P_DC-cxc0D645ULmNIOXsnEElR_K2NWnzLPUw=w344-h448-p-k-no",
    popular: true
  },
  {
    id: "dessert-2",
    name: "Cannoli Siciliani",
    description: "Crispy hand-rolled cannoli pastry shells loaded with sweetened ricotta cheese and gourmet chocolate chip bits.",
    price: 9,
    category: "dessert",
    imageUrl: ""
  },
  {
    id: "dessert-3",
    name: "Pannacotta al Frutti di Bosco",
    description: "Traditional silky Madagascar vanilla bean custard finished with a bittersweet wild hand-picked berry reduction.",
    price: 10,
    category: "dessert",
    imageUrl: ""
  },
  {
    id: "dessert-4",
    name: "Crème Brûlée Classica",
    description: "Velvety baked vanilla bean custard with a perfectly crisp, fire-caramelized sugar shell, topped with wild season berries.",
    price: 11,
    category: "dessert",
    imageUrl: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFzP1nV28Qv3dig2BjWxw_dnb92KRhcGrAmI6YO3GE2YiRkFeS0vV7dSYOV6M366GYeSIZqPq__wWCCzZDmO5H_vTz4qhG0n4uwXhkHjyLEFXVTswisv7nCHfSmxmr9Vl6GexY=w344-h448-p-k-no",
    popular: true
  },
  {
    id: "dessert-5",
    name: "Torta al Cioccolato con Gelato",
    description: "Decadent warm Belgian dark chocolate fudge brownie paired perfectly with a generous scoop of artisanal Madagascar vanilla bean gelato.",
    price: 12,
    category: "dessert",
    imageUrl: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEZySqI10p0KDnJyZibK1gH7G5gJwoXqqnx35UwT8lL6aPyDQDcZPWLPAwe7Y6v1zUhuDGNyvv-3-nvNw7y5eafrpQee_BLtbp_Jlsa7PyXoSzqONJpfaaOZojrb4hzb8l2tPMURg=w344-h448-p-k-no",
    popular: true
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    author: "Rogerio A.",
    rating: 5,
    text: "We are so lucky to have this so close. The food is absolutely delicious in or takeout. The restaurant is great for intimate dates and close friend gatherings. The staff is super friendly and ready to take care of you. Definitely recommend it for either dining in or take out.",
    date: "2 weeks ago",
    avatarLetter: "R"
  },
  {
    id: "rev-2",
    author: "Sarah M.",
    rating: 5,
    text: "Me and my husband got the chicken Cesar, penne with butter and shrimp, NY steak special, seafood pasta with red sauce. Ten out of ten!!! We came on Valentine's Day and it was packed but everything was delicious, great! Worth the wait. Loved the ambiance and the staff was very kind. Will definitely be back.",
    date: "1 month ago",
    avatarLetter: "S"
  },
  {
    id: "rev-3",
    author: "Pamela C.",
    rating: 5,
    text: "Food is great! Probably some of the best Italian in Jersey City area. Ingredients tasted fresh and of quality. Dishes beautifully executed. The atmosphere was very nice also. Celebrated my mother’s birthday and the place was very accommodating. Highly recommend. Don’t miss this Gem!",
    date: "2 months ago",
    avatarLetter: "P"
  }
];

export const GALLERY_IMAGES = [
  {
    url: "https://lh3.googleusercontent.com/p/AF1QipMI-NIwVvrD6BPffkoKnew2wkkGSI1QVNjRPzPe=w1200",
    caption: "Cozy Newark Avenue Facade & Sidewalk Seating"
  },
  {
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFXsDJOnoV2Ud7P8-pU0IWGYzpJByoeKvcjeoCfwIVUiTZA8ugY4JkrPHOBw5wWZVZWRs6X6P_tR8BcxA_QBd2sDzyDf76fFkgEPiUCGOePOiXffXWx3criuRiX_7hfJdmcNgMK=w344-h448-p-k-no",
    caption: "Polpo alla Griglia (Charred Spanish Octopus)"
  },
  {
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEdFKkovxu-7Wc9xMsOnnAuy_TxM86-GT5yloRee8C-RXvlilVaszbbIEkSxi5KmruP7JW_YYTHDBsuKMlyo7VqxKifNdl5nFlzh2YyrRzSiyGHFLbPGDDdTyezDPQJI-NOA6ue=w344-h448-p-k-no",
    caption: "Calamari Fritti with Hot Cherry Peppers"
  },
  {
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGoaN1iV8-QAI9TXYGZg8MK07d7mNr0GYElbBmfoOsQIPfMRzB7_hQhnvxm8TvJJaxAHGaCuirFuMSclU8vEY77wofHGBzp4fvS6Hp8_jOCZiakmHp0PZ4A2jyllcObw13pNZl_TA=w344-h448-p-k-no",
    caption: "Pane all'Aglio d'Oro (Premium Baked Garlic Bread)"
  },
  {
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEaBY4S6r2kWgwd-SUrfiTfZ0Si-l6OPwRfdp1kcHAT-c0mk9yvwXSm55FjOwjQFumylzIo2pWvYZItkoEF31Cte1Z5YmnaKww2GeHDbU_xP-r99_DE5puTGUiTkMBkxXHtVBUr=w344-h448-p-k-no",
    caption: "Fettuccine ai Frutti di Mare (Seafood Pasta Specialty)"
  },
  {
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFJA8vcBqEd3iHpORe_vgLdA-qlHawzPwbtVsLa9q-4GKVx2C7oTO0tmynw0ysnSBDF8arSlNtwlf0ECmLkvMNrNFoH93RRakrky7peiZFGCREHe2EljQINA2SoTUh_dwyS99bJ=w344-h448-p-k-no",
    caption: "Linguine con Vongole (Tender Clams)"
  },
  {
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGxB86FE0oCJeH22UjUtnL5GoLQwDFKbUZa911PAjaT3PPqafPCThE-pAE0IHHLyE0rOSEh00oxO1odCdFKGjfY_3nP_KQcMVzTUlYlw1Vid0-KFj6j_-At49CD0VwmJhmWqalX=w344-h448-p-k-no",
    caption: "Costoletta di Vitello (Veal Chop Steak)"
  },
  {
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFKwdQEHO052ysXfuSln-UWYEoyMp7luPYLt_lMo8BlFYbD9bcBytLBKOtHI1owrJT1I3NDKDnQGy8utexNK2Jo1f2XTuSwp9EV4NbVdDgr-to1NoeLM_K86W-z1eLtZbSACK7b=w344-h448-p-k-no",
    caption: "Spaghetti con Polpette (House Meatballs)"
  },
  {
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFl-sv8fNWwU1ljSvytvEYs4ewxLOrftZjNPnXaqRfoHvBJn-3GbXsIk_fOqW_vWT7vhbfcz2civAQumaAu8AB7v9ii9iSd8B9ZnUwKqtOkh3JpEP9ET9bxpQv46a0_1cXbf5Bo0w=w344-h448-p-k-no",
    caption: "Milk-Braised Short Ribs (Costolette al Latte)"
  },
  {
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFC8VlScO0tz-SPvQGbFq_-6pq-clNbTsZRLQduIJtwy_CUB116vDjeN8E1WDtJou7VlIGIQIqIX1tS5Er27qUSzN8U3ZgbVKMEwdAARky1NY9MbBLYAqLnpdkHVKjCE2AFt3F3=w344-h448-p-k-no",
    caption: "Risotto di Mare (Saffron Seafood Risotto)"
  },
  {
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFzP1nV28Qv3dig2BjWxw_dnb92KRhcGrAmI6YO3GE2YiRkFeS0vV7dSYOV6M366GYeSIZqPq__wWCCzZDmO5H_vTz4qhG0n4uwXhkHjyLEFXVTswisv7nCHfSmxmr9Vl6GexY=w344-h448-p-k-no",
    caption: "Crème Brûlée Classica"
  },
  {
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEZySqI10p0KDnJyZibK1gH7G5gJwoXqqnx35UwT8lL6aPyDQDcZPWLPAwe7Y6v1zUhuDGNyvv-3-nvNw7y5eafrpQee_BLtbp_Jlsa7PyXoSzqONJpfaaOZojrb4hzb8l2tPMURg=w344-h448-p-k-no",
    caption: "Torta al Cioccolato con Gelato (Brownie & Ice Cream)"
  },
  {
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGxghiawQX2y7Xqvyq82hWnUl5hkjZCr3Cmu27pbUGSpvayM8nTcGk7coV5WKAqGFlK31tELBkQEBlaf0wIdQoXnq8s8JpAUF7P_DC-cxc0D645ULmNIOXsnEElR_K2NWnzLPUw=w344-h448-p-k-no",
    caption: "Tiramisu della Casa with Mascarpone Cloud"
  }
];

export const SEORestaurantSchema = {
  "@context": "https://schema.org",
  "@type": "ItalianRestaurant",
  "name": "Yubi's 78 Restaurant",
  "image": [
    "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFXsDJOnoV2Ud7P8-pU0IWGYzpJByoeKvcjeoCfwIVUiTZA8ugY4JkrPHOBw5wWZVZWRs6X6P_tR8BcxA_QBd2sDzyDf76fFkgEPiUCGOePOiXffXWx3criuRiX_7hfJdmcNgMK=w344-h448-p-k-no",
    "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEdFKkovxu-7Wc9xMsOnnAuy_TxM86-GT5yloRee8C-RXvlilVaszbbIEkSxi5KmruP7JW_YYTHDBsuKMlyo7VqxKifNdl5nFlzh2YyrRzSiyGHFLbPGDDdTyezDPQJI-NOA6ue=w344-h448-p-k-no",
    "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFJA8vcBqEd3iHpORe_vgLdA-qlHawzPwbtVsLa9q-4GKVx2C7oTO0tmynw0ysnSBDF8arSlNtwlf0ECmLkvMNrNFoH93RRakrky7peiZFGCREHe2EljQINA2SoTUh_dwyS99bJ=w344-h448-p-k-no",
    "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGxB86FE0oCJeH22UjUtnL5GoLQwDFKbUZa911PAjaT3PPqafPCThE-pAE0IHHLyE0rOSEh00oxO1odCdFKGjfY_3nP_KQcMVzTUlYlw1Vid0-KFj6j_-At49CD0VwmJhmWqalX=w344-h448-p-k-no"
  ],
  "@id": "https://www.yubis78.com/#restaurant",
  "url": "https://www.yubis78.com",
  "telephone": "+12013600467",
  "priceRange": "$$$",
  "menu": "https://www.yubis78.com/#menu",
  "servesCuisine": "Italian, Fine Dining",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "578 Newark Avenue",
    "addressLocality": "Jersey City",
    "addressRegion": "NJ",
    "postalCode": "07306",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 40.7321552,
    "longitude": -74.0568251
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Tuesday", "Wednesday", "Thursday"],
      "opens": "16:00",
      "closes": "22:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Friday", "Saturday"],
      "opens": "12:00",
      "closes": "23:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Sunday",
      "opens": "12:00",
      "closes": "21:00"
    }
  ],
  "starRating": {
    "@type": "Rating",
    "ratingValue": "4.8",
    "bestRating": "5"
  }
};
