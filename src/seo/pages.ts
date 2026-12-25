export const SITE = 'https://thecakefactorybutwal.vercel.app';

export type SeoPage = {
  title: string;
  description: string;
  path: string;
  h1: string;
  keywords: string;
};

export const PAGES: Record<'home' | 'birthday' | 'chocolate' | 'wedding' | 'custom' | 'delivery' | 'pastry' | 'blog', SeoPage> = {
  home: {
    title: 'The Cake Factory & Bakery Butwal | Best Cake Shop in Butwal, Nepal',
    description: 'The Cake Factory & Bakery is the best bakery in Butwal, Rupandehi, Lumbini Province, Nepal. Order fresh birthday cakes, chocolate cakes, wedding cakes, custom cakes, pizza and pastries. Easy online cake order and cake delivery in Butwal.',
    path: '/',
    h1: "Freshly baked happiness, made with love in Butwal",
    keywords: 'bakery in Butwal, best bakery in Butwal, cake shop in Butwal, best cake shop, birthday cake in Butwal, chocolate cake, wedding cake, custom cake, online cake order, cake delivery in Butwal, fresh cakes, pastry shop, cupcake shop',
  },
  birthday: {
    title: 'Birthday Cake in Butwal | Order Custom Birthday Cakes Online',
    description: 'Order birthday cakes in Butwal online from The Cake Factory & Bakery. Customized birthday cakes, fresh cream cakes, chocolate and fruit flavours with WhatsApp ordering and local delivery in Butwal, Rupandehi.',
    path: '/birthday-cake-butwal',
    h1: 'Birthday Cakes in Butwal',
    keywords: 'birthday cake in Butwal, order birthday cake in Butwal, customized cake in Butwal, birthday cake shop near me, cake delivery near me',
  },
  chocolate: {
    title: 'Chocolate Cake in Butwal | Rich Chocolate & Truffle Cakes',
    description: 'Rich chocolate cake and truffle chocolate cake in Butwal from The Cake Factory & Bakery. Freshly baked chocolate cakes with smooth ganache, delivered locally in Butwal, Rupandehi, Lumbini Province.',
    path: '/chocolate-cake-butwal',
    h1: 'Chocolate Cakes in Butwal',
    keywords: 'chocolate cake in Butwal, best chocolate cake in Butwal, truffle chocolate cake, chocolate cake Nepal',
  },
  wedding: {
    title: 'Wedding Cakes in Butwal | Custom Wedding & Anniversary Cakes',
    description: 'Beautiful custom wedding cakes and anniversary cakes in Butwal from The Cake Factory & Bakery. Talk to our bakers on WhatsApp to design your celebration centrepiece. Serving Butwal, Rupandehi, Lumbini Province.',
    path: '/wedding-cake-butwal',
    h1: 'Wedding & Anniversary Cakes in Butwal',
    keywords: 'wedding cake in Butwal, best bakery for wedding cakes in Butwal, anniversary cake, custom cake Nepal',
  },
  custom: {
    title: 'Custom Cakes in Butwal | Personalized Birthday & Celebration Cakes',
    description: 'Customized cakes in Butwal for birthdays, anniversaries and every celebration. Choose weight, message and design at The Cake Factory & Bakery. Easy WhatsApp ordering and local cake delivery.',
    path: '/custom-cakes-butwal',
    h1: 'Custom Cakes in Butwal',
    keywords: 'custom cake in Butwal, customized birthday cake delivery Butwal, personalized cake, cake shop in Butwal',
  },
  delivery: {
    title: 'Cake Delivery in Butwal | Order Cake Online, Fresh to Your Door',
    description: 'Online cake ordering and cake delivery in Butwal, Rupandehi. Order fresh cakes, pizza and pastries from The Cake Factory & Bakery by WhatsApp. Same-day local delivery and pickup available.',
    path: '/cake-delivery-butwal',
    h1: 'Cake Delivery in Butwal',
    keywords: 'cake delivery in Butwal, online cake ordering in Butwal, order cake online, cake delivery near me, online cake order Nepal',
  },
  pastry: {
    title: 'Pastry Shop in Butwal | Doughnuts, Pastries & Fresh Bakes',
    description: 'Fresh pastries, doughnuts, burgers and sweet treats in Butwal from The Cake Factory & Bakery. Visit our pastry shop in Butwal, Rupandehi, Lumbini Province for everyday fresh bakes.',
    path: '/pastry-shop-butwal',
    h1: 'Pastry Shop in Butwal',
    keywords: 'pastry shop in Butwal, cupcake shop, doughnuts Butwal, fresh cream cake shop in Butwal, bakery near Butwal',
  },
  blog: {
    title: 'Bakery Tips & Cake Guides | The Cake Factory & Bakery Butwal',
    description: 'Helpful cake guides from our bakery in Butwal: how to order a birthday cake, choosing cake sizes and weights, chocolate cake tips and celebration ideas from The Cake Factory & Bakery.',
    path: '/cake-guides',
    h1: 'Cake Guides & Bakery Tips',
    keywords: 'where to buy birthday cakes in Butwal, cake size guide, birthday cake tips, bakery blog Nepal',
  },
};

export const BUSINESS = {
  name: 'The Cake Factory & Bakery',
  street: 'Horaijon CLZ',
  city: 'Butwal',
  region: 'Rupandehi, Lumbini Province',
  country: 'NP',
  phone: '+9779707597002',
  phonesAlt: ['9707597002', '9861816248', '9764350410'],
  whatsapp: 'https://wa.me/9779707597002',
  hours: 'Every day · 8:00 AM — 8:00 PM',
  hoursSchema: { opens: '08:00', closes: '20:00' },
  priceRange: 'Rs. 40 - Rs. 1000',
};
