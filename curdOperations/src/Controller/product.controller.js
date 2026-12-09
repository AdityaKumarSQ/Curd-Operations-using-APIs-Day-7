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
    const { category, brand, status, minPrice, maxPrice, sortBy = "created_at", order = "desc",} = req.query;

    
    // 1. Pagination
   
    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 10);

    if (
      !Number.isSafeInteger(page) ||
      !Number.isSafeInteger(limit) ||
      page < 1 ||
      limit < 1 ||
      limit > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid page or limit",
      });
    }

    const skip = (page - 1) * limit;

    if (!Number.isSafeInteger(skip)) {
      return res.status(400).json({
        success: false,
        message: "Page number is too large",
      });
    }

    
    // 2. Filtering
   
    const filter = {};

    for (const field of ["category", "brand", "status"]) {
      const value = req.query[field];

      if (
        value !== undefined &&
        (typeof value !== "string" || !value.trim())
      ) {
        return res.status(400).json({
          success: false,
          message: `Invalid ${field}`,
        });
      }
    }

    if (category) {
      filter.category = category.trim();
    }

    if (brand) {
      filter.brand = brand.trim();
    }

    if (status) {
      if (!["in-stock", "out-of-stock"].includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid stock status",
        });
      }

      filter.status = status;
    }

    // Price range filtering
    if (minPrice !== undefined || maxPrice !== undefined) {
      filter.price = {};

      if (minPrice !== undefined) {
        const min = Number(minPrice);

        if (
          typeof minPrice !== "string" ||
          !minPrice.trim() ||
          !Number.isFinite(min) ||
          min < 0
        ) {
          return res.status(400).json({
            success: false,
            message: "Invalid minimum price",
          });
        }

        filter.price.$gte = min;
      }

      if (maxPrice !== undefined) {
        const max = Number(maxPrice);

        if (
          typeof maxPrice !== "string" ||
          !maxPrice.trim() ||
          !Number.isFinite(max) ||
          max < 0
        ) {
          return res.status(400).json({
            success: false,
            message: "Invalid maximum price",
          });
        }

        filter.price.$lte = max;
      }

      if (
        minPrice !== undefined &&
        maxPrice !== undefined &&
        Number(minPrice) > Number(maxPrice)
      ) {
        return res.status(400).json({
          success: false,
          message: "Minimum price cannot exceed maximum price",
        });
      }
    }

  
    // 3.Sorting
    const allowedSortFields = ["productName","price","quantity","category","brand","created_at","updated_at",];

    if (!allowedSortFields.includes(sortBy)) {
      return res.status(400).json({
        success: false,
        message: "Invalid sorting field",
      });
    }

    if (!["asc", "desc"].includes(order)) {
      return res.status(400).json({
        success: false,
        message: "Sorting order must be asc or desc",
      });
    }

    const sortOrder = order === "asc" ? 1 : -1;

    const sort = {
      [sortBy]: sortOrder,
      _id: 1,
    };

    
    // 4. Database operations
    const totalProducts = await Product.countDocuments(filter);

    const productData = await Product.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(limit);

    const totalPages = Math.ceil(totalProducts / limit);

    
    // 5. API response

    return res.status(200).json({
      success: true,
      message: "Products found successfully",

      filters: filter,

      sorting: {
        sortBy,
        order,
      },

      pagination: {
        totalProducts,
        currentPage: page,
        totalPages,
        limit,
        returnedProducts: productData.length,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1 && totalPages > 0,
      },

      data: productData,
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