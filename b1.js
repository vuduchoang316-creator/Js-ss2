let bookName=prompt("Nhập tên sách: ");
let authors=prompt("Nhập tắc giả: ");
let publish=+prompt("Năm xuất bản: ");
let year= new Date().getFullYear();


if(publish === year){
    console.log("Đây là sách mới!");
}else if( year-publish <= 5){
    console.log("sách khá mới ...");
}else{
    console.log("Sách đã cũ");
}

