import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import banner1 from "../../assets/gardening 2.jpg";
import banner2 from "../../assets/gardening 3.jpg";
import banner3 from "../../assets/gardening 4.jpg";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// import required modules
import { Autoplay, Pagination, Navigation } from "swiper/modules";
const Hero = () => {
  return (
    <div>
      <div>
        <div>
          <Swiper
            spaceBetween={30}
            centeredSlides={true}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
            }}
            navigation={true}
            modules={[Autoplay, Pagination, Navigation]}
            className="mySwiper"
          >
            <SwiperSlide>
              <img className="w-full h-[60%]" src={banner3} alt="" />
            </SwiperSlide>
            <SwiperSlide>
              <img className="w-full h-[60%]" src={banner2} alt="" />
            </SwiperSlide>
            <SwiperSlide>
              <img className="w-full h-[60%]" src={banner1} alt="" />
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default Hero;
