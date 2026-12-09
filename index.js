// for sing button
document.getElementById("btn-singin").addEventListener("click", () => {
  // for user input field value
  const userInput = document.getElementById("user");
  const userValue = userInput.value;
  //   console.log(userValue);

  // for password field value
  const passInput = document.getElementById("password");
  const passValue = passInput.value;
  //   console.log(passValue);

  //   for validation user name and password
  if (userValue === "admin" && passValue === "admin123") {
    alert("Login Successfully.");
    window.location.assign("home.html");
  } else {
    alert("Please provide valid Username and Password!!");
  }
});
