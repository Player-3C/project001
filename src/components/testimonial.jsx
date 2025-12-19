"use client";

import Image from "next/image";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import { RiDoubleQuotesL } from "react-icons/ri";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { Autoplay } from "swiper/modules";
import { useRef, useEffect, useState } from "react";

import { getTestimonial } from "../app/lib/getTestimonial";

export default function Testimonial() {
  const swiperRef = useRef(null);
  const [testimonial, setTestimonial] = useState(null);

  useEffect(() => {
    async function fetchTestimonial() {
      try {
        const res = await getTestimonial();
        setTestimonial(res);
      } catch (error) {
        console.error("Failed to fetch testimonial:", error);
      }
    }

    fetchTestimonial();
  }, []);

  return (
    <main className="relative max-lg:pt-4 bg-white">
      <div className="MyContainer py-16 max-lg:py-16 flex max-lg:flex-col">
        <div className="shrink-0 block lg:w-1/3 sm:hidden lg:pr-8 lg:block">
          <Image
            src="/home/Testimonials.png"
            alt="Testimonial"
            width={375}
            height={0}
            className="h-auto shrink-0"
          />
        </div>
        <div className="lg:w-2/3 flex lg:pl-8 flex-col ">
          <div className="flex justify-between max-lg:flex-col max-lg:justify-center max-lg:p-10">
            <div>
              <h3 className="font-bold text-base font-roboto text-red-800 max-lg:text-center">
                {testimonial?.tagline}
              </h3>
              <h1 className="my-4 font-semibold text-4xl max-lg:text-3xl text-black max-lg:text-center">
                {testimonial?.heading}
              </h1>
            </div>
            <div className="flex gap-4 items-center max-lg:justify-center">
              <div
                className="border border-black text-black p-3 h-10 cursor-pointer"
                onClick={() => swiperRef.current.slidePrev()}
              >
                <MdKeyboardArrowLeft />
              </div>

              <div
                className="border border-black text-black p-3 h-10 cursor-pointer"
                onClick={() => swiperRef.current.slideNext()}
              >
                <MdKeyboardArrowRight />
              </div>
            </div>
          </div>

          {/* Testimonial slider */}
          <div className=" ">
            <Swiper
              onSwiper={(swiper) => (swiperRef.current = swiper)}
              slidesPerView={2}
              spaceBetween={30}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              breakpoints={{
                0: { slidesPerView: 1 },
                640: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 2 },
              }}
              modules={[Autoplay]}
            >
              {testimonial?.review?.map((revv, index) => (
                <SwiperSlide key={index}>
                  <div className=" pb-12">
                    <div className="relative border border-dashed border-gray-500 rounded-bl-[60px] px-4 pt-6 pb-16 text-black">
                      <p className="text-end leading-8 text-[14px]">{revv}</p>

                      <h3 className="text-[18px] font-semibold text-red-800 mt-4 text-right">
                        {testimonial?.name[index]}
                      </h3>

                      <div className="absolute bottom-[-30px] left-4 right-4 flex justify-between items-center">
                        <Image
                          src={testimonial?.image[index]}
                          alt="comment"
                          height={100}
                          width={60}
                          className="shrink-0"
                        />

                        <div className="p-3 h-10 text-white bg-black shrink-0">
                          <RiDoubleQuotesL />
                        </div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </main>
  );
}
