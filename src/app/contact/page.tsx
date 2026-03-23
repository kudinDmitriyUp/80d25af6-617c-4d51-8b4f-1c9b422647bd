"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactFaq from '@/components/sections/contact/ContactFaq';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterBase from '@/components/sections/footer/FooterBase';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import { Phone } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="largeSmallSizeLargeTitles"
        background="blurBottom"
        cardStyle="gradient-mesh"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "home",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "About Us",
          id: "about",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Sweet Delights Bakery"
      button={{
        text: "Order Now",
        href: "/menu",
      }}
      animateOnLoad={true}
    />
  </div>

  <div id="contact-form" data-section="contact-form">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Get in Touch with Sweet Delights"
      description="Have a question about our menu, a special order request, or just want to say hello? Fill out the form below, and we'll get back to you shortly."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "Your Phone (optional)",
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Your Message",
        rows: 5,
        required: true,
      }}
      imageSrc="https://pixabay.com/get/g1fde154154bb9b6dcdb1fb621488945f792e1d98e53d871810f38fddc3367acd38c206d8f7d3cbcca84955610eeef95d71dd1d296e75d91d25a26fad6ffd4e95_1280.jpg?_wi=2"
      imageAlt="Bakery storefront welcoming entrance"
      mediaAnimation="slide-up"
      mediaPosition="right"
      buttonText="Send Message"
    />
  </div>

  <div id="faq-contact" data-section="faq-contact">
      <ContactFaq
      animationType="slide-up"
      useInvertedBackground={true}
      faqs={[
        {
          id: "1",
          title: "Do you offer gluten-free options?",
          content: "Yes, we have a selection of gluten-free breads and pastries available daily. Please ask our staff for today's offerings.",
        },
        {
          id: "2",
          title: "How far in advance should I order a custom cake?",
          content: "For custom cakes, we recommend placing your order at least 1-2 weeks in advance. During peak seasons, 3-4 weeks might be necessary.",
        },
        {
          id: "3",
          title: "Do you offer delivery services?",
          content: "We offer local delivery within a 10-mile radius for orders over $50. Please contact us for more details and to arrange delivery.",
        },
        {
          id: "4",
          title: "What are your operating hours?",
          content: "We are open Monday to Saturday from 7:00 AM to 6:00 PM, and Sunday from 8:00 AM to 4:00 PM.",
        },
      ]}
      ctaTitle="Need more immediate assistance?"
      ctaDescription="Don't hesitate to reach out! Call us directly or visit our bakery during business hours."
      ctaButton={{
        text: "Call Us Now",
        href: "tel:+1234567890",
      }}
      ctaIcon={Phone}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Bakery",
          items: [
            {
              label: "Our Menu",
              href: "/menu",
            },
            {
              label: "Custom Cakes",
              href: "/custom-cakes",
            },
            {
              label: "Daily Specials",
              href: "/specials",
            },
          ],
        },
        {
          title: "About Us",
          items: [
            {
              label: "Our Story",
              href: "/about",
            },
            {
              label: "Meet the Team",
              href: "/team",
            },
            {
              label: "Sustainability",
              href: "/sustainability",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Contact Us",
              href: "/contact",
            },
            {
              label: "FAQs",
              href: "/faq",
            },
            {
              label: "Order Online",
              href: "/order",
            },
          ],
        },
      ]}
      logoText="Sweet Delights Bakery"
      copyrightText="© 2024 Sweet Delights Bakery. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
