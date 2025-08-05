import { MdOutlineVerified } from "react-icons/md";
import step1 from "../../assets/Care-for-Indoor-Plants-Step-1.jpg";
import step2 from "../../assets/Care-for-Indoor-Plants-Step-2.jpg";
import step3 from "../../assets/Care-for-Indoor-Plants-Step-3.jpg";
import step4 from "../../assets/Care-for-Indoor-Plants-Step-4.jpg";
import YouMightLike from "../YouMightLike/YouMightLike";

const BasicCare = () => {
  return (
    <div className="px-4 md:px-10 lg:px-20 my-10">
      <div className="text-center text-2xl md:text-4xl font-bold">
        Basic Care for Indoor Plants
      </div>

      <div className="text-xl font-semibold my-10">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left side text */}
          <div className="text-lg font-normal lg:w-6/12">
            <div className="my-5">How to Care for Indoor Plants:</div>
            <div>
              Reviewed by <strong>Erin Hostetler</strong>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              Last Updated: October 11, 2024
              <div className="badge badge-outline badge-success flex items-center gap-1">
                <MdOutlineVerified size="15" />
                Approved
              </div>
            </div>

            <div className="mt-5 text-base md:text-lg">
              If you’ve ever had an indoor plant that’s quickly withered and
              wilted, you might believe that you don’t have a green thumb or
              you’re not cut out for growing plants. Well, we’re here to tell
              you that’s not the case! The truth is that anyone can be a good
              plant owner, and it really isn’t complicated, we promise. In this
              article, we’ll walk you through everything you need to know to
              care for your indoor plants, from watering to sunlight
              requirements to fertilizer.
            </div>
          </div>

          {/* Right side suggestion */}
          <div className="hidden lg:block lg:w-6/12">
            <YouMightLike />
          </div>
        </div>
      </div>

      {/* Step cards */}
      {[
        {
          img: step1,
          title: "1 Providing Your Plants with Consistent Water",
          text: `Keep potting soil moist, but not wet. If your soil is either too
          dry or overwatered, it can damage the plant’s roots and prevent
          the plant from growing...`,
        },
        {
          img: step2,
          title:
            "2 Stick your finger in the soil to determine how wet it is below the surface.",
          text: `If you poke your finger into the soil up to your knuckle, you can
          feel if your plant needs more water...`,
          reverse: true,
        },
        {
          img: step3,
          title: "3 Use water that is at room temperature.",
          text: `68° F or 20° C is the best temperature to keep the water that
          you’re using to water your plants...`,
        },
        {
          img: step4,
          title: "5 Select a pot that has good drainage.",
          text: `The amount of drainage in the pot you're keeping your plant in is
          very important...`,
          reverse: true,
        },
      ].map((step, i) => (
        <div
          key={i}
          className={`card bg-base-100 mt-5 flex flex-col ${
            step.reverse ? "lg:flex-row-reverse" : "lg:flex-row"
          }`}>
          {/* Image */}
          <div className="w-full lg:w-4/12">
            <img
              className="w-full object-cover"
              src={step.img}
              alt={step.title}
            />
          </div>

          {/* Text */}
          <div className="card-body w-full lg:w-8/12">
            <h2 className="card-title text-lg md:text-2xl lg:text-3xl">
              {step.title}
            </h2>
            <p className="text-base md:text-lg">{step.text}</p>
            <div className="card-actions justify-end mt-3">
              <button className="btn btn-primary">Read More...</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BasicCare;
