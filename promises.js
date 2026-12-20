function loginUser(username, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (username === "admin" && password === "1234") {
        resolve("✅ Login successful!");
      } else {
        reject("❌ Invalid credentials");
      }
    }, 2000);
  });
}

// Call the function
loginUser("admin", "1234")
  .then((msg) => console.log(msg))       // when resolved
  .catch((err) => console.log(err));     // when rejected

// ordering pizza with the help of promises same as last example
function orderPizza(pizzaType) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (pizzaType) {
        resolve(`✅ Your ${pizzaType} pizza is on the way!`);
      } else {
        reject("❌ Invalid pizza type");
      }
    }, 2000);
  });
}

// Call the function
orderPizza("Margherita")
  .then((msg) => console.log(msg))
  .catch((err) => console.log(err));


  // pr