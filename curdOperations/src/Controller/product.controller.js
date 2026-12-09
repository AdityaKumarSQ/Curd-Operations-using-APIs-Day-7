const Product = require("../models/product.modol");
const mongoose=require("mongoose");

//Create product
const createProduct = async (req, res) => {
  try {
    const { productName, category, price, quantity, brand } = req.body;
    if (!productName || !category || !brand) {
      return res.status(400).json({
        success: false,
        message: "all field are required",
      });
    }
    if (
      typeof price !== "number" || !Number.isFinite(price) || price < 0 ||
      !Number.isInteger(quantity) ||
      quantity < 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid price or quantity",
      });
    }
    const status = quantity > 0 ? "in-stock" : "out-of-stock";
    const product = await Product.create({
      productName,
      category,
      price,
      quantity,
      brand,
      status,
    });
    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product,
    });
  } catch (error) {
    console.error(error);
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

//Get All Product Listing 
const getAllProducts = async (req, res) => {
  try {
    const productData = await Product.find();
    res.status(200).json({
      success: true,
      message: "Product Found ",
      data: productData,
      totalProducts: productData.length,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};


//Get a Single Product
const getProduct = async (req, res) => {
  try {
    const { id } = req.params;
    mongoose.isValidObjectId(id)
    if (!id) {
      return res.status(404).json({
        message: "id is required",
      });
    }
    const productData = await Product.findById(id);
    if (!productData) {
      res.status(404).json({
        message: "product not found ",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product Found ",
      data: productData,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};


//Update a Single Product
const updateProduct = async (req, res) => {
  try {
      const { id } = req.params;
     
    if (!mongoose.isValidObjectId(id)) {
  return res.status(400).json({
    success: false,
    message: "Invalid product ID",
  });
}

    const {productName, category, price, quantity, brand}=req.body;
     if (!productName || !category || !brand) {
      return res.status(400).json({
        success: false,
        message: "all field are required",
      });
    }
    if (
      typeof price !== "number" || !Number.isFinite(price) || price < 0 ||
      !Number.isInteger(quantity) ||
      quantity < 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid price or quantity",
      });
    }
    const status = quantity > 0 ? "in-stock" : "out-of-stock";

        const updatedProduct = await Product.findByIdAndUpdate(
  id,
  {
    productName,
    category,
    price,
    quantity,
    brand,
    status
  },
  {
    new: true,
    runValidators: true
  }
);

     if (!updatedProduct) {
  return res.status(404).json({
    success: false,
    message: "Product not found",
  });
}
    res.status(200).json({
  success: true,
  message: "Product updated successfully",
  data: updatedProduct,
});
  } catch (error) {
    if (error.name === "ValidationError") {
  return res.status(400).json({
    success: false,
    message: error.message,
  });
}
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};


//Delete a Product 
const deleteProduct = async (req, res) => {
  try {
    const {id}=req.params
if (!mongoose.isValidObjectId(id)) {
  return res.status(400).json({
    success: false,
    message: "Invalid product ID",
  });
}

    const productDelete= await Product.deleteOne({_id:id});
    if (productDelete.deletedCount === 0) {
  return res.status(404).json({
    success: false,
    message: "Product not found",
  });
}
    res.status(200).json({
      message:"Product delete Successfully",
    })
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }

};

module.exports = {
  createProduct,
  getProduct,
  getAllProducts,
  updateProduct,
  deleteProduct,
};
