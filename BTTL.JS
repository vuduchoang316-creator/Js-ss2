// Sự khác nhau giữa toán tử so sánh == bvaf ===
//Toán tử == chỉ so snahs về mặt giá trị không quan tâm kiểu dữ liệu
// toán tử === so sánh cả về mặt giá trị và kiểu dữ liệu
const variable_1=10;//number

const variable_2="10";//string

console.log("Khi so sánh với ==:", variable_1==variable_2);

console.log("khi so sánh với ===:", variable_1===variable_2);

console.log("khi kiểm tra vs !=", variable_1!=variable_2);

console.log("Khi kiểm tra với !==", variable_1!==variable_2);

// câu điều kiện 
//1.nếu có một điều kiện 

const myAge = 18;

if(myAge >= 18){
    console.log("Đủ tuổi lái xe");
}

//2.Nếu có 2 điều kiện
if(myAge >= 18){
    console.log("Đủ tuổi lái xe");
}else{
    console.log("Chưa đủ tuổi lái xe");
}

//Trên 2 điều kiện 
// if(){
    
// } esle if(){
 
// }else{

// }

// Khi nào nên dùng if - else if - else: khi điều kiện "nằm trong khoảng"

//câu lệnh switch -  case : Dùng toán tử so sánh ===

const day=2;
switch (day) {
    case 1:
        console.log("Thứ 2");
        break;
    case 2:
        console.log("Thứ 3");
        break;
    case 3:
        console.log("Thứ 4");
        break;
    case 4:
        console.log("Thứ 5");
        break;
    case 5:
        console.log("Thứ 6");
        break;
    case 6:
        console.log("Thứ 7");
        break;
    case 7:
        console.log("Chủ nhật");
        break;

    default:
        break;
}