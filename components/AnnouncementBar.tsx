export default function AnnouncementBar() {

    const announcementText = "DROP A REVIEW AND GET A DISCOUNT FOR YOUR NEXT ORDER | WHATSAPP:08146475695";
    const repeatedText = Array(5).fill(announcementText);

    return (
        <div className="w-full bg-emerald text-ivory text-xs py-2 text-center font-medium tracking-wide overflow-hidden whitespace-nowrap border-b border-gold-soft">
            <div className="inline-block animate-marquee">
                {repeatedText.map((text, index) => (
                    <span key={index} className="mx-8">{text}</span>
                ))}
            </div>
        </div>

    );
}