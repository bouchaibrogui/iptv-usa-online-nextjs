import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import ContactRedirect from '@/components/ContactRedirect';

export const metadata: Metadata = {
  title: 'Contact — WhatsApp support',
  description:
    'Contact IPTV USA Online on WhatsApp: +212 604 034 330 or info@iptv-usa-online.com. Free fast installation help, trials and support in English.',
  alternates: { canonical: 'https://iptv-usa-online.com/contact', languages: { en: 'https://iptv-usa-online.com/contact' } },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('Contact', '/contact')} />
      <ContactRedirect />
    </>
  );
}
