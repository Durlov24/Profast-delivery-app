import { ArrowRight } from "lucide-react";

const faqs = [
    {
        question: "How does this posture corrector work?",
        answer:
            "A posture corrector works by providing support and gentle alignment to your shoulders, back, and spine, encouraging you to maintain proper posture throughout the day. Here’s how it typically functions: A posture corrector works by providing support and gentle alignment to your shoulders.",
    },
    {
        question: "Is it suitable for all ages and body types?",
        answer:
            "Yes, the posture corrector is adjustable and suitable for most body types and ages above 12 years.",
    },
    {
        question: "Does it really help with back pain and posture improvement?",
        answer:
            "Absolutely! Regular use helps align your spine and shoulders, reducing slouching and back strain.",
    },
    {
        question: "Does it have smart features like vibration alerts?",
        answer:
            "Some models include built-in vibration sensors to alert you when you start slouching for better awareness.",
    },
    {
        question: "How will I be notified when the product is back in stock?",
        answer:
            "You can subscribe to our newsletter or enable stock alerts on the product page to get notified instantly.",
    },
];


const FreeAskedQuestion = () => {
    return (
    <div className="bg-base-200 py-20 px-6 text-center">
      {/* Heading */}
      <h2 className="text-3xl font-bold mb-3">Frequently Asked Question (FAQ)</h2>
      <p className="max-w-2xl mx-auto text-base-content/70 mb-10">
        Enhance posture, mobility, and well-being effortlessly with Posture Pro. 
        Achieve proper alignment, reduce pain, and strengthen your body with ease!
      </p>

      {/* FAQ Accordion */}
      <div className="max-w-3xl mx-auto space-y-3 text-left">
        {faqs.map((faq, i) => (
          <div key={i} className="collapse collapse-arrow bg-base-100 border border-base-300">
            <input type="radio" name="faq-accordion" defaultChecked={i === 0} />
            <div className="collapse-title text-lg font-semibold text-base-content">
              {faq.question}
            </div>
            <div className="collapse-content text-base-content/70">
              <p>{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Button */}
      <div className="mt-10">
        <button className="btn bg-lime-400 hover:bg-lime-500 text-black font-semibold rounded-full">
          See More FAQ's <ArrowRight className="ml-2 w-4 h-4" />
        </button>
      </div>
    </div>
  ); 
};

export default FreeAskedQuestion;
