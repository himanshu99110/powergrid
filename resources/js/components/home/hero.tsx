import ThemeButton from '../common/theme-button';
import { motion, Variants } from 'framer-motion';
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
    type CarouselApi,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import Fade from 'embla-carousel-fade';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Gem, Rocket, Telescope } from 'lucide-react';
import { Link } from '@inertiajs/react';

const HEADINGS = [
    <span key="1">
        Powering India's <span className="text-accent">Green</span> Transition
    </span>,
    <span key="2">
        Innovating <span className="text-primary">Sustainable</span> Energy
    </span>,
    <span key="3">
        Building a <span className="text-accent-foreground">Brighter</span>{' '}
        Tomorrow
    </span>,
];

const BUTTONTEXT = ['Partner With Us', 'Contact Us', 'Explore'];

const CAROUSEL_DATA = [
    {
        title: (
            <>
                Building a{' '}
                <span className="text-accent-foreground">Brighter</span>{' '}
                Tomorrow
            </>
        ),
        desc: 'Building the critical energy transmission infrastructure that India needs — Extra high-voltage AC & HVDC transmission lines, Substations, HVDC terminals and FACTS installations.',
        buttonText: 'Explore',
        image: '/images/banner-2.png',
    },
    {
        title: (
            <>
                Powering India's <span className="text-accent">Green</span>{' '}
                Transition
            </>
        ),
        desc: 'Building the critical energy transmission infrastructure that India needs — Extra high-voltage AC & HVDC transmission lines, Substations, HVDC terminals and FACTS installations.',
        buttonText: 'Partner With Us',
        image: 'https://images.pexels.com/photos/17921806/pexels-photo-17921806.jpeg',
    },
    {
        title: (
            <>
                Innovating <span className="text-primary">Sustainable</span>{' '}
                Energy
            </>
        ),
        desc: 'Building the critical energy transmission infrastructure that India needs — Extra high-voltage AC & HVDC transmission lines, Substations, HVDC terminals and FACTS installations.',
        buttonText: 'Contact Us',
        image: 'images/banner-3.png',
    },
    {
        title: (
            <>
                Driving India's <span className="text-accent">Energy</span>{' '}
                Future
            </>
        ),
        desc: 'Building the critical energy transmission infrastructure that India needs — Extra high-voltage AC & HVDC transmission lines, Substations, HVDC terminals and FACTS installations.',
        buttonText: 'Discover More',
        image: '/images/india-map.png',
    },
];

const PILLARS = [
    {
        id: 'vision',
        label: 'Vision',
        icon: '/images/icons/mission.png',
        text: "To be the premier energy infrastructure platform, bridging the gap between complexity and execution to power India's sustainable and resilient future.",
        link: '/about-us#vision',
    },
    {
        id: 'mission',
        label: 'Mission',
        icon: '/images/icons/rocket.png',
        text: 'To identify, develop, and scale highly complex energy assets with precision and domain expertise, delivering long-term value to our stakeholders and communities.',
        link: '/about-us#mission',
    },
    {
        id: 'values',
        label: 'Values',
        icon: '/images/icons/value.png',
        text: 'Grounded in integrity, respect, and collaboration, we drive innovation in technology and execution to deliver lasting progress and meaningful social impact.',
        link: '#values',
    },
];

