
import Swal from "sweetalert2";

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
    Swal.fire({
      position: "top-end",
      icon: "success",
      title: " Your plant for mantainance checkOut Placed Successfully!! ",
      showConfirmButton: false,
      timer: 1500,
    });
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
