import React, { useState } from 'react'
import './addproduct.css'
import upload_area from "../../assets/upload_area.svg"

const Addproduct = () => {
  const [image, setImage] = useState(null)
  const [loading, setLoading] = useState(false)
  const [productDetails, setProductDetails] = useState({
    name: "",
    image: "",
    category: "women",
    new_price: "",
    old_price: ""
  })

  // Handle text/number/category changes
  const changeHandler = (e) => {
    setProductDetails({
      ...productDetails,
      [e.target.name]: e.target.value
    })
  }

  // Handle image upload preview
  const imageHandler = (e) => {
    setImage(e.target.files[0])
  }

  // Submit product
  const Add_product = async () => {
    if (loading) return // Prevent double submission
    
    try {
      if (!image || !productDetails.name || !productDetails.new_price || !productDetails.old_price) {
        alert("⚠️ Please fill all fields and upload an image")
        return
      }

      setLoading(true)
      console.log("➡️ Starting product upload process...")

      // Step 1: Test if backend is running
      try {
        const testResponse = await fetch('http://localhost:4000/', {
          method: 'GET',
        })
        console.log("🔍 Backend test response status:", testResponse.status)
        
        if (!testResponse.ok) {
          throw new Error(`Backend server responded with status: ${testResponse.status}`)
        }
      } catch (error) {
        console.error("❌ Backend server is not responding:", error)
        alert("❌ Backend server is not running. Please start your backend server on port 4000.")
        return
      }

      // Step 2: Upload the image
      console.log("📷 Uploading image...")
      let formData = new FormData()
      formData.append('product', image)

      const uploadResp = await fetch('http://localhost:4000/upload', {
        method: 'POST',
        body: formData,
      })

      console.log("📷 Upload response status:", uploadResp.status)
      console.log("📷 Upload response headers:", uploadResp.headers)

      if (!uploadResp.ok) {
        throw new Error(`Upload failed with status: ${uploadResp.status}`)
      }

      // Check if response is JSON
      const contentType = uploadResp.headers.get('content-type')
      if (!contentType || !contentType.includes('application/json')) {
        const textResponse = await uploadResp.text()
        console.error("❌ Upload response is not JSON:", textResponse)
        throw new Error("Server returned non-JSON response for upload")
      }

      const uploadData = await uploadResp.json()
      console.log("📷 Upload response data:", uploadData)

      if (!uploadData.success) {
        alert("❌ Image upload failed: " + (uploadData.message || "Unknown error"))
        return
      }

      // Step 3: Add product with uploaded image URL
      console.log("🛒 Adding product to database...")
      const finalProduct = {
        ...productDetails,
        image: uploadData.image_url,
      }

      const productResp = await fetch('http://localhost:4000/addproduct', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(finalProduct),
      })

      console.log("🛒 Add product response status:", productResp.status)

      if (!productResp.ok) {
        throw new Error(`Add product failed with status: ${productResp.status}`)
      }

      // Check if response is JSON
      const productContentType = productResp.headers.get('content-type')
      if (!productContentType || !productContentType.includes('application/json')) {
        const textResponse = await productResp.text()
        console.error("❌ Add product response is not JSON:", textResponse)
        throw new Error("Server returned non-JSON response for add product")
      }

      const productData = await productResp.json()
      console.log("🛒 Add product response data:", productData)

      if (productData.success) {
        alert("✅ Product added successfully!")
        // Reset form
        setProductDetails({
          name: "",
          image: "",
          category: "women",
          new_price: "",
          old_price: ""
        })
        setImage(null)
      } else {
        alert("❌ Failed to add product: " + (productData.message || "Unknown error"))
      }

    } catch (err) {
      console.error("🚨 Error adding product:", err)
      alert(`❌ Error: ${err.message}. Check console for details.`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='add-product'>
      <div className="addproduct-itemfield">
        <p>Product title</p>
        <input
          value={productDetails.name}
          onChange={changeHandler}
          type="text"
          name='name'
          placeholder='Type here'
          disabled={loading}
        />
      </div>

      <div className="addproduct-price">
        <div className="addproduct-itemfield">
          <p>Price</p>
          <input
            value={productDetails.old_price}
            onChange={changeHandler}
            type="number"
            name='old_price'
            placeholder='Type here'
            disabled={loading}
          />
        </div>
        <div className="addproduct-itemfield">
          <p>Offer Price</p>
          <input
            value={productDetails.new_price}
            onChange={changeHandler}
            type="number"
            name='new_price'
            placeholder='Type here'
            disabled={loading}
          />
        </div>
      </div>

      <div className="add-product-itemfield">
        <p>Product category</p>
        <select
          value={productDetails.category}
          onChange={changeHandler}
          name="category"
          className='add-product-selector'
          disabled={loading}
        >
          <option value="women">Women</option>
          <option value="men">Men</option>
          <option value="kid">Kid</option>
        </select>
      </div>

      <div className="addproduct-itemfield">
        <label htmlFor="file-input">
          <img
            src={image ? URL.createObjectURL(image) : upload_area}
            className='addproduct-thumnail-img'
            alt="product preview"
          />
        </label>
        <input
          onChange={imageHandler}
          type="file"
          name='image'
          id='file-input'
          hidden
          disabled={loading}
          accept="image/*"
        />
        <button 
          onClick={Add_product} 
          className='btn'
          disabled={loading}
        >
          {loading ? "ADDING..." : "ADD"}
        </button>
      </div>
    </div>
  )
}

export default Addproduct