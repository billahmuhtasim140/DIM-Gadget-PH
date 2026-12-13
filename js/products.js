/* Sample product database – DEMO DATA ONLY. Prices/availability are unverified placeholders.
   Replace with real data (or a PHP/MySQL API) later. Images are neutral placeholders until real photos are added to assets/products/. */
function ph(label){const s=`<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600'><rect width='600' height='600' fill='#f5f5f7'/><rect x='215' y='120' width='170' height='320' rx='28' fill='none' stroke='#c7c7cc' stroke-width='6'/><text x='300' y='500' font-family='sans-serif' font-size='24' fill='#86868b' text-anchor='middle'>${label}</text><text x='300' y='530' font-family='sans-serif' font-size='15' fill='#aeaeb2' text-anchor='middle'>Photo placeholder</text></svg>`;return 'data:image/svg+xml;utf8,'+encodeURIComponent(s)}
const P=(id,name,brand,category,price,old,desc,specs,colors,storage,stock)=>({id,name,brand,category,price,previousPrice:old,images:[ph(name),ph(name+' – side'),ph(name+' – back')],description:desc,specs,colors,storage,stock});
const PRODUCTS=[
P('iphone-17-pro-max','iPhone 17 Pro Max','Apple','iPhone',79990,null,'Sample listing for a flagship Apple smartphone. Edit this description with verified details.',{Display:'To be confirmed',Chip:'To be confirmed',Camera:'To be confirmed',Condition:'Brand new (demo)'},['Silver','Black','Orange'],['256GB','512GB','1TB'],'In Stock'),
P('iphone-17-pro','iPhone 17 Pro','Apple','iPhone',69990,null,'Sample listing. Specifications are placeholders pending verification.',{Display:'To be confirmed',Chip:'To be confirmed',Camera:'To be confirmed'},['Silver','Black'],['256GB','512GB'],'In Stock'),
P('iphone-17','iPhone 17','Apple','iPhone',52990,54990,'Sample listing. Edit with verified details.',{Display:'To be confirmed',Chip:'To be confirmed'},['Black','White','Blue'],['256GB','512GB'],'Limited Stock'),
P('ipad','iPad','Apple','iPad',23990,null,'Sample iPad listing for demonstration.',{Display:'To be confirmed',Connectivity:'Wi‑Fi (demo)'},['Silver','Blue'],['128GB','256GB'],'In Stock'),
P('macbook','MacBook','Apple','MacBook',64990,null,'Sample MacBook listing for demonstration.',{Chip:'To be confirmed',Memory:'To be confirmed'},['Silver','Space Gray'],['256GB','512GB'],'Limited Stock'),
P('apple-watch','Apple Watch','Apple','Apple Watch',21990,null,'Sample Apple Watch listing for demonstration.',{Case:'To be confirmed',Connectivity:'GPS (demo)'},['Midnight','Starlight'],['Standard'],'In Stock'),
P('airpods','AirPods','Apple','AirPods',8990,9990,'Sample AirPods listing for demonstration.',{Type:'In-ear',Case:'Charging case'},['White'],['Standard'],'In Stock'),
P('apple-pencil','Apple Pencil','Apple','Accessories',6990,null,'Sample Apple accessory listing.',{Compatibility:'To be confirmed'},['White'],['Standard'],'Out of Stock'),
P('galaxy-s-series','Samsung Galaxy S-Series','Samsung','Android Smartphones',49990,null,'Sample Samsung flagship listing.',{Display:'To be confirmed',Camera:'To be confirmed'},['Black','Silver'],['256GB','512GB'],'In Stock'),
P('galaxy-a-series','Samsung Galaxy A-Series','Samsung','Android Smartphones',14990,null,'Sample mid-range Samsung listing.',{Display:'To be confirmed'},['Black','Blue'],['128GB','256GB'],'In Stock'),
P('pixel','Google Pixel','Google','Android Smartphones',42990,null,'Sample Google Pixel listing.',{Display:'To be confirmed'},['Obsidian','Porcelain'],['128GB','256GB'],'Limited Stock'),
P('wireless-earbuds','Wireless Earbuds','Generic','Other Gadgets',1990,null,'Sample wireless earbuds listing.',{Battery:'To be confirmed',Bluetooth:'To be confirmed'},['Black','White'],['Standard'],'In Stock'),
P('power-bank','Power Bank 20,000mAh','Generic','Accessories',1490,null,'Sample power bank listing.',{Capacity:'20,000mAh (demo)'},['Black'],['Standard'],'In Stock'),
P('fast-charger','Fast Charger','Generic','Accessories',990,null,'Sample charger listing.',{Output:'To be confirmed'},['White'],['Standard'],'In Stock'),
P('phone-case','Phone Case','Generic','Accessories',590,null,'Sample phone case listing.',{Material:'To be confirmed'},['Clear','Black'],['Standard'],'In Stock'),
P('smartwatch','Smartwatch','Generic','Other Gadgets',3490,null,'Sample smartwatch listing.',{Battery:'To be confirmed'},['Black'],['Standard'],'Limited Stock')
];
const CATEGORIES=['iPhone','iPad','MacBook','Apple Watch','AirPods','Android Smartphones','Accessories','Other Gadgets'];
