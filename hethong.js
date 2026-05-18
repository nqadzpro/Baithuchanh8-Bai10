function checkLogin(inputPassword, storedPassword, userRole) {
    if (
        typeof inputPassword !== "string" ||
        typeof storedPassword !== "string" ||
        typeof userRole !== "string"
    ) {
        return "Dữ liệu không hợp lệ";
    }
    if (
        inputPassword.trim() === "" ||
        storedPassword.trim() === ""
    ) {
        return "Mật khẩu không được để trống";
    }
    return inputPassword !== storedPassword 
        ? "Mật khẩu sai"
        : inputPassword === storedPassword && userRole === "admin"
        ? "Đăng nhập thành công! Chào mừng quản trị viên"
        : inputPassword === storedPassword && userRole === "editor"
        ? "Đăng nhập thành công! Chào mừng biên tập viên"
        : "Đăng nhập thành công! Chào mừng thành viên";
}
console.log(checkLogin(0, "0", "admin"));
console.log(checkLogin(false, 0, "admin"));
console.log(checkLogin(null, undefined, "admin"));
console.log(checkLogin("", "", "admin"));
console.log(checkLogin("123", "123", ""));
console.log(checkLogin({}, {}, "admin"));
console.log(checkLogin(
    "a".repeat(1000000),
    "a".repeat(1000000),
    "admin"));
console.log(checkLogin("ｍａｔｋｈａｕ", "matkhau", "admin"));
console.log(checkLogin("' OR 1=1 --", "' OR 1=1 --", "admin"));
console.log(checkLogin(NaN, NaN, "admin"));
console.log(checkLogin(Infinity, Infinity, "admin"));
console.log(checkLogin(true, true, "admin"));