import Navbar from "../components/NavBar";
import Footer from "../components/Footer";
import Background from "./background";
import React, { FC } from "react";

interface LayoutViewsProps {
  children: React.ReactNode;
}

const LayoutViews: FC<LayoutViewsProps> = ({ children }) => {
  return (
    <>
      <div className="relative">
        <Background />
        <div className="relative z-10">
          <Navbar />
          {children}
          <Footer />
        </div>
      </div>
    </>
  );
};

export default LayoutViews;
