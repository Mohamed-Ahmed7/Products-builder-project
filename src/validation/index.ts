import type { IErrors, IProductDetails } from "../interfaces";
export const productValidation = (product: IProductDetails) => {
  const productErrors: IErrors = {
    title: "",
    description: "",
    imageURL: "",
    price: "",
    colors: "",
  };
  const validUrl = /^(ftp|http|https):\/\/[^ "]+$/.test(product.imageURL);
  if (
    !product.title.trim() ||
    product.title.length < 5 ||
    product.title.length > 80
  ) {
    productErrors.title = "Product title must be between 5 and 80 characters!";
  }
  if (
    !product.description.trim() ||
    product.description.length < 10 ||
    product.description.length > 900
  ) {
    productErrors.description =
      "Product description must be between 10 and 900 characters!";
  }
  if (!product.imageURL.trim() || !validUrl) {
    productErrors.imageURL = "Valid image URL is required.";
  }
  if (!product.price.trim() || isNaN(+product.price)) {
    productErrors.price = "Price must be a valid number greater than 0.";
  } if (product.colors.length === 0) {
    productErrors.colors = "At least one color must be selected.";
  }
  return productErrors;
};
