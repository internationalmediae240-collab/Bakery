import { ArrowRight, CakeSlice, Gift, Heart, Phone, Star, Truck } from 'lucide-react';
import { PAGES } from '../seo/pages';
import { useSeo } from '../seo/useSeo';
import { SeoLayout, FeatureGrid, PhoneBlock, FaqBlock, CakeListLink, SeoImage, SEO_IMAGES, localBusinessJsonLd, breadcrumbJsonLd, faqJsonLd, type Faq, type Props } from './shared';

/* ---------------- Chocolate ---------------- */

const CHOCOLATE_FAQS: Faq[] = [
  { q: 'Which chocolate cakes do you offer?', a: 'We bake a rich Chocolate cake (Rs. 600) layered with smooth ganache and a signature Truffle Chocolate cake (Rs. 1,000) for serious chocolate lovers. Both are available in half-pound to three-pound sizes.' },
  { q: 'Do you deliver chocolate cake in Butwal?', a: 'Yes, we deliver chocolate cakes across Butwal and nearby areas in Rupandehi. Order online through WhatsApp and our team confirms your delivery time.' },
  { q: 'Can I add a message to my chocolate cake?', a: 'Of course. During customization you can add a name and a personal message, and our bakers will write it on your cake by hand.' },
];

export function ChocolatePage({ onGoHome }: Props) {
  useSeo(PAGES.chocolate, [
    localBusinessJsonLd(),
    breadcrumbJsonLd([{ label: 'Chocolate Cakes in Butwal', path: PAGES.chocolate.path }]),
    faqJsonLd(CHOCOLATE_FAQS),
  ]);
  return (
    <SeoLayout crumbs={[{ label: 'Chocolate Cakes in Butwal' }]}>
      <h1>Chocolate Cakes in Butwal for serious chocolate lovers.</h1>
      <p className="seo-lead">Our chocolate cakes are the reason many of our customers first walked through the door. Deep, chocolatey layers, silky ganache and a truffle finish that makes every bite feel like a celebration. Baked fresh every day in our Butwal bakery and delivered across Rupandehi.</p>
      <SeoImage src={SEO_IMAGES.chocolate} alt="Rich chocolate cake with ganache from The Cake Factory and Bakery in Butwal" />
      <FeatureGrid items={[
        { icon: <CakeSlice size={22} />, title: 'Rich truffle layers', text: 'Our signature Truffle Chocolate cake is layered with smooth, dark ganache.' },
        { icon: <Star size={22} />, title: 'Butwal favourite', text: 'The most requested flavour for birthdays, anniversaries and office parties.' },
        { icon: <Truck size={22} />, title: 'Fresh delivery', text: 'Baked the same day and delivered across Butwal, Rupandehi.' },
        { icon: <Heart size={22} />, title: 'Made with care', text: 'Real chocolate, real cream, and not a single shortcut.' },
      ]} />
      <h2>Best chocolate cake in Butwal — our two classics</h2>
      <p>The Chocolate cake (Rs. 600) is a deeply chocolatey celebration cake with smooth ganache, perfect for birthdays and get-togethers. The Truffle Chocolate cake (Rs. 1,000) is our richest option, with layered truffle cream that has made it a favourite for weddings and anniversaries in Butwal. Both can be customized with a name, message and your preferred weight.</p>
      <h2>Order chocolate cake online in Butwal</h2>
      <p>Pick your chocolate cake from our <CakeListLink onGoHome={onGoHome} />, choose the weight, and complete the quick checkout. WhatsApp opens with your order ready, and our bakers confirm your delivery or pickup time immediately.</p>
      <PhoneBlock />
      <FaqBlock items={CHOCOLATE_FAQS} />
    </SeoLayout>
  );
}

/* ---------------- Wedding ---------------- */

