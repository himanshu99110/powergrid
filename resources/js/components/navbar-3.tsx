import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    ChevronDown,
    Kanban,
    Search,
    Spool,
    UtilityPole,
    X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import MaxWidthWrapper from './max-width-wrapper';

const NAV_LINKS = [
    { name: 'Home', href: '/' },

    {
        name: 'About Us',
        isLink: true,
        href: '/about-us',
        megaMenu: [
            { name: 'Overview', href: '/about-us' },
            {
                name: 'Mission & Vision',
                href: '/about-us#vission-mission',
            },
            // {
            //     name: 'Our Values',
            //     href: '/our-values',
            // },
            { name: 'Management Team', href: '/teams' },
            { name: 'Our Investors', href: '/investors' },
            // { name: 'Milestones', href: '/milestones' },
            // { name: 'Life at CubeGrid', href: 'life-at-cubegrid' },
            // { name: 'Certificates', href: '#' },
        ],
    },

    {
        name: 'FOCUS AREAS',
        href: '/focus-areas',
        isLink: true,
        isFullWidth: true,
        megaMenu: [
            {
                name: 'Transmission Infrastructure',
                href: '/focus-areas/transmission-infrastructure',
                icon: <UtilityPole />,
                desc: 'Developing and operating high-voltage transmission networks',
            },
            {
                name: 'EPC for Renewable Evacuation',
                href: '/focus-areas/epc-for-renewable-evacuation',
                icon: <Spool />,
                desc: 'Engineering, procurement, and construction for transmission lines',
            },
            // {
            //     name: 'Pumped Hydro Storage',
            //     href: '/pillar/pumped-hydro-storage',
            //     icon: <DatabaseZap />,
            //     desc: "'Developing pumped storage hydropower (PSH) projects for long-duration energy storage",
            // },
            // {
            //     name: 'Distribution Privatization',
            //     href: '/pillar/distribution-privatization',
            //     icon: <Plug />,
            //     desc: "Participating in India's power distribution reform and privatization.",
            // },
            // {
            //     name: 'Nuclear Power — Shanti',
            //     href: '/pillar/nuclear-power-shanti',
            //     icon: <Radiation />,
            //     desc: "Preparing for India's opening of nuclear energy to the private sector.",
            // },
            // {
            //     name: 'Green Hydrogen',
            //     href: '/pillar/green-hydrogen',
            //     icon: <Heading2 />,
            //     desc: 'Developing green hydrogen production facilities powered by dedicated renewable energy.',
            // },
        ],
    },

    {
        name: 'Projects',
        href: '/projects',
    },

    // {
    //     name: 'Blogs',
    //     href: '/blogs',
    // },

    {
        name: 'Media',
        href: '#',
        megaMenu: [
            { name: 'News & Updates', href: '/news' },
            { name: 'Events', href: '/events' },
            { name: 'Gallery', href: '/gallery' },
        ],
    },

    {
        name: 'Career',
        href: '#',
        megaMenu: [
            { name: 'Life@CubeGrid', href: '/life-at-cubegrid' },
            { name: 'Apply Now', href: '/career' },
        ],
    },

    {
        name: 'Contact Us',
        href: '/contact-us',
        megaMenu: [
            { name: 'Reach Us', href: '/contact-us' },
            { name: 'Enquiry', href: '/enquiry' },
        ],
    },
];

interface SearchResult {
    title: string;
    href: string;
    type: string;
    excerpt?: string | null;
}

