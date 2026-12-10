import PageBanner from '@/components/common/page-banner';
import TopLabel from '@/components/common/top-label';
import Footer from '@/components/footer';
import MaxWidthWrapper from '@/components/max-width-wrapper';
import { NavbarThree } from '@/components/navbar-3';
import axios from 'axios';
import {
    ArrowRight,
    Building2,
    Globe,
    Landmark,
    Mail,
    MapPin,
    Phone,
    Settings,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import { toast } from 'sonner';

const features = [
    {
        title: 'Lenders & DFIs',
        desc: 'ECAs, ADB, KfW, JICA, JBIC, IFC, AIIB, EIB, US DFC',
        icon: <Building2 className="h-6 w-6 text-black" />,
    },
    {
        title: 'EPC & Technology',
        desc: 'Equipment OEMs, engineering firms, technology providers',
        icon: <Settings className="h-6 w-6 text-black" />,
    },
    {
        title: 'Government',
        desc: 'CERC, CEA, CTU, STUs, state agencies',
        icon: <Landmark className="h-6 w-6 text-black" />,
    },
    {
        title: 'Land & Development',
        desc: 'Site opportunities, JV partners, co-developers',
        icon: <Globe className="h-6 w-6 text-black" />,
    },
];

type Props = {
    sectionId?: number;
};

const initialValues = {
    name: '',
    company: '',
    email: '',
    phone: '',
    enquiry_type: '',
    message: '',
};

export default function ContactUs({ sectionId }: Props) {
    const [values, setValues] = useState<Record<string, string>>(initialValues);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [sending, setSending] = useState(false);

    const handleChange = (field: string, value: string) => {
        setValues((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors((prev) => {
                const next = { ...prev };
                delete next[field];
                return next;
            });
        }
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setSending(true);
        setErrors({});

        try {
            const res = await axios.post('/contact-submit', values, {
                headers: { Accept: 'application/json' },
            });
            toast.success(
                res.data?.message || 'Thank you! Your message has been sent.',
            );
            setValues(initialValues);
        } catch (err: any) {
            const bag = err?.response?.data?.errors;
            if (bag) {
                setErrors(
                    Object.fromEntries(
                        Object.entries(bag).map(([k, v]: any) => [
                            k,
                            Array.isArray(v) ? v[0] : String(v),
                        ]),
                    ),
                );
                toast.error(
                    err.response.data.message ||
                        'Please check the highlighted fields.',
                );
            } else {
                toast.error('Something went wrong. Please try again.');
            }
        } finally {
            setSending(false);
        }
    };

    const inputClass =
        'w-full rounded-sm bg-gray-100 px-4 py-3.5 text-black placeholder-gray-800 ring ring-gray-200 transition-shadow focus:ring-1 focus:ring-[#54a93c] focus:outline-none';

    return (
        <>
            <NavbarThree />
            <PageBanner title="Contact Us" image="/images/enquiry.png" />
            <section className="custom-border-bottom-200 relative w-full overflow-hidden bg-white py-10 font-sans lg:py-20">
                {/* Background Image - Right Side (Visible on large screens) */}
                <div className="absolute top-0 right-0 z-0 hidden h-full w-[36%] lg:block">
                    <img
                        src="/images/blue-gradient.jpg"
                        alt="Tailor working"
                        className="h-full w-full object-cover"
                    />
                </div>
                <MaxWidthWrapper>
                    <div className="relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-8">
                        {/* Left Column: Content */}
                        <div className="max-w-4xl">
                            <TopLabel text="Connect" />
                            <h2>Cube Grid Advisors Private Limited</h2>

                            <p className="mb-10">
                                Whether you're a lender, EPC partner, technology
                                provider, government agency, or future team
                                member — let's build India's energy future
                                together.
                            </p>

                            <div className="flex flex-col items-start gap-3">
                                <div className="flex items-start gap-5">
                                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-yellow-50 text-yellow-500 ring ring-yellow-200 lg:size-12">
                                        <Mail className="size-5 md:size-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-medium text-gray-800">
                                            Email
                                        </h3>
                                        <p className="font-medium">
                                            admin@cubegrid.in
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-5">
                                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-yellow-50 text-yellow-500 ring ring-yellow-200 lg:size-12">
                                        <Phone className="size-5 md:size-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-medium text-gray-800">
                                            Phone Number
                                        </h3>
                                        <p className="font-medium">
                                            +91 85850 64046
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-5">
                                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-yellow-50 text-yellow-500 ring ring-yellow-200 lg:size-12">
                                        <MapPin className="size-5 md:size-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-medium text-gray-800">
                                            Address
                                        </h3>
                                        <p className="font-medium">
                                            7th Floor, Block B, Vatika Business
                                            Park Sohna Road,
                                            <br />
                                            Sector-49 Gurugram, Haryana - 122018
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Form */}
                        <div className="mx-auto w-full max-w-lg rounded-lg shadow-lg lg:mr-0 lg:ml-auto lg:rounded-2xl lg:shadow-2xl">
                            <div className="overflow-hidden rounded-2xl bg-white p-6 ring ring-accent md:p-10">
                                <h3 className="mb-3 text-2xl font-semibold text-black lg:text-3xl">
                                    Get in Touch
                                </h3>
                                <p className="mb-6 text-base text-gray-700 lg:mb-8">
                                    Have a question? We'd love to hear from you.
                                </p>

                                <form
                                    className="space-y-4"
                                    onSubmit={handleSubmit}
                                >
                                    <div className="grid gap-4 md:grid-cols-2">
                                        <div>
                                            <input
                                                type="text"
                                                name="name"
                                                required
                                                placeholder="Full Name *"
                                                value={values.name}
                                                onChange={(e) =>
                                                    handleChange(
                                                        'name',
                                                        e.target.value,
                                                    )
                                                }
                                                className={inputClass}
                                            />
                                            {errors.name && (
                                                <p className="mt-1 mb-0 text-xs text-red-600">
                                                    {errors.name}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <input
                                                type="text"
                                                name="company"
                                                required
                                                placeholder="Company *"
                                                value={values.company}
                                                onChange={(e) =>
                                                    handleChange(
                                                        'company',
                                                        e.target.value,
                                                    )
                                                }
                                                className={inputClass}
                                            />
                                            {errors.company && (
                                                <p className="mt-1 mb-0 text-xs text-red-600">
                                                    {errors.company}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                    <div className="grid gap-4 md:grid-cols-2">
                                        <div>
                                            <input
                                                type="email"
                                                name="email"
                                                required
                                                placeholder="Email Address *"
                                                value={values.email}
                                                onChange={(e) =>
                                                    handleChange(
                                                        'email',
                                                        e.target.value,
                                                    )
                                                }
                                                className={inputClass}
                                            />
                                            {errors.email && (
                                                <p className="mt-1 mb-0 text-xs text-red-600">
                                                    {errors.email}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <input
                                                type="tel"
                                                name="phone"
                                                required
                                                placeholder="Phone Number *"
                                                value={values.phone}
                                                onChange={(e) =>
                                                    handleChange(
                                                        'phone',
                                                        e.target.value,
                                                    )
                                                }
                                                className={inputClass}
                                            />
                                            {errors.phone && (
                                                <p className="mt-1 mb-0 text-xs text-red-600">
                                                    {errors.phone}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                    <div>
                                        <select
                                            name="enquiry_type"
                                            required
                                            value={values.enquiry_type}
                                            onChange={(e) =>
                                                handleChange(
                                                    'enquiry_type',
                                                    e.target.value,
                                                )
                                            }
                                            className="w-full rounded-sm bg-gray-100 px-4 py-3.5 text-gray-800 ring ring-gray-200 transition-shadow focus:ring-1 focus:ring-[#54a93c] focus:outline-none"
                                        >
                                            <option value="" disabled>
                                                Enquiry Type *
                                            </option>
                                            <option value="General Enquiry">
                                                General Enquiry
                                            </option>
                                            <option value="Partnership">
                                                Partnership
                                            </option>
                                            <option value="Feedback">
                                                Feedback
                                            </option>
                                            <option value="Other">Other</option>
                                        </select>
                                        {errors.enquiry_type && (
                                            <p className="mt-1 mb-0 text-xs text-red-600">
                                                {errors.enquiry_type}
                                            </p>
                                        )}
                                    </div>
                                    <div>
                                        <textarea
                                            name="message"
                                            placeholder="Write Here..."
                                            rows={3}
                                            value={values.message}
                                            onChange={(e) =>
                                                handleChange(
                                                    'message',
                                                    e.target.value,
                                                )
                                            }
                                            className={`${inputClass} resize-none`}
                                        ></textarea>
                                        {errors.message && (
                                            <p className="mt-1 mb-0 text-xs text-red-600">
                                                {errors.message}
                                            </p>
                                        )}
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={sending}
                                        className="mt-10 flex items-center gap-2 rounded-sm bg-primary px-6 py-3.5 font-semibold text-white transition-colors duration-300 hover:bg-primary/90 disabled:opacity-60"
                                    >
                                        {sending
                                            ? 'Sending...'
                                            : 'Send Message'}
                                        <ArrowRight className="h-4 w-4" />
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </MaxWidthWrapper>
            </section>
            <section className="pt-10 pb-10 lg:pt-20 lg:pb-20">
                <MaxWidthWrapper>
                    <div className="flex flex-col">
                        <div className="relative h-50 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-sm lg:h-140">
                            <iframe
                                title="Registered Office Map - Gurugram"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3509.4473961922954!2d77.0446628!3d28.405754100000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d23005e9403cb%3A0x9dfda8499af6c80f!2sCube%20Grid%20Advisors%20Private%20Limited!5e0!3m2!1sen!2sin!4v1795423273732!5m2!1sen!2sin"
                                className="h-full w-full border-0"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                allowFullScreen
                            />
                        </div>
                    </div>
                </MaxWidthWrapper>
            </section>
            <Footer />
        </>
    );
}
