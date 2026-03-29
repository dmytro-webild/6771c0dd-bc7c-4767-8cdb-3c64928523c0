"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FeatureCardTwentyFive from '@/components/sections/feature/FeatureCardTwentyFive';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import { Award, CheckCircle, Globe, Palette, Star, Target, TrendingUp, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="medium"
        sizing="medium"
        background="circleGradient"
        cardStyle="gradient-bordered"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="solid"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Results",
          id: "metrics",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Vantage Social"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "rotated-rays-animated",
      }}
      title="Elevating Global Brands Through Strategic Influence"
      description="We architect high-impact social experiences that define markets, inspire action, and command premium attention for the world's most discerning brands."
      buttons={[
        {
          text: "Get Started",
          href: "#contact",
        },
        {
          text: "Our Approach",
          href: "#features",
        },
      ]}
      carouselItems={[
        {
          id: "c1",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BbbEGu3PS5Yiey1kglXyTNIyh7/a-high-end-editorial-photography-style-h-1774760644203-5d54fa6d.png?_wi=1",
          imageAlt: "Luxury Branding",
        },
        {
          id: "c2",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BbbEGu3PS5Yiey1kglXyTNIyh7/a-modern-creative-agency-office-interior-1774760641930-61cbd1bb.png?_wi=1",
          imageAlt: "Collaborative Office",
        },
        {
          id: "c3",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BbbEGu3PS5Yiey1kglXyTNIyh7/conceptual-visualization-of-social-media-1774760641474-841d7fb2.png?_wi=1",
          imageAlt: "Data Visualization",
        },
        {
          id: "c4",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BbbEGu3PS5Yiey1kglXyTNIyh7/close-up-shot-of-a-professional-camera-a-1774760645492-f04d83ca.png",
          imageAlt: "Campaign Tools",
        },
        {
          id: "c5",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BbbEGu3PS5Yiey1kglXyTNIyh7/a-conceptual-portrait-of-a-social-media--1774760641658-09ef6ca9.png",
          imageAlt: "Strategist Portrait",
        },
        {
          id: "c6",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BbbEGu3PS5Yiey1kglXyTNIyh7/macro-shot-of-a-high-end-smartphone-with-1774760641378-00c1fe2a.png",
          imageAlt: "Engagement Metrics",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={false}
      title="Unmatched Expertise"
      metrics={[
        {
          icon: Award,
          label: "Industry Awards",
          value: "15+",
        },
        {
          icon: Users,
          label: "Total Impressions",
          value: "500M+",
        },
        {
          icon: TrendingUp,
          label: "Avg. Growth Rate",
          value: "340%",
        },
      ]}
      metricsAnimation="blur-reveal"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFive
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Creative Direction",
          description: "Premium visual identity and campaign content design to establish authority in saturated markets.",
          icon: Palette,
          mediaItems: [
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BbbEGu3PS5Yiey1kglXyTNIyh7/graphic-design-mockups-for-premium-socia-1774760642448-410e50bb.jpg?_wi=1",
              imageAlt: "Creative Visuals",
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BbbEGu3PS5Yiey1kglXyTNIyh7/abstract-visualization-of-viral-social-c-1774760641227-fda00bd6.png?_wi=1",
              imageAlt: "Campaign Motion",
            },
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BbbEGu3PS5Yiey1kglXyTNIyh7/a-high-end-editorial-photography-style-h-1774760644203-5d54fa6d.png?_wi=2",
          imageAlt: "A high-end editorial photography style hero scene for a premium social media agency. Clean, sophisti",
        },
        {
          title: "Strategy & Growth",
          description: "Data-driven roadmaps that turn social engagement into measurable business growth and conversion.",
          icon: Target,
          mediaItems: [
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BbbEGu3PS5Yiey1kglXyTNIyh7/professional-audit-document-showing-grow-1774760643645-4a3935af.png",
              imageAlt: "Audit Paper",
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BbbEGu3PS5Yiey1kglXyTNIyh7/collaboration-shot-between-strategists-a-1774760643325-9d4e256a.png",
              imageAlt: "Creative Collaboration",
            },
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BbbEGu3PS5Yiey1kglXyTNIyh7/a-modern-creative-agency-office-interior-1774760641930-61cbd1bb.png?_wi=2",
          imageAlt: "A modern creative agency office interior with abstract geometric light patterns. Professional aesthe",
        },
        {
          title: "Global Influence",
          description: "Scale your brand visibility globally with influencer management and high-reach community engagement.",
          icon: Globe,
          mediaItems: [
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BbbEGu3PS5Yiey1kglXyTNIyh7/abstract-visualization-of-viral-social-c-1774760641227-fda00bd6.png?_wi=2",
              imageAlt: "Global Growth",
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BbbEGu3PS5Yiey1kglXyTNIyh7/graphic-design-mockups-for-premium-socia-1774760642448-410e50bb.jpg?_wi=2",
              imageAlt: "Audience Reach",
            },
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BbbEGu3PS5Yiey1kglXyTNIyh7/conceptual-visualization-of-social-media-1774760641474-841d7fb2.png?_wi=2",
          imageAlt: "Conceptual visualization of social media data growth, using elegant, glowing data particles in a 3d ",
        },
      ]}
      title="Strategic Capabilities"
      description="Our agency delivers comprehensive social media solutions tailored to drive meaningful business results through high-end creative and precise data targeting."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="scale-rotate"
      textboxLayout="split"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "120%",
          title: "CTR Increase",
          description: "Across premium campaigns",
          icon: Star,
        },
        {
          id: "m2",
          value: "85M",
          title: "Audience Reach",
          description: "Targeted impressions delivered",
          icon: Globe,
        },
        {
          id: "m3",
          value: "4.8",
          title: "Avg. Rating",
          description: "Client satisfaction score",
          icon: Star,
        },
        {
          id: "m4",
          value: "200+",
          title: "Projects",
          description: "Successful launches",
          icon: CheckCircle,
        },
      ]}
      title="Proven Performance"
      description="We believe in numbers as the ultimate truth. Every campaign we manage is optimized for real-world impact and high-value conversion."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Elena Rodriguez",
          handle: "@elenarodriguez",
          testimonial: "Vantage transformed our luxury brand visibility overnight. The strategy was precise, creative, and delivered results beyond our targets.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BbbEGu3PS5Yiey1kglXyTNIyh7/high-end-corporate-headshot-of-a-female--1774760641977-605bedae.png?_wi=1",
        },
        {
          id: "t2",
          name: "Marcus Thorne",
          handle: "@marcusthorne",
          testimonial: "Their approach to social growth is unparalleled. We haven't just increased metrics; we've established our brand's voice in the industry.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BbbEGu3PS5Yiey1kglXyTNIyh7/high-end-corporate-headshot-of-a-male-bu-1774760641896-a5f9d2a3.png",
        },
        {
          id: "t3",
          name: "Sarah Jenkins",
          handle: "@sjenkins",
          testimonial: "A highly professional team that understands premium market dynamics. The collaboration was seamless and the impact substantial.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BbbEGu3PS5Yiey1kglXyTNIyh7/high-end-corporate-headshot-of-a-female--1774760640927-2878729a.png",
        },
        {
          id: "t4",
          name: "David Wu",
          handle: "@dwu_design",
          testimonial: "The best social agency we've worked with. Their creative direction perfectly aligned with our vision for a premium global launch.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BbbEGu3PS5Yiey1kglXyTNIyh7/high-end-corporate-headshot-of-a-male-cr-1774760641626-54f9020d.png",
        },
        {
          id: "t5",
          name: "Sofia Vance",
          handle: "@sofiavance",
          testimonial: "Vantage provided the most insightful growth strategy we have ever implemented. Their team truly understands the nuance of modern luxury marketing.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BbbEGu3PS5Yiey1kglXyTNIyh7/high-end-corporate-headshot-of-a-female--1774760641977-605bedae.png?_wi=2",
        },
      ]}
      showRating={true}
      title="Client Success"
      description="Partnering with global brands to redefine what social media can achieve for premium business growth."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Ready to scale?"
      title="Start Your Growth Roadmap"
      description="Tell us about your brand goals. Our experts will prepare a preliminary strategy document for your upcoming expansion."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Services",
              href: "#features",
            },
            {
              label: "Strategy",
              href: "#features",
            },
            {
              label: "Analytics",
              href: "#metrics",
            },
          ],
        },
        {
          items: [
            {
              label: "Results",
              href: "#metrics",
            },
            {
              label: "Testimonials",
              href: "#testimonials",
            },
          ],
        },
        {
          items: [
            {
              label: "Careers",
              href: "#",
            },
            {
              label: "Press",
              href: "#",
            },
          ],
        },
        {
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
      logoText="Vantage Social"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
