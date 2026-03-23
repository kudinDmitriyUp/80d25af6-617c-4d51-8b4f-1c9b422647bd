"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterBase from '@/components/sections/footer/FooterBase';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TeamCardFive from '@/components/sections/team/TeamCardFive';
import { Wheat, Leaf, CalendarDays, Cake } from 'lucide-react';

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

  <div id="about-us" data-section="about-us">
      <SplitAbout
      textboxLayout="default"
      useInvertedBackground={false}
      imagePosition="right"
      title="Our Passion for Baking"
      description="At Sweet Delights Bakery, we believe in the magic of traditional baking. Every loaf, pastry, and cake is a testament to our dedication to quality ingredients and time-honored techniques. We started with a simple goal: to bring delicious, freshly baked goods to our community, made with love and the finest ingredients."
      buttons={[
        {
          text: "Explore Our Menu",
          href: "/menu",
        },
      ]}
      bulletPoints={[
        {
          title: "Artisan Craftsmanship",
          description: "Hand-kneaded dough, slow fermentation, and classic techniques define every product we create.",
          icon: Wheat,
        },
        {
          title: "Finest Ingredients",
          description: "We source locally whenever possible, ensuring fresh, premium quality ingredients for superior taste.",
          icon: Leaf,
        },
        {
          title: "Baked Fresh Daily",
          description: "Experience the difference of oven-fresh goodness, made from scratch every single day.",
          icon: CalendarDays,
        },
        {
          title: "Creative Customization",
          description: "From elegant wedding cakes to fun birthday designs, we craft unique cakes for every special occasion.",
          icon: Cake,
        },
      ]}
      imageSrc="https://pixabay.com/get/gcdcc01fccba4d978a731241f67d7088d1aef41d8fce2f3014b53f2b2c5d5d871b27abe1ac0f8a94d97a5db39234b2ef8e0515518611b3a93281c4dccc9adf431_1280.jpg?_wi=2"
      imageAlt="Warm bread basket in a cozy bakery"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="our-team" data-section="our-team">
      <TeamCardFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      team={[
        {
          id: "1",
          name: "John Doe",
          role: "Head Baker",
          imageSrc: "https://pixabay.com/get/g52562b2844ec7b7c698c1275f4bab5e7f7e382da404e980186fd572720ee7a62df33a57fd2822cd73fceb8f695b4b81d462290003c2383fce9160e3c8b2c3d2c_1280.jpg?_wi=3",
          imageAlt: "Portrait of John Doe",
        },
        {
          id: "2",
          name: "Jane Smith",
          role: "Pastry Chef",
          imageSrc: "https://pixabay.com/get/g7b8c9a4acebfcb2c366d286bf685411374826ea820a4cbce96f6ecd9a58aedee98b1b3bd6073721ea3437112bafcac91f4258c5e69caaa3386baae74d5c50214_1280.jpg?_wi=3",
          imageAlt: "Portrait of Jane Smith",
        },
        {
          id: "3",
          name: "Chef Antoine",
          role: "Cake Artist",
          imageSrc: "https://pixabay.com/get/g7529b60861d0cf901d3070380dcff44ebf6ef060ee2c62765549b9a2ef5d0067c5019f1d2ad5cd8b8598184241a074d905f46dc11d5652691b16580d197c9c3a_1280.jpg?_wi=2",
          imageAlt: "Portrait of Chef Antoine",
        },
      ]}
      title="Meet Our Talented Bakers"
      description="Behind every delicious creation is a team of passionate and skilled artisans dedicated to bringing joy to your table."
      buttons={[
        {
          text: "Join Our Team",
          href: "/careers",
        },
      ]}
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
