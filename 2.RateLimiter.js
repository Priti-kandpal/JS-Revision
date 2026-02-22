function createRateLimiter(limit, interval){
let count=0;
setInterval( function(){
   
    count=0
   },interval)

     return function(){
   if(count<limit){
 count++;
 console.log("call allowed");
   }else{
 console.log("rate limit  exceeded");
    
   }
    }
}
// example

const limiter=createRateLimiter(2,3000);

limiter()
limiter()
limiter()


