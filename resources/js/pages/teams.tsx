import PageBanner from '@/components/common/page-banner';
import Footer from '@/components/footer';
import MaxWidthWrapper from '@/components/max-width-wrapper';
import { NavbarThree } from '@/components/navbar-3';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Head } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { useState } from 'react';

type TeamMember = {
    id: number;
    name: string;
    designation: string;
    image: string;
    description?: string;
    fullDetails?: {
        paragraphs: string[];
        highlights: {
            value: string;
            label: string;
        }[];
    };
};

const boardOfDirectors: TeamMember[] = [
    {
        id: 101,
        name: 'Mr. Arun Sharma',
        designation: 'CEO of Cube Grid Advisors Pvt Ltd',
        image: '/images/arun-sharma.jpeg',
        description:
            'Arun Sharma is the Chief Executive Officer of Cube Grid Advisors Private Limited (CGAPL) and brings over 35+ years of experience in the power and energy sector. His expertise spans nuclear power projects, combined cycle power plants...',
        fullDetails: {
            paragraphs: [
                'Arun Sharma is the Chief Executive Officer of Cube Grid Advisors Private Limited (CGAPL) and brings over 35+ years of experience in the power and energy sector. His expertise spans nuclear power projects, combined cycle power plants, and oil and gas EPC projects, including compressor stations, pump stations, sulphur recovery units, tankages, transmission lines, and power projects. With a strong foundation in business assurance, risk management, and internal audit, he ensures sustainable business operations and transformative project delivery.',
                "He previously served as Chief Executive Officer of Resonia Limited a power transmission infrastructure company. During his tenure, the company's total managed project portfolio stood at approximately Rs 400 billion.",
                'He holds a Bachelor of Technology degree in Electrical and Electronics Engineering from the National Institute of Technology, Rourkela, and an MBA in Finance from the Management Development Institute, Gurgaon. He is also a qualified Associate Member of the Institute of Company Secretaries of India (ACS, Law) and the Institute of Cost Accountants of India (AICWA).',
                'He has also held key leadership positions at KazStroyService, Punj Lloyd Limited, and Enron. His career began at the Nuclear Power Corporation of India Limited, where he contributed to the commissioning and operation of the Primary Heat Transport System at the Kakrapara and Rajasthan Atomic Power Stations.',
                "Arun Sharma's proven leadership and deep technical expertise continue to drive innovation and growth in the power infrastructure sector.",
            ],
            highlights: [],
        },
    },
    {
        id: 102,
        name: 'Mr. Rajesh Suri',
        designation: 'CTO of Cube Grid Advisors Pvt Ltd',
        image: '/images/rajesh-suri.jpeg',
        description:
            "A veteran infrastructure professional with over 40 years of experience in power transmission, with deep specialization in HVDC and FACTS technologies, has built a career across India's most important power sector institutions...",
        fullDetails: {
            paragraphs: [
                "A veteran infrastructure professional with over 40 years of experience in power transmission, with deep specialization in HVDC and FACTS technologies, has built a career across India's most important power sector institutions. These include NTPC, Power Grid Corporation, Siemens, GE Grid Solutions (formerly Alstom Grid), and Sterlite Power.",
                "His expertise covers the full lifecycle of transmission infrastructure — from design engineering and bid evaluation to large-scale construction management, commissioning, and long-term asset operations. He has been instrumental in some of India's most complex and strategically important HVDC projects.",
                "Mr. Suri is a distinguished member of CIGRE and has been a member of IEC and CIGRE Working Groups on HVDC systems. Mr. Suri has published several papers for international conferences. He brings deep experience coordinating with international financial agencies including the World Bank and ADB. His career trajectory — NTPC → PGCIL → Siemens → GE/Alstom → Sterlite Power → Cube Grid — represents four decades at the heart of India's HVDC and power transmission story.",
            ],
            highlights: [
                // { value: '40+', label: 'Years Experience' },
                // { value: '±800kV', label: 'UHVDC Expertise' },
                // { value: '6 GW', label: 'Champa-Kurukshetra' },
                // { value: 'IEC', label: 'CIGRE Member' },
            ],
        },
    },
    {
        id: 103,
        name: 'Mr. Ashish Gupta',
        designation: 'CFO of Cube Grid Advisors Pvt Ltd',
        image: '/images/ashish-gupta.jpeg',
        description:
            'Ashish Gupta is a finance and investment professional specialising in energy infrastructure in India. He has nearly two decades of experience across energy sub-sectors: transmission, solar, wind, hybrid, storage and manufacturing...',
        fullDetails: {
            paragraphs: [
                'Ashish Gupta is a finance and investment professional specialising in energy infrastructure in India. He has nearly two decades of experience across energy sub-sectors: transmission, solar, wind, hybrid, storage and manufacturing.',
                "He has raised over $1.5 billion in capital across strategies and led about $2.5 billion in acquisitions. He was part of the transmission business at Sterlite Power, one of India's largest private-sector transmission developer, and a member of the founding team at IndiGrid, India's largest and first power sector business trust, which Sterlite sponsored. He helped take the trust through its IPO and a $425 million QIP, which brought in KKR and GIC as sponsors, and acquired projects worth $2.5 billion in size. He also led IndiGrid's diversification into renewable and battery energy storage.",
                "He has also led investments and capital raising at three renewable energy platforms: AMPIN Energy Transition, Ayana Renewable and Welspun Energy. At AMPIN, he raised capital across the platform's strategies, including $220 million in equity through joint ventures with Sumitomo Corp of Japan and CIP and $50 million from Siemens. At Ayana, a 3.8 GW platform backed by NIIF and BII, he headed M&A, strategy and investments. At Welspun Energy, he raised $50 million from ADB and €36 million in mezzanine capital from DEG. He began his investing career in private equity at Gaja Capital.",
                'He holds a PGDM from IIM Calcutta and a B.E. from NSIT Delhi, and has passed CFA Level III.',
            ],
            highlights: [
                // { value: '40+', label: 'Years Experience' },
                // { value: '±800kV', label: 'UHVDC Expertise' },
                // { value: '6 GW', label: 'Champa-Kurukshetra' },
                // { value: 'IEC', label: 'CIGRE Member' },
            ],
        },
    },
    {
        id: 103,
        name: 'Mr. Nitin Gupta',
        designation: 'CCO of Cube Grid Advisor Pvt Ltd',
        image: '/images/nitin-gupta.png',
        description:
            "Nitin Gupta is the Chief Commercial Officer of Cube Grid Advisors Private Limited (CGAPL). He brings over two decades of experience in India's power transmission and infrastructure sector, with a focus on business development...",
        fullDetails: {
            paragraphs: [
                "Nitin Gupta is the Chief Commercial Officer of Cube Grid Advisors Private Limited (CGAPL). He brings over two decades of experience in India's power transmission and infrastructure sector, with a focus on business development, bid strategy and commercial negotiations.",
                "Mr. Gupta's expertise spans the full commercial lifecycle of transmission projects, including TBCB bidding, cost estimation, strategic sourcing, joint venture structuring and contract finalisation. He has led bids for projects funded by ADB, the World Bank, MCC and KfW, and has engaged extensively with government and industry bodies on policy advocacy.",
                "He has held key positions at KEC International and Jakson Group, leading bid management and business development across India and the SAARC region, expanding into new markets and segments, and institutionalising bidding processes.",
                "Mr. Gupta holds an MBA from the International Management Institute, New Delhi, and a Bachelor of Engineering in Mechanical Engineering from Thapar Institute of Engineering and Technology. He has also completed FRM from GARP.",
                "His commercial acumen and sector insight continue to drive Cube Grid's growth in power infrastructure.",
            ],
            highlights: [
                // { value: '40+', label: 'Years Experience' },
                // { value: '±800kV', label: 'UHVDC Expertise' },
                // { value: '6 GW', label: 'Champa-Kurukshetra' },
                // { value: 'IEC', label: 'CIGRE Member' },
            ],
        },
    },
];

