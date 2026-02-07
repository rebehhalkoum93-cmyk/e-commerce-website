const port = 4000;
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");
const cors = require("cors");
const fs = require("fs");
const { type } = require("os");

// middleware
app.use(express.json());
app.use(cors());

// ======================= 
// Database connection
// =======================
mongoose.connect(
  "mongodb+srv://rebehhalkoum7_db_user:o0nP0BsZVpFEnJl8@cluster0.rfldzcm.mongodb.net/e-commerce?retryWrites=true&w=majority&appName=Cluster0"
).then(() => {
  console.log("✅ MongoDB connected");
}).catch((err) => {
  console.error("❌ MongoDB connection error:", err);
});

// =======================
// API test route
// =======================
app.get("/", (req, res) => {
  res.send("Express app is running 🚀");
});

// =======================
// Image storage engine
// =======================
// Create upload directory if it doesn't exist
const uploadDir = path.join(__dirname, "upload/images");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: uploadDir,
  filename: (req, file, cb) => {
    cb(null, `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`);
  }
});

const upload = multer({ storage });

// serve uploaded images statically
app.use("/images", express.static(uploadDir));

// upload route (POST)
app.post("/upload", upload.single("product"), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded"
      });
    }
    
    res.json({
      success: true,
      image_url: `http://localhost:${port}/images/${req.file.filename}`
    });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({
      success: false,
      message: "Upload failed"
    });
  }
});

// Schema for creating product
const Product = mongoose.model("Product", {
  id: {
    type: Number,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  new_price: {
    type: Number,
    required: true,
  },
  old_price: {
    type: Number,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  available: {
    type: Boolean,
    default: true,
  }
});

// Add product route
app.post('/addproduct', async (req, res) => {
  try {
    console.log("📝 Received product data:", req.body);
    
    // Validation
    if (!req.body.name || !req.body.image || !req.body.new_price || !req.body.old_price) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields"
      });
    }

    let products = await Product.find({});
    let id;
    
    if (products.length > 0) {
      let last_product_array = products.slice(-1);
      let last_product = last_product_array[0];
      id = last_product.id + 1;
    } else {
      id = 1;
    }

    const product = new Product({
      id: id,
      name: req.body.name,
      image: req.body.image,
      category: req.body.category,
      new_price: req.body.new_price,
      old_price: req.body.old_price,
    });

    console.log("💾 Saving product:", product);
    await product.save();
    console.log("✅ Product saved successfully");
    
    res.json({
      success: true,
      name: req.body.name,
      id: id
    });
    
  } catch (error) {
    console.error("❌ Error adding product:", error);
    res.status(500).json({
      success: false,
      message: "Failed to add product",
      error: error.message
    });
  }
});

// Creating api for deleting products
app.post('/removeproduct', async (req, res) => {
  try {
    await Product.findOneAndDelete({ id: req.body.id });
    console.log("🗑️ Product removed");
    res.json({
      success: true,
      name: req.body.name
    });
  } catch (error) {
    console.error("❌ Error removing product:", error);
    res.status(500).json({
      success: false,
      message: "Failed to remove product"
    });
  }
});

// Creating api for getting all products
app.get('/allproducts', async (req, res) => {
  try {
    let products = await Product.find({});
    console.log("📦 All products fetched");
    res.json(products);
  } catch (error) {
    console.error("❌ Error fetching products:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch products"
    });
  }
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error("🚨 Server error:", error);
  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
});
//shema for user
const Users=mongoose.model('Users',{
  name:{
    type:String
  },
  email:{
    type:String,
    unique:true,
  },
  password:{
    type:String,
  },
  cartData:{
    type:Object
  },
  date:{
    type:Date,
    default:Date.now
  }
})
//api for creating user
app.post('/signup',async(req,res)=>{
  let check = await Users.findOne({email:req.body.email});
  if(check){
    return res.status(400).json({success:false,errors:"existing user found with email address"})
  }
  let cart={};
  for(let i=0;i<300;i++){
    cart[i]=0
  }
  const user =new Users({
name:req.body.username,
email:req.body.email,
password:req.body.password,
cartData:cart,
  })
  await user.save();
  const data={
    user:{
      id:user.id
    }
  }
  const token=jwt.sign(data,'secret_ecom');
  res.json({success:true,token})
})
//login
app.post('/login',async(req,res)=>{
let user= await Users.findOne({email:req.body.email})
if (user){
  const passcomp= req.body.password === user.password
  if(passcomp){
const data={
  id:user.id
}
const token=jwt.sign(data,'secret_ecom');
  res.json({success:true,token})

  }
  else{
      res.json({success:false,errors:"wrong password"})

  }
  
}  else{
      res.json({success:false,errors:"wrong email"})

  }



})
//newwcoleection
app.get('/newcollections',async (req,res)=>{
let products= await Product.find({});
let newcollection=products.slice(1).slice(-8)
console.log('new collection fetched')
res.send(newcollection);
})
app.post('/addtocart',async(req,res))
// =======================
// Start server
// =======================
//
app.listen(port, (error) => {
  if (!error) {
    console.log(`🚀 Server running on Port ${port}`);
    console.log(`📡 API endpoints:`);
    console.log(`   - GET  http://localhost:${port}/`);
    console.log(`   - POST http://localhost:${port}/upload`);
    console.log(`   - POST http://localhost:${port}/addproduct`);
    console.log(`   - POST http://localhost:${port}/removeproduct`);
    console.log(`   - GET  http://localhost:${port}/allproducts`);
  } else {
    console.log("❌ Error starting server:", error);
  }
});