import Footer from '@/components/footer';
import WhyChooseUs from '@/components/home-2/why-choose';
import PowerCTA from '@/components/home/cta';
import Hero from '@/components/home/hero-new';
import OurApproachTwo from '@/components/home/our-approach-2';
import OurBusiness from '@/components/home/our-business';
import SustainabilityCsr from '@/components/home/sustainability-csr';
import MaxWidthWrapper from '@/components/max-width-wrapper';
import { NavbarThree } from '@/components/navbar-3';
import { Link } from '@inertiajs/react';

export default function Welcome() {
    return (
        <>
            <NavbarThree />
            <Hero />
            <MaxWidthWrapper className="pb-8 md:pb-10">
                <div className="mt-10 md:mt-20">
                    <h2 className="text-center">
                        We Build Complex Infrastructure
                    </h2>
                    <p className="mb-4 lg:mb-8 font-medium md:text-lg text-center">
                        Where Others See Complexity, We See Opportunity
                    </p>
                    <div className="grid grid-cols-1 lg:grid-cols-10 lg:gap-6">
                        <div className="flex h-full flex-col justify-center lg:col-span-3 lg:pr-4 order-2 lg:order-1">
                            <div>
                                <p className="mt-6 lg:mt-4 lg:mb-10 md:text-xl text-center lg:text-start">
                                    Cube Grid Advisors is a portfolio company of
                                    I Squared Capital — the leading independent
                                    global infrastructure investor managing{' '}
                                    <strong>$70 billion+ in assets</strong>
                                </p>
                            </div>
                            <div className="mb-4 ml-7 hidden lg:block">
                                <div className="mt-auto flex w-full items-center gap-6 rounded-xl bg-accent/10 py-3 lg:pr-10">
                                    <div className="-ml-7 flex size-16 shrink-0 items-center justify-center rounded-full bg-accent p-3">
                                        <svg
                                            width={24}
                                            height={24}
                                            x={0}
                                            y={0}
                                            viewBox="0 0 512 512"
                                            xmlSpace="preserve"
                                            className="size-full object-contain"
                                        >
                                            <g>
                                                <path
                                                    d="m191.42 460.15 16.78-137.91h-48.29c-1.81 0-3.48-.97-4.36-2.54-.89-1.58-.86-3.5.07-5.05l106.13-175.44a5 5 0 0 1 5.92-2.13c2.23.77 3.62 2.99 3.33 5.33l-16.78 137.91h48.3c1.8 0 3.47.97 4.36 2.55.88 1.57.85 3.5-.08 5.04L200.67 463.35a5.01 5.01 0 0 1-4.28 2.41c-.55 0-1.1-.09-1.64-.27a5.02 5.02 0 0 1-3.33-5.34M36.89 194.64a5 5 0 0 0 4.22-3c4.31-9.96 18.61-34.23 41.89-54.84 22.16-19.61 45.92-30.66 70.87-32.99-35.01 21.87-55.31 47.77-66.52 66.78-14.08 23.86-17.29 42.07-17.42 42.83-.24 1.45.16 2.93 1.1 4.05a5.01 5.01 0 0 0 3.81 1.79c.51 0 1.01.01 1.52.01 84.37-.01 114.52-42.51 141.13-80.04 25.59-36.1 47.72-67.27 111.01-63.98 2.25.12 4.28-1.26 5-3.38s-.05-4.46-1.89-5.73C278.1 29.17 225.49 11.61 175.25 13.96 133.69 15.89 94.8 32.27 65.72 60.07c-19.97 19.09-34.42 42.8-40.68 66.75-6.43 24.53-3.86 47.79 7.23 65.49a5.01 5.01 0 0 0 4.62 2.33m190.763 290.61c-112.304 0-203.669-91.366-203.669-203.669 0-27.203 5.262-53.533 15.635-78.342a4.99 4.99 0 0 1-3.729 2.141c-1.86.14-3.63-.76-4.62-2.33-1.883-3.006-3.5-6.184-4.89-9.489-12.19 27.794-18.384 57.398-18.384 88.02 0 58.674 22.849 113.834 64.336 155.322s96.647 64.335 155.321 64.335c41.328 0 81.598-11.54 116.456-33.371a220.35 220.35 0 0 0 78.499-85.018h-18.185c-36.309 63.424-103.12 102.402-176.77 102.402zm239.118-353.254c0-7.667-6.25-13.904-13.933-13.904s-13.904 6.238-13.904 13.904v58.833h27.837zm-71.916 214.323v22.398c0 2.236 1.889 4.125 4.125 4.125h34.072c2.236 0 4.125-1.889 4.125-4.125v-22.398c-6.68 2.124-13.787 3.279-21.161 3.279s-14.481-1.155-21.161-3.279m-1.757-214.323c0-7.667-6.237-13.904-13.904-13.904s-13.933 6.238-13.933 13.904v58.833h27.837zm-36.043 110.849c-.337 0-.672-.013-1.006-.026v36.805c0 33.066 26.901 59.967 59.967 59.967s59.967-26.901 59.967-59.967v-36.805c-.334.013-.668.026-1.006.026zm-16.001-42.009v16.001c0 8.823 7.178 16.002 16.001 16.002h117.922c8.839 0 16.03-7.179 16.03-16.002v-16.001z"
                                                    fill="#ffffff"
                                                    opacity={1}
                                                    data-original="#000000"
                                                    className=""
                                                />
                                            </g>
                                        </svg>
                                    </div>
                                    <div>
                                        <div className="text-xl font-semibold tracking-tight text-accent">
                                            Powering India's <br />
                                            Green Transition
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="lg:col-span-3 order-1 lg:order-2">
                            <div className="rounded-lg p-1.5 ring ring-border">
                                <img
                                    src="/images/about-us.jpg"
                                    alt="Power grid infrastructure"
                                    className="mx-auto lg:h-120 w-full max-w-xs rounded-md object-cover lg:max-w-none"
                                />
                            </div>
                        </div>

                        {/* Right: copy + CTA */}
                        <div className="flex flex-col text-center lg:text-start justify-center lg:col-span-4 lg:pl-6 order-3">
                            <p className="md:text-lg">
                                We are an integrated energy infrastructure
                                platform focused on identifying, developing,
                                constructing, operating, and scaling complex
                                assets across India's power value chain.
                            </p>

                            <p className="md:text-lg">
                                India's energy transition demands ₹2.44 lakh
                                crore in new transmission infrastructure, including EHVAC and HVDC transmission lines, large
                                AC sub-stations, HVDC terminals and FACTS
                                devices. These complex projects require deep
                                domain expertise, institutional capital, and the
                                tenacity to deliver in challenging regulatory
                                and terrain environments.
                            </p>

                            <div className="mt-6">
                                <Link
                                    href="/about-us"
                                    className="rounded-sm px-6 py-3 font-heading text-lg ring-2 ring-primary transition-all duration-300 hover:bg-primary hover:text-white"
                                >
                                    Read More
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </MaxWidthWrapper>

            <WhyChooseUs />
            <OurBusiness />
            <OurApproachTwo />
            <section className="relative overflow-hidden bg-[#0a1726] pt-10 pb-10 text-[#e8f1f8] md:mb-10 md:pt-20 md:pb-24">
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 mask-[radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]"
                >
                    {/* Base faint grid */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(79,163,204,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(79,163,204,0.08)_1px,transparent_1px)] bg-[size:56px_56px]" />

                    {/* Illuminated grid layer revealed by the sweeping mask */}
                    <div className="grid-shine-sweep absolute inset-0 bg-[linear-gradient(rgba(156,201,230,0.32)_1px,transparent_1px),linear-gradient(90deg,rgba(156,201,230,0.2)_1px,transparent_1px)] bg-[size:56px_56px]" />
                </div>
                {/* Soft glows */}
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_500px_at_85%_40%,rgba(79,163,204,0.22),transparent_60%),radial-gradient(700px_400px_at_10%_100%,rgba(15,90,148,0.35),transparent_60%)]"
                />

                <MaxWidthWrapper>
                    <div className="relative grid grid-cols-1 gap-12 md:gap-16 lg:grid-cols-12 lg:items-center">
                        {/* Copy */}
                        <div className="order-2 lg:order-1 lg:col-span-7">
                            <p className="mb-4 text-xs font-semibold tracking-[0.24em] text-[#4fa3cc] uppercase md:mb-6 md:text-sm">
                                Our Investors
                            </p>

                            <h2 className="bg-linear-to-b from-white to-[#9cc9e6] bg-clip-text text-transparent">
                                I Squared Capital
                            </h2>

                            <p className="mb-3 sm:text-lg md:leading-relaxed font-medium md:text-xl">
                                Cube Grid Advisors is a portfolio company of I
                                Squared Capital.
                            </p>
                            <p className="mb-10 max-w-xl md:leading-relaxed text-white">
                                I Squared Capital is a leading global
                                infrastructure investment manager with $70
                                billion+ in assets under management. Founded in
                                2012, I Squared builds and scales essential
                                infrastructure businesses across global markets.
                            </p>

                            <dl className="investor-stats">
                                {[
                                    {
                                        value: '$70B+',
                                        label: 'Assets under management',
                                    },
                                    {
                                        value: '115+',
                                        label: 'Countries with investment',
                                    },
                                    {
                                        value: '100+',
                                        label: 'Portfolio companies globally',
                                    },
                                    {
                                        value: '360+',
                                        label: 'Infrastructure professionals',
                                    },
                                ].map((stat, i) => (
                                    <div
                                        key={stat.label}
                                        className="investor-stat"
                                    >
                                        <dt className="text-lg sm:text-2xl leading-none font-medium text-white md:text-2xl">
                                            {stat.value}
                                        </dt>
                                        <dd className="mt-2 text-xs leading-snug text-[#9fb4c8] md:text-sm">
                                            {stat.label}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </div>

                        <div className="order-1 lg:order-2 lg:col-span-5">
                            <div className="investor-visual">
                                <div className="investor-frame">
                                    <img
                                        src="/images/client/isqaure-2.png"
                                        alt=""
                                        className="w-50 lg:w-70"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </MaxWidthWrapper>
            </section>
            <SustainabilityCsr />
            <PowerCTA />
            <Footer />
        </>
    );
}
