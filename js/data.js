window.SHOP = {
"name": "Confection Affection",
"short": "Confection Affection",
"usp": [
"Two shops: Stroud and Nailsworth",
"UK delivery from £4.50",
"Call us: <a href=\"tel:+441453755777\">01453 755777</a>"
],
"types": {
"choc": "Single chocolates",
"jar": "From the jars",
"bag": "Bags and cones",
"fudge": "Fudge and more",
"gift": "Gifts"
},
"tags": {},
"tagh": "",
"prices": {},
"mega": [
[
"build.html",
"hero.jpg",
"Fill a chocolate box"
],
[
"shop.html?type=jar",
"jars.jpg",
"From the jars"
]
],
"nav": [
[
"Fill a box",
"build.html"
],
[
"Chocolates",
"shop.html?type=choc"
],
[
"Jars",
"shop.html?type=jar"
],
[
"Bags and cones",
"shop.html?type=bag"
],
[
"Gifts",
"shop.html?type=gift"
],
[
"Our shops",
"visit.html"
]
],
"foot": "Made with love. Eaten without sharing.",
"contact": "4 Threadneedle Street<br>Stroud GL5 1AF<br><a href=\"tel:+441453755777\">01453 755777</a><br><br>7a Fountain Street<br>Nailsworth GL6 0BL<br><a href=\"tel:+441453798378\">01453 798378</a><br><a href=\"mailto:onlineshop@confectionaffection.co.uk\">onlineshop@confectionaffection.co.uk</a>",
"home": [
{
"s": "hero",
"img": "hero.jpg",
"alt": "Belgian chocolates shaped like sprouts, owls, donuts, pumpkins and hearts",
"h": "Yes, that’s a chocolate sprout",
"p": "Pick your favourites, one by one. The gnome house goes quickly.",
"a": [
[
"Fill a box",
"build.html"
],
[
"See the chocolates",
"shop.html?type=choc"
]
]
},
{
"s": "rail",
"h": "One won’t hurt",
"type": "choc",
"all": "shop.html?type=choc"
},
{
"s": "split",
"build": 1,
"h": "No more boring ones left in the tray",
"p": "You choose every single chocolate. Boxes of 8, 12 or 18.",
"a": [
[
"Fill a box",
"build.html"
]
]
},
{
"s": "rail",
"h": "Pass us the jar",
"type": "jar",
"all": "shop.html?type=jar"
},
{
"s": "story",
"img": "jars.jpg",
"alt": "A long wall of white shelves filled with sweet jars",
"h": "Take your time. We’ve got 220 jars.",
"p": "That’s just Stroud. There are over 100 more in Nailsworth.",
"a": [
[
"Our shops",
"visit.html"
]
]
},
{
"s": "rail",
"h": "A pound well spent",
"type": "bag",
"all": "shop.html?type=bag"
},
{
"s": "band",
"h": "We love you too",
"p": "Opened in Stroud on 22 September 2007. Still not bored of fudge.",
"a": [
[
"See the fudge",
"shop.html?type=fudge"
]
]
}
],
"pages": {
"visit": {
"t": "Our shops",
"s": [
{
"s": "hero",
"img": "room.jpg",
"alt": "Inside the Nailsworth shop, with a pink counter, a brown heart and a chocolate fridge",
"h": "Follow the pink",
"p": "Two shops, 14 ice creams in Nailsworth, and even ice cream for dogs.",
"a": [
[
"Directions to Stroud",
"https://maps.apple.com/?daddr=4+Threadneedle+Street%2C+Stroud+GL5+1AF"
],
[
"Directions to Nailsworth",
"https://maps.apple.com/?daddr=7a+Fountain+Street%2C+Nailsworth+GL6+0BL"
]
]
},
{
"s": "text",
"h": "When we’re open",
"p": [
"Stroud, 4 Threadneedle Street: Monday to Saturday 9am to 5pm, Sunday 11am to 3pm.",
"Nailsworth, 7a Fountain Street: Monday to Saturday 9:15am to 4:45pm. Closed on Sundays, so come to Stroud.",
"Both shops close on bank holidays."
]
},
{
"s": "story",
"img": "fridge.jpg",
"alt": "The chocolate fridge, with trays of loose Belgian chocolates",
"h": "Meet the fridge",
"p": "Over 70 loose Belgian chocolates live in it. It’s the best-looking fridge in Stroud.",
"a": [
[
"Fill a box",
"build.html"
]
]
}
]
}
},
"intro": {
"all": "A small taste of a very big shop.",
"choc": "Buy one. Nobody’s judging. Nobody buys one.",
"jar": "Over 220 jars in Stroud. These are sold by the 100g.",
"bag": "Our own bags. Most are still £1.",
"fudge": "Soft squares for hard days.",
"gift": "For people who already have socks."
},
"allh": "All the sweets",
"shopimg": {
"all": "jars.jpg",
"choc": "fridge.jpg",
"jar": "jars.jpg",
"bag": "bags.jpg",
"fudge": "fudge.jpg",
"gift": "room.jpg"
},
"info": [
[
"How much is delivery?",
"It goes by weight. Bronze is from £4.50 (4 to 7 working days), Silver from £6.50 (2 to 4), and Gold from £7, usually the next day after we send it. UK only."
],
[
"Gluten free, vegan, sugar free?",
"We have all of them. Look for the coloured dots on our shelf labels."
],
[
"Allergies",
"Please call <a href=\"tel:+441453755777\">01453 755777</a> before you order."
]
],
"pnote": "",
"build": {
"name": "Fill a chocolate box",
"item": "Chocolate box",
"cta": "Fill a box",
"start": "Choose a box",
"intro": "Pick a box, then fill it one chocolate at a time. You pay for each one.",
"link": [
"choc",
"gift"
],
"view": "cups",
"cols": {
"8": 4,
"12": 4,
"18": 6
},
"steps": [
{
"k": "size",
"title": "How big a box?",
"opts": [
[
"8 chocolates",
1.6,
8,
"A thank you"
],
[
"12 chocolates",
1.75,
12,
"A big thank you"
],
[
"18 chocolates",
1.95,
18,
"An apology"
]
]
},
{
"k": "fill",
"title": "Fill your box",
"label": "Chocolates",
"opts": [
[
"Blackberry and pistachio cup",
"s0.jpg",
0.89
],
[
"Apricot cream",
"s1.jpg",
0.95
],
[
"Lemon cream",
"s2.jpg",
0.95
],
[
"Lime cream",
"s3.jpg",
0.95
],
[
"Raspberry and cranberry cream",
"s4.jpg",
0.95
],
[
"Passion fruit dome",
"s5.jpg",
0.89
],
[
"Passion fruit cup",
"s6.jpg",
0.95
],
[
"Strawberry cream",
"s7.jpg",
0.95
],
[
"Rose cream",
"s8.jpg",
0.59
],
[
"Violet cream",
"s9.jpg",
0.59
],
[
"Arty salted caramel",
"s10.jpg",
1.4
],
[
"Sea salt caramel",
"s11.jpg",
0.75
],
[
"Pink heart caramel",
"s12.jpg",
1.0
],
[
"Dulce de leche",
"s13.jpg",
0.95
],
[
"Caramel ganache",
"s14.jpg",
1.0
],
[
"Brownie",
"s15.jpg",
0.95
],
[
"Brussels sprout truffle",
"s16.jpg",
0.95
],
[
"Mushroom",
"s17.jpg",
0.89
],
[
"Acorn",
"s18.jpg",
1.0
],
[
"Praline pumpkin",
"s19.jpg",
1.15
],
[
"Little sheep",
"s20.jpg",
0.5
],
[
"Solid hedgehog",
"s21.jpg",
1.85
],
[
"Ollie Owl",
"s22.jpg",
1.59
],
[
"Gnome house",
"s23.jpg",
1.4
],
[
"Vanilla creme donut",
"s24.jpg",
1.25
],
[
"Blueberry cupcake",
"s25.jpg",
1.4
],
[
"Raspberry frozen yoghurt",
"s26.jpg",
1.09
],
[
"Christmas present cupcake",
"s27.jpg",
1.4
]
],
"groups": {
"Fruity": [
0,
1,
2,
3,
4,
5,
6,
7,
8,
9
],
"Caramel and fudgy": [
10,
11,
12,
13,
14,
15
],
"Silly shapes": [
16,
17,
18,
19,
20,
21,
22,
23
],
"Cakes": [
24,
25,
26,
27
]
}
},
{
"k": "msg",
"title": "Add a note?",
"label": "Your note",
"max": 50,
"ideas": [
"The sprout is yours",
"Happy birthday, Mum",
"Sorry about the car"
],
"note": "We’ll tuck it inside."
}
],
"sample": {
"s": 1,
"f": [
16,
23,
1,
12,
0,
24,
19,
5,
25,
2,
22,
4
],
"p": {},
"m": "The sprout is yours"
}
},
"key": "confection",
"products": [
{
"n": "Brussels sprout truffle",
"t": "choc",
"p": 0.95,
"d": "The only sprout anyone asks for twice.",
"id": "brussels-sprout-truffle",
"i": [
"brussels-sprout-truffle.jpg"
]
},
{
"n": "Gnome house",
"t": "choc",
"p": 1.4,
"d": "He’s out. Eat the house.",
"id": "gnome-house",
"i": [
"gnome-house.jpg"
]
},
{
"n": "Solid chocolate hedgehog",
"t": "choc",
"p": 1.85,
"d": "No filling. No prickles. All hedgehog.",
"id": "solid-chocolate-hedgehog",
"i": [
"solid-chocolate-hedgehog.jpg"
]
},
{
"n": "Pink heart caramel",
"t": "choc",
"p": 1.0,
"d": "Say it with caramel.",
"id": "pink-heart-caramel",
"i": [
"pink-heart-caramel.jpg"
]
},
{
"n": "Vanilla creme donut",
"t": "choc",
"p": 1.25,
"d": "One bite. No crumbs. No evidence.",
"id": "vanilla-creme-donut",
"i": [
"vanilla-creme-donut.jpg"
]
},
{
"n": "Milk chocolate praline pumpkin",
"t": "choc",
"p": 1.15,
"d": "Too small to carve.",
"id": "milk-chocolate-praline-pumpkin",
"i": [
"milk-chocolate-praline-pumpkin.jpg"
]
},
{
"n": "Ollie Owl",
"t": "choc",
"p": 1.59,
"d": "Crispy creme inside. Very wise.",
"id": "ollie-owl",
"i": [
"ollie-owl.jpg"
]
},
{
"n": "Passion fruit dome",
"t": "choc",
"p": 0.89,
"d": "Shiny and slightly smug.",
"id": "passion-fruit-dome",
"i": [
"passion-fruit-dome.jpg"
]
},
{
"n": "Blue raspberry bon bons, 100g",
"t": "jar",
"p": 1.49,
"d": "Not found in nature.",
"id": "blue-raspberry-bon-bons-100g",
"i": [
"blue-raspberry-bon-bons-100g.jpg"
]
},
{
"n": "Strawberry bon bons, 100g",
"t": "jar",
"p": 1.49,
"d": "Dusty fingers guaranteed.",
"id": "strawberry-bon-bons-100g",
"i": [
"strawberry-bon-bons-100g.jpg"
]
},
{
"n": "Rosy apples, 100g",
"t": "jar",
"p": 1.49,
"d": "One of your five a day? No.",
"id": "rosy-apples-100g",
"i": [
"rosy-apples-100g.jpg"
]
},
{
"n": "Kola kubes, 100g",
"t": "jar",
"p": 1.49,
"d": "We didn’t spell it. We just sell it.",
"id": "kola-kubes-100g",
"i": [
"kola-kubes-100g.jpg"
]
},
{
"n": "Yorkshire mixture, 100g",
"t": "jar",
"p": 1.69,
"d": "Every sweet a different shape. Very Yorkshire.",
"id": "yorkshire-mixture-100g",
"i": [
"yorkshire-mixture-100g.jpg"
]
},
{
"n": "Edinburgh rock, 100g",
"t": "jar",
"p": 1.99,
"d": "Softer than Edinburgh.",
"id": "edinburgh-rock-100g",
"i": [
"edinburgh-rock-100g.jpg"
]
},
{
"n": "Tom thumb, 100g",
"t": "jar",
"p": 1.69,
"d": "Small drops. Big handfuls.",
"id": "tom-thumb-100g",
"i": [
"tom-thumb-100g.jpg"
]
},
{
"n": "Berwick cockles, 100g",
"t": "jar",
"p": 2.25,
"d": "Not from the sea. Promise.",
"id": "berwick-cockles-100g",
"i": [
"berwick-cockles-100g.jpg"
]
},
{
"n": "Dutch liquorice cats, 100g",
"t": "jar",
"p": 2.45,
"d": "Nine lives. About four minutes.",
"id": "dutch-liquorice-cats-100g",
"i": [
"dutch-liquorice-cats-100g.jpg"
]
},
{
"n": "Fish ’n’ chips, 85g",
"t": "bag",
"p": 1.0,
"d": "No vinegar needed.",
"id": "fish-n-chips-85g",
"i": [
"fish-n-chips-85g.jpg"
]
},
{
"n": "Fried eggs, 80g",
"t": "bag",
"p": 1.0,
"d": "Breakfast, technically.",
"id": "fried-eggs-80g",
"i": [
"fried-eggs-80g.jpg"
]
},
{
"n": "White mice, 80g",
"t": "bag",
"p": 1.0,
"d": "The only mice we allow in the shop.",
"id": "white-mice-80g",
"i": [
"white-mice-80g.jpg"
]
},
{
"n": "Heart throbs, 80g",
"t": "bag",
"p": 1.0,
"d": "For somebody you like. Or you.",
"id": "heart-throbs-80g",
"i": [
"heart-throbs-80g.jpg"
]
},
{
"n": "Melon slices, 85g",
"t": "bag",
"p": 1.0,
"d": "The seedless kind.",
"id": "melon-slices-85g",
"i": [
"melon-slices-85g.jpg"
]
},
{
"n": "Cola bottles, 80g",
"t": "bag",
"p": 1.0,
"d": "No opener required.",
"id": "cola-bottles-80g",
"i": [
"cola-bottles-80g.jpg"
]
},
{
"n": "Jelly mix cone, 300g",
"t": "bag",
"p": 4.0,
"d": "A party bag that skipped the plastic whistle.",
"id": "jelly-mix-cone-300g",
"i": [
"jelly-mix-cone-300g.jpg"
]
},
{
"n": "Vegetarian mix cone, 300g",
"t": "bag",
"p": 4.75,
"d": "All the fun, none of the gelatine.",
"id": "vegetarian-mix-cone-300g",
"i": [
"vegetarian-mix-cone-300g.jpg"
]
},
{
"n": "Jaffa Cake fudge, 100g",
"t": "fudge",
"p": 1.69,
"d": "Cake or biscuit? Fudge.",
"id": "jaffa-cake-fudge-100g",
"i": [
"jaffa-cake-fudge-100g.jpg"
]
},
{
"n": "Nutty split fudge, 100g",
"t": "fudge",
"p": 1.69,
"d": "Two layers. No arguments.",
"id": "nutty-split-fudge-100g",
"i": [
"nutty-split-fudge-100g.jpg"
]
},
{
"n": "Clotted cream fudge, 100g",
"t": "fudge",
"p": 1.99,
"d": "As West Country as it gets.",
"id": "clotted-cream-fudge-100g",
"i": [
"clotted-cream-fudge-100g.jpg"
]
},
{
"n": "Rum ’n’ raisin fudge, 100g",
"t": "fudge",
"p": 1.99,
"d": "For grown-up Tuesdays.",
"id": "rum-n-raisin-fudge-100g",
"i": [
"rum-n-raisin-fudge-100g.jpg"
]
},
{
"n": "Rose flavour Turkish delight, 100g",
"t": "fudge",
"p": 1.99,
"d": "Sugar on your jumper. Every time.",
"id": "rose-flavour-turkish-delight-100g",
"i": [
"rose-flavour-turkish-delight-100g.jpg"
]
},
{
"n": "Milk chocolate handbag",
"t": "gift",
"p": 7.99,
"d": "Goes with everything. Doesn’t go in the sun.",
"id": "milk-chocolate-handbag",
"i": [
"milk-chocolate-handbag.jpg"
]
},
{
"n": "Milk chocolate paw prints",
"t": "gift",
"p": 7.99,
"d": "For people who love dogs. Not for dogs.",
"id": "milk-chocolate-paw-prints",
"i": [
"milk-chocolate-paw-prints.jpg"
]
},
{
"n": "Milk chocolate bee, 18g",
"t": "gift",
"p": 1.95,
"d": "Won’t sting. Won’t last.",
"id": "milk-chocolate-bee-18g",
"i": [
"milk-chocolate-bee-18g.jpg"
]
},
{
"n": "Marzipan fruits, 150g",
"t": "gift",
"p": 14.99,
"d": "A fruit basket, only better.",
"id": "marzipan-fruits-150g",
"i": [
"marzipan-fruits-150g.jpg"
]
},
{
"n": "Chocolate sardines, 24g",
"t": "gift",
"p": 3.25,
"d": "Nobody will pinch these from the cupboard.",
"id": "chocolate-sardines-24g",
"i": [
"chocolate-sardines-24g.jpg"
]
}
],
"logo": [
"logo.png",
480,
88
]
};
