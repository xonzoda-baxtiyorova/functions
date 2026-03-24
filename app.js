//Functions

//JSda funksiyalar function kalit so'zi bilan e'lon qilinadi
//Funksiyalar parametr qabul qilishi mumkin
//parametr - kiruvchi ma'lumot 
//return - funksiya qaytarishi kerak bo'lgan yakuniy natija
//argument - parametrga berilgan qiymat

//Funkisiya e'lon qilish

function nameOfFn(a) {
    return a *2

}

//Funksiyani chiqarish
// console.log(nameOfFn(10));

// function nameLength(name) {
//     return name.length
// }

// console.log(nameLength('Aziza'));
// console.log(nameLength('Xonzoda'));
// console.log(nameLength('Sevinch'));   

let arr = [1, 2, "3", "4", 5]

function sumMix(x){
    let result =0

    for(el of x){
        result = result + Number(el)
    }
    return result;
}

console.log(sumMix(arr));


