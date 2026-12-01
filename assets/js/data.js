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
  // Curaçao
  { n: "Vista", c: "Willemstad (Curaçao)", k: "CW", s: 1 },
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
  skip:   { label: "Skip it",          color: "#5E5650" }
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
  thehague: { name: "The Hague", sub: "Guide in the making", country: "NL", soon: true, intro: [], spots: [] },
  curacao:  { name: "Curaçao", sub: "Guide in the making", country: "CW", soon: true, intro: [], spots: [] }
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
