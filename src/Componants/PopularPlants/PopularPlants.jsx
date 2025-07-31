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
                src="https://i.postimg.cc/0ycjjFSQ/110349-removebg-preview.png"
              />
            </SwiperSlide>

            <SwiperSlide>
              <img
                className="w-[250px]"
                src="https://i.postimg.cc/xdZdymtV/110373-removebg-preview.png
"
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                className="w-[250px]"
                src="https://i.postimg.cc/x8DTBSws/133139-removebg-preview.png
"
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                className="w-[250px]"
                src="https://i.postimg.cc/Hx7kSLhc/134276-removebg-preview.png
"
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                className="w-[250px]"
                src="https://i.postimg.cc/SR6Nhvqm/134279-removebg-preview.png
"
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                className="w-[250px]"
                src="https://i.postimg.cc/tCb45ptJ/168295104-10562769.png
"
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                className="w-[250px]"
                src="https://i.postimg.cc/YCpjpMhZ/405498941-e98255a7-14a2-474b-bb81-ffae02898ac8-removebg-preview.png
"
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                className="w-[250px]"
                src="https://i.postimg.cc/PqJxwybM/412285855-379c224b-0671-47af-b3a4-c4dbed0a4fad-removebg-preview.png"
              />
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default PopularPlants;
