import React, { useState } from 'react';
import MaxWidthWrapper from '../max-width-wrapper';
import { Link } from '@inertiajs/react';
import { ArrowRightCircle } from 'lucide-react';

const services = [
    {
        title: 'Integrity',
        image: '/images/1.jpg',
        description:
            'We do the right thing always, and transparently.',
    },
    {
        title: 'Collaboration',
        image: '/images/collab.webp',
        description:
            'We build together, we succeed together.',
    },
    {
        title: 'Social Impact',
        image: '/images/social.avif',
        description:
            'Power is what we transmit. Progress is what we deliver.',
    },
    {
        title: 'Respect',
        image: '/images/2.jpeg',
        description:
            'We earn the right to build by respecting all those affected.',
    },
    {
        title: 'Innovation',
        image: '/images/5.png',
        description:
            'Find a better way in technology, execution and thinking.',
    },
];

const textLeft = [
    'lg:left-0',
    'lg:left-1/5',
    'lg:left-2/5',
    'lg:left-3/5',
    'lg:left-4/5',
];

function OurServices() {
    const [activeIndex, setActiveIndex] = useState(null);
    const hasActive = activeIndex !== null;

    return (
        <section className='pt-12 lg:pt-20 -scroll-mt-16' id='values'>
            <div className="w-full">
                <MaxWidthWrapper>
                    <div className="mb-4 md:mb-8 flex flex-col items-center text-center">
                        <h2>Our Core Values</h2>
                        <p className="md:text-lg">
                            Five values. One culture. Every project, every
                            decision.
                        </p>
                    </div>
                </MaxWidthWrapper>

                <ul
                    onMouseLeave={() => setActiveIndex(null)}
                    onBlur={() => setActiveIndex(null)}
                    className="lg:h-128 relative m-0 flex list-none flex-col overflow-hidden p-0 lg:flex-row"
                >
                    {services.map((item, index) => {
                        const isActive = activeIndex === index;
                        const isHidden = hasActive && !isActive;

                        return (
                            <li
                                key={item.title}
                                onMouseEnter={() => setActiveIndex(index)}
                                onFocus={() => setActiveIndex(index)}
                                className={`relative h-72 w-full transition-all duration-500 ease-in-out lg:static lg:h-full ${
                                    isActive
                                        ? 'lg:w-full'
                                        : isHidden
                                          ? 'lg:w-0'
                                          : 'lg:w-1/5'
                                } ${
                                    isHidden
                                        ? ''
                                        : 'border-b-2 border-white last:border-0 lg:border-b-0 lg:border-r-2 lg:last:border-r-0'
                                }`}
                            >
                                <div className="h-full">
                                    {/* Image + dark overlay */}
                                    <div
                                        style={{
                                            backgroundImage: `url(${item.image})`,
                                        }}
                                        className={`z-1 relative h-full w-full bg-cover bg-center transition-transform duration-500 ease-linear ${
                                            isActive
                                                ? 'lg:scale-105 lg:delay-300'
                                                : ''
                                        }`}
                                    >
                                        <div className="bg-linear-to-t absolute inset-0 from-black/50 via-black/50 to-black/50 lg:from-black/70 lg:via-black/40 lg:to-transparent" />
                                    </div>

                                    {/* Text: positioned against the <ul> on desktop, so it never moves */}
                                    <div
                                        className={`absolute inset-0 flex flex-col justify-end p-5 lg:right-auto lg:w-1/5 ${
                                            textLeft[index]
                                        } ${isActive ? 'z-99' : 'z-9'}`}
                                    >
                                        <div
                                            className={`max-w-85 text-2xl lg:text-3xl font-heading text-white transition-all duration-500 ${
                                                isActive ? 'lg:text-4xl' : ''
                                            }`}
                                        >
                                            {item.title}
                                        </div>

                                        {/* Description: always open on mobile, expands on hover on desktop */}
                                        <div
                                            className={`grid transition-all duration-500 ease-in-out ${
                                                isActive
                                                    ? 'grid-rows-[1fr] opacity-100'
                                                    : 'grid-rows-[1fr] opacity-100 lg:grid-rows-[0fr] lg:opacity-0'
                                            }`}
                                        >
                                            <div className="overflow-hidden">
                                                <p className="m-0 mb-4 pt-1 lg:pt-4 text-base font-normal text-white">
                                                    {item.description}
                                                </p>
                                                <Link
                                                    href="about-us"
                                                    className="text-white"
                                                >
                                                    <ArrowRightCircle className="size-7" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}

export default OurServices;
