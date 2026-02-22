function createBankAccount(intialBalance=0){
let balance=intialBalance;  // private var
let history=[];   //transaction history
return{
    deposit (amount){
        if(amount<=0){
            return "Invalid deposit amount"
        }
        balance+=amount;
        history.push("deposited:" +amount);
        return "Deposit succesfull";
    },
    withdraw (amount){
        if(amount<=0){
            return "Invalid withdraw amount";
        }
        if(amount>balance){
            return "Insufficient balance"
        }
        balance-=amount;
        history.push("Withdraw:",amount);
        return "withdrawn successfull";   
    },
    getBalance(){
        return balance;
           },
          getTransactionHistory(){
            return history;
          }
}
}


// example to test the code

const account= createBankAccount(2000);
console.log(account.deposit(800));
console.log(account.withdraw(300));
console.log("balance:", account.getBalance());
console.log("History:", account.getTransactionHistory());


