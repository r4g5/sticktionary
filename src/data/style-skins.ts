import type { ImageSource } from 'expo-image';
import { STYLE_MANIFESTS } from '@/data/style-manifests';
import type { ArtStyleId, VocabWord } from '@/types/vocab';

export type StickerImageAsset = ImageSource | number;

const CUTE_KAWAII_SKINS: Record<string, StickerImageAsset> = {
  // Fruit & Veg (Part 1)
  apple: require('../../assets/stickers/cute-kawaii/fruit-and-veg/apple.webp'),
  banana: require('../../assets/stickers/cute-kawaii/fruit-and-veg/banana.webp'),
  carrot: require('../../assets/stickers/cute-kawaii/fruit-and-veg/carrot.webp'),
  broccoli: require('../../assets/stickers/cute-kawaii/fruit-and-veg/broccoli.webp'),
  strawberry: require('../../assets/stickers/cute-kawaii/fruit-and-veg/strawberry.webp'),
  avocado: require('../../assets/stickers/cute-kawaii/fruit-and-veg/avocado.webp'),
  grapes: require('../../assets/stickers/cute-kawaii/fruit-and-veg/grapes.webp'),
  corn: require('../../assets/stickers/cute-kawaii/fruit-and-veg/corn.webp'),
  watermelon: require('../../assets/stickers/cute-kawaii/fruit-and-veg/watermelon.webp'),

  // Fruit & Veg (Part 2)
  orange: require('../../assets/stickers/cute-kawaii/fruit-and-veg-2/orange.webp'),
  lemon: require('../../assets/stickers/cute-kawaii/fruit-and-veg-2/lemon.webp'),
  tomato: require('../../assets/stickers/cute-kawaii/fruit-and-veg-2/tomato.webp'),
  potato: require('../../assets/stickers/cute-kawaii/fruit-and-veg-2/potato.webp'),
  onion: require('../../assets/stickers/cute-kawaii/fruit-and-veg-2/onion.webp'),
  pepper: require('../../assets/stickers/cute-kawaii/fruit-and-veg-2/pepper.webp'),
  cucumber: require('../../assets/stickers/cute-kawaii/fruit-and-veg-2/cucumber.webp'),
  mushroom: require('../../assets/stickers/cute-kawaii/fruit-and-veg-2/mushroom.webp'),
  pear: require('../../assets/stickers/cute-kawaii/fruit-and-veg-2/pear.webp'),

  // Fruit & Veg (Part 3)
  cherry: require('../../assets/stickers/cute-kawaii/fruit-and-veg-3/cherry.webp'),
  peach: require('../../assets/stickers/cute-kawaii/fruit-and-veg-3/peach.webp'),
  pumpkin: require('../../assets/stickers/cute-kawaii/fruit-and-veg-3/pumpkin.webp'),
  eggplant: require('../../assets/stickers/cute-kawaii/fruit-and-veg-3/eggplant.webp'),
  garlic: require('../../assets/stickers/cute-kawaii/fruit-and-veg-3/garlic.webp'),
  lettuce: require('../../assets/stickers/cute-kawaii/fruit-and-veg-3/lettuce.webp'),
  radish: require('../../assets/stickers/cute-kawaii/fruit-and-veg-3/radish.webp'),
  pea: require('../../assets/stickers/cute-kawaii/fruit-and-veg-3/pea.webp'),
  celery: require('../../assets/stickers/cute-kawaii/fruit-and-veg-3/celery.webp'),

  // Café & Bakery
  coffee: require('../../assets/stickers/cute-kawaii/cafe-and-bakery/coffee.webp'),
  tea: require('../../assets/stickers/cute-kawaii/cafe-and-bakery/tea.webp'),
  croissant: require('../../assets/stickers/cute-kawaii/cafe-and-bakery/croissant.webp'),
  donut: require('../../assets/stickers/cute-kawaii/cafe-and-bakery/donut.webp'),
  cupcake: require('../../assets/stickers/cute-kawaii/cafe-and-bakery/cupcake.webp'),
  milk: require('../../assets/stickers/cute-kawaii/cafe-and-bakery/milk.webp'),
  juice: require('../../assets/stickers/cute-kawaii/cafe-and-bakery/juice.webp'),
  bread: require('../../assets/stickers/cute-kawaii/cafe-and-bakery/bread.webp'),
  cheese: require('../../assets/stickers/cute-kawaii/cafe-and-bakery/cheese.webp'),

  // Meals & Street Food
  pizza: require('../../assets/stickers/cute-kawaii/meals-and-street-food/pizza.webp'),
  burger: require('../../assets/stickers/cute-kawaii/meals-and-street-food/burger.webp'),
  sushi: require('../../assets/stickers/cute-kawaii/meals-and-street-food/sushi.webp'),
  taco: require('../../assets/stickers/cute-kawaii/meals-and-street-food/taco.webp'),
  noodles: require('../../assets/stickers/cute-kawaii/meals-and-street-food/noodles.webp'),
  salad: require('../../assets/stickers/cute-kawaii/meals-and-street-food/salad.webp'),
  sandwich: require('../../assets/stickers/cute-kawaii/meals-and-street-food/sandwich.webp'),
  soup: require('../../assets/stickers/cute-kawaii/meals-and-street-food/soup.webp'),
  fries: require('../../assets/stickers/cute-kawaii/meals-and-street-food/fries.webp'),

  // Kitchen Gear
  fork: require('../../assets/stickers/cute-kawaii/kitchen-gear/fork.webp'),
  spoon: require('../../assets/stickers/cute-kawaii/kitchen-gear/spoon.webp'),
  knife: require('../../assets/stickers/cute-kawaii/kitchen-gear/knife.webp'),
  mug: require('../../assets/stickers/cute-kawaii/kitchen-gear/mug.webp'),
  teapot: require('../../assets/stickers/cute-kawaii/kitchen-gear/teapot.webp'),
  pan: require('../../assets/stickers/cute-kawaii/kitchen-gear/pan.webp'),
  blender: require('../../assets/stickers/cute-kawaii/kitchen-gear/blender.webp'),
  kettle: require('../../assets/stickers/cute-kawaii/kitchen-gear/kettle.webp'),
  whisk: require('../../assets/stickers/cute-kawaii/kitchen-gear/whisk.webp'),

  // Desserts & Sweets
  cake: require('../../assets/stickers/cute-kawaii/desserts-and-sweets/cake.webp'),
  icecream: require('../../assets/stickers/cute-kawaii/desserts-and-sweets/icecream.webp'),
  cookie: require('../../assets/stickers/cute-kawaii/desserts-and-sweets/cookie.webp'),
  pancake: require('../../assets/stickers/cute-kawaii/desserts-and-sweets/pancake.webp'),
  waffle: require('../../assets/stickers/cute-kawaii/desserts-and-sweets/waffle.webp'),
  chocolate: require('../../assets/stickers/cute-kawaii/desserts-and-sweets/chocolate.webp'),
  lollipop: require('../../assets/stickers/cute-kawaii/desserts-and-sweets/lollipop.webp'),
  honey: require('../../assets/stickers/cute-kawaii/desserts-and-sweets/honey.webp'),
  popcorn: require('../../assets/stickers/cute-kawaii/desserts-and-sweets/popcorn.webp'),

  // Exotic Fruit
  dragonfruit: require('../../assets/stickers/cute-kawaii/exotic-fruit/dragonfruit.webp'),
  pomegranate: require('../../assets/stickers/cute-kawaii/exotic-fruit/pomegranate.webp'),
  papaya: require('../../assets/stickers/cute-kawaii/exotic-fruit/papaya.webp'),
  kiwi: require('../../assets/stickers/cute-kawaii/exotic-fruit/kiwi.webp'),
  mango: require('../../assets/stickers/cute-kawaii/exotic-fruit/mango.webp'),
  pineapple: require('../../assets/stickers/cute-kawaii/exotic-fruit/pineapple.webp'),
  coconut: require('../../assets/stickers/cute-kawaii/exotic-fruit/coconut.webp'),
  fig: require('../../assets/stickers/cute-kawaii/exotic-fruit/fig.webp'),
  lychee: require('../../assets/stickers/cute-kawaii/exotic-fruit/lychee.webp'),

  // Supermarket & Pantry
  yogurt: require('../../assets/stickers/cute-kawaii/supermarket-and-pantry/yogurt.webp'),
  soda: require('../../assets/stickers/cute-kawaii/supermarket-and-pantry/soda.webp'),
  peanutbutter: require('../../assets/stickers/cute-kawaii/supermarket-and-pantry/peanutbutter.webp'),
  jam: require('../../assets/stickers/cute-kawaii/supermarket-and-pantry/jam.webp'),
  butter: require('../../assets/stickers/cute-kawaii/supermarket-and-pantry/butter.webp'),
  oliveoil: require('../../assets/stickers/cute-kawaii/supermarket-and-pantry/oliveoil.webp'),
  cereal: require('../../assets/stickers/cute-kawaii/supermarket-and-pantry/cereal.webp'),
  flour: require('../../assets/stickers/cute-kawaii/supermarket-and-pantry/flour.webp'),
  ketchup: require('../../assets/stickers/cute-kawaii/supermarket-and-pantry/ketchup.webp'),

  // Pets & Farm
  dog: require('../../assets/stickers/cute-kawaii/pets-and-farm/dog.webp'),
  cat: require('../../assets/stickers/cute-kawaii/pets-and-farm/cat.webp'),
  rabbit: require('../../assets/stickers/cute-kawaii/pets-and-farm/rabbit.webp'),
  goldfish: require('../../assets/stickers/cute-kawaii/pets-and-farm/goldfish.webp'),
  parrot: require('../../assets/stickers/cute-kawaii/pets-and-farm/parrot.webp'),
  cow: require('../../assets/stickers/cute-kawaii/pets-and-farm/cow.webp'),
  pig: require('../../assets/stickers/cute-kawaii/pets-and-farm/pig.webp'),
  chicken: require('../../assets/stickers/cute-kawaii/pets-and-farm/chicken.webp'),
  horse: require('../../assets/stickers/cute-kawaii/pets-and-farm/horse.webp'),

  // Wild & Forest
  fox: require('../../assets/stickers/cute-kawaii/wild-and-forest/fox.webp'),
  bear: require('../../assets/stickers/cute-kawaii/wild-and-forest/bear.webp'),
  owl: require('../../assets/stickers/cute-kawaii/wild-and-forest/owl.webp'),
  deer: require('../../assets/stickers/cute-kawaii/wild-and-forest/deer.webp'),
  squirrel: require('../../assets/stickers/cute-kawaii/wild-and-forest/squirrel.webp'),
  wolf: require('../../assets/stickers/cute-kawaii/wild-and-forest/wolf.webp'),
  hedgehog: require('../../assets/stickers/cute-kawaii/wild-and-forest/hedgehog.webp'),
  raccoon: require('../../assets/stickers/cute-kawaii/wild-and-forest/raccoon.webp'),
  frog: require('../../assets/stickers/cute-kawaii/wild-and-forest/frog.webp'),

  // Safari & Zoo
  lion: require('../../assets/stickers/cute-kawaii/safari-and-zoo/lion.webp'),
  elephant: require('../../assets/stickers/cute-kawaii/safari-and-zoo/elephant.webp'),
  giraffe: require('../../assets/stickers/cute-kawaii/safari-and-zoo/giraffe.webp'),
  zebra: require('../../assets/stickers/cute-kawaii/safari-and-zoo/zebra.webp'),
  monkey: require('../../assets/stickers/cute-kawaii/safari-and-zoo/monkey.webp'),
  tiger: require('../../assets/stickers/cute-kawaii/safari-and-zoo/tiger.webp'),
  penguin: require('../../assets/stickers/cute-kawaii/safari-and-zoo/penguin.webp'),
  kangaroo: require('../../assets/stickers/cute-kawaii/safari-and-zoo/kangaroo.webp'),
  panda: require('../../assets/stickers/cute-kawaii/safari-and-zoo/panda.webp'),

  // Ocean & Bugs
  whale: require('../../assets/stickers/cute-kawaii/ocean-and-bugs/whale.webp'),
  octopus: require('../../assets/stickers/cute-kawaii/ocean-and-bugs/octopus.webp'),
  shark: require('../../assets/stickers/cute-kawaii/ocean-and-bugs/shark.webp'),
  turtle: require('../../assets/stickers/cute-kawaii/ocean-and-bugs/turtle.webp'),
  crab: require('../../assets/stickers/cute-kawaii/ocean-and-bugs/crab.webp'),
  butterfly: require('../../assets/stickers/cute-kawaii/ocean-and-bugs/butterfly.webp'),
  bee: require('../../assets/stickers/cute-kawaii/ocean-and-bugs/bee.webp'),
  ladybug: require('../../assets/stickers/cute-kawaii/ocean-and-bugs/ladybug.webp'),
  snail: require('../../assets/stickers/cute-kawaii/ocean-and-bugs/snail.webp'),

  // Weather & Sky
  sun: require('../../assets/stickers/cute-kawaii/weather-and-sky/sun.webp'),
  rainbow: require('../../assets/stickers/cute-kawaii/weather-and-sky/rainbow.webp'),
  cloud: require('../../assets/stickers/cute-kawaii/weather-and-sky/cloud.webp'),
  lightning: require('../../assets/stickers/cute-kawaii/weather-and-sky/lightning.webp'),
  snowflake: require('../../assets/stickers/cute-kawaii/weather-and-sky/snowflake.webp'),
  tornado: require('../../assets/stickers/cute-kawaii/weather-and-sky/tornado.webp'),
  moon: require('../../assets/stickers/cute-kawaii/weather-and-sky/moon.webp'),
  volcano: require('../../assets/stickers/cute-kawaii/weather-and-sky/volcano.webp'),
  comet: require('../../assets/stickers/cute-kawaii/weather-and-sky/comet.webp'),

  // Exotic Wildlife
  flamingo: require('../../assets/stickers/cute-kawaii/exotic-wildlife/flamingo.webp'),
  chameleon: require('../../assets/stickers/cute-kawaii/exotic-wildlife/chameleon.webp'),
  toucan: require('../../assets/stickers/cute-kawaii/exotic-wildlife/toucan.webp'),
  platypus: require('../../assets/stickers/cute-kawaii/exotic-wildlife/platypus.webp'),
  sloth: require('../../assets/stickers/cute-kawaii/exotic-wildlife/sloth.webp'),
  peacock: require('../../assets/stickers/cute-kawaii/exotic-wildlife/peacock.webp'),
  jellyfish: require('../../assets/stickers/cute-kawaii/exotic-wildlife/jellyfish.webp'),
  seahorse: require('../../assets/stickers/cute-kawaii/exotic-wildlife/seahorse.webp'),
  axolotl: require('../../assets/stickers/cute-kawaii/exotic-wildlife/axolotl.webp'),

  // Everyday Wear
  shirt: require('../../assets/stickers/cute-kawaii/everyday-wear/shirt.webp'),
  jeans: require('../../assets/stickers/cute-kawaii/everyday-wear/jeans.webp'),
  dress: require('../../assets/stickers/cute-kawaii/everyday-wear/dress.webp'),
  jacket: require('../../assets/stickers/cute-kawaii/everyday-wear/jacket.webp'),
  sweater: require('../../assets/stickers/cute-kawaii/everyday-wear/sweater.webp'),
  shorts: require('../../assets/stickers/cute-kawaii/everyday-wear/shorts.webp'),
  skirt: require('../../assets/stickers/cute-kawaii/everyday-wear/skirt.webp'),
  socks: require('../../assets/stickers/cute-kawaii/everyday-wear/socks.webp'),
  sneakers: require('../../assets/stickers/cute-kawaii/everyday-wear/sneakers.webp'),

  // Accessories & Cold Gear
  hat: require('../../assets/stickers/cute-kawaii/weather-and-accessories/hat.webp'),
  scarf: require('../../assets/stickers/cute-kawaii/weather-and-accessories/scarf.webp'),
  gloves: require('../../assets/stickers/cute-kawaii/weather-and-accessories/gloves.webp'),
  boots: require('../../assets/stickers/cute-kawaii/weather-and-accessories/boots.webp'),
  sunglasses: require('../../assets/stickers/cute-kawaii/weather-and-accessories/sunglasses.webp'),
  watch: require('../../assets/stickers/cute-kawaii/weather-and-accessories/watch.webp'),
  umbrella: require('../../assets/stickers/cute-kawaii/weather-and-accessories/umbrella.webp'),
  belt: require('../../assets/stickers/cute-kawaii/weather-and-accessories/belt.webp'),
  backpack: require('../../assets/stickers/cute-kawaii/weather-and-accessories/backpack.webp'),

  // Parts of Clothing
  zipper: require('../../assets/stickers/cute-kawaii/parts-of-clothing/zipper.webp'),
  button: require('../../assets/stickers/cute-kawaii/parts-of-clothing/button.webp'),
  collar: require('../../assets/stickers/cute-kawaii/parts-of-clothing/collar.webp'),
  pocket: require('../../assets/stickers/cute-kawaii/parts-of-clothing/pocket.webp'),
  sleeve: require('../../assets/stickers/cute-kawaii/parts-of-clothing/sleeve.webp'),
  shoelace: require('../../assets/stickers/cute-kawaii/parts-of-clothing/shoelace.webp'),
  buckle: require('../../assets/stickers/cute-kawaii/parts-of-clothing/buckle.webp'),
  hood: require('../../assets/stickers/cute-kawaii/parts-of-clothing/hood.webp'),
  heel: require('../../assets/stickers/cute-kawaii/parts-of-clothing/heel.webp'),

  // Living & Bedroom
  sofa: require('../../assets/stickers/cute-kawaii/living-and-bedroom/sofa.webp'),
  bed: require('../../assets/stickers/cute-kawaii/living-and-bedroom/bed.webp'),
  lamp: require('../../assets/stickers/cute-kawaii/living-and-bedroom/lamp.webp'),
  chair: require('../../assets/stickers/cute-kawaii/living-and-bedroom/chair.webp'),
  pillow: require('../../assets/stickers/cute-kawaii/living-and-bedroom/pillow.webp'),
  clock: require('../../assets/stickers/cute-kawaii/living-and-bedroom/clock.webp'),
  rug: require('../../assets/stickers/cute-kawaii/living-and-bedroom/rug.webp'),
  bookshelf: require('../../assets/stickers/cute-kawaii/living-and-bedroom/bookshelf.webp'),
  candle: require('../../assets/stickers/cute-kawaii/living-and-bedroom/candle.webp'),

  // Bathroom & Self-Care
  toothbrush: require('../../assets/stickers/cute-kawaii/bathroom-and-care/toothbrush.webp'),
  soap: require('../../assets/stickers/cute-kawaii/bathroom-and-care/soap.webp'),
  towel: require('../../assets/stickers/cute-kawaii/bathroom-and-care/towel.webp'),
  comb: require('../../assets/stickers/cute-kawaii/bathroom-and-care/comb.webp'),
  mirror: require('../../assets/stickers/cute-kawaii/bathroom-and-care/mirror.webp'),
  bathtub: require('../../assets/stickers/cute-kawaii/bathroom-and-care/bathtub.webp'),
  shampoo: require('../../assets/stickers/cute-kawaii/bathroom-and-care/shampoo.webp'),
  sponge: require('../../assets/stickers/cute-kawaii/bathroom-and-care/sponge.webp'),
  hairdryer: require('../../assets/stickers/cute-kawaii/bathroom-and-care/hairdryer.webp'),

  // Tools & DIY
  hammer: require('../../assets/stickers/cute-kawaii/tools-and-diy/hammer.webp'),
  wrench: require('../../assets/stickers/cute-kawaii/tools-and-diy/wrench.webp'),
  screwdriver: require('../../assets/stickers/cute-kawaii/tools-and-diy/screwdriver.webp'),
  saw: require('../../assets/stickers/cute-kawaii/tools-and-diy/saw.webp'),
  ladder: require('../../assets/stickers/cute-kawaii/tools-and-diy/ladder.webp'),
  flashlight: require('../../assets/stickers/cute-kawaii/tools-and-diy/flashlight.webp'),
  padlock: require('../../assets/stickers/cute-kawaii/tools-and-diy/padlock.webp'),
  drill: require('../../assets/stickers/cute-kawaii/tools-and-diy/drill.webp'),
  paintroller: require('../../assets/stickers/cute-kawaii/tools-and-diy/paintroller.webp'),

  // Desk & Classroom
  pencil: require('../../assets/stickers/cute-kawaii/desk-and-school/pencil.webp'),
  notebook: require('../../assets/stickers/cute-kawaii/desk-and-school/notebook.webp'),
  scissors: require('../../assets/stickers/cute-kawaii/desk-and-school/scissors.webp'),
  ruler: require('../../assets/stickers/cute-kawaii/desk-and-school/ruler.webp'),
  eraser: require('../../assets/stickers/cute-kawaii/desk-and-school/eraser.webp'),
  globe: require('../../assets/stickers/cute-kawaii/desk-and-school/globe.webp'),
  calculator: require('../../assets/stickers/cute-kawaii/desk-and-school/calculator.webp'),
  stapler: require('../../assets/stickers/cute-kawaii/desk-and-school/stapler.webp'),
  crayon: require('../../assets/stickers/cute-kawaii/desk-and-school/crayon.webp'),

  // Gadgets & Tech
  laptop: require('../../assets/stickers/cute-kawaii/gadgets-and-tech/laptop.webp'),
  smartphone: require('../../assets/stickers/cute-kawaii/gadgets-and-tech/smartphone.webp'),
  headphones: require('../../assets/stickers/cute-kawaii/gadgets-and-tech/headphones.webp'),
  camera: require('../../assets/stickers/cute-kawaii/gadgets-and-tech/camera.webp'),
  keyboard: require('../../assets/stickers/cute-kawaii/gadgets-and-tech/keyboard.webp'),
  mouse: require('../../assets/stickers/cute-kawaii/gadgets-and-tech/mouse.webp'),
  battery: require('../../assets/stickers/cute-kawaii/gadgets-and-tech/battery.webp'),
  charger: require('../../assets/stickers/cute-kawaii/gadgets-and-tech/charger.webp'),
  printer: require('../../assets/stickers/cute-kawaii/gadgets-and-tech/printer.webp'),

  // Shapes & Patterns
  circle: require('../../assets/stickers/cute-kawaii/shapes-and-patterns/circle.webp'),
  triangle: require('../../assets/stickers/cute-kawaii/shapes-and-patterns/triangle.webp'),
  square: require('../../assets/stickers/cute-kawaii/shapes-and-patterns/square.webp'),
  diamond: require('../../assets/stickers/cute-kawaii/shapes-and-patterns/diamond.webp'),
  hexagon: require('../../assets/stickers/cute-kawaii/shapes-and-patterns/hexagon.webp'),
  spiral: require('../../assets/stickers/cute-kawaii/shapes-and-patterns/spiral.webp'),
  stripes: require('../../assets/stickers/cute-kawaii/shapes-and-patterns/stripes.webp'),
  checkered: require('../../assets/stickers/cute-kawaii/shapes-and-patterns/checkered.webp'),
  zigzag: require('../../assets/stickers/cute-kawaii/shapes-and-patterns/zigzag.webp'),

  // Science Lab
  microscope: require('../../assets/stickers/cute-kawaii/science-lab/microscope.webp'),
  telescope: require('../../assets/stickers/cute-kawaii/science-lab/telescope.webp'),
  magnet: require('../../assets/stickers/cute-kawaii/science-lab/magnet.webp'),
  beaker: require('../../assets/stickers/cute-kawaii/science-lab/beaker.webp'),
  thermometer: require('../../assets/stickers/cute-kawaii/science-lab/thermometer.webp'),
  compass: require('../../assets/stickers/cute-kawaii/science-lab/compass.webp'),
  prism: require('../../assets/stickers/cute-kawaii/science-lab/prism.webp'),
  fossil: require('../../assets/stickers/cute-kawaii/science-lab/fossil.webp'),
  dna: require('../../assets/stickers/cute-kawaii/science-lab/dna.webp'),

  // Vehicles
  car: require('../../assets/stickers/cute-kawaii/vehicles/car.webp'),
  bus: require('../../assets/stickers/cute-kawaii/vehicles/bus.webp'),
  bicycle: require('../../assets/stickers/cute-kawaii/vehicles/bicycle.webp'),
  train: require('../../assets/stickers/cute-kawaii/vehicles/train.webp'),
  airplane: require('../../assets/stickers/cute-kawaii/vehicles/airplane.webp'),
  boat: require('../../assets/stickers/cute-kawaii/vehicles/boat.webp'),
  taxi: require('../../assets/stickers/cute-kawaii/vehicles/taxi.webp'),
  motorcycle: require('../../assets/stickers/cute-kawaii/vehicles/motorcycle.webp'),
  helicopter: require('../../assets/stickers/cute-kawaii/vehicles/helicopter.webp'),

  // Around Town
  bridge: require('../../assets/stickers/cute-kawaii/around-town/bridge.webp'),
  fountain: require('../../assets/stickers/cute-kawaii/around-town/fountain.webp'),
  bench: require('../../assets/stickers/cute-kawaii/around-town/bench.webp'),
  mailbox: require('../../assets/stickers/cute-kawaii/around-town/mailbox.webp'),
  lighthouse: require('../../assets/stickers/cute-kawaii/around-town/lighthouse.webp'),
  tent: require('../../assets/stickers/cute-kawaii/around-town/tent.webp'),
  castle: require('../../assets/stickers/cute-kawaii/around-town/castle.webp'),
  skyscraper: require('../../assets/stickers/cute-kawaii/around-town/skyscraper.webp'),
  signpost: require('../../assets/stickers/cute-kawaii/around-town/signpost.webp'),

  // Shopping & Money
  coin: require('../../assets/stickers/cute-kawaii/shopping-and-money/coin.webp'),
  wallet: require('../../assets/stickers/cute-kawaii/shopping-and-money/wallet.webp'),
  creditcard: require('../../assets/stickers/cute-kawaii/shopping-and-money/creditcard.webp'),
  receipt: require('../../assets/stickers/cute-kawaii/shopping-and-money/receipt.webp'),
  shoppingcart: require('../../assets/stickers/cute-kawaii/shopping-and-money/shoppingcart.webp'),
  pricetag: require('../../assets/stickers/cute-kawaii/shopping-and-money/pricetag.webp'),
  cashregister: require('../../assets/stickers/cute-kawaii/shopping-and-money/cashregister.webp'),
  piggybank: require('../../assets/stickers/cute-kawaii/shopping-and-money/piggybank.webp'),
  coupon: require('../../assets/stickers/cute-kawaii/shopping-and-money/coupon.webp'),

  // Beach & Summer
  seashell: require('../../assets/stickers/cute-kawaii/beach-and-summer/seashell.webp'),
  sandcastle: require('../../assets/stickers/cute-kawaii/beach-and-summer/sandcastle.webp'),
  beachball: require('../../assets/stickers/cute-kawaii/beach-and-summer/beachball.webp'),
  flipflops: require('../../assets/stickers/cute-kawaii/beach-and-summer/flipflops.webp'),
  sunscreen: require('../../assets/stickers/cute-kawaii/beach-and-summer/sunscreen.webp'),
  beachumbrella: require('../../assets/stickers/cute-kawaii/beach-and-summer/beachumbrella.webp'),
  palmtree: require('../../assets/stickers/cute-kawaii/beach-and-summer/palmtree.webp'),
  starfish: require('../../assets/stickers/cute-kawaii/beach-and-summer/starfish.webp'),
  lifebuoy: require('../../assets/stickers/cute-kawaii/beach-and-summer/lifebuoy.webp'),

  // Travel & Adventure
  suitcase: require('../../assets/stickers/cute-kawaii/airport-and-adventure/suitcase.webp'),
  passport: require('../../assets/stickers/cute-kawaii/airport-and-adventure/passport.webp'),
  map: require('../../assets/stickers/cute-kawaii/airport-and-adventure/map.webp'),
  binoculars: require('../../assets/stickers/cute-kawaii/airport-and-adventure/binoculars.webp'),
  ticket: require('../../assets/stickers/cute-kawaii/airport-and-adventure/ticket.webp'),
  anchor: require('../../assets/stickers/cute-kawaii/airport-and-adventure/anchor.webp'),
  snorkel: require('../../assets/stickers/cute-kawaii/airport-and-adventure/snorkel.webp'),
  lantern: require('../../assets/stickers/cute-kawaii/airport-and-adventure/lantern.webp'),
  hammock: require('../../assets/stickers/cute-kawaii/airport-and-adventure/hammock.webp'),

  // Construction & Machines
  crane: require('../../assets/stickers/cute-kawaii/construction-and-machines/crane.webp'),
  excavator: require('../../assets/stickers/cute-kawaii/construction-and-machines/excavator.webp'),
  bulldozer: require('../../assets/stickers/cute-kawaii/construction-and-machines/bulldozer.webp'),
  forklift: require('../../assets/stickers/cute-kawaii/construction-and-machines/forklift.webp'),
  hardhat: require('../../assets/stickers/cute-kawaii/construction-and-machines/hardhat.webp'),
  trafficcone: require('../../assets/stickers/cute-kawaii/construction-and-machines/trafficcone.webp'),
  cementmixer: require('../../assets/stickers/cute-kawaii/construction-and-machines/cementmixer.webp'),
  dumptruck: require('../../assets/stickers/cute-kawaii/construction-and-machines/dumptruck.webp'),
  wheelbarrow: require('../../assets/stickers/cute-kawaii/construction-and-machines/wheelbarrow.webp'),

  // Sports Gear
  basketball: require('../../assets/stickers/cute-kawaii/sports-gear/basketball.webp'),
  football: require('../../assets/stickers/cute-kawaii/sports-gear/football.webp'),
  tennis: require('../../assets/stickers/cute-kawaii/sports-gear/tennis.webp'),
  skateboard: require('../../assets/stickers/cute-kawaii/sports-gear/skateboard.webp'),
  helmet: require('../../assets/stickers/cute-kawaii/sports-gear/helmet.webp'),
  trophy: require('../../assets/stickers/cute-kawaii/sports-gear/trophy.webp'),
  dumbbell: require('../../assets/stickers/cute-kawaii/sports-gear/dumbbell.webp'),
  surfboard: require('../../assets/stickers/cute-kawaii/sports-gear/surfboard.webp'),
  whistle: require('../../assets/stickers/cute-kawaii/sports-gear/whistle.webp'),

  // Music & Art
  guitar: require('../../assets/stickers/cute-kawaii/music-and-art/guitar.webp'),
  piano: require('../../assets/stickers/cute-kawaii/music-and-art/piano.webp'),
  drum: require('../../assets/stickers/cute-kawaii/music-and-art/drum.webp'),
  violin: require('../../assets/stickers/cute-kawaii/music-and-art/violin.webp'),
  microphone: require('../../assets/stickers/cute-kawaii/music-and-art/microphone.webp'),
  palette: require('../../assets/stickers/cute-kawaii/music-and-art/palette.webp'),
  paintbrush: require('../../assets/stickers/cute-kawaii/music-and-art/paintbrush.webp'),
  easel: require('../../assets/stickers/cute-kawaii/music-and-art/easel.webp'),
  trumpet: require('../../assets/stickers/cute-kawaii/music-and-art/trumpet.webp'),

  // Party & Celebrations
  balloon: require('../../assets/stickers/cute-kawaii/party-and-celebrations/balloon.webp'),
  giftbox: require('../../assets/stickers/cute-kawaii/party-and-celebrations/giftbox.webp'),
  fireworks: require('../../assets/stickers/cute-kawaii/party-and-celebrations/fireworks.webp'),
  partyhat: require('../../assets/stickers/cute-kawaii/party-and-celebrations/partyhat.webp'),
  confetti: require('../../assets/stickers/cute-kawaii/party-and-celebrations/confetti.webp'),
  sparkler: require('../../assets/stickers/cute-kawaii/party-and-celebrations/sparkler.webp'),
  streamer: require('../../assets/stickers/cute-kawaii/party-and-celebrations/streamer.webp'),
  ribbon: require('../../assets/stickers/cute-kawaii/party-and-celebrations/ribbon.webp'),
  pinata: require('../../assets/stickers/cute-kawaii/party-and-celebrations/pinata.webp'),

  // Rare Instruments
  accordion: require('../../assets/stickers/cute-kawaii/rare-instruments/accordion.webp'),
  harp: require('../../assets/stickers/cute-kawaii/rare-instruments/harp.webp'),
  banjo: require('../../assets/stickers/cute-kawaii/rare-instruments/banjo.webp'),
  saxophone: require('../../assets/stickers/cute-kawaii/rare-instruments/saxophone.webp'),
  xylophone: require('../../assets/stickers/cute-kawaii/rare-instruments/xylophone.webp'),
  tambourine: require('../../assets/stickers/cute-kawaii/rare-instruments/tambourine.webp'),
  bagpipes: require('../../assets/stickers/cute-kawaii/rare-instruments/bagpipes.webp'),
  cello: require('../../assets/stickers/cute-kawaii/rare-instruments/cello.webp'),
  ukulele: require('../../assets/stickers/cute-kawaii/rare-instruments/ukulele.webp'),

  // Garden & Flowers
  sunflower: require('../../assets/stickers/cute-kawaii/garden-and-plants/sunflower.webp'),
  rose: require('../../assets/stickers/cute-kawaii/garden-and-plants/rose.webp'),
  cactus: require('../../assets/stickers/cute-kawaii/garden-and-plants/cactus.webp'),
  tulip: require('../../assets/stickers/cute-kawaii/garden-and-plants/tulip.webp'),
  daisy: require('../../assets/stickers/cute-kawaii/garden-and-plants/daisy.webp'),
  acorn: require('../../assets/stickers/cute-kawaii/garden-and-plants/acorn.webp'),
  leaf: require('../../assets/stickers/cute-kawaii/garden-and-plants/leaf.webp'),
  pinecone: require('../../assets/stickers/cute-kawaii/garden-and-plants/pinecone.webp'),
  clover: require('../../assets/stickers/cute-kawaii/garden-and-plants/clover.webp'),

  // Camping & Outdoors
  campfire: require('../../assets/stickers/cute-kawaii/camping-and-outdoors/campfire.webp'),
  sleepingbag: require('../../assets/stickers/cute-kawaii/camping-and-outdoors/sleepingbag.webp'),
  firewood: require('../../assets/stickers/cute-kawaii/camping-and-outdoors/firewood.webp'),
  cooler: require('../../assets/stickers/cute-kawaii/camping-and-outdoors/cooler.webp'),
  thermos: require('../../assets/stickers/cute-kawaii/camping-and-outdoors/thermos.webp'),
  pocketknife: require('../../assets/stickers/cute-kawaii/camping-and-outdoors/pocketknife.webp'),
  marshmallow: require('../../assets/stickers/cute-kawaii/camping-and-outdoors/marshmallow.webp'),
  hikingboots: require('../../assets/stickers/cute-kawaii/camping-and-outdoors/hikingboots.webp'),
  canteen: require('../../assets/stickers/cute-kawaii/camping-and-outdoors/canteen.webp'),

  // Space & Cosmos
  rocket: require('../../assets/stickers/cute-kawaii/space-and-cosmos/rocket.webp'),
  astronaut: require('../../assets/stickers/cute-kawaii/space-and-cosmos/astronaut.webp'),
  satellite: require('../../assets/stickers/cute-kawaii/space-and-cosmos/satellite.webp'),
  planet: require('../../assets/stickers/cute-kawaii/space-and-cosmos/planet.webp'),
  asteroid: require('../../assets/stickers/cute-kawaii/space-and-cosmos/asteroid.webp'),
  ufo: require('../../assets/stickers/cute-kawaii/space-and-cosmos/ufo.webp'),
  rover: require('../../assets/stickers/cute-kawaii/space-and-cosmos/rover.webp'),
  nebula: require('../../assets/stickers/cute-kawaii/space-and-cosmos/nebula.webp'),
  eclipse: require('../../assets/stickers/cute-kawaii/space-and-cosmos/eclipse.webp'),

  // Dinosaurs & Prehistoric
  trex: require('../../assets/stickers/cute-kawaii/dinosaurs-and-prehistoric/trex.webp'),
  triceratops: require('../../assets/stickers/cute-kawaii/dinosaurs-and-prehistoric/triceratops.webp'),
  stegosaurus: require('../../assets/stickers/cute-kawaii/dinosaurs-and-prehistoric/stegosaurus.webp'),
  pterodactyl: require('../../assets/stickers/cute-kawaii/dinosaurs-and-prehistoric/pterodactyl.webp'),
  mammoth: require('../../assets/stickers/cute-kawaii/dinosaurs-and-prehistoric/mammoth.webp'),
  sabertooth: require('../../assets/stickers/cute-kawaii/dinosaurs-and-prehistoric/sabertooth.webp'),
  amber: require('../../assets/stickers/cute-kawaii/dinosaurs-and-prehistoric/amber.webp'),
  footprint: require('../../assets/stickers/cute-kawaii/dinosaurs-and-prehistoric/footprint.webp'),
  skeleton: require('../../assets/stickers/cute-kawaii/dinosaurs-and-prehistoric/skeleton.webp'),

  // Fantasy & Fairy Tales
  dragon: require('../../assets/stickers/cute-kawaii/fantasy-and-fairy-tales/dragon.webp'),
  unicorn: require('../../assets/stickers/cute-kawaii/fantasy-and-fairy-tales/unicorn.webp'),
  crown: require('../../assets/stickers/cute-kawaii/fantasy-and-fairy-tales/crown.webp'),
  sword: require('../../assets/stickers/cute-kawaii/fantasy-and-fairy-tales/sword.webp'),
  shield: require('../../assets/stickers/cute-kawaii/fantasy-and-fairy-tales/shield.webp'),
  potion: require('../../assets/stickers/cute-kawaii/fantasy-and-fairy-tales/potion.webp'),
  treasurechest: require('../../assets/stickers/cute-kawaii/fantasy-and-fairy-tales/treasurechest.webp'),
  magicwand: require('../../assets/stickers/cute-kawaii/fantasy-and-fairy-tales/magicwand.webp'),
  knight: require('../../assets/stickers/cute-kawaii/fantasy-and-fairy-tales/knight.webp'),

  // Everyday Actions
  run: require('../../assets/stickers/cute-kawaii/everyday-actions/run.webp'),
  jump: require('../../assets/stickers/cute-kawaii/everyday-actions/jump.webp'),
  swim: require('../../assets/stickers/cute-kawaii/everyday-actions/swim.webp'),
  cook: require('../../assets/stickers/cute-kawaii/everyday-actions/cook.webp'),
  read: require('../../assets/stickers/cute-kawaii/everyday-actions/read.webp'),
  sleep: require('../../assets/stickers/cute-kawaii/everyday-actions/sleep.webp'),
  paint: require('../../assets/stickers/cute-kawaii/everyday-actions/paint.webp'),
  sing: require('../../assets/stickers/cute-kawaii/everyday-actions/sing.webp'),
  dance: require('../../assets/stickers/cute-kawaii/everyday-actions/dance.webp'),

  // Daily Routine Verbs
  brush: require('../../assets/stickers/cute-kawaii/daily-routine-verbs/brush.webp'),
  wash: require('../../assets/stickers/cute-kawaii/daily-routine-verbs/wash.webp'),
  eat: require('../../assets/stickers/cute-kawaii/daily-routine-verbs/eat.webp'),
  drink: require('../../assets/stickers/cute-kawaii/daily-routine-verbs/drink.webp'),
  write: require('../../assets/stickers/cute-kawaii/daily-routine-verbs/write.webp'),
  draw: require('../../assets/stickers/cute-kawaii/daily-routine-verbs/draw.webp'),
  laugh: require('../../assets/stickers/cute-kawaii/daily-routine-verbs/laugh.webp'),
  cry: require('../../assets/stickers/cute-kawaii/daily-routine-verbs/cry.webp'),
  wave: require('../../assets/stickers/cute-kawaii/daily-routine-verbs/wave.webp'),

  // Active Verbs (Outdoor)
  climb: require('../../assets/stickers/cute-kawaii/outdoor-actions/climb.webp'),
  ski: require('../../assets/stickers/cute-kawaii/outdoor-actions/ski.webp'),
  surf: require('../../assets/stickers/cute-kawaii/outdoor-actions/surf.webp'),
  juggle: require('../../assets/stickers/cute-kawaii/outdoor-actions/juggle.webp'),
  kayak: require('../../assets/stickers/cute-kawaii/outdoor-actions/kayak.webp'),
  hike: require('../../assets/stickers/cute-kawaii/outdoor-actions/hike.webp'),
  skate: require('../../assets/stickers/cute-kawaii/outdoor-actions/skate.webp'),
  knit: require('../../assets/stickers/cute-kawaii/outdoor-actions/knit.webp'),
  garden: require('../../assets/stickers/cute-kawaii/outdoor-actions/garden.webp'),

  // Jobs & Uniforms
  chef: require('../../assets/stickers/cute-kawaii/jobs-and-uniforms/chef.webp'),
  doctor: require('../../assets/stickers/cute-kawaii/jobs-and-uniforms/doctor.webp'),
  firefighter: require('../../assets/stickers/cute-kawaii/jobs-and-uniforms/firefighter.webp'),
  pilot: require('../../assets/stickers/cute-kawaii/jobs-and-uniforms/pilot.webp'),
  detective: require('../../assets/stickers/cute-kawaii/jobs-and-uniforms/detective.webp'),
  farmer: require('../../assets/stickers/cute-kawaii/jobs-and-uniforms/farmer.webp'),
  teacher: require('../../assets/stickers/cute-kawaii/jobs-and-uniforms/teacher.webp'),
  police: require('../../assets/stickers/cute-kawaii/jobs-and-uniforms/police.webp'),
  mechanic: require('../../assets/stickers/cute-kawaii/jobs-and-uniforms/mechanic.webp'),

  // Emotions & Feelings
  happy: require('../../assets/stickers/cute-kawaii/emotions-and-feelings/happy.webp'),
  sad: require('../../assets/stickers/cute-kawaii/emotions-and-feelings/sad.webp'),
  angry: require('../../assets/stickers/cute-kawaii/emotions-and-feelings/angry.webp'),
  surprised: require('../../assets/stickers/cute-kawaii/emotions-and-feelings/surprised.webp'),
  scared: require('../../assets/stickers/cute-kawaii/emotions-and-feelings/scared.webp'),
  sleepy: require('../../assets/stickers/cute-kawaii/emotions-and-feelings/sleepy.webp'),
  proud: require('../../assets/stickers/cute-kawaii/emotions-and-feelings/proud.webp'),
  confused: require('../../assets/stickers/cute-kawaii/emotions-and-feelings/confused.webp'),
  excited: require('../../assets/stickers/cute-kawaii/emotions-and-feelings/excited.webp'),

  // Visual Adjectives
  hot: require('../../assets/stickers/cute-kawaii/visual-adjectives/hot.webp'),
  cold: require('../../assets/stickers/cute-kawaii/visual-adjectives/cold.webp'),
  heavy: require('../../assets/stickers/cute-kawaii/visual-adjectives/heavy.webp'),
  empty: require('../../assets/stickers/cute-kawaii/visual-adjectives/empty.webp'),
  full: require('../../assets/stickers/cute-kawaii/visual-adjectives/full.webp'),
  wet: require('../../assets/stickers/cute-kawaii/visual-adjectives/wet.webp'),
  broken: require('../../assets/stickers/cute-kawaii/visual-adjectives/broken.webp'),
  dirty: require('../../assets/stickers/cute-kawaii/visual-adjectives/dirty.webp'),
  sharp: require('../../assets/stickers/cute-kawaii/visual-adjectives/sharp.webp'),

  // Body & Face
  eye: require('../../assets/stickers/cute-kawaii/body-and-face/eye.webp'),
  ear: require('../../assets/stickers/cute-kawaii/body-and-face/ear.webp'),
  nose: require('../../assets/stickers/cute-kawaii/body-and-face/nose.webp'),
  hand: require('../../assets/stickers/cute-kawaii/body-and-face/hand.webp'),
  foot: require('../../assets/stickers/cute-kawaii/body-and-face/foot.webp'),
  tooth: require('../../assets/stickers/cute-kawaii/body-and-face/tooth.webp'),
  heart: require('../../assets/stickers/cute-kawaii/body-and-face/heart.webp'),
  brain: require('../../assets/stickers/cute-kawaii/body-and-face/brain.webp'),
  bone: require('../../assets/stickers/cute-kawaii/body-and-face/bone.webp'),

  // Doctor & First Aid
  stethoscope: require('../../assets/stickers/cute-kawaii/health-and-medical/stethoscope.webp'),
  bandage: require('../../assets/stickers/cute-kawaii/health-and-medical/bandage.webp'),
  syringe: require('../../assets/stickers/cute-kawaii/health-and-medical/syringe.webp'),
  firstaid: require('../../assets/stickers/cute-kawaii/health-and-medical/firstaid.webp'),
  crutch: require('../../assets/stickers/cute-kawaii/health-and-medical/crutch.webp'),
  wheelchair: require('../../assets/stickers/cute-kawaii/health-and-medical/wheelchair.webp'),
  capsule: require('../../assets/stickers/cute-kawaii/health-and-medical/capsule.webp'),
  ambulance: require('../../assets/stickers/cute-kawaii/health-and-medical/ambulance.webp'),
  mask: require('../../assets/stickers/cute-kawaii/health-and-medical/mask.webp'),
};

