// let name = " Taha Hussain"
// let arr = ["karachi" , "Lahore" , "quetta"]
// let userInput = prompt("Enter your city name")
// let flag = false 

// for(let i = 0; i < arr.length; i++) {
    
//     if (arr[i] === userInput){

//         // console.log("true");
//         flag = "true"
        

//     }
    
// }

// if (flag) {
//     console.log("Mil gaya");
    
// } else {
//     console.log("Nhi mila");
    
// }

// let input = "aaabbbbccccddeeeeee"
// let count = 1
// let result = ""

// for (let i = 0; i < input.length; i++) {

//     if(input[i] === input[i + 1]) {
//       count++

//     } else {
//         result += input[i] + count
//         count = 1
//     }
    
   
// }


// console.log(result);






// let a = "aaabbbrrrrdddddff"
// let result = ""

// for(let i = 0; i < a.length; i++) {

//     if (a[i] === a [i + 1]) {
//         continue
//     } else {
//         result += a[i]
//     }
     
// }


// document.write(result)






// let input = "tea"
// let input1 = "eat"



// function checkAnagram(a,b) {
    

//     let convert = a.split('')
//     let convert1 = b.split('')
    
    
//     convert.sort()
//     convert1.sort()
    
    
//     let result = convert.join()
//     let result1 = convert1.join()
    
//     if (result === result1) {
//         console.log("true");
        
//     } else {
//         console.log("false");
        
//     }
    
    

// }

// checkAnagram("tea" , "eat")



// let temp = 10
// function abc(opt) {
   
//     if(opt === '+') {
//         temp ++
//     return temp
//     } else if(opt === "-"){
//     temp--
//     return temp
// }
// }

// console.log(abc('+'));
  


// function abc() {
    
//     let date = new Date()

//     if (date.getDay() === 4) {
//         return "Thursday"
//     } else if(date.getDay() === 5){
//         return "Funday"
//     }

// }

// console.log(abc());



// function foo() {
//     let a = "test"
//     console.log(a);
// }

// foo()

 
// if(true){
//     var a = "test"
// }
// console.log(a);







//   function deleteRow(btn) {
//     btn.closest("tr").remove()
//   }


// let img = document.getElementById('img')

// function updateImage() {
    
//     img.src = 'https://media.istockphoto.com/id/639014236/photo/kuala-lumpur-skyline.jpg?s=612x612&w=0&k=20&c=hLRum-dcdF5WJ-g2x3I9lRNqrmG19yuKmf6-PQD7Saw='
// }

// function resetImage() {
    
//     img.src = 'https://media.tacdn.com/media/attractions-splice-spp-674x446/0b/e6/66/be.jpg'
// }


// objects

// var student = {

//     id : '01',
//     firstName : "Taha" ,
//     sec : 'yellow'
// }

// document.writeln(`${student.id} ${student.firstName} ${student.sec}`)


// var items = [

//     {
//         itemsId: '01' , 
//         itemName : 'iPhone' , 
//         itemPrice : 150000 , 
//         itemImage : 'https://www.pakmobizone.pk/wp-content/uploads/2024/10/Apple-iphone-16-Plus-Teal-1.png' ,
//         itemsDescription : 'Experience cutting-edge performance, stunning design, and seamless connectivity with the iPhone. From powerful cameras to advanced security, every detail is crafted for a smarter, smoother everyday experience.' ,
//         itemsbutton : 'Add to cart'
//     } , 

//     {
//         itemsId: '02' , 
//         itemName : 'Redmi' , 
//         itemPrice : 25000 , 
//         itemImage : 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5CGRGKBeR1xiJzLeBkMk_omjlsmAHbUFo-Q&s' ,
//         itemsDescription : 'Redmi is a sub-brand of Xiaomi, known for delivering high-performance smartphones at competitive prices. Combining sleek design with powerful features, Redmi devices offer great value for everyday users and tech enthusiasts alike. From smooth multitasking to impressive cameras, Redmi continues to push boundaries in affordable mobile innovation.' ,
//         itemsbutton : 'Add to cart'
//     } ,
//     {
//         itemsId: '03' , 
//         itemName : 'Samsung' , 
//         itemPrice : 100000 , 
//         itemImage : 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR48dGmCZYMKLU2XdZJA8UFHTbYmg0RWOYPJA&s' ,
//         itemsDescription : 'Samsung is a global leader in technology, recognized for its cutting-edge innovations in smartphones, TVs, home appliances, and more. With a commitment to quality, design, and sustainability, Samsung continues to shape the future of connected living.' ,
//         itemsbutton : 'Add to cart'
//     }


// ]