const team = [
    // {
    //     id: 104,
    //     name: 'Mr. Ashish Gupta',
    //     designation: 'Sr Vice President Finance & Investment',
    //     image: '/images/ashish-gupta.jpeg',
    // },
    {
        id: 105,
        name: 'Mr. Nitin Gupta',
        designation: 'CCO of Cube Grid Advisor Pvt Ltd',
        image: '/images/nitin-gupta.png',
    },
];

export default function Teams() {
    const [activeMember, setActiveMember] = useState<TeamMember | null>(null);
    return (
        <>
            <Head title="Management Team" />
            <NavbarThree />
            <PageBanner title="Management Team" image="/images/team-2.png" />
            <MaxWidthWrapper className="pt-10 pb-10 md:pt-24 md:pb-24">
                <div className="mb-8 flex flex-col items-center text-center md:mb-12">
                    {/* <h2>Our leadership</h2> */}
                    <p className="lg:max-w-6xl lg:text-lg">
                        Our leadership team brings together seasoned industry
                        professionals with extensive hands-on experience in
                        developing, constructing, and operating large-scale
                        infrastructure assets. Their collective expertise spans
                        transmission, storage, distribution, nuclear energy, and
                        hydrogen, driving strategic vision and operational
                        excellence.
                    </p>
                </div>
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
                    {boardOfDirectors.map((director) => (
                        <div
                            key={director.id}
                            className="group relative flex flex-col overflow-hidden rounded-2xl ring ring-primary/20 lg:flex-row"
                        >
                            <div className="relative shrink-0 overflow-hidden bg-slate-100 lg:w-[38%]">
                                <img
                                    src={director.image}
                                    alt={director.name}
                                    className="aspect-3/4 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105 lg:aspect-auto"
                                />
                                {/* <div className="inset-0 sm:hidden absolute" /> */}
                                {/* <span className="absolute bottom-3 left-3 text-lg font-semibold text-white drop-shadow-sm sm:hidden">
                                    {director.name}
                                </span> */}
                            </div>

                            <div className="flex flex-col justify-between p-6 sm:p-7">
                                <div>
                                    <h3 className="font-heading text-2xl md:text-3xl">
                                        {director.name}
                                    </h3>

                                    <p className="text-sm text-accent">
                                        {director.designation}
                                    </p>
                                    <p className="mb-0">
                                        {director.description}
                                    </p>
                                    {director.fullDetails && (
                                        <Dialog>
                                            <DialogTrigger asChild>
                                                <button className="mt-6 rounded-sm px-2 py-1 text-sm font-medium text-primary ring ring-primary transition-all hover:bg-primary hover:text-white">
                                                    Read more
                                                </button>
                                            </DialogTrigger>
                                            <DialogContent className="p-6 sm:max-w-4xl">
                                                <DialogHeader>
                                                    <div className="flex gap-4">
                                                        <div className="size-12 shrink-0 overflow-hidden rounded-full md:size-16">
                                                            <img
                                                                src={
                                                                    director.image
                                                                }
                                                                alt={
                                                                    director.name
                                                                }
                                                                className="size-full object-cover object-top"
                                                            />
                                                        </div>
                                                        <div>
                                                            <DialogTitle className="mb-0 font-heading text-xl md:text-3xl">
                                                                {director.name}
                                                            </DialogTitle>
                                                            <DialogDescription className="mb-0 text-sm font-medium text-accent md:text-base">
                                                                {
                                                                    director.designation
                                                                }
                                                            </DialogDescription>
                                                        </div>
                                                    </div>
                                                </DialogHeader>
                                                <div className="flex custom-scrollbar max-h-[60vh] items-start gap-8 overflow-y-auto">
                                                    <div className="mt-4 flex-1 space-y-4">
                                                        {director.fullDetails.paragraphs.map(
                                                            (
                                                                paragraph,
                                                                index,
                                                            ) => (
                                                                <p key={index}>
                                                                    {paragraph}
                                                                </p>
                                                            ),
                                                        )}
                                                    </div>
                                                    {director.fullDetails
                                                        .highlights.length >
                                                        0 && (
                                                        <div className="flex shrink-0 flex-col gap-4 p-1">
                                                            {director.fullDetails.highlights.map(
                                                                (
                                                                    highlight,
                                                                    index,
                                                                ) => (
                                                                    <div
                                                                        key={
                                                                            index
                                                                        }
                                                                        className="custom-border-200 flex flex-col items-center justify-center rounded-lg bg-gray-100 p-4 text-center transition-transform hover:-translate-y-1"
                                                                    >
                                                                        <span className="mb-1 text-2xl font-medium tracking-tight text-primary">
                                                                            {
                                                                                highlight.value
                                                                            }
                                                                        </span>
                                                                        <span className="text-sm font-semibold text-slate-600">
                                                                            {
                                                                                highlight.label
                                                                            }
                                                                        </span>
                                                                    </div>
                                                                ),
                                                            )}
                                                        </div>
                                                    )}
                                                </div>
                                            </DialogContent>
                                        </Dialog>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* <div className="flex justify-center mt-10 lg:mt-18">
                    {team.map((member) => {
                        return (
                            <div key={member.id} className="group relative p-2 ring ring-border rounded-xl">
                                <div>
                                    <div className="mb-4 overflow-hidden rounded-xl w-full lg:w-80">
                                        <img
                                            src={member.image}
                                            alt={member.name}
                                            className="h-full w-full object-cover"
                                        />
                                    </div>

                                    <div className="mt-4 px-2">
                                        <h3 className="font-heading text-2xl md:text-3xl">
                                            {member.name}
                                        </h3>

                                        <p className="text-sm text-accent mb-2">
                                            {member.designation}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div> */}

                <p className="mx-auto mt-8 text-center text-lg font-semibold text-accent italic md:mt-12 md:text-xl">
                    "Building the team that builds India's grid".
                </p>
            </MaxWidthWrapper>
            {/* <MaxWidthWrapper className="pt-24 md:pb-16">
                <div className="mb-8 flex flex-col items-center text-center md:mb-12">
                    <h2>Senior Leadership</h2>
                </div>
                <div className="grid grid-cols-5 gap-4">
                    {team.map((member, index) => {
                        const column = (index % 5) + 1;
                        const showPanelOnLeft = column >= 4;

                        const isActive = activeMember?.id === member.id;

                        return (
                            <div
                                key={member.id}
                                className="group relative"
                                onMouseEnter={() => setActiveMember(member)}
                                onMouseLeave={() => setActiveMember(null)}
                            >
                                <div
                                    className={cn(
                                        'cursor-pointer',
                                        isActive && 'relative z-30',
                                    )}
                                >
                                    <div className="mb-4 overflow-hidden rounded-xl">
                                        <img
                                            src={member.image}
                                            alt={member.name}
                                            className={cn(
                                                'h-full w-full object-cover transition-all',
                                                isActive && 'scale-105',
                                            )}
                                        />
                                    </div>

                                    <div className="mt-4">
                                        <h3 className="font-heading text-2xl">
                                            {member.name}
                                        </h3>

                                        <p className="text-sm">
                                            {member.designation}
                                        </p>
                                    </div>
                                </div>

                                <AnimatePresence>
                                    {isActive && (
                                        <motion.div
                                            initial={{
                                                width: 0,
                                                opacity: 0,
                                            }}
                                            animate={{
                                                width: 'calc(200% + 1rem)',
                                                opacity: 1,
                                            }}
                                            exit={{
                                                width: 0,
                                                opacity: 0,
                                            }}
                                            transition={{
                                                width: {
                                                    duration: 0.4,
                                                    ease: [0.22, 1, 0.36, 1],
                                                },
                                                opacity: {
                                                    duration: 0.15,
                                                },
                                            }}
                                            className={cn(
                                                'pointer-events-none absolute top-0 z-20 h-full rounded-xl bg-primary p-6',
                                                showPanelOnLeft
                                                    ? 'right-[calc(100%+1rem)]'
                                                    : 'left-[calc(100%+1rem)]',
                                            )}
                                        >
                                            <span
                                                className={cn(
                                                    'absolute top-6 h-0 w-0 border-y-8 border-y-transparent',
                                                    showPanelOnLeft
                                                        ? '-right-2 border-l-8 border-l-primary'
                                                        : '-left-2 border-r-8 border-r-primary',
                                                )}
                                            />

                                            <div className="h-full w-full overflow-hidden">
                                                <p className="mb-2 text-sm text-white">
                                                    {member.designation}
                                                </p>

                                                <h2 className="mb-4 text-3xl text-white">
                                                    {member.name}
                                                </h2>

                                                <WordAnimation
                                                    text={member.description}
                                                />
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>
            </MaxWidthWrapper> */}

            <Footer />
        </>
    );
}

type WordAnimationProps = {
    text: string;
};

function WordAnimation({ text }: WordAnimationProps) {
    const words = text.split(' ');

    return (
        <p className="text-lg text-white">
            {words.map((word, index) => (
                <motion.span
                    key={`${word}-${index}`}
                    initial={{
                        opacity: 0,
                        y: 5,
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                    }}
                    transition={{
                        duration: 0.25,
                        delay: 0.25 + index * 0.025,
                        ease: 'easeOut',
                    }}
                    className="mr-[0.3em] inline-block"
                >
                    {word}
                </motion.span>
            ))}
        </p>
    );
}
