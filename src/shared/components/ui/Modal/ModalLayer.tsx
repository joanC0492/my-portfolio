
export const ModalLayer = ({ onClick }: { onClick?: () => void }) => {
  return <div className="bg-black/75 h-screen fixed z-30 inset-0" onMouseDown={onClick} aria-hidden="true" />;
};
