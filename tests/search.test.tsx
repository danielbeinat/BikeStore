import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import Search from "@/src/components/Navbar/Search/Search";
import { ContextProvider } from "@/src/context/Context";

const push = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

const renderSearch = () =>
  render(
    <ContextProvider>
      <Search />
    </ContextProvider>,
  );

describe("Search", () => {
  it("suggests matching products while typing", async () => {
    const user = userEvent.setup();
    renderSearch();

    await user.type(screen.getByLabelText("Buscar productos"), "montaña");

    expect(
      await screen.findByText("Bicicleta de montaña azul"),
    ).toBeInTheDocument();
  });

  it("reports when nothing matches", async () => {
    const user = userEvent.setup();
    renderSearch();

    await user.type(screen.getByLabelText("Buscar productos"), "zzzzzz");

    expect(
      await screen.findByText("No se encontraron productos"),
    ).toBeInTheDocument();
  });

  it("navigates to the results page on Enter and clears the input", async () => {
    const user = userEvent.setup();
    renderSearch();
    const input = screen.getByLabelText("Buscar productos");

    await user.type(input, "casco{Enter}");

    expect(push).toHaveBeenCalledWith("/search/casco");
    expect(input).toHaveValue("");
  });
});
