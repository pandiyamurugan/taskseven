import React from "react";

const Content = () => {
  return (
    <div>
       <div className="container-fluid  py-5 min-vh-50 " style={{background:"rgb(0, 0, 0)"}} >
      <div className="row align-items-center min-vh-50 justify-content-around">
        
      
        <div className="col-md-9 mx-auto text-center py-4 " style={{background:"rgb(113 54 0 / 72%)",borderRadius:"15px"}}>
            <div className="row d-flex justify-content-center align-items-center">
                <div className="col-lg-6" style={{position:"relative",left:"-50px",}}>
                <div>
                   <div>
                    <img
             src="/Image/delecious.jpg"
            alt="Home"
            className="img-fluid rounded shadow"
          />
                   </div>
                </div>
                </div>
                <div className="col-lg-6">
                <div>
                      <div className="px-2 py-5">
           <h1 className="fw-bold mb-3 text-white display-5">About Us</h1>
          <p className="mb-5 mt-5 text-white" style={{fontSize:"20px"}}>At Bitechoco, chocolate is not just a treat—it’s an experience. Founded with a passion for quality and creativity, we craft chocolates that delight the senses and bring moments of joy to every bite.



We believe in sustainable and ethical sourcing, supporting cocoa farmers and ensuring our products are made responsibly. At [Your Company Name], </p>
          {/* <button className="More-info" >More Info</button> */}
            </div>
                </div>
                </div>
            </div>
          
        </div>
      </div>
    </div>
    </div>
  );
};

export default Content;
