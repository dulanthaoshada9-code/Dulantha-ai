function signup(){
 let user={username:username.value,email:email.value,password:password.value};
 localStorage.setItem("user",JSON.stringify(user));
 alert("Account Created"); location.href="login.html";
}
function login(){
 let u=JSON.parse(localStorage.getItem("user"));
 if(u && email.value==u.email && password.value==u.password){
  sessionStorage.setItem("loggedIn","true");
  location.href="dashboard.html";
 } else alert("Login Failed");
}
function logout(){
 sessionStorage.removeItem("loggedIn"); location.href="login.html";
}
if(location.pathname.includes("dashboard")){
 if(sessionStorage.getItem("loggedIn")!=="true") location.href="login.html";
}