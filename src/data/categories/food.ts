import { buildWord, type ManifestMap } from '@/data/build-word';
import type { VocabPack, VocabWord } from '@/types/vocab';
import cafeBakeryManifestRaw from '../../../assets/stickers/indie-vinyl/cafe-and-bakery/manifest.json';
import dessertsManifestRaw from '../../../assets/stickers/indie-vinyl/desserts-and-sweets/manifest.json';
import exoticFruitManifestRaw from '../../../assets/stickers/indie-vinyl/exotic-fruit/manifest.json';
import fruitVegManifestRaw from '../../../assets/stickers/indie-vinyl/fruit-and-veg/manifest.json';
import fruitVeg2ManifestRaw from '../../../assets/stickers/indie-vinyl/fruit-and-veg-2/manifest.json';
import fruitVeg3ManifestRaw from '../../../assets/stickers/indie-vinyl/fruit-and-veg-3/manifest.json';
import kitchenGearManifestRaw from '../../../assets/stickers/indie-vinyl/kitchen-gear/manifest.json';
import mealsManifestRaw from '../../../assets/stickers/indie-vinyl/meals-and-street-food/manifest.json';
import pantryManifestRaw from '../../../assets/stickers/indie-vinyl/supermarket-and-pantry/manifest.json';

const fruitVegManifest = fruitVegManifestRaw as ManifestMap;
const fruitVeg2Manifest = fruitVeg2ManifestRaw as ManifestMap;
const fruitVeg3Manifest = fruitVeg3ManifestRaw as ManifestMap;
const cafeBakeryManifest = cafeBakeryManifestRaw as ManifestMap;
const mealsManifest = mealsManifestRaw as ManifestMap;
const kitchenGearManifest = kitchenGearManifestRaw as ManifestMap;
const dessertsManifest = dessertsManifestRaw as ManifestMap;
const exoticFruitManifest = exoticFruitManifestRaw as ManifestMap;
const pantryManifest = pantryManifestRaw as ManifestMap;

const FRUIT_VEG_WORDS: VocabWord[] = [
  buildWord(fruitVegManifest, 'apple', 'Apple', '/ˈæp.əl/', 'She packed a crisp red apple for lunch.', require('../../../assets/stickers/indie-vinyl/fruit-and-veg/apple.webp')),
  buildWord(fruitVegManifest, 'banana', 'Banana', '/bəˈnɑː.nə/', 'I slice a banana onto my morning oats.', require('../../../assets/stickers/indie-vinyl/fruit-and-veg/banana.webp')),
  buildWord(fruitVegManifest, 'carrot', 'Carrot', '/ˈkær.ət/', 'Chop the carrot into thin rounds for the soup.', require('../../../assets/stickers/indie-vinyl/fruit-and-veg/carrot.webp')),
  buildWord(fruitVegManifest, 'broccoli', 'Broccoli', '/ˈbrɒk.əl.i/', 'Steamed broccoli goes great with garlic.', require('../../../assets/stickers/indie-vinyl/fruit-and-veg/broccoli.webp')),
  buildWord(fruitVegManifest, 'strawberry', 'Strawberry', '/ˈstrɔː.bər.i/', 'Each strawberry was sweet and juicy.', require('../../../assets/stickers/indie-vinyl/fruit-and-veg/strawberry.webp')),
  buildWord(fruitVegManifest, 'avocado', 'Avocado', '/ˌæv.əˈkɑː.dəʊ/', 'Spread ripe avocado on warm toast.', require('../../../assets/stickers/indie-vinyl/fruit-and-veg/avocado.webp')),
  buildWord(fruitVegManifest, 'grapes', 'Grapes', '/ɡreɪps/', 'He snacked on a cold bunch of purple grapes.', require('../../../assets/stickers/indie-vinyl/fruit-and-veg/grapes.webp')),
  buildWord(fruitVegManifest, 'corn', 'Corn', '/kɔːn/', 'We grilled sweet corn at the picnic.', require('../../../assets/stickers/indie-vinyl/fruit-and-veg/corn.webp')),
  buildWord(fruitVegManifest, 'watermelon', 'Watermelon', '/ˈwɔː.tə.mel.ən/', 'Nothing beats cold watermelon in summer.', require('../../../assets/stickers/indie-vinyl/fruit-and-veg/watermelon.webp')),
];

