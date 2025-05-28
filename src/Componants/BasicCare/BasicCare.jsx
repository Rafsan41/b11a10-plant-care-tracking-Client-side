import React from "react";

import step1 from "../../assets/Care-for-Indoor-Plants-Step-1.jpg";
import step2 from "../../assets/Care-for-Indoor-Plants-Step-2.jpg";
import step3 from "../../assets/Care-for-Indoor-Plants-Step-3.jpg";
import step4 from "../../assets/Care-for-Indoor-Plants-Step-4.jpg";
import { MdOutlineVerified } from "react-icons/md";
const BasicCare = () => {
  return (
    <div>
      <div className="mx-20 my-10">
        <div className="text-center text-4xl font-bold">
          Basic Care for InDoor Plants
        </div>
        <div className="text-3xl font-semibold my-10">
          <div className="flex ">
            <div className="text-3xl font-normal w-6/12">
              <div>
                <div className="my-10">How to Care for Indoor Plants : -</div>
                <div>
                  Reviewed by <strong>Erin Hostetler</strong>
                </div>
                <div>
                  Last Updated: October 11, 2024{" "}
                  <div className="badge badge-outline badge-success">
                    <MdOutlineVerified size="15" />
                    Approved
                  </div>
                </div>
              </div>
              <div className="mt-10">
                If you’ve ever had an indoor plant that’s quickly withered and
                wilted, you might believe that you don’t have a green thumb or
                you’re not cut out for growing plants. Well, we’re here to tell
                you that’s not the case! The truth is that anyone can be a good
                plant owner, and it really isn’t complicated, we promise. In
                this article, we’ll walk you through everything you need to know
                to care for your indoor plants, from watering to sunlight
                requirements to fertilizer.
              </div>
            </div>
            <div>
              <div className="mb-5"> You Might Also Like</div>
              <div className="grid grid-cols-2 gap-5 m-5">
                <div className="card bg-base-100 image-full w-96 shadow-sm">
                  <figure>
                    <img
                      src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                      alt="Shoes"
                    />
                  </figure>
                  <div className="card-body">
                    <h2 className="card-title">
                      How to Grow Dracaena Marginata Care for an Indoor
                    </h2>
                    <p>
                      A card component has a figure, a body part, and inside
                      body there are title and actions parts
                    </p>
                    <div className="card-actions justify-end">
                      <button className="btn btn-primary">Buy Now</button>
                    </div>
                  </div>
                </div>
                <div className="card bg-base-100 image-full w-96 shadow-sm">
                  <figure>
                    <img
                      src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                      alt="Shoes"
                    />
                  </figure>
                  <div className="card-body">
                    <h2 className="card-title">
                      An Indoor Bamboo PlantAn Easy Care Guide to Growing Lucky
                      Bamboo Plants
                    </h2>
                    <p>
                      A card component has a figure, a body part, and inside
                      body there are title and actions parts
                    </p>
                    <div className="card-actions justify-end">
                      <button className="btn btn-primary">Buy Now</button>
                    </div>
                  </div>
                </div>
                <div className="card bg-base-100 image-full w-96 shadow-sm">
                  <figure>
                    <img
                      src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                      alt="Shoes"
                    />
                  </figure>
                  <div className="card-body">
                    <h2 className="card-title">
                      {" "}
                      How to Grow a Garden in a Bottle
                    </h2>
                    <p>
                      A card component has a figure, a body part, and inside
                      body there are title and actions parts
                    </p>
                    <div className="card-actions justify-end">
                      <button className="btn btn-primary">Buy Now</button>
                    </div>
                  </div>
                </div>
                <div className="card bg-base-100 image-full w-96  shadow-sm">
                  <figure>
                    <img
                      src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                      alt="Shoes"
                    />
                  </figure>
                  <div className="card-body">
                    <h2 className="card-title">
                      Care for Peace Lilies How to Care for Peace Lilies
                    </h2>
                    <p>
                      A card component has a figure, a body part, and inside
                      body there are title and actions parts
                    </p>
                    <div className="card-actions justify-end">
                      <button className="btn btn-primary">Buy Now</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="card  flex-row bg-base-100 mt-5 ">
          <div className="w-4/12">
            <img className="w-[400px]" src={step1} alt="Movie" />
          </div>
          <div className="card-body w-8/12">
            <h2 className="card-title text-3xl">
              1 Providing Your Plants with Consistent Water
            </h2>
            <p className="text-xl">
              1 Keep potting soil moist, but not wet. If your soil is either too
              dry or overwatered, it can damage the plant’s roots and prevent
              the plant from growing. In some cases under or over watering your
              plant can also kill it.[1] Plants with lush, thick leaves require
              more water than plants with waxy or leathery leaves.[2] There is
              no specific frequency that works for all indoor plants. Instead,
              what you must do is determine what kind of plant you have, and
              follow guidelines on how often to water it by doing research on
              its specific type. <br /> <br />
              - If mold starts to form on the surface of the soil or there’s
              standing water at the bottom of the container, you’ve overwatered
              your plant. <br /> - Water your plant if the soil becomes lighter
              in color or cracked.[3] <br /> - Plants in the succulent family
              require periods of dryness between watering. <br /> - If you
              notice standing water in or under the pot, empty it out, so that
              your plant is not sitting in it. Standing water can kill plants.
            </p>
            <div className="card-actions justify-end">
              <button className="btn btn-primary">Read More...</button>
            </div>
          </div>
        </div>
        <div className="card  flex-row-reverse bg-base-100 mt-5 ">
          <div className="w-4/12">
            <img className="w-[400px]" src={step2} alt="Movie" />
          </div>
          <div className="card-body w-8/12">
            <h2 className="card-title text-3xl">
              2 Stick your finger in the soil to determine how wet it is below
              the surface.
            </h2>
            <p className="text-xl">
              If you poke your finger into the soil up to your knuckle, you can
              feel if your plant needs more water. If the soil feels damp, then
              you don’t need to water it. Over-watering can lead to rotting of
              the root which you need to fix. If it feels dry then it’s likely
              you need to water it. [4] <br />
              <br />
              - Again, this varies from plant to plant. These conditions will
              work for most plants but not all of them. <br /> - Signs of
              over-hydration include discolored leaves, lack of leaf growth,
              loss of leaves, and soft rotten patches. <br /> - Signs of
              dehydration include slow leaf growth, brown and dried leaf edges,
              and lower leaves becoming yellow and curled.
            </p>
            <div className="card-actions justify-end">
              <button className="btn btn-primary">Read More...</button>
            </div>
          </div>
        </div>
        <div className="card  flex-row bg-base-100 mt-5 ">
          <div className="w-4/12">
            <img className="w-[400px]" src={step3} alt="Movie" />
          </div>
          <div className="card-body w-8/12">
            <h2 className="card-title text-3xl">
              3 Use water that is at room temperature.
            </h2>
            <p className="text-xl">
              68° F or 20° C is the best temperature to keep the water that
              you’re using to water your plants.[5] You can use a thermometer to
              determine the temperature of the water, or you can leave the water
              out, after you pour it, and allow it to become room temperature.
              <br /> <br /> - If your water is too hot it can cause root damage
              and plant shock, potentially killing your indoor plant. <br /> -
              Water that is too cold causes dormancy in your plant, which will
              stifle any existing and future vegetation.
            </p>
            <div className="card-actions justify-end">
              <button className="btn btn-primary">Read More...</button>
            </div>
          </div>
        </div>
        <div className="card  flex-row-reverse bg-base-100  mt-5">
          <div className="w-4/12">
            <img className="w-[400px]" src={step4} alt="Movie" />
          </div>
          <div className="card-body w-8/12">
            <h2 className="card-title text-3xl">
              5 Select a pot that has good drainage.
            </h2>
            <p className="text-xl">
              The amount of drainage in the pot you're keeping your plant in is
              very important because over or under watering your plant can
              damage or kill it. Make sure that there are drainage holes at the
              bottom of your pot.[7] <br /> <br /> - Materials like plastic,
              metal, and glass will absorb much less water than ceramic or clay,
              so keep this in mind as well. [8] <br /> - Make sure that there
              are holes in the bottom of the pot so that the water can drain. If
              you are using a cachepot (which has no holes), water can build up
              and kill your plant.
            </p>
            <div className="card-actions justify-end">
              <button className="btn btn-primary">Read More...</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BasicCare;
