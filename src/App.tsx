import {
  Fragment,
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ChangeEvent,
} from "react";
import ProductCard from "./components/ProductCard";
import Button from "./components/ui/Button";
import { categories, colors, formInputsList, productList } from "./data";
import Modal from "./components/ui/Modal";
import Input from "./components/ui/Input";
import type { IErrors, IProduct, IProductDetails } from "./interfaces";
import { productValidation } from "./validation";
import { v4 as uuidv4 } from "uuid";
import ErrorMessage from "./components/ErrorMessage";
import CircleColor from "./components/CircleColor";
import toast, { Toaster } from "react-hot-toast";
import SelectMenu from "./components/ui/SelectMenu";
const App = () => {
  const defaultProduct: IProduct = {
    title: "",
    description: "",
    imageURL: "",
    price: "",
    colors: [],
    category: {
      id: "",
      name: "",
      imageURL: " ",
    },
  };
  const defaultErrors: IErrors = {
    title: "",
    description: "",
    imageURL: "",
    price: "",
    colors: "",
  };
  // ** STATES
  const [products, setProducts] = useState<IProduct[]>(() => {
    const storedProducts = localStorage.getItem("products");
    return storedProducts ? JSON.parse(storedProducts) : productList;
  });
  const [product, setProduct] = useState<IProduct>(defaultProduct);
  const [productToEdit, setProductToEdit] = useState<IProduct>(defaultProduct);
  const [productIdxToEdit, setProductIdxToEdit] = useState<number>(0);
  const [isOpenModal, setIsOpenModal] = useState(false);
  const [isOpenEditModal, setIsOpenEditModal] = useState(false);
  const [isOpenConfirmModal, SetIsOpenConfirmModal] = useState(false);
  const [errors, setErrors] = useState(defaultErrors);
  const [tempColors, setTempColors] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  // ** Effects;
  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    if (isOpenEditModal) {
      setTempColors(productToEdit.colors);
    }
  }, [isOpenEditModal, productToEdit]);
  // ** Handlers
  const openModal = useCallback(() => setIsOpenModal(true), []);
  const closeModal = useCallback(() => setIsOpenModal(false), []);
  const openEditModal = useCallback(() => setIsOpenEditModal(true), []);
  const closeEditModal = useCallback(() => setIsOpenEditModal(false), []);
  const openConfirmModal = useCallback(() => SetIsOpenConfirmModal(true), []);
  const closeConfirmModal = useCallback(() => SetIsOpenConfirmModal(false), []);
  const setDefaultErrors = useCallback(() => setErrors(defaultErrors), []);
  const renderToast = (msg: string) => {
    return toast.success(msg, {
      position: "top-center",
      style: { backgroundColor: "black", color: "white" },
    });
  };
  const onChangeHandler = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }, []);
  const onChangeEditHandler = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;
      setProductToEdit((prev) => ({ ...prev, [name]: value }));
      setErrors((prev) => ({ ...prev, [name]: "" }));
    },
    [],
  );
  const removeProductHandler = () => {
    const filteredProducts = products.filter(
      (product) => product.id !== productToEdit.id,
    );
    setProducts(filteredProducts);
    closeConfirmModal();
    renderToast("Product is Removed");
  };
  const submitHandler = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { title, description, imageURL, price } = product;

    const errorsMsg = productValidation({
      title,
      description,
      imageURL,
      price,
      colors: tempColors,
    });
    const hasErrorMsg =
      Object.values(errorsMsg).some((value) => value === "") &&
      Object.values(errorsMsg).every((value) => value === "");
    if (!hasErrorMsg) {
      setErrors(errorsMsg);
      return;
    }
    setProducts((prev) => [
      {
        ...product,
        id: uuidv4(),
        colors: tempColors,
        category: selectedCategory,
      },
      ...prev,
    ]);
    renderToast("Product has been added");
    closeModal();
    setProduct(defaultProduct);
    setTempColors([]);
    setSelectedCategory(categories[0]);
  };
  const submitEditHandler = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { title, description, imageURL, price } = productToEdit;

    const errorsMsg = productValidation({
      title,
      description,
      imageURL,
      price,
      colors: tempColors,
    });
    const hasErrorMsg =
      Object.values(errorsMsg).some((value) => value === "") &&
      Object.values(errorsMsg).every((value) => value === "");
    if (!hasErrorMsg) {
      setErrors(errorsMsg);
      return;
    }
    const updatedProducts = [...products];
    updatedProducts[productIdxToEdit] = {
      ...productToEdit,
      colors: tempColors,
    };
    setProducts(updatedProducts);
    renderToast("Product has been Edit");
    closeEditModal();
    setProductToEdit(defaultProduct);
  };
  const onCancel = () => {
    closeModal();
    setProduct(defaultProduct);
  };
  // * * * *  Renders
  const renderProductList = products.map((product, idx) => (
    <ProductCard
      key={product.id}
      product={product}
      openEditModal={openEditModal}
      setDefaultErrors={setDefaultErrors}
      setProductToEdit={setProductToEdit}
      setProductIdxToEdit={setProductIdxToEdit}
      openConfirmModal={openConfirmModal}
      idx={idx}
    />
  ));
  const renderFormInputsList = formInputsList.map(
    ({ id, label, name, type }) => (
      <div className="flex flex-col" key={id}>
        <label htmlFor={id} className="mb-2 text-sm font-medium text-gray-700">
          {label}
        </label>
        <Input
          id={id}
          name={name}
          type={type}
          value={product[name]}
          onChange={onChangeHandler}
        />
        <ErrorMessage errorMsg={errors[name]} />
      </div>
    ),
  );
  const renderProductColors = colors.map((color) => (
    <CircleColor
      color={color}
      key={color}
      onClick={() => {
        setErrors({
          ...errors,
          colors: "",
        });
        if (tempColors.includes(color)) {
          setTempColors((prev) => prev.filter((item) => item !== color));
          return;
        }
        setTempColors((prev) => [...prev, color]);
      }}
    />
  ));
  const renderProductEditWithErrorMsg = (
    id: string,
    label: string,
    type: string,
    name: keyof IProductDetails,
  ) => {
    return (
      <div className="flex flex-col" key={productToEdit.id}>
        <label htmlFor={id} className="mb-2 text-sm font-medium text-gray-700">
          {label}
        </label>
        <Input
          id={id}
          name={name}
          type={type}
          value={productToEdit[name]}
          onChange={onChangeEditHandler}
        />
        <ErrorMessage errorMsg={errors[name]} />
      </div>
    );
  };
  return (
    <main className="container px-4 sm:px-8 lg:px-16 xl:px-20 2xl:px-28  ">
      <div className="flex justify-between items-center p-2 m-5">
        <h2 className="text-3xl font-semibold">Latest Product</h2>
        <Button
          className="bg-indigo-700 hover:bg-indigo-600"
          width="w-fit"
          onClick={() => {
            openModal();
            setTempColors([]);
            setErrors(defaultErrors);
          }}
        >
          Add New Product
        </Button>
      </div>
      {products.length === 0 && (
        <div className="h-125 flex justify-center items-center font-semibold text-2xl">
          No Products Available...
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 md:gap-4 p-2 rounded-md m-5">
        {renderProductList}
      </div>

      {/* ADD PRODUCT MODAL  */}
      <Modal
        isOpen={isOpenModal}
        closeModal={closeModal}
        title="ADD A NEW PRODUCT"
      >
        <form className="space-y-3" onSubmit={submitHandler}>
          {renderFormInputsList}
          <SelectMenu
            selected={selectedCategory}
            setSelected={setSelectedCategory}
          />
          <div className="flex items-center mt-4 mb-0 gap-x-1">
            {renderProductColors}
          </div>
          <ErrorMessage errorMsg={errors["colors"]} />
          <div className="flex items-center flex-wrap my-4 gap-x-2">
            {tempColors.map((color) => (
              <span
                className="text-white px-2 py-1 text-xs font-semibold rounded-full mb-1.5"
                style={{ backgroundColor: color }}
                key={color}
              >
                {color}
              </span>
            ))}
          </div>
          <div className="flex gap-x-3">
            <Button
              type="submit"
              className="bg-indigo-700 hover:bg-indigo-600"
              width="w-full"
            >
              Submit
            </Button>
            <Button
              type="button"
              className="bg-gray-700 hover:bg-gray-600"
              width="w-full"
              onClick={onCancel}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
      {/* Edit PRODUCT MODAL  */}
      <Modal
        isOpen={isOpenEditModal}
        closeModal={closeEditModal}
        title="EDIT PRODUCT"
      >
        <form className="space-y-3" onSubmit={submitEditHandler}>
          {formInputsList.map(({ id, label, type, name }) => (
            <Fragment key={id}>
              {renderProductEditWithErrorMsg(id, label, type, name)}
            </Fragment>
          ))}
          <SelectMenu
            selected={productToEdit.category}
            setSelected={(value) =>
              setProductToEdit({ ...productToEdit, category: value })
            }
          />
          <div className="flex items-center mt-4 mb-0 gap-x-1">
            {renderProductColors}
          </div>
          <ErrorMessage errorMsg={errors["colors"]} />
          <div className="flex items-center flex-wrap my-4 gap-x-2">
            {tempColors.map((color) => (
              <span
                className="text-white px-2 py-1 text-xs font-semibold rounded-full mb-1.5"
                style={{ backgroundColor: color }}
                key={color}
              >
                {color}
              </span>
            ))}
          </div>
          <div className="flex gap-x-3">
            <Button
              type="submit"
              className="bg-indigo-700 hover:bg-indigo-600"
              width="w-full"
            >
              Update
            </Button>
            <Button
              type="button"
              className="bg-gray-700 hover:bg-gray-600"
              width="w-full"
              onClick={closeEditModal}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
      {/* REMOVE PRODUCT MODAL  */}
      <Modal
        isOpen={isOpenConfirmModal}
        closeModal={closeConfirmModal}
        title="Are you sure must to remove this product"
      >
        <div className="flex gap-x-3">
          <Button
            type="submit"
            className="bg-[#c2344d] hover:bg-red-500"
            width="w-full"
            onClick={removeProductHandler}
          >
            Yes, Remove
          </Button>
          <Button
            type="button"
            className="bg-gray-600 hover:bg-gray-500"
            width="w-full"
            onClick={closeConfirmModal}
          >
            Cancel
          </Button>
        </div>
      </Modal>
      <Toaster />
    </main>
  );
};
export default App;
