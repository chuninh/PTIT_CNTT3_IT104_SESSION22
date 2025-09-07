import Spinner from "react-bootstrap/Spinner";

export default function PTIT_CNTT3_IT04_SS22_EX6() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px", alignItems: "center", marginTop: "50px" }}>
      <Spinner animation="border" style={{ color: "blue" }} />
      <Spinner animation="border" style={{ color: "gray" }} />
      <Spinner animation="border" style={{ color: "green" }} />
    </div>
  );
}
