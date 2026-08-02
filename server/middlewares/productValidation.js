export const validateProduct = (req, res, next) => {
  const errors = [];
  const { name, price, image, description, category } = req.body;

  if (typeof name !== "string" || name.trim() === "") {
    errors.push("Name must be a non-empty string");
  }

  if (typeof price !== "number" || price <= 0) {
    errors.push("Price must be a number greater than 0");
  }

  if (typeof image !== "string" || image.trim() === "") {
    errors.push("Image must be a non-empty string");
  }

  if (
    typeof description !== "string" ||
    description.trim() === "" ||
    description.trim().length < 10
  ) {
    errors.push("Description must be a non-empty string with at least 10 characters");
  }

  if (typeof category !== "string" || category.trim() === "") {
    errors.push("Category must be a non-empty string");
  }

  if (errors.length > 0) {
    return res.status(400).json({ message: errors });
  }

  next();
};
