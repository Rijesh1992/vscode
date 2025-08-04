// Promise 
// cache - error 
// then - pass  value 

function go (){
    return new Promise((resolve, reject) =>{
        setTimeout(() => {
            resolve("i am going to the shop")
    }, 5000);
})
}
function buy (){
    return new Promise ((resolve, reject) => {
        setTimeout(() => {
            resolve("buy the product")
        }, 3000);
    })
}
function get (){
    return new Promise ((resolve, reject) => {
        setTimeout(() => {
            resolve(" collect the change")
        }, 2000);
})
}
function home (){
    return new Promise ((resolve, reject) => {
        setTimeout(() => {
            resolve("back to home")
        }, 10000);
})
}
go()
.then(val => {console.log(val);return buy()})
.then(val=> {console.log(val);return get()})
.then(val=> {console.log(val);return home()})
.then(val=> {console.log(val)})

// transfer payment or not
// money sended or not
// payment sucessfull or declined 
//  final method // return new promise((resolve, reject)=> {})

function go (){
    return new Promise((resolve, reject) =>{
        setTimeout(() => {
            const shop = true
            if(shop){
            resolve("i am going to the shop")
            }
            else{
                reject("i am not going to the shop")
            }
    }, 5000);
})
}
function buy (){
    return new Promise ((resolve, reject) => {
        setTimeout(() => {
            const product = false
            if(product){
            resolve("buy the product")
            }
            else{
                reject("not to buy the product")
            }
        }, 3000);
    })
}
function get (){
    return new Promise ((resolve, reject) => {
        setTimeout(() => {
            const change = true
            if(chnage){
            resolve(" collect the change")
            }
            else{
                reject("forgot to collect the change")
            }
        }, 2000);
})
}
function home (){
    return new Promise ((resolve, reject) => {
        setTimeout(() => {
            const back = true
            if (back){
            resolve("back to home")
            }
            else{
                reject("back to playground")
            }
        }, 10000);
})
}
async function js(){
    try{
       const a = await go()
       console.log(a);
       const b = await buy()
       console.log(b);
       const c = await get()
       console.log(c);
       const d = await home ()
       console.log(d);
    } catch (e) {
        console.log(e);
    }
}
js();
        
 // Money
function shop (){
    return new Promise ((resolve,reject) =>{
        setTimeout(() => {
            const shop = true
            if (shop){
                resolve("Went to shop and started payment")
            }
            else{
                reject ("Went to shop and not started payment")
            }
        }, 4000);
    });
}
function transfer (){
    return new Promise ((resolve,reject) =>{
        setTimeout(() => {
            const transfer = true
            if (transfer){
                resolve("Money transfer in g pay")
            }
            else{
                reject ("Money transfer in phonephee")
            }
        }, 4000)
    })
}
function payment (){
return new Promise ((resolve,reject) =>{
    setTimeout(() => {
        const payment = true
        if (payment){
            resolve("Money send to merchant")
        }
        else{
            reject ("Money not send to merchant")
        }
    }, 3000)
})
}
function sucess () {
    return new Promise ((resolve,reject) =>{
        setTimeout(() => {
            const sucess = false
            if (sucess) {
                resolve("payment initiated and amount credited")
            }
            else {
                reject ("payment intiated but declined")
            }
        }, 2000)
            
    })
}
async function incident(){
    try{
        const ba = await shop()
        console.log(ba);
        const ab = await transfer()
       console.log(ab);
       const bc = await payment()
       console.log(bc);
       const cd = await sucess()
       console.log(cd);
    } catch (f){
        console.log(f);
    }
}
incident();