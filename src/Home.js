import React from "react";
import "./App.css";

const Home = () => {
  return (
    <div>
      {/* Main Section */}
      <div
        className="container-fluid mt-5 pt-5 min-vh-100"
        style={{ background: "rgb(0, 0, 0)" }}
      >
        <div className="row align-items-center min-vh-100 justify-content-around">
          {/* Text Content */}
          <div className="col-md-6">
            <div className="px-5">
              <h1 className="fw-bold mb-3 text-white display-5">
                Our Own Chocolate Mining
              </h1>
              <p className="mb-5 text-white" style={{ fontSize: "20px" }}>
                Chocolate, food product made from cocoa beans, consumed as
                candy and used to make beverages and to flavour or coat
                various confections and bakery products. Rich in carbohydrates,
                it has several health benefits and is an excellent source of
                quick energy. It also contains minute amounts of the stimulating
                alkaloids caffeine and theobromine, which is highly toxic to
                dogs.
              </p>
              <button
                className="More-info"
                data-bs-toggle="modal"
                data-bs-target="#exampleModal"
              >
                More Info
              </button>
            </div>
          </div>

          
          <div className="col-md-5 text-center">
            <img
              src="/Image/newone.jpg"
              alt="Home"
              className="img-fluid rounded shadow"
            />
          </div>
        </div>
      </div>

    
      <div
        className="modal fade"
        id="exampleModal"
        tabIndex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content" style={{background:"#f6f6f69e"}}>
            <div className="modal-header d-flex justify-content-center  border-0">
              <h5 className="modal-title " id="exampleModalLabel">
                Indulge in the Taste Of Chocolate
              </h5>
             
            </div>
            <div className="modal-body" style={{textAlign:"justify"}}>
              There’s something magical about chocolate. It’s more than just a sweet treat — it’s an emotion, a memory, and a celebration wrapped in rich cocoa. At Holvin Foods India, we believe every bite should be an experience. Whether you’re savoring it alone, sharing it with loved ones, or gifting it on a special occasion, our range of chocolates is crafted to delight.
In this guide, we’ll walk you through some of our finest creations, from creamy truffles to nut-filled delights, each crafted to perfection
            </div>
            <div className="modal-footer  border-0">
              <button
                type="button"
                className="btn  modal-cls-btn"
                data-bs-dismiss="modal"
              >
                X
              </button>
           
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
