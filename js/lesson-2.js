//  Task 1  //


// Створіть масив styles з елементами 'jazz' і 'blues'
// Додайте до кінця масиву елемент 'rock-n-roll' за допомогою відповідного методу масивів
// Знайдіть елемент 'blues' у масиві та замініть його на 'classic', використовуючи JavaScript-код

// Напишіть функцію logItems(array), яка приймає масив як аргумент
// і виводить у консоль кожен його елемент у форматі:
// "<номер елемента> - <значення елемента>".
// Використайте цикл for для перебору елементів масиву.
// Нумерація елементів повинна починатися з 1 (а не з 0).

//   const styles = ['jazz', 'blues'];
//       styles.push('rock-n-roll');
//   const index = styles.indexOf('blues');
//   if (index !== -1) {
//     styles[index] = 'classic';
// }
// function logItems(array) {
//     for (let i = 0; i < array.length; i++) {
//         console.log(`${[i+1]} - ${array[i]}`);
//     }
//     }
    
// logItems(styles);




//   Task 2  //


// Напишіть функцію checkLogin(array), яка:
// Приймає масив логінів як аргумент.
// Запитує ім'я користувача через prompt.
// Перевіряє, чи є введене ім'я у переданому масиві.
// Якщо ім'я є в масиві – виводить повідомлення через alert: "Welcome, <name>!"
// Якщо ім'я відсутнє – виводить повідомлення: "User not found".
// const logins = ["Peter", "John", "Igor", "Sasha"];


//  Option 1 //

// const logins = ["Peter", "John", "Igor", "Sasha"];
   
// function checkLogin(array) {
//     const username = prompt('Enter login');
     // array.includes(username)
    //     ? alert(`Welcome, ${username}!`)
//     : alert('User not found')
    
//  Option 2 //


// const logins = ["Peter", "John", "Igor", "Sasha"];

// function checkLogin(array) {
//     const username = prompt('Enter login');

//     for (const el of array) {
//         if (el === username) {
//             alert(`Welcome, ${username}!`);
//             return;
//         }
//     }
//     alert('User not found');
//     }
// checkLogin(logins);


//  Option 3 // full correct
    
// const logins = ["Peter", "John", "Igor", "Sasha"];

// function checkLogin(array) {
//     const username = prompt('Enter login');
//      const matchedUser = array.find(item => item.toLowerCase() === username.toLocaleLowerCase());
    
//         if (matchedUser) {
//             alert(`Welcome, ${matchedUser}!`);
//         } else {
//             alert('User not found');
//         }
// }
 
// checkLogin(logins);


//   Task 3  //


// Напишіть функцію caclculateAverage(),
// яка приймає довільну кількість
// аргументів і повертає їхнє середнє значення.
// Додайте перевірку, що аргументи - це числа.


// function caclculateAverage() {
//     let total = 0;
//     let count = 0;
//     for (const arg of arguments) {
//         if (typeof arg === "number") {
//              total += arg;
//             count += 1;
//         }
//     }
//     return total / count || 'немає чисел';
// }
// console.log(caclculateAverage(1, 8, 6, "thgfh"));
 



//   Task 4  //


// Напишіть функцію, яка сумуватиме сусідні числа
// і пушитиме їх в новий масив.

// const someArr = [22, 11, 34, 5, 12, 13, 14, 15];

// уточнення: складати необхідно перше число з другим, потім друге - з третім,
// третє - з четвертим і так до кінця.
// В результаті функція має повертати масив [33, 45, 39, 17, 25, 27, 29].



// const someArr = [22, 11, 34, 5, 12, 13, 14, 15];

// function foo(arr) {
//     const array = [];

//     for (let i = 0; i < arr.length - 1; i++) {
//        array.push(arr[i] + arr[i + 1]);
//     }
//     return array;
// }
// console.log(foo(someArr));

 


//   Task 5  //


// Напишіть функцію findSmallestNumber(numbers),
// яка шукає найменше число в масиві.
// Додайте перевірку, що функція отримує саме масив, і
// якщо функція отримує масив - поверніть з функції найменше число,
// в іншому випадку - поверніть 'Sory, it is not an array!'.

// const numbers = [2, 5, 35, 56, 12, 24, 7, 80, 3];

// function findSmallestNumber(numbers) {
//     if (Array.isArray(numbers) === true) {
//         return Math.min(...numbers);
//     } else {
//          return 'Sory, it is not an array!'
//     }
// }
// console.log(findSmallestNumber(numbers));



