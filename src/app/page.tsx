"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import CalendlyEmbed from '@/components/sections/calendly/CalendlyEmbed';
import MapEmbed from '@/components/sections/map/MapEmbed'; // Added MapEmbed import
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import TextAbout from '@/components/sections/about/TextAbout';
import HeroBillboard from "@/components/sections/hero/HeroBillboard";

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
        {
          name: "Location",
          id: "location",
        },
        {
          name: "Schedule",
          id: "schedule",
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

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{
        variant: "radial-gradient",
      }}
      title="Freshly Baked Goodness, Crafted with Love"
      description="Indulge in our exquisite selection of artisanal breads, pastries, and custom cakes, made with the finest ingredients and a sprinkle of joy."
      leftCarouselItems={[
        {
          imageSrc: "https://pixabay.com/get/gbc7ed828a95ea431c165cf7b89c3104344bb540fbb5e884ed1d71ccbfaad154bbf1a8678d36fc6a6c393cbdb0c879f08a82fe3800b08b772b7ac55a180c65097_1280.jpg",
          imageAlt: "Artisan bread and croissants",
        },
        {
          imageSrc: "https://pixabay.com/get/g27bcce2f70fdbbb2139b8dfad161e0684408d1225578568a7e15cfb7179a3defda7bc8dd4501f916417813039bf8077d9ab3be981daa5e96931b8e7c911a1da2_1280.jpg?_wi=1",
          imageAlt: "Assorted French macarons",
        },
        {
          imageSrc: "https://pixabay.com/get/gcdcc01fccba4d978a731241f67d7088d1aef41d8fce2f3014b53f2b2c5d5d871b27abe1ac0f8a94d97a5db39234b2ef8e0515518611b3a93281c4dccc9adf431_1280.jpg?_wi=1",
          imageAlt: "Fresh bread basket",
        },
        {
          imageSrc: "https://pixabay.com/get/g30c69ad0ed49ca07d87f02a57cc132f25ab7e9fc983b964a9d27a9a031cd45ad9b2c8a3f67d6bdc96cc1136ce30c6e0893a61921f04c5326ee9aa1cebff9f4d6_1280.jpg?_wi=1",
          imageAlt: "Decorated birthday cake",
        },
        {
          imageSrc: "https://pixabay.com/get/g7529b60861d0cf901d3070380dcff44ebf6ef060ee2c62765549b9a2ef5d0067c5019f1d2ad5cd8b8598184241a074d905f46dc11d5652691b16580d197c9c3a_1280.jpg?_wi=1",
          imageAlt: "Chef decorating a cake",
        },
        {
          imageSrc: "https://pixabay.com/get/geaa353daf801422318079ad127c132d44e7aa541f01044ad16024d87ae30abe6b0d007f3d9f24efdefe2757063fd9b5c56831bb15526073dd91f4f94e1d3307a_1280.jpg",
          imageAlt: "Coffee and pastry",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "https://pixabay.com/get/g1657fdfbbfe7bba7904580a0cd765ffe393aa1de675d6d2090c812579ad023d9cf667ef785e7b5c1d62204e6424f25d9d88ea043419075254a28b5ae1d55bfd2_1280.jpg?_wi=1",
          imageAlt: "Warm chocolate chip cookies",
        },
        {
          imageSrc: "https://pixabay.com/get/geb13c22f307e3b4966b8f6868235a2da6c52320c9168ab53fb6a5763312d1acf7f8131077983349baab1d61bd441c0bff00c3faa23cc5f913eb27bbd1ddf2105_1280.jpg",
          imageAlt: "Bakery interior",
        },
        {
          imageSrc: "https://pixabay.com/get/g3c1bc7c8b357ae50a35652b86bcf9cf43f9e187753ee008f419d30677923a62c028a0c587ded60c4d01c0bb95ef7c4541c7ab1810b6a4042764108d066e70e92_1280.jpg",
          imageAlt: "Sourdough bread slices",
        },
        {
          imageSrc: "https://pixabay.com/get/g34d1b35a3ddf70efea763c16434da3fbfba33c1f1596451a8b4d98ed5f17f17963af3762781d2fe07cff931b98caec79e299b63be56d0bbf8271d53c80a89388_1280.jpg",
          imageAlt: "Golden flaky croissant",
        },
        {
          imageSrc: "https://pixabay.com/get/ga36ec147335ba46a44e49a40041cf6486393efadd27079cf74ca9f0c7363adeabe9b71355ec8d29ae636aae775c382f4d891976302751a17bd409d15bb750421_1280.jpg",
          imageAlt: "Wedding cake",
        },
        {
          imageSrc: "https://pixabay.com/get/gc25a3eab3cca0d36a27164060ce1fa1aa3f3c76bfd66ff591e491ff5d46fa25c3e7e6a06a48126c354a71815a7c3c185d1b5316e676189be18c9dc69e81b57bb_1280.jpg?_wi=1",
          imageAlt: "Barista preparing coffee",
        },
      ]}
      buttons={[
        {
          text: "View Our Menu",
          href: "/menu",
        },
        {
          text: "Custom Orders",
          href: "/contact",
        },
      ]}
      buttonAnimation="slide-up"
    />
  </div>

  <div id="hero-billboard" data-section="hero-billboard">
      <HeroBillboard
      title="Experience the Sweet Delights Difference"
      description="From our oven to your table, every bite is a celebration of flavor and tradition. Discover why our customers keep coming back for more."
      imageSrc="https://pixabay.com/get/g30c69ad0ed49ca07d87f02a57cc132f25ab7e9fc983b964a9d27a9a031cd45ad9b2c8a3f67d6bdc96cc1136ce30c6e0893a61921f04c5326ee9aa1cebff9f4d6_1280.jpg?_wi=2"
      imageAlt="Delicious pastries and coffee"
      buttons={[
        {
          text: "Shop Our Menu",
          href: "/menu",
        },
        {
          text: "Visit Us",
          href: "/contact",
        },
      ]}
      animationType="slide-up"
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="Our Passion for Artisan Baking"
      buttons={[
        {
          text: "Learn More About Us",
          href: "/about",
        },
      ]}
      buttonAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "fresh-ingredients",
          title: "Fresh, Local Ingredients",
          tags: [
            "Quality",
            "Local",
          ],
          imageSrc: "https://pixabay.com/get/gad1a2c7e59f6354cd94cb3bc583e9cf0751308fa0e0cc8dcee0802670c05a63187654a44ead95889d50ca220cdf789b826c8d5d33767faf14efb339f0606105d_1280.jpg",
          imageAlt: "Fresh baking ingredients",
        },
        {
          id: "handcrafted-love",
          title: "Handcrafted with Love",
          tags: [
            "Artisan",
            "Passion",
          ],
          imageSrc: "https://pixabay.com/get/g1c27db19106f76ed97d7e5fbc98da5acd8b4018517a99c5fd70493e4357678077cb20bb42ed24b528096c6fcebe8c0c32347c34db189c7ea07486380c6cbf1d4_1280.jpg",
          imageAlt: "Baker kneading dough",
        },
        {
          id: "custom-creations",
          title: "Custom Creations",
          tags: [
            "Unique",
            "Personalized",
          ],
          imageSrc: "https://pixabay.com/get/gb44b1d2a82896cd12079609afecd4a35e46dd7b94e4ac96842b66b0cc0a75d71c686f9954eb3cb8bdbd03569615b80a84d33eb5f831092e8d41dcc6bf2583f8f_1280.jpg",
          imageAlt: "Custom decorated cake",
        },
      ]}
      title="Why Choose Sweet Delights Bakery?"
      description="Experience the difference that passion, quality, and craftsmanship make in every single item we bake."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
          products={[
            {
              id: "artisan-sourdough",
              name: "Artisan Sourdough",
              price: "$7.50",
              imageSrc: "https://pixabay.com/get/g6324b5a8356619ab0dde0a529e73b458bcbdf4007868d5de583355866c9418029fbaa7a3b379ab3521834eb754e84e3049c039da74243bc133500dc0aa87b6d5_1280.jpg?_wi=1",
              imageAlt: "Crusty artisan sourdough bread",
              ingredients: "Organic Wheat Flour, Water, Sourdough Starter (Flour, Water), Sea Salt.",
            },
            {
              id: "french-croissant",
              name: "French Croissant",
              price: "$3.25",
              imageSrc: "https://pixabay.com/get/gcbfe44f425b8db28b1797afe2a841416822fe079cb23373728ec6e5af8bffb3087216cbb96c969dda380924cf806e94ccba0609061bbfdd5510525ceff49ad7e_1280.jpg?_wi=1",
              imageAlt: "Golden flaky French croissant",
              ingredients: "Wheat Flour, Butter (Milk), Water, Sugar, Yeast, Salt, Milk Powder, Egg (for wash).",
            },
            {
              id: "chocolate-fudge-cake",
              name: "Chocolate Fudge Cake",
              price: "$45.00",
              imageSrc: "https://pixabay.com/get/g53ff5ffe3056a6b565839bd6e2405739e6145e5552a73ba85bc2b6834a533c99b7bddd2735730ebf30ed360d48e49d80374dce388f75c9b0fa79bbf18c1d6952_1280.jpg?_wi=1",
              imageAlt: "Rich chocolate fudge cake",
              ingredients: "Sugar, Wheat Flour, Cocoa Powder, Eggs, Butter (Milk), Milk, Baking Soda, Vanilla Extract, Salt, Dark Chocolate, Cream.",
            },
          ]}
      title="Our Delectable Offerings"
      description="Explore our delicious range of freshly baked goods, perfect for any occasion."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah P.",
          role: "Local Resident",
          testimonial: "Sweet Delights Bakery makes the best sourdough I've ever tasted! It's always fresh, perfectly crusty, and the aroma fills my kitchen with joy. A true gem!",
          imageSrc: "https://pixabay.com/get/g7b8c9a4acebfcb2c366d286bf685411374826ea820a4cbce96f6ecd9a58aedee98b1b3bd6073721ea3437112bafcac91f4258c5e69caaa3386baae74d5c50214_1280.jpg?_wi=1",
          imageAlt: "Sarah P.",
        },
        {
          id: "2",
          name: "Mark L.",
          role: "Event Planner",
          testimonial: "For all our corporate events, Sweet Delights is our go-to for pastries and custom cakes. The quality is exceptional, and their team is always a pleasure to work with.",
          imageSrc: "https://pixabay.com/get/g52562b2844ec7b7c698c1275f4bab5e7f7e382da404e980186fd572720ee7a62df33a57fd2822cd73fceb8f695b4b81d462290003c2383fce9160e3c8b2c3d2c_1280.jpg?_wi=1",
          imageAlt: "Mark L.",
        },
        {
          id: "3",
          name: "Emily R.",
          role: "Coffee Shop Owner",
          testimonial: "My customers rave about the croissants from Sweet Delights. They're consistently perfect—flaky, buttery, and simply irresistible. Highly recommend!",
          imageSrc: "https://pixabay.com/get/g696e9f7a1a9722b2d7d7382d5d0118f0a4ce0d4d5e50a59f38301f3210f7e35cbf09c0fc8e73573003c5e084de11670421bb356bbc3580578a13b77c7401663c_1280.jpg?_wi=1",
          imageAlt: "Emily R.",
        },
        {
          id: "4",
          name: "David K.",
          role: "Food Blogger",
          testimonial: "I'm constantly searching for authentic baked goods, and Sweet Delights truly delivers. Their attention to detail and traditional methods shine through in every bite.",
          imageSrc: "https://pixabay.com/get/gd8c825922888d12ca85f0f60a0ce31c9240da061759d4284fcc2fdd3f9440aa355a3f9a6be7474f9564a223aa9624377052e6d56e76a50e1864f0bd355dfc23c_1280.jpg?_wi=1",
          imageAlt: "David K.",
        },
      ]}
      title="What Our Customers Say"
      description="Hear from those who've tasted the Sweet Delights difference and keep coming back for more."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "faq-1",
          title: "Do you offer gluten-free options?",
          content: "Yes, we have a selection of delicious gluten-free breads and pastries. Please check our 'Dietary Options' section on the menu or ask our staff for more details.",
        },
        {
          id: "faq-2",
          title: "How far in advance should I place a custom cake order?",
          content: "For custom cakes, we recommend placing your order at least 1-2 weeks in advance to ensure we can accommodate your design and flavor preferences, especially for larger events.",
        },
        {
          id: "faq-3",
          title: "Do you offer delivery services?",
          content: "We offer local delivery within a 10-mile radius. Delivery fees may apply. You can check your eligibility and delivery options during checkout on our website or by calling us directly.",
        },
        {
          id: "faq-4",
          title: "What are your bakery hours?",
          content: "Our bakery is open Tuesday through Saturday, 7:00 AM to 5:00 PM. We are closed on Sundays and Mondays. Holiday hours may vary, please check our contact page for updates.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Find quick answers to common questions about our bakery, custom orders, and delivery services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="location" data-section="location">
      <MapEmbed
      useInvertedBackground={false}
      title="Find Our Bakery"
      description="Visit us at our cozy bakery location. We're open Tuesday through Saturday, ready to serve you the freshest baked goods!"
      mapEmbedUrl="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2482.909618175024!2d-0.1277583!3d51.5073509!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604c7c7eb9343%3A0x4006c2a75902100!2sLondon%2C%20UK!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
      animationType="slide-up"
    />
  </div>

  <div id="schedule" data-section="schedule">
      <CalendlyEmbed
      useInvertedBackground={false}
      title="Schedule a Consultation"
      description="Book a time with our team to discuss custom orders, catering, or any special requests for your next event."
      calendlyUrl="https://calendly.com/your-username/30min" {/* Replace with your actual Calendly URL */}
      animationType="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Get in Touch"
      title="We'd Love to Hear From You"
      description="Reach out for custom orders, catering inquiries, or any questions you may have about our delicious products. Visit our store or send us a message below!"
      imageSrc="https://pixabay.com/get/g1fde154154bb9b6dcdb1fb621488945f792e1d98e53d871810f38fddc3367acd38c206d8f7d3cbcca84955610eeef95d71dd1d296e75d91d25a26fad6ffd4e95_1280.jpg?_wi=1"
      imageAlt="Bakery interior with fresh goods"
      mediaAnimation="slide-up"
      mediaPosition="right"
      inputPlaceholder="Your email address"
      buttonText="Send Message"
      termsText="By sending a message, you agree to our Privacy Policy."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Bakery",
          items: [
            {
              label: "Home",
              href: "/",
            },
            {
              label: "Menu",
              href: "/menu",
            },
            {
              label: "About Us",
              href: "/about",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Contact",
              href: "/contact",
            },
            {
              label: "FAQs",
              href: "#faq",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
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
