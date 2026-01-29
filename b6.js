let bookName   =prompt("Tên sách:");
let bookStatus =prompt("Tình trạng sách (có sẵn , không có sẵn , đã mượn):").trim().toLowerCase()  ;
let userName=prompt("Tên người mượn:");
let borowDay=+prompt("Số ngày mượn:");
let isCard=prompt("Thẻ thư viện (có / không):").trim().toLowerCase();


// Nếu sách có sẵn và người mượn đã có thẻ thư viện, in ra "Chúc mừng, bạn có thể mượn sách này".
// Nếu sách đã mượn và số ngày mượn ít hơn 30, kiểm tra xem người mượn có thẻ thư viện hay không:
// Nếu có thẻ, in ra "Sách đang được mượn, vui lòng đợi đến khi trả lại".
// Nếu không có thẻ, in ra "Bạn không thể mượn sách nếu không có thẻ thư viện".
// Nếu sách không có sẵn, in ra "Sách này hiện tại không có sẵn trong thư viện, bạn có thể đăng ký mượn sau".
// Nếu người mượn nhập sai thông tin (như tình trạng sách không hợp lệ), in ra thông báo lỗi "Thông tin không hợp lệ, vui lòng nhập lại"

if(bookStatus === "có sẵn" && isCard ==="có"){
    console.log( "Chúc mừng, bạn có thể mượn sách này");
} else if(bookStatus === "đã mượn" && borowDay < 30){
    if(isCard === "có"){
        console.log("Sách đang được mượn, vui lòng đợi đến khi trả lại");
    }else{
        console.log("Bạn không thể mượn sách nếu không có thẻ thư viện");
    }
}else if(bookStatus === "Không có sẵn"){
    console.log("Sách này hiện tại không có sẵn trong thư viện, bạn có thể đăng ký mượn sau");
}else{
    console.log("Thông tin không hợp lệ, vui lòng nhập lại");
    
}
