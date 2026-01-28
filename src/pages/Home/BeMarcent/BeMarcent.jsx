import photo from "../../../assets/location_merchant.png"
const BeMarcent = () => {
    return (
        <div data-aos="zoom-out-up" className=" bg-[#03373D] bg-[url(assets/be-a-merchant-bg.png)] bg-no-repeat mb-12 rounded-3xl p-8  ">
            <div className="hero-content flex-col lg:flex-row-reverse">
                <img
                    src={photo}
                    className="max-w-sm rounded-lg shadow-2xl"
                />
                <div>
                    <h1 className="text-5xl font-bold mt-4">Merchant and Customer Satisfaction is Our First Priority</h1>
                    <p className="py-6">
                        We offer the lowest delivery charge with the highest value along with 100% safety of your product. Pathao courier delivers your parcels in every corner of Bangladesh right on time.
                    </p>
                    <div className="flex gap-x-8 mb-12">
                        <button className="btn bg-[#03373D]  hover:bg-black rounded-4xl">Become a Merchant</button>
                        <button className="btn bg-[#03373D]  hover:bg-black rounded-4xl ">Earn with Profast Courier</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BeMarcent;