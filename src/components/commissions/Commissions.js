import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { useState, useEffect } from "react";
import './Commissions.css';
import Head from "../Head/Head";

const Commissions = () => {
    const [type, setType] = useState("Mini");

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
    }, [type]);

    return (
        <>
            <Head
                head="Komisje"
                desc="desc"
            />
            <div id="commissions-header">
                <div id="com-body">
                    <div className="commission-types">
                        <button onClick={() => setType("Mini")} className={type === "Mini" ? "active" : ""}>Mini</button>
                        <button onClick={() => setType("Traditional")} className={type === "Traditional" ? "active" : ""}>Traditional</button>
                        <button onClick={() => setType("Digital")} className={type === "Digital" ? "active" : ""}>Digital</button>
                    </div>
                </div>

                {type === "Mini" &&
                    <section id="mini-section">
                        <section className="level fade-in">
                            <Swiper
                                modules={[Autoplay]}
                                className="fade-in"
                                spaceBetween={10}
                                slidesPerView={1}
                                autoplay={{
                                    delay: 3000,
                                    disableOnInteraction: false
                                }}
                                loop={true}
                                style={{ maxWidth: '500px', maxHeight: '500px' }}
                            >
                                <SwiperSlide className="card">
                                    <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748981062/4904d891c2c8aad4bd10beb7fed6bbf4_cjmtcy.jpg" alt="Miniatura 1" className="carousel-img" />
                                </SwiperSlide>
                                <SwiperSlide className="card">
                                    <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748980738/61c86b5e440d231fba36ae292b71da1a_ugtqxj.jpg" alt="Miniatura 2" className="carousel-img" />
                                </SwiperSlide>
                                <SwiperSlide className="card">
                                    <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748980459/iznivv5t64ngguheye6q.jpg" alt="Miniatura 3" className="carousel-img" />
                                </SwiperSlide>
                            </Swiper>
                            <div className="level-desc">
                                <h1>Level 1 – 45 EUR</h1>
                                <p>Prosty prosty szkic głowy lub popiersia z podstawowym cieniowaniem. Idealny na szybki portret postaci lub avatar.</p>
                            </div>
                        </section>
                        <section className="level fade-in">
                            <Swiper
                                modules={[Autoplay]}
                                className="fade-in"
                                spaceBetween={10}
                                slidesPerView={1}
                                autoplay={{
                                    delay: 3000,
                                    disableOnInteraction: false
                                }}
                                loop={true}
                                style={{ maxWidth: '500px', maxHeight: '500px' }}
                            >
                                <SwiperSlide className="card">
                                    <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748981062/4904d891c2c8aad4bd10beb7fed6bbf4_cjmtcy.jpg" alt="Miniatura 1" className="carousel-img" />
                                </SwiperSlide>
                                <SwiperSlide className="card">
                                    <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748980738/61c86b5e440d231fba36ae292b71da1a_ugtqxj.jpg" alt="Miniatura 2" className="carousel-img" />
                                </SwiperSlide>
                                <SwiperSlide className="card">
                                    <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748980459/iznivv5t64ngguheye6q.jpg" alt="Miniatura 3" className="carousel-img" />
                                </SwiperSlide>
                            </Swiper>
                            <div className="level-desc">
                                <h1>Level 2 – 85 EUR</h1>
                                <p>Szczegółowy portret z kolorami, światłem i tłem w stylu „minimal”. Zawiera poprawki na życzenie.</p>
                            </div>
                        </section>
                        <section className="level fade-in">
                            <Swiper
                                modules={[Autoplay]}
                                className="fade-in"
                                spaceBetween={10}
                                slidesPerView={1}
                                autoplay={{
                                    delay: 3000,
                                    disableOnInteraction: false
                                }}
                                loop={true}
                                style={{ maxWidth: '500px', maxHeight: '500px' }}
                            >
                                <SwiperSlide className="card">
                                    <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748981062/4904d891c2c8aad4bd10beb7fed6bbf4_cjmtcy.jpg" alt="Miniatura 1" className="carousel-img" />
                                </SwiperSlide>
                                <SwiperSlide className="card">
                                    <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748980738/61c86b5e440d231fba36ae292b71da1a_ugtqxj.jpg" alt="Miniatura 2" className="carousel-img" />
                                </SwiperSlide>
                                <SwiperSlide className="card">
                                    <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748980459/iznivv5t64ngguheye6q.jpg" alt="Miniatura 3" className="carousel-img" />
                                </SwiperSlide>
                            </Swiper>
                            <div className="level-desc">
                                <h1>Level 3 – 130 EUR</h1>
                                <p>Kompletna kompozycja: pełna postać, dynamiczna poza, pełne tło. Format gotowy do druku lub do użytku cyfrowego.</p>
                            </div>
                        </section>
                    </section>
                }

                {type === "Traditional" &&
                    <section id="mini-section">
                        <section className="level fade-in">
                            <Swiper
                                modules={[Autoplay]}
                                className="fade-in"
                                spaceBetween={10}
                                slidesPerView={1}
                                autoplay={{
                                    delay: 3000,
                                    disableOnInteraction: false
                                }}
                                loop={true}
                                style={{ maxWidth: '500px', maxHeight: '500px' }}
                            >
                                <SwiperSlide className="card">
                                    <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748981062/4904d891c2c8aad4bd10beb7fed6bbf4_cjmtcy.jpg" alt="Miniatura 1" className="carousel-img" />
                                </SwiperSlide>
                                <SwiperSlide className="card">
                                    <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748980738/61c86b5e440d231fba36ae292b71da1a_ugtqxj.jpg" alt="Miniatura 2" className="carousel-img" />
                                </SwiperSlide>
                                <SwiperSlide className="card">
                                    <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748980459/iznivv5t64ngguheye6q.jpg" alt="Miniatura 3" className="carousel-img" />
                                </SwiperSlide>
                            </Swiper>
                            <div className="level-desc">
                                <h1>Level 1 – 60 EUR</h1>
                                <p>Szkic ołówkiem lub tuszem, wykonany na papierze wysokiej jakości. Skan lub oryginał (za dopłatą).</p>
                            </div>
                        </section>
                        <section className="level fade-in">
                            <Swiper
                                modules={[Autoplay]}
                                className="fade-in"
                                spaceBetween={10}
                                slidesPerView={1}
                                autoplay={{
                                    delay: 3000,
                                    disableOnInteraction: false
                                }}
                                loop={true}
                                style={{ maxWidth: '500px', maxHeight: '500px' }}
                            >
                                <SwiperSlide className="card">
                                    <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748981062/4904d891c2c8aad4bd10beb7fed6bbf4_cjmtcy.jpg" alt="Miniatura 1" className="carousel-img" />
                                </SwiperSlide>
                                <SwiperSlide className="card">
                                    <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748980738/61c86b5e440d231fba36ae292b71da1a_ugtqxj.jpg" alt="Miniatura 2" className="carousel-img" />
                                </SwiperSlide>
                                <SwiperSlide className="card">
                                    <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748980459/iznivv5t64ngguheye6q.jpg" alt="Miniatura 3" className="carousel-img" />
                                </SwiperSlide>
                            </Swiper>
                            <div className="level-desc">
                                <h1>Level 2 – 120 EUR</h1>
                                <p>Kolorowana ilustracja tradycyjna (akwarele lub markery). Możliwość personalizacji detali oraz tła.</p>
                            </div>
                        </section>
                        <section className="level fade-in">
                            <Swiper
                                modules={[Autoplay]}
                                className="fade-in"
                                spaceBetween={10}
                                slidesPerView={1}
                                autoplay={{
                                    delay: 3000,
                                    disableOnInteraction: false
                                }}
                                loop={true}
                                style={{ maxWidth: '500px', maxHeight: '500px' }}
                            >
                                <SwiperSlide className="card">
                                    <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748981062/4904d891c2c8aad4bd10beb7fed6bbf4_cjmtcy.jpg" alt="Miniatura 1" className="carousel-img" />
                                </SwiperSlide>
                                <SwiperSlide className="card">
                                    <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748980738/61c86b5e440d231fba36ae292b71da1a_ugtqxj.jpg" alt="Miniatura 2" className="carousel-img" />
                                </SwiperSlide>
                                <SwiperSlide className="card">
                                    <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748980459/iznivv5t64ngguheye6q.jpg" alt="Miniatura 3" className="carousel-img" />
                                </SwiperSlide>
                            </Swiper>
                            <div className="level-desc">
                                <h1>Level 3 – 190 EUR</h1>
                                <p>Duży format, pełna scena, złożona kompozycja. Idealna do oprawienia lub jako prezent. Limitowane zamówienia.</p>
                            </div>
                        </section>
                    </section>
                }

                {type === "Digital" &&
                    <section id="mini-section">
                        <section className="level fade-in">
                            <Swiper
                                modules={[Autoplay]}
                                className="fade-in"
                                spaceBetween={10}
                                slidesPerView={1}
                                autoplay={{
                                    delay: 3000,
                                    disableOnInteraction: false
                                }}
                                loop={true}
                                style={{ maxWidth: '500px', maxHeight: '500px' }}
                            >
                                <SwiperSlide className="card">
                                    <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748981062/4904d891c2c8aad4bd10beb7fed6bbf4_cjmtcy.jpg" alt="Miniatura 1" className="carousel-img" />
                                </SwiperSlide>
                                <SwiperSlide className="card">
                                    <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748980738/61c86b5e440d231fba36ae292b71da1a_ugtqxj.jpg" alt="Miniatura 2" className="carousel-img" />
                                </SwiperSlide>
                                <SwiperSlide className="card">
                                    <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748980459/iznivv5t64ngguheye6q.jpg" alt="Miniatura 3" className="carousel-img" />
                                </SwiperSlide>
                            </Swiper>
                            <div className="level-desc">
                                <h1>Level 1 – 50 EUR</h1>
                                <p>Digital sketch z podstawowym kolorem. Dobry wybór na szybki koncept postaci lub stylizowaną ilustrację.</p>
                            </div>
                        </section>
                        <section className="level fade-in">
                            <Swiper
                                modules={[Autoplay]}
                                className="fade-in"
                                spaceBetween={10}
                                slidesPerView={1}
                                autoplay={{
                                    delay: 3000,
                                    disableOnInteraction: false
                                }}
                                loop={true}
                                style={{ maxWidth: '500px', maxHeight: '500px' }}
                            >
                               <SwiperSlide className="card">
                                    <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748981062/4904d891c2c8aad4bd10beb7fed6bbf4_cjmtcy.jpg" alt="Miniatura 1" className="carousel-img" />
                                </SwiperSlide>
                                <SwiperSlide className="card">
                                    <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748980738/61c86b5e440d231fba36ae292b71da1a_ugtqxj.jpg" alt="Miniatura 2" className="carousel-img" />
                                </SwiperSlide>
                                <SwiperSlide className="card">
                                    <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748980459/iznivv5t64ngguheye6q.jpg" alt="Miniatura 3" className="carousel-img" />
                                </SwiperSlide>
                            </Swiper>
                            <div className="level-desc">
                                <h1>Level 2 – 100 EUR</h1>
                                <p>W pełni pokolorowana ilustracja z prostym tłem. Styl dopasowany do Twoich oczekiwań (anime, semi-realistic itd).</p>
                            </div>
                        </section>
                        <section className="level fade-in">
                            <Swiper
                                modules={[Autoplay]}
                                className="fade-in"
                                spaceBetween={10}
                                slidesPerView={1}
                                autoplay={{
                                    delay: 3000,
                                    disableOnInteraction: false
                                }}
                                loop={true}
                                style={{ maxWidth: '500px', maxHeight: '500px' }}
                            >
                                <SwiperSlide className="card">
                                    <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748981062/4904d891c2c8aad4bd10beb7fed6bbf4_cjmtcy.jpg" alt="Miniatura 1" className="carousel-img" />
                                </SwiperSlide>
                                <SwiperSlide className="card">
                                    <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748980738/61c86b5e440d231fba36ae292b71da1a_ugtqxj.jpg" alt="Miniatura 2" className="carousel-img" />
                                </SwiperSlide>
                                <SwiperSlide className="card">
                                    <img src="https://res.cloudinary.com/dkpdlrwvw/image/upload/v1748980459/iznivv5t64ngguheye6q.jpg" alt="Miniatura 3" className="carousel-img" />
                                </SwiperSlide>
                            </Swiper>
                            <div className="level-desc">
                                <h1>Level 3 – 160 EUR</h1>
                                <p>Zaawansowana scena z postaciami, dynamicznym światłem i pełnym otoczeniem. Format do social mediów, druku i więcej.</p>
                            </div>
                        </section>
                    </section>
                }
            </div>
        </>
    );
};

export default Commissions;
