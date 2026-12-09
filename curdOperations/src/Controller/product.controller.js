const Product = require("../models/product.modol");
const mongoose = require("mongoose");

// Create a product
const createProduct = async (req, res, next) => {
  try {
    const { productName, category, price, quantity, brand } = req.body;

    const status = quantity > 0 ? "in-stock" : "out-of-stock";

    const product = await Product.create({
      productName,
      category,
      price,
      quantity,
      brand,
      status,
    });

    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product,
    });

  } catch (error) {
    next(error);
  }
};


// Multiple product insertion
const createBulkProducts = async (req, res, next) => {
  try {
    const products = req.body.map((product) => ({
      productName: product.productName,
      category: product.category,
      price: product.price,
      quantity: product.quantity,
      brand: product.brand,
      status: product.quantity > 0 ? "in-stock" : "out-of-stock",
    }));

    const productData = await Product.insertMany(products);

    return res.status(201).json({
      success: true,
      message: "Products created successfully",
      totalProducts: productData.length,
      data: productData,
    });

  } catch (error) {
    next(error);
  }
};


// Get all products
const getAllProducts = async (req, res, next) => {
  try {
    const productData = await Product.find();

    return res.status(200).json({
      success: true,
      message: "Products found",
      data: productData,
      totalProducts: productData.length,
    });

  } catch (error) {
    next(error);
  }
};


// Get a single product
const getProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const productData = await Product.findById(id);

    if (!productData) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product found",
      data: productData,
    });

  } catch (error) {
    next(error);
  }
};


// Update a single product
const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const { productName, category, price, quantity, brand } = req.body;

    const status = quantity > 0 ? "in-stock" : "out-of-stock";

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      {
        productName,
        category,
        price,
        quantity,
        brand,
        status,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: updatedProduct,
    });

  } catch (error) {
    next(error);
  }
};


// Delete a product
const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const productDelete = await Product.deleteOne({ _id: id });

    if (productDelete.deletedCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });

  } catch (error) {
    next(error);
  }
};


module.exports = {
  createProduct,
  createBulkProducts,
  getProduct,
  getAllProducts,
  updateProduct,
  deleteProduct,
};