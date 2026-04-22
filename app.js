var paragraph=document.getElementById("randompass")
console.log(randompass)

let passwords="whiu1764t1urg1w8t7trt783rt17o"

function passgenerate(){

  let password=""
  for( var i=0; i<10; i++ ){
    let randomNum= Math.floor(Math.random() *passwords.length)
    password+= passwords[randomNum]
    

}
paragraph.innerHTML=password
console.log(paragraph)
console.log(  password)
}