import React from "react";
// Import Swiper React components

// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";

// import required modules
import { FreeMode, Navigation, Thumbs } from "swiper/modules";

const PopularPlants = () => {
  return (
    <div>
      <div>
        <div className="text-5xl font-bold text-center my-5">
          Popular Indoor Plant
        </div>
        <div className="">
          <Swiper
            spaceBetween={10}
            slidesPerView={4}
            loop={true}
            freeMode={true}
            watchSlidesProgress={true}
            modules={[FreeMode, Navigation, Thumbs]}
            className="mySwiper"
          >
            <SwiperSlide s>
              <img
                className="w-[250px]"
                src="https://swiperjs.com/demos/images/nature-1.jpg"
              />
            </SwiperSlide>

            <SwiperSlide>
              <img
                className="w-[250px]"
                src="https://swiperjs.com/demos/images/nature-2.jpg"
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                className="w-[250px]"
                src="https://swiperjs.com/demos/images/nature-3.jpg"
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                className="w-[250px]"
                src="https://swiperjs.com/demos/images/nature-4.jpg"
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                className="w-[250px]"
                src="https://swiperjs.com/demos/images/nature-5.jpg"
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                className="w-[250px]"
                src="https://swiperjs.com/demos/images/nature-6.jpg"
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                className="w-[250px]"
                src="https://swiperjs.com/demos/images/nature-7.jpg"
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                className="w-[250px]"
                src="https://swiperjs.com/demos/images/nature-8.jpg"
              />
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default PopularPlants;
