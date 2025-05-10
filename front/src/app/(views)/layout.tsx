import Navbar from "../components/NavBar";
import Footer from "../components/Footer";
import React, { FC } from "react";

interface LayoutViewsProps {
  children: React.ReactNode;
}

const LayoutViews: FC<LayoutViewsProps> = ({ children }) => {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
};

export default LayoutViews;
