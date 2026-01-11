import "./InfoBar.css";
import { FaMapMarkerAlt, FaDollarSign, FaLeaf, FaRocket } from "react-icons/fa";

const InfoBar = () => {
  return (
    <section className="info-bar">
      <div className="info-item">
        <FaMapMarkerAlt className="info-icon" />
        <h4>50+ Destinations</h4>
      </div>
      <div className="info-item">
        <FaDollarSign className="info-icon" />
        <h4>Best Price Guarantee</h4>
      </div>
      <div className="info-item">
        <FaLeaf className="info-icon" />
        <h4>Eco Friendly Tourism</h4>
      </div>
      <div className="info-item">
        <FaRocket className="info-icon" />
        <h4>Fast Booking</h4>
      </div>
    </section>
  );
};

export default InfoBar;
