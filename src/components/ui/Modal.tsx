import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { memo, type ReactNode } from "react";
interface IProps {
  isOpen: boolean;
  closeModal: () => void;
  title?: string;
  description?: string;
  children?: ReactNode;
}

const Modal = ({
  isOpen,
  closeModal,
  title,
  description,
  children,
}: IProps) => {
  return (
    <>
      <Dialog
        open={isOpen}
        as="div"
        className="relative z-10 focus:outline-none"
        onClose={closeModal}
      >
        <DialogBackdrop className="fixed inset-0 backdrop-blur-sm" />
        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <DialogPanel
              transition
              className="bg-white shadow-xl w-full max-w-md rounded-xl p-6 duration-300 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0"
            >
              {title && (
                <DialogTitle as="h3" className="text-xl font-medium ">
                  {title}
                </DialogTitle>
              )}
              <h3>{description}</h3>
              <div className="mt-4">{children}</div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </>
  );
};
export default memo(Modal);
