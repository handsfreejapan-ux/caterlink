export const MOCK_USERS = [
  { id: 1, role: 'company',  email: 'company@demo.com',  password: 'demo1234', name: '田中 恵美（Rogers Communications）' },
  { id: 2, role: 'provider', email: 'provider@demo.com', password: 'demo1234', name: 'Maple Leaf Catering' },
  { id: 3, role: 'admin',    email: 'admin@demo.com',    password: 'demo1234', name: '管理者' },
];

export const INITIAL_STORES = [
  {
    id: 1, name: 'Maple Leaf Catering', emoji: '🍁',
    city: 'Toronto, ON', cuisine: 'Canadian',
    rating: 4.8, reviews: 124, priceFrom: 22, minGuests: 20,
    tags: ['Halal', 'Same-Day'], tagType: ['red', 'amber'],
    desc: 'プレミアムなカナダ料理をオンタリオ産の地元食材でご提供。企業イベント・ガラ・チームランチに最適。20〜500名対応。',
    menu: [{ n: 'Maple Salmon Box', p: 28 }, { n: 'Poutine Station', p: 18 }, { n: 'BBQ Brisket Platter', p: 34 }, { n: 'Seasonal Salad Bar', p: 16 }],
    verified: true,
  },
  {
    id: 2, name: 'West Coast Kitchen', emoji: '🐟',
    city: 'Vancouver, BC', cuisine: 'Asian',
    rating: 4.9, reviews: 98, priceFrom: 30, minGuests: 15,
    tags: ['Vegan', 'Gluten-Free'], tagType: ['green', 'green'],
    desc: 'アジア×カナダフュージョン。サステナブルな海産物と植物性メニューで定評。バンクーバーの食のトレンドをリード。',
    menu: [{ n: 'Pacific Salmon Platter', p: 42 }, { n: 'Sushi & Sashimi Set', p: 38 }, { n: 'Vegan Buddha Bowl', p: 26 }, { n: 'Dungeness Crab Station', p: 55 }],
    verified: true,
  },
  {
    id: 3, name: 'Belle Cuisine Montréal', emoji: '🥐',
    city: 'Montreal, QC', cuisine: 'French',
    rating: 4.7, reviews: 76, priceFrom: 35, minGuests: 30,
    tags: ['French Service', 'Bilingual'], tagType: ['red', 'blue'],
    desc: '本格ケベック・フランス料理のケータリング。英語・フランス語バイリンガル対応。ガラ・ウェディング・企業レセプションに。',
    menu: [{ n: 'Foie Gras Amuse-Bouche', p: 18 }, { n: 'Tourtière Mini Pies', p: 14 }, { n: 'Crêpe Station', p: 16 }, { n: 'Charcuterie Board', p: 48 }],
    verified: true,
  },
  {
    id: 4, name: 'Prairie Table Catering', emoji: '🌾',
    city: 'Calgary, AB', cuisine: 'Canadian',
    rating: 4.6, reviews: 55, priceFrom: 20, minGuests: 25,
    tags: ['Halal', 'Gluten-Free', 'Same-Day'], tagType: ['red', 'green', 'amber'],
    desc: 'アルバータ産AAA牛肉とプレーリー食材にこだわる農場直送ケータリング。石油・ガス企業イベントに豊富な実績。',
    menu: [{ n: 'Alberta Prime Rib Carving', p: 52 }, { n: 'Grain Bowl Station', p: 22 }, { n: 'Wild Mushroom Risotto', p: 28 }, { n: 'Bannock Bread Basket', p: 12 }],
    verified: true,
  },
  {
    id: 5, name: 'Green & Grown', emoji: '🌿',
    city: 'Toronto, ON', cuisine: 'Vegan',
    rating: 4.9, reviews: 143, priceFrom: 24, minGuests: 10,
    tags: ['Vegan', 'Gluten-Free', 'Kosher', 'Halal'], tagType: ['green', 'green', 'amber', 'red'],
    desc: 'Toronto Vegan Society認定の完全植物性ケータリング。アレルゲン対応・宗教食対応充実。テック企業イベントに人気。',
    menu: [{ n: 'Beyond Burger Station', p: 26 }, { n: 'Jackfruit Tacos', p: 22 }, { n: 'Raw Dessert Bar', p: 18 }, { n: 'Smoothie Bowl Station', p: 20 }],
    verified: true,
  },
  {
    id: 6, name: 'Ottawa Valley Events', emoji: '🏛️',
    city: 'Ottawa, ON', cuisine: 'Canadian',
    rating: 4.7, reviews: 62, priceFrom: 28, minGuests: 40,
    tags: ['French Service', 'Bilingual', 'Halal'], tagType: ['red', 'blue', 'red'],
    desc: '政府・外交イベント専門。完全バイリンガル・食品衛生認定済み。国会議事堂・大使館レセプションの豊富な実績。',
    menu: [{ n: 'Parliamentary Canapés', p: 32 }, { n: 'Heritage Grain Salads', p: 20 }, { n: 'Smoked Duck Appetizer', p: 36 }, { n: 'Québec Cheese Selection', p: 24 }],
    verified: true,
  },
];

export const INITIAL_ORDERS = [
  { id: '#CA-0512', company: 'Rogers Communications', detail: 'Maple Salmon Box ×80', amount: 'C$2,240', status: 'new',      date: '2025-06-15' },
  { id: '#CA-0511', company: 'Deloitte Canada',       detail: 'Vegan Bowl ×50',        amount: 'C$1,300', status: 'progress', date: '2025-06-12' },
  { id: '#CA-0510', company: 'TD Bank Group',          detail: 'Prime Rib ×120',        amount: 'C$6,240', status: 'done',     date: '2025-06-08' },
  { id: '#CA-0509', company: 'Shopify Inc.',           detail: 'Sushi Set ×40',         amount: 'C$1,520', status: 'done',     date: '2025-06-05' },
];

export const INITIAL_PROVIDER_MENU = [
  { id: 1, name: 'Maple Salmon Box',    desc: 'Wild Pacific salmon, seasonal veg', price: 'C$28' },
  { id: 2, name: 'Poutine Station',     desc: 'Curds, gravy, 3 toppings',          price: 'C$18' },
  { id: 3, name: 'BBQ Brisket Platter', desc: 'Alberta AAA, house rub',            price: 'C$34' },
  { id: 4, name: 'Seasonal Salad Bar',  desc: 'Ontario greens, 5 dressings',       price: 'C$16' },
];

export const TAG_COLORS = {
  red:   { bg: '#FFF3F4', text: '#A32D2D', border: '#F7C1C1' },
  green: { bg: '#E1F5EE', text: '#085041', border: '#9FE1CB' },
  amber: { bg: '#FAEEDA', text: '#633806', border: '#FAC775' },
  blue:  { bg: '#E6F1FB', text: '#0C447C', border: '#B5D4F4' },
};