//   Task 6  //



// Напишіть функцію findLongestWord(string), яка
// приймає довільний рядок, що складається лише зі слів, розділених
// пробілами (параметр string), і повертатиме найдовше слово у реченні.

// Скористайтесь цим прикладом виклику функції для перевірки її роботи:
// console.log(findLongestWord("London is the capital of Great Britain")); // 'capital'

// function findLongestWord(string) {
//     const words = string.split(' ');
//     let longestWord = words[0]
//     for (const str of words) {
//         if (str.length > longestWord.length) {
//             longestWord = str;
//         }
//     }
//     return longestWord;
// }

//  console.log(findLongestWord("London is the capital of Great Britain")); // 'capital'



//   Task 7  //


// Напишіть скрипт, який для об'єкту user, послідовно:
// 1 - додасть поле mood зі значенням 'happy',
// 2 - замінить hobby на 'skydiving',
// 3 - замінить значення premium на false,
// 4 - виведе зміст об'єкта user у форматі
// '<ключ>:<значення>' використовуя Object.keys() та for...of

// const user = {
//     name: "John",
//     age: 20,
//     hobby: "tenis",
//     premium: true,
// };
  
// user.mood = 'happy';
// user.hobby = 'skydiving';
// user.premium = false;

// Option 1 //

// const keys = Object.keys(user);
// for (const key of keys) {
//     console.log(`${key}: ${user[key]}`);
// }

// Option 2 //


// const array = Object.entries(user);
// for (const arr of array) {
//     console.log(`${arr[0]}: ${arr[1]}`);
// }




//   Task 8  //


// Є об'єкт, в якому зберігаються зарплати команди
// Напишіть код для додавання усіх зарплат та
// збережіть його результат в змінній sum.
// Якщо об'єкт salaries пустий, то результат має бути 0

// const salaries = {
//     Mango: 100,
//     Poly: 160,
//     Ajax: 1470,
// };
  
// const teamSalary = Object.values(salaries);
//  let sum = 0;
// for (const salary of teamSalary) {
//     sum += salary;
// }





//   Task 9  //


// Створіть об'єкт calculator з наступними методами:
// read(a, b) - приймає два аргумента і зберігає їх як властивості об'єкта,
// sum() - повертає сумму збереженних значень (з перевіркою на наявність властивостей в об'єкті),
// mult() - перемножає збереженні значення і повертає результат (з перевіркою на наявність властивостей в об'єкті),
// винесіть перевірку на наявність властивостей в об'єкті в окремий метод exist().

// Якщо вказані властивості в обʼєкті відсутні (тобто метод exist повертає false),
// методи sum і mult мають повертати рядок 'No such propeties'



// const calculator = {
//     read(a, b) {
//         this.valueA = a;
//         this.valueB = b;
//     },
//     sum() {
//         if (this.exist()) {
//             return this.valueA + this.valueB;
//         }
//         return 'No such propeties'
//     },
//     mult() {
//          if (this.exist()) {
//             return this.valueA * this.valueB;
//         }
//         return 'No such propeties'
//     },
//     exist() {
//         return this.valueA !== undefined && this.valueB !== undefined;
//     }
// }

// calculator.read(4, 8);
// console.log(calculator.sum());
// console.log(calculator.mult());
 
 

//   Task 10  //


// Напишіть функцію calcTotalPrice(fruits, fruitName),
// яка приймає массив об'єктів (fruits) і рядок з назвою фрукта (fruitName).
// Функція рахує і повертає загальну вартість фрукта
// з таким ім'ям, ціною та кількістю з об'єкта.

// Зверніть увагу, що в масиві може бути кілька обʼєктів з однаковою
// назвою фрукта, це також треба урахувати.

// const fruits = [
//     { name: "Яблуко", price: 45, quantity: 7 },
//     { name: "Апельсин", price: 60, quantity: 4 },
//     { name: "Банан", price: 125, quantity: 8 },
//     { name: "Груша", price: 350, quantity: 2 },
//     { name: "Виноград", price: 440, quantity: 3 },
//     { name: "Банан", price: 125, quantity: 3 },
// ];

// function calcTotalPrice(fruits, fruitName) {
//     let totalPrice = 0;
//     for (const fruit of fruits) {
//         if (fruit.name === fruitName) {
//     totalPrice += fruit.price * fruit.quantity;
//         }
//     }
//     return totalPrice;
// }

