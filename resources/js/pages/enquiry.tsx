import PageBanner from '@/components/common/page-banner';
import Footer from '@/components/footer';
import MaxWidthWrapper from '@/components/max-width-wrapper';
import { NavbarThree } from '@/components/navbar-3';
import { ArrowRight } from 'lucide-react';
import { Head } from '@inertiajs/react';
import TopLabel from '@/components/common/top-label';
import { FormEvent, useState } from 'react';
import { toast } from 'sonner';
import axios from 'axios';

const initialValues = {
    name: '',
    company: '',
    email: '',
    phone: '',
    enquiry_type: '',
    state: '',
    city: '',
    message: '',
};

export default function Enquiry() {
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
            const res = await axios.post('/enquiry-submit', values, {
                headers: { Accept: 'application/json' },
            });
            toast.success(
                res.data?.message ||
                    'Thank you! Your enquiry has been submitted.',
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
        'w-full rounded-md bg-gray-100 px-4 py-3.5 text-gray-900 placeholder:text-gray-500 ring-1 ring-gray-200 transition-shadow focus:ring-2 focus:ring-accent focus:outline-none';
    return (
        <>
            <Head title="Enquiry" />

            <NavbarThree />

            <PageBanner title="Enquiry" image="/images/contact-4.png" />

            <section className="relative overflow-hidden bg-white py-10 font-sans md:py-24">
                <MaxWidthWrapper>
                    <div className="relative mx-auto max-w-4xl">
                        {/* Heading */}
                        <div className="mb-10 flex flex-col items-center text-center md:mb-10">
                            <TopLabel text="Get In Touch" />
                            <h2>Tell Us About Your Project</h2>

                            <p className="mx-auto md:text-lg">
                                Share your requirements with our team. We'll
                                connect with you to discuss your enquiry and
                                explore <br />
                                how we can work together.
                            </p>
                        </div>

                        {/* Enquiry form */}
                        <div className="rounded-2xl bg-white p-6 shadow-xl ring-1 ring-accent/30 md:p-10">
                            <form className="space-y-6" onSubmit={handleSubmit}>
                                <div className="grid gap-5 sm:grid-cols-2">
                                    <div>
                                        <label
                                            htmlFor="fullName"
                                            className="mb-2 block text-sm font-medium text-gray-800"
                                        >
                                            Full Name{' '}
                                            <span className="text-red-500">
                                                *
                                            </span>
                                        </label>
                                        <input
                                            id="fullName"
                                            name="name"
                                            type="text"
                                            placeholder="Enter your full name"
                                            autoComplete="name"
                                            required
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
                                        <label
                                            htmlFor="company"
                                            className="mb-2 block text-sm font-medium text-gray-800"
                                        >
                                            Company Name{' '}
                                            <span className="text-red-500">
                                                *
                                            </span>
                                        </label>
                                        <input
                                            id="company"
                                            name="company"
                                            type="text"
                                            placeholder="Enter company name"
                                            autoComplete="organization"
                                            required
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

                                <div className="grid gap-5 sm:grid-cols-2">
                                    <div>
                                        <label
                                            htmlFor="email"
                                            className="mb-2 block text-sm font-medium text-gray-800"
                                        >
                                            Email Address{' '}
                                            <span className="text-red-500">
                                                *
                                            </span>
                                        </label>
                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            placeholder="Enter email address"
                                            autoComplete="email"
                                            required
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
                                        <label
                                            htmlFor="phone"
                                            className="mb-2 block text-sm font-medium text-gray-800"
                                        >
                                            Phone Number{' '}
                                            <span className="text-red-500">
                                                *
                                            </span>
                                        </label>
                                        <input
                                            id="phone"
                                            name="phone"
                                            type="tel"
                                            placeholder="Enter phone number"
                                            autoComplete="tel"
                                            required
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
                                    <label
                                        htmlFor="organizationType"
                                        className="mb-2 block text-sm font-medium text-gray-800"
                                    >
                                        Enquiry Type{' '}
                                        <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        id="organizationType"
                                        name="enquiry_type"
                                        required
                                        value={values.enquiry_type}
                                        onChange={(e) =>
                                            handleChange(
                                                'enquiry_type',
                                                e.target.value,
                                            )
                                        }
                                        className="w-full rounded-md bg-gray-100 px-4 py-3.5 text-gray-800 ring-1 ring-gray-200 transition-shadow focus:ring-2 focus:ring-accent focus:outline-none"
                                    >
                                        <option value="" disabled>
                                            Select enquiry type
                                        </option>
                                        <option value="General Enquiry">
                                            General Enquiry
                                        </option>
                                        <option value="Feedback">
                                            Feedback
                                        </option>
                                        <option value="Partnership">
                                            Partnership
                                        </option>
                                        <option value="Other">Other</option>
                                    </select>
                                    {errors.enquiry_type && (
                                        <p className="mt-1 mb-0 text-xs text-red-600">
                                            {errors.enquiry_type}
                                        </p>
                                    )}
                                </div>

                                {/* State and City */}
                                <div className="grid gap-5 sm:grid-cols-2">
                                    <div>
                                        <label
                                            htmlFor="state"
                                            className="mb-2 block text-sm font-medium text-gray-800"
                                        >
                                            State{' '}
                                            <span className="text-red-500">
                                                *
                                            </span>
                                        </label>
                                        <input
                                            id="state"
                                            name="state"
                                            type="text"
                                            placeholder="Enter state"
                                            autoComplete="address-level1"
                                            required
                                            value={values.state}
                                            onChange={(e) =>
                                                handleChange(
                                                    'state',
                                                    e.target.value,
                                                )
                                            }
                                            className={inputClass}
                                        />
                                        {errors.state && (
                                            <p className="mt-1 mb-0 text-xs text-red-600">
                                                {errors.state}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="city"
                                            className="mb-2 block text-sm font-medium text-gray-800"
                                        >
                                            City{' '}
                                            <span className="text-red-500">
                                                *
                                            </span>
                                        </label>
                                        <input
                                            id="city"
                                            name="city"
                                            type="text"
                                            placeholder="Enter city"
                                            autoComplete="address-level2"
                                            required
                                            value={values.city}
                                            onChange={(e) =>
                                                handleChange(
                                                    'city',
                                                    e.target.value,
                                                )
                                            }
                                            className={inputClass}
                                        />
                                        {errors.city && (
                                            <p className="mt-1 mb-0 text-xs text-red-600">
                                                {errors.city}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <label
                                        htmlFor="message"
                                        className="mb-2 block text-sm font-medium text-gray-800"
                                    >
                                        Your Message{' '}
                                        <span className="text-red-500">*</span>
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={5}
                                        placeholder="Tell us about your project or requirements..."
                                        required
                                        value={values.message}
                                        onChange={(e) =>
                                            handleChange(
                                                'message',
                                                e.target.value,
                                            )
                                        }
                                        className={`${inputClass} resize-y`}
                                    />
                                    {errors.message && (
                                        <p className="mt-1 mb-0 text-xs text-red-600">
                                            {errors.message}
                                        </p>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    disabled={sending}
                                    className="mx-auto mt-8 flex w-full items-center justify-center gap-3 rounded-md bg-accent px-6 py-4 font-semibold text-white transition-colors duration-300 hover:bg-accent/90 disabled:opacity-60 sm:w-auto"
                                >
                                    {sending
                                        ? 'Submitting...'
                                        : 'Submit Enquiry'}
                                    <ArrowRight className="size-4" />
                                </button>
                            </form>
                        </div>
                    </div>
                </MaxWidthWrapper>
            </section>

            <Footer />
        </>
    );
}
