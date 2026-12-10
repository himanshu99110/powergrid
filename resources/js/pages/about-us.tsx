import PageBanner from '@/components/common/page-banner';
import Footer from '@/components/footer';
import MaxWidthWrapper from '@/components/max-width-wrapper';
import { NavbarThree } from '@/components/navbar-3';
import {
    Spool,
    UtilityPole
} from 'lucide-react';

interface ValueItem {
    icon: string;
    title: string;
    subtitle: string;
    description: string;
    inPractice: string[];
}

const values: ValueItem[] = [
    {
        icon: '/images/icons/high-voltage.png',
        title: 'Integrity',
        subtitle: 'We do the right thing — always, and transparently.',
        description:
            'Our foundation. We act with absolute honesty with all stakeholders incl. regulators, lenders, partners, OEMs, Employees and communities. We disclose problems early, honour commitments even when inconvenient, and hold ourselves to a zero-tolerance standard on misrepresentation at every level of the organisation.',
        inPractice: [
            'Promoting a culture of “RED IS GOOD”',
            'Being true to oneself',
            'When in doubt - disclose',
            'Zero tolerance for corruption or misrepresentation at any level',
        ],
    },
    {
        icon: '/images/icons/infra.png',
        title: 'Collaboration',
        subtitle: 'We build together, we succeed together.',
        description:
            'Transmission is a team sport. TBCB projects involve dozens of stakeholders incl external stakeholders like EPC contractors, OEMs, regulators, local communities, and financial partners and internal stakeholders like D&E, Surveyor, Treasury, Finance, Projects, Safety and Quality, Regulatory, Accounts, Audit, Tax, Policy Advocacy, Contracts, Claims, Bidding, SCM, Corporate Affairs, Asset Management, HR, Planning etc. . We collaborate genuinely: sharing knowledge, aligning incentives, and treating every partner as essential to the outcome.',
        inPractice: [
            'Early and genuine engagement with communities along every project corridor',
            'Transparent, fair dealing with EPC and supply chain partners',
            'Co-developing solutions with regulators rather than litigating against them',
            'Sharing lessons learned openly across the project ecosystem',
            'We believe in team-work',
        ],
    },
    {
        icon: '/images/icons/smart-grid.png',
        title: 'Social Impact',
        subtitle: 'Power is what we transmit. Progress is what we deliver.',
        description:
            'Social Impact is our license to operate. Every line we build powers a hospital, a school, a factory floor, and a family. We measure success not just in megawatts generated/ transmitted but in lives improved. We engage communities honestly, employ locally where possible, and leave every corridor — and every community along it — better than we found it.',
        inPractice: [
            'Community benefit programmes linked to every project corridor',
            'Local employment and skill development during construction and O&M',
            'Each project to have impact on society at large',
            'Social impact metrics tracked and published alongside financial KPIs',
        ],
    },
    {
        icon: '/images/icons/grid.png',
        title: 'Respect',
        subtitle:
            'We earn the right to build by respecting all those affected.',
        description:
            "Respect for the communities whose land our lines cross. Respect for regulators and their mandate. Respect for our EPC partners and their expertise. Respect for the environment we build through. Respect for employees and those who work for us. We listen before we lay the first foundation — because infrastructure that ignores those it affects doesn't endure. Ours will.",
        inPractice: [
            'Listening to communities before committing to a route — not after',
            'Treating every regulator engagement as a dialogue, not a transaction',
            'Honouring the expertise of our EPC and supply chain partners',
            'Environmental sensitivity built into design — not bolted on as compliance',
        ],
    },
    {
        icon: '/images/icons/high-voltage.png',
        title: 'Innovation',
        subtitle: 'Find a better way — in technology, execution and thinking.',
        description:
            'India needs 1800 GW of electricity by 2047 and 51,000 circuit km of new transmission lines by 2030. From HVDC and digital twin monitoring to drone-assisted stringing and AI-driven project management — we embrace tools that let us build faster, smarter, and with a smaller footprint. Innovation is not a department at Cube Grid — it is how we approach every challenge on every project.',
        inPractice: [
            'Process Innovation or construction – New ways of doing anything',
            'Technology that reduces RoW impact, construction time, and ecological footprint',
            'Drone and LiDAR-based surveys replacing conventional manual methods',
            'Continuous improvement reviews embedded into every delivery cycle',
        ],
    },
];

