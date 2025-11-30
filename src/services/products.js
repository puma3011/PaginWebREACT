const BASE_URL = "https://692ca896c829d46400702bad.mockapi.io/products";

export const createProduct = async (product) => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });

  if (!res.ok) {
    throw new Error("Error al crear el producto");
  }

  const result = await res.json();
  return result;
};

export const getProducts = async (categoria) => {
  let url = BASE_URL;
  if (categoria) {
    url = `${BASE_URL}?categoria=${encodeURIComponent(categoria)}`;
  }

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Error al obtener los productos");
  }

  const results = await res.json();
  return results;
};

export const getProductById = async (id) => {
  const res = await fetch(`${BASE_URL}/${id}`);
  if (!res.ok) {
    throw new Error("Error al obtener el producto");
  }

  const result = await res.json();
  return result;
};
