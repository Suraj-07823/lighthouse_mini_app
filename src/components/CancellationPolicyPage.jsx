import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const policies = [
    "The reservation must be cancelled 3 days prior to the date of arrival.",
    "A charge of 25% is levied as minimum cancellation charges.",
    "50% cancellation fee will be charged if cancelled less than 7 days prior to arrival.",
    "The full amount will be levied for cancellations received within 3 days prior to the arrival."
];

export default function CancellationPolicyPage() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return (
        <div className="min-h-screen bg-[#0c0c0c] text-white pt-32 px-6 pb-24">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="font-serif text-5xl md:text-7xl mb-6">Cancellation Policy</h1>
                    <p className="font-sans text-lg md:text-xl text-white/70">
                        Please review our cancellation terms and conditions before making a reservation.
                    </p>
                </div>

                <div className="bg-white/5 rounded-3xl p-8 md:p-12 border border-white/10">
                    <ul className="space-y-6">
                        {policies.map((policy, index) => (
                            <li key={index} className="flex gap-6 items-start group">
                                <span className="flex-shrink-0 w-8 h-8 rounded-full border border-brand-gold text-brand-gold flex items-center justify-center font-sans font-medium text-sm mt-0.5 group-hover:bg-brand-gold group-hover:text-black transition-colors">
                                    {index + 1}
                                </span>
                                <p className="font-sans text-white/80 text-lg leading-relaxed pt-1">
                                    {policy}
                                </p>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}
