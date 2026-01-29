let bookName = prompt("mời nhập tên sách:");
let borrowName = prompt("Mời nhập tên người mượn:");
let favorite = +prompt("Mức độ yêu thích(1-5):").trim();

if(favorite ===5 || favorite === 4){
    console.log("Đây là cuốn sách yêu thích của bạn, hãy đọc ngay!");
}else if(favorite === 3){
    console.log("Sách này khá ổn, có thể mượn");
}else{
    console.log("Sách này bạn có thể cân nhắc mượn lại sau");
    
}
