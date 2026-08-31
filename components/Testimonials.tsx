import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";

export default function Testimonials() {
    const reviews = [
        {
            id: 1,
            name: "Chiamaka O.",
            location: "Victoria Island, Lagos",
            text: "AURÉ completely transformed my routine. The delivery was incredibly fast, and the products were perfectly packaged. Highly recommend!",
        },
        {
            id: 2,
            name: "Zainab A.",
            location: "Abuja",
            text: "Finally, a place to get authentic COSRX and CeraVe products without the ridiculous markup. This is officially my go-to skincare store.",
        },
        {
            id: 3,
            name: "Toluwani M.",
            location: "Lekki, Lagos",
            text: "The customer service is top-notch. Finding authentic, premium skincare used to be a huge hassle, but buying from here was seamless.",
        }
    ];

    return (
        <section className="w-full bg-stone-50 py-20 px-4">
            <div className="max-w-7xl mx-auto">
                
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-ink mb-4">Loved by Skincare Enthusiasts</h2>
                    <p className="text-stone-500 max-w-2xl mx-auto">Don't just take our word for it. Here is what our community has to say about their experience.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reviews.map((review) => (
                        <div key={review.id} className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 flex flex-col hover:shadow-md transition-shadow">
                            
                            <div className="flex gap-1 text-emerald mb-6">
                                {[...Array(5)].map((_, i) => (
                                    <FontAwesomeIcon key={i} icon={faStar} className="w-4 h-4" />
                                ))}
                            </div>

                            <p className="text-stone-600 leading-relaxed mb-8 flex-1 italic">
                                "{review.text}"
                            </p>

                            <div>
                                <h4 className="font-bold text-ink">{review.name}</h4>
                                <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider mt-1">{review.location}</p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}