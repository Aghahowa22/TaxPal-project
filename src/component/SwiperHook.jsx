import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const SwiperHook = () => {
  const images = [
    {
      id: 4,
      name: "swiperImage4",
      url: "/src/assets/tax.jpg",
    },
    {
      id: 1,
      name: "swiperImage1",
      url: "/src/assets/close-meeting.jpg",
    },

    {
      id: 3,
      name: "swiperImage3",
      url: "/src/assets/team-consulting.jpg",
    },

    {
      id: 5,
      name: "swiperImage5",
      url: "/src/assets/team-meeting.jpg",
    },
    {
      id: 2,
      name: "swiperImage2",
      url: "/src/assets/forgot-password.jpg",
    },
  ];
  return (
    <div>
      <div className="w-2xl">
        <Swiper
          className="mySwiper"
          modules={[Navigation, Pagination, Autoplay]}
          navigation={true}
          pagination={{ clickable: true }}
          loop={true}
          lazyPreloadPrevNext={1}
          lazyPreloaderClass="swiper-lazy-preloader"
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
        >
          {images.map((item) => {
            return (
              <SwiperSlide key={item.id}>
                <img loading="lazy" className="rounded-lg" src={item.url} alt="" />
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </div>
  );
};

export default SwiperHook;
