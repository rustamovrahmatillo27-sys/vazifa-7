// vazifa-1

// let ism1 = "Abdulloh Buxoriy";
// let count = 0;
// let ism = ism1.toLowerCase();

// for (let i = 0; i < ism.length; i++){
//     if(ism[i].includes('a') || ism[i].includes('i') || ism[i].includes('e') || ism[i].includes('o') || ism[i].includes('u') )
//     count++;
// }

// console.log(count);

// -----------------------------------------------------------------------------------

// vazifa-2

// let text = "Dasturlash kelajak kasbi";
// let unlilar = "aeiou";
// let count = 0;

// for (let i = 0; i < text.length; i++) {
//     let b = text[i].toLowerCase();
//     if (b !== " " && !unlilar.includes(b)) {
//         count++;
//     }
// }
// console.log(count);

// -------------------------------------------------------------------------------------

// vazifa-3

// let text = "  salom dunyo  ";
// let text1 = text.trim();
// let new_text = text1.toUpperCase();

// console.log(new_text);

// --------------------------------------------------------------------------------------

// vazifa-4

// let text = "JavaScript dasturlash tili";
// let count = 0;

// for (let i = 0; i < text.length; i++){
//     if(text.charAt(i).includes('a')){
//         count++
//     }
// }

// console.log(count);

// ----------------------------------------------------------------------------------------

// vazifa-5

// let manzil = "https://najottalim.uz";

// if (manzil.startsWith("https://") && manzil.endsWith(".uz")){
//     console.log("Xavfsiz uz sayt");
// } else {
//     console.log("Boshqa manzil");
// }

// ---------------------------------------------------------------------------------

// vazifa-6

// let text = "Men Python organaman";

// let text1  = text.replace("Python", "JavaScript");
// console.log(text1);
// console.log(text1.slice(4, 14));

// --------------------------------------------------------------------------------------------

// vazifa-7

// let text = "Full Stack";

// for (let i = 0; i < text.length; i++){
//     console.log(i, ':', text[i]);
// }

// ---------------------------------------------------------------------------------------------

// vazifa-8

// let text = "assalom alaykum ustoz";

// console.log(text.indexOf('a'));
// console.log(text.lastIndexOf('a'));

// let natija = text.indexOf('a') + text.lastIndexOf('a');

// console.log("Yigindi " + natija);

// -------------------------------------------------------------------------------------------------

// vazifa-9

// let text = "Ha! ";
// console.log(text.repeat(3).concat("Ketdik!"));

// ------------------------------------------------------------------------------------------------

// vazifa-10

// let text = "Salom bolalar";
// let text1 = "";
// let a = 0;

// for ( let i = 0; i < text.length; i++){
//     if (text[i] !== " "){
//         text1 += text[i];
//         a++;
//     }
// }

// console.log(text1);

// --------------------------------------------------------------------------------------------------

// vazifa-11

// let kirishRuxsati = false;

// let a = kirishRuxsati.toString();

// if (a.length < 5){
//     console.log(true);
// } else {
//     console.log(false);
// }

// -------------------------------------------------------------------------------------------------------

// vazifa-12

// let text = "JavaScript";
// let teskari = ""

// for (let i = text.length - 1; i >= 0; i--){
//      teskari += text[i]
// }

// console.log(teskari);

// --------------------------------------------------------------------------------------------------------

// vazifa-13

// let tel = "+998901234567";

// if (tel.startsWith("+998") && tel.length === 13) {
//   console.log("O‘zbekiston raqami");
// } else {
//   console.log("Noto‘g‘ri format");
// }

// ----------------------------------------------------------------------------------------------------------

// vazifa-14

// let email = " AliValiyev@Gmail.Com "; 
// let email1= email.trim();
// let new_email = email1.toLowerCase();

// console.log(new_email.includes("@"));

// ---------------------------------------------------------------------------------------------------------

// vazifa-15

// let text = "Bu juda yomon kun bo‘ldi";

// if (text.includes("yomon")){
//     let nw_text = text.replace("yomon", "*****");
//     console.log(nw_text);
// }

// ----------------------------------------------------------------------------------------------------------

// vazifa-16

// let text = "Kompyuter";

// for (let i = 0 ; i < text.length; i++){
//     if (i % 2 == 0){
//         console.log(i + ': ' + text[i]);
        
//     }
// }

// -----------------------------------------------------------------------------------------------------------

// vazifa-17

// let text = "Mening yoshim 18 da, 2008-yilda tug‘ilganman";
// let raqam = "0123456789";
// let count = 0;


// for (let i = 0; i < text.length; i++){
//     if (raqam.includes(text[i])){
//         count++;
//     }
// }

// console.log(count);

// -------------------------------------------------------------------------------------------------------------

// vazifa-18

// let karta = "8600123456789012";

// let oxirgi = karta.slice(-4);
// let natija = "*".repeat(12) + oxirgi;

// console.log(natija);

// ----------------------------------------------------------------------------------------------------------

// vazifa-19

// let text = "  Bugun havo juda ham chiroyli  ";
// let text1 = text.trim(); 
// let bosh = 0;

// for (let i = 0; i < text1.length; i++) {
//     if (text1[i] === " ") {
//         bosh++;
//     }
// }

// console.log(bosh + 1); 

// ------------------------------------------------------------------------------------------------------------

// vazifa-20

let toliqIsm = "Alisher Navoiy";

let A = toliqIsm.charAt(0);
let joy = toliqIsm.indexOf(" ");
let B = toliqIsm.charAt(joy + 1);

console.log(A + "." + B + "."); 