const WEDDING_FAQS: Faq[] = [
  { q: 'Do you make wedding cakes in Butwal?', a: 'Yes. We design and bake custom wedding cakes and anniversary cakes for couples across Butwal and Rupandehi. Every wedding cake is discussed and designed with you personally.' },
  { q: 'How far in advance should I order a wedding cake?', a: 'We recommend messaging us at least a few days ahead so our bakers have time to plan your design. For larger celebration cakes, earlier is always better.' },
  { q: 'Can we taste the cake before the wedding?', a: 'Message us on WhatsApp and we will arrange a tasting of our most popular flavours so you can choose with confidence.' },
];

export function WeddingPage({ onGoHome }: Props) {
  useSeo(PAGES.wedding, [
    localBusinessJsonLd(),
    breadcrumbJsonLd([{ label: 'Wedding & Anniversary Cakes in Butwal', path: PAGES.wedding.path }]),
    faqJsonLd(WEDDING_FAQS),
  ]);
  return (
    <SeoLayout crumbs={[{ label: 'Wedding & Anniversary Cakes in Butwal' }]}>
      <h1>Wedding &amp; Anniversary Cakes in Butwal, designed with you.</h1>
      <p className="seo-lead">A wedding cake should taste as beautiful as the day looks. At The Cake Factory &amp; Bakery in Butwal, we work with couples to design custom wedding and anniversary cakes — from elegant single tiers to celebration centrepieces that feed the whole table. Tell us your theme, colours and guest count, and our bakers will bring it to life.</p>
      <SeoImage src={SEO_IMAGES.wedding} alt="Celebration cake for wedding and anniversary orders in Butwal" />
      <FeatureGrid items={[
        { icon: <Heart size={22} />, title: 'Designed with you', text: 'Share your theme and colours and we sketch the cake around your day.' },
        { icon: <CakeSlice size={22} />, title: 'Fresh, never frozen', text: 'Every wedding cake is baked close to your date, never stored.' },
        { icon: <Star size={22} />, title: 'Anniversary cakes too', text: 'Celebrate milestone years with a custom cake that tells your story.' },
        { icon: <Phone size={22} />, title: 'Personal consultation', text: 'Talk directly with our bakers on WhatsApp to plan every detail.' },
      ]} />
      <h2>The best bakery for wedding cakes in Butwal</h2>
      <p>Couples across Butwal and Rupandehi choose us because we keep it personal. There is no catalogue of fixed designs — instead, you talk to the bakers who will actually make your cake. We handle engagement celebrations, wedding receptions, anniversaries and everything in between, always with fresh cream, real fruit and careful hand finishing.</p>
      <h2>Start planning your wedding cake</h2>
      <p>Send us a WhatsApp message with your celebration date, guest count and any inspiration photos. We will suggest flavours, sizes and designs that fit your plan, then confirm the details with a clear price before anything is baked.</p>
      <PhoneBlock />
      <FaqBlock items={WEDDING_FAQS} />
    </SeoLayout>
  );
}

/* ---------------- Custom ---------------- */

const CUSTOM_FAQS: Faq[] = [
  { q: 'What can I customize on a cake?', a: 'Almost everything: the flavour, the weight (from half a pound to three pounds), a birthday name, a personal message and any special instructions for our bakers.' },
  { q: 'How much does a customized cake cost in Butwal?', a: 'Our cakes start from Rs. 500 for a classic vanilla sponge. Customized cakes are priced based on the weight and design — our team confirms the final price on WhatsApp before baking.' },
  { q: 'How do I order a customized cake?', a: 'Tap Customize on any cake in our cake list, fill in the weight, name and message, and add it to your basket. Complete the quick checkout and WhatsApp opens with your full order ready to send.' },
];

