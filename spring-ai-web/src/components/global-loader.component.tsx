import React, { useEffect, useState } from "react";
import { Spinner } from "react-bootstrap";
import { subscribeLoader } from "../utilities/api";

const GlobalLoader: React.FC = () => {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    subscribeLoader(setLoading);
  }, []);

  if (!loading) return null;

  return (
    <div style={overlayStyle}>
      <Spinner animation="border" variant="primary" />
    </div>
  );
};

const overlayStyle: React.CSSProperties = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(255,255,255,0.6)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 9999,
};

export default GlobalLoader;