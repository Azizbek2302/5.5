// Faqat JS: prompt orqali ism, ID va parol so'rash
let ism = prompt("Ismingizni kiriting:");
let spaceId = prompt("Space ID ni kiriting:");
let spaceParol = prompt("Space parolingizni kiriting:");

// Trim qilib ortiqcha bo‘sh joylarni olib tashlaymiz
ism = ism.trim();
spaceId = spaceId.trim();
spaceParol = spaceParol.trim();

// Konsolda to‘g‘ridan-to‘g‘ri chiqarish
console.log("Ism:", ism);
console.log("ID:", spaceId);
console.log("Parol:", spaceParol);
