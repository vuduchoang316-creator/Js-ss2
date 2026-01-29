let bookName = prompt("tên sách:");
let bookType = prompt("Loại sách:").trim().toLowerCase();
let bookStatus  = prompt("Tình trạng sách (có sẵn hay đã mượn):").trim().toLowerCase();


if(bookType === "truyện" || bookType === "văn học"){
    console.log("Sách này có thể đọc giải trí");
}else{
    if(bookStatus === "có sẵn"){
        console.log("Sách này có sẵn trong thư viện");
    }else{
        console.log("Sách này đã được mượn");
    }
}