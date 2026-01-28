import React, { useEffect, useState } from "react";
import figure from "../../../assets/customer-top.png";
import user1 from "../../../assets/image-upload-icon.png";
import user2 from "../../../assets/image-upload-icon.png";
import user3 from "../../../assets/image-upload-icon.png";
import { ArrowLeft, ArrowRight } from "lucide-react";

// ✅ Reviews moved outside
const reviews = [
    {
        id: 1,
        text: "A posture corrector works by providing support and gentle alignment to your shoulders, back, and spine, encouraging you to maintain proper posture throughout the day.",
        name: "Awlad Hassan",
        role: "Senior Product Designer",
        photo: user1,
    },
    {
        id: 2,
        text: "I’ve noticed a huge improvement in my posture since using Posture Pro. It’s comfortable, lightweight, and perfect for everyday use.",
        name: "Nasir Uddin",
        role: "CEO",
        photo: user2,
    },
    {
        id: 3,
        text: "This product truly helped relieve my back pain. I can feel the difference in my posture after just a few days of use.",
        name: "Rasel Ahamed",
        role: "CTO",
        photo: user3,
    },
];

const Reviews = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isPaused, setIsPaused] = useState(false); // 🆕 Pause state

    // 🧭 Auto-slide effect with pause-on-hover
    useEffect(() => {
        if (isPaused) return; // pause auto sliding if hovered

        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % reviews.length);
        }, 4000);

        return () => clearInterval(interval);
    }, [isPaused]); // rerun only when pause toggles

    return (
        <div className="py-16 bg-base-100 text-center">
            {/* Figure */}
            <div className="flex justify-center mb-6">
                <img src={figure} alt="Review Illustration" className="w-20 h-20" />
            </div>

            {/* Title */}
            <h2 className="text-3xl font-bold mb-2">What our customers are saying</h2>
            <p className="text-base-content/70 max-w-xl mx-auto mb-10">
                Enhance posture, mobility, and well-being effortlessly with Posture Pro.
                Achieve proper alignment, reduce pain, and strengthen your body with ease!
            </p>

            {/* 🆕 Carousel Wrapper with hover control */}
            <div
                className="relative max-w-4xl mx-auto overflow-hidden group" // group used for hover
                onMouseEnter={() => setIsPaused(true)} // 🛑 pause
                onMouseLeave={() => setIsPaused(false)} // ▶️ resume
            >
                {/* Slider Track */}
                <div
                    className="flex transition-transform duration-700 ease-in-out"
                    style={{
                        transform: `translateX(-${currentSlide * 100}%)`,
                        width: `${reviews.length * 33}%`,
                    }}
                >
                    {reviews.map((review) => (
                        <div key={review.id} className="w-full flex-shrink-0 px-4">
                            <div className="card bg-base-200 shadow-md text-left p-8 max-w-md mx-auto relative">
                                <span className="text-5xl text-primary opacity-40 mb-2">“</span>
                                <p className="text-base mb-4">{review.text}</p>
                                <div className="flex items-center gap-3">
                                    <div className="avatar">
                                        <div className="w-10 rounded-full">
                                            <img src={review.photo} alt={review.name} />
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold">{review.name}</h3>
                                        <p className="text-sm text-base-content/60">{review.role}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* 🧭 Navigation Arrows — aligned with review box, hidden until hover */}
                <button
                    onClick={() =>
                        setCurrentSlide((prev) =>
                            prev === 0 ? reviews.length - 1 : prev - 1
                        )
                    }
                    className="btn btn-circle absolute left-4 top-1/2 -translate-y-1/2 bg-base-200 border-none hover:bg-primary hover:text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                    <ArrowLeft size={18} />
                </button>

                <button
                    onClick={() => setCurrentSlide((prev) => (prev + 1) % reviews.length)}
                    className="btn btn-circle absolute right-4 top-1/2 -translate-y-1/2 bg-base-200 border-none hover:bg-primary hover:text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                    <ArrowRight size={18} />
                </button>

                {/* Pagination Dots */}
                <div className="flex justify-center mt-8">
                    {reviews.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentSlide(index)}
                            className={`w-3 h-3 rounded-full mx-1 transition-all duration-300 ${currentSlide === index
                                    ? "bg-primary scale-110"
                                    : "bg-base-300"
                                }`}
                        ></button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Reviews;



{/* Pagination (prev/next) */ }

{/* <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2"> */ }
{/* 
                        <div key={review.id}
                            className={`carousel-item relative w-full justify-center ${currentSlide === index ? "block" : "hidden"
                                }`}>
                            <a
                                href={`#slide${index === 0 ? reviews.length : index}`}
                                className="btn btn-circle"
                            >
                                ❮
                            </a>
                            <a
                                href={`#slide${index + 2 > reviews.length ? 1 : index + 2}`}
                                className="btn btn-circle"
                            >
                                ❯
                            </a>
                        </div> */}
