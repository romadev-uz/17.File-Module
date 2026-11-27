//           FILE MODULE

//        Agar require() - ichida ./ ishlatsak bunda biz qo'llamoqchi bo'lgan package shu papka ichida joylashganini aytib o'tamiz aks holda u node_modules papka ichidan qidirishni boshlaydi
const calculate = require("./hisob.js");

const natija = calculate.kopaytirish(80, 20);
console.log("Natija", natija);
console.log("***********");

const natija2 = calculate.qoshish(80, 20);
console.log("Natija", natija2);
console.log("***********");

const natija3 = calculate.ayrish(80, 20);
console.log("Natija", natija3);
console.log("***********");

const natija4 = calculate.bolish(80, 20);
console.log("Natija", natija4);
console.log("***********");

///\\\

//          node.js qanday to'g'ridan-to'g'ri sintaksisini chiqarib beradi
console.log(require("module").wrapper);

//         arguments bu node.js ichidagi argumentlar va shu qatorda default papkalar joylashishini ko'rsatadi va bu joylashishdan biz ishlatmoqchi bo'lgan package qidiradi
console.log(arguments);

//        Package o'rnatishni 3xil type bor
//      1-Global - butun kompyuter ichiga o'rnatadi va barcha papkalar ichida ishlaydi  kalit so'z:  --global
//      2-DevDependency - bu developing jarayonida ishlaydi va production jarayonida ishlamaydi dasturchilar uchun qulay usul    kalit so'z: -dev
//      3-Saved - bunda o'rnatilayotgan packagelar node_modules va package.json ichiga o'rnaydi agar birortasida o'chib ketsa ikkinchisida ishlayveradi

/////\\\\\
/////\\\\\
/////\\\\\
/////\\\\\
/////\\\\\
/////\\\\\

const Account = require("./account.js");
Account.tellMeAboutClass();
Account.tellMeTime();
console.log("************");
console.log("************");

const myAccount = new Account("Rafael", 100000, 894445739489);
myAccount.giveMeDetails();
console.log("************");
console.log("************");

myAccount.makeDeposit(50000);
console.log("************");
console.log("************");

//       dacha 200000 usd
myAccount.withdrawMoney(200000);
console.log("************");
console.log("************");

//       3 xonali kvartira 60000 usd
myAccount.withdrawMoney(60000);
myAccount.makeDeposit(30000);
console.log("************");
console.log("************");

myAccount.tellMeBalance();

//      static propertylari faqat shu class nomi yordamida chaqirib olinadi va shu class ichida ishlaydi holos
//      private propertylar faqat shu class ichida yashaydi va ularni faqat method orqali chaqirib olsa bo'ladi lekin qiymat o'zgartirib bo'lmaydi
//      protected propertylar ham shu class ichida yashaydi va meros bo'lib o'tmaydi va ularni ham method orqali chaqiriladi lekin protected propertyni tashqi tomondan o'zgartirsa bo'ladi