export function CustomPage({ onGoHome }: Props) {
  useSeo(PAGES.custom, [
    localBusinessJsonLd(),
    breadcrumbJsonLd([{ label: 'Custom Cakes in Butwal', path: PAGES.custom.path }]),
    faqJsonLd(CUSTOM_FAQS),
  ]);
  return (
    <SeoLayout crumbs={[{ label: 'Custom Cakes in Butwal' }]}>
      <h1>Custom Cakes in Butwal, made exactly how you imagine.</h1>
      <p className="seo-lead">A custom cake turns an ordinary celebration into a memory. At The Cake Factory &amp; Bakery, customizing is simple: choose your flavour, pick the weight, add a name and a message, and our bakers finish the rest by hand. Everything is confirmed with you on WhatsApp before we bake.</p>
      <SeoImage src={SEO_IMAGES.custom} alt="Custom decorated cake available from The Cake Factory and Bakery in Butwal" />
      <FeatureGrid items={[
        { icon: <CakeSlice size={22} />, title: 'Choose your flavour', text: 'Vanilla, chocolate, Black Forest, pineapple, strawberry, Blue Berry and more.' },
        { icon: <Gift size={22} />, title: 'Names & messages', text: 'Add a birthday name and a personal message, written by hand.' },
        { icon: <Star size={22} />, title: 'Every size', text: 'From an intimate half-pound cake to a three-pound celebration centrepiece.' },
        { icon: <Truck size={22} />, title: 'Delivered fresh', text: 'Customized birthday cake delivery across Butwal, Rupandehi.' },
      ]} />
      <h2>Customized birthday cake delivery in Butwal</h2>
      <p>Ordering a customized birthday cake in Butwal takes about two minutes. Open our <CakeListLink onGoHome={onGoHome} />, tap Customize on the cake you like, and fill in the details. Our checkout asks for your delivery address and preferred time, then WhatsApp opens with everything ready to send. No phone queue, no confusion — just a clear order our bakers can start on straight away.</p>
      <h2>Affordable birthday cakes in Butwal</h2>
      <p>Custom does not have to mean expensive. Our classic cakes start at Rs. 500 and the most popular customized birthday cakes in Butwal land between Rs. 550 and Rs. 750. For larger designs, our team always confirms the exact price with you before baking begins.</p>
      <PhoneBlock />
      <FaqBlock items={CUSTOM_FAQS} />
    </SeoLayout>
  );
}

/* ---------------- Delivery ---------------- */

const DELIVERY_FAQS: Faq[] = [
  { q: 'Do you deliver cakes in Butwal?', a: 'Yes. We deliver cakes, pizza and pastries across Butwal and nearby areas in Rupandehi. Any delivery charge is confirmed by our team on WhatsApp when you order.' },
  { q: 'How do I order a cake online?', a: 'Add your items to the basket, complete our quick checkout form with your address and preferred time, and WhatsApp opens with your order ready to send. Our team confirms immediately.' },
  { q: 'Can I pick up my order instead?', a: 'Absolutely. Choose Pickup at checkout and collect your order at our bakery in Horaijon CLZ, Butwal. We are open every day from 8:00 AM to 8:00 PM.' },
];

export function DeliveryPage({ onGoHome }: Props) {
  useSeo(PAGES.delivery, [
    localBusinessJsonLd(),
    breadcrumbJsonLd([{ label: 'Cake Delivery in Butwal', path: PAGES.delivery.path }]),
    faqJsonLd(DELIVERY_FAQS),
  ]);
  return (
    <SeoLayout crumbs={[{ label: 'Cake Delivery in Butwal' }]}>
      <h1>Cake Delivery in Butwal, fresh and on time.</h1>
      <p className="seo-lead">Need a cake delivered in Butwal today or tomorrow? The Cake Factory &amp; Bakery makes online cake ordering simple: pick your cake, complete a quick checkout, and WhatsApp opens with your order ready to send. Our bakers bake it fresh and our team delivers it across Butwal, Rupandehi — or you can pick it up at the bakery.</p>
      <SeoImage src={SEO_IMAGES.delivery} alt="Fresh bakery cake prepared for local delivery in Butwal" />
      <FeatureGrid items={[
        { icon: <Truck size={22} />, title: 'Local delivery', text: 'We deliver across Butwal and nearby areas in Rupandehi, every day.' },
        { icon: <Phone size={22} />, title: 'WhatsApp ordering', text: 'The fastest way to order — one message and your cake is confirmed.' },
        { icon: <CakeSlice size={22} />, title: 'Baked to order', text: 'Nothing sits on a shelf. Your cake is baked close to your delivery time.' },
        { icon: <Star size={22} />, title: 'Pickup available', text: 'Collect at our bakery in Horaijon CLZ, Butwal, 8 AM to 8 PM daily.' },
      ]} />
      <h2>Online cake ordering in Butwal — how it works</h2>
      <p>First, browse our <CakeListLink onGoHome={onGoHome} /> or our fresh pizza and pastry trays. Then add what you love to the basket and complete the quick checkout: your name, address, preferred date and time. Finally, WhatsApp opens with the full order ready to send, and our team confirms delivery or pickup straight away. Payment can be made by cash or QR (eSewa).</p>
      <h2>Cake delivery areas around Butwal</h2>
      <p>We deliver across Butwal city and nearby areas in Rupandehi, Lumbini Province. If you are slightly outside the city, message us on WhatsApp — we will always try to find a way to get your cake to you on time.</p>
      <PhoneBlock />
      <FaqBlock items={DELIVERY_FAQS} />
    </SeoLayout>
  );
}

