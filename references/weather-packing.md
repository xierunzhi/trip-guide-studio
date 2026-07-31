# Weather-to-clothing module

## Choose the evidence level

- **Inside reliable forecast window**: fetch daily high/low, precipitation, wind, humidity or feels-like, sunrise/sunset when relevant, and update timestamp.
- **Outside forecast window**: use historical climate ranges and label them as planning context, not forecast.
- **Complex terrain**: check the actual scenic elevation/coast/mountain/desert exposure, not only the nearest city.

Set a refresh reminder, normally 7 days, 72 hours, and the evening before departure.

## Translate weather into decisions

For every day output:

- base layer
- warmth layer
- wind/rain layer
- sun protection
- footwear
- activity-specific item
- what can stay in the vehicle/luggage

Use layers rather than one exaggerated garment recommendation.

## Decision examples

| Signal | Clothing/gear decision |
|---|---|
| Large day/night range | Packable mid-layer; change after sunset |
| Wind or exposed viewpoint | Windproof outer layer; secure hats |
| Meaningful rain chance | Compact rain shell; waterproof bag cover |
| Strong sun/UV | Long sleeves, hat, sunglasses, sunscreen |
| Sand/dust | Eye protection, face covering, closed shoes |
| Long indoor/outdoor transitions | Removable layers |
| Wet trail or snow/ice | Grippy footwear; verify whether route remains suitable |

Do not turn one traveler's outfit post into a universal medical or clothing rule.

## Packing output

Separate:

- **Wear during transit**
- **Daily carry**
- **Main luggage**
- **Shared group gear**
- **Buy only if forecast confirms**

Avoid duplicate “just in case” purchases. Explain why each non-obvious item exists.

## Weather UI

Show:

- location and date
- forecast vs climate label
- high/low and key hazards
- clothing decision
- last updated time
- refresh button or recheck instruction
- fallback text when the weather service fails
