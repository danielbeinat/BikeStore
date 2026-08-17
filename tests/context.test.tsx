import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ContextProvider } from "@/src/context/Context";
import { useShopContext } from "@/src/hooks/useContext";
import { AllProducts } from "@/src/assets/AllProducts/AllProducts";

const renderShop = () =>
  renderHook(() => useShopContext(), { wrapper: ContextProvider });

describe("ContextProvider cart", () => {
  it("starts empty", () => {
    const { result } = renderShop();

    expect(result.current.getTotalcartItems()).toBe(0);
    expect(result.current.getTotalCartAmount()).toBe(0);
  });

  it("adds items and computes totals from the catalog price", () => {
    const product = AllProducts[0];
    const { result } = renderShop();

    act(() => result.current.addToCart(product.id, 2));

    expect(result.current.cart[product.id]).toBe(2);
    expect(result.current.getTotalcartItems()).toBe(2);
    expect(result.current.getTotalCartAmount()).toBe(product.price * 2);
    expect(result.current.cartModalOpen).toBe(true);
  });

  it("removes one unit at a time without going below zero", () => {
    const product = AllProducts[0];
    const { result } = renderShop();

    act(() => result.current.addToCart(product.id));
    act(() => result.current.removeFromCart(product.id));
    act(() => result.current.removeFromCart(product.id));

    expect(result.current.cart[product.id]).toBe(0);
    expect(result.current.getTotalcartItems()).toBe(0);
    expect(result.current.getTotalCartAmount()).toBe(0);
  });

  it("keeps quantities numeric for a product missing from the initial cart map", () => {
    const unknownId = AllProducts.length + 500;
    const { result } = renderShop();

    act(() => result.current.addToCart(unknownId));

    expect(result.current.cart[unknownId]).toBe(1);
    expect(result.current.getTotalcartItems()).toBe(1);
  });
});

describe("ContextProvider wishlist", () => {
  it("adds an item once and reports membership", () => {
    const { result } = renderShop();

    act(() => result.current.addToWishlist(1));
    act(() => result.current.addToWishlist(1));

    expect(result.current.wishlist).toEqual([1]);
    expect(result.current.isInWishlist(1)).toBe(true);
    expect(result.current.getTotalWishlistItems()).toBe(1);
  });

  it("removes an item", () => {
    const { result } = renderShop();

    act(() => result.current.addToWishlist(2));
    act(() => result.current.removeFromWishlist(2));

    expect(result.current.isInWishlist(2)).toBe(false);
    expect(result.current.getTotalWishlistItems()).toBe(0);
  });
});
