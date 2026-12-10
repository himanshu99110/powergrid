import {
    Carousel,
    CarouselContent,
    CarouselItem,
    type CarouselApi,
} from '@/components/ui/carousel';
import { cn } from '@/lib/utils';
import Autoplay from 'embla-carousel-autoplay';
import Fade from 'embla-carousel-fade';
import { motion, Variants } from 'framer-motion';
import { useEffect, useState } from 'react';
import ThemeButton from '../common/theme-button';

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
        image: '/images/banner-4.avif',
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

const PILLARSTWO = [
    {
        id: 'vision',
        label: 'Vision',
        tagline:
            'To be the premier energy infrastructure platform, bridging the gap between complexity and execution.',
        icon: '/images/icons/target.png',
        text: "To be the premier energy infrastructure platform, bridging the gap between complexity and execution to power India's sustainable and resilient future. We envision a smarter, more connected energy ecosystem driven by innovation, operational excellence, and sustainable infrastructure that creates long-term value for communities, industries, and future generations.",
        link: '/about-us#vision',
    },
    {
        id: 'mission',
        label: 'Mission',
        tagline:
            'To identify, develop, and scale highly complex energy assets with precision and domain expertise.',
        icon: '/images/icons/mission-2.png',
        text: 'To identify, develop, and scale highly complex energy assets with precision and domain expertise, delivering long-term value to our stakeholders and communities. We are committed to transforming the energy landscape through strategic investments, innovative solutions, and efficient project execution with a forward-thinking approach that combines technical excellence.',
        link: '/about-us#mission',
    },
];

function PillarDock() {
    return (
        <div className="absolute inset-x-18 bottom-0 z-30 hidden items-end md:flex">
            {PILLARSTWO.map(({ id, label, icon, text, link, tagline }) => (
                <div
                    key={id}
                    tabIndex={0}
                    className={cn(
                        'group pillar relative flex w-1/2 items-start gap-6 bg-white/85 px-8 py-5 transition-all duration-300 outline-none hover:rounded-t-2xl lg:px-10',
                        id == 'vision' ? 'rounded-tl-2xl' : 'rounded-tr-2xl',
                    )}
                >
                    <div>
                        <div className="flex">
                            <h3 className="flex-1 items-center font-heading text-3xl text-black">
                                Our {label}
                            </h3>
                            <div className="absolute top-1 right-3">
                                <span
                                    aria-hidden="true"
                                    className="block h-12 w-12 bg-[#1b8a5a] [mask-size:contain] [mask-position:center] [mask-repeat:no-repeat]"
                                    style={{
                                        maskImage: `url(${icon})`,
                                        WebkitMaskImage: `url(${icon})`,
                                    }}
                                />
                            </div>
                        </div>

                        <div className="mt-2 grid grid-cols-1 grid-rows-[1fr] text-sm text-black transition-all duration-500 ease-in-out group-hover:grid-rows-[0fr] group-hover:opacity-0 lg:text-base">
                            <div className="overflow-hidden">
                                <p
                                    aria-hidden="true"
                                    className="mb-0 line-clamp-2"
                                >
                                    {tagline}
                                </p>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 grid-rows-[0fr] opacity-0 transition-all duration-500 ease-in-out group-hover:grid-rows-[1fr] group-hover:opacity-100">
                            <div className="overflow-hidden pr-4">
                                <p className="text-sm text-black lg:text-base">
                                    {text}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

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
        <div className="custom-border-bottom-200 relative h-140 w-full overflow-hidden min-[1400px]:h-192 md:h-174 lg:h-192">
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
                            <img
                                src={slide.image}
                                alt={`Slide ${index + 1}`}
                                className="absolute inset-0 h-full w-full object-cover object-center select-none"
                            />
                            <div className="absolute inset-0 bg-black/10 select-none"></div>

                            {/* Content */}
                            <motion.div
                                className="absolute top-1/2 z-10 flex w-full -translate-y-1/2 flex-col items-center p-8 text-center select-none md:p-12 lg:-mt-12 lg:p-16"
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
                                    className="mx-auto mt-2 text-base text-white drop-shadow-md md:max-w-4xl md:text-xl"
                                >
                                    {slide.desc}
                                </motion.p>

                                {/* Static text you had in your original code */}
                                <motion.p
                                    variants={itemVariants}
                                    className="mx-auto mb-6 text-base font-bold text-white drop-shadow-md md:max-w-4xl md:text-xl"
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
            </Carousel>
            <div className="absolute bottom-8 left-1/2 z-20 flex md:hidden -translate-x-1/2 gap-3 md:bottom-16">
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
            <PillarDock />
        </div>
    );
}

export default Hero;
