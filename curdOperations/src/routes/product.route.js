const express = require("express");

const {
  createProduct,
  getProduct,
  updateProduct,
  deleteProduct,
  getAllProducts,
  createBulkProducts,
} = require("../Controller/product.controller");

const { productValidate,bulkProductValidate,} = require("../middleware/productValidation");

const router = express.Router();

router.post("/create", productValidate, createProduct);
router.post("/create/bulk", bulkProductValidate, createBulkProducts);
router.get("/getall", getAllProducts);
router.get("/get/:id", getProduct);
router.put("/update/:id", productValidate, updateProduct);
router.delete("/delete/:id", deleteProduct);

module.exports = router;