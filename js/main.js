var loginBtn = document.getElementById("loginBtn");
var signupBtn = document.getElementById("signupBtn");
var signUp = document.querySelector("#signUp");
var accountNameInput = document.querySelector("#nameInput");
var accountEmailInput = document.querySelector("#emailInput");
var accountpasswordInput = document.querySelector("#passwordInput");

var accountList =[]

if(localStorage.getItem("accounts")== null)
{
    accountList =[];
}
else
{
    accountList = JSON.parse(localStorage.getItem("accounts"))
}


if(loginBtn)
{
    loginBtn.addEventListener("click" , function(){
    loginBtn.href="html/signup.html"
})
}

function handLesignUp(){
if(isValidAccountInfo(accountInputRegex.accountName,accountNameInput)
    && isValidAccountInfo(accountInputRegex.accountEmail,accountEmailInput)
    && isValidAccountInfo(accountInputRegex.accountPassword,accountpasswordInput)
&&isExist()==false)
{
        var account ={
        accountName:accountNameInput.value,
        accountEmail:accountEmailInput.value,
        accountPassword:accountpasswordInput.value
    }
    accountList.push(account)

    localStorage.setItem("accounts" , JSON.stringify(accountList))
    var confirmMsg = document.getElementById("confirmMsg")
    confirmMsg.classList.replace("d-none" , "d-block")
     resetAllInputs()
}
else
{
    confirmMsg.classList.replace("d-block" , "d-none")
}
}

if(signUp) signUp.addEventListener("click" , handLesignUp)


function resetAllInputs()
{
    accountNameInput.value = null;
    accountEmailInput.value = null;
    accountpasswordInput.value = null
}

var accountInputRegex ={
    accountName:/^[A-Z][\sa-z]{2,}$/,
    accountEmail:/^[a-zA-Z]+[0-9]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    accountPassword:/^.{8,}$/

}

function isValidAccountInfo(regex , accountInputElement){


    if(regex.test(accountInputElement.value))
    {
        accountpasswordInput.nextElementSibling.classList.replace("d-block" , "d-none")
        return true;
    }

    else
    {
        accountpasswordInput.nextElementSibling.classList.replace("d-none" , "d-block")
        return false
    }
}


function isExist()
{
    var confirmMsgAccount = document.getElementById("confirmMsgAccount")

    for (var i = 0 ; i <accountList.length ; i++)
        if(accountList[i].accountEmail.toLowerCase() == accountEmailInput.value.toLowerCase())
        {
            confirmMsgAccount.classList.replace("d-none" , "d-block");
            return true ;
        }
        else
            {
                confirmMsgAccount.classList.replace("d-block" , "d-none")
                return false ;
        }
       
}



var userName = localStorage.getItem("theName")

function login()
{
    var loginEmail=document.getElementById("emailInput");
    var loginPassword=document.getElementById("passwordInput");
    var loginBttn = document.getElementById("btn");
    var wrongMsg = document.getElementById("wrongMsg")


    if(loginEmail.value==""||loginPassword.value=="")
    {
        var fillMsg=document.getElementById("fillMsg");
        fillMsg.classList.replace("d-none" , "d-block");
        return false;
    }

    for ( var i= 0 ; i< accountList.length ; i++)
    {
        if(accountList[i].accountEmail.toLowerCase() == loginEmail.value.toLowerCase() &&
    accountList[i].accountPassword.toLowerCase() ==loginPassword.value.toLowerCase())
    {
        localStorage.setItem("theName" , accountList[i].accountName)
        loginBttn.setAttribute("href","html/welcome.html")
    }
    else
    {
        wrongMsg.classList.replace("d-none" , "d-block");
    }
    }
}



function disblayWelcomeUser()
{
    document.getElementById("welcome").innerHTML="Welcome " + userName ;
}

function logout()
{
    localStorage.removeItem("theName");
    window.location.href="../index.html"
}