import PageBanner from '@/components/common/page-banner';
import TopLabel from '@/components/common/top-label';
import Footer from '@/components/footer';
import MaxWidthWrapper from '@/components/max-width-wrapper';
import { NavbarThree } from '@/components/navbar-3';
import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    ArrowRight
} from 'lucide-react';
import { useRef } from 'react';
import { events } from './events';


export default function LifeAtCubeGrid() {
    const videoRef = useRef<HTMLVideoElement>(null);
    // const [isPlaying, setIsPlaying] = useState(false);
    

    // const handlePlay = async () => {
    //     if (!videoRef.current) return;

    //     try {
    //         if (videoRef.current.paused) {
    //             await videoRef.current.play();
    //             setIsPlaying(true);
    //         } else {
    //             videoRef.current.pause();
    //             setIsPlaying(false);
    //         }
    //     } catch (error) {
    //         console.error('Video could not be played:', error);
    //     }
    // };

    return (
        <>
            <NavbarThree />
            <PageBanner title="Life@CubeGrid" image="/images/life-at-3.png" />
            <MaxWidthWrapper className="pt-10 pb-10 md:pt-24 md:pb-20">
                <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-24">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.6 }}
                        className="order-2 flex flex-col items-center justify-center text-center md:items-start md:text-start lg:order-2"
                    >
                        <TopLabel text="working at cubegrid" />
                        <h2>
                            We turn ambition into innovation with clean energy
                            delivery.
                        </h2>
                        <p>
                            At CubeGrid, that is the work. We plan and build
                            India's most critical transmission infrastructure —
                            projects that power millions, enable renewable
                            energy at scale, and demand the best of every person
                            involved. Our teams bring engineering depth,
                            stakeholder empathy, and an unrelenting drive to
                            deliver. If you are drawn to work that is difficult
                            by design and meaningful by outcome, CubeGrid is
                            where you belong.
                        </p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="order-1 h-full w-full overflow-hidden rounded-xl lg:order-2 lg:rounded-3xl"
                    >
                        <img
                            src="/images/life-at-3.avif"
                            alt="Aerial view of winding forest road"
                            className="h-full w-full object-cover"
                        />
                    </motion.div>
                </div>
            </MaxWidthWrapper>
            <MaxWidthWrapper className="pt-8 pb-10 lg:pt-12 lg:pb-24">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.5 }}
                    className="mb-8 flex flex-col items-center text-center md:mb-12"
                >
                    <h2>why CubeGrid?</h2>
                    <p className="md:max-w-3xl md:text-lg">
                        CubeGrid's global workforce of over 360 dedicated
                        professionals is driven by a passion for enhancing
                        essential infrastructure assets that will lead to a
                        higher quality of life for all.
                    </p>
                </motion.div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:h-190 md:grid-cols-6 md:grid-rows-12">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="min-h-80 sm:col-span-2 md:col-span-4 md:row-span-7 md:min-h-0"
                    >
                        <div className="group relative flex h-full w-full flex-col justify-end overflow-hidden rounded-xl bg-gray-200 md:block">
                            <img
                                src="/images/people-first.jpg"
                                alt="People First"
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/55 to-transparent md:via-black/35" />
                            <div className="relative z-10 m-3 overflow-hidden rounded-md text-white md:absolute md:right-3 md:bottom-3 md:left-3 md:m-0">
                                <div className="relative z-10 p-3 md:p-4">
                                    <h3 className="mb-0 font-heading text-xl drop-shadow-sm md:text-2xl">
                                        We take a rigorous & analytical approach
                                        to risk
                                    </h3>
                                </div>
                                <div className="max-h-none overflow-hidden transition-all duration-1000 ease-out md:max-h-0 md:group-hover:max-h-50">
                                    <p className="mb-0 px-3 pb-3 text-sm font-medium drop-shadow-sm md:px-4 md:pb-4 md:text-base">
                                        We take a deeply analytical approach to
                                        investing and have a carefully curated
                                        risk management framework. One of our
                                        risk management tools includes a “double
                                        underwrite” methodology, where an
                                        entirely separate team reviews a deal
                                        team's analysis and proposal.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="min-h-72 md:col-span-2 md:row-span-6 md:min-h-0"
                    >
                        <div className="group relative flex h-full w-full flex-col justify-end overflow-hidden rounded-xl bg-gray-200 md:block">
                            <img
                                src="images/gallery/site-3.jpeg"
                                alt="People First"
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/55 to-transparent md:via-black/35" />
                            <div className="relative z-10 m-3 overflow-hidden rounded-md text-white md:absolute md:right-3 md:bottom-3 md:left-3 md:m-0">
                                <div className="relative z-10 p-3 md:p-4">
                                    <h3 className="mb-0 font-heading text-xl drop-shadow-sm md:text-2xl">
                                        People First
                                    </h3>
                                </div>
                                <div className="max-h-none overflow-hidden transition-all duration-1000 ease-out md:max-h-0 md:group-hover:max-h-50">
                                    <p className="mb-0 px-3 pb-3 text-sm font-medium drop-shadow-sm md:px-4 md:pb-4 md:text-base">
                                        Performance is built on people, powered
                                        by trust and respect
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="min-h-72 md:col-span-2 md:row-span-6 md:min-h-0"
                    >
                        <div className="group relative flex h-full w-full flex-col justify-end overflow-hidden rounded-xl bg-gray-200 md:block">
                            <img
                                src="/images/global.jpg"
                                alt="People First"
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/55 to-transparent md:via-black/35" />
                            <div className="relative z-10 m-3 overflow-hidden rounded-md text-white md:absolute md:right-3 md:bottom-3 md:left-3 md:m-0">
                                <div className="relative z-10 p-3 md:p-4">
                                    <h3 className="mb-0 font-heading text-xl drop-shadow-sm md:text-2xl">
                                        We value global perspectives and local
                                        insights
                                    </h3>
                                </div>
                                <div className="max-h-none overflow-hidden transition-all duration-1000 ease-out md:max-h-0 md:group-hover:max-h-50">
                                    <p className="mb-0 px-3 pb-3 text-sm font-medium drop-shadow-sm md:px-4 md:pb-4 md:text-base">
                                        We have a global network of nine
                                        offices, but we also value local
                                        insights that offer operational,
                                        technical, and regulatory insights that
                                        give us an advantage.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="min-h-72 md:col-span-2 md:row-span-5 md:min-h-0"
                    >
                        <div className="group relative flex h-full w-full flex-col justify-end overflow-hidden rounded-xl bg-gray-200 md:block">
                            <img
                                src="images/transmission-infra.jpg"
                                alt="People First"
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/55 to-transparent md:via-black/35" />
                            <div className="relative z-10 m-3 overflow-hidden rounded-md text-white md:absolute md:right-3 md:bottom-3 md:left-3 md:m-0">
                                <div className="relative z-10 p-3 md:p-4">
                                    <h3 className="mb-0 font-heading text-xl drop-shadow-sm md:text-2xl">
                                        We are business builders at our core
                                    </h3>
                                </div>
                                <div className="max-h-none overflow-hidden transition-all duration-1000 ease-out md:max-h-0 md:group-hover:max-h-50">
                                    <p className="mb-0 px-3 pb-3 text-sm font-medium drop-shadow-sm md:px-4 md:pb-4 md:text-base">
                                        We value entrepreneurial capabilities
                                        but also encourage collaboration because
                                        we work in an environment where input
                                        from every team member contributes to
                                        the company's success.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="min-h-72 md:col-span-2 md:row-span-5 md:min-h-0"
                    >
                        <div className="group relative flex h-full w-full flex-col justify-end overflow-hidden rounded-xl bg-gray-200 md:block">
                            <img
                                src="/images/events/10.jpeg"
                                alt="People First"
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/55 to-transparent md:via-black/35" />
                            <div className="relative z-10 m-3 overflow-hidden rounded-md text-white md:absolute md:right-3 md:bottom-3 md:left-3 md:m-0">
                                <div className="relative z-10 p-3 md:p-4">
                                    <h3 className="mb-0 font-heading text-xl drop-shadow-sm md:text-2xl">
                                        We support each other to do our best
                                        work
                                    </h3>
                                </div>
                                <div className="max-h-none overflow-hidden transition-all duration-1000 ease-out md:max-h-0 md:group-hover:max-h-50">
                                    <p className="mb-0 px-3 pb-3 text-sm font-medium drop-shadow-sm md:px-4 md:pb-4 md:text-base">
                                        Our team members thrive on motivating
                                        each other to reach new heights while
                                        providing a supportive network that
                                        empowers everyone to succeed.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* <div className="relative mt-20 hidden aspect-video overflow-hidden rounded-2xl">
                    <video
                        ref={videoRef}
                        src="/images/power-5-b.mp4"
                        poster="/images/work-1.jpg"
                        className="absolute inset-0 h-full w-full object-cover"
                        controls={isPlaying}
                        preload="metadata"
                    />
                    {!isPlaying && (
                        <div className="absolute inset-0 bg-black/30 transition-opacity duration-500" />
                    )}

                    {!isPlaying && (
                        <button
                            type="button"
                            onClick={handlePlay}
                            aria-label={
                                isPlaying ? 'Pause video' : 'Play video'
                            }
                            className="absolute top-1/2 left-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 shadow-2xl backdrop-blur-md transition-all duration-300 hover:scale-110 sm:h-28 sm:w-28"
                        >
                            <Play
                                size={34}
                                fill="currentColor"
                                className="text-white"
                            />
                        </button>
                    )}
                </div> */}

                <div className="pt-10 pb-6 md:pt-24 md:pb-10">
                    <h2 className="mb-4 text-center md:mb-8">
                        TransTech India 2026
                    </h2>
                    <div className="space-y-12">
                        <div className="grid grid-cols-1 gap-8 md:grid-cols-1">
                            {events.map((event) => (
                                <div className="grid grid-cols-2 gap-2 md:gap-4 lg:grid-cols-2" key={event.id}>
                                    {event.gallery.map((src, index) => (
                                        <div
                                            key={src}
                                            className="group relative aspect-4/3 w-full overflow-hidden rounded-md bg-neutral-100 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2 focus-visible:outline-none"
                                        >
                                            <img
                                                src={src}
                                                alt={`${event.title} ${index + 1}`}
                                                loading="lazy"
                                                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                            />
                                            <div className="pointer-events-none absolute inset-2 rounded-sm ring ring-white/0 transition-all duration-300 group-hover:ring-white/60" />
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8 }}
                    className="pt-10 lg:pt-24"
                >
                    <div className="relative flex w-full items-center justify-start overflow-hidden rounded-xl bg-slate-950 lg:rounded-3xl">
                        <div className="absolute inset-0 z-0">
                            <img
                                src="/images/career-2.png"
                                alt="Power grid construction workers"
                                className="h-full w-full scale-105 transform object-cover object-top transition-transform duration-1000 hover:scale-100"
                            />
                            <div className="absolute inset-0 bg-black/50" />
                        </div>

                        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-10 sm:px-8 md:py-20 lg:px-12">
                            <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
                                <div className="mb-3 flex items-center md:mb-6">
                                    <span className="text-sm font-semibold tracking-widest text-white uppercase">
                                        Career
                                    </span>
                                </div>
                                <h2 className="mb-8 text-white">
                                    BUILD YOUR FUTURE WITH A TEAM THAT POWERS
                                    PROGRESS
                                </h2>

                                {/* Call to Action Button */}
                                <div className="flex">
                                    <Link
                                        href="/career"
                                        className="flex items-center gap-2 rounded-md bg-white px-6 py-4 text-black transition-all duration-300 hover:bg-black hover:text-white"
                                    >
                                        View Open Vacancies
                                        <ArrowRight size={20} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </MaxWidthWrapper>
            <Footer />
        </>
    );
}
