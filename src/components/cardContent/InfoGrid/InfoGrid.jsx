"use client";

import React from "react";

const InfoGrid = ({
  data,
  layoutOptions = {},
  titleOptions = {},
  cardOptions = {},
  textOptions = {},
}) => {

  const {
    sectionBg = "bg-primary",
    paddingY = "py-16",
    paddingX = "px-6",
    containerWidth = "max-w-6xl",
    gridCols = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    gap = "gap-6",
  } = layoutOptions;

  const {
    titleColor = "text-secondary",
    titleSize = "text-3xl sm:text-4xl",
    titleWeight = "font-semibold",
    titleFont = "font-primary",
    titleAlign = "text-center",
    titleMargin = "mb-12",
  } = titleOptions;

  const {
    cardBg = "bg-light",
    cardPadding = "p-8",
    cardRounded = "rounded-sm",
    cardShadow = "shadow-md",
  } = cardOptions;

  const {
    cardTitleColor = "text-dark",
    cardTitleSize = "text-xl sm:text-2xl",
    cardTitleWeight = "font-semibold",
    cardTitleFont = "font-primary",
    descriptionColor = "text-dark",
    descriptionSize = "text-sm sm:text-base",
  } = textOptions;

  return (
    <section className={`w-full ${sectionBg} ${paddingY} ${paddingX}`}>
      <div className={`mx-auto ${containerWidth}`}>

        {/* Title */}
        <h2 className={`${titleColor} ${titleSize} ${titleWeight} ${titleFont} ${titleAlign} ${titleMargin}`}>
          {data.title}
        </h2>

        {/* Grid */}
        <div className={`grid ${gridCols} ${gap}`}>

          {data.items.map((item, index) => (
            <div
              key={index}
              className={`${cardBg} ${cardPadding} ${cardRounded} ${cardShadow}`}
            >

              <h3 className={`${cardTitleColor} ${cardTitleSize} ${cardTitleWeight} ${cardTitleFont} mb-4`}>
                {item.title}
              </h3>

              <p className={`${descriptionColor} ${descriptionSize}`}>
                {item.description}
              </p>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default InfoGrid;