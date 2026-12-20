// order.js

function placeOrder(food) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (food) {
        console.log(`📦 Order placed for: ${food}`);
        resolve(food);
      } else {
        reject("❌ No food item specified");
      }
    }, 1000);
  });
}

function processPayment(food) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`💳 Payment processed for ${food}`);
      resolve(food);
    }, 1000);
  });
}

function prepareOrder(food) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`🍳 ${food} is being prepared`);
      resolve(food);
    }, 1500);
  });
}

function deliverOrder(food) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`🚚 ${food} delivered successfully`);
      resolve();
    }, 1000);
  });
}
function revieworder(food) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`📝 Reviewing order for ${food}`);
      resolve();
    }, 1000);
  });
}

// Add this below the above functions in the same file

async function startOrder() {
  try {
    const food = await placeOrder("Paneer Butter Masala");
    await processPayment(food);
    await prepareOrder(food);
    await deliverOrder(food);
    await revieworder(food);
    console.log("✅ Order completed!");
  } catch (error) {
    console.error("❗ Error:", error);
  }
}

// adding new order to the system
 async function addNewOrder(food) {
  try {
    const placedFood = await placeOrder("naan");
    await processPayment(placedFood);
    await prepareOrder(placedFood);
    await deliverOrder(placedFood);
    await revieworder(placedFood);
    console.log("✅ New order completed!");
  } catch (error) {
    console.error("❗ Error:", error);
  }
}

// Call the function
addNewOrder("naan");
startOrder();
