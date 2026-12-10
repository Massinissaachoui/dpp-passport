// src/seed/data/product.js
//
// Un produit = un TYPE de pack (un modèle), pas une unité physique.
// Les passeports référencent ces types par leur champ « reference ».
// Huit packs Tesla, tous de générations et de formats de cellule différents :
// 18650, 21700, 4680 et prismatique LFP, de 339 V à 800 V.
//
// Les caractéristiques ci-dessous (capacités brute et utile, tension nominale,
// configuration cellulaire, nombre de cellules, garanties) proviennent de
// sources publiques : manuels Tesla, ev-database.org, batterydesign.net,
// démontages Munro. Les valeurs réglementaires portées par les PASSEPORTS
// (concentrations de substances, empreinte carbone, contenu recyclé, rendement
// aller-retour, nombre de cycles) sont en revanche MODÉLISÉES : aucun
// constructeur ne les publie aujourd'hui, et c'est précisément l'écart que le
// règlement (UE) 2023/1542 vient combler.

export const productsData = [
  {
    name: 'Batterie de traction Tesla Model Y Grande Autonomie Intégrale',
    brand: 'Tesla',
    category: 'EV Battery',
    model: 'Model Y Long Range AWD',
    year: 2023,
    reference: 'TSLA-MY-LR-AWD-82',
    description: 'Pack de 82 kWh bruts (75 kWh utiles), cathode NCA, 4 416 cellules cylindriques 21700 Panasonic en 96s46p réparties en quatre modules, tension nominale 360 V, refroidissement liquide au glycol. Recharge rapide jusqu\'à 250 kW. Garantie : 70 % de capacité minimum à 8 ans ou 192 000 km.',
  },
  {
    name: 'Batterie de traction Tesla Model Y Grande Autonomie Propulsion',
    brand: 'Tesla',
    category: 'EV Battery',
    model: 'Model Y Long Range RWD',
    year: 2025,
    reference: 'TSLA-MY-LR-RWD-82',
    description: 'Pack de 82 kWh bruts (79 kWh utiles) en architecture cellule-vers-pack, cathode NMC, configuration 96s46p, tension nominale 357 V, architecture 400 V. Recharge rapide jusqu\'à 250 kW.',
  },
  {
    name: 'Batterie de traction Tesla Model Y Propulsion',
    brand: 'Tesla',
    category: 'EV Battery',
    model: 'Model Y RWD',
    year: 2023,
    reference: 'TSLA-MY-RWD-60',
    description: 'Pack CATL LFP de 60 kWh bruts (57 kWh utiles), variante Y6LR, cathode LFP sans cobalt ni nickel, cellules prismatiques en 108s1p, tension nominale 340 V, architecture 400 V.',
  },
  {
    name: 'Batterie de traction Tesla Model 3 Propulsion',
    brand: 'Tesla',
    category: 'EV Battery',
    model: 'Model 3 RWD',
    year: 2022,
    reference: 'TSLA-M3-RWD-60',
    description: 'Pack CATL LFP60 de 60 kWh bruts (57 kWh utiles), cathode LFP, 108 cellules prismatiques en 108s1p, tension nominale 340 V, architecture 400 V. Garantie 8 ans ou 160 000 km.',
  },
  {
    name: 'Batterie de traction Tesla Model 3 Autonomie Standard Plus',
    brand: 'Tesla',
    category: 'EV Battery',
    model: 'Model 3 Standard Range Plus',
    year: 2021,
    reference: 'TSLA-M3-SRP-55',
    description: 'Premier pack CATL LFP livré par Tesla (BTF0) : 55 kWh bruts (49,8 kWh utiles), cathode LFP, 106 cellules prismatiques en 106s1p, tension nominale 339,2 V, 163,3 Ah, 438 kg, 125 Wh/kg. Fenêtre utile de 90 %, la plus large de la gamme grâce au LFP.',
  },
  {
    name: 'Batterie de traction Tesla Model S Plaid',
    brand: 'Tesla',
    category: 'EV Battery',
    model: 'Model S Plaid',
    year: 2023,
    reference: 'TSLA-MS-PLAID-100',
    description: 'Pack de 100 kWh bruts (95 kWh utiles), cathode NCA, 7 920 cellules cylindriques 18650 Panasonic en 110s72p réparties en cinq modules séparés par des pièces de fonderie structurelles, tension nominale 407 V. Le manuel Tesla annonce 450 V DC. Plage de stockage : ne pas exposer au-delà de 65 °C ni en dessous de -30 °C plus de 24 h. Garantie 8 ans ou 240 000 km.',
  },
  {
    name: 'Batterie de traction Tesla Model S 90',
    brand: 'Tesla',
    category: 'EV Battery',
    model: 'Model S 90',
    year: 2019,
    reference: 'TSLA-MS-90-86',
    description: 'Pack de génération précédente : 85,8 kWh, cathode NCA, 7 104 cellules cylindriques 18650 réparties en 16 modules de 444 cellules (6 groupes de 74), tension nominale 346 V, architecture 400 V. Pack à doubles étages, candidat privilégié au reconditionnement et à la seconde vie en stockage stationnaire.',
  },
  {
    name: 'Batterie de traction Tesla Cybertruck Intégrale',
    brand: 'Tesla',
    category: 'EV Battery',
    model: 'Cybertruck AWD',
    year: 2024,
    reference: 'TSLA-CT-AWD-123',
    description: 'Pack 800 V de 123 kWh, 1 344 cellules 4680 à électrode sèche conçues et fabriquées par Tesla, configuration 192s7p répartie en quatre sous-ensembles de 200 V commutables en deux sections de 400 V pour la recharge sur bornes V3. Cathode NMC à haute teneur en nickel.',
  },
];