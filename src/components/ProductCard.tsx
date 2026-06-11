import { memo } from "react";
import Image from "../components/Image";
import type { IProduct } from "../interfaces";
import { textSlicer } from "../utils/functions";
import CircleColor from "./CircleColor";
import Button from "./ui/Button";
interface IProps {
  product: IProduct;
  openEditModal: () => void;
  setDefaultErrors: () => void;
  setProductToEdit: (product: IProduct) => void;
  setProductIdxToEdit: (idx: number) => void;
  openConfirmModal: () => void;
  idx: number;
}

const ProductCard = ({
  product,
  idx,
  openEditModal,
  setDefaultErrors,
  setProductToEdit,
  setProductIdxToEdit,
  openConfirmModal,
}: IProps) => {
  const { title, description, imageURL, price, colors, category } = product;
  // ***     ***   Renders  ***      ***
  const renderProductsColor = colors.map((color) => (
    <CircleColor color={color} key={color} />
  ));
  const onEdit = () => {
    setProductToEdit(product);
    setProductIdxToEdit(idx);
    setDefaultErrors();
    openEditModal();
  };
  const onRemove = () => {
    openConfirmModal();
    setProductToEdit(product);
  };
  return (
    <div className="flex flex-col p-2 border border-gray-300 rounded-md">
      <Image
        imageURL={imageURL}
        alt={`${title} Image`}
        className="rounded-md mb-2 h-52 w-full lg:object-cover"
      />
      <h3 className="text-gray-900 font-semibold text-xl">{title}</h3>
      <p className="text-gray-700 text-sm mb-2">{textSlicer(description)}</p>
      <div className="flex items-center my-4 gap-x-1">
        {renderProductsColor.length > 0 ? (
          renderProductsColor
        ) : (
          <span>Not Colors Availble</span>
        )}
      </div>
      <div className="flex items-center justify-between">
        <span className="font-medium text-xl text-gray-600 ">
          ${Number(price).toLocaleString()}
        </span>
        <div className="flex items-center gap-x-2">
          <span className="font-sm text-sm text-gray-500">{category.name}</span>
          <Image
            imageURL={category.imageURL}
            alt={category.name}
            className="w-10 h-10 rounded-full object-bottom"
          />
        </div>
      </div>
      <div className="flex items-center gap-x-2 mt-5">
        <Button className="bg-indigo-700 hover:bg-indigo-600" onClick={onEdit}>
          Edit
        </Button>
        <Button onClick={onRemove} className="bg-red-700 hover:bg-red-600">
          Delete
        </Button>
      </div>
    </div>
  );
};

export default memo(ProductCard);
