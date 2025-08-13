import React from "react";

import { MdOutlineVerified } from "react-icons/md";
import { NavLink } from "react-router";
const Blog = () => {
  return (
    <div>
      {/* responsive outer padding instead of fixed large margin */}
      <div className="px-4 md:px-8 lg:mx-20 my-10">
        <div className="text-center text-4xl font-bold">
          Basic Care for InDoor Plants
        </div>
        <div className="text-3xl font-semibold my-10">
          {/* keep original structure but make the layout responsive */}
          <div className="flex flex-col lg:flex-row">
            <div className="text-3xl font-normal lg:w-6/12">
              <div>
                <div className="my-10">How to Care for Indoor Plants : -</div>
                <div>
                  Reviewed by <strong>Erin Hostetler</strong>
                </div>
                <div className="flex items-center gap-3">
                  <span>Last Updated: October 11, 2024</span>
                  <div className="badge badge-outline badge-success flex items-center gap-1">
                    <MdOutlineVerified size="15" />
                    Approved
                  </div>
                </div>
              </div>
              <div className="mt-5 text-xl ">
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
            {/* placeholder right column kept but empty like original */}
            <div className="hidden lg:block lg:w-6/12"></div>
          </div>
        </div>

        {/* Card 1 */}
        <div className="card flex flex-col lg:flex-row bg-base-100 mt-5 ">
          <div className="w-full lg:w-4/12">
            <img
              className="w-full lg:w-[400px] h-auto"
              src="https://i.postimg.cc/5tBG53jT/Care-for-Indoor-Plants-Step-1.jpg"
              alt="Movie"
            />
          </div>
          <div className="card-body w-full lg:w-8/12">
            <h2 className="card-title lg:text-3xl  text-xl">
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

        {/* Card 2 - reversed on large screens, stacked on small */}
        <div className="card flex flex-col lg:flex-row-reverse bg-base-100 mt-5 ">
          <div className="w-full lg:w-4/12">
            <img
              className="w-full lg:w-[400px] h-auto"
              src="https://i.postimg.cc/8CQ9r3kL/Care-for-Indoor-Plants-Step-2.jpg"
              alt="Movie"
            />
          </div>
          <div className="card-body w-full lg:w-8/12">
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

        {/* Card 3 */}
        <div className="card flex flex-col lg:flex-row bg-base-100 mt-5 ">
          <div className="w-full lg:w-4/12">
            <img
              className="w-full lg:w-[400px] h-auto"
              src="https://i.postimg.cc/qRpF133R/Care-for-Indoor-Plants-Step-3.jpg"
              alt="Movie"
            />
          </div>
          <div className="card-body w-full lg:w-8/12">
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

        {/* Card 4 - reversed */}
        <div className="card flex flex-col lg:flex-row-reverse bg-base-100  mt-5">
          <div className="w-full lg:w-4/12">
            <img
              className="w-full lg:w-[400px] h-auto"
              src="https://i.postimg.cc/ydnbt8mT/Care-for-Indoor-Plants-Step-4.jpg"
              alt="Movie"
            />
          </div>
          <div className="card-body w-full lg:w-8/12">
            <h2 className="card-title text-3xl">
              4 Use a hand-held moisture meter to ensure hydration levels in
              your soil.
            </h2>
            <p className="text-xl">
              Moisture meters are the most accurate way to determine how
              hydrated your plants are. The mechanism probes the underlying soil
              to give you a reading on how hydrated your soil is.[6] <br />{" "}
              <br />
              You can buy a moisture meter online, in a home and gardening
              store, and certain department stores.
            </p>
            <div className="card-actions justify-end">
              <button className="btn btn-primary">Read More...</button>
            </div>
          </div>
        </div>

        {/* Card 5 */}
        <div className="card flex flex-col lg:flex-row bg-base-100  mt-5">
          <div className="w-full lg:w-4/12">
            <img
              className="w-full lg:w-[400px] h-auto"
              src="https://i.postimg.cc/W1JxzjV2/Care-for-Indoor-Plants-Step-5.jpg"
              alt="Movie"
            />
          </div>
          <div className="card-body w-full lg:w-8/12">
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

        {/* Card 6 - reversed */}
        <div className="card flex flex-col lg:flex-row-reverse bg-base-100  mt-5">
          <div className="w-full lg:w-4/12">
            <img
              className="w-full lg:w-[400px] h-auto"
              src="https://i.postimg.cc/N02GQZJT/Care-for-Indoor-Plants-Step-6.jpg"
              alt="Movie"
            />
          </div>
          <div className="card-body w-full lg:w-8/12">
            <h2 className="card-title text-3xl">
              6 Select a pot that has good drainage.Select an area in your house
              that gets adequate sunlight.
            </h2>
            <p className="text-xl">
              Plants require sunlight in order to undergo photosynthesis.[9] The
              quality, duration, and intensity of light all affect a plant's
              growth. <br /> <br /> - Avoid putting the plant in direct
              sunlight. Instead, give them plenty of indirect light by putting
              them in a well-lit room. Fluorescent lights can work as an
              alternative to sunlight for some plants.
              <br /> - Give flowering plants 12-16 hours of light per day.
              <br /> - Give foliage plants 14-16 hours of light per day.[10]
            </p>
            <div className="card-actions justify-end">
              <button className="btn btn-primary">Read More...</button>
            </div>
          </div>
        </div>

        {/* Card 7 */}
        <div className="card flex flex-col lg:flex-row bg-base-100  mt-5">
          <div className="w-full lg:w-4/12">
            <img
              className="w-full lg:w-[400px] h-auto"
              src="https://i.postimg.cc/KcPzkSZD/Care-for-Indoor-Plants-Step-7.jpg"
              alt="Movie"
            />
          </div>
          <div className="card-body w-full lg:w-8/12">
            <h2 className="card-title text-3xl">
              7 Don’t move your plants around a lot.
            </h2>
            <p className="text-xl">
              Plants acclimate themselves to their surroundings fairly slowly,
              so it’s best that you don’t move them around a lot. This also
              includes putting it in a place where there would be a drastic
              change in temperature. <br /> <br /> - Moving a plant suddenly
              from a darker area to a sun rich area will have a negative effect
              on the plant.[11] If you want to move the plant, take it to the
              new area for an hour a day. Slowly increase the amount of time it
              is left in the new area until it has fully adjusted.
            </p>
            <div className="card-actions justify-end">
              <button className="btn btn-primary">Read More...</button>
            </div>
          </div>
        </div>

        {/* Card 8 - reversed */}
        <div className="card flex flex-col lg:flex-row-reverse bg-base-100  mt-5">
          <div className="w-full lg:w-4/12">
            <img
              className="w-full lg:w-[400px] h-auto"
              src="https://i.postimg.cc/FshK0Wz5/Care-for-Indoor-Plants-Step-8.jpg"
              alt="Movie"
            />
          </div>
          <div className="card-body w-full lg:w-8/12">
            <h2 className="card-title text-3xl">
              8 Increase the humidity in the room.
            </h2>
            <p className="text-xl">
              Dry air may serve certain plants well, like cacti, but most plants
              require humidity, especially tropic plants. You can buy a room
              humidifier with a cool mist, and make sure it’s close enough to
              provide moisture in the air to the plant, but not get the foliage
              or flowers wet. <br /> <br /> - A cheaper option to buying a
              humidifier is to fill a tray with pebbles. Add water just up below
              the tops of the pebbles. As the water evaporates, it will humidify
              the room. <br /> - You can also fill a spray bottle with distilled
              water, and mist the plants to give them extra moisture. <br />-
              Wilting, browned leaves, and flower buds that develop poorly are
              signs that your plant is suffering from low humidity. <br /> -
              Grouping your plants together helps raise humidity.[12]
            </p>
            <div className="card-actions justify-end">
              <button className="btn btn-primary">Read More...</button>
            </div>
          </div>
        </div>

        {/* Card 9 */}
        <div className="card flex flex-col lg:flex-row bg-base-100  mt-5">
          <div className="w-full lg:w-4/12">
            <img
              className="w-full lg:w-[400px] h-auto"
              src="https://i.postimg.cc/jS5dFDyM/Care-for-Indoor-Plants-Step-9.jpg"
              alt="Movie"
            />
          </div>
          <div className="card-body w-full lg:w-8/12">
            <h2 className="card-title text-3xl">
              9 Fill your pot with a balanced, 10-10-10 fertilizer
            </h2>
            <p className="text-xl">
              Most houseplants thrive in balanced 10-10-10 fertilizer. House
              plants need the nutrients from potting soils and fertilizers in
              order to survive. <br /> <br /> - If you don’t repot the plant, or
              add new nutrients to the soil, the plant will eventually die. The
              first number stands for nitrogen, second number for phosphorus,
              and the third for potassium. <br /> - If you have a flowering
              plant, you can buy a fertilizer that is high in potassium. <br />{" "}
              - If you have a foliage plant, you should get a fertilizer or
              potting soil high in Nitrogen.
              <br /> - Plants also require micronutrients that need to be
              replenished by adding potting soil or fertilizer in order to
              survive.[13] <br /> - Cacti or succulents require a special
              potting mix specifically designed to drain water efficiently. They
              also need pots with plenty of holes on the bottom. These prevent
              too much moisture from being held in the soil, which can kill the
              plants.[14]
            </p>
            <div className="card-actions justify-end">
              <button className="btn btn-primary">Read More...</button>
            </div>
          </div>
        </div>

        {/* Card 10 - reversed */}
        <div className="card flex flex-col lg:flex-row-reverse bg-base-100  mt-5">
          <div className="w-full lg:w-4/12">
            <img
              className="w-full lg:w-[400px] h-auto"
              src="https://i.postimg.cc/J4KzxNHy/Care-for-Indoor-Plants-Step-10.jpg"
              alt="Movie"
            />
          </div>
          <div className="card-body w-full lg:w-8/12">
            <h2 className="card-title text-3xl">
              10 Regularly prune your plants
            </h2>
            <p className="text-xl">
              Certain plants must have their roots pruned at different
              intervals, so it’s important to read up on how often you should be
              pruning your plant. A plant that isn't pruned can grow out of
              control, and the roots from a plant can outgrow their pot or vase.
              Regularly prune your plant to keep it healthy, and to prevent
              yourself from having to replant.[15] <br /> <br /> - Cut off dead
              branches or stems that can attract bugs. <br /> - Prune above the
              leaf node at a 45° angle to promote growth of a fuller more robust
              plant.[16]
            </p>
            <div className="card-actions justify-end">
              <button className="btn btn-primary">Read More...</button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom button kept same look but responsive width */}
      <div className="w-full flex justify-center my-8">
        <div className="btn btn-primary w-full sm:w-[400px] md:w-[450px] lg:w-[500px] h-16 text-2xl flex items-center justify-center">
          <NavLink to="/allplants">
            {" "}
            Explore Plants spicies and Benifits{" "}
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Blog;
