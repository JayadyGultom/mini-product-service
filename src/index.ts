import { SQL } from "bun";

export type Product = {
  id: number;
  name: string;
  price: number;
};

export type ProductRepository = {
  list: () => Promise<Product[]>;
};

const sql = new SQL({
  adapter: "mysql",
  hostname: Bun.env.DB_HOST ?? "127.0.0.1",
  port: Number(Bun.env.DB_PORT ?? 3306),
  database: Bun.env.DB_NAME ?? "toko",
  username: Bun.env.DB_USER ?? "toko_app",
  password: Bun.env.DB_PASSWORD ?? "toko_password",
});

export const productRepository: ProductRepository = {
  async list() {
    const rows = await sql`SELECT id, name, price FROM products ORDER BY id`;
    return rows as unknown as Product[];
  },
};

export function createFetchHandler(repository: ProductRepository) {
  return async (request: Request): Promise<Response> => {
    const url = new URL(request.url);

    if (url.pathname === "/products") {
      try {
        const products = await repository.list();
        return Response.json(products);
      } catch (error) {
        console.error("Failed to fetch products", error);
        return Response.json(
          { error: "Database unavailable" },
          { status: 503 },
        );
      }
    }

    if (url.pathname === "/health") {
      return Response.json({ status: "ok" });
    }

    return new Response("Mini Product Service");
  };
}

if (import.meta.main) {
  Bun.serve({
    hostname: "0.0.0.0",
    port: Number(Bun.env.PORT ?? 3000),
    fetch: createFetchHandler(productRepository),
  });
}