const initiatives = [
    {
        label: 'Transmission — HVAC / HVDC / Substations',
        icon: UtilityPole,
    },
    {
        label: 'EPC for Renewable Evacuation Lines',
        icon: Spool,
    },
    // {
    //     label: 'Pumped Hydro Storage',
    //     icon: DatabaseZap,
    // },
    // {
    //     label: 'Distribution Privatization',
    //     icon: Plug,
    // },
    // {
    //     label: 'Nuclear Power (Shanti)',
    //     icon: Radiation,
    // },
    // {
    //     label: 'Green Hydrogen',
    //     icon: Heading2,
    // },
];

export default function AboutUs() {
    return (
        <>
            <NavbarThree />
            <PageBanner title="About Us" image="/images/about-us-banner.png" />
            <MaxWidthWrapper className="pt-12 pb-8 md:pt-24 md:pb-24">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-18">
                    <div className="relative mx-auto w-full max-w-lg lg:mx-0 lg:max-w-none">
                        <div className="h-full w-full overflow-hidden rounded-3xl">
                            <img
                                src="/images/forest-power-grid.jpg"
                                alt="Welder working in a workshop"
                                className="aspect-square w-full object-cover lg:aspect-auto lg:h-full"
                            />
                        </div>
                        {/* <div className="absolute bottom-4 left-1/2 z-30 flex w-[90%] -translate-x-1/2 items-center gap-4 rounded-xl border border-gray-100 bg-white p-2 shadow-xl md:top-12 md:right-0 md:bottom-[unset] md:left-[unset] md:w-auto md:-translate-x-[unset] md:p-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/10 p-1">
                                <svg
                                    width={24}
                                    height={24}
                                    x={0}
                                    y={0}
                                    viewBox="0 0 500 500"
                                    xmlSpace="preserve"
                                    className="size-full object-contain"
                                >
                                    <g>
                                        <path
                                            fillRule="evenodd"
                                            d="M237.317 302.108v-46.444c0-3.708-3.01-6.701-6.718-6.701h-12.092l36.222-51.071v35.169c0 3.708 3.01 6.696 6.664 6.696h20.153zm57.181-75.749h-26.387v-49.496c0-6.496-8.404-9.186-12.146-3.88l-55.892 78.802c-3.142 4.431.032 10.582 5.482 10.582h18.38v60.782c0 6.484 8.353 9.197 12.146 3.869l63.899-90.082c3.121-4.397-.036-10.577-5.482-10.577m115.921 138.756c-12.414 0-22.518-10.087-22.518-22.502 0-12.409 10.104-22.496 22.518-22.496s22.518 10.087 22.518 22.496c0 12.414-10.103 22.502-22.518 22.502m-133.226 46.691c-5.213-6.024-12.361-10.302-20.476-11.839v-39.231c35.792-2.144 67.07-21.352 85.826-49.577l33.965 19.626a36.18 36.18 0 0 0 0 23.663zM250 457.728c-12.414 0-22.464-10.093-22.464-22.496 0-12.409 10.05-22.507 22.464-22.507s22.518 10.098 22.518 22.507c0 12.403-10.104 22.496-22.518 22.496M123.492 354.447a36.18 36.18 0 0 0 0-23.663l34.018-19.626c18.702 28.225 49.98 47.432 85.826 49.577v39.231a35.6 35.6 0 0 0-20.476 11.839zm-33.911 10.668c-12.414 0-22.464-10.087-22.464-22.502 0-12.409 10.05-22.496 22.464-22.496s22.518 10.087 22.518 22.496c0 12.414-10.104 22.502-22.518 22.502M67.117 157.382c0-12.398 10.05-22.497 22.464-22.497s22.518 10.098 22.518 22.497c0 12.414-10.103 22.507-22.518 22.507s-22.464-10.093-22.464-22.507m155.744-69.177a35.6 35.6 0 0 0 20.476 11.834v39.231c-35.846 2.144-67.124 21.346-85.826 49.582l-34.018-19.632a36.2 36.2 0 0 0 0-23.668zM250 42.267c12.414 0 22.518 10.098 22.518 22.507 0 12.404-10.103 22.502-22.518 22.502s-22.464-10.098-22.464-22.502c0-12.409 10.05-22.507 22.464-22.507m126.508 103.286a36.2 36.2 0 0 0 0 23.668l-33.965 19.632c-18.756-28.236-50.034-47.438-85.826-49.582V100.04c8.115-1.537 15.263-5.815 20.476-11.834zm33.911-10.668c12.414 0 22.518 10.098 22.518 22.497 0 12.414-10.103 22.507-22.518 22.507-12.414 0-22.518-10.093-22.518-22.507 0-12.399 10.104-22.497 22.518-22.497M96.299 307.348c8.115 1.537 15.262 5.82 20.475 11.845l34.018-19.632a110.63 110.63 0 0 1 0-99.111l-34.018-19.643c-5.213 6.024-12.361 10.302-20.475 11.85zM250 347.541c53.795 0 97.541-43.756 97.541-97.541 0-53.779-43.746-97.541-97.541-97.541-53.742 0-97.541 43.762-97.541 97.541 0 53.785 43.799 97.541 97.541 97.541m133.28-28.348a35.64 35.64 0 0 1 20.422-11.845v-114.69a35.7 35.7 0 0 1-20.422-11.85l-34.018 19.643a110.63 110.63 0 0 1 0 99.111zm33.857-11.845v-114.69c16.606-3.155 29.182-17.762 29.182-35.276 0-19.788-16.123-35.9-35.899-35.9-10.856 0-20.583 4.842-27.14 12.484l-99.368-57.364c8.046-23.098-9.03-47.733-33.911-47.733-24.513 0-42.047 24.219-33.857 47.733l-99.368 57.364c-6.61-7.642-16.337-12.484-27.193-12.484-19.777 0-35.9 16.112-35.9 35.9 0 17.514 12.629 32.121 29.236 35.276v114.69c-16.606 3.149-29.236 17.762-29.236 35.265 0 19.798 16.123 35.905 35.9 35.905 10.856 0 20.583-4.848 27.193-12.479l99.368 57.364c-8.189 23.549 9.364 47.728 33.857 47.728 24.861 0 41.957-24.596 33.911-47.728l99.368-57.364c6.557 7.631 16.284 12.479 27.14 12.479 19.777 0 35.899-16.106 35.899-35.905 0-17.504-12.576-32.116-29.182-35.265"
                                            clipRule="evenodd"
                                            fill="#009313"
                                            opacity={1}
                                            data-original="#000000"
                                            className=""
                                        />
                                    </g>
                                </svg>
                            </div>
                            <div>
                                <p className="mb-0 font-heading text-3xl text-accent">
                                    150+
                                </p>
                                <p className="mb-0 text-sm font-medium text-black">
                                    years of combined experience
                                </p>
                            </div>
                        </div>

                        <div className="absolute -right-6 -bottom-3 z-20 hidden overflow-hidden rounded-2xl shadow-lg ring-4 ring-slate-200 md:block md:w-[40%] lg:right-0 lg:bottom-0 lg:w-[60%]">
                            <img
                                src="/images/forest-power-grid.jpg"
                                alt="Industrial pipelines"
                                className="h-50 w-full object-cover lg:h-75"
                            />
                        </div> */}
                    </div>
                    <div className="flex flex-col justify-center">
                        {/* <TopLabel text="Who We Are" /> */}
                        <h2>We Build Complex Infrastructure</h2>
                        <p className="font-medium md:text-lg">
                            Where Others See Complexity, We See Opportunity
                        </p>
                        <p>
                            Cube Grid Advisors is a portfolio company of I
                            Squared Capital — the leading independent global
                            infrastructure investor managing $70 billion+ in
                            assets. We are an integrated energy infrastructure
                            platform focused on identifying, developing,
                            constructing, operating, and scaling complex assets
                            across India's power value chain.
                        </p>

                        <p>
                            India's energy transition demands ₹2.44 lakh crore
                            in new transmission infrastructure, including
                            EHVAC and HVDC transmission lines, large AC
                            sub-stations, HVDC terminals and FACTS devices.
                            These complex projects require deep domain
                            expertise, institutional capital, and the tenacity
                            to deliver in challenging regulatory and terrain
                            environments.
                        </p>
                        <p>
                            Our leadership brings 100+ years of combined
                            experience — each CXO with 30+ years of hands-on
                            experience developing, constructing, and operating
                            energy infrastructure at scale. From India's first
                            HVDC lines to next-generation SMR nuclear plants,
                            we've done it before.
                        </p>
                        {/* <ul className="mt-2 grid grid-cols-2 space-y-3 md:space-y-4">
                            {initiatives.map(({ label, icon: Icon }, index) => (
                                <li
                                    key={index}
                                    className="flex items-start gap-3 md:gap-4"
                                >
                                    <div className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary md:mt-px md:size-10">
                                        <Icon
                                            className="size-4 md:size-5"
                                            strokeWidth={1.8}
                                            aria-hidden="true"
                                        />
                                    </div>
                                    <span className="font-semibold text-gray-900">
                                        {label}
                                    </span>
                                </li>
                            ))}
                        </ul> */}
                        <ul className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-2">
                            {initiatives.map(({ label, icon: Icon }, index) => (
                                <li
                                    key={index}
                                    className="group flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-3 transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-lg md:p-4"
                                >
                                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white md:size-12">
                                        <Icon
                                            className="size-5 md:size-6"
                                            strokeWidth={1.8}
                                            aria-hidden="true"
                                        />
                                    </div>
                                    <span className="leading-snug font-semibold text-gray-900">
                                        {label}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                {/* <ul className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-6">
                    {initiatives.map(({ label, icon: Icon }, index) => (
                        <li
                            key={index}
                            className="group flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-3 transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-lg md:p-4"
                        >
                            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white md:size-12">
                                <Icon
                                    className="size-5 md:size-6"
                                    strokeWidth={1.8}
                                    aria-hidden="true"
                                />
                            </div>
                            <span className="leading-snug font-semibold text-gray-900">
                                {label}
                            </span>
                        </li>
                    ))}
                </ul> */}
                {/* <div className="pt-28">
                    <div className="mb-12 text-center md:mb-16">
                        <h2>What Our Purpose Means</h2>
                        <p>
                            India is the world’s 3rd largest greenhouse gas
                            emitter after China and the United States, emitting
                            ~2.8 Gt of CO₂ annually from fossil fuels, with
                            total GHG emissions nearing 3.5–4 Gt CO₂eq. Nearly
                            90% of these emissions come from power generation,
                            transport, and C&I sectors. Under the Paris
                            Agreement, India must decarbonise while continuing
                            to grow. Yet India’s story is also one of a nation
                            that must simultaneously industrialise, urbanise,
                            and electrify: with per capita electricity
                            consumption at just 1,395 kWh — one-third of the
                            global average — India’s energy demand is set to
                            grow faster than any other country through 2050.
                        </p>
                        <p>
                            As India electrifies transport, industry, and
                            buildings, electricity’s share of final energy must
                            rise from 21% today to 60% by 2070.{' '}
                        </p>
                        <p>
                            Every developed economy is ultimately an electrified
                            economy. This transition cannot happen on fossil
                            fuels alone — it requires clean energy at scale,
                            transmitted reliably across the country. That
                            requires the grid. We build the grid.
                        </p>
                    </div>
                    <div className="relative z-2 mt-20 grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-6">
                        <div className="flex w-full flex-col items-start gap-3 rounded-xl bg-white p-2 ring ring-gray-300 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:flex-row md:items-start md:gap-4 md:p-4">
                            <div>
                                <div className="mb-1 text-lg font-semibold text-secondary md:mb-2 md:text-3xl lg:text-2xl">
                                    <AnimatedStat from={0} to={3.5} />{' '}
                                    <span>Gt CO₂eq</span>
                                </div>
                                <div className="text-sm font-medium md:text-base">
                                    Emitted annually — 3rd globally
                                </div>
                            </div>
                        </div>
                        <div className="flex w-full flex-col items-start gap-3 rounded-xl bg-[#f4f4f4] p-2 ring ring-gray-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:flex-row md:items-start md:gap-4 md:p-4">
                            <div>
                                <div className="mb-1 text-lg font-semibold text-secondary md:mb-2 md:text-3xl lg:text-2xl">
                                    <span>$</span>
                                    <AnimatedStat
                                        from={1000}
                                        to={1395}
                                        suffix="kWh"
                                    />
                                </div>
                                <div className="text-sm font-medium md:text-base">
                                    per capita consumption today (global avg:
                                    ~3,500 kWh)
                                </div>
                            </div>
                        </div>
                        <div className="flex w-full flex-col items-start gap-3 rounded-xl bg-white p-2 ring ring-gray-300 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:flex-row md:items-start md:gap-4 md:p-4">
                            <div>
                                <div className="mb-1 text-lg font-semibold text-secondary md:mb-2 md:text-3xl lg:text-2xl">
                                    <AnimatedStat
                                        from={10}
                                        to={45}
                                        suffix="%"
                                    />
                                </div>
                                <div className="text-sm font-medium md:text-base">
                                    Emissions intensity reduction by 2030 vs
                                    2005
                                </div>
                            </div>
                        </div>
                        <div className="flex w-full flex-col items-start gap-3 rounded-xl bg-[#f4f4f4] p-2 ring ring-gray-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:flex-row md:items-start md:gap-4 md:p-4">
                            <div>
                                <div className="mb-1 text-lg font-semibold text-secondary md:mb-2 md:text-3xl lg:text-2xl">
                                    <AnimatedStat from={1000} to={1800} />{' '}
                                    <span>GW</span>
                                </div>
                                <div className="text-sm font-medium md:text-base">
                                    Non-fossil capacity target by 2047
                                </div>
                            </div>
                        </div>
                        <div className="flex w-full flex-col items-start gap-3 rounded-xl bg-white p-2 ring ring-gray-300 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:flex-row md:items-start md:gap-4 md:p-4">
                            <div>
                                <div className="mb-1 text-lg font-semibold text-secondary md:mb-2 md:text-3xl lg:text-2xl">
                                    <span>21% → 60%</span>
                                </div>
                                <div className="text-sm font-medium md:text-base">
                                    Electricity share of final energy by 2070
                                </div>
                            </div>
                        </div>
                        <div className="flex w-full flex-col items-start gap-3 rounded-xl bg-[#f4f4f4] p-2 ring ring-gray-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:flex-row md:items-start md:gap-4 md:p-4">
                            <div>
                                <div className="mb-1 text-lg font-semibold text-secondary md:mb-2 md:text-3xl lg:text-2xl">
                                    <span>Net Zero 2070</span>
                                </div>
                                <div className="text-sm font-medium md:text-base">
                                    India's climate commitment
                                </div>
                            </div>
                        </div>
                    </div>
                </div> */}
            </MaxWidthWrapper>
            <section
                aria-labelledby="core-purpose-title"
                className="relative isolate w-full overflow-hidden bg-[#0e2140]"
            >
                <img
                    src="/images/powerlines.jpg"
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 -z-20 h-full w-full object-cover"
                />
                <div className="absolute inset-0 -z-10 bg-linear-to-b from-[#0e2140]/85 via-[#0e2140]/75 to-[#0e2140]/90" />

                <div className="mx-auto flex max-w-5xl flex-col items-center px-6 py-10 text-center text-white md:py-24">
                    <h2
                        id="core-purpose-title"
                        className="flex items-center gap-4 text-base tracking-[0.35em] text-accent-foreground uppercase md:text-xl"
                    >
                        <span
                            aria-hidden="true"
                            className="h-px w-10 bg-accent-foreground"
                        />
                        Core Purpose
                        <span
                            aria-hidden="true"
                            className="h-px w-10 bg-accent-foreground"
                        />
                    </h2>
                    <svg
                        width={54}
                        height={54}
                        x={0}
                        y={0}
                        viewBox="0 0 100 100"
                        xmlSpace="preserve"
                        className="mb-6 size-12 object-contain lg:size-18"
                    >
                        <g transform="matrix(-1,-1.2246467991473532e-16,1.2246467991473532e-16,-1,100.00000762939453,100.00049591064453)">
                            <path
                                d="M44.722 22.538v30.934c0 20.422-11.77 27.706-27.738 31.79-2.434.622-4.952-.67-5.841-3.019-1.049-2.767.583-5.765 3.444-6.52 11.616-3.064 15.328-10.609 13.517-22.251H10.456A7.956 7.956 0 0 1 2.5 45.516V22.538a7.956 7.956 0 0 1 7.956-7.955h26.31a7.956 7.956 0 0 1 7.956 7.955M97.5 22.538v30.934c0 20.422-11.771 27.706-27.739 31.79-2.433.622-4.951-.67-5.84-3.019-1.049-2.767.583-5.765 3.444-6.52 11.616-3.064 15.328-10.609 13.517-22.251H63.233a7.956 7.956 0 0 1-7.955-7.956V22.538a7.956 7.956 0 0 1 7.955-7.955h26.311a7.956 7.956 0 0 1 7.956 7.955"
                                fill="#ffffff"
                                opacity={1}
                                data-original="#ffffff"
                                className=""
                            />
                        </g>
                    </svg>

                    <p className="mb-0 text-xl font-semibold text-white md:text-3xl lg:text-4xl lg:leading-normal">
                        Accelerate Decarbonization & Energy Independence by
                        Deploying Innovation to Complex Energy Projects
                    </p>

                    <span
                        aria-hidden="true"
                        className="mt-10 h-0.5 w-24 rounded-full bg-accent-foreground md:h-1"
                    />
                </div>
            </section>
            {/* <WhyChooseUs /> */}
            <section
                className="pt-12 pb-10 lg:pt-24 lg:pb-20"
                id="vission-mission"
            >
                <MaxWidthWrapper>
                    <div className="grid gap-6 lg:grid-cols-2 lg:gap-0" id='vision'>
                        <div className="order-2 flex flex-col justify-center lg:order-1 lg:pr-16">
                            <div className="mb-4 flex flex-row items-center gap-4 lg:mb-0 lg:flex-col lg:items-start lg:gap-0">
                                <div className="flex size-10 items-center justify-center lg:mb-6 lg:size-14">
                                    <img src="/images/icons/quote.png" alt="" />
                                </div>
                                <h2 className="mb-0 lg:mb-4">Our Vision</h2>
                            </div>
                            <p className="relative mb-0">
                                To be the premier energy infrastructure
                                platform, bridging the gap between complexity
                                and execution to power India's sustainable and
                                resilient future. We envision a smarter, more
                                connected energy ecosystem driven by innovation,
                                operational excellence, and sustainable
                                infrastructure that creates long-term value for
                                communities, industries, and future generations.
                            </p>
                        </div>
                        <div className="order-1 overflow-hidden rounded-lg lg:order-2 lg:rounded-none lg:rounded-tr-3xl">
                            <img src="/images/5.png" alt="" />
                        </div>
                    </div>
                    <div className="grid gap-6 pt-10 lg:grid-cols-2 lg:gap-0 lg:pt-0" id='mission'>
                        <div className="overflow-hidden rounded-lg lg:rounded-none lg:rounded-bl-3xl">
                            <img src="/images/mission.jpg" alt="" />
                        </div>
                        <div className="flex flex-col justify-center lg:pl-16">
                            <div className="mb-4 flex flex-row items-center gap-4 lg:mb-0 lg:flex-col lg:items-start lg:gap-0">
                                <div className="flex size-10 items-center justify-center lg:mb-6 lg:size-12">
                                    <img
                                        src="/images/icons/mission.png"
                                        alt=""
                                    />
                                </div>
                                <h2 className="mb-0 lg:mb-4">Our Mission</h2>
                            </div>
                            <p className="relative mb-0">
                                To identify, develop, and scale highly complex
                                energy assets with precision and domain
                                expertise, delivering long-term value to our
                                stakeholders and communities. We are committed
                                to transforming the energy landscape through
                                strategic investments, innovative solutions, and
                                efficient project execution with a
                                forward-thinking approach that combines
                                technical excellence.
                            </p>
                        </div>
                    </div>
                </MaxWidthWrapper>
            </section>

            <Footer />
        </>
    );
}
