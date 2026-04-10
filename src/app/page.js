"use client";

import React from "react";
import ProfileCard from "@/components/profile/ProfileCard/ProfileCard";
import ContactMethods from "@/components/profile/ContactMethods/ContactMethods";
import SocialMediaLinks from "@/components/profile/SocialMediaLinks/SocialMediaLinks";
import GalleryWithModal from "@/components/cardContent/GalleryWithModal/GalleryWithModal";
import Slider from "@/components/cardContent/Slider/Slider";
import BankInfo from "@/components/cardContent/PaymentInfo/PaymentInfo";
import CallToAction from "@/components/cardContent/cta/cta";
import Testimonials from "@/components/cardContent/Testimonials/Testimonials";
import QRDisplay from "@/components/cardContent/QRDisplay/QRDisplay";
import EducationExperience from "@/components/cardContent/EducationExperience/EducationExperience";
import ImageWithText from "@/components/cardContent/ImageWithText/ImageWithText";
import { servicesItems } from "@/data/products";
import { educationEntries } from "@/data/education";
import { slidesData } from "@/data/slides";
import { banksData } from "@/data/banks";
import { contactsData } from "@/data/contact";
import { socialLinks } from "@/data/socialLinks";
import { profileData } from "@/data/profile";
import { testimonialsData } from "@/data/testimonial";
import { diagnosticData } from "@/data/diagnostic";
import IntroHero from "@/components/cardContent/IntroHero/IntroHero";
import { financialHeroData } from "@/data/financialHero";
import InfoGrid from "@/components/cardContent/InfoGrid/InfoGrid";
import { infoGridData } from "@/data/infoGrid";
import SimpleYouTubeEmbed from "@/components/cardContent/VideoPlayer/SimpleYouTubeEmbed";