const FRUIT_VEG_2_WORDS: VocabWord[] = [
  buildWord(fruitVeg2Manifest, 'orange', 'Orange', '/ˈɒr.ɪndʒ/', 'Peel a sweet orange for an afternoon snack.', require('../../../assets/stickers/indie-vinyl/fruit-and-veg-2/orange.webp')),
  buildWord(fruitVeg2Manifest, 'lemon', 'Lemon', '/ˈlem.ən/', 'Squeeze fresh lemon juice over the fish.', require('../../../assets/stickers/indie-vinyl/fruit-and-veg-2/lemon.webp')),
  buildWord(fruitVeg2Manifest, 'tomato', 'Tomato', '/təˈmɑː.təʊ/', 'Slice a ripe red tomato for the burger.', require('../../../assets/stickers/indie-vinyl/fruit-and-veg-2/tomato.webp')),
  buildWord(fruitVeg2Manifest, 'potato', 'Potato', '/pəˈteɪ.təʊ/', 'We baked a crispy potato in the oven.', require('../../../assets/stickers/indie-vinyl/fruit-and-veg-2/potato.webp')),
  buildWord(fruitVeg2Manifest, 'onion', 'Onion', '/ˈʌn.jən/', 'Chopping a red onion always makes my eyes water.', require('../../../assets/stickers/indie-vinyl/fruit-and-veg-2/onion.webp')),
  buildWord(fruitVeg2Manifest, 'pepper', 'Pepper', '/ˈpep.ər/', 'Dice the red bell pepper for the stir-fry.', require('../../../assets/stickers/indie-vinyl/fruit-and-veg-2/pepper.webp')),
  buildWord(fruitVeg2Manifest, 'cucumber', 'Cucumber', '/ˈkjuː.kʌm.bər/', 'Cool cucumber slices make a salad refreshing.', require('../../../assets/stickers/indie-vinyl/fruit-and-veg-2/cucumber.webp')),
  buildWord(fruitVeg2Manifest, 'mushroom', 'Mushroom', '/ˈmʌʃ.ruːm/', 'Add sliced mushrooms to the pasta sauce.', require('../../../assets/stickers/indie-vinyl/fruit-and-veg-2/mushroom.webp')),
  buildWord(fruitVeg2Manifest, 'pear', 'Pear', '/peər/', 'The ripe green pear was soft and juicy.', require('../../../assets/stickers/indie-vinyl/fruit-and-veg-2/pear.webp')),
];

const FRUIT_VEG_3_WORDS: VocabWord[] = [
  buildWord(fruitVeg3Manifest, 'cherry', 'Cherry', '/ˈtʃer.i/', 'She picked a sweet red cherry from the bowl.', require('../../../assets/stickers/indie-vinyl/fruit-and-veg-3/cherry.webp')),
  buildWord(fruitVeg3Manifest, 'peach', 'Peach', '/piːtʃ/', 'A fuzzy summer peach tastes wonderful when ripe.', require('../../../assets/stickers/indie-vinyl/fruit-and-veg-3/peach.webp')),
  buildWord(fruitVeg3Manifest, 'pumpkin', 'Pumpkin', '/ˈpʌmp.kɪn/', 'They roasted spiced orange pumpkin for autumn soup.', require('../../../assets/stickers/indie-vinyl/fruit-and-veg-3/pumpkin.webp')),
  buildWord(fruitVeg3Manifest, 'eggplant', 'Eggplant', '/ˈeɡ.plɑːnt/', 'Slice the glossy purple eggplant before grilling it.', require('../../../assets/stickers/indie-vinyl/fruit-and-veg-3/eggplant.webp')),
  buildWord(fruitVeg3Manifest, 'garlic', 'Garlic', '/ˈɡɑː.lɪk/', 'Add two crushed cloves of garlic to the pan.', require('../../../assets/stickers/indie-vinyl/fruit-and-veg-3/garlic.webp')),
  buildWord(fruitVeg3Manifest, 'lettuce', 'Lettuce', '/ˈlet.ɪs/', 'Wash the crisp green lettuce leaves before serving.', require('../../../assets/stickers/indie-vinyl/fruit-and-veg-3/lettuce.webp')),
  buildWord(fruitVeg3Manifest, 'radish', 'Radish', '/ˈræd.ɪʃ/', 'Thin slices of pink radish add crunch to a salad.', require('../../../assets/stickers/indie-vinyl/fruit-and-veg-3/radish.webp')),
  buildWord(fruitVeg3Manifest, 'pea', 'Pea', '/piː/', 'Pop open the green pod to find sweet peas inside.', require('../../../assets/stickers/indie-vinyl/fruit-and-veg-3/pea.webp')),
  buildWord(fruitVeg3Manifest, 'celery', 'Celery', '/ˈsel.ər.i/', 'Chop two stalks of crunchy celery for the stew.', require('../../../assets/stickers/indie-vinyl/fruit-and-veg-3/celery.webp')),
];

