const t = (ar, en) => ({ ar, en })
export const galleryCats = [
  ['weddings', t('الأعراس', 'Weddings')], ['engagements', t('حفلات الخطوبة', 'Engagements')],
  ['hotels', t('الفنادق', 'Hotels')], ['farms', t('المزارع', 'Farms')], ['cars', t('سيارات الزفاف', 'Wedding Cars')],
  ['flowers', t('تنسيقات الورد', 'Flowers')], ['stages', t('الكوش', 'Stages')], ['parties', t('حفلات ومناسبات', 'Parties')], ['candy', t('باقات الحلوى', 'Candy Bouquets')],
]
const g = {
  weddings: ['pergola', 'pinkTree', 'blossomTree', 'tableGlasses', 'aisleFlowers', 'aisleLights', 'tableGold'],
  engagements: ['tableFlowers', 'tableCandles', 'tray'],
  hotels: ['hall', 'hallRound', 'hallColor', 'hallWarm'],
  farms: ['parkWedding', 'outdoorTables', 'canopy', 'outdoorSeating'],
  cars: ['carVintage', 'carRed', 'carBlue', 'carBouquet', 'carKia', 'carCamry', 'carFord', 'carMaybach', 'carRange'],
  flowers: ['pinkRoses', 'whiteBeige', 'lacePink', 'mixed', 'centerpiece', 'hatboxCarnation', 'makeupBox', 'perfumeGift', 'orangePink', 'hatboxCard', 'coralWrap', 'hatboxCard2', 'pearlRuffle', 'gerberaBox', 'peachVase', 'lilies', 'kraftRoses', 'redBasket', 'woodChest', 'pinkHolder', 'pinkWrap2', 'pedestal1', 'pedestal2', 'mumRound', 'tulleMums', 'hatboxRoses', 'orangeRoses', 'heartBouquet', 'blueVase', 'pearlGerbera', 'legPot', 'heartBox', 'pinkBow', 'blackNote', 'basketRoses', 'goblet', 'phoneBouquet', 'pinkSpray', 'babyBasket', 'whiteArtificial'],
  stages: ['heroArch', 'outdoorCeremony', 'ballroomCanopy', 'gazebo'],
  parties: ['gradArch', 'gradArch2', 'gradSetup', 'gradSetup2', 'balloonPink', 'balloonBlue', 'gradBouquet'],
  candy: ['candyBasket', 'candyBasket2', 'candyBox', 'lollipop', 'candyPastel'],
}
// interleave so the "all" view is mixed
export const gallery = Array.from({ length: 18 }, (_, i) => Object.entries(g).map(([cat, a]) => a[i] && { key: a[i], cat })).flat().filter(Boolean)
