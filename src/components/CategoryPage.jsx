import { useParams } from "react-router-dom";
import { categories } from "../data";

export default function CategoryPage() {
  const { id } = useParams();
  const category = categories.find(c => c.id === id);

  if (!category) return <p>Sección no encontrada</p>;

  if (id === "sopas") {
    return (
      <div className="category-page">
        <h2>{category.name}</h2>
        <div className="sopas-section">
          <h3> Sábado</h3>
          <ul>
            {category.saturday.map((item,i) => <li key={i}>{item}</li>)}
          </ul>
          <h3> Domingo</h3>
          <ul>
            {category.sunday.map((item,i) => <li key={i}>{item}</li>)}
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className="category-page">
      <h2>{category.name}</h2>
      <ul>
        {category.items.map((item,i) => <li key={i}>{item}</li>)}
      </ul>
    </div>
  );
}
