import type { ManifestMap } from '@/data/build-word';
import type { ArtStyleId } from '@/types/vocab';
import cuteKawaiiAirportAndAdventure from '../../assets/stickers/cute-kawaii/airport-and-adventure/manifest.json';
import cuteKawaiiAroundTown from '../../assets/stickers/cute-kawaii/around-town/manifest.json';
import cuteKawaiiBathroomAndCare from '../../assets/stickers/cute-kawaii/bathroom-and-care/manifest.json';
import cuteKawaiiBeachAndSummer from '../../assets/stickers/cute-kawaii/beach-and-summer/manifest.json';
import cuteKawaiiBodyAndFace from '../../assets/stickers/cute-kawaii/body-and-face/manifest.json';
import cuteKawaiiCafeAndBakery from '../../assets/stickers/cute-kawaii/cafe-and-bakery/manifest.json';
import cuteKawaiiCampingAndOutdoors from '../../assets/stickers/cute-kawaii/camping-and-outdoors/manifest.json';
import cuteKawaiiConstructionAndMachines from '../../assets/stickers/cute-kawaii/construction-and-machines/manifest.json';
import cuteKawaiiDailyRoutineVerbs from '../../assets/stickers/cute-kawaii/daily-routine-verbs/manifest.json';
import cuteKawaiiDeskAndSchool from '../../assets/stickers/cute-kawaii/desk-and-school/manifest.json';
import cuteKawaiiDessertsAndSweets from '../../assets/stickers/cute-kawaii/desserts-and-sweets/manifest.json';
import cuteKawaiiDinosaursAndPrehistoric from '../../assets/stickers/cute-kawaii/dinosaurs-and-prehistoric/manifest.json';
import cuteKawaiiEmotionsAndFeelings from '../../assets/stickers/cute-kawaii/emotions-and-feelings/manifest.json';
import cuteKawaiiEverydayActions from '../../assets/stickers/cute-kawaii/everyday-actions/manifest.json';
import cuteKawaiiEverydayWear from '../../assets/stickers/cute-kawaii/everyday-wear/manifest.json';
import cuteKawaiiExoticFruit from '../../assets/stickers/cute-kawaii/exotic-fruit/manifest.json';
import cuteKawaiiExoticWildlife from '../../assets/stickers/cute-kawaii/exotic-wildlife/manifest.json';
import cuteKawaiiFantasyAndFairyTales from '../../assets/stickers/cute-kawaii/fantasy-and-fairy-tales/manifest.json';
import cuteKawaiiFruitAndVeg2 from '../../assets/stickers/cute-kawaii/fruit-and-veg-2/manifest.json';
import cuteKawaiiFruitAndVeg3 from '../../assets/stickers/cute-kawaii/fruit-and-veg-3/manifest.json';
import cuteKawaiiFruitAndVeg from '../../assets/stickers/cute-kawaii/fruit-and-veg/manifest.json';
import cuteKawaiiGadgetsAndTech from '../../assets/stickers/cute-kawaii/gadgets-and-tech/manifest.json';
import cuteKawaiiGardenAndPlants from '../../assets/stickers/cute-kawaii/garden-and-plants/manifest.json';
import cuteKawaiiHealthAndMedical from '../../assets/stickers/cute-kawaii/health-and-medical/manifest.json';
import cuteKawaiiJobsAndUniforms from '../../assets/stickers/cute-kawaii/jobs-and-uniforms/manifest.json';
import cuteKawaiiKitchenGear from '../../assets/stickers/cute-kawaii/kitchen-gear/manifest.json';
import cuteKawaiiLivingAndBedroom from '../../assets/stickers/cute-kawaii/living-and-bedroom/manifest.json';
import cuteKawaiiMealsAndStreetFood from '../../assets/stickers/cute-kawaii/meals-and-street-food/manifest.json';
import cuteKawaiiMusicAndArt from '../../assets/stickers/cute-kawaii/music-and-art/manifest.json';
import cuteKawaiiOceanAndBugs from '../../assets/stickers/cute-kawaii/ocean-and-bugs/manifest.json';
import cuteKawaiiOutdoorActions from '../../assets/stickers/cute-kawaii/outdoor-actions/manifest.json';
import cuteKawaiiPartsOfClothing from '../../assets/stickers/cute-kawaii/parts-of-clothing/manifest.json';
import cuteKawaiiPartyAndCelebrations from '../../assets/stickers/cute-kawaii/party-and-celebrations/manifest.json';
import cuteKawaiiPetsAndFarm from '../../assets/stickers/cute-kawaii/pets-and-farm/manifest.json';
import cuteKawaiiRareInstruments from '../../assets/stickers/cute-kawaii/rare-instruments/manifest.json';
import cuteKawaiiSafariAndZoo from '../../assets/stickers/cute-kawaii/safari-and-zoo/manifest.json';
import cuteKawaiiScienceLab from '../../assets/stickers/cute-kawaii/science-lab/manifest.json';
import cuteKawaiiShapesAndPatterns from '../../assets/stickers/cute-kawaii/shapes-and-patterns/manifest.json';
import cuteKawaiiShoppingAndMoney from '../../assets/stickers/cute-kawaii/shopping-and-money/manifest.json';
import cuteKawaiiSpaceAndCosmos from '../../assets/stickers/cute-kawaii/space-and-cosmos/manifest.json';
import cuteKawaiiSportsGear from '../../assets/stickers/cute-kawaii/sports-gear/manifest.json';
import cuteKawaiiSupermarketAndPantry from '../../assets/stickers/cute-kawaii/supermarket-and-pantry/manifest.json';
import cuteKawaiiToolsAndDiy from '../../assets/stickers/cute-kawaii/tools-and-diy/manifest.json';
import cuteKawaiiVehicles from '../../assets/stickers/cute-kawaii/vehicles/manifest.json';
import cuteKawaiiVisualAdjectives from '../../assets/stickers/cute-kawaii/visual-adjectives/manifest.json';
import cuteKawaiiWeatherAndAccessories from '../../assets/stickers/cute-kawaii/weather-and-accessories/manifest.json';
import cuteKawaiiWeatherAndSky from '../../assets/stickers/cute-kawaii/weather-and-sky/manifest.json';
import cuteKawaiiWildAndForest from '../../assets/stickers/cute-kawaii/wild-and-forest/manifest.json';
import animeCelAirportAndAdventure from '../../assets/stickers/anime-cel/airport-and-adventure/manifest.json';
import animeCelAroundTown from '../../assets/stickers/anime-cel/around-town/manifest.json';
import animeCelBathroomAndCare from '../../assets/stickers/anime-cel/bathroom-and-care/manifest.json';
import animeCelBeachAndSummer from '../../assets/stickers/anime-cel/beach-and-summer/manifest.json';
import animeCelBodyAndFace from '../../assets/stickers/anime-cel/body-and-face/manifest.json';
import animeCelCafeAndBakery from '../../assets/stickers/anime-cel/cafe-and-bakery/manifest.json';
import animeCelCampingAndOutdoors from '../../assets/stickers/anime-cel/camping-and-outdoors/manifest.json';
import animeCelConstructionAndMachines from '../../assets/stickers/anime-cel/construction-and-machines/manifest.json';
import animeCelDailyRoutineVerbs from '../../assets/stickers/anime-cel/daily-routine-verbs/manifest.json';
import animeCelDeskAndSchool from '../../assets/stickers/anime-cel/desk-and-school/manifest.json';
import animeCelDessertsAndSweets from '../../assets/stickers/anime-cel/desserts-and-sweets/manifest.json';
import animeCelDinosaursAndPrehistoric from '../../assets/stickers/anime-cel/dinosaurs-and-prehistoric/manifest.json';
import animeCelEmotionsAndFeelings from '../../assets/stickers/anime-cel/emotions-and-feelings/manifest.json';
import animeCelEverydayActions from '../../assets/stickers/anime-cel/everyday-actions/manifest.json';
import animeCelEverydayWear from '../../assets/stickers/anime-cel/everyday-wear/manifest.json';
import animeCelExoticFruit from '../../assets/stickers/anime-cel/exotic-fruit/manifest.json';
import animeCelExoticWildlife from '../../assets/stickers/anime-cel/exotic-wildlife/manifest.json';
import animeCelFantasyAndFairyTales from '../../assets/stickers/anime-cel/fantasy-and-fairy-tales/manifest.json';
import animeCelFruitAndVeg2 from '../../assets/stickers/anime-cel/fruit-and-veg-2/manifest.json';
import animeCelFruitAndVeg3 from '../../assets/stickers/anime-cel/fruit-and-veg-3/manifest.json';
import animeCelFruitAndVeg from '../../assets/stickers/anime-cel/fruit-and-veg/manifest.json';
import animeCelGadgetsAndTech from '../../assets/stickers/anime-cel/gadgets-and-tech/manifest.json';
import animeCelGardenAndPlants from '../../assets/stickers/anime-cel/garden-and-plants/manifest.json';
import animeCelHealthAndMedical from '../../assets/stickers/anime-cel/health-and-medical/manifest.json';
import animeCelJobsAndUniforms from '../../assets/stickers/anime-cel/jobs-and-uniforms/manifest.json';
import animeCelKitchenGear from '../../assets/stickers/anime-cel/kitchen-gear/manifest.json';
import animeCelLivingAndBedroom from '../../assets/stickers/anime-cel/living-and-bedroom/manifest.json';
import animeCelMealsAndStreetFood from '../../assets/stickers/anime-cel/meals-and-street-food/manifest.json';
import animeCelMusicAndArt from '../../assets/stickers/anime-cel/music-and-art/manifest.json';
import animeCelOceanAndBugs from '../../assets/stickers/anime-cel/ocean-and-bugs/manifest.json';
import animeCelOutdoorActions from '../../assets/stickers/anime-cel/outdoor-actions/manifest.json';
import animeCelPartsOfClothing from '../../assets/stickers/anime-cel/parts-of-clothing/manifest.json';
import animeCelPartyAndCelebrations from '../../assets/stickers/anime-cel/party-and-celebrations/manifest.json';
import animeCelPetsAndFarm from '../../assets/stickers/anime-cel/pets-and-farm/manifest.json';
import animeCelRareInstruments from '../../assets/stickers/anime-cel/rare-instruments/manifest.json';
import animeCelSafariAndZoo from '../../assets/stickers/anime-cel/safari-and-zoo/manifest.json';
import animeCelScienceLab from '../../assets/stickers/anime-cel/science-lab/manifest.json';
import animeCelShapesAndPatterns from '../../assets/stickers/anime-cel/shapes-and-patterns/manifest.json';
import animeCelShoppingAndMoney from '../../assets/stickers/anime-cel/shopping-and-money/manifest.json';
import animeCelSpaceAndCosmos from '../../assets/stickers/anime-cel/space-and-cosmos/manifest.json';
import animeCelSportsGear from '../../assets/stickers/anime-cel/sports-gear/manifest.json';
import animeCelSupermarketAndPantry from '../../assets/stickers/anime-cel/supermarket-and-pantry/manifest.json';
import animeCelToolsAndDiy from '../../assets/stickers/anime-cel/tools-and-diy/manifest.json';
import animeCelVehicles from '../../assets/stickers/anime-cel/vehicles/manifest.json';
import animeCelVisualAdjectives from '../../assets/stickers/anime-cel/visual-adjectives/manifest.json';
import animeCelWeatherAndAccessories from '../../assets/stickers/anime-cel/weather-and-accessories/manifest.json';
import animeCelWeatherAndSky from '../../assets/stickers/anime-cel/weather-and-sky/manifest.json';
import animeCelWildAndForest from '../../assets/stickers/anime-cel/wild-and-forest/manifest.json';
import inkWashFruitAndVeg2 from '../../assets/stickers/ink-wash/fruit-and-veg-2/manifest.json';
import inkWashFruitAndVeg3 from '../../assets/stickers/ink-wash/fruit-and-veg-3/manifest.json';
import inkWashFruitAndVeg from '../../assets/stickers/ink-wash/fruit-and-veg/manifest.json';