const CAFE_BAKERY_WORDS: VocabWord[] = [
  buildWord(cafeBakeryManifest, 'coffee', 'Coffee', '/ˈkɒf.i/', 'I grabbed a hot coffee on the way to work.', require('../../../assets/stickers/indie-vinyl/cafe-and-bakery/coffee.webp')),
  buildWord(cafeBakeryManifest, 'tea', 'Tea', '/tiː/', 'Would you like a cup of green tea?', require('../../../assets/stickers/indie-vinyl/cafe-and-bakery/tea.webp')),
  buildWord(cafeBakeryManifest, 'croissant', 'Croissant', '/ˈkwæs.ɒ̃/', 'The bakery sells warm butter croissants.', require('../../../assets/stickers/indie-vinyl/cafe-and-bakery/croissant.webp')),
  buildWord(cafeBakeryManifest, 'donut', 'Donut', '/ˈdəʊ.nʌt/', 'She chose a pink donut with sprinkles.', require('../../../assets/stickers/indie-vinyl/cafe-and-bakery/donut.webp')),
  buildWord(cafeBakeryManifest, 'cupcake', 'Cupcake', '/ˈkʌp.keɪk/', 'There is a cherry on top of the cupcake.', require('../../../assets/stickers/indie-vinyl/cafe-and-bakery/cupcake.webp')),
  buildWord(cafeBakeryManifest, 'milk', 'Milk', '/mɪlk/', 'We need a fresh carton of milk from the shop.', require('../../../assets/stickers/indie-vinyl/cafe-and-bakery/milk.webp')),
  buildWord(cafeBakeryManifest, 'juice', 'Juice', '/dʒuːs/', 'Fresh orange juice is my favorite breakfast drink.', require('../../../assets/stickers/indie-vinyl/cafe-and-bakery/juice.webp')),
  buildWord(cafeBakeryManifest, 'bread', 'Bread', '/bred/', 'The smell of freshly baked bread filled the room.', require('../../../assets/stickers/indie-vinyl/cafe-and-bakery/bread.webp')),
  buildWord(cafeBakeryManifest, 'cheese', 'Cheese', '/tʃiːz/', 'Add a slice of yellow cheese to the sandwich.', require('../../../assets/stickers/indie-vinyl/cafe-and-bakery/cheese.webp')),
];

const MEALS_WORDS: VocabWord[] = [
  buildWord(mealsManifest, 'pizza', 'Pizza', '/ˈpiːt.sə/', 'Let us share a pepperoni pizza tonight.', require('../../../assets/stickers/indie-vinyl/meals-and-street-food/pizza.webp')),
  buildWord(mealsManifest, 'burger', 'Burger', '/ˈbɜː.ɡər/', 'He ordered a cheeseburger with extra lettuce.', require('../../../assets/stickers/indie-vinyl/meals-and-street-food/burger.webp')),
  buildWord(mealsManifest, 'sushi', 'Sushi', '/ˈsuː.ʃi/', 'Salmon and avocado sushi is delicious.', require('../../../assets/stickers/indie-vinyl/meals-and-street-food/sushi.webp')),
  buildWord(mealsManifest, 'taco', 'Taco', '/ˈtæk.əʊ/', 'We tried crunchy street tacos at the market.', require('../../../assets/stickers/indie-vinyl/meals-and-street-food/taco.webp')),
  buildWord(mealsManifest, 'noodles', 'Noodles', '/ˈnuː.dəlz/', 'She ate a steaming bowl of ramen noodles.', require('../../../assets/stickers/indie-vinyl/meals-and-street-food/noodles.webp')),
  buildWord(mealsManifest, 'salad', 'Salad', '/ˈsæl.əd/', 'A crisp green salad makes a light lunch.', require('../../../assets/stickers/indie-vinyl/meals-and-street-food/salad.webp')),
  buildWord(mealsManifest, 'sandwich', 'Sandwich', '/ˈsæn.wɪdʒ/', 'I cut the club sandwich into triangles.', require('../../../assets/stickers/indie-vinyl/meals-and-street-food/sandwich.webp')),
  buildWord(mealsManifest, 'soup', 'Soup', '/suːp/', 'Warm tomato soup is perfect on a rainy day.', require('../../../assets/stickers/indie-vinyl/meals-and-street-food/soup.webp')),
  buildWord(mealsManifest, 'fries', 'Fries', '/fraɪz/', 'The golden fries came hot and salty.', require('../../../assets/stickers/indie-vinyl/meals-and-street-food/fries.webp')),
];

