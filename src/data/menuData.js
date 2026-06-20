import americano from "../assets/menu/americano.jpg";
import cappuccino from "../assets/menu/cappuccino.jpg";
import latte from "../assets/menu/latte.jpg";
import espresso from "../assets/menu/espresso.jpg";
import mocha from "../assets/menu/mocha.jpg";
import coldbrew from "../assets/menu/coldbrew.jpg";

import brownie from "../assets/menu/brownie.jpg";
import cheesecake from "../assets/menu/cheesecake.jpg";
import cookies from "../assets/menu/cookies.jpg";
import croissant from "../assets/menu/croissant.jpg";
import garlicBread from "../assets/menu/garlic-bread.jpg";
import muffin from "../assets/menu/muffin.jpg";

export const coffeeMenu = [
  {
    id: 1,
    image: espresso,
    title: "Espresso",
    price: "₹149",
    category: "Coffee",
    desc: "Strong and rich espresso made from freshly roasted beans.",
  },
  {
    id: 2,
    image: cappuccino,
    title: "Cappuccino",
    price: "₹199",
    category: "Coffee",
    desc: "Classic cappuccino with silky milk foam and bold coffee.",
  },
  {
    id: 3,
    image: latte,
    title: "Cafe Latte",
    price: "₹219",
    category: "Coffee",
    desc: "Smooth espresso blended with steamed creamy milk.",
  },
  {
    id: 4,
    image: americano,
    title: "Americano",
    price: "₹179",
    category: "Coffee",
    desc: "Fresh espresso topped with hot water for a balanced taste.",
  },
  {
    id: 5,
    image: mocha,
    title: "Mocha",
    price: "₹229",
    category: "Coffee",
    desc: "Chocolate infused coffee topped with rich milk foam.",
  },
  {
    id: 6,
    image: coldbrew,
    title: "Cold Brew",
    price: "₹249",
    category: "Coffee",
    desc: "Slow brewed coffee served chilled and refreshing.",
  },
];

export const bakeryMenu = [
  {
    id: 7,
    image: croissant,
    title: "Butter Croissant",
    price: "₹129",
    category: "Bakery",
    desc: "Freshly baked flaky croissant with buttery layers.",
  },
  {
    id: 8,
    image: brownie,
    title: "Chocolate Brownie",
    price: "₹149",
    category: "Bakery",
    desc: "Rich chocolate brownie with a soft gooey center.",
  },
  {
    id: 9,
    image: cheesecake,
    title: "Cheesecake",
    price: "₹249",
    category: "Bakery",
    desc: "Creamy cheesecake crafted with premium ingredients.",
  },
  {
    id: 10,
    image: cookies,
    title: "Fresh Cookies",
    price: "₹99",
    category: "Bakery",
    desc: "Crispy outside and soft inside, baked fresh daily.",
  },
  {
    id: 11,
    image: garlicBread,
    title: "Garlic Bread",
    price: "₹179",
    category: "Bakery",
    desc: "Toasted artisan bread infused with garlic butter.",
  },
  {
    id: 12,
    image: muffin,
    title: "Blueberry Muffin",
    price: "₹139",
    category: "Bakery",
    desc: "Soft muffin loaded with juicy blueberries.",
  },
];

export const allMenuItems = [
  ...coffeeMenu,
  ...bakeryMenu,
];