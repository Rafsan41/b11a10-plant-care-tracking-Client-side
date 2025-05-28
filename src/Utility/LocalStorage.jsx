import { Bounce, toast } from "react-toastify";

const getmyplantList = () => {
  const myplantsStr = localStorage.getItem("plantlist");

  if (myplantsStr) {
    const storedPlantData = JSON.parse(myplantsStr);
    return storedPlantData;
  } else {
    return [];
  }
};

const addToStoredDB = (_id) => {
  const storedPlantData = getmyplantList();

  if (storedPlantData.includes(_id)) {
    return;
  } else {
    storedPlantData.push(_id);
    const data = JSON.stringify(storedPlantData);
    localStorage.setItem("plantlist", data);
    toast.success(
      " Your plant for mantainance checkOut Placed Successfully!! ",
      {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      }
    );
  }
};

const handelCancelfromDB = (_id) => {
  const myPlantData = getmyplantList();
  const myPlantUpdateListDB = myPlantData.filter(
    (listedPlant) => listedPlant.id !== _id
  );

  localStorage.setItem("plantlist", JSON.stringify(myPlantUpdateListDB));
};

export { addToStoredDB, getmyplantList, handelCancelfromDB };