const KITCHEN_GEAR_WORDS: VocabWord[] = [
  buildWord(kitchenGearManifest, 'fork', 'Fork', '/fɔːk/', 'Place the fork on the left side of the plate.', require('../../../assets/stickers/indie-vinyl/kitchen-gear/fork.webp')),
  buildWord(kitchenGearManifest, 'spoon', 'Spoon', '/spuːn/', 'Use a spoon to stir the hot soup.', require('../../../assets/stickers/indie-vinyl/kitchen-gear/spoon.webp')),
  buildWord(kitchenGearManifest, 'knife', 'Knife', '/naɪf/', 'Be careful with that sharp chef knife.', require('../../../assets/stickers/indie-vinyl/kitchen-gear/knife.webp')),
  buildWord(kitchenGearManifest, 'mug', 'Mug', '/mʌɡ/', 'My favorite teal mug keeps drinks warm.', require('../../../assets/stickers/indie-vinyl/kitchen-gear/mug.webp')),
  buildWord(kitchenGearManifest, 'teapot', 'Teapot', '/ˈtiː.pɒt/', 'She poured tea from a red ceramic teapot.', require('../../../assets/stickers/indie-vinyl/kitchen-gear/teapot.webp')),
  buildWord(kitchenGearManifest, 'pan', 'Pan', '/pæn/', 'Heat a little oil in the frying pan.', require('../../../assets/stickers/indie-vinyl/kitchen-gear/pan.webp')),
  buildWord(kitchenGearManifest, 'blender', 'Blender', '/ˈblen.dər/', 'Toss fruit and yogurt into the blender.', require('../../../assets/stickers/indie-vinyl/kitchen-gear/blender.webp')),
  buildWord(kitchenGearManifest, 'kettle', 'Kettle', '/ˈket.əl/', 'The kettle whistled when the water boiled.', require('../../../assets/stickers/indie-vinyl/kitchen-gear/kettle.webp')),
  buildWord(kitchenGearManifest, 'whisk', 'Whisk', '/wɪsk/', 'Beat the eggs quickly with a metal whisk.', require('../../../assets/stickers/indie-vinyl/kitchen-gear/whisk.webp')),
];

const DESSERTS_SWEETS_WORDS: VocabWord[] = [
  buildWord(dessertsManifest, 'cake', 'Cake', '/keɪk/', 'Make a wish before blowing out the birthday cake candle.', require('../../../assets/stickers/indie-vinyl/desserts-and-sweets/cake.webp')),
  buildWord(dessertsManifest, 'icecream', 'Ice Cream', '/ˈaɪs kriːm/', 'We shared a double scoop of ice cream at the beach.', require('../../../assets/stickers/indie-vinyl/desserts-and-sweets/icecream.webp')),
  buildWord(dessertsManifest, 'cookie', 'Cookie', '/ˈkʊk.i/', 'A warm chocolate chip cookie smells amazing out of the oven.', require('../../../assets/stickers/indie-vinyl/desserts-and-sweets/cookie.webp')),
  buildWord(dessertsManifest, 'pancake', 'Pancake', '/ˈpæn.keɪk/', 'Pour golden maple syrup over the warm pancake stack.', require('../../../assets/stickers/indie-vinyl/desserts-and-sweets/pancake.webp')),
  buildWord(dessertsManifest, 'waffle', 'Waffle', '/ˈwɒf.əl/', 'She topped her crisp Belgian waffle with fresh blueberries.', require('../../../assets/stickers/indie-vinyl/desserts-and-sweets/waffle.webp')),
  buildWord(dessertsManifest, 'chocolate', 'Chocolate', '/ˈtʃɒk.lət/', 'Break off two squares of dark chocolate for dessert.', require('../../../assets/stickers/indie-vinyl/desserts-and-sweets/chocolate.webp')),
  buildWord(dessertsManifest, 'lollipop', 'Lollipop', '/ˈlɒl.i.pɒp/', 'The candy shop sells colorful rainbow swirl lollipops.', require('../../../assets/stickers/indie-vinyl/desserts-and-sweets/lollipop.webp')),
  buildWord(dessertsManifest, 'honey', 'Honey', '/ˈhʌn.i/', 'Stir a spoonful of sweet golden honey into your tea.', require('../../../assets/stickers/indie-vinyl/desserts-and-sweets/honey.webp')),
  buildWord(dessertsManifest, 'popcorn', 'Popcorn', '/ˈpɒp.kɔːn/', 'We bought a big striped box of popcorn at the cinema.', require('../../../assets/stickers/indie-vinyl/desserts-and-sweets/popcorn.webp')),
];

