import React from "react";

const Content = () => {
  return (
    <div>
       <div className="container-fluid  py-5 min-vh-75" style={{background:"rgb(0, 0, 0)"}} >
      <div className="row align-items-center min-vh-75 justify-content-around">
        
        <div className="col-md-5 text-center ">
          <img
             src="/Image/chocolate.jpg"
            alt="Home"
            className="img-fluid rounded shadow"
          />
        </div>
        <div className="col-md-6">
            <div className="px-5">
           <h1 className="fw-bold mb-3 text-white display-5">History of chocolate</h1>
          <p className="mb-5 text-white" style={{fontSize:"20px"}}>The cacao tree was cultivated more than 3,000 years ago by the Maya, Toltec, and Aztec peoples, who prepared a beverage from its fruit, the cocoa bean (sometimes using it as a ceremonial drink) and also used the bean as a currency. The Maya considered chocolate to be the food of the gods, held the cacao tree to be sacred, and even buried dignitaries with bowls of the substance (along with other items deemed useful in the afterlife). In fact, the identification of the (Olmec-originated) word ka-ka-w (“cacao”) inscribed on those containers was key to deciphering the Maya’s phonetic manner of writing..</p>
           <button
                className="More-info"
                data-bs-toggle="modal"
                data-bs-target="#exampleModal2"
              >
                More Info
              </button>
            </div>
        </div>
      </div>
         <div
        className="modal fade"
        id="exampleModal2"
        tabIndex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content" style={{background:"#f6f6f69e"}}>
            <div className="modal-header d-flex justify-content-center  border-0">
              <h5 className="modal-title " id="exampleModalLabel">
                History Of Tasty Chocolate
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
    </div>
  );
};

export default Content;
