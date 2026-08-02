import * as productRepository from "../repositories/productRepository.js";

export const getAllProducts = (name, category) => {
  const query = {};

  if (name) {
    query.name = new RegExp(name, "i");
  }

  if (category) {
    query.category = new RegExp(category, "i");
  }

  return productRepository.findAll(query);
};

export const getProductById = (id) => {
  return productRepository.findById(id);
};

export const createProduct = (productData) => {
  const newProductData = {
    ...productData,
    created_at: new Date(),
  };

  return productRepository.create(newProductData);
};

export const updateProduct = (id, productData) => {
  const newProductData = {
    ...productData,
    modified_at: new Date(),
  };

  return productRepository.update(id, newProductData);
};

export const deleteProduct = (id) => {
  return productRepository.delete(id);
};
