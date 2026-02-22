const interval= mySetInterval(()=>{
    console.log("masai school");
},2000);

setTimeout(()=>{
    myClearInterval(interval);
    console.log("stop")
},4000)