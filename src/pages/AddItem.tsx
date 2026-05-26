import Form from "../components/form/Form"
import { useNavigate } from "react-router-dom"
import "./AddItem.css" 

const AddItem = () => {
  const navigate = useNavigate()


  const handleAddItem = (formDataFromForm: any) => {
    if (formDataFromForm?.name) {
      const formData = new FormData();
      formData.append("name", formDataFromForm.name);
      formData.append("price", String(formDataFromForm.price));
      formData.append("image", formDataFromForm.image);

      fetch("https://dashboard-i552.onrender.com/api/items", {
        method: "POST",
        headers: {
          "accept": "application/json",
          "Authorization": localStorage.getItem("token") || "",
 
        },
        body: formData 
      })
      .then(res => res.json())
      .then(() => {
        navigate("/dashboard");
      })
      .catch(err => console.log(err))
    }
  }


  const goBack = () => {
    navigate(-1);
  }

  return (
    <div className="add-item-page">

      <button className="back-arrow-btn" onClick={goBack}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2.5">
          <path d="M15 19l-7-7 7-7"/>
        </svg>
      </button>

      <div className="add-item-wrapper">
        <Form
          title="ADD NEW ITEM"
          inputs={[
            {
              name: "name",
              type: "text",
              placeholder: "Enter the product name"
            },
            {
              name: "price",
              type: "text",
              placeholder: "Enter the product price"  
            },
            {
              name: "image",
              type: "file",
              placeholder: ""
            },
          ]}
          submit="Save"
          setData={handleAddItem} 
        />
      </div>
    </div>
  )
}

export default AddItem;