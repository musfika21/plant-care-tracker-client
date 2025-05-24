import React from "react";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useNavigate } from "react-router";
import Swal from "sweetalert2";

const DeleteButton = ({id, name, plants, setPlants}) => {
    const navigate = useNavigate();

    const handleDelete = () => {
            Swal.fire({
                title: `Are you sure you want to delete ${name}?`,
                text: "You won't be able to revert this!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Yes, delete it!",
            }).then((result) => {
                if (result.isConfirmed) {
                    fetch(`https://plant-care-tracker-server-navy.vercel.app/plants/${id}`, {
                        method: 'DELETE'
                    })
                        .then((res) => res.json())
                        .then((data) => {
                            console.log('after delete', data);
                            if (data.deletedCount) {
                                Swal.fire({
                                    title: "Deleted!",
                                    text: "Your Plant has been deleted.",
                                    icon: "success",
                                });
                                navigate('/');
    
                                // removing the coffee from the UI
                                const remainingPlants = plants.filter((p) => p._id !== id);
                                setPlants(remainingPlants);
                            }
                        })
    
                }
            });
        }
  return (
    <>
      <button
        onClick={handleDelete}
        className="btn bg-[#92A267] hover:bg-[#485935] border-none"
      >
        <RiDeleteBin6Line /> Delete
      </button>
    </>
  );
};

export default DeleteButton;
