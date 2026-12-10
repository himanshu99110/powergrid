import PageBanner from '@/components/common/page-banner';
import Footer from '@/components/footer';
import MaxWidthWrapper from '@/components/max-width-wrapper';
import { NavbarThree } from '@/components/navbar-3';
import { CalendarDays } from 'lucide-react';

export interface EventItem {
    id: string;
    slug: string;
    title: string;
    description: string;
    date: string;
    time: string;
    location: string;
    image: string;
    gallery: string[];
}

export const events: EventItem[] = [
    {
        id: '1',
        slug: 'transtech-india-2026',
        title: 'TransTech India 2026',
        description:
            'Welcome to 3rd edition powerline TransTech India 2026 exhibition and conference.',
        date: 'October 14, 2026',
        time: '10:00 AM - 6:00 PM',
        location: 'Yashobhoomi, Dwarka, New Delhi, India',
        image: '/images/events/8.jpeg',
        gallery: [
            // '/images/events/6.jpeg',
            // '/images/events/7.jpeg',
            '/images/events/9.jpeg',
            '/images/events/12.jpeg',
            // '/images/events/8.jpeg',
        ],
    },
];

export default function Events() {
    return (
        <>
            <NavbarThree />
            <PageBanner title="Events" image="/images/banner-3.png" />
            <MaxWidthWrapper className="pt-10 pb-10 md:pt-24 md:pb-24">
                <div className="space-y-12">
                    <div className="flex flex-col items-center justify-center text-center">
                        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-sm ring ring-border">
                            <CalendarDays className="h-6 w-6 text-accent" />
                        </div>

                        <h3 className="mt-2 font-semibold text-2xl sm:text-4xl">
                            Coming Soon
                        </h3>

                        <p className="mt-4 max-w-lg text-base sm:text-lg">
                            We don&apos;t have any scheduled events at the
                            moment. Check back soon for announcements and
                            upcoming sessions.
                        </p>
                    </div>
                    {/* <div className="grid grid-cols-1 gap-8 md:grid-cols-1">
                        {events.map((event) => (
                            <div
                                key={event.id}
                                className="group relative grid gap-4 overflow-hidden rounded-xl bg-[#f4f4f4] p-3 shadow-sm ring ring-border transition-all duration-300 hover:shadow-md lg:grid-cols-12 lg:gap-8"
                            >
                                <div className="absolute top-4 right-4 mb-4 w-max rounded-full bg-white px-3 py-1.5 text-xs font-medium">
                                    <span className="flex items-center">
                                        <CalendarDays className="mr-1.5 h-3.5 w-3.5 text-accent" />
                                        {event.date}
                                    </span>
                                </div>

                                <div className="relative w-full overflow-hidden rounded-md bg-muted lg:col-span-3">
                                    <img
                                        src={event.image}
                                        alt={event.title}
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>

                                <div className="flex grow flex-col space-y-4 py-2 lg:col-span-9 lg:p-6 lg:py-6">
                                    <div className="relative grow space-y-2">
                                        <h3 className="text-2xl font-semibold tracking-tight transition-colors group-hover:text-primary">
                                            {event.title}
                                        </h3>

                                        <p className="mb-4 line-clamp-2">
                                            {event.description}
                                        </p>
                                        <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
                                            <span className="flex items-center">
                                                <Clock className="mr-1.5 h-3.5 w-3.5 text-accent" />
                                                {event.time}
                                            </span>
                                            <span className="flex items-center text-sm">
                                                <MapPin className="mr-1 h-3.5 w-3.5 shrink-0 text-accent" />
                                                <span className="">
                                                    {event.location}
                                                </span>
                                            </span>
                                        </div>
                                        <div className="mt-8">
                                            <Link
                                                href={`/events/${event.slug}`}
                                                className="rounded-sm px-6 py-2 pt-2.5 font-heading text-lg ring-2 ring-primary transition-all duration-300 hover:bg-primary hover:text-white"
                                            >
                                                Explore
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div> */}
                </div>
            </MaxWidthWrapper>
            <Footer />
        </>
    );
}
