import {useEffect} from "react";
import './Home.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import Head from "../Head/Head";
import Footer from "../footer/Footer";
import { Autoplay } from 'swiper/modules';


const Home = () => {

    useEffect(() => {
        const elements = document.querySelectorAll('.fade-in');
        
        const observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.1 });
      
        elements.forEach(el => observer.observe(el));
      
        return () => observer.disconnect();
      }, []);



    return (
        <>
            <Head
                head="Hero Section"
                desc="desc"
            />
            <section id="aboutme" >
                <h1 className="fade-in">O mnie</h1>
                <p className="fade-in">
                    Jestem artystą z pasją do szczegółu. Od maleńkich figurek po wielkoformatowe obrazy — każdy projekt to dla mnie wyzwanie i szansa na pokazanie kunsztu. Pracuję zarówno tradycyjnie, jak i cyfrowo, zawsze z chirurgiczną precyzją.
                </p>
            </section>

            <section id="sections">
                <section className="art-section">
                    <h1 className="fade-in">Miniatury</h1>
                    <div className="sum fade-in">
                        <p>Figurki, dioramy i scenki — skala 6 mm do 75 mm. Każdy detal ma znaczenie.</p>
                        <Swiper
                            modules={[Autoplay]}
                            className="fade-in"
                            spaceBetween={10}
                            slidesPerView={3}
                            autoplay={{
                                delay: 3000,
                                disableOnInteraction: false
                            }}
                            loop={true}
                            breakpoints={{
                                900: {
                                    slidesPerView: 3,
                                },
                                600: {
                                    slidesPerView: 2,
                                },
                                0: {
                                    slidesPerView: 1,
                                },
                            }}
                            style={{ maxWidth: '900px', maxHeight: '300px'}}
                        >
                            <SwiperSlide className="card">
                                <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748979723/ettjctuwezhsdztxayn4.jpg" alt="Miniatura 1" className="carousel-img"/>
                            </SwiperSlide>
                            <SwiperSlide className="card">
                                <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748979675/mtqrugfqfyibilwsh4cx.jpg" alt="Miniatura 2" className="carousel-img"/>
                            </SwiperSlide>
                            <SwiperSlide className="card">
                                <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748979628/exkmn4oyelxqtr9eupxw.jpg" alt="Miniatura 3" className="carousel-img"/>
                            </SwiperSlide>
                            {/* <SwiperSlide className="card">
                                <img src="/images/mini1.jpg" alt="Miniatura 1" className="carousel-img"/>
                            </SwiperSlide>
                            <SwiperSlide className="card">
                                <img src="/images/mini2.jpg" alt="Miniatura 2" className="carousel-img"/>
                            </SwiperSlide>
                            <SwiperSlide className="card">
                                <img src="/images/mini1.jpg" alt="Miniatura 3" className="carousel-img"/>
                            </SwiperSlide>
                            <SwiperSlide className="card">
                                <img src="/images/mini1.jpg" alt="Miniatura 1" className="carousel-img"/>
                            </SwiperSlide>
                            <SwiperSlide className="card">
                                <img src="/images/mini2.jpg" alt="Miniatura 2" className="carousel-img"/>
                            </SwiperSlide>
                            <SwiperSlide className="card">
                                <img src="/images/mini1.jpg" alt="Miniatura 3" className="carousel-img"/>
                            </SwiperSlide> */}
                        </Swiper>
                    </div>
                </section>

                <section className="art-section">
                    <h1 className="fade-in">Tradycyjne malarstwo</h1>
                    <div className="sum fade-in">
                        <p>Akryl, olej, tusz. Portrety, pejzaże, abstrakcje — pachnące farbą płótna.</p>
                        <Swiper
                            modules={[Autoplay]}
                            className="fade-in"
                            spaceBetween={10}
                            slidesPerView={3}
                            autoplay={{
                                delay: 3000,
                                disableOnInteraction: false
                            }}
                            loop={true}
                            breakpoints={{
                                320: { slidesPerView: 1 },
                                640: { slidesPerView: 2 },
                                768: { slidesPerView: 3 }
                            }}
                            style={{ maxWidth: '900px', maxHeight: '300px'}}
                        >
                            <SwiperSlide className="card">
                                <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748980738/a5e12754494f7fdd61f96f3001414c57_1_gnadic.jpg" alt="Miniatura 1" className="carousel-img"/>
                            </SwiperSlide>
                            <SwiperSlide className="card">
                                <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748980738/61c86b5e440d231fba36ae292b71da1a_ugtqxj.jpg" alt="Miniatura 2" className="carousel-img"/>
                            </SwiperSlide>
                            <SwiperSlide className="card">
                                <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748980737/25768bc1f1b7fc75d193291a1850b863_kdbzl8.jpg" alt="Miniatura 3" className="carousel-img"/>
                            </SwiperSlide>
                            {/* <SwiperSlide className="card">
                                <img src="/images/mini1.jpg" alt="Miniatura 1" className="carousel-img"/>
                            </SwiperSlide>
                            <SwiperSlide className="card">
                                <img src="/images/mini2.jpg" alt="Miniatura 2" className="carousel-img"/>
                            </SwiperSlide>
                            <SwiperSlide className="card">
                                <img src="/images/mini1.jpg" alt="Miniatura 3" className="carousel-img"/>
                            </SwiperSlide>
                            <SwiperSlide className="card">
                                <img src="/images/mini1.jpg" alt="Miniatura 1" className="carousel-img"/>
                            </SwiperSlide>
                            <SwiperSlide className="card">
                                <img src="/images/mini2.jpg" alt="Miniatura 2" className="carousel-img"/>
                            </SwiperSlide>
                            <SwiperSlide className="card">
                                <img src="/images/mini1.jpg" alt="Miniatura 3" className="carousel-img"/>
                            </SwiperSlide> */}
                        </Swiper>
                    </div>
                    
                </section>
                <section className="art-section">
                    <h1 className="fade-in">Cyfrowa sztuka</h1>
                    <div className="sum fade-in">
                        <p>Ilustracje, concept arty i grafiki — światło, cień, klimat na ekranie.</p>
                        <Swiper
                            modules={[Autoplay]}
                            className="fade-in"
                            spaceBetween={10}
                            slidesPerView={3}
                            autoplay={{
                                delay: 3000,
                                disableOnInteraction: false
                            }}
                            loop={true}
                            breakpoints={{
                                320: { slidesPerView: 1 },
                                640: { slidesPerView: 2 },
                                768: { slidesPerView: 3 }
                            }}
                            style={{ maxWidth: '900px', maxHeight: '300px'}}
                        >
                            <SwiperSlide className="card">
                                <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748981062/4904d891c2c8aad4bd10beb7fed6bbf4_cjmtcy.jpg" alt="Miniatura 1" className="carousel-img"/>
                            </SwiperSlide>
                            <SwiperSlide className="card">
                                <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748981018/192cde5bbea8082be0f6d37001802e0d_dzgub0.jpg" alt="Miniatura 2" className="carousel-img"/>
                            </SwiperSlide>
                            <SwiperSlide className="card">
                                <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748981018/4c88bf42a85dde8ab7aae8bdbdf45e44_wci001.jpg" alt="Miniatura 3" className="carousel-img"/>
                            </SwiperSlide>
                            {/* <SwiperSlide className="card">
                                <img src="/images/mini1.jpg" alt="Miniatura 1" className="carousel-img"/>
                            </SwiperSlide>
                            <SwiperSlide className="card">
                                <img src="/images/mini2.jpg" alt="Miniatura 2" className="carousel-img"/>
                            </SwiperSlide>
                            <SwiperSlide className="card">
                                <img src="/images/mini1.jpg" alt="Miniatura 3" className="carousel-img"/>
                            </SwiperSlide>
                            <SwiperSlide className="card">
                                <img src="/images/mini1.jpg" alt="Miniatura 1" className="carousel-img"/>
                            </SwiperSlide>
                            <SwiperSlide className="card">
                                <img src="/images/mini2.jpg" alt="Miniatura 2" className="carousel-img"/>
                            </SwiperSlide>
                            <SwiperSlide className="card">
                                <img src="/images/mini1.jpg" alt="Miniatura 3" className="carousel-img"/>
                            </SwiperSlide> */}
                        </Swiper>
                    </div>
                    
                </section>
            </section>

            <Footer/>
        </>
    )
};

export default Home;
