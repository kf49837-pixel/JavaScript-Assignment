// STUDENT RESULT SYSTEM

function generateResult(){

let student={
name:studentName.value,
marks:[Number(mathMarks.value),Number(scienceMarks.value)]
}

let pass=student.marks.every(m=>m>=40)

displayArea.innerHTML=pass?
`<p class="pass">${student.name} PASSED</p>`:
`<p class="fail">${student.name} FAILED</p>`
}


// STORE TOTAL

let cartPrices=[1200,850,430,999]

storeTotal.innerHTML=
"Products:"+cartPrices.join(", ")
+"<br>Total="+cartPrices.reduce((a,b)=>a+b)


// LOGIN SYSTEM

function loginCheck(){

message.innerHTML=
(email.value=="kanwal@gmail.com"
&&password.value=="12345")
?"Login Successful"
:"Invalid Login"

}


// SEARCH SYSTEM

let users=["Kanwal","Afrin","Sheikh"]

function searchUser(){

searchResult.innerHTML=
users.includes(searchInput.value)
?"User Found"
:"User Not Found"

}


// DISCOUNT SYSTEM

function applyDiscount(){

let amount=Number(billAmount.value)

discountResult.innerHTML=
member.value=="yes"
?"Final="+amount*0.8
:"No Discount"

}


// BANK SYSTEM

function BankAccount(balance){

this.balance=balance

this.deposit=a=>this.balance+=a

this.withdraw=a=>this.balance-=a

}

let account=new BankAccount(1000)

function depositMoney(){

account.deposit(Number(bankAmount.value))

balance.innerHTML=account.balance

}

function withdrawMoney(){

account.withdraw(Number(bankAmount.value))

balance.innerHTML=account.balance

}


// CAR SHOWROOM

let cars=["Corolla","Alto","Elantra"]

function showCars(){

carList.innerHTML=cars.join("<br>")

}


// DRESS GAME

let dresses=[
"https://m.media-amazon.com/images/I/61l4ca9-jtL._AC_UF1000,1000_QL80_.jpg",
"https://i.pinimg.com/236x/71/22/ab/7122ab4da4dca633ea84b507a3593d48.jpg",
"https://i.ebayimg.com/images/g/xuQAAOSwLhth0tYd/s-l1200.jpg"
]

function changeDress(i){

doll.src=dresses[i]

}


// TODO APP

let tasks=[]

function addTask(){

tasks.push(taskInput.value)

taskList.innerHTML=
tasks.map(t=>`<li>${t}</li>`)

}


// STUDENT MANAGEMENT

let students=[]

function addStudent(){

students.push({name:name.value,marks:marks.value})

showAllStudents()

}

function showAllStudents(){

output.innerHTML=
students.map(s=>`${s.name}:${s.marks}`).join("<br>")

}


// SHOPPING CART

let cart=[]

function addProduct(name,price){

cart.push(price)

cartTotal.innerHTML=
"Total:"+cart.reduce((a,b)=>a+b)

}


// MOVIES

let movies=["Avengers","Batman"]

function showRecommended(){

movieList.innerHTML=movies.join("<br>")

}

function showAllMovies(){

movieList.innerHTML=movies.join("<br>")

}


// ATTENDANCE

let attendanceStudents=["Kanwal","Afrin","Sheikh"]

function markAttendance(){

count.innerHTML="Present:"+attendanceStudents.length

studentList.innerHTML=
attendanceStudents.join("<br>")

}