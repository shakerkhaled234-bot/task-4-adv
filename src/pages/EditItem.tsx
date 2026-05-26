import { useEffect, useState } from "react"
import Form from "../components/form/Form"
import type { Item } from "./ReadItem"
import { useNavigate, useParams } from "react-router-dom"
import "./EditItem.css"

export type ItemCreated = Omit<Item, "id" | "created_at" | "updated_at" | "image_url"> & {
  image: Blob | File 
}

const EditItem = () => {
  const [olddata, setoldData] = useState<Item>()
  const { id } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    fetch(`https://dashboard-i552.onrender.com/api/items/${id}`, {
      method: "GET",
      headers: {
        accept: "application/json",
        Authorization: localStorage.getItem("token") || "",
      },
    })
    .then(res => res.json())
    .then(res => {
      setoldData(res)
    })
    .catch(err => console.log(err))
  }, [id])


  const handleSubmit = (updatedData: any) => {
    const formData = new FormData();

    formData.append("name", updatedData.name !== undefined ? updatedData.name : (olddata?.name || ""));
    formData.append("price", String(updatedData.price !== undefined ? updatedData.price : (olddata?.price || "")));

    if (updatedData.image && updatedData.image instanceof File) {
      formData.append("image", updatedData.image);
    }

    fetch(`https://dashboard-i552.onrender.com/api/items/${id}`, {
      method: "PUT", 
      headers: {
        "accept": "application/json",
        "Authorization": localStorage.getItem("token") || "",
      },
      body: formData 
    })
    .then(res => {
      if (!res.ok) throw new Error("Failed to update item");
      return res.json();
    })
    .then(res => {
      console.log("Updated successfully:", res);
      navigate("/dashboard");
    })
    .catch(err => console.error("Error updating:", err))
  }


  const goBack = () => {
    navigate(-1);
  }

  return (
    <div className="edit-item-page">
      <button className="back-arrow-btn" onClick={goBack}>
   
      </button>

      <div className="edit-item-wrapper">
        <Form
          title="EDIT ITEM" 
          inputs={[
            {
              name: "name",
              type: "text",
              placeholder: "item name",
              value: olddata?.name 
            },
            {
              name: "price",
              type: "text",
              placeholder: "item price",
              value: olddata?.price
            },
            {
              name: "image",
              type: "file",
              placeholder: "",
              value: olddata?.image_url 
            },
          ]}
          submit="Save"
          setData={handleSubmit} 
        />
      </div>
    </div>
  )
}

export default EditItem;