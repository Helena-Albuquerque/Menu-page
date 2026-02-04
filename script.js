const menu = [
  {
    id: 1,
    title: "buttermilk pancakes",
    category: "breakfast",
    price: 15.99,
    img: "./images/item-1.jpeg",
    desc: "Fluffy and tender with softly crisp edges, buttermilk pancakes are comfort on a plate. The batter, rich with real buttermilk, cooks up light and airy, with a subtle tang that balances the warmth of butter and vanilla. Each bite is moist and cloud-soft inside, golden on the outside, and perfect for soaking up melting butter and slow-pouring maple syrup. They’re cozy, indulgent, and quietly nostalgic—the kind of breakfast that makes you slow down and savor the morning. ",
  },
  {
    id: 2,
    title: "dinner double",
    category: "lunch",
    price: 13.99,
    img: "./images/item-2.jpeg",
    desc: "A classic double cheeseburger done right. Two juicy beef patties are stacked with melted cheese, crisp lettuce, ripe tomato, and our house sauce, all tucked into a soft toasted bun. It’s hearty, satisfying, and unapologetically comforting—the kind of lunch that hits every craving at once.",
  },
  {
    id: 3,
    title: "godzilla milkshake",
    category: "shakes",
    price: 6.99,
    img: "./images/item-3.jpeg",
    desc: "Big, bold, and impossible to ignore. This towering milkshake blends rich vanilla ice cream with chocolate syrup and crunchy toppings, finished with whipped cream for maximum indulgence. Thick, creamy, and wildly fun—perfect when you’re craving something extra.",
  },
  {
    id: 4,
    title: "country delight",
    category: "breakfast",
    price: 20.99,
    img: "./images/item-4.jpeg",
    desc: "A generous country-style breakfast that feels like a slow morning at home. Fluffy eggs, crispy potatoes, and savory sides come together in a warm, comforting plate that’s filling without being heavy. Familiar, cozy, and deeply satisfying.",
  },
  {
    id: 5,
    title: "egg attack",
    category: "lunch",
    price: 22.99,
    img: "./images/item-5.jpeg",
    desc: "A bold egg-loaded sandwich built for serious hunger. Soft bread holds layers of fluffy eggs, melted cheese, and savory fillings that balance richness and texture. Messy in the best way and packed with flavor from the first bite to the last.",
  },
  {
    id: 6,
    title: "oreo dream",
    category: "shakes",
    price: 18.99,
    img: "./images/item-6.jpeg",
    desc: "Creamy vanilla ice cream blended with crushed Oreo cookies for the ultimate cookies-and-cream moment. Thick, smooth, and studded with chocolatey crunch, this shake is pure dessert comfort in a glass.",
  },
  {
    id: 7,
    title: "bacon overflow",
    category: "breakfast",
    price: 8.99,
    img: "./images/item-7.jpeg",
    desc: "Crispy bacon takes center stage in this bold breakfast favorite. Salty, smoky, and perfectly cooked, it’s paired with classic morning sides for a simple yet deeply satisfying start to the day.",
  },
  {
    id: 8,
    title: "american classic",
    category: "lunch",
    price: 12.99,
    img: "./images/item-8.jpeg",
    desc: "A timeless lunch staple made with care. Juicy, well-seasoned, and served on a toasted bun with fresh toppings, this dish delivers familiar flavors done right. Simple, balanced, and always reliable.",
  },

  {
    id: 9,
    title: "steak dinner",
    category: "dinner",
    price: 39.99,
    img: "./images/item-10.jpeg",
    desc: "A comforting shake designed to keep you company. Smooth, creamy, and subtly sweet, it’s blended to be rich without overwhelming. The kind of treat you sip slowly, just enjoying the moment.",
  },
];
const sectionCenter = document.querySelector(".section-center");
const container = document.querySelector(".btn-container");

// load items
window.addEventListener("DOMContentLoaded", function () {
  displayMenuItems(menu);
  displayMenuButtons();
});

function displayMenuItems(menuItems) {
  let displayMenu = menuItems.map(function (item) {
    return `<article class="menu-item">
        <img src=${item.img} class="photo" alt=${item.title} />
        <div class="item-info">
          <header>
            <h4>${item.title} </h4>
            <h4 class="price">${item.price}€</h4>
          </header>
          <p class="item-text">
           ${item.desc} 
          </p>
        </div>
      </article>`;
  });
  displayMenu = displayMenu.join("");
  sectionCenter.innerHTML = displayMenu;
}
function displayMenuButtons() {
  const categories = menu.reduce(
    function (values, item) {
      if (!values.includes(item.category)) {
        values.push(item.category);
      }
      return values;
    },
    ["all"],
  );
  const categoryBtns = categories
    .map(function (category) {
      return `<button class="filter-btn" type="button" data-id="${category}">${category}</button>`;
    })
    .join("");
  container.innerHTML = categoryBtns;
  const filterBtns = document.querySelectorAll(".filter-btn");
  // filter items
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      const category = e.currentTarget.dataset.id;
      const menuCategory = menu.filter(function (menuItem) {
        //  console.log(menuItem.category);
        if (menuItem.category === category) {
          return menuItem;
        }
      });
      // console.log(menuCategory);
      if (category === "all") {
        displayMenuItems(menu);
      } else {
        displayMenuItems(menuCategory);
      }
    });
  });
}
