import PageBanner from '@/components/common/page-banner';
import Footer from '@/components/footer';
import MaxWidthWrapper from '@/components/max-width-wrapper';
import { NavbarThree } from '@/components/navbar-3';
import { galleryAlbums } from '@/utils/gallery';
import { Link } from '@inertiajs/react';
import { Images } from 'lucide-react';

export default function Gallery() {
    return (
        <>
            <NavbarThree />
            <PageBanner
                title="Gallery"
                image="/images/gallery.png"
            />
            <MaxWidthWrapper className="pt-10 pb-10 md:pt-24 md:pb-24">
                {galleryAlbums.length === 0 ? (
                    <p className="text-center text-neutral-500">
                        No albums have been added yet.
                    </p>
                ) : (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2 lg:gap-8">
                        {galleryAlbums.map((album) => (
                            <Link
                                key={album.slug}
                                href={`/gallery/${album.slug}`}
                                className="group flex flex-col gap-4 overflow-hidden rounded-lg bg-white p-2 shadow-sm ring ring-border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                            >
                                <div className="relative mb-2 h-auto md:h-90 overflow-hidden rounded-xl">
                                    <img
                                        src={album.thumbnail}
                                        alt={album.title}
                                        loading="lazy"
                                        className="h-full w-full rounded-sm object-contain lg:object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                    />
                                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                                        <Images className="h-3.5 w-3.5" />
                                        {album.files.length} Photos
                                    </span>
                                </div>

                                <div className="flex flex-1 flex-col px-3 pb-5">
                                    <h3 className="text-xl md:text-2xl font-semibold transition-colors group-hover:text-primary">
                                        {album.title}
                                    </h3>
                                    <p className="mt-2 line-clamp-2 text-base">
                                        {album.description}
                                    </p>
                                    {/* <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                                        View Album
                                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                    </span> */}
                                    <div className="mt-4">
                                        <span
                                            className="rounded-sm px-5 py-2 pt-2.5 font-heading text-base ring-2 ring-primary transition-all duration-300 hover:bg-primary hover:text-white"
                                        >
                                            View Gallery
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </MaxWidthWrapper>
            <Footer />
        </>
    );
}
