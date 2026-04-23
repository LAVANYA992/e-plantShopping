import React from "react";
import { useDispatch } from "react-redux";
import { addItem } from "../redux/CartSlice";
import { Link } from "react-router-dom";

const plants = [
  {
    id: 1,
    name: "Aloe Vera",
    description: "A medicinal plant with healing properties.",
    price: 10,
    category: "Medicinal Plants",
    image: "https://via.placeholder.com/150"
  },
  {
    id: 2,
    name: "Tulsi",
    description: "Sacred herb known for immunity benefits.",
    price: 12,
    category: "Medicinal Plants",
    image: "https://via.placeholder.com/150"
  },
  {
    id: 3,
    name: "Lavender",
    description: "Aromatic plant with relaxing fragrance.",
    price: 15,
    category: "Aromatic Plants",
    image: "https://via.placeholder.com/150"
  },
  {
    id: 4,
    name: "Mint",
    description: "Fresh aromatic herb used in beverages.",
    price: 8,
    category: "Aromatic Plants",
    image: "https://via.placeholder.com/150"
  }
];

function ProductList() {
  const dispatch = useDispatch();

  const categories = ["Medicinal Plants", "Aromatic Plants"];

  return (
    <div>
      <h1>Paradise Nursery Plants</h1>

      <Link to="/cart">
        <button>Go to Cart</button>
      </Link>

      {categories.map((category) => (
        <div key={category}>
          <h2>{category}</h2>

          <div className="products">
            {plants
              .filter((plant) => plant.category === category)
              .map((plant) => (
                <div key={plant.id} className="card">
                  <img src={plant.image} alt="plant" />
                  <h3>{plant.name}</h3>
                  <p>{plant.description}</p>
                  <p>${plant.price}</p>

                  <button onClick={() => dispatch(addItem(plant))}>
                    Add to Cart
                  </button>
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;