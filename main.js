// Задание 1
let text = "шла Саша по шоссе и кусала сушку";
let targetLetter = "а";
let totalA = 0;
for(const i of text){
    if(i == targetLetter){
        totalA++
    };
};
console.log('Количество букв "а" в тексте -', totalA);

// Задание 2
let words = ['яйцо', 'желудь', 'система'];
let vowels = ['а', 'я', 'е', 'ё', 'о', 'у', 'и', 'ы', 'э', 'ю'];
for(const wordsItem of words){
    if(wordsItem.length > 5){
        console.log(wordsItem);
        let vowelsInWords = [];
        for(const letters of wordsItem){
            if(vowels.includes(letters)){
                vowelsInWords.push(letters);
            }
        }
        console.log("Слово", wordsItem, `содержит - ${vowelsInWords}`)
    };
};



// Задание 3
const cart = {
    bread: 2,
    milk: 4,
    tomato: 4,
    water: 1,
};

const list = {
    bread: 6,
    milk: 6,
    tomato: 4,
    water: 6,
};

for(const items in cart){
    const valueCart = cart[items];
    const valueList = list[items];
    const difference = valueList - valueCart;
       if(difference > 0){
           console.log(`Купить еще ${difference}`, items)
       }
}
   

// Задание 4
let i ="#";
do{
    console.log(i);
    i += "#";
}while(i.length <= 5);

// Дополнительно
const arr = [1, [2], [3, [4]], [5, [6, [7]]]];
const result = arr.flat(Infinity);
console.log(result);