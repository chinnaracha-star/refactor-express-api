import { ObjectId } from "mongodb";
import { db } from "../utils/db.js";

const productCollection = () => db.collection("products");

export const findAll = async (query) => {
  return productCollection().find(query).limit(10).toArray();
};

export const findById = async (id) => {
  const productId = new ObjectId(id);

  return productCollection().findOne({ _id: productId });
};

export const create = async (productData) => {
  return productCollection().insertOne(productData);
};

export const update = async (id, productData) => {
  const productId = new ObjectId(id);

  await productCollection().updateOne(
    { _id: productId },
    { $set: productData }
  );

  return productId;
};

const deleteProduct = async (id) => {
  const productId = new ObjectId(id);

  await productCollection().deleteOne({ _id: productId });

  return productId;
};

export { deleteProduct as delete };
