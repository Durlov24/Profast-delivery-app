import Banner from "../Banner/Banner";
import BeMarcent from "../BeMarcent/BeMarcent";
import BenefitsSection from "../Benefits/BenefitsSection";
import ClientLogosMarquee from "../ClientLogosMarquee/ClientLogosMarquee";
import FreeAskedQuestion from "../FreeAskedQuestion/FreeAskedQuestion";
import Reviews from "../Reviews/Reviews";
import Services from "../Services/Services";


const Home = () => {
    return (
        <div>
             <Banner/>
             <Services></Services>
             <ClientLogosMarquee></ClientLogosMarquee>
             <BenefitsSection></BenefitsSection>
             <BeMarcent></BeMarcent>
             <Reviews></Reviews>
             <FreeAskedQuestion></FreeAskedQuestion>
        </div>
    );
};

export default Home;