const ANIME_CEL_SKINS: Record<string, StickerImageAsset> = {
  // Fruit & Veg (Part 1)
  apple: require('../../assets/stickers/anime-cel/fruit-and-veg/apple.webp'),
  banana: require('../../assets/stickers/anime-cel/fruit-and-veg/banana.webp'),
  carrot: require('../../assets/stickers/anime-cel/fruit-and-veg/carrot.webp'),
  broccoli: require('../../assets/stickers/anime-cel/fruit-and-veg/broccoli.webp'),
  strawberry: require('../../assets/stickers/anime-cel/fruit-and-veg/strawberry.webp'),
  avocado: require('../../assets/stickers/anime-cel/fruit-and-veg/avocado.webp'),
  grapes: require('../../assets/stickers/anime-cel/fruit-and-veg/grapes.webp'),
  corn: require('../../assets/stickers/anime-cel/fruit-and-veg/corn.webp'),
  watermelon: require('../../assets/stickers/anime-cel/fruit-and-veg/watermelon.webp'),

  // Fruit & Veg (Part 2)
  orange: require('../../assets/stickers/anime-cel/fruit-and-veg-2/orange.webp'),
  lemon: require('../../assets/stickers/anime-cel/fruit-and-veg-2/lemon.webp'),
  tomato: require('../../assets/stickers/anime-cel/fruit-and-veg-2/tomato.webp'),
  potato: require('../../assets/stickers/anime-cel/fruit-and-veg-2/potato.webp'),
  onion: require('../../assets/stickers/anime-cel/fruit-and-veg-2/onion.webp'),
  pepper: require('../../assets/stickers/anime-cel/fruit-and-veg-2/pepper.webp'),
  cucumber: require('../../assets/stickers/anime-cel/fruit-and-veg-2/cucumber.webp'),
  mushroom: require('../../assets/stickers/anime-cel/fruit-and-veg-2/mushroom.webp'),
  pear: require('../../assets/stickers/anime-cel/fruit-and-veg-2/pear.webp'),

  // Fruit & Veg (Part 3)
  cherry: require('../../assets/stickers/anime-cel/fruit-and-veg-3/cherry.webp'),
  peach: require('../../assets/stickers/anime-cel/fruit-and-veg-3/peach.webp'),
  pumpkin: require('../../assets/stickers/anime-cel/fruit-and-veg-3/pumpkin.webp'),
  eggplant: require('../../assets/stickers/anime-cel/fruit-and-veg-3/eggplant.webp'),
  garlic: require('../../assets/stickers/anime-cel/fruit-and-veg-3/garlic.webp'),
  lettuce: require('../../assets/stickers/anime-cel/fruit-and-veg-3/lettuce.webp'),
  radish: require('../../assets/stickers/anime-cel/fruit-and-veg-3/radish.webp'),
  pea: require('../../assets/stickers/anime-cel/fruit-and-veg-3/pea.webp'),
  celery: require('../../assets/stickers/anime-cel/fruit-and-veg-3/celery.webp'),

  // Café & Bakery
  coffee: require('../../assets/stickers/anime-cel/cafe-and-bakery/coffee.webp'),
  tea: require('../../assets/stickers/anime-cel/cafe-and-bakery/tea.webp'),
  croissant: require('../../assets/stickers/anime-cel/cafe-and-bakery/croissant.webp'),
  donut: require('../../assets/stickers/anime-cel/cafe-and-bakery/donut.webp'),
  cupcake: require('../../assets/stickers/anime-cel/cafe-and-bakery/cupcake.webp'),
  milk: require('../../assets/stickers/anime-cel/cafe-and-bakery/milk.webp'),
  juice: require('../../assets/stickers/anime-cel/cafe-and-bakery/juice.webp'),
  bread: require('../../assets/stickers/anime-cel/cafe-and-bakery/bread.webp'),
  cheese: require('../../assets/stickers/anime-cel/cafe-and-bakery/cheese.webp'),

  // Meals & Street Food
  pizza: require('../../assets/stickers/anime-cel/meals-and-street-food/pizza.webp'),
  burger: require('../../assets/stickers/anime-cel/meals-and-street-food/burger.webp'),
  sushi: require('../../assets/stickers/anime-cel/meals-and-street-food/sushi.webp'),
  taco: require('../../assets/stickers/anime-cel/meals-and-street-food/taco.webp'),
  noodles: require('../../assets/stickers/anime-cel/meals-and-street-food/noodles.webp'),
  salad: require('../../assets/stickers/anime-cel/meals-and-street-food/salad.webp'),
  sandwich: require('../../assets/stickers/anime-cel/meals-and-street-food/sandwich.webp'),
  soup: require('../../assets/stickers/anime-cel/meals-and-street-food/soup.webp'),
  fries: require('../../assets/stickers/anime-cel/meals-and-street-food/fries.webp'),

  // Kitchen Gear
  fork: require('../../assets/stickers/anime-cel/kitchen-gear/fork.webp'),
  spoon: require('../../assets/stickers/anime-cel/kitchen-gear/spoon.webp'),
  knife: require('../../assets/stickers/anime-cel/kitchen-gear/knife.webp'),
  mug: require('../../assets/stickers/anime-cel/kitchen-gear/mug.webp'),
  teapot: require('../../assets/stickers/anime-cel/kitchen-gear/teapot.webp'),
  pan: require('../../assets/stickers/anime-cel/kitchen-gear/pan.webp'),
  blender: require('../../assets/stickers/anime-cel/kitchen-gear/blender.webp'),
  kettle: require('../../assets/stickers/anime-cel/kitchen-gear/kettle.webp'),
  whisk: require('../../assets/stickers/anime-cel/kitchen-gear/whisk.webp'),

  // Desserts & Sweets
  cake: require('../../assets/stickers/anime-cel/desserts-and-sweets/cake.webp'),
  icecream: require('../../assets/stickers/anime-cel/desserts-and-sweets/icecream.webp'),
  cookie: require('../../assets/stickers/anime-cel/desserts-and-sweets/cookie.webp'),
  pancake: require('../../assets/stickers/anime-cel/desserts-and-sweets/pancake.webp'),
  waffle: require('../../assets/stickers/anime-cel/desserts-and-sweets/waffle.webp'),
  chocolate: require('../../assets/stickers/anime-cel/desserts-and-sweets/chocolate.webp'),
  lollipop: require('../../assets/stickers/anime-cel/desserts-and-sweets/lollipop.webp'),
  honey: require('../../assets/stickers/anime-cel/desserts-and-sweets/honey.webp'),
  popcorn: require('../../assets/stickers/anime-cel/desserts-and-sweets/popcorn.webp'),

  // Supermarket & Pantry
  yogurt: require('../../assets/stickers/anime-cel/supermarket-and-pantry/yogurt.webp'),
  soda: require('../../assets/stickers/anime-cel/supermarket-and-pantry/soda.webp'),
  peanutbutter: require('../../assets/stickers/anime-cel/supermarket-and-pantry/peanutbutter.webp'),
  jam: require('../../assets/stickers/anime-cel/supermarket-and-pantry/jam.webp'),
  butter: require('../../assets/stickers/anime-cel/supermarket-and-pantry/butter.webp'),
  oliveoil: require('../../assets/stickers/anime-cel/supermarket-and-pantry/oliveoil.webp'),
  cereal: require('../../assets/stickers/anime-cel/supermarket-and-pantry/cereal.webp'),
  flour: require('../../assets/stickers/anime-cel/supermarket-and-pantry/flour.webp'),
  ketchup: require('../../assets/stickers/anime-cel/supermarket-and-pantry/ketchup.webp'),

  // Exotic Fruit
  dragonfruit: require('../../assets/stickers/anime-cel/exotic-fruit/dragonfruit.webp'),
  pomegranate: require('../../assets/stickers/anime-cel/exotic-fruit/pomegranate.webp'),
  papaya: require('../../assets/stickers/anime-cel/exotic-fruit/papaya.webp'),
  kiwi: require('../../assets/stickers/anime-cel/exotic-fruit/kiwi.webp'),
  mango: require('../../assets/stickers/anime-cel/exotic-fruit/mango.webp'),
  pineapple: require('../../assets/stickers/anime-cel/exotic-fruit/pineapple.webp'),
  coconut: require('../../assets/stickers/anime-cel/exotic-fruit/coconut.webp'),
  fig: require('../../assets/stickers/anime-cel/exotic-fruit/fig.webp'),
  lychee: require('../../assets/stickers/anime-cel/exotic-fruit/lychee.webp'),

  // Pets & Farm
  dog: require('../../assets/stickers/anime-cel/pets-and-farm/dog.webp'),
  cat: require('../../assets/stickers/anime-cel/pets-and-farm/cat.webp'),
  rabbit: require('../../assets/stickers/anime-cel/pets-and-farm/rabbit.webp'),
  goldfish: require('../../assets/stickers/anime-cel/pets-and-farm/goldfish.webp'),
  parrot: require('../../assets/stickers/anime-cel/pets-and-farm/parrot.webp'),
  cow: require('../../assets/stickers/anime-cel/pets-and-farm/cow.webp'),
  pig: require('../../assets/stickers/anime-cel/pets-and-farm/pig.webp'),
  chicken: require('../../assets/stickers/anime-cel/pets-and-farm/chicken.webp'),
  horse: require('../../assets/stickers/anime-cel/pets-and-farm/horse.webp'),

  // Wild & Forest
  fox: require('../../assets/stickers/anime-cel/wild-and-forest/fox.webp'),
  bear: require('../../assets/stickers/anime-cel/wild-and-forest/bear.webp'),
  owl: require('../../assets/stickers/anime-cel/wild-and-forest/owl.webp'),
  deer: require('../../assets/stickers/anime-cel/wild-and-forest/deer.webp'),
  squirrel: require('../../assets/stickers/anime-cel/wild-and-forest/squirrel.webp'),
  wolf: require('../../assets/stickers/anime-cel/wild-and-forest/wolf.webp'),
  hedgehog: require('../../assets/stickers/anime-cel/wild-and-forest/hedgehog.webp'),
  raccoon: require('../../assets/stickers/anime-cel/wild-and-forest/raccoon.webp'),
  frog: require('../../assets/stickers/anime-cel/wild-and-forest/frog.webp'),

  // Safari & Zoo
  lion: require('../../assets/stickers/anime-cel/safari-and-zoo/lion.webp'),
  elephant: require('../../assets/stickers/anime-cel/safari-and-zoo/elephant.webp'),
  giraffe: require('../../assets/stickers/anime-cel/safari-and-zoo/giraffe.webp'),
  zebra: require('../../assets/stickers/anime-cel/safari-and-zoo/zebra.webp'),
  monkey: require('../../assets/stickers/anime-cel/safari-and-zoo/monkey.webp'),
  tiger: require('../../assets/stickers/anime-cel/safari-and-zoo/tiger.webp'),
  penguin: require('../../assets/stickers/anime-cel/safari-and-zoo/penguin.webp'),
  kangaroo: require('../../assets/stickers/anime-cel/safari-and-zoo/kangaroo.webp'),
  panda: require('../../assets/stickers/anime-cel/safari-and-zoo/panda.webp'),

  // Ocean & Bugs
  whale: require('../../assets/stickers/anime-cel/ocean-and-bugs/whale.webp'),
  octopus: require('../../assets/stickers/anime-cel/ocean-and-bugs/octopus.webp'),
  shark: require('../../assets/stickers/anime-cel/ocean-and-bugs/shark.webp'),
  turtle: require('../../assets/stickers/anime-cel/ocean-and-bugs/turtle.webp'),
  crab: require('../../assets/stickers/anime-cel/ocean-and-bugs/crab.webp'),
  butterfly: require('../../assets/stickers/anime-cel/ocean-and-bugs/butterfly.webp'),
  bee: require('../../assets/stickers/anime-cel/ocean-and-bugs/bee.webp'),
  ladybug: require('../../assets/stickers/anime-cel/ocean-and-bugs/ladybug.webp'),
  snail: require('../../assets/stickers/anime-cel/ocean-and-bugs/snail.webp'),

  // Weather & Sky
  sun: require('../../assets/stickers/anime-cel/weather-and-sky/sun.webp'),
  rainbow: require('../../assets/stickers/anime-cel/weather-and-sky/rainbow.webp'),
  cloud: require('../../assets/stickers/anime-cel/weather-and-sky/cloud.webp'),
  lightning: require('../../assets/stickers/anime-cel/weather-and-sky/lightning.webp'),
  snowflake: require('../../assets/stickers/anime-cel/weather-and-sky/snowflake.webp'),
  tornado: require('../../assets/stickers/anime-cel/weather-and-sky/tornado.webp'),
  moon: require('../../assets/stickers/anime-cel/weather-and-sky/moon.webp'),
  volcano: require('../../assets/stickers/anime-cel/weather-and-sky/volcano.webp'),
  comet: require('../../assets/stickers/anime-cel/weather-and-sky/comet.webp'),

  // Exotic Wildlife
  flamingo: require('../../assets/stickers/anime-cel/exotic-wildlife/flamingo.webp'),
  chameleon: require('../../assets/stickers/anime-cel/exotic-wildlife/chameleon.webp'),
  toucan: require('../../assets/stickers/anime-cel/exotic-wildlife/toucan.webp'),
  platypus: require('../../assets/stickers/anime-cel/exotic-wildlife/platypus.webp'),
  sloth: require('../../assets/stickers/anime-cel/exotic-wildlife/sloth.webp'),
  peacock: require('../../assets/stickers/anime-cel/exotic-wildlife/peacock.webp'),
  jellyfish: require('../../assets/stickers/anime-cel/exotic-wildlife/jellyfish.webp'),
  seahorse: require('../../assets/stickers/anime-cel/exotic-wildlife/seahorse.webp'),
  axolotl: require('../../assets/stickers/anime-cel/exotic-wildlife/axolotl.webp'),

  // Everyday Wear
  shirt: require('../../assets/stickers/anime-cel/everyday-wear/shirt.webp'),
  jeans: require('../../assets/stickers/anime-cel/everyday-wear/jeans.webp'),
  dress: require('../../assets/stickers/anime-cel/everyday-wear/dress.webp'),
  jacket: require('../../assets/stickers/anime-cel/everyday-wear/jacket.webp'),
  sweater: require('../../assets/stickers/anime-cel/everyday-wear/sweater.webp'),
  shorts: require('../../assets/stickers/anime-cel/everyday-wear/shorts.webp'),
  skirt: require('../../assets/stickers/anime-cel/everyday-wear/skirt.webp'),
  socks: require('../../assets/stickers/anime-cel/everyday-wear/socks.webp'),
  sneakers: require('../../assets/stickers/anime-cel/everyday-wear/sneakers.webp'),

  // Accessories & Cold Gear
  hat: require('../../assets/stickers/anime-cel/weather-and-accessories/hat.webp'),
  scarf: require('../../assets/stickers/anime-cel/weather-and-accessories/scarf.webp'),
  gloves: require('../../assets/stickers/anime-cel/weather-and-accessories/gloves.webp'),
  boots: require('../../assets/stickers/anime-cel/weather-and-accessories/boots.webp'),
  sunglasses: require('../../assets/stickers/anime-cel/weather-and-accessories/sunglasses.webp'),
  watch: require('../../assets/stickers/anime-cel/weather-and-accessories/watch.webp'),
  umbrella: require('../../assets/stickers/anime-cel/weather-and-accessories/umbrella.webp'),
  belt: require('../../assets/stickers/anime-cel/weather-and-accessories/belt.webp'),
  backpack: require('../../assets/stickers/anime-cel/weather-and-accessories/backpack.webp'),

  // Parts of Clothing
  zipper: require('../../assets/stickers/anime-cel/parts-of-clothing/zipper.webp'),
  button: require('../../assets/stickers/anime-cel/parts-of-clothing/button.webp'),
  collar: require('../../assets/stickers/anime-cel/parts-of-clothing/collar.webp'),
  pocket: require('../../assets/stickers/anime-cel/parts-of-clothing/pocket.webp'),
  sleeve: require('../../assets/stickers/anime-cel/parts-of-clothing/sleeve.webp'),
  shoelace: require('../../assets/stickers/anime-cel/parts-of-clothing/shoelace.webp'),
  buckle: require('../../assets/stickers/anime-cel/parts-of-clothing/buckle.webp'),
  hood: require('../../assets/stickers/anime-cel/parts-of-clothing/hood.webp'),
  heel: require('../../assets/stickers/anime-cel/parts-of-clothing/heel.webp'),

  // Living & Bedroom
  sofa: require('../../assets/stickers/anime-cel/living-and-bedroom/sofa.webp'),
  bed: require('../../assets/stickers/anime-cel/living-and-bedroom/bed.webp'),
  lamp: require('../../assets/stickers/anime-cel/living-and-bedroom/lamp.webp'),
  chair: require('../../assets/stickers/anime-cel/living-and-bedroom/chair.webp'),
  pillow: require('../../assets/stickers/anime-cel/living-and-bedroom/pillow.webp'),
  clock: require('../../assets/stickers/anime-cel/living-and-bedroom/clock.webp'),
  rug: require('../../assets/stickers/anime-cel/living-and-bedroom/rug.webp'),
  bookshelf: require('../../assets/stickers/anime-cel/living-and-bedroom/bookshelf.webp'),
  candle: require('../../assets/stickers/anime-cel/living-and-bedroom/candle.webp'),

  // Bathroom & Self-Care
  toothbrush: require('../../assets/stickers/anime-cel/bathroom-and-care/toothbrush.webp'),
  soap: require('../../assets/stickers/anime-cel/bathroom-and-care/soap.webp'),
  towel: require('../../assets/stickers/anime-cel/bathroom-and-care/towel.webp'),
  comb: require('../../assets/stickers/anime-cel/bathroom-and-care/comb.webp'),
  mirror: require('../../assets/stickers/anime-cel/bathroom-and-care/mirror.webp'),
  bathtub: require('../../assets/stickers/anime-cel/bathroom-and-care/bathtub.webp'),
  shampoo: require('../../assets/stickers/anime-cel/bathroom-and-care/shampoo.webp'),
  sponge: require('../../assets/stickers/anime-cel/bathroom-and-care/sponge.webp'),
  hairdryer: require('../../assets/stickers/anime-cel/bathroom-and-care/hairdryer.webp'),

  // Tools & DIY
  hammer: require('../../assets/stickers/anime-cel/tools-and-diy/hammer.webp'),
  wrench: require('../../assets/stickers/anime-cel/tools-and-diy/wrench.webp'),
  screwdriver: require('../../assets/stickers/anime-cel/tools-and-diy/screwdriver.webp'),
  saw: require('../../assets/stickers/anime-cel/tools-and-diy/saw.webp'),
  ladder: require('../../assets/stickers/anime-cel/tools-and-diy/ladder.webp'),
  flashlight: require('../../assets/stickers/anime-cel/tools-and-diy/flashlight.webp'),
  padlock: require('../../assets/stickers/anime-cel/tools-and-diy/padlock.webp'),
  drill: require('../../assets/stickers/anime-cel/tools-and-diy/drill.webp'),
  paintroller: require('../../assets/stickers/anime-cel/tools-and-diy/paintroller.webp'),

  // Desk & Classroom
  pencil: require('../../assets/stickers/anime-cel/desk-and-school/pencil.webp'),
  notebook: require('../../assets/stickers/anime-cel/desk-and-school/notebook.webp'),
  scissors: require('../../assets/stickers/anime-cel/desk-and-school/scissors.webp'),
  ruler: require('../../assets/stickers/anime-cel/desk-and-school/ruler.webp'),
  eraser: require('../../assets/stickers/anime-cel/desk-and-school/eraser.webp'),
  globe: require('../../assets/stickers/anime-cel/desk-and-school/globe.webp'),
  calculator: require('../../assets/stickers/anime-cel/desk-and-school/calculator.webp'),
  stapler: require('../../assets/stickers/anime-cel/desk-and-school/stapler.webp'),
  crayon: require('../../assets/stickers/anime-cel/desk-and-school/crayon.webp'),

  // Gadgets & Tech
  laptop: require('../../assets/stickers/anime-cel/gadgets-and-tech/laptop.webp'),
  smartphone: require('../../assets/stickers/anime-cel/gadgets-and-tech/smartphone.webp'),
  headphones: require('../../assets/stickers/anime-cel/gadgets-and-tech/headphones.webp'),
  camera: require('../../assets/stickers/anime-cel/gadgets-and-tech/camera.webp'),
  keyboard: require('../../assets/stickers/anime-cel/gadgets-and-tech/keyboard.webp'),
  mouse: require('../../assets/stickers/anime-cel/gadgets-and-tech/mouse.webp'),
  battery: require('../../assets/stickers/anime-cel/gadgets-and-tech/battery.webp'),
  charger: require('../../assets/stickers/anime-cel/gadgets-and-tech/charger.webp'),
  printer: require('../../assets/stickers/anime-cel/gadgets-and-tech/printer.webp'),

  // Shapes & Patterns
  circle: require('../../assets/stickers/anime-cel/shapes-and-patterns/circle.webp'),
  triangle: require('../../assets/stickers/anime-cel/shapes-and-patterns/triangle.webp'),
  square: require('../../assets/stickers/anime-cel/shapes-and-patterns/square.webp'),
  diamond: require('../../assets/stickers/anime-cel/shapes-and-patterns/diamond.webp'),
  hexagon: require('../../assets/stickers/anime-cel/shapes-and-patterns/hexagon.webp'),
  spiral: require('../../assets/stickers/anime-cel/shapes-and-patterns/spiral.webp'),
  stripes: require('../../assets/stickers/anime-cel/shapes-and-patterns/stripes.webp'),
  checkered: require('../../assets/stickers/anime-cel/shapes-and-patterns/checkered.webp'),
  zigzag: require('../../assets/stickers/anime-cel/shapes-and-patterns/zigzag.webp'),

  // Science Lab
  microscope: require('../../assets/stickers/anime-cel/science-lab/microscope.webp'),
  telescope: require('../../assets/stickers/anime-cel/science-lab/telescope.webp'),
  magnet: require('../../assets/stickers/anime-cel/science-lab/magnet.webp'),
  beaker: require('../../assets/stickers/anime-cel/science-lab/beaker.webp'),
  thermometer: require('../../assets/stickers/anime-cel/science-lab/thermometer.webp'),
  compass: require('../../assets/stickers/anime-cel/science-lab/compass.webp'),
  prism: require('../../assets/stickers/anime-cel/science-lab/prism.webp'),
  fossil: require('../../assets/stickers/anime-cel/science-lab/fossil.webp'),
  dna: require('../../assets/stickers/anime-cel/science-lab/dna.webp'),

  // Vehicles
  car: require('../../assets/stickers/anime-cel/vehicles/car.webp'),
  bus: require('../../assets/stickers/anime-cel/vehicles/bus.webp'),
  bicycle: require('../../assets/stickers/anime-cel/vehicles/bicycle.webp'),
  train: require('../../assets/stickers/anime-cel/vehicles/train.webp'),
  airplane: require('../../assets/stickers/anime-cel/vehicles/airplane.webp'),
  boat: require('../../assets/stickers/anime-cel/vehicles/boat.webp'),
  taxi: require('../../assets/stickers/anime-cel/vehicles/taxi.webp'),
  motorcycle: require('../../assets/stickers/anime-cel/vehicles/motorcycle.webp'),
  helicopter: require('../../assets/stickers/anime-cel/vehicles/helicopter.webp'),

  // Around Town
  bridge: require('../../assets/stickers/anime-cel/around-town/bridge.webp'),
  fountain: require('../../assets/stickers/anime-cel/around-town/fountain.webp'),
  bench: require('../../assets/stickers/anime-cel/around-town/bench.webp'),
  mailbox: require('../../assets/stickers/anime-cel/around-town/mailbox.webp'),
  lighthouse: require('../../assets/stickers/anime-cel/around-town/lighthouse.webp'),
  tent: require('../../assets/stickers/anime-cel/around-town/tent.webp'),
  castle: require('../../assets/stickers/anime-cel/around-town/castle.webp'),
  skyscraper: require('../../assets/stickers/anime-cel/around-town/skyscraper.webp'),
  signpost: require('../../assets/stickers/anime-cel/around-town/signpost.webp'),

  // Shopping & Money
  coin: require('../../assets/stickers/anime-cel/shopping-and-money/coin.webp'),
  wallet: require('../../assets/stickers/anime-cel/shopping-and-money/wallet.webp'),
  creditcard: require('../../assets/stickers/anime-cel/shopping-and-money/creditcard.webp'),
  receipt: require('../../assets/stickers/anime-cel/shopping-and-money/receipt.webp'),
  shoppingcart: require('../../assets/stickers/anime-cel/shopping-and-money/shoppingcart.webp'),
  pricetag: require('../../assets/stickers/anime-cel/shopping-and-money/pricetag.webp'),
  cashregister: require('../../assets/stickers/anime-cel/shopping-and-money/cashregister.webp'),
  piggybank: require('../../assets/stickers/anime-cel/shopping-and-money/piggybank.webp'),
  coupon: require('../../assets/stickers/anime-cel/shopping-and-money/coupon.webp'),

  // Beach & Summer
  seashell: require('../../assets/stickers/anime-cel/beach-and-summer/seashell.webp'),
  sandcastle: require('../../assets/stickers/anime-cel/beach-and-summer/sandcastle.webp'),
  beachball: require('../../assets/stickers/anime-cel/beach-and-summer/beachball.webp'),
  flipflops: require('../../assets/stickers/anime-cel/beach-and-summer/flipflops.webp'),
  sunscreen: require('../../assets/stickers/anime-cel/beach-and-summer/sunscreen.webp'),
  beachumbrella: require('../../assets/stickers/anime-cel/beach-and-summer/beachumbrella.webp'),
  palmtree: require('../../assets/stickers/anime-cel/beach-and-summer/palmtree.webp'),
  starfish: require('../../assets/stickers/anime-cel/beach-and-summer/starfish.webp'),
  lifebuoy: require('../../assets/stickers/anime-cel/beach-and-summer/lifebuoy.webp'),

  // Travel & Adventure
  suitcase: require('../../assets/stickers/anime-cel/airport-and-adventure/suitcase.webp'),
  passport: require('../../assets/stickers/anime-cel/airport-and-adventure/passport.webp'),
  map: require('../../assets/stickers/anime-cel/airport-and-adventure/map.webp'),
  binoculars: require('../../assets/stickers/anime-cel/airport-and-adventure/binoculars.webp'),
  ticket: require('../../assets/stickers/anime-cel/airport-and-adventure/ticket.webp'),
  anchor: require('../../assets/stickers/anime-cel/airport-and-adventure/anchor.webp'),
  snorkel: require('../../assets/stickers/anime-cel/airport-and-adventure/snorkel.webp'),
  lantern: require('../../assets/stickers/anime-cel/airport-and-adventure/lantern.webp'),
  hammock: require('../../assets/stickers/anime-cel/airport-and-adventure/hammock.webp'),

  // Construction & Machines
  crane: require('../../assets/stickers/anime-cel/construction-and-machines/crane.webp'),
  excavator: require('../../assets/stickers/anime-cel/construction-and-machines/excavator.webp'),
  bulldozer: require('../../assets/stickers/anime-cel/construction-and-machines/bulldozer.webp'),
  forklift: require('../../assets/stickers/anime-cel/construction-and-machines/forklift.webp'),
  hardhat: require('../../assets/stickers/anime-cel/construction-and-machines/hardhat.webp'),
  trafficcone: require('../../assets/stickers/anime-cel/construction-and-machines/trafficcone.webp'),
  cementmixer: require('../../assets/stickers/anime-cel/construction-and-machines/cementmixer.webp'),
  dumptruck: require('../../assets/stickers/anime-cel/construction-and-machines/dumptruck.webp'),
  wheelbarrow: require('../../assets/stickers/anime-cel/construction-and-machines/wheelbarrow.webp'),

  // Sports Gear
  basketball: require('../../assets/stickers/anime-cel/sports-gear/basketball.webp'),
  football: require('../../assets/stickers/anime-cel/sports-gear/football.webp'),
  tennis: require('../../assets/stickers/anime-cel/sports-gear/tennis.webp'),
  skateboard: require('../../assets/stickers/anime-cel/sports-gear/skateboard.webp'),
  helmet: require('../../assets/stickers/anime-cel/sports-gear/helmet.webp'),
  trophy: require('../../assets/stickers/anime-cel/sports-gear/trophy.webp'),
  dumbbell: require('../../assets/stickers/anime-cel/sports-gear/dumbbell.webp'),
  surfboard: require('../../assets/stickers/anime-cel/sports-gear/surfboard.webp'),
  whistle: require('../../assets/stickers/anime-cel/sports-gear/whistle.webp'),

  // Music & Art
  guitar: require('../../assets/stickers/anime-cel/music-and-art/guitar.webp'),
  piano: require('../../assets/stickers/anime-cel/music-and-art/piano.webp'),
  drum: require('../../assets/stickers/anime-cel/music-and-art/drum.webp'),
  violin: require('../../assets/stickers/anime-cel/music-and-art/violin.webp'),
  microphone: require('../../assets/stickers/anime-cel/music-and-art/microphone.webp'),
  palette: require('../../assets/stickers/anime-cel/music-and-art/palette.webp'),
  paintbrush: require('../../assets/stickers/anime-cel/music-and-art/paintbrush.webp'),
  easel: require('../../assets/stickers/anime-cel/music-and-art/easel.webp'),
  trumpet: require('../../assets/stickers/anime-cel/music-and-art/trumpet.webp'),

  // Party & Celebrations
  balloon: require('../../assets/stickers/anime-cel/party-and-celebrations/balloon.webp'),
  giftbox: require('../../assets/stickers/anime-cel/party-and-celebrations/giftbox.webp'),
  fireworks: require('../../assets/stickers/anime-cel/party-and-celebrations/fireworks.webp'),
  partyhat: require('../../assets/stickers/anime-cel/party-and-celebrations/partyhat.webp'),
  confetti: require('../../assets/stickers/anime-cel/party-and-celebrations/confetti.webp'),
  sparkler: require('../../assets/stickers/anime-cel/party-and-celebrations/sparkler.webp'),
  streamer: require('../../assets/stickers/anime-cel/party-and-celebrations/streamer.webp'),
  ribbon: require('../../assets/stickers/anime-cel/party-and-celebrations/ribbon.webp'),
  pinata: require('../../assets/stickers/anime-cel/party-and-celebrations/pinata.webp'),

  // Rare Instruments
  accordion: require('../../assets/stickers/anime-cel/rare-instruments/accordion.webp'),
  harp: require('../../assets/stickers/anime-cel/rare-instruments/harp.webp'),
  banjo: require('../../assets/stickers/anime-cel/rare-instruments/banjo.webp'),
  saxophone: require('../../assets/stickers/anime-cel/rare-instruments/saxophone.webp'),
  xylophone: require('../../assets/stickers/anime-cel/rare-instruments/xylophone.webp'),
  tambourine: require('../../assets/stickers/anime-cel/rare-instruments/tambourine.webp'),
  bagpipes: require('../../assets/stickers/anime-cel/rare-instruments/bagpipes.webp'),
  cello: require('../../assets/stickers/anime-cel/rare-instruments/cello.webp'),
  ukulele: require('../../assets/stickers/anime-cel/rare-instruments/ukulele.webp'),

  // Garden & Flowers
  sunflower: require('../../assets/stickers/anime-cel/garden-and-plants/sunflower.webp'),
  rose: require('../../assets/stickers/anime-cel/garden-and-plants/rose.webp'),
  cactus: require('../../assets/stickers/anime-cel/garden-and-plants/cactus.webp'),
  tulip: require('../../assets/stickers/anime-cel/garden-and-plants/tulip.webp'),
  daisy: require('../../assets/stickers/anime-cel/garden-and-plants/daisy.webp'),
  acorn: require('../../assets/stickers/anime-cel/garden-and-plants/acorn.webp'),
  leaf: require('../../assets/stickers/anime-cel/garden-and-plants/leaf.webp'),
  pinecone: require('../../assets/stickers/anime-cel/garden-and-plants/pinecone.webp'),
  clover: require('../../assets/stickers/anime-cel/garden-and-plants/clover.webp'),

  // Camping & Outdoors
  campfire: require('../../assets/stickers/anime-cel/camping-and-outdoors/campfire.webp'),
  sleepingbag: require('../../assets/stickers/anime-cel/camping-and-outdoors/sleepingbag.webp'),
  firewood: require('../../assets/stickers/anime-cel/camping-and-outdoors/firewood.webp'),
  cooler: require('../../assets/stickers/anime-cel/camping-and-outdoors/cooler.webp'),
  thermos: require('../../assets/stickers/anime-cel/camping-and-outdoors/thermos.webp'),
  pocketknife: require('../../assets/stickers/anime-cel/camping-and-outdoors/pocketknife.webp'),
  marshmallow: require('../../assets/stickers/anime-cel/camping-and-outdoors/marshmallow.webp'),
  hikingboots: require('../../assets/stickers/anime-cel/camping-and-outdoors/hikingboots.webp'),
  canteen: require('../../assets/stickers/anime-cel/camping-and-outdoors/canteen.webp'),

  // Space & Cosmos
  rocket: require('../../assets/stickers/anime-cel/space-and-cosmos/rocket.webp'),
  astronaut: require('../../assets/stickers/anime-cel/space-and-cosmos/astronaut.webp'),
  satellite: require('../../assets/stickers/anime-cel/space-and-cosmos/satellite.webp'),
  planet: require('../../assets/stickers/anime-cel/space-and-cosmos/planet.webp'),
  asteroid: require('../../assets/stickers/anime-cel/space-and-cosmos/asteroid.webp'),
  ufo: require('../../assets/stickers/anime-cel/space-and-cosmos/ufo.webp'),
  rover: require('../../assets/stickers/anime-cel/space-and-cosmos/rover.webp'),
  nebula: require('../../assets/stickers/anime-cel/space-and-cosmos/nebula.webp'),
  eclipse: require('../../assets/stickers/anime-cel/space-and-cosmos/eclipse.webp'),

  // Dinosaurs & Prehistoric
  trex: require('../../assets/stickers/anime-cel/dinosaurs-and-prehistoric/trex.webp'),
  triceratops: require('../../assets/stickers/anime-cel/dinosaurs-and-prehistoric/triceratops.webp'),
  stegosaurus: require('../../assets/stickers/anime-cel/dinosaurs-and-prehistoric/stegosaurus.webp'),
  pterodactyl: require('../../assets/stickers/anime-cel/dinosaurs-and-prehistoric/pterodactyl.webp'),
  mammoth: require('../../assets/stickers/anime-cel/dinosaurs-and-prehistoric/mammoth.webp'),
  sabertooth: require('../../assets/stickers/anime-cel/dinosaurs-and-prehistoric/sabertooth.webp'),
  amber: require('../../assets/stickers/anime-cel/dinosaurs-and-prehistoric/amber.webp'),
  footprint: require('../../assets/stickers/anime-cel/dinosaurs-and-prehistoric/footprint.webp'),
  skeleton: require('../../assets/stickers/anime-cel/dinosaurs-and-prehistoric/skeleton.webp'),

  // Fantasy & Fairy Tales
  dragon: require('../../assets/stickers/anime-cel/fantasy-and-fairy-tales/dragon.webp'),
  unicorn: require('../../assets/stickers/anime-cel/fantasy-and-fairy-tales/unicorn.webp'),
  crown: require('../../assets/stickers/anime-cel/fantasy-and-fairy-tales/crown.webp'),
  sword: require('../../assets/stickers/anime-cel/fantasy-and-fairy-tales/sword.webp'),
  shield: require('../../assets/stickers/anime-cel/fantasy-and-fairy-tales/shield.webp'),
  potion: require('../../assets/stickers/anime-cel/fantasy-and-fairy-tales/potion.webp'),
  treasurechest: require('../../assets/stickers/anime-cel/fantasy-and-fairy-tales/treasurechest.webp'),
  magicwand: require('../../assets/stickers/anime-cel/fantasy-and-fairy-tales/magicwand.webp'),
  knight: require('../../assets/stickers/anime-cel/fantasy-and-fairy-tales/knight.webp'),

  // Everyday Actions
  run: require('../../assets/stickers/anime-cel/everyday-actions/run.webp'),
  jump: require('../../assets/stickers/anime-cel/everyday-actions/jump.webp'),
  swim: require('../../assets/stickers/anime-cel/everyday-actions/swim.webp'),
  cook: require('../../assets/stickers/anime-cel/everyday-actions/cook.webp'),
  read: require('../../assets/stickers/anime-cel/everyday-actions/read.webp'),
  sleep: require('../../assets/stickers/anime-cel/everyday-actions/sleep.webp'),
  paint: require('../../assets/stickers/anime-cel/everyday-actions/paint.webp'),
  sing: require('../../assets/stickers/anime-cel/everyday-actions/sing.webp'),
  dance: require('../../assets/stickers/anime-cel/everyday-actions/dance.webp'),

  // Daily Routine Verbs
  brush: require('../../assets/stickers/anime-cel/daily-routine-verbs/brush.webp'),
  wash: require('../../assets/stickers/anime-cel/daily-routine-verbs/wash.webp'),
  eat: require('../../assets/stickers/anime-cel/daily-routine-verbs/eat.webp'),
  drink: require('../../assets/stickers/anime-cel/daily-routine-verbs/drink.webp'),
  write: require('../../assets/stickers/anime-cel/daily-routine-verbs/write.webp'),
  draw: require('../../assets/stickers/anime-cel/daily-routine-verbs/draw.webp'),
  laugh: require('../../assets/stickers/anime-cel/daily-routine-verbs/laugh.webp'),
  cry: require('../../assets/stickers/anime-cel/daily-routine-verbs/cry.webp'),
  wave: require('../../assets/stickers/anime-cel/daily-routine-verbs/wave.webp'),

  // Active Verbs (Outdoor)
  climb: require('../../assets/stickers/anime-cel/outdoor-actions/climb.webp'),
  ski: require('../../assets/stickers/anime-cel/outdoor-actions/ski.webp'),
  surf: require('../../assets/stickers/anime-cel/outdoor-actions/surf.webp'),
  juggle: require('../../assets/stickers/anime-cel/outdoor-actions/juggle.webp'),
  kayak: require('../../assets/stickers/anime-cel/outdoor-actions/kayak.webp'),
  hike: require('../../assets/stickers/anime-cel/outdoor-actions/hike.webp'),
  skate: require('../../assets/stickers/anime-cel/outdoor-actions/skate.webp'),
  knit: require('../../assets/stickers/anime-cel/outdoor-actions/knit.webp'),
  garden: require('../../assets/stickers/anime-cel/outdoor-actions/garden.webp'),

  // Jobs & Uniforms
  chef: require('../../assets/stickers/anime-cel/jobs-and-uniforms/chef.webp'),
  doctor: require('../../assets/stickers/anime-cel/jobs-and-uniforms/doctor.webp'),
  firefighter: require('../../assets/stickers/anime-cel/jobs-and-uniforms/firefighter.webp'),
  pilot: require('../../assets/stickers/anime-cel/jobs-and-uniforms/pilot.webp'),
  detective: require('../../assets/stickers/anime-cel/jobs-and-uniforms/detective.webp'),
  farmer: require('../../assets/stickers/anime-cel/jobs-and-uniforms/farmer.webp'),
  teacher: require('../../assets/stickers/anime-cel/jobs-and-uniforms/teacher.webp'),
  police: require('../../assets/stickers/anime-cel/jobs-and-uniforms/police.webp'),
  mechanic: require('../../assets/stickers/anime-cel/jobs-and-uniforms/mechanic.webp'),

  // Emotions & Feelings
  happy: require('../../assets/stickers/anime-cel/emotions-and-feelings/happy.webp'),
  sad: require('../../assets/stickers/anime-cel/emotions-and-feelings/sad.webp'),
  angry: require('../../assets/stickers/anime-cel/emotions-and-feelings/angry.webp'),
  surprised: require('../../assets/stickers/anime-cel/emotions-and-feelings/surprised.webp'),
  scared: require('../../assets/stickers/anime-cel/emotions-and-feelings/scared.webp'),
  sleepy: require('../../assets/stickers/anime-cel/emotions-and-feelings/sleepy.webp'),
  proud: require('../../assets/stickers/anime-cel/emotions-and-feelings/proud.webp'),
  confused: require('../../assets/stickers/anime-cel/emotions-and-feelings/confused.webp'),
  excited: require('../../assets/stickers/anime-cel/emotions-and-feelings/excited.webp'),

  // Visual Adjectives
  hot: require('../../assets/stickers/anime-cel/visual-adjectives/hot.webp'),
  cold: require('../../assets/stickers/anime-cel/visual-adjectives/cold.webp'),
  heavy: require('../../assets/stickers/anime-cel/visual-adjectives/heavy.webp'),
  empty: require('../../assets/stickers/anime-cel/visual-adjectives/empty.webp'),
  full: require('../../assets/stickers/anime-cel/visual-adjectives/full.webp'),
  wet: require('../../assets/stickers/anime-cel/visual-adjectives/wet.webp'),
  broken: require('../../assets/stickers/anime-cel/visual-adjectives/broken.webp'),
  dirty: require('../../assets/stickers/anime-cel/visual-adjectives/dirty.webp'),
  sharp: require('../../assets/stickers/anime-cel/visual-adjectives/sharp.webp'),

  // Body & Face
  eye: require('../../assets/stickers/anime-cel/body-and-face/eye.webp'),
  ear: require('../../assets/stickers/anime-cel/body-and-face/ear.webp'),
  nose: require('../../assets/stickers/anime-cel/body-and-face/nose.webp'),
  hand: require('../../assets/stickers/anime-cel/body-and-face/hand.webp'),
  foot: require('../../assets/stickers/anime-cel/body-and-face/foot.webp'),
  tooth: require('../../assets/stickers/anime-cel/body-and-face/tooth.webp'),
  heart: require('../../assets/stickers/anime-cel/body-and-face/heart.webp'),
  brain: require('../../assets/stickers/anime-cel/body-and-face/brain.webp'),
  bone: require('../../assets/stickers/anime-cel/body-and-face/bone.webp'),

  // Doctor & First Aid
  stethoscope: require('../../assets/stickers/anime-cel/health-and-medical/stethoscope.webp'),
  bandage: require('../../assets/stickers/anime-cel/health-and-medical/bandage.webp'),
  syringe: require('../../assets/stickers/anime-cel/health-and-medical/syringe.webp'),
  firstaid: require('../../assets/stickers/anime-cel/health-and-medical/firstaid.webp'),
  crutch: require('../../assets/stickers/anime-cel/health-and-medical/crutch.webp'),
  wheelchair: require('../../assets/stickers/anime-cel/health-and-medical/wheelchair.webp'),
  capsule: require('../../assets/stickers/anime-cel/health-and-medical/capsule.webp'),
  ambulance: require('../../assets/stickers/anime-cel/health-and-medical/ambulance.webp'),
  mask: require('../../assets/stickers/anime-cel/health-and-medical/mask.webp'),
};

