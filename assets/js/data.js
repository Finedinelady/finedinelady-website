/* Finedinelady — content data. Edit here; every page reads from this file. */
window.FDL = window.FDL || {};

/* Michelin list — stars as at the time of Shelley's visit.
   Add a review link later with: review: "https://www.instagram.com/p/..." */
FDL.restaurants = [
  // Netherlands
  { n: "De Librije", c: "Zwolle", k: "NL", s: 3, green: true },
  { n: "Azurite", c: "Delft", k: "NL", s: 2 },
  { n: "Aan de Poel", c: "Amstelveen", k: "NL", s: 2 },
  { n: "Bolenius", c: "Amsterdam", k: "NL", s: 2, green: true },
  { n: "Ciel Bleu", c: "Amsterdam", k: "NL", s: 2 },
  { n: "De Groene Lantaarn", c: "Staphorst", k: "NL", s: 2 },
  { n: "FG", c: "Rotterdam", k: "NL", s: 2 },
  { n: "Fred", c: "Rotterdam", k: "NL", s: 2 },
  { n: "Inter Scaldes", c: "Kruiningen", k: "NL", s: 2 },
  { n: "Lindehof", c: "Nuenen", k: "NL", s: 2 },
  { n: "Parkheuvel", c: "Rotterdam", k: "NL", s: 2 },
  { n: "Spectrum", c: "Amsterdam", k: "NL", s: 2 },
  { n: "De Treeswijkhoeve", c: "Waalre", k: "NL", s: 2 },
  { n: "'t Nonnetje", c: "Harderwijk", k: "NL", s: 2 },
  { n: "Vinkeles", c: "Amsterdam", k: "NL", s: 2 },
  { n: "212", c: "Amsterdam", k: "NL", s: 2 },
  { n: "Aan de Zweth", c: "Schipluiden", k: "NL", s: 1 },
  { n: "Amerone", c: "Rotterdam", k: "NL", s: 1 },
  { n: "Basiliek", c: "Harderwijk", k: "NL", s: 1 },
  { n: "Bougainville", c: "Amsterdam", k: "NL", s: 1 },
  { n: "Calla's", c: "The Hague", k: "NL", s: 1 },
  { n: "Central Park", c: "Voorburg", k: "NL", s: 1 },
  { n: "Codium", c: "Goes", k: "NL", s: 1 },
  { n: "De Burgemeester", c: "Linschoten", k: "NL", s: 1 },
  { n: "De Gieser Wildeman", c: "Noordeloos", k: "NL", s: 1 },
  { n: "De Kromme Dissel", c: "Heelsum", k: "NL", s: 1 },
  { n: "De Nederlanden", c: "Vreeland", k: "NL", s: 1 },
  { n: "De Moerbei", c: "Warmond", k: "NL", s: 1 },
  { n: "Fitzgerald", c: "Rotterdam", k: "NL", s: 1 },
  { n: "Joelia", c: "Rotterdam", k: "NL", s: 1 },
  { n: "Latour", c: "Noordwijk aan Zee", k: "NL", s: 1 },
  { n: "La Provence", c: "Driebergen", k: "NL", s: 1 },
  { n: "Me Liefste", c: "Wolphaartsdijk", k: "NL", s: 1 },
  { n: "Maeve", c: "Utrecht", k: "NL", s: 1, green: true },
  { n: "Noble Kitchen", c: "Cromvoirt", k: "NL", s: 1 },
  { n: "Novaela", c: "Delft", k: "NL", s: 1 },
  { n: "Perceel", c: "Capelle aan den IJssel", k: "NL", s: 1 },
  { n: "Rijks", c: "Amsterdam", k: "NL", s: 1 },
  { n: "Ron Gastrobar", c: "Amsterdam", k: "NL", s: 1 },
  { n: "The Duchess", c: "Amsterdam", k: "NL", s: 1 },
  { n: "'t Amsterdammertje", c: "Loenen aan de Vecht", k: "NL", s: 1 },
  { n: "'t Ganzenest", c: "Rijswijk", k: "NL", s: 1 },
  { n: "Triptyque", c: "Wateringen", k: "NL", s: 1 },
  { n: "The Millén", c: "Rotterdam", k: "NL", s: 1 },
  { n: "Vigor", c: "Vught", k: "NL", s: 1 },
  { n: "Vista", c: "Willemstad", k: "NL", s: 1 },
  { n: "Wolfslaar", c: "Breda", k: "NL", s: 1 },
  { n: "Wiesen", c: "Eindhoven", k: "NL", s: 1 },
  { n: "Zeezout", c: "Rotterdam", k: "NL", s: 1 },
  { n: "Zout & Citroen", c: "Oosterhout", k: "NL", s: 1 },
  { n: "1857", c: "Roosendaal", k: "NL", s: 1 },
  // Belgium
  { n: "Arden", c: "Villers-sur-Lesse", k: "BE", s: 1 },
  { n: "Le Pristine", c: "Antwerp", k: "BE", s: 1 },
  { n: "The Butcher's Son", c: "Antwerp", k: "BE", s: 1 },
  { n: "Fine Fleur", c: "Antwerp", k: "BE", s: 1 },
  { n: "Sensum", c: "Ghent", k: "BE", s: 1 },
  { n: "Publiek", c: "Ghent", k: "BE", s: 1 },
  // England
  { n: "Sketch", c: "London", k: "UK", s: 3 },
  { n: "Dorian", c: "London", k: "UK", s: 1 },
  // France
  { n: "Le Chabichou by Stéphane Buron", c: "Courchevel", k: "FR", s: 2 },
  { n: "Le Chiberta", c: "Paris", k: "FR", s: 1 },
  { n: "Colette", c: "Saint-Tropez", k: "FR", s: 1 },
  // Germany
  { n: "Bianc", c: "Hamburg", k: "DE", s: 2 },
  { n: "Lakeside", c: "Hamburg", k: "DE", s: 2 },
  { n: "La Société", c: "Cologne", k: "DE", s: 1 },
  { n: "Taku", c: "Cologne", k: "DE", s: 1 },
  // Italy
  { n: "St. George", c: "Taormina", k: "IT", s: 2 },
  { n: "Oseleta", c: "Cavaion Veronese", k: "IT", s: 1 },
  { n: "La Capinera", c: "Taormina", k: "IT", s: 1 },
  { n: "Vineria Modì", c: "Taormina", k: "IT", s: 1 },
  // Poland
  { n: "Bottiglieria 1881", c: "Krakow", k: "PL", s: 2 },
  // Portugal
  { n: "Blind", c: "Porto", k: "PT", s: 1 },
  // Spain
  { n: "Azurmendi", c: "Larrabetzu", k: "ES", s: 3, green: true },
  { n: "Arzak", c: "San Sebastián", k: "ES", s: 3 },
  { n: "Ramón Freixa", c: "Madrid", k: "ES", s: 2 },
  { n: "Mugaritz", c: "Errenteria", k: "ES", s: 2 },
  { n: "Alameda", c: "Hondarribia", k: "ES", s: 1 },
  { n: "Mina", c: "Bilbao", k: "ES", s: 1 },
  { n: "Es Tragón", c: "Ibiza", k: "ES", s: 1 },
  { n: "Lienzo", c: "Valencia", k: "ES", s: 1 },
  // Switzerland
  { n: "Tsé Fung", c: "Geneva", k: "CH", s: 1 }
];

