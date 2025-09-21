import { Link } from "react-router-dom";
import { categories } from "../data";

export default function Home() {
  return (
    <div className="home">
      <h1> El Tizón Llanero</h1>
      <div className="grid">
        {categories.map(cat => (
          <Link key={cat.id} to={`/${cat.id}`} className="card">
            {cat.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
