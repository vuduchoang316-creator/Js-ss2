let UserName=prompt("nhap ten:");
let role=prompt("Vai tro  admin, student, guest: ");
let balance=+prompt("So du: ");
let Cardstatus=prompt("trang thai the true nếu đang hoạt động, hoặc để rỗng/nhập khác để coi như bị khóa: ");
let over_date=+prompt("so ngay qua han: ");
let messageRole="";
let resultBorrowmessage="";
let toltalMoney=0;
let overDate = "";
//dinh nghia cacs hang
const ADMIN="admin";
const STUDENT="student";
const GUEST="guest";
switch (role) {
    case ADMIN:
        console.log("Chào Admin, bạn có toàn quyền hệ thống");
        messageRole="Chào Admin, bạn có toàn quyền hệ thống";
        break;
    case STUDENT:
        console.log("Chào sinh viên, bạn có thể mượn sách");
        messageRole="Chào sinh viên, bạn có thể mượn sách";
        break;
    case GUEST:
        console.log("Chào khách, bạn chỉ có thể đọc tại chỗ");
        messageRole="Chào khách, bạn chỉ có thể đọc tại chỗ";
        break;

    default:
        console.log("Lỗi: Vai trò không hợp lệ!")
        messageRole="Lỗi: Vai trò không hợp lệ!"
        break;
}

// Kiểm tra điều kiện mượn sách:
// Người dùng CHỈ ĐƯỢC PHÉP mượn sách khi thỏa mãn các điều kiện sau:
// - Tên người dùng không được để trống (Gợi ý: Kiểm tra Truthy/Falsy).
// - Vai trò phải là "student" HOẶC "admin".
// - Số dư tài khoản phải lớn hơn 0 VÀ Trạng thái thẻ phải là true (Hoạt động).
// Nếu đủ điều kiện: In ra "ĐƯỢC PHÉP MƯỢN SÁCH".
// Nếu không đủ điều kiện: In ra "YÊU CẦU BỊ TỪ CHỐI" và ghi rõ lý do (nếu có thể).

if(UserName && (role==ADMIN || role ==STUDENT) && balance >0 && Cardstatus==="true"){
    console.log("ĐƯỢC PHÉP MƯỢN SÁCH");
    resultBorrowmessage="ĐƯỢC PHÉP MƯỢN SÁCH";
}else{
    if(!UserName){
        console.log("YÊU CẦU BỊ TỪ CHỐI. Lý do : tên người dùng để trống!");
        resultBorrowmessage="YÊU CẦU BỊ TỪ CHỐI. Lý do : tên người dùng để trống!";
    }else if(!(role==ADMIN || role ==STUDENT)){
        console.log("YÊU CẦU BỊ TỪ CHỐI. Lý do: Vai trò không phải admin và students");
        resultBorrowmessage="YÊU CẦU BỊ TỪ CHỐI. Lý do: Vai trò không phải admin và students";
    }else if(balance <= 0){
        console.log("YÊU CẦU BỊ TỪ CHỐI .Lý do: số dư không đủ");
        resultBorrowmessage="YÊU CẦU BỊ TỪ CHỐI .Lý do: số dư không đủ";
}
}
// Tính phí phạt trả muộn dựa vào số ngày quá hạn:
// - Nếu số ngày <= 0: Không phạt. In ra "Cảm ơn bạn đã trả đúng hạn".
// - Nếu số ngày từ 1 đến 5 ngày: Phạt 5.000đ/ngày.
// - Nếu số ngày từ 6 đến 10 ngày: Phạt 10.000đ/ngày.
// - Nếu số ngày > 10 ngày: Phạt 200.000đ (cố định) và in thêm cảnh báo "TÀI KHOẢN BỊ KHÓA".

if(over_date <= 0){
    console.log("Cảm ơn bạn đã trả đúng hạn");  
    overDate="Trả sách đúng hạn";
}else if(over_date >=1 && over_date<=5){
   console.log("Tiền phạt :", over_date*5000);
   overDate=`Trả sách quá hạn ${over_date} ngày`;
    toltalMoney=over_date*5000;
}else if(over_date>=6 && over_date<=10){
    console.log("Tiền phạt :",over_date*10000);
    overDate=`Trả sách quá hạn ${over_date} ngày`;
    toltalMoney=over_date*10000;
}else{
    console.log("Tiền phạt : 200000 TÀI KHOẢN BỊ KHOÁ TẠM THỜI" );
    overDate=`Trả sách quá hạn ${over_date} ngày`;
    toltalMoney=200000;
}

console.log(`
        	--- HỆ THỐNG MƯỢN TRẢ ---

                    Người dùng: ${UserName}
                    Quyền hạn: ${messageRole}
                    Kết quả mượn: ${resultBorrowmessage}
                    Tình trạng trả sách: ${overDate}
                    Tiền phạt: ${toltalMoney}
    `)