/* ---------------- Pastry ---------------- */

const PASTRY_FAQS: Faq[] = [
  { q: 'What treats can I buy at your pastry shop in Butwal?', a: 'Fresh cream doughnuts, chocolate and strawberry doughnuts, flaky pastries, veg and chicken burgers — all baked or prepared fresh every day.' },
  { q: 'How much do pastries and doughnuts cost?', a: 'Doughnuts start at Rs. 40, pastries from Rs. 70 and burgers from Rs. 100. Everything is priced for everyday enjoyment.' },
  { q: 'Do you deliver pastries and doughnuts?', a: 'Yes, our full menu of cakes, pizza and pastries is available for local delivery and pickup across Butwal.' },
];

export function PastryPage({ onGoHome }: Props) {
  useSeo(PAGES.pastry, [
    localBusinessJsonLd(),
    breadcrumbJsonLd([{ label: 'Pastry Shop in Butwal', path: PAGES.pastry.path }]),
    faqJsonLd(PASTRY_FAQS),
  ]);
  return (
    <SeoLayout crumbs={[{ label: 'Pastry Shop in Butwal' }]}>
      <h1>Pastry Shop in Butwal for everyday fresh bakes.</h1>
      <p className="seo-lead">Sometimes the sweetest moments are the small ones — a cream doughnut with afternoon tea, a flaky pastry between errands, a burger shared with a friend. Our pastry trays in Butwal are refilled all day long, so whatever time you visit, something fresh is waiting.</p>
      <SeoImage src={SEO_IMAGES.pastry} alt="Fresh pastry from The Cake Factory and Bakery pastry shop in Butwal" />
      <FeatureGrid items={[
        { icon: <CakeSlice size={22} />, title: 'Doughnuts', text: 'Cream, chocolate, strawberry, blueberry and pineapple — from Rs. 40.' },
        { icon: <Star size={22} />, title: 'Pastries', text: 'Golden, flaky pastry baked fresh, simple or customized — from Rs. 70.' },
        { icon: <Heart size={22} />, title: 'Burgers', text: 'Crispy veg and chicken burgers with fresh salad and house sauce.' },
        { icon: <Truck size={22} />, title: 'Delivery & pickup', text: 'Order by WhatsApp for delivery across Butwal or pick up at the bakery.' },
      ]} />
      <h2>Fresh cream cake shop in Butwal — and so much more</h2>
      <p>Beyond the pastry trays, our bakers make fresh cream cakes to order, pizza in three sizes and celebration cakes for every occasion. If you are planning a small get-together, a box of mixed doughnuts and a simple pastry tray is one of our most popular orders in Butwal.</p>
      <h2>Visit our bakery in Butwal</h2>
      <p>You will find us in Horaijon CLZ, Butwal, Rupandehi, Lumbini Province, open every day from 8:00 AM to 8:00 PM. Order ahead by WhatsApp and your treats will be boxed and waiting.</p>
      <PhoneBlock />
      <FaqBlock items={PASTRY_FAQS} />
    </SeoLayout>
  );
}

/* ---------------- Blog ---------------- */

