import React from "react";

function LoadingProductDetails() {
  return (
    <div className="loading_items">
      <div className="items_Details">
        <div className="container">
          <div className="item_img skelton"></div>

          <div className="details_item">
            <h5 className="loading_textDetailsItem skelton"></h5>
            <h5 className="loading_textDetailsItem skelton"></h5>
            <h5 className="loading_textDetailsItem skelton"></h5>
            <h5 className="loading_textDetailsItem skelton"></h5>
            <h5 className="loading_textDetailsItem skelton"></h5>
            <h5 className="loading_textDetailsItem skelton"></h5>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoadingProductDetails;
