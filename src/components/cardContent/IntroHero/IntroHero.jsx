"use client";

import React from "react";

const IntroHero = ({
  data,
  layoutOptions = {},
  titleOptions = {},
  subtitleOptions = {},
  descriptionOptions = {},
  buttonOptions = {},
}) => {

  /* LAYOUT */
  const {
    sectionBg = "bg-primary",
    containerWidth = "max-w-5xl",
    paddingY = "py-16",
    paddingX = "px-6",
    align = "text-center",
    gap = "space-y-6",
  } = layoutOptions;

  /* TITLE */
  const {
    titleColor = "text-secondary",
    titleSize = "text-3xl sm:text-4xl lg:text-5xl",
    titleWeight = "font-semibold",
    titleFont = "font-primary",
    titleLeading = "leading-tight",
  } = titleOptions;

  /* SUBTITLE */
  const {
    subtitleColor = "text-light",
    subtitleSize = "text-xs sm:text-sm",
    subtitleWeight = "font-medium",
    subtitleTracking = "tracking-widest",
  } = subtitleOptions;

  /* DESCRIPTION */
  const {
    descriptionColor = "text-light",
    descriptionSize = "text-base sm:text-lg",
    descriptionWeight = "font-normal",
    descriptionMaxWidth = "max-w-3xl",
  } = descriptionOptions;

  /* BUTTON */
  const {
    buttonBg = "bg-secondary",
    buttonTextColor = "text-dark",
    buttonTextSize = "text-sm sm:text-base",
    buttonPadding = "px-8 py-3",
    buttonRounded = "rounded-sm",
    buttonFont = "font-primary",
  } = buttonOptions;

  return (
    <section className={`w-full ${sectionBg} ${paddingY} ${paddingX}`}>
      <div className={`mx-auto ${containerWidth} ${align} ${gap}`}>

        {/* TITLE */}
        <h2
          className={`${titleColor} ${titleSize} ${titleWeight} ${titleFont} ${titleLeading}`}
        >
          {data.title}
        </h2>

        {/* SUBTITLE */}
        <p
          className={`${subtitleColor} ${subtitleSize} ${subtitleWeight} ${subtitleTracking}`}
        >
          {data.subtitle}
        </p>

        {/* DESCRIPTION */}
        <p
          className={`${descriptionColor} ${descriptionSize} ${descriptionWeight} ${descriptionMaxWidth} mx-auto`}
        >
          {data.description}
        </p>

        {/* BUTTON */}
        <div className="pt-4">
          <a
            href={data.buttonLink}
            className={`${buttonBg} ${buttonTextColor} ${buttonTextSize} ${buttonPadding} ${buttonRounded} ${buttonFont} inline-block`}
          >
            {data.buttonText}
          </a>
        </div>

      </div>
    </section>
  );
};

export default IntroHero;