const INK_WASH_SKINS: Record<string, StickerImageAsset> = {
  // Fruit & Veg (Part 1)
  apple: require('../../assets/stickers/ink-wash/fruit-and-veg/apple.webp'),
  banana: require('../../assets/stickers/ink-wash/fruit-and-veg/banana.webp'),
  carrot: require('../../assets/stickers/ink-wash/fruit-and-veg/carrot.webp'),
  broccoli: require('../../assets/stickers/ink-wash/fruit-and-veg/broccoli.webp'),
  strawberry: require('../../assets/stickers/ink-wash/fruit-and-veg/strawberry.webp'),
  avocado: require('../../assets/stickers/ink-wash/fruit-and-veg/avocado.webp'),
  grapes: require('../../assets/stickers/ink-wash/fruit-and-veg/grapes.webp'),
  corn: require('../../assets/stickers/ink-wash/fruit-and-veg/corn.webp'),
  watermelon: require('../../assets/stickers/ink-wash/fruit-and-veg/watermelon.webp'),

  // Fruit & Veg (Part 2)
  orange: require('../../assets/stickers/ink-wash/fruit-and-veg-2/orange.webp'),
  lemon: require('../../assets/stickers/ink-wash/fruit-and-veg-2/lemon.webp'),
  tomato: require('../../assets/stickers/ink-wash/fruit-and-veg-2/tomato.webp'),
  potato: require('../../assets/stickers/ink-wash/fruit-and-veg-2/potato.webp'),
  onion: require('../../assets/stickers/ink-wash/fruit-and-veg-2/onion.webp'),
  pepper: require('../../assets/stickers/ink-wash/fruit-and-veg-2/pepper.webp'),
  cucumber: require('../../assets/stickers/ink-wash/fruit-and-veg-2/cucumber.webp'),
  mushroom: require('../../assets/stickers/ink-wash/fruit-and-veg-2/mushroom.webp'),
  pear: require('../../assets/stickers/ink-wash/fruit-and-veg-2/pear.webp'),

  // Fruit & Veg (Part 3)
  cherry: require('../../assets/stickers/ink-wash/fruit-and-veg-3/cherry.webp'),
  peach: require('../../assets/stickers/ink-wash/fruit-and-veg-3/peach.webp'),
  pumpkin: require('../../assets/stickers/ink-wash/fruit-and-veg-3/pumpkin.webp'),
  eggplant: require('../../assets/stickers/ink-wash/fruit-and-veg-3/eggplant.webp'),
  garlic: require('../../assets/stickers/ink-wash/fruit-and-veg-3/garlic.webp'),
  lettuce: require('../../assets/stickers/ink-wash/fruit-and-veg-3/lettuce.webp'),
  radish: require('../../assets/stickers/ink-wash/fruit-and-veg-3/radish.webp'),
  pea: require('../../assets/stickers/ink-wash/fruit-and-veg-3/pea.webp'),
  celery: require('../../assets/stickers/ink-wash/fruit-and-veg-3/celery.webp'),
};

