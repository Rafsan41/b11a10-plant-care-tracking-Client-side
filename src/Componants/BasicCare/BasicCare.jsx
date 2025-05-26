import React from "react";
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
                <div>How to Care for Indoor Plants : -</div>
                <div>Reviewed by Erin Hostetler</div>
                <div>
                  Last Updated: October 11, 2024{" "}
                  <div className="badge badge-outline badge-success">
                    <MdOutlineVerified size="15" />
                    Approved
                  </div>
                </div>
              </div>{" "}
              If you’ve ever had an indoor plant that’s quickly withered and
              wilted, you might believe that you don’t have a green thumb or
              you’re not cut out for growing plants. Well, we’re here to tell
              you that’s not the case! The truth is that anyone can be a good
              plant owner, and it really isn’t complicated, we promise. In this
              article, we’ll walk you through everything you need to know to
              care for your indoor plants, from watering to sunlight
              requirements to fertilizer.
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
                    <h2 className="card-title">Card Title</h2>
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
                    <h2 className="card-title">Card Title</h2>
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
                    <h2 className="card-title">Card Title</h2>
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
                    <h2 className="card-title">Card Title</h2>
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
        <div className="card  flex-row bg-base-100 shadow-sm ">
          <div>
            <img
              src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
              alt="Movie"
            />
          </div>
          <div className="card-body">
            <h2 className="card-title">New movie is released!</h2>
            <p>Click the button to watch on Jetflix app.</p>
            <div className="card-actions justify-end">
              <button className="btn btn-primary">Read More...</button>
            </div>
          </div>
        </div>
        <div className="card  flex-row-reverse bg-base-100 shadow-sm">
          <div>
            <img
              src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
              alt="Movie"
            />
          </div>
          <div className="card-body">
            <h2 className="card-title">New movie is released!</h2>
            <p>Click the button to watch on Jetflix app.</p>
            <div className="card-actions justify-start">
              <button className="btn btn-primary">Read More...</button>
            </div>
          </div>
        </div>
        <div className="card flex-row bg-base-100 shadow-sm">
          <div>
            <img
              src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
              alt="Movie"
            />
          </div>
          <div className="card-body">
            <h2 className="card-title">New movie is released!</h2>
            <p>Click the button to watch on Jetflix app.</p>
            <div className="card-actions justify-end">
              <button className="btn btn-primary">Read More...</button>
            </div>
          </div>
        </div>
        <div className="card  flex-row-reverse bg-base-100 shadow-sm">
          <div>
            <img
              src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
              alt="Movie"
            />
          </div>
          <div className="card-body">
            <h2 className="card-title">New movie is released!</h2>
            <p>Click the button to watch on Jetflix app.</p>
            <div className="card-actions justify">
              <button className="btn btn-primary">Read More...</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BasicCare;
