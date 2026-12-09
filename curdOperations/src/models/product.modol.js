const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  productName: {
    required: true,
    type: String,
    trim: true,
  },
  category: {
    required: true,
    type: String,
    trim: true,
  },
  price: {
    required: true,
    type: Number,
    min:0,
  },
 quantity: {
  required: true,
  type: Number,
  min: 0,
  validate: {
    validator: Number.isInteger,
    message: "Quantity must be a whole number",
  },
},
  brand :{
    required :true,
    trim:true,
    type:String
  },
  status: {
    required: true,
    type: String,
    enum: ["in-stock","out-of-stock"],
  }
},
 {
  timestamps: {
    createdAt: "created_at",
    updatedAt: "updated_at",
}});

const Product = mongoose.model("Product", productSchema);

module.exports = Product;