// console.log(calcTotalPrice(fruits, "Банан"));


//  Task 1 GPT  //


// Создайте функцию hasPremiumAccess(userList, currentUsername). Она принимает список имен пользователей с премиум-доступом и имя пользователя, который пытается зайти на сайт. Функция должна вернуть true, если пользователь есть в списке, и false, если его там нет.


// function hasPremiumAccess(userList, currentUsername) {
//     const searchName = currentUsername.toLowerCase();
//     for (const name of userList) {
//         if (name.toLowerCase() === searchName) {
//             return true;
//       }
//     }
//     return false;
// }

// console.log(hasPremiumAccess(['Petya', 'Vasya', 'Viktoria'], 'Yura'));


//  Task 2 GPT  //


// Создайте объект wallet, у которого изначально есть свойство balance: 0. Добавьте в этот объект два метода:deposit(amount) — увеличивает текущий баланс на переданную сумму.withdraw(amount) — уменьшает текущий баланс на переданную сумму.


// const wallet = {
//     balance: 0,

//     deposit(amount) {
//         return this.balance += amount;
//     },
//     withdraw(amount) {
//       return  this.balance -= amount;
//     }
// };

// console.log(wallet.deposit(200));
// console.log(wallet.withdraw(100));


//  Task 3 GPT  //


// Создайте функцию createTags(hashtagString). Она принимает одну строку с хештегами, разделенными пробелами (например, "js html css"), а возвращает список отдельных тегов (например, ["js", "html", "css"]).


// function createTags(hashtagString) {
//     const tag = hashtagString.split(' ');
//     return tag;
// }

// console.log(createTags("js html css"));
 


//  Task 4 GPT  //


// Создайте функцию getTotalRevenue(departmentSales). Она принимает объект, где ключи — названия отделов магазина, а значения — их выручка за день (числа). Функция должна посчитать и вернуть общую сумму выручки всего магазина.



// function getTotalRevenue(departmentSales) {
//     const sales = Object.values(departmentSales);
//     let totalSales = 0;
//     for (const sale of sales) {
//         totalSales += sale;
//     }
//      return totalSales;
     
// }

// console.log(getTotalRevenue({
//     Edeka: 20000,
//     Aldi: 15000,
//     Rewe: 23000,
//     Lidl: 22000
// }));
 

//  Task 5 GPT //


// Создайте функцию getPreview(elements). Она принимает список элементов любой длины, а возвращает новый список, состоящий только из первых трех элементов оригинального списка. Исходный список меняться не должен.


// function getPreview(elements) {
//     return elements.slice(0, 3)
// }

// console.log(getPreview(['Nissan', 'Honda', 'Lexus', 'Aston Martin', 'Audi']));
 

//  Task 6 GPT  //



// Создайте функцию countUnapprovedComments(comments). Она принимает список объектов-комментариев. У каждого комментария есть текст и статус isApproved (true или false). Функция должна вернуть точное количество комментариев, которые еще не прошли одобрение модератора.



// function countUnapprovedComments(comments) {
//    let totalComments = 0;
//     for (const comment of comments) {
//         if (comment.isApproved === false) {
//             totalComments ++;
//         }
//     }
//     return totalComments;
// }

// console.log(countUnapprovedComments(
//     [
//     {
//         comment: 'Best of bests',
//         isApproved: true
// },
//     {
//         comment: 'I do not liked',
//         isApproved: false
//     },
//     {
//         comment: 'Very bad',
//         isApproved: true
//    },
//     ]
// ));
 

//  Task 7 GPT  //


// Создайте функцию addItemToCart(cart, item). Она принимает текущий список товаров cart и строку item. Функция должна добавить этот товар в конец списка и вернуть обновленный список.


// function addItemToCart(cart, item) {
//     cart.push(item);
//     return cart;
// }

// console.log(addItemToCart(
//     ['bag', 'hat', 'shoes', 'dgins'], 'short'
// ));


//  Task 8 GPT  //



// Создайте функцию setupServer(defaultConfig, customConfig). Она принимает два объекта: базовые настройки сервера и пользовательские настройки. Функция должна вернуть один совершенно новый объект, где пользовательские настройки накладываются поверх базовых (а если в пользовательских настройках чего-то не хватает, остаются базовые).

