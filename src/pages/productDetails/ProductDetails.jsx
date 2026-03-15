import React, { useEffect, useState } from "react";
import { BsCart4 } from "react-icons/bs";
import SlideProduct from "../../component/slideProducts/slideProduct";
import { useParams } from "react-router-dom";
import "./productDetails.css";
import LoadingProductDetails from "./LoadingProductDetails";
import LoadingSlideProduct from "../../component/slideProducts/LoadingSlideProduct";
import ProductImages from "./ProductImages";
import ProductInfo from "./ProductInfo";
import PageTransition from "../../component/PageTransition";

function ProductDetails() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loadingRelatedProducts, setLoadingRelatedProducts] = useState(true);

  const { id } = useParams();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await res.json();
        setProduct(data);
        setLoading(false);
      } catch (error) {
        console.log(error);
      }
    };
    fetchProduct();
  }, [id]);
  useEffect(() => {
    if (!product) return;
    fetch(`https://dummyjson.com/products/category/${product.category}`)
      .then((res) => res.json())
      .then((data) => setRelatedProducts(data.products))
      .catch((error) => console.error(error))
      .finally(() => setLoadingRelatedProducts(false));
  }, [product?.category]);

  if (loading) return <LoadingProductDetails />;
  if (!product) return <p> the Product {product.title} is Not found</p>;

  return (
    <PageTransition key={id}>
      <div>
        {loading ? (
          <LoadingSlideProduct />
        ) : (
          <div className="items_Details">
            <div className="container">
              <ProductImages product={product} />
              <ProductInfo product={product} />
            </div>
          </div>
        )}

        {loadingRelatedProducts ? (
          <LoadingSlideProduct />
        ) : (
          <SlideProduct
            key={product.category}
            title={product.category.replace("-", " ")}
            data={relatedProducts}
          />
        )}
      </div>
    </PageTransition>
  );
}

export default ProductDetails;
