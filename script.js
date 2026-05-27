//create array
let fruits =["apple","lemon","banana"];
console.log(fruits);

//access array item
console.log(fruits[0]);

//add array item
fruits.push("mango");
console.log(fruits);

//remove array item
fruits.pop();
console.log(fruits);

//array length
let array=["pencil","pen","ruler"];
console.log(array.length);

//loop array
for(let i=0;i<fruits.length;i++)
{
    console.log(fruits[i]);
}

//find max number
let num=[20,30,40,50];
let max=num[0];
for(let i=1;i<num.length;i++)
{
    if(num[i]>max)
    {
        max=num[i];
    }
}
console.log(max);

//find min number

let min=num[0]
for(let i=1;i<num.length;i++)
{
    if(num[i]<min)
    {
        min=num[i];
    }
}
console.log(min);

//sum array
let result=num.reduce(function(a,n)
{
    return a+n
})
console.log(result);

//reverse array
let rev=["Hello","world","Every"];
let result1=rev.reverse();
console.log(result1);

//create object
let student={name:"Mg Mg",age:16};
function getName(person)
{
    return person.name;
}
console.log(getName(student));

//cart total calculation
const cart=[{name:"Book",price:1000},{name:"Pen",price:500},{name:"Bag",price:2000}];
function cartTotal(cart){
    let total=0;
    for (let i=0;i<cart.length;i++)
    {
        total+=cart[i].price;
    }
    return total;
}
console.log(cartTotal(cart));

//update object property
let person={name:"Mg Mg",age:20};
function updateAge(person,newAge)
{
    person.age=newAge;
    return person;
}
console.log(updateAge(person,25));

//arry averge
let myNumbers=[10,20,30,50];
function average(arr)
{
    let sum=0;
    for(let i=0; i<arr.length;i++)
    {
        sum+= arr[i];
    }
    return sum/arr.length;
}

console.log(average(myNumbers));

//multiply Array

let baseNumbers=[1,2,3,4];
function multiplyArray(arr,num)
{
    let result3=[];
    for(let i=0;i<arr.length;i++)
    {
        result3.push(arr[i]*num);
    }
    return result3;
}
console.log(multiplyArray(baseNumbers,2));

//count vowels

function countVowels(text){
 let count=0;
 let lowerText=text.toLowerCase();
 for(let i=0;i<lowerText.length;i++)
 {
    let char=lowerText[i];
    if(char==='a' || char==='e' || char==='i' || char==='o' || char==='u')
    {
        count++;
    }
 }
 return count;
}
console.log(countVowels("Hello World"));

//login Validation
function login(username,password)
{
    if(username==="admin" && password==="1234")
      {  return true;}
    else{
        return false;
    }
}
console.log(login("admin","1234"));

// square array values
arr=[1,2,3,4,5];

function squareArray(arr)
{
    return arr.map(item=> item**2);
}

console.log(squareArray(arr));

//loop Object
let teacher={
    name:"Daw Hla",
    age:"40",
    salary:"200000"
};
for(let key in teacher){
    console.log(key+":"+teacher[key]);
}

//Arrays of Objects

let students=[{
    name:"Aung Aung", age:18, grade:"A"},
    {name:"Su Su", age:19, grade:"B"},
    {name:"Mg Mg", age:20,grade:"A"}];
console.log(students);

//finds student
let foundStudent =students.find(students => students.name==="Su Su");
console.log(foundStudent);
if(foundStudent)
{
    console.log(foundStudent.name);
}

//find max age

const users=[{name:"Aung Aung",age:25},{name:"Mg Mg",age:30},{name:"Su Su",age:22}];
function findMaxAge(users)
{
  let maxAge = users[0].age;
  for(let i=1; i<users.length;i++)
  {
if(users[i].age>maxAge)
{
    maxAge=users[i].age;
}
  }
  return maxAge;
}
console.log(findMaxAge(users));

//toggle boolean property
const task={title:"Learn Javascript",isCompleted:false};
function toggleStatus(todo)
{
    todo.isCompleted =!todo.isCompleted;
    return todo;
}
console.log(toggleStatus(task));

//check deep equality
const obj1={name:"Aung Aung",age:25};
const obj2={name:"Aung Aung",age:25};

function isEqual(obj1,obj2){
    return JSON.stringify(obj1)===JSON.stringify(obj2);
}
console.log(isEqual(obj1,obj2));

//rotate array
const numbers=[1,2,3,4,5];
function rotateLeft(arr)
{
    let answer=[];
    for (let i=1;i<arr.length;i++)
    {
        answer.push(arr[i]);
    }
    answer.push(arr[0]);
    return answer;
    
}
console.log(rotateLeft(numbers));


