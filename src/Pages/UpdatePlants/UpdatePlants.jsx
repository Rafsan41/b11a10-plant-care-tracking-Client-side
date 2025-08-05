import React from "react";
import { useLoaderData, useNavigate } from "react-router";
import Swal from "sweetalert2";

const UpdatePlants = () => {
  const navigate = useNavigate();
  const plant = useLoaderData();
  console.log("loder palnt", plant);
  const { _id } = plant;
  const handelUpdatePlants = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const UpdatedPlant = Object.fromEntries(formData.entries());
    console.log(UpdatedPlant);

    // update data
    fetch(`https://plant-care-tracking-server.vercel.app/myplants/${_id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(UpdatedPlant),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        if (data.modifiedCount) {
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Your Plant information Updated successfully",
            showConfirmButton: false,
            timer: 1500,
          });
          navigate(`/myplants`);
        }
      });
  };

  return (
    <div>
      <div>
        <div>
          <div>
            <div className="hero bg-base-200 lg:min-h-screen">
              <div className="absolute lg:top-20 top-20 text-4xl my-5">
                {" "}
                Update Your Plants Information
              </div>
              <form onSubmit={handelUpdatePlants}>
                <div className="hero-content grid lg:grid-cols-2 mt-20">
                  <div className="card bg-base-100   lg:w-[400px] shrink-0 shadow-2xl">
                    <div className="card-body  ">
                      <fieldset className="fieldset">
                        <label className="label text-2xl font-semibold">
                          Plant Name
                        </label>
                        <input
                          type="text"
                          name="plantName"
                          defaultValue={plant?.plantName}
                          className="input w-full"
                          placeholder="Your Plant Name"
                        />
                      </fieldset>
                    </div>
                  </div>
                  <div className="card bg-base-100   lg:w-[400px] shrink-0 shadow-2xl">
                    <div className="card-body  ">
                      <fieldset className="fieldset">
                        <label className="label text-2xl font-semibold">
                          Plant Scientific Name
                        </label>
                        <input
                          type="text"
                          name="scientificName"
                          defaultValue={plant?.scientificName}
                          className="input w-full"
                          placeholder="Plant Scientific Name"
                        />
                      </fieldset>
                    </div>
                  </div>
                  <div className="card bg-base-100   lg:w-[400px] shrink-0 shadow-2xl">
                    <div className="card-body  ">
                      <fieldset className="fieldset">
                        <label className="label text-2xl font-semibold">
                          Plant Add Date
                        </label>
                        <input
                          type="date"
                          name="addDate"
                          defaultValue={plant.addDate}
                          className="input w-full"
                          placeholder="date"
                        />
                      </fieldset>
                    </div>
                  </div>
                  <div className="card bg-base-100 lg:w-[400px] shrink-0 shadow-2xl">
                    <div className="card-body  ">
                      <fieldset className="fieldset">
                        <label className="label text-2xl font-semibold">
                          Plant Care Level
                        </label>
                        <div className=" w-full">
                          <select
                            className="select validator w-full"
                            name="careLevel"
                            defaultValue={plant?.careLevel}
                            required
                          >
                            <option disabled placeholder="Choose: -">
                              Choose plant category:-
                            </option>
                            <option>Unknown</option>
                            <option>Easy</option>
                            <option>moderate</option>
                            <option>difficult</option>
                          </select>
                          <p className="validator-hint">Required</p>
                        </div>
                      </fieldset>
                    </div>
                  </div>
                  <div className="card bg-base-100 lg:w-[400px] shrink-0 shadow-2xl">
                    <div className="card-body  ">
                      <fieldset className="fieldset">
                        <label className="label text-2xl font-semibold">
                          Plant Category
                        </label>
                        <div className=" w-full">
                          <select
                            className="select validator   w-full"
                            name="plantCategory"
                            defaultValue={plant?.plantCategory}
                            required
                          >
                            <option disabled value="Choose: -">
                              Choose:-
                            </option>
                            <option>Unknown</option>
                            <option>
                              Indoor Jungle – Big leafy tropical plants
                            </option>
                            <option>
                              Succulents – Water-storing, low-maintenance plants
                            </option>
                            <option>Cacti – Desert-style spiky plants</option>
                            <option>Bonsai – Miniature ornamental trees</option>
                            <option>Ferns – Lush, feathery-leaf plants</option>
                            <option>
                              {" "}
                              Aroids – Includes Monsteras, Philodendrons, etc.
                            </option>
                            <option>
                              Air Plants – No soil needed, grows in air
                            </option>
                            <option>
                              {" "}
                              Herbs – Edible indoor herbs like basil, mint
                            </option>
                            <option>
                              {" "}
                              Hanging Beauties – Trailing or vining plants
                            </option>
                            <option>
                              Plants – Tiny pots for shelves/desks
                            </option>
                            <option>
                              Flowering Plants – Indoor bloomers like Peace Lily
                            </option>
                            <option>
                              Pet-Safe Picks – Non-toxic for pets Rare
                            </option>
                            <option>
                              Finds – Uncommon, collector's plants– Grown for
                              stunning leaves
                            </option>
                            <option>Foliage Favorites</option>
                            <option>
                              Desk Plants – Compact and tidy for workspace
                            </option>
                            <option>
                              Statement Plants – Large or unique shapes{" "}
                            </option>
                            <option>
                              Zen Vibes – Calming, meditative plants{" "}
                            </option>
                            <option>
                              Color Pop – Plants with variegated or colorful
                              leaves
                            </option>
                            <option>
                              Low-Light Lovers – Great for darker corners
                            </option>
                            <option>
                              High-Humidity Plants – Ideal for bathrooms
                            </option>
                          </select>
                          <p className="validator-hint">Required</p>
                        </div>
                      </fieldset>
                    </div>
                  </div>
                  <div className="card bg-base-100  lg:w-[400px] shrink-0 shadow-2xl">
                    <div className="card-body  ">
                      <fieldset className="fieldset">
                        <label className="label text-2xl font-semibold">
                          Watering Frequency
                        </label>
                        <input
                          type="text"
                          name="wateringFrequency"
                          defaultValue={plant?.wateringFrequency}
                          className="input w-full"
                          placeholder="Watering Frequency"
                        />
                      </fieldset>
                    </div>
                  </div>
                  <div className="card bg-base-100   lg:w-[400px] shrink-0 shadow-2xl">
                    <div className="card-body  ">
                      <fieldset className="fieldset">
                        <label className="label text-2xl font-semibold">
                          last Watered Date
                        </label>
                        <input
                          type="date"
                          name="lastWateredDate"
                          defaultValue={plant?.lastWateredDate}
                          className="input w-full"
                          placeholder=""
                        />
                      </fieldset>
                    </div>
                  </div>
                  <div className="card bg-base-100   lg:w-[400px] shrink-0 shadow-2xl">
                    <div className="card-body  ">
                      <fieldset className="fieldset">
                        <label className="label text-2xl font-semibold">
                          Next Water Date
                        </label>
                        <input
                          type="date"
                          name="NextWaterDate"
                          defaultValue={plant?.NextWaterDate}
                          className="input w-full"
                          placeholder=""
                        />
                      </fieldset>
                    </div>
                  </div>
                  <div className="card bg-base-100  lg:w-[400px] shrink-0 shadow-2xl">
                    <div className="card-body  ">
                      <fieldset className="fieldset">
                        <label className="label text-2xl font-semibold">
                          Health Status
                        </label>
                        <input
                          type="text"
                          name="heralthStatus"
                          defaultValue={plant?.heralthStatus}
                          className="input w-full"
                          placeholder="Health Status"
                        />
                      </fieldset>
                    </div>
                  </div>
                  <div className="card bg-base-100 lg:w-[400px] shrink-0 shadow-2xl">
                    <div className="card-body ">
                      <fieldset className="fieldset">
                        <label className="label text-2xl font-semibold">
                          Plant Photo URL
                        </label>
                        <input
                          type="url"
                          name="plantPhotoUrl"
                          defaultValue={plant?.plantPhotoUrl}
                          className="input w-full"
                          placeholder="https://"
                        />
                      </fieldset>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="card bg-base-100 lg:w-full shrink-0 shadow-2xl">
                    <div className="card-body ">
                      <fieldset className="fieldset">
                        <label className="label text-2xl font-semibold">
                          Plant Description
                        </label>
                        <textarea
                          placeholder="Drop your Plant Description"
                          name="description"
                          defaultValue={plant?.description}
                          className="textarea w-full h-30"
                        ></textarea>
                      </fieldset>
                    </div>
                  </div>
                </div>
                <button
                  type="submit"
                  className="btn btn-success w-full mt-10 py-10 text-2xl font-semibold flex justify-center"
                >
                  Update Plant information
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdatePlants;
