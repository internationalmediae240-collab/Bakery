import { CakeSlice, Gift, Phone, Truck } from 'lucide-react';
import { PAGES } from '../seo/pages';
import { useSeo } from '../seo/useSeo';
import { SeoLayout, FeatureGrid, PhoneBlock, FaqBlock, CakeListLink, SeoImage, SEO_IMAGES, localBusinessJsonLd, breadcrumbJsonLd, faqJsonLd, type Faq, type Props } from './shared';

const BIRTHDAY_FAQS: Faq[] = [
  { q: 'Do you deliver birthday cakes in Butwal?', a: 'Yes. We deliver birthday cakes across Butwal and nearby areas in Rupandehi. Delivery charges, if any, are confirmed by our team on WhatsApp when you order.' },
  { q: 'Can I customize my birthday cake?', a: 'Absolutely. Choose the cake weight, add a birthday name and a personal message, and our bakers will finish your cake exactly how you want it.' },
  { q: 'How do I order a birthday cake online?', a: 'Add your favourite cake to the basket, complete the quick checkout form, and WhatsApp opens with your order details ready to send. Our team confirms your order right away.' },
];

export function BirthdayPage({ onGoHome }: Props) {
  useSeo(PAGES.birthday, [
    localBusinessJsonLd(),
    breadcrumbJsonLd([{ label: 'Birthday Cakes in Butwal', path: PAGES.birthday.path }]),
    faqJsonLd(BIRTHDAY_FAQS),
  ]);
  return (
    <SeoLayout crumbs={[{ label: 'Birthday Cakes in Butwal' }]}>
      <h1>Birthday Cakes in Butwal, baked fresh for your celebration.</h1>
      <p className="seo-lead">Looking for the perfect birthday cake in Butwal? At The Cake Factory &amp; Bakery, every birthday cake is baked the same day it is ordered, layered with fresh cream and finished by hand. Choose a classic flavour or design a fully customized birthday cake with a name, message and your favourite decorations.</p>
      <SeoImage src={SEO_IMAGES.birthday} alt="Fresh birthday cake from The Cake Factory and Bakery in Butwal" />
      <FeatureGrid items={[
        { icon: <CakeSlice size={22} />, title: 'Fresh cream, real fruit', text: 'Vanilla, Black Forest, pineapple and strawberry cakes made fresh every morning.' },
        { icon: <Gift size={22} />, title: 'Fully customizable', text: 'Pick the weight, add a name and message, and we handle the rest.' },
        { icon: <Truck size={22} />, title: 'Local delivery', text: 'We deliver across Butwal, Rupandehi so your cake arrives on time.' },
        { icon: <Phone size={22} />, title: 'Easy WhatsApp order', text: 'Order in under a minute and get instant confirmation from our team.' },
      ]} />
      <h2>Popular birthday cake flavours in Butwal</h2>
      <p>Our customers in Butwal love the classic Vanilla (from Rs. 500), Black Forest (Rs. 600), rich Chocolate (Rs. 600), Butter Scotch (Rs. 750) and our signature Truffle Chocolate (Rs. 1,000). Every cake is available in half-pound to three-pound sizes, so there is a cake for every party size and budget.</p>
      <h2>How to order a birthday cake in Butwal</h2>
      <p>Browse our <CakeListLink onGoHome={onGoHome} />, choose your flavour and weight, then place your order through our quick checkout. WhatsApp opens with your order ready to send, and our bakers confirm the delivery time straight away. If you are planning something special, send us a message and we will design a customized birthday cake together.</p>
      <PhoneBlock />
      <FaqBlock items={BIRTHDAY_FAQS} />
    </SeoLayout>
  );
}
