export const deletePlantById = async (id) => {
  try {
    const response = await fetch(`http://localhost:3000/plants/${id}`, {
      method: "DELETE",
    });

    const data = await response.json();

    if (data.deletedCount > 0) {
      return { success: true, message: "Deleted successfully" };
    } else {
      return { success: false, message: "Nothing was deleted" };
    }
  } catch (error) {
    console.error("Delete error:", error);
    return { success: false, message: "Something went wrong!" };
  }
};