export const NavbarThree = () => {
    const [isSticky, setIsSticky] = useState(false);
    const [lastScrollY, setLastScrollY] = useState(0);

    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const searchInputRef = useRef<HTMLInputElement>(null);

    const [isMobileSheetOpen, setIsMobileSheetOpen] = useState(false);
    const [openMobileMenus, setOpenMobileMenus] = useState<
        Record<string, boolean>
    >({});

    const { url } = usePage();

    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
    const [isSearching, setIsSearching] = useState(false);

    const closeSearch = () => {
        setIsSearchOpen(false);
        setSearchQuery('');
        setSearchResults([]);
    };

    useEffect(() => {
        const trimmed = searchQuery.trim();

        if (trimmed.length < 2) {
            setSearchResults([]);
            setIsSearching(false);
            return;
        }

        const controller = new AbortController();
        setIsSearching(true);

        const timer = setTimeout(async () => {
            try {
                const res = await fetch(
                    `/search?q=${encodeURIComponent(trimmed)}`,
                    {
                        headers: { Accept: 'application/json' },
                        signal: controller.signal,
                    },
                );

                if (!res.ok) throw new Error('Search failed');
                const data = await res.json();
                setSearchResults(data.results ?? []);
            } catch (err) {
                if ((err as Error).name !== 'AbortError') {
                    setSearchResults([]);
                }
            } finally {
                setIsSearching(false);
            }
        }, 250);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [searchQuery]);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            if (currentScrollY > 150) {
                if (currentScrollY > lastScrollY) {
                    setIsSticky(true);
                }
            } else {
                setIsSticky(false);
            }
            setLastScrollY(currentScrollY);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [lastScrollY]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setIsSearchOpen(false);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    useEffect(() => {
        if (isSearchOpen && searchInputRef.current) {
            searchInputRef.current.focus();
        }
    }, [isSearchOpen]);

    const toggleMobileMenu = (name: string) => {
        setOpenMobileMenus((prev) => ({
            ...prev,
            [name]: !prev[name],
        }));
    };

    return (
        <>
            <div
                className={cn(
                    'fixed z-100 flex max-h-[85vh] min-h-60 w-full flex-col bg-white shadow-xl transition-transform duration-500 ease-in-out md:min-h-80',
                    isSearchOpen ? 'translate-y-0' : '-translate-y-full',
                )}
            >
                {/* Top Header Area */}
                <div className="flex w-full shrink-0 items-center justify-between px-8 py-6 md:px-16 md:py-8">
                    <img
                        src="/images/logo.webp"
                        alt="Logo"
                        className="h-10 object-contain md:h-12"
                    />
                    <button
                        onClick={closeSearch}
                        className="text-black transition-transform duration-300 hover:rotate-90 hover:text-gray-500"
                        aria-label="Close search"
                    >
                        <X className="size-8 md:size-13" strokeWidth={1} />
                    </button>
                </div>

                {/* Centered Search Input & Results Area */}
                <div className="flex flex-1 flex-col items-center overflow-y-auto px-6 pb-8">
                    <div className="relative w-full max-w-6xl">
                        <input
                            ref={searchInputRef}
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search ..."
                            className="search-border w-full bg-transparent py-4 pr-14 pl-0 font-heading text-2xl font-light text-black transition-colors outline-none placeholder:text-gray-400 focus:border-black md:text-4xl"
                        />
                        <span className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 text-black">
                            <Search
                                className="size-6 md:size-9"
                                strokeWidth={1.5}
                            />
                        </span>
                    </div>

                    {/* Live Results */}
                    {searchQuery.trim().length >= 2 && (
                        <div className="mt-6 w-full max-w-6xl">
                            {isSearching ? (
                                <p className="py-4 text-sm text-gray-500">
                                    Searching...
                                </p>
                            ) : searchResults.length > 0 ? (
                                <ul className="divide-y divide-gray-100">
                                    {searchResults.map((item, idx) => (
                                        <li key={`${item.href}-${idx}`}>
                                            <Link
                                                href={item.href}
                                                onClick={closeSearch}
                                                className="group flex items-center justify-between gap-4 py-3.5 transition-colors hover:bg-gray-50/80"
                                            >
                                                <div className="min-w-0">
                                                    <p className="truncate mb-2 font-semibold text-lg text-black group-hover:text-primary">
                                                        {item.title}
                                                    </p>
                                                    {item.excerpt && (
                                                        <p className='text-[#333]'>
                                                            {item.excerpt}
                                                        </p>
                                                    )}
                                                </div>
                                                <ArrowRight className="size-4 shrink-0 text-gray-300 transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="py-4 text-sm text-gray-500">
                                    No results found for &ldquo;
                                    {searchQuery.trim()}&rdquo;.
                                </p>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Background overlay when search is open */}
            {isSearchOpen && (
                <div
                    className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-opacity duration-500"
                    onClick={closeSearch}
                />
            )}

            {/* Background overlay when search is open */}
            {isSearchOpen && (
                <div
                    className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-opacity duration-500"
                    onClick={() => setIsSearchOpen(false)}
                />
            )}
            <header
                className={`${isSticky ? 'animate-slidedown sticky md:top-0' : 'relative md:absolute md:top-4'} top-0 right-0 left-0 z-50 w-full ${isSticky ? 'translate-y-0' : 'translate-y-0'}`}
            >
                <MaxWidthWrapper
                    className={cn(
                        'max-w-full px-0',
                        isSticky
                            ? 'md:max-w-full lg:px-0'
                            : 'md:max-w-354 md:px-6 lg:px-8 xl:px-4',
                    )}
                >
                    <div
                        className={cn(
                            'flex h-16 items-center justify-between bg-white px-4 shadow-md',
                            isSticky
                                ? 'md:h-24 md:px-12'
                                : 'ring ring-gray-200 md:h-22 md:rounded-xl md:px-8',
                        )}
                    >
                        <div className="flex h-full w-38 shrink-0 items-center gap-2 md:w-40 lg:w-60">
                            <Link href="/">
                                <img
                                    src="/images/logo.webp"
                                    alt="Logo"
                                    className="object-contain"
                                />
                            </Link>
                        </div>
                        <nav className="relative hidden h-full items-center gap-8 lg:flex">
                            {NAV_LINKS.map((link) => {
                                const hasMegaMenu = !!link.megaMenu;
                                return (
                                    <div
                                        key={link.name}
                                        className="group relative flex h-full items-center nth-last-[2]:[&_.top-arrow]:right-12 nth-last-[2]:[&_.top-arrow]:left-auto! nth-last-[2]:[&>div]:right-0 nth-last-[2]:[&>div]:left-auto!"
                                    >
                                        {hasMegaMenu ? (
                                            link.isLink ? (
                                                <Link
                                                    href={link.href}
                                                    className="flex items-center gap-1.5 font-heading text-xl text-black uppercase transition-colors hover:text-accent"
                                                >
                                                    {link.name}

                                                    <ChevronDown
                                                        size={18}
                                                        className="transition-transform duration-300 group-hover:rotate-180"
                                                    />
                                                </Link>
                                            ) : (
                                                <button
                                                    type="button"
                                                    className="flex items-center gap-1.5 font-heading text-xl text-black uppercase transition-colors hover:text-accent"
                                                >
                                                    {link.name}

                                                    <ChevronDown
                                                        size={18}
                                                        className="transition-transform duration-300 group-hover:rotate-180"
                                                    />
                                                </button>
                                            )
                                        ) : (
                                            <Link
                                                href={link.href}
                                                className="font-heading text-xl text-black uppercase transition-colors hover:text-accent"
                                            >
                                                {link.name}
                                            </Link>
                                        )}
                                        {hasMegaMenu && (
                                            <div
                                                className={cn(
                                                    'invisible absolute z-50 opacity-0 transition-all duration-300 ease-out group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100',
                                                    link.isFullWidth
                                                        ? 'top-full -left-6 w-max translate-y-8 scale-95 group-hover:translate-y-0 group-hover:scale-100'
                                                        : 'top-full -left-6 w-max translate-y-8 scale-95 group-hover:translate-y-0 group-hover:scale-100',
                                                )}
                                            >
                                                {link.isFullWidth ? (
                                                    <div className="relative w-max gap-6 rounded-lg bg-white p-4 shadow-xl ring-1 ring-black/10">
                                                        <div className="top-arrow absolute -top-2 left-12 h-4 w-4 rotate-45 rounded-tl-xs border-t border-l border-black/10 bg-white" />
                                                        <div className="w-74 min-w-74">
                                                            {link.megaMenu.map(
                                                                (item) => (
                                                                    <Link
                                                                        key={
                                                                            item.name
                                                                        }
                                                                        href={
                                                                            item.href
                                                                        }
                                                                        className="group/item nav-border flex items-center justify-between px-3 py-3 transition-colors hover:bg-gray-50"
                                                                    >
                                                                        <span className="text-base font-medium text-black transition-colors group-hover/item:text-primary">
                                                                            {
                                                                                item.name
                                                                            }
                                                                        </span>
                                                                        <span className="translate-x-1 text-gray-300 opacity-0 transition-all group-hover/item:translate-x-0 group-hover/item:text-primary group-hover/item:opacity-100">
                                                                            <ArrowRight
                                                                                size={
                                                                                    18
                                                                                }
                                                                            />
                                                                        </span>
                                                                    </Link>
                                                                ),
                                                            )}
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <div className="relative w-max gap-6 rounded-lg bg-white p-4 shadow-xl ring-1 ring-black/10">
                                                        <div className="top-arrow absolute -top-2 left-12 h-4 w-4 rotate-45 rounded-tl-xs border-t border-l border-black/10 bg-white" />
                                                        <div className="w-60 min-w-60">
                                                            {link.megaMenu.map(
                                                                (item) => (
                                                                    <Link
                                                                        key={
                                                                            item.name
                                                                        }
                                                                        href={
                                                                            item.href
                                                                        }
                                                                        className="group/item nav-border flex items-center justify-between px-3 py-3 transition-colors hover:bg-gray-50"
                                                                    >
                                                                        <span className="text-base font-medium text-black transition-colors group-hover/item:text-primary">
                                                                            {
                                                                                item.name
                                                                            }
                                                                        </span>
                                                                        <span className="translate-x-1 text-gray-300 opacity-0 transition-all group-hover/item:translate-x-0 group-hover/item:text-primary group-hover/item:opacity-100">
                                                                            <ArrowRight
                                                                                size={
                                                                                    18
                                                                                }
                                                                            />
                                                                        </span>
                                                                    </Link>
                                                                ),
                                                            )}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}

                            <button
                                onClick={() => setIsSearchOpen(true)}
                                className="flex size-12 cursor-pointer items-center justify-center rounded-full bg-accent-foreground text-white transition-all duration-300 hover:bg-black/10 hover:text-black"
                            >
                                <Search className="transition-all duration-300" />
                            </button>
                        </nav>
                        <div className="flex items-center gap-1 lg:hidden">
                            <button
                                onClick={() => setIsSearchOpen(true)}
                                className="flex size-10 items-center justify-center text-black transition-colors hover:bg-gray-200"
                            >
                                <Search size={20} />
                            </button>

                            <Sheet
                                open={isMobileSheetOpen}
                                onOpenChange={setIsMobileSheetOpen}
                            >
                                <SheetTrigger asChild>
                                    <button className="flex items-center justify-center transition-colors">
                                        <Kanban
                                            size={24}
                                            className="rotate-90"
                                        />
                                    </button>
                                </SheetTrigger>
                                <SheetContent
                                    side="right"
                                    className="w-full overflow-y-auto sm:w-full"
                                >
                                    <SheetHeader className="nav-border mb-2">
                                        <SheetTitle className="mb-0 text-left">
                                            <img
                                                src="/images/logo.webp"
                                                alt="Logo"
                                                className="h-8 object-contain"
                                            />
                                        </SheetTitle>
                                    </SheetHeader>

                                    <div className="flex flex-col">
                                        {NAV_LINKS.map((link) => {
                                            const hasMegaMenu = !!link.megaMenu;
                                            const isExpanded =
                                                openMobileMenus[link.name];

                                            return (
                                                <div
                                                    key={link.name}
                                                    className="flex flex-col px-4"
                                                >
                                                    {hasMegaMenu ? (
                                                        <button
                                                            onClick={() =>
                                                                toggleMobileMenu(
                                                                    link.name,
                                                                )
                                                            }
                                                            className="flex w-full items-center justify-between rounded-lg pb-4 font-heading text-2xl font-medium text-black transition-colors"
                                                        >
                                                            {link.name}
                                                            <ChevronDown
                                                                size={18}
                                                                className={cn(
                                                                    'transition-transform duration-300',
                                                                    isExpanded &&
                                                                        'rotate-180',
                                                                )}
                                                            />
                                                        </button>
                                                    ) : (
                                                        <Link
                                                            href={link.href}
                                                            onClick={() =>
                                                                setIsMobileSheetOpen(
                                                                    false,
                                                                )
                                                            }
                                                            className="block w-full rounded-lg pb-4 font-heading text-2xl font-medium text-black transition-colors"
                                                        >
                                                            {link.name}
                                                        </Link>
                                                    )}

                                                    {/* Mobile Submenu Dropdown */}
                                                    {hasMegaMenu &&
                                                        isExpanded && (
                                                            <div className="mb-6 flex flex-col gap-2">
                                                                {link.megaMenu.map(
                                                                    (item) => (
                                                                        <Link
                                                                            key={
                                                                                item.name
                                                                            }
                                                                            href={
                                                                                item.href
                                                                            }
                                                                            onClick={() =>
                                                                                setIsMobileSheetOpen(
                                                                                    false,
                                                                                )
                                                                            }
                                                                            className="flex items-start gap-2 px-2 text-base text-black"
                                                                        >
                                                                            <span className="mt-2 size-1 rounded-full bg-accent" />
                                                                            {
                                                                                item.name
                                                                            }
                                                                        </Link>
                                                                    ),
                                                                )}
                                                            </div>
                                                        )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                </SheetContent>
                            </Sheet>
                        </div>
                    </div>
                </MaxWidthWrapper>
            </header>
        </>
    );
};
