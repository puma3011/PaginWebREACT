import { useParams } from "react-router-dom";
import { ItemDetail } from "../ItemDetail/ItemDetail";
import { useEffect, useState } from "react";

export const ItemDetailContainer = () => {
  console.log("ItemDetailContainer renderizado");
  const [detail, setDetail] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    if (!id) return;
    const url = `https://6912245f52a60f10c820c470.mockapi.io/products/${id}`;
    console.log("Fetching product:", url);

    fetch(url)
      .then((res) => {
        if (!res.ok) {
          throw new Error("No se encontró el producto");
        }
        return res.json();
      })
      .then((data) => {
        console.log("Producto recibido:", data);
        setDetail(data);
      })
      .catch((error) => {
        console.error("Error en fetch producto:", error);
        setDetail(null);
      });
  }, [id]);

  return (
    <main>
      <p>Probando render</p>
      {detail ? <ItemDetail detail={detail} /> : <p>Cargando...</p>}
    </main>
  );
};
