// A product card's "Reserve" button tells the order form further down the
// page which product to preselect, through this window event.
export const SELECT_PRODUCT_EVENT = "order:select-product";

export const selectProduct = (productId: number) =>
  window.dispatchEvent(new CustomEvent<number>(SELECT_PRODUCT_EVENT, { detail: productId }));
