"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const ImageWithText = ({
  data = {},
  containerClass = "",
  gridClass = "",
  imageContainerClass = "",
  imageClass = "",
  textContainerClass = "",
  titleClass = "",
  listClass = "",
  itemClass = "",
  iconClass = "",
  buttonClass = "",
  bulletIcon = "✓",
  animate = true,
}) => {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.5 },
    }),
  };

  return (
    <section className={`w-full ${containerClass}`}>
      <div className={`container mx-auto ${gridClass}`}>
        {/* Imagen */}

        <div className={imageContainerClass}>
          <Image
            src={data.image}
            alt={data.title}
            width={700}
            height={700}
            className={imageClass}
          />
        </div>

        {/* Contenido */}

        <div className={textContainerClass}>
          <h2 className={titleClass}>{data.title}</h2>

          <ul className={listClass}>
            {data.items?.map((item, index) => (
              <motion.li
                key={index}
                custom={index}
                initial={animate ? "hidden" : false}
                animate={animate ? "visible" : false}
                variants={fadeIn}
                className={itemClass}
              >
                <span className={iconClass}>{bulletIcon}</span>

                {item}
              </motion.li>
            ))}
          </ul>

          {data.button && (
            <a href={data.button.link} className={buttonClass}>
              {data.button.text}
            </a>
          )}
        </div>
      </div>
    </section>
  );
};

export default ImageWithText;
