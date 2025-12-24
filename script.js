// const counters = document.querySelectorAll(".counter");

// counters.forEach((counter) => {
//   const target = +counter.getAttribute("data-target");
//   let count = 0;

//   const updateCount = () => {
//     const increment = target / 100;

//     if (count < target) {
//       count += increment;
//       counter.innerText = Math.ceil(count);
//       setTimeout(updateCount, 20);
//     } else {
//       counter.innerText = target;
//     }
//   };

//   updateCount();
// });

const counters = document.querySelectorAll(".counter");
const demo = document.getElementById("demo");

counters.forEach((counter) => {
  // const target = //database value
  const target = +counter.getAttribute("data-target");
  let count = 0;

  const updateCount = () => {
    const increment = target / 200;
    if (count < target) {
      count += increment;
      counter.innerText = Math.ceil(count);
      setTimeout(updateCount, 10);
    } else {
      counter.innerText = target;
    }
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      console.log(entry);
      if (entry.isIntersecting) {
        updateCount();
        observer.unobserve(counter);
      }
    });
  });

  observer.observe(counter);
});

const products = [
  {
    name: "Laptop",
    title: "High Performance Laptop for Developers",
    image:
      "https://www.startech.com.bd/image/cache/catalog/laptop/hp-laptop/15-fd0288tu/15-fd0288tu-01-228x228.webp",
  },
  {
    name: "Smartphone",
    title: "Latest Android Smartphone",
    image:
      "https://images.unsplash.com/photo-1491472253230-a044054ca35f?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bGFwdG9wJTIwY29tcHV0ZXJ8ZW58MHx8MHx8fDA%3D",
  },
  {
    name: "Headphone",
    title: "Noise Cancelling Wireless Headphone",
    image: "https://via.placeholder.com/300x200?text=Headphone",
  },
  {
    name: "Smart Watch",
    title: "Waterproof Smart Watch",
    image: "https://via.placeholder.com/300x200?text=Smart+Watch",
  },
  {
    name: "Camera",
    title: "Professional DSLR Camera",
    image: "https://via.placeholder.com/300x200?text=Camera",
  },
  {
    name: "Keyboard",
    title: "Mechanical RGB Keyboard",
    image: "https://via.placeholder.com/300x200?text=Keyboard",
  },
  {
    name: "Mouse",
    title: "Wireless Gaming Mouse",
    image: "https://via.placeholder.com/300x200?text=Mouse",
  },
  {
    name: "Monitor",
    title: "27 Inch 4K Monitor",
    image: "https://via.placeholder.com/300x200?text=Monitor",
  },
  {
    name: "Speaker",
    title: "Bluetooth Portable Speaker",
    image: "https://via.placeholder.com/300x200?text=Speaker",
  },
  {
    name: "Tablet",
    title: "Android Tablet for Study",
    image: "https://via.placeholder.com/300x200?text=Tablet",
  },
  {
    name: "Power Bank",
    title: "Fast Charging Power Bank",
    image: "https://via.placeholder.com/300x200?text=Power+Bank",
  },
  {
    name: "Router",
    title: "High Speed WiFi Router",
    image: "https://via.placeholder.com/300x200?text=Router",
  },
  {
    name: "Laptop",
    title: "High Performance Laptop for Developers",
    image:
      "https://www.startech.com.bd/image/cache/catalog/laptop/hp-laptop/15-fd0288tu/15-fd0288tu-01-228x228.webp",
  },
  {
    name: "Smartphone",
    title: "Latest Android Smartphone",
    image:
      "https://images.unsplash.com/photo-1491472253230-a044054ca35f?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bGFwdG9wJTIwY29tcHV0ZXJ8ZW58MHx8MHx8fDA%3D",
  },
  {
    name: "Headphone",
    title: "Noise Cancelling Wireless Headphone",
    image: "https://via.placeholder.com/300x200?text=Headphone",
  },
  {
    name: "Smart Watch",
    title: "Waterproof Smart Watch",
    image: "https://via.placeholder.com/300x200?text=Smart+Watch",
  },
  {
    name: "Camera",
    title: "Professional DSLR Camera",
    image: "https://via.placeholder.com/300x200?text=Camera",
  },
  {
    name: "Keyboard",
    title: "Mechanical RGB Keyboard",
    image: "https://via.placeholder.com/300x200?text=Keyboard",
  },
  {
    name: "Mouse",
    title: "Wireless Gaming Mouse",
    image: "https://via.placeholder.com/300x200?text=Mouse",
  },
  {
    name: "Monitor",
    title: "27 Inch 4K Monitor",
    image: "https://via.placeholder.com/300x200?text=Monitor",
  },
  {
    name: "Speaker",
    title: "Bluetooth Portable Speaker",
    image: "https://via.placeholder.com/300x200?text=Speaker",
  },
  {
    name: "Tablet",
    title: "Android Tablet for Study",
    image: "https://via.placeholder.com/300x200?text=Tablet",
  },
  {
    name: "Power Bank",
    title: "Fast Charging Power Bank",
    image: "https://via.placeholder.com/300x200?text=Power+Bank",
  },
  {
    name: "Router",
    title: "High Speed WiFi Router",
    image: "https://via.placeholder.com/300x200?text=Router",
  },
];

const productContainer = document.getElementById("productContainer");

products.forEach((product) => {
  const productCard = `<div class="card bg-base-100 w-96 shadow-sm">
        <figure>
          <img
            src="${product.image}"
            alt="Shoes"
          />
        </figure>
        <div class="card-body">
          <h2 class="card-title">${product.name}</h2>
          <p>
          ${product.title}
          </p>
          <div class="card-actions justify-end">
            <button class="btn btn-primary">Buy Now</button>
          </div>
        </div>
      </div>`;

  productContainer.innerHTML += productCard;
});
