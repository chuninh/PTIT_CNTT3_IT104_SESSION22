import Dropdown from "react-bootstrap/Dropdown";

export default function PTIT_CNTT3_IT04_SS22_EX3() {
  return (
    <Dropdown>
      <Dropdown.Toggle variant="light" id="dropdown-basic">
        Nguyễn Văn Nam
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item href="">Cài đặt</Dropdown.Item>
        <Dropdown.Item href="">Đổi mật khẩu</Dropdown.Item>
        <Dropdown.Item href="">Đăng xuất</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
}
