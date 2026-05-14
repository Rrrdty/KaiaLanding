"use client";

import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";

export default function HeroSlider({
  slides,
}: {
  slides: {
    title: string;
    image: string;
  }[];
}) {
  return (
    <Swiper
      modules={[Autoplay]}
      autoplay={{
        delay: 3000,
      }}
      loop
      className="h-[500px] w-full overflow-hidden rounded-[2rem]"
    >
      {slides.map((slide, i) => (
        <SwiperSlide key={i}>
          <div className="relative h-full w-full">
            <img
              src={slide.image}
              alt={slide.title}
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-black/30" />

            <div className="absolute bottom-10 left-10">
              <h3 className="text-4xl font-black text-white">
                {slide.title}
              </h3>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}