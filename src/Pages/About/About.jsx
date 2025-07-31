// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "./About.css";
// import required modules
import { Parallax, Pagination, Navigation } from "swiper/modules";

const About = () => {
  return (
    <div className="about-container">
      <div className="my-10">
        <Swiper
          style={{
            "--swiper-navigation-color": "#fff",
            "--swiper-pagination-color": "#fff",
          }}
          speed={600}
          parallax={true}
          pagination={{
            clickable: true,
          }}
          navigation={true}
          modules={[Parallax, Pagination, Navigation]}
          className="mySwiper"
        >
          <div
            slot="container-start"
            className="parallax-bg"
            style={{
              "background-image":
                "url(https://hips.hearstapps.com/hmg-prod/images/plant-guide2-1663799682.jpg?crop=0.748xw:1.00xh;0.143xw,0&resize=2048:*)",
            }}
            data-swiper-parallax="-23%"
          ></div>
          <SwiperSlide>
            <div className="title" data-swiper-parallax="-300">
              🌿 About Us
            </div>
            <div className="subtitle" data-swiper-parallax="-200"></div>
            <div className="text" data-swiper-parallax="-100">
              <p>
                Welcome to <strong>LeafGo</strong> Plant Care Tracker — your
                ultimate companion for growing happy, healthy plants! We
                understand that caring for plants isn’t always easy. Forgetting
                watering dates, tracking sunlight needs, or remembering the last
                time your plant was fertilized can be overwhelming — especially
                for busy plant lovers. That’s why we created this platform.
              </p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="title" data-swiper-parallax="-300">
              🌱 What We Do
            </div>
            <div className="text" data-swiper-parallax="-100">
              <p>
                Plant Care Tracker helps you organize and monitor all your plant
                care tasks in one place. From watering schedules to health
                tracking, we make it simple to give your green friends the love
                they deserve.
              </p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="title" data-swiper-parallax="-300">
              💡 Key Features:
            </div>
            <div className="text" data-swiper-parallax="-100">
              <ul className="icon-list">
                <li>Add and manage your plants with just a few clicks</li>
                <li>Track watering, health, and care routines</li>
                <li>Set up reminders and view upcoming plant needs</li>
                <li>
                  Enjoy a clean, plant-themed interface with dark/light mode
                </li>
                <li> Secure access through login & Google sign-in</li>
                <li>Update your profile and personalize your plant space</li>
              </ul>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
};

export default About;