export default function TemplateCard() {
  return (
    <main className="min-h-screen flex flex-col bg-gradient-light">
      {/* =========================
         🧍 Perfil
      ========================== */}

      <section id="inicio" className="w-full bg-gradient-primary text-light">
        <ProfileCard
          profile={profileData}
          layoutOptions={{
            bgColor: "bg-transparent",
            textColor: "text-light",
            borderColor: "border-secondary",
            nameSize: "text-size-7 sm:text-size-9",
            titleSize: "text-size-3 sm:text-size-4",
            descriptionSize: "text-size-2 sm:text-size-3",
          }}
          imageOptions={{
            width: 300,
            height: 300,
            heightClass: "h-[600px] md:h-[780px]",
            rounded: "rounded-sm",
            shadow: "shadow-lg shadow-secondary",
          }}
          animationOptions={{
            duration: 0.8,
          }}
          buttonOptions={{
            type: "btn-rounded",
            bgColor: "bg-primary shadow-md shadow-dark",
            textColor: "text-light",
            textSize: "text-size-2 sm:text-size-3",

            saveLabel: "Guardar Contacto",

            whatsappLabel1: "Consulta",
            whatsappLabel2: "Inversiones",

            vcfLink: "/assets/vcards/elena-mejia.vcf",

            whatsappMessage1:
              "Hola Elena, quisiera información sobre planificación financiera.",

            whatsappMessage2:
              "Hola Elena, quisiera conocer más sobre inversiones internacionales.",

            shareLabel: "Compartir Tarjeta",

            shareMessage:
              "Te comparto la tarjeta digital de Elena Mejía | Planificación Financiera",

            shareUrl: "https://elenamejia.anvetcard.com",
          }}
          useSliderAsProfile={false}
          profileSliderItems={[]}
        />

        <ContactMethods
          contacts={contactsData}
          variant="with-text"
          layoutOptions={{
            bgColor: "bg-transparent",
            gap: "gap-4",
            padding: "pt-spacing-4 pb-spacing-2",
          }}
          buttonOptions={{
            buttonType: "btn-rounded",
            bgColor: "bg-primary shadow-md shadow-dark",
            textColor: "text-light",
            textSize: "text-size-2",
            iconSize: "w-9 h-9 sm:w-12 sm:h-12",
          }}
          modalOptions={{
            modalBgColor: "bg-light",
            modalTextColor: "text-dark",
            modalTextSize: "text-base",
            modalTitle: "Ubicación",
            modalButtonText: "Cerrar",
            animationDuration: 0.5,
          }}
        />

        <SocialMediaLinks
          socialLinks={socialLinks}
          variant="icon-only"
          layoutOptions={{
            layout: "row",
            gap: "gap-2",
            componentBgColor: "bg-transparent",
            padding: "p-4 pb-spacing-3",
          }}
          buttonOptions={{
            buttonType: "btn-rounded",
            bgColor: "bg-primary shadow-md shadow-dark",
            hoverColor: "hover:bg-primary hover:text-light",
            iconSize: "w-9 h-9 sm:w-12 sm:h-12",
          }}
          animate={true}
        />
      </section>

      <IntroHero
        data={financialHeroData}
        layoutOptions={{
          sectionBg: "bg-primary",
          containerWidth: "max-w-5xl",
          paddingY: "py-16 sm:py-20",
          paddingX: "px-6 sm:px-10",
          align: "text-center",
          gap: "space-y-6",
        }}
        titleOptions={{
          titleColor: "text-light",
          titleSize: "text-3xl sm:text-4xl lg:text-5xl",
          titleWeight: "font-semibold",
          titleFont: "font-primary",
          titleLeading: "leading-tight",
        }}
        subtitleOptions={{
          subtitleColor: "text-light",
          subtitleSize: "text-xs sm:text-sm",
          subtitleWeight: "font-medium",
          subtitleTracking: "tracking-widest",
        }}
        descriptionOptions={{
          descriptionColor: "text-light",
          descriptionSize: "text-base sm:text-lg",
          descriptionWeight: "font-normal",
          descriptionMaxWidth: "max-w-3xl",
        }}
        buttonOptions={{
          buttonBg: "bg-secondary",
          buttonTextColor: "text-light",
          buttonTextSize: "text-sm sm:text-base",
          buttonPadding: "px-8 py-3",
          buttonRounded: "rounded-full",
          buttonFont: "font-primary",
        }}
      />

      {/* =========================
         💡 Educación Financiera
      ========================== */}

      <section className="bg-gradient-contrast">
        <ImageWithText
          data={diagnosticData}
          containerClass="bg-gradient-light py-spacing-4"
          gridClass="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center"
          imageContainerClass="flex justify-center px-2"
          imageClass="w-full h-auto max-w-md mx-auto md:max-w-none rounded-xl shadow-xl"
          textContainerClass="flex flex-col gap-5 mt-6 md:mt-0 px-3"
          titleClass="font-primary text-light text-size-6 sm:text-size-7"
          listClass="space-y-4 mt-4"
          itemClass="flex items-start gap-3 text-light text-size-2"
          iconClass="text-secondary text-size-3"
          bulletIcon="◆"
          buttonClass="mt-6 inline-block w-full md:w-auto text-center bg-secondary text-light px-6 py-3 rounded-full  hover:opacity-90"
        />
      </section>

      {/* =========================
         🌍 Video Inversiones Globales
      ========================== */}

      <SimpleYouTubeEmbed
        video="https://www.youtube.com/watch?v=8P5r7Oqfv1g"
        titleOptions={{
          text: "Conoce nuestra asesoría financiera",
          color: "text-light",
          size: "text-size-5 sm:text-size-7",
          weight: "font-semibold",
          align: "text-center",
          margin: "mb-spacing-3",
        }}
        layoutOptions={{
          sectionBg: "bg-gradient-subtle",
          padding: "py-spacing-3 px-4",
          containerWidth: "max-w-4xl",
          gap: "gap-6",
        }}
        frameOptions={{
          ratio: "16/9",
          borderColor: "border border-secondary",
          borderRadius: "rounded-xl",
          shadow: "shadow-xl shadow-dark",
        }}
      />

      {/* =========================
         📈 Servicios Financieros
      ========================== */}

      <section id="services" className="bg-gradient-subtle">
        <InfoGrid
          data={infoGridData}
          layoutOptions={{
            sectionBg: "bg-gradient-deep",
            paddingY: "py-20",
            paddingX: "px-6",
            containerWidth: "max-w-6xl",
            gridCols: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
            gap: "gap-8",
          }}
          titleOptions={{
            titleColor: "text-light",
            titleSize: "text-3xl sm:text-4xl",
            titleWeight: "font-semibold",
            titleFont: "font-primary",
            titleAlign: "text-center",
            titleMargin: "mb-16",
          }}
          cardOptions={{
            cardBg: "bg-light",
            cardPadding: "p-8",
            cardRounded: "rounded-md",
            cardShadow: "shadow-md",
          }}
          textOptions={{
            cardTitleColor: "text-dark",
            cardTitleSize: "text-xl sm:text-2xl",
            cardTitleWeight: "font-semibold",
            cardTitleFont: "font-primary",
            descriptionColor: "text-dark",
            descriptionSize: "text-sm sm:text-base",
          }}
        />
      </section>

      <section id="galeria" className="bg-light">
        <Slider
          slides={slidesData}
          titleOptions={{
            text: "Inversiones en mercados globales",
            color: "text-primary",
            size: "text-size-5 sm:text-size-7",
            weight: "font-semibold",
          }}
          carouselOptions={{
            bgColor: "bg-transparent",
            borderColor: "border border-light",
            borderRadius: "rounded-xl",
            shadow: "shadow-xl",
            imageSize: "w-3/4 sm:w-1/2",
            gap: "gap-6",
          }}
          buttonOptions={{
            bgColor: "bg-primary ",
            textColor: "text-light",
            hoverColor: "hover:bg-secondary hover:text-dark",
            activeBgColor: "bg-secondary",
            activeTextColor: "text-primary",
          }}
          behaviorOptions={{
            animationSpeed: 1.0,
            loop: true,
            autoplay: true,
            autoplaySpeed: 4000,
            showIndicators: false,
          }}
        />
      </section>

      {/* =========================
         💬 Testimonios
      ========================== */}

      <section className="bg-gradient-primary">
        <Testimonials
          testimonials={testimonialsData}
          titleOptions={{
            text: "Opiniones de clientes",
            color: "text-light",
            size: "text-size-5 sm:text-size-7",
            alignment: "text-center",
          }}
          carouselOptions={{
            autoplay: true,
            loop: true,
            animationSpeed: 0.8,
          }}
          cardOptions={{
            bgColor: "bg-light",
            textColor: "text-primary",
            borderRadius: "rounded-xl",
            shadow: "shadow-xl shadow-dark",
          }}
          textOptions={{
            nameColor: "text-dark",
            nameSize: "text-size-3",
            titleColor: "text-primary font-semibold",
            titleSize: "text-size-1",
            messageColor: "text-dark",
            messageSize: "text-size-1 sm:text-size-2",
          }}
        />
      </section>

      {/* =========================
         🔳 QR
      ========================== */}

      {/* <QRDisplay
        titleOptions={{
          text: "Escanea y contáctame",
          color: "text-secondary",
          size: "text-size-4 sm:text-size-5",
          weight: "font-semibold",
        }}
        qrOptions={{
          image: "/assets/images/qrcode.png",
          size: "w-52 h-52",
          alt: "QR Elena Mejía",
          borderColor: "border border-secondary",
          borderRadius: "rounded-sm",
          shadow: "shadow-lg shadow-secondary",
          bgColor: "bg-gradient-secondary",
          gap: "gap-6",
        }}
      /> */}

      {/* =========================
         📞 CTA
      ========================== */}

      <section className="bg-gradient-dark">
        <CallToAction
          titleOptions={{
            text: "Empieza hoy tu planificación financiera",
            color: "text-light",
            size: "text-3xl sm:text-4xl",
            weight: "font-extrabold",
          }}
          buttonOptions={{
            text: "¡Contáctame ahora!",
            phoneNumber: "+593967592032",
            type: "btn-rounded",
            bgColor: "bg-primary",
            textColor: "text-light",
            hoverColor: "hover:bg-primary hover:text-light",
            borderColor: "border border-transparent",
            textSize: "text-lg sm:text-xl",
          }}
          layoutOptions={{
            bgColor: "bg-transparent",
            borderColor: "border-none",
            borderRadius: "rounded-xl",
            shadow: "shadow-xl",
            backgroundImage: "/assets/images/cta-back.jpg",
          }}
        />
      </section>
    </main>
  );
}
