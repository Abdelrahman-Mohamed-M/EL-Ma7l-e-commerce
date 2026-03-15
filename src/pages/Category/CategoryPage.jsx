import React, { useEffect, useState } from "react";
import { data, useParams } from "react-router-dom";
import Product from "../../component/slideProducts/Product";
import LoadingSlideProduct from "../../component/slideProducts/LoadingSlideProduct";
import "./categoryPage.css";
import PageTransition from "../../component/PageTransition";
function CategoryPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const { category } = useParams();
  useEffect(() => {
    fetch(`https://dummyjson.com/products/category/${category}`)
      .then((res) => res.json())
      .then((data) => {
        setCategories(data);
      })
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, [category]);

  return (
    <PageTransition key={category}>
      <div className="categoryProducts">
        {loading ? (
          <LoadingSlideProduct
            key={category}
            title={category.replace("-", " ")}
            data={categories[category]}
          />
        ) : (
          <div className="container">
            <div className="top_slide">
              <h2>
                {category}: {categories.limit}
              </h2>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Deleniti, qui?{" "}
              </p>
            </div>
            <div className="products">
              {categories.products.map((item, index) => (
                <Product item={item} key={index} />
              ))}
            </div>
          </div>
        )}
      </div>
    </PageTransition>
  );
}

export default CategoryPage;
