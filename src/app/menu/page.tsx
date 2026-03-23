"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterBase from '@/components/sections/footer/FooterBase';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';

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

  <div id="products-menu" data-section="products-menu">
      <ProductCardFour
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Artisan Sourdough",
          price: "$7.50",
          variant: "Large Loaf",
          imageSrc: "https://pixabay.com/get/g6324b5a8356619ab0dde0a529e73b458bcbdf4007868d5de583355866c9418029fbaa7a3b379ab3521834eb754e84e3049c039da74243bc133500dc0aa87b6d5_1280.jpg?_wi=2",
          imageAlt: "Artisan sourdough bread",
        },
        {
          id: "2",
          name: "Classic Croissant",
          price: "$3.25",
          variant: "Buttery & Flaky",
          imageSrc: "https://pixabay.com/get/gcbfe44f425b8db28b1797afe2a841416822fe079cb23373728ec6e5af8bffb3087216cbb96c969dda380924cf806e94ccba0609061bbfdd5510525ceff49ad7e_1280.jpg?_wi=2",
          imageAlt: "Golden flaky French croissant",
        },
        {
          id: "3",
          name: "Chocolate Fudge Cake",
          price: "$45.00",
          variant: "8-inch round",
          imageSrc: "https://pixabay.com/get/g53ff5ffe3056a6b565839bd6e2405739e6145e5552a73ba85bc2b6834a533c99b7bddd2735730ebf30ed360d48e49d80374dce388f75c9b0fa79bbf18c1d6952_1280.jpg?_wi=2",
          imageAlt: "Decadent chocolate fudge cake",
        },
        {
          id: "4",
          name: "Assorted Macarons",
          price: "$2.50 ea",
          variant: "Variety Flavors",
          imageSrc: "https://pixabay.com/get/g27bcce2f70fdbbb2139b8dfad161e0684408d1225578568a7e15cfb7179a3defda7bc8dd4501f916417813039bf8077d9ab3be981daa5e96931b8e7c911a1da2_1280.jpg?_wi=2",
          imageAlt: "Assorted French macarons",
        },
        {
          id: "5",
          name: "Chocolate Chip Cookies",
          price: "$2.75 ea",
          variant: "Freshly Baked",
          imageSrc: "https://pixabay.com/get/g1657fdfbbfe7bba7904580a0cd765ffe393aa1de675d6d2090c812579ad023d9cf667ef785e7b5c1d62204e6424f25d9d88ea043419075254a28b5ae1d55bfd2_1280.jpg?_wi=2",
          imageAlt: "Warm chocolate chip cookies",
        },
        {
          id: "6",
          name: "Espresso Coffee",
          price: "$3.00",
          variant: "Freshly Brewed",
          imageSrc: "https://pixabay.com/get/gc25a3eab3cca0d36a27164060ce1fa1aa3f3c76bfd66ff591e491ff5d46fa25c3e7e6a06a48126c354a71815a7c3c185d1b5316e676189be18c9dc69e81b57bb_1280.jpg?_wi=2",
          imageAlt: "Barista preparing coffee",
        },
      ]}
      title="Our Delicious Menu"
      description="Explore our exquisite range of freshly baked goods, from artisanal breads to delectable pastries and custom cakes."
      buttons={[
        {
          text: "View All Products",
          href: "/shop",
        },
      ]}
    />
  </div>

  <div id="customer-favorites" data-section="customer-favorites">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Sarah L.",
          handle: "@sarahlovesbread",
          testimonial: "Absolutely divine sourdough, the best in town! The crust is perfect, and the crumb is so airy. A weekly must-have!",
          rating: 5,
          imageSrc: "https://pixabay.com/get/g7b8c9a4acebfcb2c366d286bf685411374826ea820a4cbce96f6ecd9a58aedee98b1b3bd6073721ea3437112bafcac91f4258c5e69caaa3386baae74d5c50214_1280.jpg?_wi=2",
          imageAlt: "Smiling woman in a cafe",
        },
        {
          id: "2",
          name: "David M.",
          handle: "@david_pastries",
          testimonial: "Their croissants remind me of Paris, truly flaky and buttery. You can taste the quality in every bite.",
          rating: 5,
          imageSrc: "https://pixabay.com/get/g52562b2844ec7b7c698c1275f4bab5e7f7e382da404e980186fd572720ee7a62df33a57fd2822cd73fceb8f695b4b81d462290003c2383fce9160e3c8b2c3d2c_1280.jpg?_wi=2",
          imageAlt: "Smiling man in a bakery",
        },
        {
          id: "3",
          name: "Emily R.",
          handle: "@emilyevents",
          testimonial: "Ordered a custom cake for my wedding, it was a masterpiece and tasted incredible! Everyone raved about it.",
          rating: 5,
          imageSrc: "https://pixabay.com/get/g696e9f7a1a9722b2d7d7382d5d0118f0a4ce0d4d5e50a59f38301f3210f7e35cbf09c0fc8e73573003c5e084de11670421bb356bbc3580578a13b77c7401663c_1280.jpg?_wi=2",
          imageAlt: "Woman enjoying a pastry",
        },
        {
          id: "4",
          name: "James P.",
          handle: "@james_coffee",
          testimonial: "The perfect spot for a morning coffee and pastry. A daily ritual for me now!",
          rating: 4,
          imageSrc: "https://pixabay.com/get/gd8c825922888d12ca85f0f60a0ce31c9240da061759d4284fcc2fdd3f9440aa355a3f9a6be7474f9564a223aa9624377052e6d56e76a50e1864f0bd355dfc23c_1280.jpg?_wi=2",
          imageAlt: "Man holding a loaf of bread",
        },
      ]}
      showRating={true}
      title="What Our Customers Say"
      description="Hear from our happy customers about their favorite Sweet Delights Bakery treats."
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