function Hero() {
    const [api, setApi] = useState<CarouselApi>();
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        if (!api) return;

        setCurrent(api.selectedScrollSnap());

        api.on('select', () => {
            setCurrent(api.selectedScrollSnap());
        });
    }, [api]);

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: 'easeOut' },
        },
    };

    return (
        // <div className="relative h-120 w-full min-[1400px]:h-192 md:h-174 lg:h-192">
        //     <video
        //         src="/images/power-5-b.mp4"
        //         autoPlay
        //         loop
        //         muted
        //         className="absolute inset-0 h-full w-full object-cover object-center"
        //     />
        //     <div className="absolute inset-0 bg-black/10"></div>
        //     <motion.div
        //         className="absolute top-1/2 z-10 flex w-full -translate-y-1/2 flex-col items-center p-8 text-center md:p-12 lg:p-16"
        //         variants={containerVariants}
        //         initial="hidden"
        //         animate="visible"
        //     >
        //         <motion.div
        //             variants={itemVariants}
        //             className="w-full overflow-hidden"
        //         >
        //             <Carousel
        //                 opts={{
        //                     loop: true,
        //                     watchDrag: false,
        //                     duration: 50,
        //                 }}
        //                 plugins={[
        //                     Autoplay({
        //                         delay: 4000,
        //                         stopOnInteraction: false,
        //                     }),
        //                     Fade(),
        //                 ]}
        //                 className="w-full"
        //             >
        //                 <CarouselContent>
        //                     {HEADINGS.map((headingElement, index) => (
        //                         <CarouselItem key={index}>
        //                             <h1 className="font-heading text-4xl text-white uppercase drop-shadow-lg md:text-6xl lg:text-8xl">
        //                                 {headingElement}
        //                             </h1>
        //                         </CarouselItem>
        //                     ))}
        //                 </CarouselContent>
        //             </Carousel>
        //         </motion.div>

        //         <motion.p
        //             variants={itemVariants}
        //             className="mx-auto mt-4 text-base text-white drop-shadow-md md:max-w-4xl md:text-xl"
        //         >
        //             Building the critical energy infrastructure that India needs
        //             — from high-voltage HVDC transmission lines to pumped hydro
        //             storage, from nuclear power to green hydrogen.
        //         </motion.p>

        //         <motion.p
        //             variants={itemVariants}
        //             className="mx-auto mt-2 mb-8 text-base font-bold text-white drop-shadow-md md:max-w-4xl md:text-xl"
        //         >
        //             Others talk about it.{' '}
        //             <span className="text-accent-foreground">We build it.</span>
        //         </motion.p>

        //         <motion.div variants={itemVariants}>
        //             <Carousel
        //                 opts={{
        //                     loop: true,
        //                     watchDrag: false,
        //                     duration: 50,
        //                 }}
        //                 plugins={[
        //                     Autoplay({
        //                         delay: 4000,
        //                         stopOnInteraction: false,
        //                     }),
        //                     Fade(),
        //                 ]}
        //                 className="w-full"
        //             >
        //                 <CarouselContent>
        //                     {BUTTONTEXT.map((text, index) => (
        //                         <CarouselItem key={index}>
        //                             <ThemeButton text={text} link='/contact-us' />
        //                         </CarouselItem>
        //                     ))}
        //                 </CarouselContent>
        //             </Carousel>
        //         </motion.div>
        //     </motion.div>
        // </div>
        <div className="relative h-140 w-full overflow-hidden min-[1400px]:h-192 md:h-174 lg:h-192">
            <motion.div
                initial={{ x: '100%', y: '-50%', opacity: 0 }}
                animate={{ x: 0, y: '-50%', opacity: 1 }}
                transition={{
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                    delay: 0.2,
                }}
                className="fl absolute top-1/2 right-3 z-30 hidden flex-col gap-2 rounded-l-xl bg-white p-2 md:right-0 md:gap-3 lg:flex"
            >
                {PILLARS.map(({ id, label, icon, text, link }, index) => (
                    <motion.div
                        key={id}
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                            duration: 0.4,
                            delay: 0.35 + index * 0.1,
                            ease: 'easeOut',
                        }}
                        className="group relative focus-within:z-40 hover:z-40"
                    >
                        <a
                            href={link}
                            aria-label={label}
                            className="flex h-14 w-14 shrink-0 cursor-pointer flex-col items-center justify-between rounded-sm bg-primary/10 py-2 text-black ring ring-primary/10 transition-all duration-300 ease-out group-hover:text-primary group-hover:ring-primary lg:h-17 lg:w-17"
                        >
                            {/* <span
                                aria-hidden="true"
                                style={{
                                    maskImage: `url(${icon})`,
                                    WebkitMaskImage: `url(${icon})`,
                                }}
                                className="inline-block h-5 w-5 bg-black [mask-size:contain] [mask-position:center] [mask-repeat:no-repeat] transition-colors duration-300 group-hover:bg-blue-600 md:h-7 md:w-7"
                            /> */}
                            <img
                                src={icon}
                                alt={label}
                                className="inline-block transition-all duration-300 group-hover:scale-115 md:h-7 md:w-7"
                            />
                            <p className="mb-0 text-xs font-semibold text-black transition-all duration-300 group-hover:text-primary">
                                {label}
                            </p>
                        </a>
                    </motion.div>
                ))}
            </motion.div>
            {/* <div className="hidden absolute top-1/2 right-3 z-30 lg:flex -translate-y-1/2 flex-col gap-2 rounded-lg bg-white/20 p-2 ring-2 ring-white backdrop-blur-lg md:right-4 md:gap-3">
                {PILLARS.map(({ id, label, icon, text, link }, index) => {
                    const isFirst = index === 0;
                    const isLast = index === PILLARS.length - 1;

                    const cardPosition = isFirst
                        ? 'top-0'
                        : isLast
                          ? 'bottom-0'
                          : 'top-1/2 -translate-y-1/2';

                    const arrowPosition = isFirst
                        ? 'top-[22px] -translate-y-1/2 md:top-[28px]'
                        : isLast
                          ? 'bottom-[22px] translate-y-1/2 md:bottom-[28px]'
                          : 'top-1/2 -translate-y-1/2';
                    return (
                        <div
                            key={id}
                            className="group relative focus-within:z-40 hover:z-40"
                        >
                            <Link
                                href={link}
                                aria-label={label}
                                className="flex h-14 w-14 shrink-0 cursor-pointer flex-col items-center justify-between rounded-sm bg-white/95 py-2 text-black ring-1 ring-black/5 backdrop-blur-md transition-all duration-300 ease-out group-focus-within:text-white group-hover:text-primary lg:h-18 lg:w-18"
                            >
                                <span
                                    aria-hidden="true"
                                    style={{
                                        maskImage: `url(${icon})`,
                                        WebkitMaskImage: `url(${icon})`,
                                    }}
                                    className="inline-block h-5 w-5 bg-black [mask-size:contain] [mask-position:center] [mask-repeat:no-repeat] transition-colors duration-300 group-hover:bg-blue-600 md:h-7 md:w-7"
                                />
                                <p className="mb-0 text-xs font-medium">
                                    {label}
                                </p>
                            </Link>

                            <div
                                className={`pointer-events-none invisible absolute right-full w-76 translate-x-2 pr-5 opacity-0 transition-all duration-300 ease-out group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:translate-x-0 group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:visible group-hover:translate-x-0 group-hover:opacity-100 ${cardPosition}`}
                            >
                                <div className="relative rounded-lg bg-white p-5 text-left shadow-[0_20px_50px_rgba(0,0,0,0.16)]">

                                    <span
                                        aria-hidden="true"
                                        className={`absolute left-full border-y-10 border-l-10 border-y-transparent border-l-white ${arrowPosition}`}
                                    />

                                    <h3 className="text-lg font-semibold tracking-wide text-black uppercase">
                                        {label}
                                    </h3>

                                    <p className="mt-2 text-sm leading-relaxed text-gray-800">
                                        {text}
                                    </p>

                                    <div className="mt-4 border-t border-gray-100 pt-3">
                                        <Link
                                            href={link}
                                            className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-accent-foreground transition-colors hover:opacity-80"
                                        >
                                            <span>Explore</span>
                                            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div> */}
            <Carousel
                setApi={setApi}
                opts={{ loop: true, watchDrag: true, duration: 50 }}
                plugins={[
                    Autoplay({ delay: 8000, stopOnInteraction: false }),
                    Fade(),
                ]}
                className="h-full w-full [&>div]:h-full"
            >
                <CarouselContent className="h-full">
                    {CAROUSEL_DATA.map((slide, index) => (
                        <CarouselItem
                            key={index}
                            className="relative h-full w-full"
                        >
                            {/* Background Image */}
                            <img
                                src={slide.image}
                                alt={`Slide ${index + 1}`}
                                className="absolute inset-0 h-full w-full object-cover object-center select-none"
                            />
                            <div className="absolute inset-0 bg-black/10 select-none"></div>

                            {/* Content */}
                            <motion.div
                                className="absolute top-1/2 z-10 flex w-full -translate-y-1/2 flex-col items-center p-8 text-center select-none md:p-12 lg:p-16"
                                variants={containerVariants}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                            >
                                <motion.div
                                    variants={itemVariants}
                                    className="w-full overflow-hidden"
                                >
                                    <h1 className="font-heading text-4xl text-white uppercase drop-shadow-lg md:text-6xl lg:text-8xl">
                                        {slide.title}
                                    </h1>
                                </motion.div>

                                <motion.p
                                    variants={itemVariants}
                                    className="mx-auto mt-4 text-base text-white drop-shadow-md md:max-w-4xl md:text-xl"
                                >
                                    {slide.desc}
                                </motion.p>

                                {/* Static text you had in your original code */}
                                <motion.p
                                    variants={itemVariants}
                                    className="mx-auto mt-2 mb-8 text-base font-bold text-white drop-shadow-md md:max-w-4xl md:text-xl"
                                >
                                    Others talk about it.{' '}
                                    <span className="text-accent-foreground">
                                        We build it.
                                    </span>
                                </motion.p>

                                <motion.div variants={itemVariants}>
                                    <ThemeButton
                                        text={slide.buttonText}
                                        link="/contact-us"
                                    />
                                </motion.div>
                            </motion.div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                {/* <CarouselPrevious className="absolute top-1/2 left-4 z-20 h-11 w-11 -translate-y-1/2 border-none bg-white/20 text-white ring ring-white backdrop-blur-sm transition-all hover:bg-white/70 sm:left-8 md:h-14 md:w-14" />
                <CarouselNext className="absolute top-1/2 right-4 z-20 h-11 w-11 -translate-y-1/2 border-none bg-white/20 text-white ring ring-white backdrop-blur-sm transition-all hover:bg-white/70 sm:right-8 md:h-14 md:w-14" /> */}
            </Carousel>
            <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-3 md:bottom-16">
                {CAROUSEL_DATA.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => api?.scrollTo(index)}
                        aria-label={`Go to slide ${index + 1}`}
                        className={`h-2.5 rounded-full transition-all duration-300 sm:h-3.5 ${
                            current === index
                                ? 'w-6 bg-accent-foreground sm:w-8'
                                : 'w-2.5 bg-white/50 hover:bg-white/80 sm:w-3.5'
                        }`}
                    />
                ))}
            </div>
        </div>
    );
}

export default Hero;
