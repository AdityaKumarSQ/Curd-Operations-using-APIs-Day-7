function productValidate(req, res, next) {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return res.status(400).json({
      success: false,
      message: "Valid request body is required",
    });
  }
  const { productName, category, price, quantity, brand } = req.body;
  if (
    typeof productName !== "string" ||
    !productName.trim() ||
    typeof category !== "string" ||
    !category.trim() ||
    typeof brand !== "string" ||
    !brand.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid product name, category or brand",
    });
  }
  if (
    typeof price !== "number" ||
    !Number.isFinite(price) ||
    price < 0 ||
    !Number.isInteger(quantity) ||
    quantity < 0
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid price or quantity",
    });
  }

  next();
}

//bulk insertion validation
function bulkProductValidate(req, res, next) {
  if (!Array.isArray(req.body) || req.body.length === 0) {
    return res.status(400).json({
      success: false,
      message: "Non-empty product array is required",
    });
  }

  for (let i = 0; i < req.body.length; i++) {
    const product = req.body[i];

    if (!product || typeof product !== "object" || Array.isArray(product)) {
      return res.status(400).json({
        success: false,
        message: `Invalid product at index ${i}`,
      });
    }

    const { productName, category, price, quantity, brand } = product;

    if (
      typeof productName !== "string" ||
      !productName.trim() ||
      typeof category !== "string" ||
      !category.trim() ||
      typeof brand !== "string" ||
      !brand.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: `Invalid product details at index ${i}`,
      });
    }

    if (
      typeof price !== "number" ||
      !Number.isFinite(price) ||
      price < 0 ||
      !Number.isInteger(quantity) ||
      quantity < 0
    ) {
      return res.status(400).json({
        success: false,
        message: `Invalid price or quantity at index ${i}`,
      });
    }
  }

  next();
}
module.exports = {
  productValidate,
  bulkProductValidate,
};
