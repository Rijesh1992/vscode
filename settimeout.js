//  set timeout and call back 


// set time out - if  i had a 5 functions . we need to give a time for set a each 

//  async order - un order 

function walk (){
    setTimeout(() => {
        console.log("walk the dog");
        
    },2000);
}
function clean (){
    setTimeout(()=> {
        console.log("clean the car");
    },5000);
}
function trash (){
    setTimeout(() => {
        console.log("put the trash out");
        
    },500)
}
walk();
clean();
trash();


// sample : out comes from acceding order low time to high time
// settimeout 
function walk(){
    setTimeout(()=>{
        console.log("5.30 am we can go for walking");
        
    },2000)
}
function read (){
    setTimeout(()=>{
    console.log("Start studying at 7 am");
    
},1000)
}
function sleep(){
    setTimeout(()=>{
        console.log("Get some sleep");
        
    },1500)
}
walk();
read();
sleep();

// task get name in 10 seconds 

function name (){
    setTimeout(()=>{
        console.log("Rijesh");
        
    },10000)
}
name();


