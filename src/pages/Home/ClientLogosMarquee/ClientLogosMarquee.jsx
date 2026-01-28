import Marquee from "react-fast-marquee";
import logo1 from '../../../assets/brands/amazon.png';
import logo2 from '../../../assets/brands/casio.png';
import logo3 from '../../../assets/brands/amazon_vector.png';
import logo4 from '../../../assets/brands/moonstar.png';
import logo5 from '../../../assets/brands/randstad.png';
import logo6 from '../../../assets/brands/start.png';
import logo7 from '../../../assets/brands/start_people1.png';

const ClientLogosMarquee = () => {
    const logos = [
        logo1,
        logo2,
        logo3,
        logo4,
        logo5,
        logo6,
        logo7
    ];
    return (
        <section className="bg-base-200 py-12 mb-14">
            <div className="max-w-6xl mx-auto text-center mb-8">
                <h2 className="text-2xl font-bold">Trusted by Leading Brands</h2>
                <p className="text-gray-600 mt-2">
                    Companies who rely on our delivery network
                </p>
            </div>

            <Marquee
                pauseOnHover={true}
                gradient={false}
                speed={50}
                className="py-4"
            >
                {logos.map((logo, index) => (
                    <div key={index} className="mx-17 mb-3 flex items-center justify-center">
                        <img
                            src={logo}
                            alt={`client-${index}`}
                            className="h-6 w-auto opacity-80 hover:opacity-100 transition-opacity"
                        />
                    </div>
                ))}
            </Marquee>
        </section>
    );
};

export default ClientLogosMarquee;