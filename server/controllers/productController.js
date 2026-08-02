import * as productService from "../services/productService.js";

const productInputDto = ({ name, price, image, description, category }) => {
  return {
    name,
    price,
    image,
    description,
    category,
  };
};

const productOutputDto = ({ name, price, image, description, category }) => {
  return {
    name,
    price,
    image,
    description,
    category,
  };
};

export const getAllProducts = async (req, res) => {
  try {
    const products = await productService.getAllProducts(
      req.query.keywords,
      req.query.category
    );

    return res.json({ data: products });
  } catch (error) {
    return res.json({ message: `${error}` });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await productService.getProductById(req.params.id);

    return res.json({ data: product });
  } catch (error) {
    return res.json({ message: `${error}` });
  }
};

export const createProduct = async (req, res) => {
  try {
    const productData = productInputDto(req.body);
    const newProductData = await productService.createProduct(productData);

    return res.json({
      message: `Product Id ${newProductData.insertedId} has been created successfully`,
      data: productOutputDto(productData),
    });
  } catch (error) {
    return res.json({ message: `${error}` });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const productData = productInputDto(req.body);
    const productId = await productService.updateProduct(req.params.id, productData);

    return res.json({
      message: `Movie record ${productId} has been updated successfully`,
      data: productOutputDto(productData),
    });
  } catch (error) {
    return res.json({ message: `${error}` });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const productId = await productService.deleteProduct(req.params.id);

    return res.json({
      message: `Movie record ${productId} has been deleted successfully`,
    });
  } catch (error) {
    return res.json({ message: `${error}` });
  }
};
