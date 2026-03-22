export interface IProductDetails {
  title: string;
  description: string;
  imageURL: string;
  price: string;
  colors: string[];
}
export interface IErrors {
  title: string;
  description: string;
  imageURL: string;
  price: string;
  colors: string;
}
export interface IProduct extends IProductDetails {
  id?: string | undefined;
  category: {
    id: string;
    name: string;
    imageURL: string;
  };
}

export interface IFormInput {
  id: string;
  name: keyof IProductDetails;
  label: string;
  type: string;
}

export interface ICategory {
  id: string;
  name: string;
  imageURL: string;
}