/**
 * Per-style sticker image overrides (`wordId -> require('...webp')`).
 * Any word not yet skinned in a secondary style gracefully falls back to `indie-vinyl`.
 */
const STYLE_IMAGE_OVERRIDES: Partial<Record<ArtStyleId, Record<string, StickerImageAsset>>> = {
  'cute-kawaii': CUTE_KAWAII_SKINS,
  'anime-cel': ANIME_CEL_SKINS,
  illustrated: INK_WASH_SKINS,
};

/**
 * Resolves the display image for a vocabulary word in the currently active art style,
 * falling back seamlessly to the default `indie-vinyl` sticker when a secondary style
 * does not yet include that word.
 */
export function resolveStickerImage(
  word: Pick<VocabWord, 'id' | 'image'>,
  activeStyle: ArtStyleId,
): StickerImageAsset {
  if (activeStyle === 'indie-vinyl') return word.image;
  return STYLE_IMAGE_OVERRIDES[activeStyle]?.[word.id] ?? word.image;
}

/**
 * Returns the word with the dimensions and tap mask of the art it is drawn with
 * in the given style. `image` is left alone, so `resolveStickerImage` still works.
 */
export function resolveStickerWord(word: VocabWord, activeStyle: ArtStyleId): VocabWord {
  const skinned = STYLE_IMAGE_OVERRIDES[activeStyle]?.[word.id];
  const metrics = STYLE_MANIFESTS[activeStyle]?.[word.id];
  if (!skinned || !metrics) return word;
  const { width, height, hitmaskSize, hitmaskHex } = metrics;
  return { ...word, width, height, hitmaskSize, hitmaskHex };
}

/**
 * Returns how many stickers are currently skinned for a given ArtStyleId.
 */
export function getSkinnedCount(styleId: ArtStyleId, totalLiveWords: number): number {
  if (styleId === 'indie-vinyl') return totalLiveWords;
  return Object.keys(STYLE_IMAGE_OVERRIDES[styleId] ?? {}).length;
}
