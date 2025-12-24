import { useState } from "react";
import ServiceCard from "./ServiceCard";
import { useNavigate } from "react-router-dom";
import water from "./icons/water.png";
import icon2 from "./icons/icon2.png";
import icon3 from "./icons/icon3.png";
import icon4 from "./icons/icon4.png";
import icon5 from "./icons/icon5.png";
import icon6 from "./icons/icon6.png";
import icon7 from "./icons/icon7.png";
import icon8 from "./icons/icon8.png";


import { useLocation } from "react-router-dom";

export default function ServicePage() {
  const [selectedService, setSelectedService] = useState(null);
  const location = useLocation();
  const  customer  = location.state ;
  const navigate = useNavigate();

  const services = [
    { label: "Water Wash", icon: water, price: 5 },
     { label: "Sedan Body Wash", icon: icon8, price: 10 },
        { label: "SUV Body Wash", icon: icon6, price: 15 },
    { label: "Sedan Full Wash", icon: icon2, price: 20 },
    { label: "SUV Full Wash", icon: icon3, price: 25 },
    { label: "Sedan Full Wash with Wax", icon: icon5, price: 30 },
    { label: "SUV Full Wash with Wax", icon: icon4, price: 50 },
    
 
    { label: "Sedan Full wash Engine", icon: icon7, price: 50 },
   
  ];

  const handleSelect = () => {
    if (!selectedService) {
      alert("Please select a service first!");
      return;
    }
console.log(customer.name)
    navigate("/payment", {
      state: {

data:customer,
        service: selectedService.label,
        price: selectedService.price,
      },
    });
  };

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "50px auto",
        padding: "25px",
        borderRadius: "16px",
        backgroundColor: "#fff",
        boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
        Select Service
      </h2>

      {/* Selected Service Display */}
      {selectedService && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "25px",
            padding: "12px 20px",
            borderRadius: "12px",
          
            
            boxShadow: "0 4px 10px rgba(0,128,0,0.2)",
            fontWeight: "bold",
          }}
        >
          <img
            src={selectedService.icon}
            alt={selectedService.label}
            style={{ width: "50px", marginRight: "15px" }}
          />
          <div>
            {selectedService.label}{" "}
            {selectedService.price && `- ${selectedService.price}`}
          </div>
        </div>
      )}

      {/* Services Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: "20px",
          justifyItems: "center",
        }}
      >
        {services.map((item) => (
          <ServiceCard
            key={item.label}
            label={item.label}
            icon={item.icon}
            price={item.price}
            selected={selectedService === item}
            onClick={() => setSelectedService(item)}
            style={{ width: "100%", height: "180px" }}
          />
        ))}
      </div>

      {/* Proceed Button */}
      <button
        onClick={handleSelect}
        style={{
          marginTop: "35px",
          width: "100%",
          padding: "15px",
          fontSize: "16px",
          fontWeight: "bold",
          backgroundColor: "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          transition: "all 0.3s ease",
        }}
        onMouseOver={(e) => (e.target.style.backgroundColor = "#0069d9")}
        onMouseOut={(e) => (e.target.style.backgroundColor = "#007bff")}
      >
        Select & Proceed
      </button>
    </div>
  );
}
