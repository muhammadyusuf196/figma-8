// let eni = "50";
// let boyi = "50";

// if (eni === "200" || boyi === "100") {
//   console.log("to'g'ri to'rtburchak");
// } else if (eni === "50" || boyi === "50") {
//   console.log("kvadrat");
// } else {
//   console.log("tort burchak emas");
// }

//  1 misol

// let n = 4;

// if (n === 4) {
//   console.log("Kabisa yili");
// } else {
//   console.log("kabisa yili emas");
// }

// let fasl = "mart, aprel, may";

// if (fasl === "mart, aprel, may") {
//   console.log("bahor");
// } else if (fasl === "iyun, iyul, avgust") {
//   console.log("yoz");
// } else if (fasl === "sentyaber, oktyaber, noyabr") {
//   console.log("Kuz");
// } else if (fasl === "dekabr, yanvar, fevral") {
//   console.log("qish");
// } else {
//   console.log("bunday fasl mavjud emas");
// }

// let n = 90;

// if (n > 60) {
//   console.log("jarima");
// } else {
//   console.log("jarima yoq");
// }

// let n = 50;

// if (n >= 50 || n >= 70) {
//   console.log("imtihondan o'tdi");
// } else {
//   console.log("o'tolmadi");
// }

// let n = "@";

// if (n === "@") {
//   console.log("@ bor");
// } else {
//   console.log("@ yoq");
// }

// let n = 19;

// if (n < 12) {
//   console.log("cartoon");
// } else if (n < 16) {
//   console.log("adventure");
// } else if (n > 18) {
//   console.log("drama");
// } else {
//   console.log("hohlagan narseni ko'r");
// }

// let n = 2;

// if (n > 0) {
//   console.log("bosh");
// } else {
//   console.log("not emty");
// }

// switch boshlandi

// let n = "taxi"
// switch (n) {
//     case "taxi":
//         console.log("5 ming som");

//         break;
//       case "bus":
//         console.log("3 ming som");
//         break;
//         case "train":
//             console.log("15 mig som");
//             break;
//     default:
//         console.log("bunday narx yoq");

//         break;
// }

// let eng = "beginner"
// switch (eng) {
//     case "beginner":
//         console.log("siz 60 bal bilan biginner oldingiz");

//         break;
//    case "midle":
//         console.log("siz 100 bal bilan midle oldingiz");

//         break;
//           case "senior":
//         console.log("siz 150 bal bilan senior oldingiz");

//         break;
//     default:
//         console.log("siz ota olmadibgiz");

//         break;
// }

window.addEventListener("load", () => {
  const loading = document.getElementById("loading");
  const content = document.getElementById("content");

  loading.style.opacity = "0";

  setTimeout(() => {
    loading.style.display = "none";
    content.style.opacity = "7";
    content.style.transform = "translateY(20)";
  }, 500);
});


