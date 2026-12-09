import { describe, expect, test } from "bun:test";
import { createFetchHandler, type Product } from "../src/index";

const products: Product[] = [
  { id: 1, name: "keyboard", price: 150000 },
  { id: 2, name: "mouse", price: 75000 },
];

const fetchHandler = createFetchHandler({
  list: async () => products,
});

describe("Mini Product Service", () => {
  test("GET /products returns products", async () => {
    const response = await fetchHandler(new Request("http://localhost/products"));

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual(products);
  });

  test("GET /health returns service status", async () => {
    const response = await fetchHandler(new Request("http://localhost/health"));

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ status: "ok" });
  });

  test("unknown routes return the service greeting", async () => {
    const response = await fetchHandler(new Request("http://localhost/"));

    expect(response.status).toBe(200);
    expect(await response.text()).toBe("Mini Product Service");
  });
});