/** Dimensions and tap masks of each alternate style, keyed by word id. Add new packs here and in style-skins.ts. */
export const STYLE_MANIFESTS: Partial<Record<ArtStyleId, ManifestMap>> = {
  'cute-kawaii': {
    ...cuteKawaiiAirportAndAdventure,
    ...cuteKawaiiAroundTown,
    ...cuteKawaiiBathroomAndCare,
    ...cuteKawaiiBeachAndSummer,
    ...cuteKawaiiBodyAndFace,
    ...cuteKawaiiCafeAndBakery,
    ...cuteKawaiiCampingAndOutdoors,
    ...cuteKawaiiConstructionAndMachines,
    ...cuteKawaiiDailyRoutineVerbs,
    ...cuteKawaiiDeskAndSchool,
    ...cuteKawaiiDessertsAndSweets,
    ...cuteKawaiiDinosaursAndPrehistoric,
    ...cuteKawaiiEmotionsAndFeelings,
    ...cuteKawaiiEverydayActions,
    ...cuteKawaiiEverydayWear,
    ...cuteKawaiiExoticFruit,
    ...cuteKawaiiExoticWildlife,
    ...cuteKawaiiFantasyAndFairyTales,
    ...cuteKawaiiFruitAndVeg2,
    ...cuteKawaiiFruitAndVeg3,
    ...cuteKawaiiFruitAndVeg,
    ...cuteKawaiiGadgetsAndTech,
    ...cuteKawaiiGardenAndPlants,
    ...cuteKawaiiHealthAndMedical,
    ...cuteKawaiiJobsAndUniforms,
    ...cuteKawaiiKitchenGear,
    ...cuteKawaiiLivingAndBedroom,
    ...cuteKawaiiMealsAndStreetFood,
    ...cuteKawaiiMusicAndArt,
    ...cuteKawaiiOceanAndBugs,
    ...cuteKawaiiOutdoorActions,
    ...cuteKawaiiPartsOfClothing,
    ...cuteKawaiiPartyAndCelebrations,
    ...cuteKawaiiPetsAndFarm,
    ...cuteKawaiiRareInstruments,
    ...cuteKawaiiSafariAndZoo,
    ...cuteKawaiiScienceLab,
    ...cuteKawaiiShapesAndPatterns,
    ...cuteKawaiiShoppingAndMoney,
    ...cuteKawaiiSpaceAndCosmos,
    ...cuteKawaiiSportsGear,
    ...cuteKawaiiSupermarketAndPantry,
    ...cuteKawaiiToolsAndDiy,
    ...cuteKawaiiVehicles,
    ...cuteKawaiiVisualAdjectives,
    ...cuteKawaiiWeatherAndAccessories,
    ...cuteKawaiiWeatherAndSky,
    ...cuteKawaiiWildAndForest,
  },
  'anime-cel': {
    ...animeCelAirportAndAdventure,
    ...animeCelAroundTown,
    ...animeCelBathroomAndCare,
    ...animeCelBeachAndSummer,
    ...animeCelBodyAndFace,
    ...animeCelCafeAndBakery,
    ...animeCelCampingAndOutdoors,
    ...animeCelConstructionAndMachines,
    ...animeCelDailyRoutineVerbs,
    ...animeCelDeskAndSchool,
    ...animeCelDessertsAndSweets,
    ...animeCelDinosaursAndPrehistoric,
    ...animeCelEmotionsAndFeelings,
    ...animeCelEverydayActions,
    ...animeCelEverydayWear,
    ...animeCelExoticFruit,
    ...animeCelExoticWildlife,
    ...animeCelFantasyAndFairyTales,
    ...animeCelFruitAndVeg2,
    ...animeCelFruitAndVeg3,
    ...animeCelFruitAndVeg,
    ...animeCelGadgetsAndTech,
    ...animeCelGardenAndPlants,
    ...animeCelHealthAndMedical,
    ...animeCelJobsAndUniforms,
    ...animeCelKitchenGear,
    ...animeCelLivingAndBedroom,
    ...animeCelMealsAndStreetFood,
    ...animeCelMusicAndArt,
    ...animeCelOceanAndBugs,
    ...animeCelOutdoorActions,
    ...animeCelPartsOfClothing,
    ...animeCelPartyAndCelebrations,
    ...animeCelPetsAndFarm,
    ...animeCelRareInstruments,
    ...animeCelSafariAndZoo,
    ...animeCelScienceLab,
    ...animeCelShapesAndPatterns,
    ...animeCelShoppingAndMoney,
    ...animeCelSpaceAndCosmos,
    ...animeCelSportsGear,
    ...animeCelSupermarketAndPantry,
    ...animeCelToolsAndDiy,
    ...animeCelVehicles,
    ...animeCelVisualAdjectives,
    ...animeCelWeatherAndAccessories,
    ...animeCelWeatherAndSky,
    ...animeCelWildAndForest,
  },
  illustrated: {
    ...inkWashFruitAndVeg2,
    ...inkWashFruitAndVeg3,
    ...inkWashFruitAndVeg,
  },
};