const EXOTIC_FRUIT_WORDS: VocabWord[] = [
  buildWord(exoticFruitManifest, 'dragonfruit', 'Dragonfruit', '/ˈdræɡ.ən.fruːt/', 'Dragonfruit has bright pink skin and speckled flesh.', require('../../../assets/stickers/indie-vinyl/exotic-fruit/dragonfruit.webp')),
  buildWord(exoticFruitManifest, 'pomegranate', 'Pomegranate', '/ˈpɒm.ɪ.ɡræn.ɪt/', 'She sprinkled ruby pomegranate seeds over the salad.', require('../../../assets/stickers/indie-vinyl/exotic-fruit/pomegranate.webp')),
  buildWord(exoticFruitManifest, 'papaya', 'Papaya', '/pəˈpaɪ.ə/', 'Squeeze fresh lime over chilled orange papaya.', require('../../../assets/stickers/indie-vinyl/exotic-fruit/papaya.webp')),
  buildWord(exoticFruitManifest, 'kiwi', 'Kiwi', '/ˈkiː.wiː/', 'Peel the fuzzy kiwi before slicing it.', require('../../../assets/stickers/indie-vinyl/exotic-fruit/kiwi.webp')),
  buildWord(exoticFruitManifest, 'mango', 'Mango', '/ˈmæŋ.ɡəʊ/', 'Sweet ripe mango makes the best summer smoothie.', require('../../../assets/stickers/indie-vinyl/exotic-fruit/mango.webp')),
  buildWord(exoticFruitManifest, 'pineapple', 'Pineapple', '/ˈpaɪn.æp.əl/', 'They grilled rings of golden pineapple.', require('../../../assets/stickers/indie-vinyl/exotic-fruit/pineapple.webp')),
  buildWord(exoticFruitManifest, 'coconut', 'Coconut', '/ˈkəʊ.kə.nʌt/', 'We drank cool water straight from a fresh coconut.', require('../../../assets/stickers/indie-vinyl/exotic-fruit/coconut.webp')),
  buildWord(exoticFruitManifest, 'fig', 'Fig', '/fɪɡ/', 'Purple figs pair wonderfully with soft cheese.', require('../../../assets/stickers/indie-vinyl/exotic-fruit/fig.webp')),
  buildWord(exoticFruitManifest, 'lychee', 'Lychee', '/ˈliː.tʃiː/', 'Peel the bumpy red shell to reach the sweet lychee.', require('../../../assets/stickers/indie-vinyl/exotic-fruit/lychee.webp')),
];

const PANTRY_WORDS: VocabWord[] = [
  buildWord(pantryManifest, 'yogurt', 'Yogurt', '/ˈjɒɡ.ət/', 'I eat creamy yogurt with berries every morning.', require('../../../assets/stickers/indie-vinyl/supermarket-and-pantry/yogurt.webp')),
  buildWord(pantryManifest, 'soda', 'Soda', '/ˈsəʊ.də/', 'He poured a cold glass of fizzy orange soda.', require('../../../assets/stickers/indie-vinyl/supermarket-and-pantry/soda.webp')),
  buildWord(pantryManifest, 'peanutbutter', 'Peanut Butter', '/ˌpiː.nʌt ˈbʌt.ər/', 'She spread smooth peanut butter onto warm toast.', require('../../../assets/stickers/indie-vinyl/supermarket-and-pantry/peanutbutter.webp')),
  buildWord(pantryManifest, 'jam', 'Jam', '/dʒæm/', 'Homemade strawberry jam tastes great on scones.', require('../../../assets/stickers/indie-vinyl/supermarket-and-pantry/jam.webp')),
  buildWord(pantryManifest, 'butter', 'Butter', '/ˈbʌt.ər/', 'Melt a little butter in the frying pan first.', require('../../../assets/stickers/indie-vinyl/supermarket-and-pantry/butter.webp')),
  buildWord(pantryManifest, 'oliveoil', 'Olive Oil', '/ˌɒl.ɪv ˈɔɪl/', 'Drizzle extra virgin olive oil over the salad.', require('../../../assets/stickers/indie-vinyl/supermarket-and-pantry/oliveoil.webp')),
  buildWord(pantryManifest, 'cereal', 'Cereal', '/ˈsɪə.ri.əl/', 'He poured crunchy cereal into a big bowl.', require('../../../assets/stickers/indie-vinyl/supermarket-and-pantry/cereal.webp')),
  buildWord(pantryManifest, 'flour', 'Flour', '/flaʊər/', 'Dust the counter with white flour before rolling dough.', require('../../../assets/stickers/indie-vinyl/supermarket-and-pantry/flour.webp')),
  buildWord(pantryManifest, 'ketchup', 'Ketchup', '/ˈketʃ.ʌp/', 'She squeezed tomato ketchup onto her crispy fries.', require('../../../assets/stickers/indie-vinyl/supermarket-and-pantry/ketchup.webp')),
];

