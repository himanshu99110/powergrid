import PageBanner from '@/components/common/page-banner';
import Footer from '@/components/footer';
import MaxWidthWrapper from '@/components/max-width-wrapper';
import { NavbarThree } from '@/components/navbar-3';
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
    type CarouselApi,
} from '@/components/ui/carousel';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
} from '@/components/ui/dialog';
import { Link } from '@inertiajs/react';
import {
    ArrowLeft,
    CalendarCheck,
    CalendarDays,
    Clock,
    Expand,
    Images,
    MapPin,
} from 'lucide-react';
import { useEffect, useState, type KeyboardEvent } from 'react';
import { events } from './events';

export interface LightboxState {
    images: string[];
    title: string;
    startIndex: number;
}

export default function EventShow({ slug }: { slug: string }) {
    const event = events.find((item) => item.slug === slug);
    const [lightbox, setLightbox] = useState<LightboxState | null>(null);

    if (!event) {
        return (
            <>
                <NavbarThree />
                <PageBanner
                    title="Event Not Found"
                    image="/images/banner-3.png"
                />
                <MaxWidthWrapper className="py-24 text-center">
                    <p className="text-neutral-600">
                        This event could not be found.
                    </p>
                    <Link
                        href="/events"
                        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-white"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Events
                    </Link>
                </MaxWidthWrapper>
                <Footer />
            </>
        );
    }

    return (
        <>
            <NavbarThree />
            <PageBanner
                title="Events"
                image="/images/banner-3.png"
            />
            <MaxWidthWrapper className="pt-10 pb-10 md:pt-20 md:pb-24">
                {/* Event Hero & Details */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
                    <div className="overflow-hidden rounded-xl">
                        <img
                            src={event.image}
                            alt={event.title}
                            className="h-full max-h-105 w-full object-cover"
                        />
                    </div>

                    <div className="lg:mt-6 flex flex-col">
                        <div className="space-y-4">
                            <h2>{event.title}</h2>

                            <p className="lg:text-lg">{event.description}</p>
                        </div>

                        {/* Metadata strip */}
                        <div className="grid grid-cols-1 gap-4 pt-4 lg:pt-10">
                            <div className="flex items-start gap-3 rounded-xl bg-white">
                                <span className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-[#f4f4f4] text-accent lg:size-12">
                                    <CalendarCheck className="h-5 w-5" />
                                </span>
                                <div>
                                    <p className="mb-0 text-xs font-medium tracking-wider text-[#333] uppercase">
                                        Date
                                    </p>
                                    <p className="mt-1 mb-0 text-sm md:text-base font-medium">
                                        {event.date}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 rounded-xl bg-white">
                                <span className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-[#f4f4f4] text-accent lg:size-12">
                                    <Clock className="h-5 w-5" />
                                </span>
                                <div>
                                    <p className="mb-0 text-xs font-medium tracking-wider text-[#333] uppercase">
                                        Time
                                    </p>
                                    <p className="mt-1 mb-0 text-sm md:text-base font-medium">
                                        {event.time}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 rounded-xl bg-white">
                                <span className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-[#f4f4f4] text-accent lg:size-12">
                                    <MapPin className="h-5 w-5" />
                                </span>
                                <div>
                                    <p className="mb-0 text-xs font-medium tracking-wider text-[#333] uppercase">
                                        Location
                                    </p>
                                    <p className="mt-1 mb-0 text-sm md:text-base font-medium">
                                        {event.location}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Event Photo Gallery */}
                {event.gallery.length > 0 && (
                    <section className="mt-14 md:mt-20">
                        <div className="mb-4 lg:mb-8 pb-4 text-center">
                            <h3 className="text-xl font-semibold lg:text-3xl">
                                Event Highlights
                            </h3>
                        </div>

                        <div className="grid grid-cols-2 gap-2 md:gap-4 lg:grid-cols-4">
                            {event.gallery.map((src, index) => (
                                <button
                                    key={src}
                                    type="button"
                                    onClick={() =>
                                        setLightbox({
                                            images: event.gallery,
                                            title: event.title,
                                            startIndex: index,
                                        })
                                    }
                                    aria-label={`Zoom ${event.title} photo ${index + 1}`}
                                    className="group relative aspect-4/3 w-full cursor-zoom-in overflow-hidden rounded-md bg-neutral-100 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2 focus-visible:outline-none"
                                >
                                    <img
                                        src={src}
                                        alt={`${event.title} ${index + 1}`}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                    />
                                    <div className="pointer-events-none absolute inset-2 rounded-sm ring ring-white/0 transition-all duration-300 group-hover:ring-white/60" />
                                    <span className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                                        <Expand className="h-4 w-4" />
                                    </span>
                                </button>
                            ))}
                        </div>
                    </section>
                )}
            </MaxWidthWrapper>

            <EventLightbox state={lightbox} onClose={() => setLightbox(null)} />
            <Footer />
        </>
    );
}

function EventLightbox({
    state,
    onClose,
}: {
    state: LightboxState | null;
    onClose: () => void;
}) {
    const [api, setApi] = useState<CarouselApi>();
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        if (!api) return;
        const onSelect = () => setCurrent(api.selectedScrollSnap());
        onSelect();
        api.on('select', onSelect);
        api.on('reInit', onSelect);
        return () => {
            api.off('select', onSelect);
            api.off('reInit', onSelect);
        };
    }, [api]);

    const handleKeyDown = (event: KeyboardEvent) => {
        if (event.defaultPrevented) return;
        if (event.key === 'ArrowLeft') api?.scrollPrev();
        if (event.key === 'ArrowRight') api?.scrollNext();
    };

    return (
        <Dialog
            open={state !== null}
            onOpenChange={(open) => !open && onClose()}
        >
            <DialogContent
                onKeyDown={handleKeyDown}
                className="flex h-screen w-screen max-w-none flex-col justify-between gap-0 rounded-none border-none bg-black p-0 text-white sm:max-w-none [&>button]:size-10"
            >
                {state && (
                    <>
                        <DialogTitle className="sr-only">
                            {state.title}
                        </DialogTitle>
                        <DialogDescription className="sr-only">
                            Image {Math.min(current + 1, state.images.length)}{' '}
                            of {state.images.length}
                        </DialogDescription>

                        <div className="flex h-12 shrink-0 items-center px-5">
                            <span className="text-sm font-light tracking-wide text-white/70">
                                {Math.min(current + 1, state.images.length)} /{' '}
                                {state.images.length}
                            </span>
                        </div>

                        <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-8 sm:px-16 lg:pb-4">
                            <Carousel
                                setApi={setApi}
                                opts={{
                                    startIndex: state.startIndex,
                                    loop: true,
                                }}
                                className="w-full min-w-0"
                            >
                                <CarouselContent>
                                    {state.images.map((src, index) => (
                                        <CarouselItem key={src}>
                                            <div className="flex h-[calc(100vh-6rem)] items-center justify-center">
                                                <img
                                                    src={src}
                                                    alt={`${state.title} ${index + 1}`}
                                                    className="max-h-full max-w-full object-contain"
                                                />
                                            </div>
                                        </CarouselItem>
                                    ))}
                                </CarouselContent>

                                {state.images.length > 1 && (
                                    <>
                                        <CarouselPrevious className="left-2 hidden h-10 w-10 border-none bg-white/20 text-white/70 shadow-none hover:bg-white/40 hover:text-white sm:left-4 lg:flex" />
                                        <CarouselNext className="right-2 hidden h-10 w-10 border-none bg-white/20 text-white/70 shadow-none hover:bg-white/40 hover:text-white sm:right-4 lg:flex" />
                                    </>
                                )}
                                {state.images.length > 1 && (
                                    <div className="flex shrink-0 items-center justify-between gap-3 bg-black px-4 py-4 lg:hidden">
                                        <button
                                            type="button"
                                            onClick={() => api?.scrollPrev()}
                                            aria-label="Previous image"
                                            className="rounded-md border border-white/20 px-3 py-1.5 text-xs font-medium text-white/80 active:bg-white/10"
                                        >
                                            Prev
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => api?.scrollNext()}
                                            aria-label="Next image"
                                            className="rounded-md border border-white/20 px-3 py-1.5 text-xs font-medium text-white/80 active:bg-white/10"
                                        >
                                            Next
                                        </button>
                                    </div>
                                )}
                            </Carousel>
                        </div>
                    </>
                )}
            </DialogContent>
        </Dialog>
    );
}