// let arr = document.getElementById('arr')

// for(var i = 0; i < items.length; i++){

//     var data = items[i]
   
//     arr.innerHTML += `<div class="card" style="width: 18rem;">
//   <img src= ${data.itemImage} class="card-img-top" alt="...">
//   <div class="card-body">
//     <h5 class="card-title"> ${data.itemName} </h5>
//     <p class="card-text"> Price : ${data.itemPrice} </p>
//     <p class="card-text"> Description : ${data.itemsDescription} </p>
//     <p class="card-text"> Buy : ${data.itemsbutton} </p>
//   </div>
// </div>`

// }n)

// see more and see less 

// function expand() {
  
//   let abc = document.getElementById('abc')
//   let seles = document.getElementById('seles')

//   if (seles.innerHTML === "See less") {
//     "Lorem ipsum dolor sit amet consectetur adipisicing elit."
//     seles.innerHTML = "See more"
//   } else {

//     abc.innerHTML = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi sit dicta nam dolores doloremque ducimus quis blanditiis voluptate tempore maiores. Optio eos excepturi cupiditate deleniti minima minus corporis, hic quasi?"
    
//   }

//   seles.innerHTML = "See less"
// }



// function Student() {
//     this.name = "taha";
//     this.email = "hussain@hmail.com"
// }

// var student = new Student()

// console.log(student.email);



// var student = {

// fname : 'taha' , 
// lname : 'hussain' , 
// age : 20 , 
// email : 'taha@gmail.com'

// }
// console.log(student);

// document.write(student.age)





// line 205 

// function changeColor() {
    
//     let getElements = document.getElementsByTagName('p')
// for(let i=0;i<getElements.length; i++) {
//     getElements[i].className = 'abc'

// }


// }




// let obj = {

// s_id : "01" ,
// s_name : "Taha" , 
// s_rollno : "7" ,
// s_class : '6'

// }
// for (let key in obj) {
    
//     document.write(key ," : " , obj[key] , "<br>")
// }




// let num = 1.1

// let result = Math.random(num)

// console.log(result);








// var learnPromise = new Promise((resolve , reject) => {
//     let userInput = +prompt("Enter any number")

//     if (userInput % 2 == 0) {
//         resolve("Success")
//     } else{
//         reject("Failed")
//     }
// })

// learnPromise.then((sucess) =>{
//     console.log("Success");
    
// })

// .catch((err)=>{
//     console.log("Err in promise" , err);
    
// })



// let errormsg = document.getElementById("err")

// let email = prompt('enter email')
// let pass = prompt('enter password')

// const vali = () => {
//     try {
//       if (email == "") throw"Email is required"
//       else if ( pass == "") throw"Password is required"
//       else {
//         const obj = {
//             email: email ,
//             pasword : pass
            
//         }
//       }  
      
//     }
//     catch(error){
//       if(error){
//         errormsg.innerHTML = error
//       };
//       setTimeout(()=>{
//         errormsg.innerHTML=""
//       },3000)
//     }
// }

// vali();



// let a = [1 , 2 , 3 , 4 , 5 , 6 ]
// let b = [7 , 8 , 9 , 10 , 11 , 12 ]

// console.log(a + "," + b);





// let a = [1 , 2 , 3 , 4 , 5 , 6  , 9 ]
// let b = [7 , 8 , 9 , 10 , 11 , 12 , 2]

// // let checknumbers = a.filter(num => b.includes(num))

// for(let i = 0; i < a.length; i++){
//     if(!b.includes(a[i])) {
//     b.push(a[i])
// }
// }

// console.log(b);





// const printWord = (...c) => c 

// const getValue = printWord(1 , 2 , 3 , 4 , 5 , 6, 98 , 46)
// for(let i = 0; i < getValue.length;i++){
//    getValue[i]  = getValue[i] * getValue[i]
//    console.log(getValue[i]);
// }


// let arr = [1, 2, 3];
// let newArr = [...arr, 4, 5];
// arr = newArr
// console.log(arr);

// let a = [1, 2];
// let b = [3, 4];

// console.log(a +"," + b);



// let person = { name: "Ali", age: 25 };
// let copy = [...person]
// copy.push("hello")
// console.log(person);




// spread operator examples



// let fruits = ["apple" , "mango"]
// let arr = [...fruits]
// arr.push('hello world')
// console.log(arr);

// Copying an Object

// let a = {name : "taha" , subject : 'JS'}
// let result = {...a}
// console.log(result);

//  Merging Objects

// let info = {name : "Taha"}
// let extra = {age : 20}

// let apply = {...info , ...extra}
// console.log(apply);




// Rest parameter


