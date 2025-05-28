import React from "react";

const AddPlants = () => {
  // const plants = [
  //   {
  //   "id": "PL005",
  //   "ownerEmail": "mehjabin.noor88@gmail.com",
  //   "plantName": "Peace Lily",
  //   "scientificName": "Spathiphyllum wallisii",
  //   "plantPhotoURL": "https://www.leafgo.com/images/peacelily.jpg",
  //   "category": "Flowering Plants – Indoor bloomers",
  //   "careLevel": "easy",
  //   "wateringFrequency": "1 time in one weak",
  //   "description": "A graceful plant with glossy leaves and white flowers that purifies the air and thrives in shade.",
  //   "healthStatus": "fair",
  //   "addDate": "22-05-2025",
  //   "lastWateredDate": "13-03-2025",
  //   "nextWaterDate": "16-03-2025"
  // }
  // ];

  const handelAddPlants = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    const newPlant = Object.fromEntries(formData.entries());
    console.log(newPlant);

    // create data
    fetch(`http://localhost:5000/plants`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newPlant),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        // if (data.insertedId) {
        //   alert("Your plant added successfully");
        // }
      });
    // form.reset();
  };

  return (
    <div>
      <div>
        <div>
          <div className="hero bg-base-200 lg:min-h-screen">
            <div className="absolute lg:top-20 top-20 text-4xl my-5">
              {" "}
              Add Your Plants
            </div>
            <form onSubmit={handelAddPlants}>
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
                          required
                        >
                          <option disabled selected value="Choose: -">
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
                          <option>Plants – Tiny pots for shelves/desks</option>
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
                        className="textarea w-full h-30"
                      ></textarea>
                    </fieldset>
                  </div>
                </div>
              </div>
              <button className="btn btn-success w-full mt-10 py-10 text-2xl font-semibold flex justify-center">
                ADD A PLANT
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddPlants;
