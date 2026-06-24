import Layout from "../components/Layout";
import "../styles/Inventory.css";

const products = [
  { name: "Cera cabello", sku: "SKU001", stock: 2 },
  { name: "Shampoo", sku: "SKU002", stock: 15 },
];

export default function Inventory() {
  return (
    <Layout>
      <div className="inventory-container">
        <h1 className="inventory-title">Inventario</h1>

        {products.map((product) => (
          <div key={product.sku} className="product-card">
            <h3 className="product-name">{product.name}</h3>
            <p className="product-sku">{product.sku}</p>
            <p className="product-stock">
              Stock:{" "}
              {product.stock < 5 ? (
                <span className="stock-low">STOCK BAJO</span>
              ) : (
                product.stock
              )}
            </p>
          </div>
        ))}
      </div>
    </Layout>
  );
}