const BLOG_POSTS: { title: string; slug: string; excerpt: string; body: string[] }[] = [
  {
    title: 'Where to buy birthday cakes in Butwal: a local guide',
    slug: 'where-to-buy-birthday-cakes-in-butwal',
    excerpt: 'What to look for in a good birthday cake, which flavours work for a crowd, and how to order without the last-minute panic.',
    body: [
      'Buying a birthday cake in Butwal comes down to three things: freshness, timing and trust. A fresh cake is baked the same day it is delivered, not pulled from a chiller after two days. Timing means the bakery can confirm your delivery window in writing, not just "sometime in the afternoon". Trust means the people taking your order are the same people baking your cake.',
      'At The Cake Factory & Bakery in Horaijon CLZ, Butwal, every birthday cake is baked to order. Our most popular birthday flavours are Vanilla, Black Forest, Chocolate and Butter Scotch, and all of them can be customized with a name and a personal message at no fuss. Order a day ahead for a guaranteed slot, or message us on WhatsApp and we will tell you honestly what is possible for today.',
      'For a table of eight to ten guests, a one-pound cake is usually right. For bigger parties, our two- and three-pound celebration cakes feed a crowd and still look like a centrepiece. When in doubt, size up — leftover cake is never really a problem.',
    ],
  },
  {
    title: 'Cake size guide: how much cake do you actually need?',
    slug: 'cake-size-guide',
    excerpt: 'Half pound, one pound, three pounds? Here is a simple guide to choosing the right cake weight for your celebration in Butwal.',
    body: [
      'Cake weight confuses almost everyone, so here is the simple version. A half-pound cake suits two to four people — perfect for a small family celebration or a date-night surprise. A one-pound cake comfortably serves eight to ten guests, which covers most birthday parties.',
      'For larger gatherings of fifteen to twenty guests, choose a two-pound cake. Our three-pound cakes are made for big celebrations: weddings, engagement parties, office events and milestone birthdays where cake is the main event.',
      'Our customization panel lets you pick the weight on every cake, from half a pound to three pounds. If your guest count falls between sizes, message us on WhatsApp and our bakers will recommend the right one for your table.',
    ],
  },
  {
    title: 'Why fresh cream cakes taste better (and how we make them)',
    slug: 'fresh-cream-cakes',
    excerpt: 'Fresh cream versus stored cream, why same-day baking matters, and what makes a Butwal cream cake worth remembering.',
    body: [
      'The difference between a good cake and a memorable one usually comes down to the cream. Fresh cream whips up light and silky and carries the flavour of the cake instead of covering it. Stored cream tastes flat, sits heavy and hides everything underneath it.',
      'That is why every cream cake at The Cake Factory & Bakery is finished on the day it is delivered. Our bakers whip the cream, layer the sponge and add the fruit the same morning your cake goes out for delivery in Butwal.',
      'The result speaks for itself: a Black Forest with cherries that still taste of fruit, a pineapple cake with bright, fresh layers, a vanilla cake that melts instead of sticking. Try one slice and you will notice the difference immediately.',
    ],
  },
];

export function BlogPage() {
  useSeo(PAGES.blog, [
    localBusinessJsonLd(),
    breadcrumbJsonLd([{ label: 'Cake Guides & Bakery Tips', path: PAGES.blog.path }]),
  ]);
  return (
    <SeoLayout crumbs={[{ label: 'Cake Guides & Bakery Tips' }]}>
      <h1>Cake Guides &amp; Bakery Tips from our Butwal kitchen.</h1>
      <p className="seo-lead">Practical answers to the questions our customers in Butwal ask us most — how much cake to order, which flavour travels best, and how to make every celebration a little sweeter.</p>
      {BLOG_POSTS.map((post) => (
        <article className="seo-post" key={post.slug}>
          <h2>{post.title}</h2>
          <p className="seo-post-excerpt">{post.excerpt}</p>
          {post.body.map((para, i) => <p key={i}>{para}</p>)}
        </article>
      ))}
    </SeoLayout>
  );
}
