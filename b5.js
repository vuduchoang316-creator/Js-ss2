let bookName=prompt("Nhập tên sách:");
let bookStatus=prompt("Tình trạng sách:").trim().toLowerCase();
let publish = +prompt("Năm xuất bản:");

let year = new Date().getFullYear();

if( bookStatus === "có sẵn"  && year - publish <=5){
    console.log("Sách này mới và có sẵn để mượn");
}else if(bookStatus === "có sẵn"  && year - publish >5){
    console.log("Sách này có sẵn nhưng đã lâu năm");
}else if (bookStatus === "đã mượn" && year - publish <=10 ){
    console.log("Sách này đã mượn nhưng khá mới, có thể mượn lại sau");
}else if(bookStatus === "đã mượn" && year - publish >10){
    console.log("Sách này đã mượn nhưng đã lâu năm");
}
