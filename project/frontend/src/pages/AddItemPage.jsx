import { useNavigate } from "react-router-dom";
import ItemForm from "../components/ItemForm.jsx";
import { createItem } from "../api/itemApi.js";

function AddItemPage() {
  const navigate = useNavigate();

  const handleCreate = async (formData) => {
    try {
      await createItem(formData);
      navigate("/");
    } catch (error) {
      console.error("Failed to create item", error);
      alert("Failed to create item");
    }
  };

  const [item, setItem] = useState({
    name: '',
    price: '',
    manufactureDate: ''  // ADD THIS
})

  return <ItemForm submitText="Add Item" onSubmit={handleCreate} />;
}

export default AddItemPage;