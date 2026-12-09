const express= require("express");
const { createProduct, getProduct, updateProduct, deleteProduct, getAllProducts } = require("../Controller/product.controller");



const router= express.Router();

router.post("/create",createProduct);
router.get("/getall",getAllProducts);
router.get("/get/:id",getProduct);
router.put('/update/:id',updateProduct);
router.delete("/delete/:id",deleteProduct);


module.exports=router;

