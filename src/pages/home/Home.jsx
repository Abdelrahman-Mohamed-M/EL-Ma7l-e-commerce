import React, { useEffect, useState } from "react";
import HeroSliders from "../../component/HeroSliders";
import "./home.css";
import SlideProduct from "../../component/slideProducts/slideProduct";
import LoadingSlideProduct from "../../component/slideProducts/LoadingSlideProduct";
import PageTransition from "../../component/PageTransition";
const categories = [
  "smartphones",
  "mobile-accessories",
  "laptops",
  "mens-watches",
  "sports-accessories",
  "sunglasses",
];
function Home() {
  const [products, setProducts] = useState({});
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // map هنا هترجع وعود Promises
        const results = await Promise.all(
          categories.map(async (category) => {
            const response = await fetch(
              `https://dummyjson.com/products/category/${category}`
            );
            const data = await response.json();
            return { [category]: data.products };
          })
        );
        const productData = Object.assign({}, ...results);
        setProducts(productData);
      } catch (error) {
        console.error("Error Fetching", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);
  console.log(products);

  return (
    <PageTransition>
      <div>
        <HeroSliders />

        {loading
          ? categories.map((category) => {
              return <LoadingSlideProduct key={category} />;
            })
          : categories.map((category) => {
              return (
                <SlideProduct
                  key={category}
                  title={category.replace("-", " ")}
                  data={products[category]}
                />
              );
            })}
      </div>
    </PageTransition>
  );
}

export default Home;
