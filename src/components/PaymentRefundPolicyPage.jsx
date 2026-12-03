import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const policies = [
    "When you cancel a booking and are entitled to a refund, the refund is initiated right away. The process takes between 2 - 4 weeks until the whole amount is reflected in your account or your credit card statement, depending on the billing cycle of your credit card and the processing time of the bank.",
    "The refund amount depends on numerous factors such as the park’s cancellation policy, time of cancellation, and processing fees.",
    "In case of an unconfirmed reservation, the whole token amount will be refunded. However, the process would still take a maximum of 2 - 4 weeks for the entire amount to reflect in your accounts."
];

export default function PaymentRefundPolicyPage() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return (
        <div className="min-h-screen bg-[#0c0c0c] text-white pt-32 px-6 pb-24">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="font-serif text-5xl md:text-7xl mb-6">Payment & Refund Policy</h1>
                    <p className="font-sans text-lg md:text-xl text-white/70">
                        Please read our policy carefully to understand how your payments and refunds are processed.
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