FDL.countries = {
  NL: "The Netherlands", BE: "Belgium", UK: "England", FR: "France", DE: "Germany",
  IT: "Italy", PL: "Poland", PT: "Portugal", ES: "Spain", CH: "Switzerland", CW: "Curaçao"
};

/* Food guides. lat/lng are real coordinates; the map places the pins itself. */
FDL.categories = {
  fine:   { label: "Fine dining",      color: "#7A2232" },
  lunch:  { label: "Italian & lunch",  color: "#A2482A" },
  sweet:  { label: "Coffee & sweets",  color: "#8A6A32" },
  drinks: { label: "Drinks",           color: "#4B2B52" },
  skip:   { label: "Skip it",          color: "#5E5650" },
  stay:   { label: "Where to stay",    color: "#2F4858" }
};

FDL.guides = {
  delft: {
    name: "Delft",
    sub: "My hometown, my rules and my favourite tables",
    country: "NL",
    intro: [
      "Most guides I write start with “I’ve been there a few times.” This one is different: Delft is home. I’ve cycled past every canal, queued at every bakery on a Saturday morning, and learned the hard way which terraces on the Markt are for the view and which are for the food. (Rarely both.)",
      "Visitors come for Vermeer, Delft Blue and a photo in front of the old town hall or the Oude Jan, which leans as crooked as can be, and often end up with a mediocre tosti on the square before catching the train back to Amsterdam. That’s a missed opportunity. Behind the picture-postcard façades, Delft has a surprisingly lively food scene, shaped by students who want good food on a budget, locals who are hard to impress, and a few chefs who chose this little city over the big ones.",
      "In this guide I’ll share my honest picks: the café where I take friends, the restaurant I book for special occasions, the best spots for borrel by the water, and the places I quietly cycle past. Welcome to my city. Let me show you where I eat."
    ],
    spots: [
      {"cat": "fine", "name": "Azurite", "addr": "Houttuinen 2, Delft", "lat": 52.0088627, "lng": 4.3554642, "text": "I called it before the ceremony, and Michelin agreed: two stars, and so far the best restaurant I’ve visited in the Netherlands. Mario Ridder serves everything on Delft Blue crockery, a lovely nod to the city. It’s an evening rather than a dinner: you start at the bar, move to your table, and finish in the whisky room with a whisky-based cocktail. Book well ahead, dress up, and clear your calendar for the next morning.", "stars": 2, "photo": "delft/azurite.jpg"},
      {"cat": "fine", "name": "Novaela", "addr": "Bagijnhof 118, Delft", "lat": 52.014007, "lng": 4.353549, "text": "Hidden away in the historic Bagijnhof, chef Daniel Duijster Gomero cooks creative food with a subtle Peruvian accent: spice, heat and bright acidity on top-quality ingredients. Get a table under the glass roof, which opens on warm evenings, so you can watch the open kitchen at work. The staff are just as impressive as the plates, warm and sharp without ever being stiff. A wonderful evening, I promise.", "stars": 1, "photo": "delft/novaela.jpg"},
      {"cat": "fine", "name": "Lalou", "addr": "Spoorsingel 24, Delft", "lat": 52.0104527, "lng": 4.354057, "text": "Azurite’s little brother, from the same owner, and it just won the Gouden Pollepel. Think leather ceilings, chandeliers and a wine list of more than 700 labels, with French brasserie dishes done properly. You get fine dining DNA at a much friendlier price. This is where I’d send anyone who wants a taste of the Azurite family without the two-star bill.", "photo": "delft/lalou.jpg"},
      {"cat": "fine", "name": "Kruydt", "addr": "Paardenmarkt 1, Delft", "lat": 52.0167271, "lng": 4.3594141, "text": "Set in a former artillery depot, which might explain the volume level. It can get noisy, but every tasting menu I’ve had here has been very good. Stylish, relaxed and reliably good. Ask for a quieter corner if you’re planning a romantic dinner.", "photo": "delft/kruydt.jpg"},
      {"cat": "fine", "name": "De Centrale", "addr": "Voldersgracht 2, Delft (in the Koornbeurs)", "lat": 52.011802, "lng": 4.3576962, "text": "Do you dare not to know? At De Centrale you choose 4, 5 or 6 courses, and the chef decides the rest. Mention your allergies or anything you really can’t stand and they’ll adapt it. The rest is a surprise. It’s always busy, and for good reason. Book ahead and let go of control for one evening.", "photo": "delft/de-centrale.jpg"},
      {"cat": "lunch", "name": "San Marco", "addr": "Brabantse Turfmarkt 23, Delft", "lat": 52.0094505, "lng": 4.3609199, "text": "The best Italian in Delft. Italians in the kitchen and Italians at the tables, which tells you enough. Reservations are a must, because there’s always a queue. Start with the funghi al gorgonzola or the pagnotta 4 formaggi (share it, it’s a lot). Every main is good, so I change mine every time. Finish with an affogato al caffè and take some cannoli home.", "photo": "delft/san-marco.jpg"},
      {"cat": "lunch", "name": "Bar Sil", "addr": "Beestenmarkt 5, Delft", "lat": 52.0112692, "lng": 4.3621082, "text": "The best lunch in town, so skip the rest. Bar Sil’s panuozzi are the reason: Neapolitan pizza dough baked into a sandwich, crisp outside and soft inside. My favorites are the Mortadella, the Rosso and the Porchetta e Gorgonzola. Sit on the Beestenmarkt terrace when the sun’s out and you’ll forget you’re in South Holland.", "photo": "delft/bar-sil.jpg"},
      {"cat": "sweet", "name": "Neef Rob", "addr": "Choorstraat 34, Delft", "lat": 52.0131622, "lng": 4.3580605, "text": "The best coffee in town, and that’s not just my opinion: Neef Rob has been voted best coffee bar in Delft and South Holland more than once. Rob is passionate about his beans and his tea, so ask him for a recommendation and take some home.", "photo": "delft/neef-rob.jpg"},
      {"cat": "sweet", "name": "Kobus Kuch", "addr": "Beestenmarkt 1, Delft", "lat": 52.011368, "lng": 4.362001, "text": "A Delft institution since 1988, famous for its apple pie. They bake about 25 a day, at 12 slices each. That’s 300 slices daily, and they still sell out. My insider tip: the chocolate truffles are even better. Big, fat and €3.25 each, and worth every cent. They even opened a tiny shop next door where one lady bakes nothing but apple pies all day.", "logo": true, "photo": "delft/kobus-kuch.jpg"},
      {"cat": "sweet", "name": "Chocolaterie & Gelaterie De Lelie", "addr": "Voorstraat 10, Delft (also at Gasthuislaan 54)", "lat": 52.0130556, "lng": 4.3566667, "text": "In summer the queues are endless, and for good reason. The ice cream is excellent, and they make their own chocolate by hand, so take some home. Pro tip for dog owners: they sell dog ice cream too. My Harvey is a big fan.", "photo": "delft/chocolaterie-gelaterie-de-lelie.jpg"},
      {"cat": "sweet", "name": "Chocolaterie & Gelaterie De Lelie", "addr": "Gasthuislaan 54, Delft (also at Voorstraat 10)", "lat": 52.0097408, "lng": 4.3633714, "text": "In summer the queues are endless, and for good reason. The ice cream is excellent, and they make their own chocolate by hand, so take some home. Pro tip for dog owners: they sell dog ice cream too. My Harvey is a big fan.", "photo": "delft/chocolaterie-gelaterie-de-lelie.jpg"},
      {"cat": "sweet", "name": "Bombina", "addr": "Temporary location: Hippolytusbuurt 29A, Delft", "lat": 52.0122, "lng": 4.3577, "text": "Bombina’s original shop burned down, so for now they’re baking in a smaller space until the corner location reopens. They’re still famous for the prettiest pastries in town and proper French croissants. They’re pricey, and worth it.", "photo": "delft/bombina.jpg"},
      {"cat": "sweet", "name": "Stadsbakkerij De Diamanten Ring", "addr": "Choorstraat 9, Delft", "lat": 52.0127822, "lng": 4.3575589, "text": "Bread with a past. In the 16th century this building was an inn, and in 1584 Balthasar Gerards spent the night here before he shot William of Orange in the Prinsenhof. The name over the door has stayed the same since 1796. Pick up something fresh and eat it on your way along the canals. The history is free.", "logo": true, "photo": "delft/stadsbakkerij-de-diamanten-ring.jpg"},
      {"cat": "drinks", "name": "Biercafé Doerak", "addr": "Vrouwjuttenland 17, Delft", "lat": 52.012986, "lng": 4.359714, "text": "Always busy, always good. There are 12 beers on tap (7 of them rotating) and about 170 by the bottle. Not sure what to pick? Order the tasting board with five tap beers. Tell them what you don’t like, such as dark beers or witbier, and they’ll choose for you. There are board games too, so a “quick drink” can easily turn into an evening.", "photo": "delft/biercafe-doerak.jpg"},
      {"cat": "skip", "name": "Athena’s Olive", "addr": "Burgwal 14, Delft", "lat": 52.0111208, "lng": 4.3607701, "text": "Hospitality starts with the host, and on my evening visits the atmosphere and the welcome didn’t feel right. There’s plenty of better Greek and Mediterranean food nearby."},
      {"cat": "skip", "name": "Restaurants on the Markt", "addr": "Markt, Delft", "lat": 52.01165, "lng": 4.35905, "text": "The view is beautiful and the food mostly isn’t. Have a drink with that view, then go a few streets further to eat.", "area": true}
      /* Add a place: copy one line, change the details. lat/lng: right-click the spot in Google Maps and copy the numbers. */
    ]
  },
  thehague: { name: "The Hague", sub: "Palaces, a bank vault and my favourite tables", country: "NL", intro: [
    "The Hague is the posh neighbour just down the tram line from my own Delft: all palaces, embassies and men in good suits, with the sea at the end of the tram line in case anyone needs to cool off. It calls itself a city, but it carries itself like a small, very well-dressed country capital, which, officially, is exactly what it is.",
    "That grandeur isn’t just for show. The King still resides at Noordeinde Palace, and a few streets over, a former bank vault now pours cocktails instead of guarding gold bars, which tells you everything about how The Hague likes to wear its history: polished, a little tongue-in-cheek, never dusty. Scratch the surface of all that formality and you’ll find a dining scene that’s quietly confident rather than shouty, built by people who don’t need to prove anything to Amsterdam.",
    "So here are my honest picks for The Hague: where I send people for a proper dinner, where I take my afternoons off for a high tea fit for a baron, and where a vault door now guards something far more useful than gold."
  ], spots: [
    {"cat": "fine", "name": "Elea", "addr": "Noordeinde 142, Den Haag", "lat": 52.0833, "lng": 4.3043, "text": "At Elea, Greece doesn’t shout. It whispers, through warm natural tones, olive trees and a room that feels like a late summer evening on the Peloponnese. Chef Takis Panagakis takes the classics he grew up with and gives them a polished Mediterranean twist. Nostalgia, but make it fine dining."},
    {"cat": "fine", "name": "Glaswerk", "addr": "Fokkerkade 14, 2516 CC Den Haag", "lat": 52.0680, "lng": 4.3280, "text": "Somewhat on the outer edge of The Hague, on a quiet stretch of the Binckhorst tucked beside the river Trekvliet, lies Glaswerk: a converted brick warehouse where you dine under a glass roof canopy, with vines overhead and candlelight on white linen. The kind of place that makes you slow down without being asked. A thoughtfully put-together wine list next to a menu of real consistency. Visit after visit, Glaswerk delivers."},
    {"cat": "fine", "name": "Kookstudio Eric Jan Franssen", "addr": "Javastraat 44, 2585 AP Den Haag", "lat": 52.0875, "lng": 4.3155, "text": "Fancy skipping the restaurant for once and cooking with luxury ingredients yourself? Then head to Eric Jan Franssen’s cooking studio in The Hague. Eric Jan has an infectious laugh, is great company, and knows fine dining inside out. Do book well ahead, because he’s always busy, and note that groups start at 8 people. What you get in return is a fantastic evening. I can’t recommend anything better than a night at this studio. Just do it.", "photo": "denhaag/kookstudio.jpg"},
    {"cat": "sweet", "name": "Hotel Des Indes — High Tea", "addr": "Lange Voorhout 54-56, Den Haag", "lat": 52.08396, "lng": 4.31324, "text": "Walk in from the leafy Lange Voorhout for a high tea and you’re in what used to be the carriage entrance of a 19th-century city palace: marble columns, glittering chandeliers and wide stately staircases all around you. The high tea is served daily in the Lounge, under the Rotunda where Baron van Brienen once greeted his arriving guests in 1858. It comes in three courses, savoury first and sweet after, each one a signature creation from the chef and pâtissier, and it all starts with a festive aperitif. The Michelin Guide still calls it The Hague’s grand dame, and I’m not going to argue: grandeur, history and a perfectly brewed cup of tea, all in one. Pinkies up.", "photo": "denhaag/hotel-des-indes.jpg"},
    {"cat": "drinks", "name": "Rootz", "addr": "Grote Marktstraat 14, Den Haag", "lat": 52.0788, "lng": 4.3135, "text": "This cosy specialty beer café in The Hague has 30 beers on tap and over 250 by the bottle. Can’t choose? Order a beer flight. There are burgers and grill dishes, but I always go for the cheese fondue: bubbling cheese, a cold beer and good company, simple luxury at its best. Add live music and a brilliantly relaxed atmosphere, and one drink easily turns into three. No tweezers and foams here, no fuss, just a great evening out.", "photo": "denhaag/rootz.jpg"},
    {"cat": "sweet", "name": "Bartine Bakery", "addr": "Piet Heinstraat 72, Den Haag", "lat": 52.0865, "lng": 4.2980, "text": "Bartine Bakery was born out of lockdown. I remember the first lockdown, when only the essential places were open and Bartine set up outside, selling fresh bread and pastry straight from the street. It was such a success that they opened a second location in Zeeheldenkwartier. Open seven days a week from 8:00 to 16:00, it’s a treat every time I go: fresh bread, pastries, specials like focaccia or sandwiches. Be early too, because the good stuff sells out fast.", "photo": "denhaag/bartine-bakery.jpg"},
    {"cat": "drinks", "name": "DuckRabbit Coffee Brewers", "addr": "Molenstraat 63, Den Haag", "lat": 52.0796, "lng": 4.3133, "text": "A small place with a calming interior and soft lighting, where owner and barista Wesley prepares an excellent cup of coffee for you. They serve a rotation of specialty coffee, with a selection of pastries and croissants on the side, and sell most of the beans they’re currently pouring, plus a few coffee accessories to take home.", "photo": "denhaag/duckrabbit-coffee.jpg"},
    {"cat": "stay", "name": "Hotel Indigo — The Gold Bar", "addr": "Noordeinde 33, Den Haag", "lat": 52.08087, "lng": 4.30766, "text": "Want to sleep opposite the King? Hotel Indigo sits right across from Royal Palace Noordeinde. This four-star boutique hotel is housed in the former Nederlandsche Bank building from 1883, and its 63 rooms are full of bold colours, geometric prints and clever nods to the building’s banking past — even the minibar is hidden in a vintage blue safe, with a vault wheel to open it. Cash in on that. The real treasure is downstairs: The Gold Bar, a 1920s-style speakeasy inside the old bank vault. Red velvet, gold accents and a gigantic original vault door make it feel like Prohibition never ended. The vault was once built to hold the country’s gold reserves, more than 7,000 gold bars. Today it holds something just as precious: really good cocktails.", "photo": "denhaag/hotel-indigo-gold-bar.jpg"}
    /* Add a place: copy one line, change the details. lat/lng: right-click the spot in Google Maps and copy the numbers. */
  ] },
  curacao:  { name: "Curaçao", sub: "Where Dutch meets Caribbean", country: "CW", intro: [
    "I’ve been a numerous times at one of our beautiful Dutch islands and it keeps pulling me back. The atmosphere, the locals, the gabled pastel houses of Willemstad that look like Amsterdam after a few weeks in the sun, you can pay your bill in Dutch guilders and there’s a Gouda in every supermarket.",
    "After several visits I’ve stopped being a tourist there and become something closer to a regular: I know which beach bar makes a decent cocktail and which “fresh catch” came out of a freezer. But if you look closer, the food tells a much bigger story. African, Dutch, Spanish, Portuguese-Jewish, South American and Caribbean influences have all landed in the same pot. That’s how you end up with keshi yena, a hollowed-out Edam wheel stuffed with spiced meat. It’s the most Curaçao dish there is.",
    "The dining scene runs from barefoot fish shacks to properly ambitious kitchens, and quality varies a lot. A sea view doesn’t guarantee a good plate, and some of the best meals on the island come out of a truck at midnight. In this guide I’ll share my best tips and my worst experiences: where I’d book again tomorrow, where I’d send my own family, and where I’d politely pass. I’ll also tell you what to order, so you don’t need four visits to work it out. Bon bini. Let’s eat."
  ], spots: [
    {"cat": "drinks", "name": "Saint Tropez Ocean Club", "addr": "Pietermaai 152, Willemstad", "lat": 12.101667, "lng": -68.926201, "text": "Probably the most Instagrammable spot on the island: white buildings, an infinity pool that seems to run into the sea, and purple lounge cushions. The name suggests the French Riviera, but it feels more like a Greek island, and I’m not complaining. Come for a cocktail by day and stay for the music at night — Friday evenings get especially lively, with locals and visitors mixing at the bar."},
    {"cat": "drinks", "name": "Karakter", "addr": "Coral Estate, Rif St. Marie, Willibrordus", "lat": 12.213041, "lng": -69.052006, "text": "It’s a 35–40 minute drive from Willemstad and worth every kilometre. Karakter started as a simple beach bar and grew into a full beach restaurant without losing its laid-back feel. The service is warm, the drinks are good, and the Wi-Fi works if you really have to. For divers like me, the reef starts right off the beach. Bring your ID, because Coral Estate has a security gate."},
    {"cat": "sweet", "name": "Van Gogh Specialty Coffee & City Roastery", "addr": "Pietermaai 25, Willemstad", "lat": 12.103271, "lng": -68.930432, "text": "For me, this is the best coffee on Curaçao. They roast their own beans in a beautifully restored monument in Pietermaai. In a hurry? Order at the drive-thru, which is a vintage Citroën HY van. They also serve breakfast, lunch and pastries, so take your time if you can — and pick up a bag of beans to take home, too."},
    {"cat": "sweet", "name": "Number Ten", "addr": "Santa Rosaweg 10, Willemstad (Landhuis Bloemhof)", "lat": 12.120502, "lng": -68.900120, "text": "This breakfast and lunch café sits in a restored landhuis surrounded by lush green gardens, and it’s very photogenic. It’s my top pick for an all-day breakfast: grab a table on the back patio and take your time over your cappuccino. Note that it’s open on weekdays only."},
    {"cat": "sweet", "name": "Bliss the Berry", "addr": "Mambo Beach Boulevard (upper floor), Willemstad", "lat": 12.087354, "lng": -68.899188, "text": "Colourful açaí bowls come in heart-shaped dishes, every cappuccino gets proper latte art, and there’s a long list of fresh, healthy smoothies. The boho interior is lovely, but the best seats are on the terrace, which overlooks the palms and the sea. It’s the healthiest start you’ll get on a beach day, so save the fries for later."},
    {"cat": "sweet", "name": "La Reina", "addr": "Kaya Wilson Godett 86, Pietermaai, Willemstad", "lat": 12.102249, "lng": -68.926982, "text": "Part coffee bar, part lifestyle boutique, and now a full restaurant by the water. Come for a special latte and a slice of cake from the display case, then leave with something for your home that you didn’t plan to buy. You’ve been warned."},
    {"cat": "lunch", "name": "De Heeren @ Sea", "addr": "Pietermaai 104, Willemstad", "lat": 12.101819, "lng": -68.926505, "text": "For days when you want something familiar. For Dutch readers: the menu is basically Loetje in the Caribbean, with themed nights like Viva la Pasta and mussel day on Thursdays. There are two locations — the original at Zuikertuintje Mall, and De Heeren @ Sea in Pietermaai, which puts your feet in the sand with a view of the sea. If you have to pick one, choose the second."},
    {"cat": "lunch", "name": "Caleo Crudos y Parrilla", "addr": "IJzerstraat 56, Kura Hulanda Village, Willemstad", "lat": 12.108622, "lng": -68.935738, "text": "The menu is all about contrasts: raw dishes on one side, a wood-fired grill on the other, with Latin American influences throughout. Everything is made for sharing, so bring people you don’t mind passing plates to. The terrace sits in the middle of historic Kura Hulanda Village and is beautiful on a warm evening. Book ahead for weekends."},
    {"cat": "lunch", "name": "Komedor Krioyo at Landhuis Dokterstuin", "addr": "Weg naar Westpunt z/n, Barber (Bandabou)", "lat": 12.276689, "lng": -69.071931, "text": "This is the real thing. Local krioyo food is served on a covered open-air terrace in the garden of a historic plantation house, where much of the original interior is still intact. You’ll find hearty home cooking and homemade lemonades at honest prices. It’s the perfect stop after a morning on the western beaches — locals love it, so on weekends arrive early or come hungry and patient."},
    {"cat": "lunch", "name": "Rozendaels", "addr": "Penstraat 35, Pietermaai, Willemstad", "lat": 12.101587, "lng": -68.923007, "text": "A romantic open-air bistro with excellent value for money. The menu leans local, cooked with fresh island ingredients, and the stoba — a slow-cooked stew of meat, vegetables and herbs — is the dish to order. It’s an explosion of flavour. This is where I’d take someone for their first real taste of Curaçao."},
    {"cat": "fine", "name": "Brass Boer Curaçao", "addr": "Blue Bay Curaçao Golf & Beach Resort, Sint Michiel", "lat": 12.133495, "lng": -68.984627, "text": "This is the Caribbean outpost of the late Jonnie Boer and Thérèse Boer, the couple behind De Librije in Zwolle, still the only three-star restaurant in the Netherlands. It sits right on the beach at Blue Bay, where you can have dinner as the sun goes down, with Caribbean influences and a few De Librije signature dishes. It’s the full Brass experience, about 7,800 km from Zwolle."},
    {"cat": "fine", "name": "MosaCaña Bar & Kitchen", "addr": "Penstraat 41, Willemstad", "lat": 12.101366, "lng": -68.922666, "text": "I’ve never had a bad meal here, and that’s after several visits. Share as much as you can: oysters, ceviche, burrata, soft-shell crab tacos and octopus tacos. Every one is fresh, full of flavour and beautifully plated. Don’t skip the cocktails either — their mezcal-banana-pineapple-cinnamon creation is one of the best I’ve ever had. Fair warning: it gets warm under the canopy, so dress light, and book ahead because it fills up fast."},
    {"cat": "fine", "name": "The Wine Cellar", "addr": "Concordiastraat z/n, Willemstad", "lat": 12.103657, "lng": -68.924624, "text": "For nearly 50 years this family-run restaurant has served classic French cuisine alongside one of the most extensive wine lists on the island. I came for perfect French food with foie gras pâté on the menu, and it delivered. It’s elegant, air-conditioned (a blessing in itself) and very old-school in the best sense."},
    {"cat": "fine", "name": "Quatre Vins", "addr": "Santa Rosaweg 80, Willemstad", "lat": 12.124889, "lng": -68.887971, "text": "This restaurant and wine cellar has a strong French and Italian selection. Order the golden corvina ceviche and the escargots. For dessert, it has to be the omelette sibérienne. My tip: ask for a tour of the wine cellar."},
    {"cat": "fine", "name": "The Lemon Tree Curaçao", "addr": "Kaya Wilson “Papa” Godett 88-92, Pietermaai, Willemstad", "lat": 12.102211, "lng": -68.926759, "text": "This came from Deventer to Pietermaai, in a striking space designed by Piet Boon. At sunset it becomes adults-only for the evening, with a five-course chef’s menu built around local produce from the island’s farms and hofi’s (gardens), plus well-matched wines. At around $150 per person it’s firmly upscale for the island, so expect mostly tourists and Dutch guests — worth it for a special evening."}
    /* Add a place: copy one line, change the details. lat/lng: right-click the spot in Google Maps and copy the numbers. */
  ] }
};

