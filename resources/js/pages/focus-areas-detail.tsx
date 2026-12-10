import PageBanner from '@/components/common/page-banner';
import ThemeButton from '@/components/common/theme-button';
import Footer from '@/components/footer';
import MaxWidthWrapper from '@/components/max-width-wrapper';
import { NavbarThree } from '@/components/navbar-3';
import { pillarsData } from '@/utils/data';
import { Head } from '@inertiajs/react';

interface Pillar {
    title: string;
    desc: string;
    alias: string;
    image: string;
    features: string[];
    subtitle: string;
}

export default function PillarDetail({ alias }: { alias: string }) {
    const pillar: Pillar | undefined = pillarsData.find(
        (item) => item.alias === alias,
    );

    if (!pillar) {
        return <div>Solution not found</div>;
    }

    return (
        <>
            <Head title={pillar.title} />
            <NavbarThree />
            <PageBanner title="Focus Areas" image="/images/pillars.png" />
            <MaxWidthWrapper>
                <section className="pt-10 pb-4 lg:pt-24 lg:pb-6">
                    <div className="grid items-start gap-4 lg:grid-cols-[1fr_0.8fr] lg:gap-10">
                        <div>
                            <p className="mb-5 font-semibold text-accent uppercase">
                                {pillar.subtitle}
                            </p>

                            <h1 className="font-heading text-3xl md:text-5xl lg:text-6xl">
                                {pillar.title}
                            </h1>
                        </div>
                        {/* <div>
                            <p className="md:text-lg">{pillar.desc}</p>
                        </div> */}
                    </div>
                </section>
            </MaxWidthWrapper>
            <MaxWidthWrapper>
                <div className="pb-8 lg:pb-10">
                    <h3 className="mb-4 text-xl font-semibold md:text-2xl lg:mb-6 lg:text-4xl">
                        Building the infrastructure behind India's energy
                        future.
                    </h3>

                    <p>{pillar.desc}</p>

                    <p>
                        Our approach combines technical expertise, disciplined
                        execution, and long-term thinking to develop
                        infrastructure capable of supporting India's rapidly
                        evolving energy requirements.
                    </p>
                </div>
                <div className="aspect-2/1 overflow-hidden rounded-xl bg-gray-100">
                    <img
                        src={pillar.image}
                        alt={pillar.title}
                        className="h-full w-full object-cover"
                    />
                </div>

                {/* <section className="pb-10 lg:pb-20">

                    <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                        {pillar.features.map((tag) => (
                            <div
                                key={tag}
                                className="group flex items-center gap-3 rounded-xl border border-gray-200/80 bg-white/70 p-3 shadow-xs backdrop-blur-xs transition-all hover:border-accent/40 hover:bg-white hover:shadow-sm"
                            >
                                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                                    
                                    <CheckCheck size={20} />
                                </div>

                                <span className="leading-snug font-semibold text-gray-800">
                                    {tag}
                                </span>
                            </div>
                        ))}
                    </div>
                </section> */}
            </MaxWidthWrapper>
            {/* <PowerCTA /> */}
            <section className="pt-10 lg:pt-24 md:pb-16">
                <MaxWidthWrapper className="max-w-full px-0 md:max-w-346">
                    <div className="group relative overflow-hidden md:min-h-100 md:rounded-4xl">
                        {' '}
                        <video
                            src="/images/power-2.mp4"
                            autoPlay
                            loop
                            muted
                            className="absolute inset-0 h-full w-full object-cover object-center"
                        />
                        <div className="absolute inset-0 bg-black/20" />
                        <div className="relative z-10 flex items-center justify-center px-4 py-12 text-center sm:px-10 md:min-h-100 md:px-6 md:py-16">
                            <div className="mx-auto max-w-5xl">
                                <h2 className="text-4xl text-white sm:text-5xl md:text-6xl lg:text-6xl">
                                    Let's Build Your Next Energy Project
                                </h2>
                                <p className="mx-auto mt-6 text-base text-white md:max-w-2xl md:text-lg">
                                    Whether you're planning a new project or
                                    exploring a partnership, we're ready to
                                    understand your requirements and help you
                                    take the next step.
                                </p>
                                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                                    <ThemeButton
                                        text="Enquire Now"
                                        link="/enquiry"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </MaxWidthWrapper>
            </section>
            <Footer />
        </>
    );
}
