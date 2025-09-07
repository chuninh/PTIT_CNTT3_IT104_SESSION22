import Alert from "react-bootstrap/Alert";

export default function PTIT_CNTT3_IT04_SS22_EX5() {
  return (
    <div style={{ width: "400px", margin: "20px auto" }}>
      <Alert variant="success" dismissible>
        Thêm tài khoản thành công.
      </Alert>

      <Alert variant="danger" dismissible>
        Thêm mới tài khoản thất bại.
      </Alert>

      <Alert variant="warning" dismissible>
        Tên không được để trống.
      </Alert>
    </div>
  );
}