// const defaultConfig = {
//     port: 8080,
//     protocol: 'http',
//     timeout: 5000,
//     maxConnections: 100,
// };

// const customConfig = {
//     port: 3000,
//     protocol: 'https',
//     dbName: 'users_db'
// };

// function setupServer(defaultConfig, customConfig) {
//     const newConfig = {...defaultConfig, ...customConfig}
//     return newConfig;
// }

// console.log(setupServer(defaultConfig, customConfig));



//  Task 9 GPT //


// Создайте функцию getTotalSteps(weeklySteps). Она принимает список из 7 чисел (количество шагов за каждый день недели) и должна вернуть общее количество шагов, сделанных за всю неделю.


// const weeklySteps = [2330, 4500, 5000, 1580, 3000, 4600, 7200]


// function getTotalSteps(weeklySteps) {
//     let totalSteps = 0;
//     for (const step of weeklySteps) {
//         totalSteps += step;
//     }
//     return totalSteps;
// }

// console.log(getTotalSteps(weeklySteps));



//   Task 10 GPT  //


// Создайте объект profile со свойствами username и isOnline (булево значение). Напишите функцию toggleOnlineStatus(profile), которая меняет статус isOnline на противоположный (если было true, делает false, и наоборот) и возвращает измененный объект.


// const profile = {
//     username: 'Oleg',
//     isOnline: false
// }

//  Option 1 //


// function toggleOnlineStatus(profile) {
//     if (profile.isOnline === true) {
//         profile.isOnline === false;
//     } else {
//         profile.isOnline === true;
//     }
//     return profile.isOnline;
// }




//   Option 2  //

// function toggleOnlineStatus(profile) {
//     profile.isOnline = !profile.isOnline;
//     return profile.isOnline
// }

// console.log(toggleOnlineStatus(profile));



//  Task 11 GPT //


// Создайте функцию getExpensiveExpenses(expenses, threshold). Она принимает список ваших трат за месяц (числа) и число-лимит threshold. Функция должна вернуть новый список, содержащий только те траты, которые превышают этот лимит.



// function getExpensiveExpenses(expenses, threshold) {
//    let newExpenses = [];
//     for (const count of expenses) {
//         if (count > threshold) {
//             newExpenses.push(count);
//         }
//     }
//     return newExpenses;
// }

// console.log(getExpensiveExpenses([350, 400, 280, 540, 800], 480));
 


//  Task 12 GPT //


// Создайте функцию findProductByBarcode(warehouse, barcode). Она принимает список объектов-товаров (у каждого есть title и уникальный id) и искомый номер barcode. Функция должна вернуть название товара, чей id совпал с искомым кодом. Если товар не найден — вернуть строку "Товар отсутствует".


// const warehouse = [
//     { id: 101, title: 'Ноутбук' },
//     { id: 102, title: 'Смартфон' },
//     { id: 103, title: 'Наушники' },
// ];

// function findProductByBarcode(warehouse, barcode) {
//     for (const item of warehouse) {
//          if (item.id === barcode) {
//         return item.title;
//     }
//     }
//         return "Товар отсутствует"
// }

// console.log(findProductByBarcode(warehouse, 102));
// console.log(findProductByBarcode(warehouse, 999));


//  Task 13 GPT //


// Создайте функцию combinePlaylists(rockSongs, popSongs). Она принимает два разных списка треков и возвращает один новый список, в котором треки из обоих списков идут друг за другом.


// const rockSongs = ['We are the champion', 'November rain', 'Scandal'];
// const popSongs = ['Billi Jin', 'Jam', 'Umbrella'];

// Option 1 //

// function combinePlaylists(rockSongs, popSongs) {
//     return rockSongs.concat(popSongs);
// }


// Option 2 //

// function combinePlaylists(rockSongs, popSongs) {
//     return [...rockSongs, ...popSongs]
// }

// console.log(combinePlaylists(rockSongs, popSongs));


//  Task 14 GPT //


// Создайте функцию isEmpty(obj). Она принимает любой объект. Если в объекте нет ни одного свойства (он пустой {}), функция должна вернуть true. Если внутри есть хотя бы одно свойство — false.


// function isEmpty(obj) {
//     return Object.keys(obj).length === 0;

// }

// console.log(isEmpty({}));
// console.log(isEmpty({ name: 'Ivan'}));


// Task 15 GPT //


