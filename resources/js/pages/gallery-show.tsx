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
import { galleryAlbums } from '@/utils/gallery';
import { Link } from '@inertiajs/react';
import { ArrowLeft, Expand } from 'lucide-react';
import { useEffect, useState, type KeyboardEvent } from 'react';

interface GalleryImage {
    id: number;
    src: string;
    category: string;
}

interface LightboxState {
    images: GalleryImage[];
    startIndex: number;
}

export default function GalleryShow({ slug }: { slug: string }) {
    const album = galleryAlbums.find((item) => item.slug === slug);
    const [lightbox, setLightbox] = useState<LightboxState | null>(null);

    if (!album) {
        return (
            <>
                <NavbarThree />
                <PageBanner
                    title="Album Not Found"
                    image="/images/gallery.png"
                />
                <MaxWidthWrapper className="py-24 text-center">
                    <p className="text-neutral-600">
                        This gallery album does not exist.
                    </p>
                    <Link
                        href="/gallery"
                        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-white"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Gallery
                    </Link>
                </MaxWidthWrapper>
                <Footer />
            </>
        );
    }

    const images: GalleryImage[] = album.files.map((src, index) => ({
        id: index + 1,
        src,
        category: album.title,
    }));

    return (
        <>
            <NavbarThree />
            <PageBanner
                title={album.title}
                image="/images/gallery.png"
            />
            <MaxWidthWrapper className="pt-10 pb-10 md:pt-20 md:pb-24">
                <div className="mb-10">
                    <div className="flex w-full justify-between items-center">
                        <p className="max-w-2xl lg:text-lg mb-0">
                            {album.description}
                        </p>
                        <Link
                            href="/gallery"
                            className="hidden rounded-sm lg:flex items-center gap-2 px-4 py-2 pt-2.5 font-heading text-lg ring-2 ring-primary transition-all duration-300 hover:bg-primary hover:text-white"
                        >
                            <ArrowLeft size={16} />
                            Back to Gallery
                        </Link>
                    </div>
                </div>

                <div className="masonry-grid">
                    {images.map((image, index) => (
                        <div key={image.id} className="masonry-item">
                            <button
                                type="button"
                                onClick={() =>
                                    setLightbox({ images, startIndex: index })
                                }
                                aria-label={`Zoom, ${album.title} photo ${index + 1}`}
                                className="masonry-card group cursor-zoom-in overflow-hidden rounded-md bg-neutral-100 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2 focus-visible:outline-none"
                            >
                                <img
                                    src={image.src}
                                    alt={`${album.title} ${index + 1}`}
                                    loading="lazy"
                                    className="masonry-img transition-transform duration-700 ease-out group-hover:scale-105"
                                />
                                <div className="pointer-events-none absolute inset-2 rounded-sm ring ring-white/0 transition-all duration-300 group-hover:ring-white/60" />
                                <span className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                                    <Expand className="h-4 w-4" />
                                </span>
                            </button>
                        </div>
                    ))}
                </div>
            </MaxWidthWrapper>

            <Lightbox state={lightbox} onClose={() => setLightbox(null)} />
            <Footer />
        </>
    );
}

function Lightbox({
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

    const active = state?.images[current] ?? state?.images[state.startIndex];

    return (
        <Dialog
            open={state !== null}
            onOpenChange={(open) => !open && onClose()}
        >
            <DialogContent
                onKeyDown={handleKeyDown}
                className="flex h-screen w-screen max-w-none flex-col justify-between gap-0 rounded-none border-none bg-black p-0 text-white sm:max-w-none [&>button]:size-10"
            >
                {state && active && (
                    <>
                        <DialogTitle className="sr-only">
                            {active.category}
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
                                    {state.images.map((image) => (
                                        <CarouselItem key={image.id}>
                                            <div className="flex h-[calc(100vh-6rem)] items-center justify-center">
                                                <img
                                                    src={image.src}
                                                    alt={image.category}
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