// function sum(...c) {
    
//     num = 0
//     for(let i = 0; i < c.length; i++){
//         num += c[i]
//     }
// return num
// }
// let getValue = sum(1 , 2 , 3 , 4 , 5 , 6 , 7 , 8)
// console.log(getValue);



// for Each loop

// let fruits = ["apple", "mango" , "cherry" , "grapes"]

// fruits.forEach((data)=>{
//     console.log(data);
    
// })


// map In JavaScript, map() is an array method used to transform each element of an array and return a new array with the results.


// let numbers = [1, 2, 3];
// let squared = numbers.map(num => num * num);
// console.log(squared); // [1, 4, 9]











// let getValue = document.querySelector('#main')


// fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
// .then((data)=>{
//    return data.json()
// })

// .then((data)=>{
//     data.map((a)=>{
        
// getValue.innerHTML += `
    
//     <div class="flex flex-col items-center pb-10">
//         <img class="w-24 h-24 mb-3 rounded-full shadow-lg" src="https://fastly.picsum.photos/id/845/200/200.jpg?hmac=KMGSD70gM0xozvpzPM3kHIwwA2TRlVQ6d2dLW_b1vDQ" alt="Bonnie image"/>
//         <h5 class="mb-1 text-xl font-medium text-gray-900 dark:text-white">${a.title} </h5>
//         <span class="text-sm text-gray-500 dark:text-gray-400">Visual Designer</span>
//         <div class="flex mt-4 md:mt-6">
//             <a href="#" class="inline-flex items-center px-4 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Add friend</a>
//             <a href="#" class="py-2 px-4 ms-2 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700">Message</a>
//         </div>
//     </div>
// </div>

// `

//     })
// })
// .catch((err)=>{
//     console.log(err);
    
// })








// exponencial operator

// console.log(2 ** 4);


//  ternary oprator

// let a = 5 == '5' ? 'correct' : 'wrong' 
// let er = true && true ? 'coreect' : 'wrong'
// console.log(er)



// optional chainning

// let obj = {
//     name : "taha",
//     add : {
//         firstAdd: "defence" ,
//         second: "view" ,
//     } ,
// }

// console.log(obj.add.firstAge?.second);




// for of loop


// let a = [10 , 20 , 30 , 40 , 50 ]

// for(let print of a){
//     console.log(print);
    
// }
  

// let b = ["apple" , "banana" , "grapes" , "cherry"]

// for (const c of b) {
//     console.log(c);
    
// }



// itertor examples


// let fruits = ["apples" , "banana" , "cherry" , "grapes"]


// let a = fruits[Symbol.iterator]();

// console.log(a.next());
// console.log(a.next());
// console.log(a.next());
// console.log(a.next());
// console.log(a.next());



// Generator Functions examples 


// function *country(){
//     yield "indo"
//     yield "USA"
//     yield "Australia"
// }
// let ab = country()
// console.log(ab.next());
// console.log(ab.next());
// console.log(ab.next());
// console.log(ab.next());




// Array Destructuring 

// instead of opening a box and grab each items one by one destructure lets you instantly put out what you need 

// let fruits = ["apples" , "banana" , "orange"]

// let [a , b , c ] = fruits

// console.log(fruits);

// or 

// console.log(a);
// console.log(b);
// console.log(c);



// Object Destructuring  

// let person = {

//     id : "01",
//     name : "taha hussain" , 
//     age : "20" , 
//     sec : "A"
// }

// let {sec} = person

// console.log(sec);



// let person = {

//     id : "01",
//     name : "taha hussain" , 
//     age : "20" , 
//     sec : "A" , 
//     arr : ["taha" , "ali" , "aslam"]
// }

// let {a , b , c} = person.arr

// console.log();


// Most important topic CLOSURES 



// function outer(){
//     let username = "Taha Hussain"
//     function inner(){
//         console.log("name :" , username );
//     }
//     inner()
// }
// outer()



// function createCounter() {
//     let count = 0;

//     function increment() {
//         count++;
//         console.log("Count:", count);
//     }
// We use return increment; to send the increment function outside the createCounter() function so we can use it later.
// If we don’t use return, we won’t be able to use the increment function outside.

//     return increment;
// }

// Calls the inner function and updates the count

// const counter = createCounter();
// counter(); // Count: 1
// counter(); // Count: 2
// counter(); // Count: 3





// inner wala function outer wala function ki values ko yaad karta hai 

// function pics(){

//     let user_pics = "JPG , PNG , GIF"

//     return function breakup(){
//         console.log(user_pics);
        
//     }
    
// }

// let ab = pics()
// console.log(ab());
































