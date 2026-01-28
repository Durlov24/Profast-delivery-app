import React from 'react';
import BenefitCard from './BenefitCard';
import image1 from "../../../assets/benefitPic/illustration.png";
import image2 from "../../../assets/benefitPic/vector.png"
const benefits = [
    {
        id: 1,
        image: image1,
        title: "Fast Nationwide Coverage",
        description:
            "Deliver parcels anywhere in Bangladesh with reliable and consistent service ensuring on-time arrival every time.",
    },
    {
        id: 2,
        image: image2,
        title: "Affordable Shipping Rates",
        description:
            "Enjoy the most competitive delivery rates for both personal and business parcels without compromising on quality.",
    },
    {
        id: 3,
        image: image2,
        title: "Eco-Friendly Operations",
        description:
            "We are committed to reducing carbon emissions with optimized delivery routes and eco-friendly packaging options.",
    },
];

const BenefitsSection = () => {
    return (
        <div className="bg-base-200 py-16 px-6 mb-12">
            <div className="max-w-6xl mx-auto px-6 text-center mb-10">
                <h2 className="text-3xl font-bold mb-3">Why Choose Us</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                    Our services are designed to give you the best parcel delivery
                    experience — fast, reliable, and sustainable.
                </p>
            </div>

            <div className="flex flex-col gap-6">
                {benefits.map((benefit) => (
                    <BenefitCard key={benefit.id} benefit={benefit} />
                ))}
            </div>
        </div>
    );
};

export default BenefitsSection;