console.log("testing");
const deleteDrug = document.querySelector('#deleteDrugs')

async function deleteDrugs(id) {
  try {
    const response = await fetch(`http://localhost:4040/deleteDrugs/${id}`, {
      method: "DELETE",
    });
    const result = await response.json();
    if (response.ok) {
      alert(result.message); // Optionally, remove the deleted
      location.reload();
    } else {
      alert(result.error);
    }
  } catch (error) {
    console.error("Error:", error);
  }
}