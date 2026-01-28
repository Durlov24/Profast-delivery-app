
const BenefitCard = ({ benefit }) => {
    const { image, title, description } = benefit;
    return (
        <div className="card w-full bg-base-100 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col lg:flex-row p-6">
            {/* Left Image */}
            <div className="flex justify-center lg:justify-start w-full lg:w-1/3 mb-4 lg:mb-0">
                <img src={image} alt={title} className="rounded-xl object-cover h-40 w-40" />
            </div>

            {/* Right Side */}
            <div className="card-body">
                <h2 className="card-title">{title}</h2>
                <p className="text-gray-600 text-sm">{description}</p>
                <div className="divider hidden lg:block"></div>
            </div>
        </div>
    );
};

export default BenefitCard;