// Создайте функцию calculateBill(). Она не должна содержать параметров в круглых скобках при объявлении. Однако при вызове в неё могут передать сколько угодно цен на блюда (например, 3 цены или 8 цен). Функция должна сложить все переданные цены и вернуть общую сумму счета.

// function calculateBill() {
//     let total = 0
//     for (const arg of arguments) {
//         total += arg;
//     }
//     return total;
// }

// console.log(calculateBill(120, 300, 150));
// console.log(calculateBill(50, 80));



// Task 16 GPT //


// Создайте функцию generateEmployeeBadges(team). Она принимает список объектов сотрудников: { name: "Анна", role: "Дизайнер" }. Функция должна вернуть список строк, где для каждого сотрудника создана строка вида "Анна - Дизайнер".


// const teamList = [
//     { name: 'Anna', role: 'Disainer' },
//     { name: 'Igor', role: 'Developer' }
// ];

// function generateEmployeeBadges(team) {
//     let newList = [];
//     for (const item of team) {
//         newList.push(`${item.name} - ${item.role}.`)
//     }
//     return newList;
// }


// console.log(generateEmployeeBadges(teamList));


//  Task 17 GPT  //


// Создайте функцию cleanInbox(messages, spamKeywords). Она принимает список строк-сообщений и список запрещенных слов. Функция должна вернуть новый список сообщений, в которых нет ни одного спам-слова из запрещенного списка.


// const emailInbox = [
//   "Привет! Проект готов, жду твоих правок",
//   "Срочно! Шок-акция! Выиграй миллион прямо сейчас!!",
//   "Купи курс по крипт со скидкой 90%, успей до вечера",
//   "Напоминаю, что завтра у нас созвон в 14:00",
//   "Вам пришло новое уведомление в личном кабинете"
// ];
// const badWords = ["акция", "крипт", "выиграй"];


// function cleanInbox(messages, spamKeywords) {
//     let newMessages = [];

//     for (const msg of messages) {
//         let isSpam = false;

//         for (const spam of spamKeywords) {
//             if (msg.includes(spam)) {
//                 isSpam = true;
//                 break;
//             }
//         }
//         if (isSpam === false) {
//             newMessages.push(msg);
//             }
//     }
//     return newMessages;
// }

// console.log(cleanInbox(emailInbox, badWords));


//  Task 18  GPT //


// Создайте функцию buildStudentCard(firstName, lastName, ...grades). Она принимает имя, фамилию и любое количество оценок через запятую. Функция должна вернуть объект, внутри которого имя и фамилия будут отдельными свойствами, а все оценки — списком в свойстве marks.


// function buildStudentCard(firstName, lastName, ...grades) {
//     return {
//         firstName: firstName,
//         lastName: lastName,
//         marks: grades
// }
// }

// console.log(buildStudentCard('Viktoria', 'Vinnytska', 5, 4, 3, 5, 5));
// console.log(buildStudentCard('Oleg', 'Vinnytsky', 4, 5, 5, 3, 3));


//  Task 19 GPT //


// Создайте функцию formatLog(rawLog). Она принимает строку с именами системных событий, записанных через дефис (например, "error-warning-success-info"). Функция должна:Превратить её в список.Перевернуть порядок элементов задом наперед.Вернуть строку, где эти элементы соединены знаком =>.


// function formatLog(rawLog) {
//     const newString = rawLog.split('-').toReversed();
//     return newString.join(' => ')

// }

// console.log(formatLog("error-warning-success-info"));


//  Task 20 //


// Создайте функцию calculateMealCalories(dishes). Она принимает список объектов блюд, которые вы съели за день. Каждое выглядит так: { name: "Салат", caloriesPerGram: 1.5, grams: 200 }. Функция должна рассчитать общую калорийность всего приема пищи и вернуть итоговое число.


// const lunch = [
//   { name: "Салат", caloriesPerGram: 1.5, grams: 200 }, // 1.5 * 200 = 300
//   { name: "Суп", caloriesPerGram: 0.8, grams: 250 },   // 0.8 * 250 = 200
//   { name: "Курица", caloriesPerGram: 2.2, grams: 150 } // 2.2 * 150 = 330
// ];

// function calculateMealCalories(dishes) {
//     let totalCalories = 0;
//     for (const food of dishes) {
//         totalCalories += food.caloriesPerGram * food.grams;  
//     }
//     return totalCalories;
// }


// console.log(calculateMealCalories(lunch)); // Должно вернуть число: 830