export const FOOD_PACKS: VocabPack[] = [
  {
    id: 'fruit-and-veg',
    categoryId: 'food',
    title: 'Fruit & Veg (Part 1)',
    subtitle: '9 everyday produce staples',
    level: 'A1',
    accentColor: '#EF5350',
    availableNow: true,
    words: FRUIT_VEG_WORDS,
  },
  {
    id: 'fruit-and-veg-2',
    categoryId: 'food',
    title: 'Fruit & Veg (Part 2)',
    subtitle: '9 more kitchen produce essentials',
    level: 'A1',
    accentColor: '#F97316',
    availableNow: true,
    words: FRUIT_VEG_2_WORDS,
  },
  {
    id: 'fruit-and-veg-3',
    categoryId: 'food',
    title: 'Fruit & Veg (Part 3)',
    subtitle: '9 garden & market harvest favorites',
    level: 'A2',
    accentColor: '#16A34A',
    availableNow: true,
    words: FRUIT_VEG_3_WORDS,
  },
  {
    id: 'cafe-and-bakery',
    categoryId: 'food',
    title: 'Café & Bakery',
    subtitle: '9 drinks, pastries & breakfast items',
    level: 'A1',
    accentColor: '#D97706',
    availableNow: true,
    words: CAFE_BAKERY_WORDS,
  },
  {
    id: 'meals-and-street-food',
    categoryId: 'food',
    title: 'Meals & Street Food',
    subtitle: '9 restaurant & takeaway favorites',
    level: 'A1',
    accentColor: '#F97316',
    availableNow: true,
    words: MEALS_WORDS,
  },
  {
    id: 'kitchen-gear',
    categoryId: 'food',
    title: 'Kitchen Gear',
    subtitle: '9 utensils, cookware & appliances',
    level: 'A2',
    accentColor: '#0EA5E9',
    availableNow: true,
    words: KITCHEN_GEAR_WORDS,
  },
  {
    id: 'desserts-and-sweets',
    categoryId: 'food',
    title: 'Desserts & Sweets',
    subtitle: '9 cakes, treats, breakfast sweets & cinema snacks',
    level: 'A1',
    accentColor: '#F43F5E',
    availableNow: true,
    words: DESSERTS_SWEETS_WORDS,
  },
  {
    id: 'supermarket-and-pantry',
    categoryId: 'food',
    title: 'Supermarket & Pantry',
    subtitle: '9 everyday fridge, jar & grocery staples',
    level: 'A1',
    accentColor: '#EA580C',
    availableNow: true,
    words: PANTRY_WORDS,
  },
  {
    id: 'exotic-fruit',
    categoryId: 'food',
    title: 'Exotic Fruit',
    subtitle: '9 tropical & specialty fruits',
    level: 'B1',
    accentColor: '#EC4899',
    availableNow: true,
    isBonusAdvanced: true,
    words: EXOTIC_FRUIT_WORDS,
  },
  {
    id: 'food-mega-pile',
    categoryId: 'food',
    title: 'Food Mega Pile',
    subtitle: 'Boss Challenge • All 81 food stickers at once!',
    level: 'B1',
    accentColor: '#9333EA',
    availableNow: true,
    isMegaPile: true,
    words: [
      ...FRUIT_VEG_WORDS,
      ...FRUIT_VEG_2_WORDS,
      ...FRUIT_VEG_3_WORDS,
      ...CAFE_BAKERY_WORDS,
      ...MEALS_WORDS,
      ...KITCHEN_GEAR_WORDS,
      ...DESSERTS_SWEETS_WORDS,
      ...PANTRY_WORDS,
      ...EXOTIC_FRUIT_WORDS,
    ],
  },
];