/* City coordinates for the 3D globe (lat, lng). Add a line when you add a new city. */
FDL.cities = {
  "Zwolle": [52.512, 6.094], "Amstelveen": [52.30, 4.86], "Amsterdam": [52.37, 4.90], "Staphorst": [52.645, 6.21],
  "Rotterdam": [51.92, 4.48], "Kruiningen": [51.447, 4.03], "Nuenen": [51.47, 5.55], "Waalre": [51.387, 5.445],
  "Harderwijk": [52.35, 5.62], "Schipluiden": [51.976, 4.315], "The Hague": [52.08, 4.30], "Voorburg": [52.07, 4.36],
  "Goes": [51.50, 3.89], "Linschoten": [52.06, 4.91], "Noordeloos": [51.90, 4.94], "Heelsum": [51.98, 5.75],
  "Vreeland": [52.23, 5.03], "Warmond": [52.20, 4.50], "Noordwijk aan Zee": [52.24, 4.43], "Driebergen": [52.05, 5.28],
  "Wolphaartsdijk": [51.54, 3.82], "Utrecht": [52.09, 5.12], "Cromvoirt": [51.66, 5.23], "Delft": [52.01, 4.36],
  "Capelle aan den IJssel": [51.93, 4.58], "Loenen aan de Vecht": [52.21, 5.02], "Rijswijk": [52.04, 4.32],
  "Wateringen": [52.02, 4.27], "Vught": [51.65, 5.29], "Willemstad": [51.69, 4.44], "Breda": [51.59, 4.78],
  "Eindhoven": [51.44, 5.48], "Oosterhout": [51.64, 4.86], "Roosendaal": [51.53, 4.46],
  "Villers-sur-Lesse": [50.15, 5.11], "Antwerp": [51.22, 4.40], "Ghent": [51.05, 3.72], "London": [51.51, -0.13],
  "Courchevel": [45.41, 6.63], "Paris": [48.86, 2.35], "Saint-Tropez": [43.27, 6.64], "Hamburg": [53.55, 9.99],
  "Cologne": [50.94, 6.96], "Taormina": [37.85, 15.29], "Cavaion Veronese": [45.54, 10.77], "Porto": [41.15, -8.61],
  "Larrabetzu": [43.26, -2.80], "San Sebastián": [43.32, -1.98], "Madrid": [40.42, -3.70], "Errenteria": [43.31, -1.90],
  "Hondarribia": [43.37, -1.79], "Bilbao": [43.26, -2.93], "Ibiza": [38.91, 1.43], "Valencia": [39.47, -0.38],
  "Geneva": [46.20, 6.14], "Krakow": [50.06, 19.94]
};
