import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import PageTransition from "../component/PageTransition";
import LoadingSlideProduct from "../component/slideProducts/LoadingSlideProduct";
import Product from "../component/slideProducts/Product";

function SearchResults() {
  const query = new URLSearchParams(useLocation().search).get("query");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async function () {
      try {
        const res = await fetch(
          `https://dummyjson.com/products/search?q=${query}`
        );
        const data = await res.json();
        setResults(data.products || []);
      } catch (error) {
        console.error("Search Error :", error);
      } finally {
        setLoading(false);
      }
    };
    if (query) fetchResults();
  }, [query]);

  return (
    <PageTransition key={query}>
      <div className="categoryProducts">
        {loading ? (
          <LoadingSlideProduct key={query} />
        ) : results.length > 0 ? (
          <div className="container">
            <div className="top_slide">
              <h2>Results For : {query}</h2>
            </div>
            <div className="products">
              {results.map((item, index) => (
                <Product item={item} key={index} />
              ))}
            </div>
          </div>
        ) : (
          <div
            className="container"
            style={{
              display: "flex",
              justifyContent: "center",
            }}
          >
            <p
              style={{
                paddingTop: "80px",
                fontSize: "40px",
                fontWeight: "bolder",
              }}
            >
              No Results Found.
            </p>
          </div>
        )}
      </div>
    </PageTransition>
  );
}

export default SearchResults;
