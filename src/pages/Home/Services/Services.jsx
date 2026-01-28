import {
    FiZap,
    FiGlobe,
    FiPackage,
    FiDollarSign,
    FiBriefcase,
    FiRefreshCw,
} from "react-icons/fi";
import ServiceCard from "./ServiceCard";
const totalServices = [
    {
        title: "Express & Standard Delivery",
        description:
            "We deliver parcels within 24–72 hours in Dhaka, Chittagong, Sylhet, Khulna, and Rajshahi. Express delivery available in Dhaka within 4–6 hours from pick-up to drop-off.",
        Icon: FiZap,
    },
    {
        title: "Nationwide Delivery",
        description:
            "We deliver parcels nationwide with home delivery in every district, ensuring your products reach customers within 48–72 hours.",
        Icon: FiGlobe,
    },
    {
        title: "Fulfillment Solution",
        description:
            "We also offer customized service with inventory management support, online order processing, packaging, and after sales support.",
        Icon: FiPackage,
    },
    {
        title: "Cash on Home Delivery",
        description:
            "100% cash on delivery anywhere in Bangladesh with guaranteed safety of your product.",
        Icon: FiDollarSign,
    },
    {
        title: "Corporate Service / Contract In Logistics",
        description:
            "Customized corporate services which includes warehouse and inventory management support.",
        Icon: FiBriefcase,
    },
    {
        title: "Parcel Return",
        description:
            "Through our reverse logistics facility we allow end customers to return or exchange their products with online business merchants.",
        Icon: FiRefreshCw,
    },
];
// -------------- Service section --------------

const Services = () => {
    return (
        <section className="py-16 px-4 md:px-10 bg-base-100">
                <div className="max-w-6xl mx-auto text-center mb-10 ">
                    <h2 className='text-3xl font-bold mb-4 '>Our Services</h2>
                    <p className='text-gray-400 max-w-2xl mx-auto'>Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. 
                        From personal packages to business shipments — we deliver on time, every time.</p>
                </div>
           
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {totalServices.map((totalService, id) => (
                    <ServiceCard key={id} totalService={totalService} />
                ))}
            </div>
        </section >
    );
};

export default Services;