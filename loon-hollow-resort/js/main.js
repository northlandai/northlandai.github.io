/* Loon Hollow Resort — concept design by Northland AI
   Vanilla JS, no dependencies. */
(function () {
  'use strict';

  var CABINS = [{"id": "birch-point", "name": "Birch Point", "tagline": "Our most-requested lakeside cabin, a few steps from the swim beach.", "beds": 2, "baths": 1, "sleeps": 6, "sqft": 880, "lakeside": true, "pet": true, "nightly": 245, "weekly": 1540, "img": "cabin-log-porch", "rating": 4.97, "reviews": 128, "blurb": "Birch Point sits on a gentle rise above the sand, close enough to hear the kids splashing and far enough to finish your coffee in peace. Knotty-pine walls, a screened porch that catches the evening breeze, and a fire ring with Adirondack chairs facing west. It's the cabin families book again before they've even left.", "gallery": [["cabin-log-porch", "Dark log cabin with a covered porch, tall pines and a white dog on the steps"], ["cabin-living-room", "Living room with a leather sofa, stone fireplace and log walls"], ["lodge-great-room", "Great room with a stone fireplace, rockers and a piano"], ["dock-dusk", "The swim dock at dusk"], ["campfire", "Crackling fire in the cabin's fire ring"], ["canoe-shore", "Red canoe pulled up on the grassy shoreline"], ["adirondack-sunset", "Adirondack chairs facing the lake at sunset"]], "floorplan": "<svg viewBox=\"0 0 400 300\" role=\"img\" aria-label=\"Simplified floor plan of Birch Point\" xmlns=\"http://www.w3.org/2000/svg\"><defs><pattern id=\"fp-hatch\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"6\" stroke=\"#c4dae4\" stroke-width=\"2\"/></pattern></defs><rect x=\"10\" y=\"10\" width=\"380\" height=\"230\" rx=\"4\" fill=\"#f7f4ee\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><line x1=\"230\" y1=\"10\" x2=\"230\" y2=\"240\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><line x1=\"10\" y1=\"150\" x2=\"230\" y2=\"150\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><line x1=\"150\" y1=\"150\" x2=\"150\" y2=\"240\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><text x=\"120\" y=\"78\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Living room</text><text x=\"120\" y=\"94\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Wood stove</text><text x=\"80\" y=\"192\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Kitchen &amp; dining</text><text x=\"80\" y=\"208\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Seats 6</text><text x=\"190\" y=\"192\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bath</text><text x=\"190\" y=\"208\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">1 total</text><text x=\"310\" y=\"65.5\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bedroom 1</text><text x=\"310\" y=\"80.5\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Queen bed</text><line x1=\"230\" y1=\"125.0\" x2=\"390\" y2=\"125.0\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><text x=\"310\" y=\"180.5\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bedroom 2</text><text x=\"310\" y=\"195.5\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Twin bunks</text><line x1=\"96\" y1=\"240\" x2=\"134\" y2=\"240\" stroke=\"#f7f4ee\" stroke-width=\"5\"/><rect x=\"10\" y=\"250\" width=\"380\" height=\"40\" rx=\"4\" fill=\"url(#fp-hatch)\" stroke=\"#3d7895\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><text x=\"200\" y=\"274\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\" fill=\"#1b4862\">Lake-view deck &middot; fire ring beyond</text></svg>", "roomlist": "<li><b>Bedroom 1</b><span>Queen bed</span></li><li><b>Bedroom 2</b><span>Twin bunks</span></li><li><b>Bathrooms</b><span>1 full</span></li><li><b>Size</b><span>880 sq ft</span></li>"}, {"id": "loons-rest", "name": "Loon's Rest", "tagline": "A one-bedroom hideaway for two, with its own little dock.", "beds": 1, "baths": 1, "sleeps": 2, "sqft": 520, "lakeside": true, "pet": false, "nightly": 175, "weekly": 1095, "img": "adirondack-sunset", "rating": 4.99, "reviews": 86, "blurb": "Built for anniversaries and long-overdue weekends away. A king bed facing the water, a deep soaking tub, and a private dock where the loons tend to show up right around sunset.", "gallery": [["adirondack-sunset", "Two Adirondack chairs silhouetted against a glowing lake at dusk"], ["cabin-living-room", "Living room with a leather sofa, stone fireplace and log walls"], ["lodge-great-room", "Great room with a stone fireplace, rockers and a piano"], ["dock-dusk", "The swim dock at dusk"], ["campfire", "Crackling fire in the cabin's fire ring"], ["canoe-shore", "Red canoe pulled up on the grassy shoreline"], ["water-lilies", "Water lilies in the quiet bay"]], "floorplan": "<svg viewBox=\"0 0 400 300\" role=\"img\" aria-label=\"Simplified floor plan of Loon&#x27;s Rest\" xmlns=\"http://www.w3.org/2000/svg\"><defs><pattern id=\"fp-hatch\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"6\" stroke=\"#c4dae4\" stroke-width=\"2\"/></pattern></defs><rect x=\"10\" y=\"10\" width=\"380\" height=\"230\" rx=\"4\" fill=\"#f7f4ee\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><line x1=\"230\" y1=\"10\" x2=\"230\" y2=\"240\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><line x1=\"10\" y1=\"150\" x2=\"230\" y2=\"150\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><line x1=\"150\" y1=\"150\" x2=\"150\" y2=\"240\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><text x=\"120\" y=\"78\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Living room</text><text x=\"120\" y=\"94\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Wood stove</text><text x=\"80\" y=\"192\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Kitchen &amp; dining</text><text x=\"80\" y=\"208\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Seats 2</text><text x=\"190\" y=\"192\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bath</text><text x=\"190\" y=\"208\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">1 total</text><text x=\"310\" y=\"123.0\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bedroom 1</text><text x=\"310\" y=\"138.0\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">King bed</text><line x1=\"96\" y1=\"240\" x2=\"134\" y2=\"240\" stroke=\"#f7f4ee\" stroke-width=\"5\"/><rect x=\"10\" y=\"250\" width=\"380\" height=\"40\" rx=\"4\" fill=\"url(#fp-hatch)\" stroke=\"#3d7895\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><text x=\"200\" y=\"274\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\" fill=\"#1b4862\">Lake-view deck &middot; fire ring beyond</text></svg>", "roomlist": "<li><b>Bedroom 1</b><span>King bed</span></li><li><b>Bathrooms</b><span>1 full</span></li><li><b>Size</b><span>520 sq ft</span></li>"}, {"id": "jack-pine", "name": "Jack Pine", "tagline": "Tucked into the pines, an easy stroll to the beach.", "beds": 2, "baths": 1, "sleeps": 5, "sqft": 760, "lakeside": false, "pet": true, "nightly": 185, "weekly": 1150, "img": "cabins-woods", "rating": 4.9, "reviews": 102, "blurb": "Shady, quiet and great value. Jack Pine backs onto the woods with a big deck, a gas grill and a bunk room the kids will claim within minutes.", "gallery": [["cabins-woods", "Two honey-colored cabins with green roofs among leafy trees"], ["cabin-living-room", "Living room with a leather sofa, stone fireplace and log walls"], ["lodge-great-room", "Great room with a stone fireplace, rockers and a piano"], ["dock-dusk", "The swim dock at dusk"], ["campfire", "Crackling fire in the cabin's fire ring"], ["canoe-shore", "Red canoe pulled up on the grassy shoreline"], ["adirondack-sunset", "Adirondack chairs facing the lake at sunset"]], "floorplan": "<svg viewBox=\"0 0 400 300\" role=\"img\" aria-label=\"Simplified floor plan of Jack Pine\" xmlns=\"http://www.w3.org/2000/svg\"><defs><pattern id=\"fp-hatch\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"6\" stroke=\"#c4dae4\" stroke-width=\"2\"/></pattern></defs><rect x=\"10\" y=\"10\" width=\"380\" height=\"230\" rx=\"4\" fill=\"#f7f4ee\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><line x1=\"230\" y1=\"10\" x2=\"230\" y2=\"240\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><line x1=\"10\" y1=\"150\" x2=\"230\" y2=\"150\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><line x1=\"150\" y1=\"150\" x2=\"150\" y2=\"240\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><text x=\"120\" y=\"78\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Living room</text><text x=\"120\" y=\"94\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Wood stove</text><text x=\"80\" y=\"192\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Kitchen &amp; dining</text><text x=\"80\" y=\"208\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Seats 5</text><text x=\"190\" y=\"192\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bath</text><text x=\"190\" y=\"208\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">1 total</text><text x=\"310\" y=\"65.5\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bedroom 1</text><text x=\"310\" y=\"80.5\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Queen bed</text><line x1=\"230\" y1=\"125.0\" x2=\"390\" y2=\"125.0\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><text x=\"310\" y=\"180.5\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bedroom 2</text><text x=\"310\" y=\"195.5\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Twin bunks</text><line x1=\"96\" y1=\"240\" x2=\"134\" y2=\"240\" stroke=\"#f7f4ee\" stroke-width=\"5\"/><rect x=\"10\" y=\"250\" width=\"380\" height=\"40\" rx=\"4\" fill=\"url(#fp-hatch)\" stroke=\"#3d7895\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><text x=\"200\" y=\"274\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\" fill=\"#1b4862\">Screened porch &middot; fire ring beyond</text></svg>", "roomlist": "<li><b>Bedroom 1</b><span>Queen bed</span></li><li><b>Bedroom 2</b><span>Twin bunks</span></li><li><b>Bathrooms</b><span>1 full</span></li><li><b>Size</b><span>760 sq ft</span></li>"}, {"id": "tamarack-lodge", "name": "Tamarack Lodge", "tagline": "Four bedrooms, a stone fireplace and room for the whole clan.", "beds": 4, "baths": 3, "sleeps": 12, "sqft": 2100, "lakeside": true, "pet": false, "nightly": 425, "weekly": 2750, "img": "lodge-great-room", "rating": 4.95, "reviews": 64, "blurb": "Our reunion favorite. A vaulted great room with a floor-to-ceiling stone fireplace, a farmhouse table for twelve and a wraparound deck that steps down to the shoreline.", "gallery": [["lodge-great-room", "Lodge great room with a stone fireplace, rocking chairs and warm lamplight"], ["cabin-living-room", "Living room with a leather sofa, stone fireplace and log walls"], ["dock-dusk", "The swim dock at dusk"], ["campfire", "Crackling fire in the cabin's fire ring"], ["canoe-shore", "Red canoe pulled up on the grassy shoreline"], ["adirondack-sunset", "Adirondack chairs facing the lake at sunset"], ["water-lilies", "Water lilies in the quiet bay"]], "floorplan": "<svg viewBox=\"0 0 400 300\" role=\"img\" aria-label=\"Simplified floor plan of Tamarack Lodge\" xmlns=\"http://www.w3.org/2000/svg\"><defs><pattern id=\"fp-hatch\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"6\" stroke=\"#c4dae4\" stroke-width=\"2\"/></pattern></defs><rect x=\"10\" y=\"10\" width=\"380\" height=\"230\" rx=\"4\" fill=\"#f7f4ee\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><line x1=\"230\" y1=\"10\" x2=\"230\" y2=\"240\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><line x1=\"10\" y1=\"150\" x2=\"230\" y2=\"150\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><line x1=\"150\" y1=\"150\" x2=\"150\" y2=\"240\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><text x=\"120\" y=\"78\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Living room</text><text x=\"120\" y=\"94\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Fireplace</text><text x=\"80\" y=\"192\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Kitchen &amp; dining</text><text x=\"80\" y=\"208\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Seats 12</text><text x=\"190\" y=\"192\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bath</text><text x=\"190\" y=\"208\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">3 total</text><text x=\"310\" y=\"36.8\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bedroom 1</text><text x=\"310\" y=\"51.8\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">King bed</text><line x1=\"230\" y1=\"67.5\" x2=\"390\" y2=\"67.5\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><text x=\"310\" y=\"94.2\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bedroom 2</text><text x=\"310\" y=\"109.2\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Queen bed</text><line x1=\"230\" y1=\"125.0\" x2=\"390\" y2=\"125.0\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><text x=\"310\" y=\"151.8\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bedroom 3</text><text x=\"310\" y=\"166.8\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Queen bed</text><line x1=\"230\" y1=\"182.5\" x2=\"390\" y2=\"182.5\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><text x=\"310\" y=\"209.2\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bedroom 4</text><text x=\"310\" y=\"224.2\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Two sets of bunks</text><line x1=\"96\" y1=\"240\" x2=\"134\" y2=\"240\" stroke=\"#f7f4ee\" stroke-width=\"5\"/><rect x=\"10\" y=\"250\" width=\"380\" height=\"40\" rx=\"4\" fill=\"url(#fp-hatch)\" stroke=\"#3d7895\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><text x=\"200\" y=\"274\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\" fill=\"#1b4862\">Lake-view deck &middot; fire ring beyond</text></svg>", "roomlist": "<li><b>Bedroom 1</b><span>King bed</span></li><li><b>Bedroom 2</b><span>Queen bed</span></li><li><b>Bedroom 3</b><span>Queen bed</span></li><li><b>Bedroom 4</b><span>Two sets of bunks</span></li><li><b>Bathrooms</b><span>3 full</span></li><li><b>Size</b><span>2,100 sq ft</span></li>"}, {"id": "sunfish", "name": "Sunfish", "tagline": "Small, cheerful and right on the sand.", "beds": 1, "baths": 1, "sleeps": 4, "sqft": 600, "lakeside": true, "pet": true, "nightly": 160, "weekly": 995, "img": "swim-beach", "rating": 4.88, "reviews": 91, "blurb": "A bright one-bedroom with a sleeper sofa, perfect for young families. Open the door and you're on the beach. Sandcastle buckets included.", "gallery": [["swim-beach", "Families swimming off a wide sandy beach on a pine-lined lake"], ["cabin-living-room", "Living room with a leather sofa, stone fireplace and log walls"], ["lodge-great-room", "Great room with a stone fireplace, rockers and a piano"], ["dock-dusk", "The swim dock at dusk"], ["campfire", "Crackling fire in the cabin's fire ring"], ["canoe-shore", "Red canoe pulled up on the grassy shoreline"], ["adirondack-sunset", "Adirondack chairs facing the lake at sunset"]], "floorplan": "<svg viewBox=\"0 0 400 300\" role=\"img\" aria-label=\"Simplified floor plan of Sunfish\" xmlns=\"http://www.w3.org/2000/svg\"><defs><pattern id=\"fp-hatch\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"6\" stroke=\"#c4dae4\" stroke-width=\"2\"/></pattern></defs><rect x=\"10\" y=\"10\" width=\"380\" height=\"230\" rx=\"4\" fill=\"#f7f4ee\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><line x1=\"230\" y1=\"10\" x2=\"230\" y2=\"240\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><line x1=\"10\" y1=\"150\" x2=\"230\" y2=\"150\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><line x1=\"150\" y1=\"150\" x2=\"150\" y2=\"240\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><text x=\"120\" y=\"78\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Living room</text><text x=\"120\" y=\"94\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Sleeper sofa</text><text x=\"80\" y=\"192\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Kitchen &amp; dining</text><text x=\"80\" y=\"208\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Seats 4</text><text x=\"190\" y=\"192\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bath</text><text x=\"190\" y=\"208\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">1 total</text><text x=\"310\" y=\"123.0\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bedroom 1</text><text x=\"310\" y=\"138.0\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Queen bed</text><line x1=\"96\" y1=\"240\" x2=\"134\" y2=\"240\" stroke=\"#f7f4ee\" stroke-width=\"5\"/><rect x=\"10\" y=\"250\" width=\"380\" height=\"40\" rx=\"4\" fill=\"url(#fp-hatch)\" stroke=\"#3d7895\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><text x=\"200\" y=\"274\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\" fill=\"#1b4862\">Lake-view deck &middot; fire ring beyond</text></svg>", "roomlist": "<li><b>Bedroom 1</b><span>Queen bed</span></li><li><b>Living room</b><span>Sleeper sofa (sleeps 2)</span></li><li><b>Bathrooms</b><span>1 full</span></li><li><b>Size</b><span>600 sq ft</span></li>"}, {"id": "walleye-run", "name": "Walleye Run", "tagline": "Built for anglers, with a fish-cleaning station and boat slip.", "beds": 3, "baths": 2, "sleeps": 8, "sqft": 1250, "lakeside": true, "pet": true, "nightly": 315, "weekly": 1995, "img": "rowboats-dock", "rating": 4.93, "reviews": 77, "blurb": "Rod racks by the door, a chest freezer for the catch and a slip right out front. Walleye Run is where fishing groups come back to swap stories every spring opener.", "gallery": [["rowboats-dock", "Aluminum fishing boats tied along a dock on a calm lake"], ["cabin-living-room", "Living room with a leather sofa, stone fireplace and log walls"], ["lodge-great-room", "Great room with a stone fireplace, rockers and a piano"], ["dock-dusk", "The swim dock at dusk"], ["campfire", "Crackling fire in the cabin's fire ring"], ["canoe-shore", "Red canoe pulled up on the grassy shoreline"], ["adirondack-sunset", "Adirondack chairs facing the lake at sunset"]], "floorplan": "<svg viewBox=\"0 0 400 300\" role=\"img\" aria-label=\"Simplified floor plan of Walleye Run\" xmlns=\"http://www.w3.org/2000/svg\"><defs><pattern id=\"fp-hatch\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"6\" stroke=\"#c4dae4\" stroke-width=\"2\"/></pattern></defs><rect x=\"10\" y=\"10\" width=\"380\" height=\"230\" rx=\"4\" fill=\"#f7f4ee\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><line x1=\"230\" y1=\"10\" x2=\"230\" y2=\"240\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><line x1=\"10\" y1=\"150\" x2=\"230\" y2=\"150\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><line x1=\"150\" y1=\"150\" x2=\"150\" y2=\"240\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><text x=\"120\" y=\"78\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Living room</text><text x=\"120\" y=\"94\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Fireplace</text><text x=\"80\" y=\"192\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Kitchen &amp; dining</text><text x=\"80\" y=\"208\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Seats 8</text><text x=\"190\" y=\"192\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bath</text><text x=\"190\" y=\"208\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">2 total</text><text x=\"310\" y=\"46.3\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bedroom 1</text><text x=\"310\" y=\"61.3\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">King bed</text><line x1=\"230\" y1=\"86.7\" x2=\"390\" y2=\"86.7\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><text x=\"310\" y=\"123.0\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bedroom 2</text><text x=\"310\" y=\"138.0\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Queen bed</text><line x1=\"230\" y1=\"163.3\" x2=\"390\" y2=\"163.3\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><text x=\"310\" y=\"199.7\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bedroom 3</text><text x=\"310\" y=\"214.7\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Twin bunks</text><line x1=\"96\" y1=\"240\" x2=\"134\" y2=\"240\" stroke=\"#f7f4ee\" stroke-width=\"5\"/><rect x=\"10\" y=\"250\" width=\"380\" height=\"40\" rx=\"4\" fill=\"url(#fp-hatch)\" stroke=\"#3d7895\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><text x=\"200\" y=\"274\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\" fill=\"#1b4862\">Lake-view deck &middot; fire ring beyond</text></svg>", "roomlist": "<li><b>Bedroom 1</b><span>King bed</span></li><li><b>Bedroom 2</b><span>Queen bed</span></li><li><b>Bedroom 3</b><span>Twin bunks</span></li><li><b>Bathrooms</b><span>2 full</span></li><li><b>Size</b><span>1,250 sq ft</span></li>"}, {"id": "whispering-aspen", "name": "Whispering Aspen", "tagline": "Golden-hour light, a screened porch and plenty of quiet.", "beds": 2, "baths": 1, "sleeps": 6, "sqft": 840, "lakeside": false, "pet": false, "nightly": 205, "weekly": 1290, "img": "cabin-golden-hour", "rating": 4.91, "reviews": 58, "blurb": "Set back among the aspens with filtered lake views. The screened porch is the best reading spot on the property, and the wood stove makes it a fall favorite.", "gallery": [["cabin-golden-hour", "Sunlight streaming through pines beside a weathered log cabin"], ["cabin-living-room", "Living room with a leather sofa, stone fireplace and log walls"], ["lodge-great-room", "Great room with a stone fireplace, rockers and a piano"], ["dock-dusk", "The swim dock at dusk"], ["campfire", "Crackling fire in the cabin's fire ring"], ["canoe-shore", "Red canoe pulled up on the grassy shoreline"], ["adirondack-sunset", "Adirondack chairs facing the lake at sunset"]], "floorplan": "<svg viewBox=\"0 0 400 300\" role=\"img\" aria-label=\"Simplified floor plan of Whispering Aspen\" xmlns=\"http://www.w3.org/2000/svg\"><defs><pattern id=\"fp-hatch\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"6\" stroke=\"#c4dae4\" stroke-width=\"2\"/></pattern></defs><rect x=\"10\" y=\"10\" width=\"380\" height=\"230\" rx=\"4\" fill=\"#f7f4ee\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><line x1=\"230\" y1=\"10\" x2=\"230\" y2=\"240\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><line x1=\"10\" y1=\"150\" x2=\"230\" y2=\"150\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><line x1=\"150\" y1=\"150\" x2=\"150\" y2=\"240\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><text x=\"120\" y=\"78\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Living room</text><text x=\"120\" y=\"94\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Wood stove</text><text x=\"80\" y=\"192\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Kitchen &amp; dining</text><text x=\"80\" y=\"208\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Seats 6</text><text x=\"190\" y=\"192\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bath</text><text x=\"190\" y=\"208\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">1 total</text><text x=\"310\" y=\"65.5\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bedroom 1</text><text x=\"310\" y=\"80.5\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Queen bed</text><line x1=\"230\" y1=\"125.0\" x2=\"390\" y2=\"125.0\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><text x=\"310\" y=\"180.5\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bedroom 2</text><text x=\"310\" y=\"195.5\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Twin bunks</text><line x1=\"96\" y1=\"240\" x2=\"134\" y2=\"240\" stroke=\"#f7f4ee\" stroke-width=\"5\"/><rect x=\"10\" y=\"250\" width=\"380\" height=\"40\" rx=\"4\" fill=\"url(#fp-hatch)\" stroke=\"#3d7895\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><text x=\"200\" y=\"274\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\" fill=\"#1b4862\">Screened porch &middot; fire ring beyond</text></svg>", "roomlist": "<li><b>Bedroom 1</b><span>Queen bed</span></li><li><b>Bedroom 2</b><span>Twin bunks</span></li><li><b>Bathrooms</b><span>1 full</span></li><li><b>Size</b><span>840 sq ft</span></li>"}, {"id": "northern-lights", "name": "Northern Lights", "tagline": "Three bedrooms, a wood-fired sauna and big night skies.", "beds": 3, "baths": 2, "sleeps": 8, "sqft": 1320, "lakeside": true, "pet": false, "nightly": 335, "weekly": 2150, "img": "cabin-moonlight", "rating": 4.96, "reviews": 49, "blurb": "On the quiet north point with no neighbors in sight. A cedar sauna, a fire pit with a big view of the sky, and a dock that's ideal for a midnight plunge.", "gallery": [["cabin-moonlight", "Cabin windows glowing under a moonlit night sky"], ["cabin-living-room", "Living room with a leather sofa, stone fireplace and log walls"], ["lodge-great-room", "Great room with a stone fireplace, rockers and a piano"], ["dock-dusk", "The swim dock at dusk"], ["campfire", "Crackling fire in the cabin's fire ring"], ["canoe-shore", "Red canoe pulled up on the grassy shoreline"], ["adirondack-sunset", "Adirondack chairs facing the lake at sunset"]], "floorplan": "<svg viewBox=\"0 0 400 300\" role=\"img\" aria-label=\"Simplified floor plan of Northern Lights\" xmlns=\"http://www.w3.org/2000/svg\"><defs><pattern id=\"fp-hatch\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"6\" stroke=\"#c4dae4\" stroke-width=\"2\"/></pattern></defs><rect x=\"10\" y=\"10\" width=\"380\" height=\"230\" rx=\"4\" fill=\"#f7f4ee\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><line x1=\"230\" y1=\"10\" x2=\"230\" y2=\"240\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><line x1=\"10\" y1=\"150\" x2=\"230\" y2=\"150\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><line x1=\"150\" y1=\"150\" x2=\"150\" y2=\"240\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><text x=\"120\" y=\"78\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Living room</text><text x=\"120\" y=\"94\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Fireplace</text><text x=\"80\" y=\"192\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Kitchen &amp; dining</text><text x=\"80\" y=\"208\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Seats 8</text><text x=\"190\" y=\"192\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bath</text><text x=\"190\" y=\"208\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">2 total</text><text x=\"310\" y=\"46.3\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bedroom 1</text><text x=\"310\" y=\"61.3\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">King bed</text><line x1=\"230\" y1=\"86.7\" x2=\"390\" y2=\"86.7\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><text x=\"310\" y=\"123.0\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bedroom 2</text><text x=\"310\" y=\"138.0\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Queen bed</text><line x1=\"230\" y1=\"163.3\" x2=\"390\" y2=\"163.3\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><text x=\"310\" y=\"199.7\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bedroom 3</text><text x=\"310\" y=\"214.7\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Twin bunks</text><line x1=\"96\" y1=\"240\" x2=\"134\" y2=\"240\" stroke=\"#f7f4ee\" stroke-width=\"5\"/><rect x=\"10\" y=\"250\" width=\"380\" height=\"40\" rx=\"4\" fill=\"url(#fp-hatch)\" stroke=\"#3d7895\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><text x=\"200\" y=\"274\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\" fill=\"#1b4862\">Lake-view deck &middot; fire ring beyond</text></svg>", "roomlist": "<li><b>Bedroom 1</b><span>King bed</span></li><li><b>Bedroom 2</b><span>Queen bed</span></li><li><b>Bedroom 3</b><span>Twin bunks</span></li><li><b>Bathrooms</b><span>2 full</span></li><li><b>Size</b><span>1,320 sq ft</span></li>"}, {"id": "driftwood", "name": "Driftwood", "tagline": "Sunrise views from the end of your own dock.", "beds": 2, "baths": 1, "sleeps": 4, "sqft": 720, "lakeside": true, "pet": true, "nightly": 215, "weekly": 1360, "img": "dock-sunrise", "rating": 4.94, "reviews": 70, "blurb": "East-facing and made for early risers. Watch the mist burn off the lake from the dock, then paddle out before anyone else is awake.", "gallery": [["dock-sunrise", "A long wooden dock leading out to the sunrise over still water"], ["cabin-living-room", "Living room with a leather sofa, stone fireplace and log walls"], ["lodge-great-room", "Great room with a stone fireplace, rockers and a piano"], ["dock-dusk", "The swim dock at dusk"], ["campfire", "Crackling fire in the cabin's fire ring"], ["canoe-shore", "Red canoe pulled up on the grassy shoreline"], ["adirondack-sunset", "Adirondack chairs facing the lake at sunset"]], "floorplan": "<svg viewBox=\"0 0 400 300\" role=\"img\" aria-label=\"Simplified floor plan of Driftwood\" xmlns=\"http://www.w3.org/2000/svg\"><defs><pattern id=\"fp-hatch\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"6\" stroke=\"#c4dae4\" stroke-width=\"2\"/></pattern></defs><rect x=\"10\" y=\"10\" width=\"380\" height=\"230\" rx=\"4\" fill=\"#f7f4ee\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><line x1=\"230\" y1=\"10\" x2=\"230\" y2=\"240\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><line x1=\"10\" y1=\"150\" x2=\"230\" y2=\"150\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><line x1=\"150\" y1=\"150\" x2=\"150\" y2=\"240\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><text x=\"120\" y=\"78\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Living room</text><text x=\"120\" y=\"94\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Wood stove</text><text x=\"80\" y=\"192\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Kitchen &amp; dining</text><text x=\"80\" y=\"208\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Seats 4</text><text x=\"190\" y=\"192\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bath</text><text x=\"190\" y=\"208\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">1 total</text><text x=\"310\" y=\"65.5\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bedroom 1</text><text x=\"310\" y=\"80.5\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Queen bed</text><line x1=\"230\" y1=\"125.0\" x2=\"390\" y2=\"125.0\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><text x=\"310\" y=\"180.5\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bedroom 2</text><text x=\"310\" y=\"195.5\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Queen bed</text><line x1=\"96\" y1=\"240\" x2=\"134\" y2=\"240\" stroke=\"#f7f4ee\" stroke-width=\"5\"/><rect x=\"10\" y=\"250\" width=\"380\" height=\"40\" rx=\"4\" fill=\"url(#fp-hatch)\" stroke=\"#3d7895\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><text x=\"200\" y=\"274\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\" fill=\"#1b4862\">Lake-view deck &middot; fire ring beyond</text></svg>", "roomlist": "<li><b>Bedroom 1</b><span>Queen bed</span></li><li><b>Bedroom 2</b><span>Queen bed</span></li><li><b>Bathrooms</b><span>1 full</span></li><li><b>Size</b><span>720 sq ft</span></li>"}, {"id": "eagles-nest", "name": "Eagle's Nest", "tagline": "A hilltop retreat for reunions and retreats, open year-round.", "beds": 5, "baths": 3, "sleeps": 14, "sqft": 2600, "lakeside": false, "pet": true, "nightly": 495, "weekly": 3200, "img": "cabin-snow-night", "rating": 4.92, "reviews": 41, "blurb": "Our largest cabin, fully winterized and up on the ridge. Two living areas, a game loft and a meeting-friendly dining room make it a natural fit for retreats and big families.", "gallery": [["cabin-snow-night", "Snow-covered log cabin glowing among frosted spruce trees at night"], ["cabin-living-room", "Living room with a leather sofa, stone fireplace and log walls"], ["lodge-great-room", "Great room with a stone fireplace, rockers and a piano"], ["dock-dusk", "The swim dock at dusk"], ["campfire", "Crackling fire in the cabin's fire ring"], ["canoe-shore", "Red canoe pulled up on the grassy shoreline"], ["adirondack-sunset", "Adirondack chairs facing the lake at sunset"]], "floorplan": "<svg viewBox=\"0 0 400 300\" role=\"img\" aria-label=\"Simplified floor plan of Eagle&#x27;s Nest\" xmlns=\"http://www.w3.org/2000/svg\"><defs><pattern id=\"fp-hatch\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"6\" stroke=\"#c4dae4\" stroke-width=\"2\"/></pattern></defs><rect x=\"10\" y=\"10\" width=\"380\" height=\"230\" rx=\"4\" fill=\"#f7f4ee\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><line x1=\"230\" y1=\"10\" x2=\"230\" y2=\"240\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><line x1=\"10\" y1=\"150\" x2=\"230\" y2=\"150\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><line x1=\"150\" y1=\"150\" x2=\"150\" y2=\"240\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><text x=\"120\" y=\"78\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Living room</text><text x=\"120\" y=\"94\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Fireplace</text><text x=\"80\" y=\"192\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Kitchen &amp; dining</text><text x=\"80\" y=\"208\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Seats 14</text><text x=\"190\" y=\"192\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bath</text><text x=\"190\" y=\"208\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">3 total</text><text x=\"310\" y=\"31.0\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bedroom 1</text><text x=\"310\" y=\"46.0\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">King bed</text><line x1=\"230\" y1=\"56.0\" x2=\"390\" y2=\"56.0\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><text x=\"310\" y=\"77.0\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bedroom 2</text><text x=\"310\" y=\"92.0\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Queen bed</text><line x1=\"230\" y1=\"102.0\" x2=\"390\" y2=\"102.0\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><text x=\"310\" y=\"123.0\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bedroom 3</text><text x=\"310\" y=\"138.0\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Queen bed</text><line x1=\"230\" y1=\"148.0\" x2=\"390\" y2=\"148.0\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><text x=\"310\" y=\"169.0\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bedroom 4</text><text x=\"310\" y=\"184.0\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Queen bed</text><line x1=\"230\" y1=\"194.0\" x2=\"390\" y2=\"194.0\" fill=\"none\" stroke=\"#123449\" stroke-width=\"2.5\"/><text x=\"310\" y=\"215.0\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\">Bedroom 5</text><text x=\"310\" y=\"230.0\" font-family=\"Manrope, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#46555e\" text-anchor=\"middle\">Two sets of bunks</text><line x1=\"96\" y1=\"240\" x2=\"134\" y2=\"240\" stroke=\"#f7f4ee\" stroke-width=\"5\"/><rect x=\"10\" y=\"250\" width=\"380\" height=\"40\" rx=\"4\" fill=\"url(#fp-hatch)\" stroke=\"#3d7895\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><text x=\"200\" y=\"274\" font-family=\"Manrope, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#17242c\" text-anchor=\"middle\" fill=\"#1b4862\">Screened porch &middot; fire ring beyond</text></svg>", "roomlist": "<li><b>Bedroom 1</b><span>King bed</span></li><li><b>Bedroom 2</b><span>Queen bed</span></li><li><b>Bedroom 3</b><span>Queen bed</span></li><li><b>Bedroom 4</b><span>Queen bed</span></li><li><b>Bedroom 5</b><span>Two sets of bunks</span></li><li><b>Bathrooms</b><span>3 full</span></li><li><b>Size</b><span>2,600 sq ft</span></li>"}];

  /* ---------- helpers ---------- */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var money = function (n) { return '$' + Math.round(n).toLocaleString('en-US'); };
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DOW = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  var DOW_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function startOfDay(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function addDays(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function parseISO(s) {
    if (!s || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
    var p = s.split('-').map(Number); var d = new Date(p[0], p[1] - 1, p[2]);
    return isNaN(d) ? null : d;
  }
  function diffDays(a, b) { return Math.round((startOfDay(b) - startOfDay(a)) / 86400000); }
  function shortDate(d) { return MONTHS[d.getMonth()].slice(0, 3) + ' ' + d.getDate(); }
  function longDate(d) { return DOW_LONG[d.getDay()] + ', ' + MONTHS[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  var TODAY = startOfDay(new Date());
  function findCabin(id) { for (var i = 0; i < CABINS.length; i++) if (CABINS[i].id === id) return CABINS[i]; return null; }
  function icon(path) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + '</svg>'; }
  var ICON_WAVE = '<path d="M2 9c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2"/>';
  var ICON_PAW = '<circle cx="6.5" cy="10" r="1.7"/><circle cx="10" cy="6.5" r="1.7"/><circle cx="14.5" cy="6.5" r="1.7"/><circle cx="18" cy="10" r="1.7"/><path d="M7.5 17.5c0-3 2-5.5 4.5-5.5s4.5 2.5 4.5 5.5c0 1.8-1.4 2.6-2.8 2.3-.9-.2-1.1-.6-1.7-.6s-.8.4-1.7.6c-1.4.3-2.8-.5-2.8-2.3z"/>';
  var ICON_TREE = '<path d="M12 2l5 7h-3l4 6h-4l3 4H7l3-4H6l4-6H7z"/><path d="M12 19v3"/>';

  /* deterministic pseudo-random availability so every visitor sees the same calendar */
  function hashStr(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  var bookedCache = {};
  function bookedFor(id) {
    if (bookedCache[id]) return bookedCache[id];
    var rnd = mulberry32(hashStr(id));
    var set = {};
    var d = new Date(TODAY.getFullYear(), TODAY.getMonth() - 1, 1);
    var end = addDays(TODAY, 560);
    while (d < end) {
      var m = d.getMonth(), day = d.getDate();
      var summer = (m === 5 && day >= 13) || m === 6 || (m === 7 && day <= 16);
      var winterClosed = (m === 3) || (m === 10); // ice-out & freeze-up: closed
      if (winterClosed) { set[iso(d)] = 1; d = addDays(d, 1); continue; }
      if (summer && d.getDay() === 6) {
        if (rnd() < 0.62) { for (var k = 0; k < 7; k++) set[iso(addDays(d, k))] = 1; d = addDays(d, 7); continue; }
        d = addDays(d, 7); continue;
      }
      var weekend = d.getDay() === 5;
      var p = weekend ? 0.42 : 0.07;
      if (rnd() < p) {
        var len = weekend ? 2 + Math.floor(rnd() * 2) : 2 + Math.floor(rnd() * 4);
        for (var j = 0; j < len; j++) set[iso(addDays(d, j))] = 1;
        d = addDays(d, len + 1); continue;
      }
      d = addDays(d, 1);
    }
    bookedCache[id] = set;
    return set;
  }

  function estimate(cabin, nights, pets, rental) {
    var weeks = Math.floor(nights / 7), rem = nights % 7;
    var lodging = weeks * cabin.weekly + Math.min(rem * cabin.nightly, cabin.weekly);
    var full = nights * cabin.nightly;
    var petFee = (pets > 0 && cabin.pet) ? 20 * nights : 0;
    var cleaning = cabin.beds >= 4 ? 150 : 95;
    var r = rental || 0;
    var tax = Math.round((lodging + petFee + cleaning + r) * 0.11);
    return { nights: nights, lodging: lodging, full: full, discount: full - lodging, petFee: petFee, cleaning: cleaning, rental: r, tax: tax, total: lodging + petFee + cleaning + r + tax };
  }

  /* ---------- header, menu, float button ---------- */
  var header = $('[data-header]');
  var floatBtn = $('[data-float-book]');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-solid', y > 40);
    if (floatBtn) {
      var nearBottom = (window.innerHeight + y) > (document.documentElement.scrollHeight - 260);
      floatBtn.classList.toggle('is-visible', y > window.innerHeight * 0.7 && !nearBottom);
    }
    if (!reduceMotion) {
      var media = $('.hero-media') || $('.page-hero-media');
      if (media && y < window.innerHeight * 1.2) media.style.transform = 'translate3d(0,' + (y * 0.28).toFixed(1) + 'px,0)';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var toggle = $('.nav-toggle'), menu = $('#mobile-menu');
  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    if (open) { var first = $('a', menu); if (first) setTimeout(function () { first.focus(); }, 60); }
  }
  if (toggle) {
    toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('is-open')) { setMenu(false); toggle.focus(); } });
    $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    window.addEventListener('resize', function () { if (window.innerWidth > 1024) setMenu(false); });
  }

  /* ---------- reveal on scroll ---------- */
  var reveals = $$('.reveal');
  function showAll() { reveals.forEach(function (el) { el.classList.add('is-in'); }); }
  if (reduceMotion || !('IntersectionObserver' in window)) { showAll(); }
  else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
    reveals.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('is-in'); else io.observe(el);
    });
    // safety net: anything above the current viewport (e.g. after a jump link) is shown
    window.addEventListener('scroll', function () {
      reveals.forEach(function (el) { if (!el.classList.contains('is-in') && el.getBoundingClientRect().bottom < 0) el.classList.add('is-in'); });
    }, { passive: true });
  }

  /* ---------- small globals ---------- */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  $$('[data-newsletter]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var inp = $('input', f), msg = f.parentNode.querySelector('.nl-msg');
      var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value.trim());
      msg.textContent = ok ? 'You’re on the list. See you at the lake!' : 'Please enter a valid email address.';
      if (ok) inp.value = '';
    });
  });
  // home quick-bar date limits
  var qbIn = $('#qb-in'), qbOut = $('#qb-out');
  if (qbIn && qbOut) {
    qbIn.min = iso(TODAY); qbOut.min = iso(addDays(TODAY, 2));
    qbIn.addEventListener('change', function () {
      var d = parseISO(qbIn.value); if (!d) return;
      qbOut.min = iso(addDays(d, 2));
      var o = parseISO(qbOut.value); if (!o || o <= d) qbOut.value = iso(addDays(d, 7));
    });
  }

  /* ---------- cabins filter ---------- */
  var grid = $('[data-cabin-grid]');
  if (grid) {
    var cards = $$('.cabin-card', grid);
    cards.forEach(function (c, i) { c.dataset.order = i; });
    var state = { size: 'all', beds: 0, lakeside: false, pet: false, sort: 'featured' };
    var countEl = $('[data-count]'), empty = $('[data-empty]');
    var resets = $$('[data-reset]');
    function apply(animate) {
      var shown = 0;
      cards.forEach(function (c) {
        var s = +c.dataset.sleeps, b = +c.dataset.beds;
        var ok = true;
        if (state.size === 'small' && s > 4) ok = false;
        if (state.size === 'medium' && (s < 5 || s > 8)) ok = false;
        if (state.size === 'large' && s < 9) ok = false;
        if (state.beds && (state.beds === 4 ? b < 4 : b !== state.beds)) ok = false;
        if (state.lakeside && c.dataset.lakeside !== 'true') ok = false;
        if (state.pet && c.dataset.pet !== 'true') ok = false;
        var wasHidden = c.classList.contains('is-hidden');
        c.classList.toggle('is-hidden', !ok);
        if (ok) {
          shown++;
          c.classList.add('is-in');
          if (animate && (wasHidden || animate === 'all') && !reduceMotion) { c.classList.remove('is-entering'); void c.offsetWidth; c.classList.add('is-entering'); }
        }
      });
      var sorted = cards.slice().sort(function (a, b) {
        if (state.sort === 'price-asc') return a.dataset.price - b.dataset.price;
        if (state.sort === 'price-desc') return b.dataset.price - a.dataset.price;
        if (state.sort === 'sleeps') return b.dataset.sleeps - a.dataset.sleeps;
        return a.dataset.order - b.dataset.order;
      });
      sorted.forEach(function (c) { grid.appendChild(c); });
      countEl.textContent = shown;
      empty.classList.toggle('is-visible', shown === 0);
      var dirty = state.size !== 'all' || state.beds || state.lakeside || state.pet;
      resets.forEach(function (r) { if (r.classList.contains('reset-link')) r.hidden = !dirty; });
    }
    $$('[data-filter-size]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.size = btn.dataset.filterSize;
        $$('[data-filter-size]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
        apply(true);
      });
    });
    $$('[data-filter-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var k = btn.dataset.filterToggle; state[k] = !state[k];
        btn.setAttribute('aria-pressed', String(state[k])); apply(true);
      });
    });
    $('[data-filter-beds]').addEventListener('change', function (e) { state.beds = +e.target.value; apply(true); });
    $('[data-sort]').addEventListener('change', function (e) { state.sort = e.target.value; apply('all'); });
    resets.forEach(function (r) {
      r.addEventListener('click', function () {
        state = { size: 'all', beds: 0, lakeside: false, pet: false, sort: state.sort };
        $$('[data-filter-size]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.filterSize === 'all')); });
        $$('[data-filter-toggle]').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
        $('[data-filter-beds]').value = '0';
        apply(true);
      });
    });
  }

  /* ---------- range calendar component ---------- */
  function RangeCalendar(root, opts) {
    this.root = root; this.opts = opts || {};
    this.months = +(root.dataset.months || 2);
    this.view = new Date(TODAY.getFullYear(), TODAY.getMonth(), 1);
    this.start = null; this.end = null;
    this.booked = opts.booked || {};
    this.minView = new Date(TODAY.getFullYear(), TODAY.getMonth(), 1);
    this.maxView = new Date(TODAY.getFullYear(), TODAY.getMonth() + 15, 1);
    var self = this;
    root.addEventListener('click', function (e) {
      var nav = e.target.closest('[data-cal-nav]');
      if (nav) { self.shift(+nav.dataset.calNav); return; }
      var btn = e.target.closest('.cal-day');
      if (btn && !btn.disabled) self.pick(parseISO(btn.dataset.date));
    });
    root.addEventListener('keydown', function (e) {
      var btn = e.target.closest('.cal-day'); if (!btn) return;
      var map = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
      if (!(e.key in map)) return;
      e.preventDefault();
      var d = addDays(parseISO(btn.dataset.date), map[e.key]);
      var next = root.querySelector('.cal-day[data-date="' + iso(d) + '"]');
      if (!next) { self.shift(map[e.key] > 0 ? 1 : -1); next = root.querySelector('.cal-day[data-date="' + iso(d) + '"]'); }
      if (next) next.focus();
    });
    this.render();
  }
  RangeCalendar.prototype.setBooked = function (b) { this.booked = b; this.render(); };
  RangeCalendar.prototype.shift = function (n) {
    var v = new Date(this.view.getFullYear(), this.view.getMonth() + n, 1);
    if (v < this.minView || v > this.maxView) return;
    this.view = v; this.render();
  };
  RangeCalendar.prototype.goTo = function (d) { this.view = new Date(d.getFullYear(), d.getMonth(), 1); if (this.view < this.minView) this.view = this.minView; this.render(); };
  RangeCalendar.prototype.isBooked = function (d) { return !!this.booked[iso(d)]; };
  RangeCalendar.prototype.rangeFree = function (a, b) { // nights a .. b-1
    for (var d = a; d < b; d = addDays(d, 1)) if (this.isBooked(d)) return false;
    return true;
  };
  RangeCalendar.prototype.pick = function (d) {
    var msg = null;
    if (!this.start || this.end || d <= this.start) { this.start = d; this.end = null; }
    else {
      var n = diffDays(this.start, d);
      if (!this.rangeFree(this.start, d)) { this.start = d; this.end = null; msg = 'Those dates overlap another booking. Starting a new selection from ' + shortDate(d) + '.'; }
      else if (n < 2) { msg = 'There’s a 2-night minimum. Choose a later check-out date.'; }
      else this.end = d;
    }
    this.render();
    if (this.opts.onChange) this.opts.onChange(this.start, this.end, msg);
    var f = this.root.querySelector('.cal-day[data-date="' + iso(d) + '"]'); if (f) f.focus();
  };
  RangeCalendar.prototype.set = function (a, b) {
    this.start = a; this.end = b;
    if (a) this.goTo(a); else this.render();
  };
  RangeCalendar.prototype.clear = function () { this.start = this.end = null; this.render(); if (this.opts.onChange) this.opts.onChange(null, null); };
  RangeCalendar.prototype.render = function () {
    var arrowL = icon('<path d="M15 6l-6 6 6 6"/>'), arrowR = icon('<path d="M9 6l6 6-6 6"/>');
    var h = '<div class="cal-toolbar"><h3>' + (this.opts.title || 'Select dates') + '</h3><div class="cal-nav">' +
      '<button type="button" class="icon-btn" data-cal-nav="-1" aria-label="Previous month"' + (this.view <= this.minView ? ' disabled' : '') + '>' + arrowL + '</button>' +
      '<button type="button" class="icon-btn" data-cal-nav="1" aria-label="Next month"' + (this.view >= this.maxView ? ' disabled' : '') + '>' + arrowR + '</button></div></div><div class="cal-months">';
    for (var m = 0; m < this.months; m++) {
      var first = new Date(this.view.getFullYear(), this.view.getMonth() + m, 1);
      var days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
      h += '<div class="cal-month"><h4>' + MONTHS[first.getMonth()] + ' ' + first.getFullYear() + '</h4><div class="cal-grid" role="grid">';
      DOW.forEach(function (w) { h += '<span class="dow" aria-hidden="true">' + w + '</span>'; });
      for (var e = 0; e < first.getDay(); e++) h += '<span class="cal-day empty" aria-hidden="true"></span>';
      for (var dd = 1; dd <= days; dd++) {
        var d = new Date(first.getFullYear(), first.getMonth(), dd);
        var past = d < TODAY, booked = this.isBooked(d);
        var cls = ['cal-day'];
        if (+d === +TODAY) cls.push('today');
        if (booked && !past) cls.push('booked');
        var s = this.start, en = this.end;
        if (s && +d === +s) cls.push('range-start');
        if (en && +d === +en) cls.push('range-end');
        if (s && !en && +d === +s) cls.push('range-end');
        if (s && en && d > s && d < en) cls.push('in-range');
        // allow a booked day to be used as a check-out day
        var checkoutOk = booked && s && !en && d > s && this.rangeFree(s, d) && diffDays(s, d) >= 2;
        var disabled = past || (booked && !checkoutOk);
        var label = longDate(d) + (past ? ', unavailable' : booked ? (checkoutOk ? ', available for check-out' : ', booked') : ', available');
        if (cls.indexOf('range-start') > -1) label += ', check-in';
        if (en && +d === +en) label += ', check-out';
        h += '<button type="button" class="' + cls.join(' ') + '" data-date="' + iso(d) + '" aria-label="' + label + '"' + (disabled ? ' disabled' : '') + ' tabindex="' + (dd === 1 || (s && +d === +s) ? 0 : -1) + '">' + dd + '</button>';
      }
      h += '</div></div>';
    }
    h += '</div><div class="cal-legend" aria-hidden="true"><span><i class="l-avail"></i>Available</span><span><i class="l-booked"></i>Booked</span><span><i class="l-sel"></i>Your stay</span></div>';
    this.root.innerHTML = h;
  };

  /* ---------- lightbox ---------- */
  function Lightbox(el) {
    this.el = el; this.items = []; this.i = 0; this.last = null;
    var self = this;
    $('[data-lb-close]', el).addEventListener('click', function () { self.close(); });
    $('[data-lb-prev]', el).addEventListener('click', function () { self.go(-1); });
    $('[data-lb-next]', el).addEventListener('click', function () { self.go(1); });
    el.addEventListener('click', function (e) { if (e.target === el) self.close(); });
    document.addEventListener('keydown', function (e) {
      if (!el.classList.contains('is-open')) return;
      if (e.key === 'Escape') self.close();
      if (e.key === 'ArrowLeft') self.go(-1);
      if (e.key === 'ArrowRight') self.go(1);
      if (e.key === 'Tab') {
        var f = $$('button', el), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    var tx = null;
    el.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
    el.addEventListener('touchend', function (e) { if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) self.go(dx < 0 ? 1 : -1); tx = null; });
  }
  Lightbox.prototype.open = function (i) {
    this.last = document.activeElement; this.el.hidden = false;
    var self = this; requestAnimationFrame(function () { self.el.classList.add('is-open'); });
    document.body.style.overflow = 'hidden';
    this.show(i); setTimeout(function () { $('[data-lb-close]', self.el).focus(); }, 50);
  };
  Lightbox.prototype.close = function () {
    var self = this; this.el.classList.remove('is-open'); document.body.style.overflow = '';
    setTimeout(function () { self.el.hidden = true; }, reduceMotion ? 0 : 350);
    if (this.last) this.last.focus();
  };
  Lightbox.prototype.go = function (n) { this.show((this.i + n + this.items.length) % this.items.length); };
  Lightbox.prototype.show = function (i) {
    this.i = i; var it = this.items[i];
    var img = $('[data-lb-img]', this.el);
    img.src = 'img/' + it[0] + '.jpg'; img.alt = it[1];
    $('[data-lb-cap]', this.el).textContent = it[1];
    $('[data-lb-count]', this.el).textContent = (i + 1) + ' / ' + this.items.length;
  };

  /* ---------- cabin detail page ---------- */
  var cabinPage = $('[data-cabin-page]');
  if (cabinPage) {
    var params = new URLSearchParams(location.search);
    var cabin = findCabin(params.get('c')) || findCabin(cabinPage.dataset.cabin) || CABINS[0];
    document.title = cabin.name + ' Cabin | Loon Hollow Resort';
    var md = $('meta[name="description"]'); if (md) md.setAttribute('content', cabin.tagline + ' Sleeps ' + cabin.sleeps + ', ' + cabin.beds + ' bedrooms. Photos, amenities, floor plan and availability.');
    $$('[data-cabin-name]').forEach(function (el) { el.textContent = cabin.name; });
    $('[data-cabin-tagline]').textContent = cabin.tagline;
    $('[data-cabin-blurb]').textContent = cabin.blurb;
    $('[data-cabin-rating]').textContent = cabin.rating + ' · ' + cabin.reviews + ' reviews';
    var hero = $('[data-cabin-hero]'); hero.src = 'img/' + cabin.img + '.jpg';
    var tg = '';
    if (cabin.lakeside) tg += '<span class="tag tag-lake">' + icon(ICON_WAVE) + ' Lakeside</span>'; else tg += '<span class="tag">' + icon(ICON_TREE) + ' Wooded</span>';
    if (cabin.pet) tg += '<span class="tag tag-pet">' + icon(ICON_PAW) + ' Pet friendly</span>';
    $('[data-cabin-tags]').innerHTML = tg;
    $('[data-spec="sleeps"]').textContent = cabin.sleeps;
    $('[data-spec="beds"]').textContent = cabin.beds;
    $('[data-spec="baths"]').textContent = cabin.baths;
    $('[data-spec="sqft"]').textContent = cabin.sqft.toLocaleString('en-US');
    $('[data-rate-nightly]').textContent = money(cabin.nightly);
    $('[data-rate-weekly]').textContent = money(cabin.weekly);
    $('[data-floorplan]').innerHTML = cabin.floorplan;
    $('[data-roomlist]').innerHTML = cabin.roomlist;
    // gallery
    var gbtns = $$('[data-gallery] button');
    gbtns.forEach(function (b, i) { var g = cabin.gallery[i]; if (!g) return; var im = $('img', b); im.src = 'img/' + g[0] + '.jpg'; im.alt = g[1]; });
    // related: hide current cabin, show others
    var rel = $('[data-related]');
    if (rel) {
      var relCards = $$('.cabin-card', rel), others = CABINS.filter(function (c) { return c.id !== cabin.id; });
      relCards.forEach(function (card) {
        var a = $('h3 a', card); var id = (a.getAttribute('href').split('c=')[1] || '');
        if (id === cabin.id) card.style.display = 'none';
      });
      if (relCards.filter(function (c) { return c.style.display !== 'none'; }).length < 3) {
        // swap a hidden card for the first unused cabin
        relCards.forEach(function (card) { if (card.style.display === 'none') card.parentNode.removeChild(card); });
      }
    }
    var lbEl = $('[data-lightbox]');
    if (lbEl) {
      var lb = new Lightbox(lbEl); lb.items = cabin.gallery;
      gbtns.forEach(function (b) { b.addEventListener('click', function () { lb.open(+b.dataset.lightboxIndex); }); });
    }
    // guests
    var gs = $('[data-bp-guests]'), gsh = '';
    for (var g = 1; g <= cabin.sleeps; g++) gsh += '<option value="' + g + '"' + (g === Math.min(4, cabin.sleeps) ? ' selected' : '') + '>' + g + (g === 1 ? ' guest' : ' guests') + '</option>';
    gs.innerHTML = gsh;
    var status = $('[data-bp-status]'), bd = $('[data-bp-breakdown]'), cta = $('[data-bp-cta]');
    var inEl = $('[data-bp-in]'), outEl = $('[data-bp-out]');
    var sel = { a: null, b: null };
    function updatePanel(msg) {
      inEl.textContent = sel.a ? shortDate(sel.a) + ', ' + sel.a.getFullYear() : 'Add date';
      outEl.textContent = sel.b ? shortDate(sel.b) + ', ' + sel.b.getFullYear() : 'Add date';
      inEl.classList.toggle('placeholder', !sel.a); outEl.classList.toggle('placeholder', !sel.b);
      var q = 'book.html?cabin=' + cabin.id + '&guests=' + gs.value;
      if (sel.a && sel.b) {
        var est = estimate(cabin, diffDays(sel.a, sel.b), 0, 0);
        var lodgingLabel = est.nights >= 7 ? est.nights + ' nights (weekly rate)' : money(cabin.nightly) + ' × ' + est.nights + ' nights';
        bd.innerHTML = '<div><span>' + lodgingLabel + '</span><span>' + money(est.lodging) + '</span></div>' +
          (est.discount > 0 ? '<div style="color:var(--pine-700);font-weight:700"><span>Weekly savings</span><span>−' + money(est.discount) + '</span></div>' : '') +
          '<div><span>Cleaning fee</span><span>' + money(est.cleaning) + '</span></div><div><span>Taxes (est.)</span><span>' + money(est.tax) + '</span></div>' +
          '<div class="total"><span>Estimated total</span><span>' + money(est.total) + '</span></div>';
        bd.hidden = false;
        status.className = 'bp-status ok';
        status.textContent = msg || 'Good news: ' + cabin.name + ' is open for those ' + est.nights + ' nights.';
        cta.innerHTML = 'Request these dates ' + icon('<path d="M5 12h14M13 6l6 6-6 6"/>');
        q += '&in=' + iso(sel.a) + '&out=' + iso(sel.b);
      } else {
        bd.hidden = true;
        status.className = 'bp-status' + (msg ? ' warn' : '');
        status.textContent = msg || (sel.a ? 'Now pick a check-out date.' : 'Pick your dates on the calendar to see your total.');
        cta.innerHTML = 'Check availability ' + icon('<path d="M5 12h14M13 6l6 6-6 6"/>');
      }
      cta.href = q;
    }
    var cal = new RangeCalendar($('[data-calendar]'), {
      booked: bookedFor(cabin.id), title: 'Choose your dates',
      onChange: function (a, b, msg) { sel.a = a; sel.b = b; updatePanel(msg); }
    });
    gs.addEventListener('change', function () { updatePanel(); });
    cta.addEventListener('click', function (e) {
      if (!(sel.a && sel.b)) {
        e.preventDefault();
        var av = $('#availability'); av.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        setTimeout(function () { var f = $('.cal-day:not([disabled])', av); if (f) f.focus({ preventScroll: true }); }, 500);
        status.className = 'bp-status warn'; status.textContent = 'Choose a check-in date on the calendar first.';
      }
    });
    updatePanel();
  }

  /* ---------- seasons tabs ---------- */
  var tabs = $('[data-tabs]');
  if (tabs) {
    var tbtns = $$('[role="tab"]', tabs), ind = $('.tab-indicator', tabs);
    var colors = { summer: 'var(--lake-800)', fall: 'var(--ember)', winter: 'var(--pine-700)' };
    function moveInd(btn) { ind.style.width = btn.offsetWidth + 'px'; ind.style.transform = 'translateX(' + (btn.offsetLeft - 6) + 'px)'; ind.style.backgroundColor = colors[btn.dataset.season]; }
    function select(btn, focus, push) {
      tbtns.forEach(function (b) {
        var on = b === btn; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1;
        var p = document.getElementById(b.getAttribute('aria-controls')); p.hidden = !on;
      });
      moveInd(btn); if (focus) btn.focus();
      if (push && history.replaceState) history.replaceState(null, '', '#' + btn.dataset.season);
    }
    tbtns.forEach(function (b, i) {
      b.addEventListener('click', function () { select(b, false, true); });
      b.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowRight') n = tbtns[(i + 1) % tbtns.length];
        if (e.key === 'ArrowLeft') n = tbtns[(i - 1 + tbtns.length) % tbtns.length];
        if (e.key === 'Home') n = tbtns[0]; if (e.key === 'End') n = tbtns[tbtns.length - 1];
        if (n) { e.preventDefault(); select(n, true, true); }
      });
    });
    var h = (location.hash || '').replace('#', ''), initial = tbtns.filter(function (b) { return b.dataset.season === h; })[0] || tbtns[0];
    select(initial, false, false);
    window.addEventListener('resize', function () { moveInd($('[aria-selected="true"]', tabs)); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { moveInd($('[aria-selected="true"]', tabs)); });
  }

  /* ---------- accordion ---------- */
  $$('[data-accordion]').forEach(function (acc) {
    var items = $$('.acc-item', acc);
    items.forEach(function (it, i) {
      var t = $('.acc-trigger', it);
      t.addEventListener('click', function () {
        var open = t.getAttribute('aria-expanded') === 'true';
        t.setAttribute('aria-expanded', String(!open)); it.classList.toggle('is-open', !open);
      });
      if (i === 0) { t.setAttribute('aria-expanded', 'true'); it.classList.add('is-open'); }
    });
  });

  /* ---------- plan TOC active ---------- */
  var tocLinks = $$('.toc a');
  if (tocLinks.length && 'IntersectionObserver' in window) {
    var tio = new IntersectionObserver(function (ens) {
      ens.forEach(function (en) {
        if (en.isIntersecting) tocLinks.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    tocLinks.forEach(function (a) { var s = document.querySelector(a.getAttribute('href')); if (s) tio.observe(s); });
  }

  /* ---------- generic validation ---------- */
  function validateField(field) {
    var inp = field.querySelector('input, select, textarea'); if (!inp) return true;
    var v = (inp.type === 'checkbox') ? inp.checked : inp.value.trim();
    var ok = true;
    if (inp.required && !v) ok = false;
    if (ok && inp.type === 'email' && v) ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    if (ok && inp.type === 'number' && v !== '') { var n = +v; if ((inp.min && n < +inp.min) || (inp.max && n > +inp.max)) ok = false; }
    if (ok && inp.type === 'tel' && v) ok = v.replace(/\D/g, '').length >= 7;
    field.classList.toggle('has-error', !ok);
    inp.setAttribute('aria-invalid', String(!ok));
    var err = field.querySelector('.error');
    if (err) { if (!err.id) err.id = (inp.id || 'f') + '-err'; if (!ok) inp.setAttribute('aria-describedby', err.id); else inp.removeAttribute('aria-describedby'); }
    return ok;
  }
  function validateForm(form) {
    var fields = $$('.field', form), firstBad = null;
    fields.forEach(function (f) { if (!validateField(f) && !firstBad) firstBad = f; });
    if (firstBad) { var i = firstBad.querySelector('input, select, textarea'); i.focus(); }
    return !firstBad;
  }
  $$('form[data-validate], form[data-book-form]').forEach(function (form) {
    $$('.field', form).forEach(function (f) {
      var i = f.querySelector('input, select, textarea'); if (!i) return;
      i.addEventListener('blur', function () { if (f.classList.contains('has-error') || i.value) validateField(f); });
      i.addEventListener('change', function () { if (f.classList.contains('has-error')) validateField(f); });
    });
  });
  $$('form[data-validate]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateForm(form)) return;
      var succ = document.getElementById(form.dataset.success);
      var data = new FormData(form);
      $$('[data-echo]', succ).forEach(function (el) { var v = data.get(el.dataset.echo); if (v) el.textContent = String(v).split(' ')[0] && el.dataset.echo === 'name' ? String(v).split(' ')[0] : v; });
      form.hidden = true; succ.classList.add('is-visible'); succ.focus();
    });
  });
  $$('[data-form-reset]').forEach(function (b) {
    b.addEventListener('click', function () {
      var succ = b.closest('.form-success'), form = succ.previousElementSibling;
      form.reset(); form.hidden = false; succ.classList.remove('is-visible'); $('input', form).focus();
    });
  });

  /* ---------- booking page ---------- */
  var book = $('[data-book]');
  if (book) {
    var p = new URLSearchParams(location.search);
    var form = $('[data-book-form]');
    var st = { cabin: findCabin(p.get('cabin')) || CABINS[0], a: null, b: null, adults: 2, kids: 2, pets: 0, rental: 0 };
    var g0 = parseInt(p.get('guests'), 10);
    if (g0 > 0) { st.adults = Math.min(Math.max(1, g0 >= 2 ? 2 : 1), 14); st.kids = Math.max(0, Math.min(12, g0 - st.adults)); if (g0 > 14) { st.adults = Math.min(14, g0 - 12); st.kids = 12; } }
    var trigger = $('[data-date-trigger]'), picker = $('[data-picker]');
    var inLbl = $('[data-in-label]'), outLbl = $('[data-out-label]'), nightsLbl = $('[data-nights-label]'), dateErr = $('[data-date-error]');
    var radios = $$('input[name="cabin"]', form);
    var totalEl = $('[data-sum-total]');
    var closeTimer = null;

    function openPicker(open) {
      picker.hidden = !open; trigger.setAttribute('aria-expanded', String(open));
      if (open) { var f = $('.cal-day.range-start', picker) || $('.cal-day:not([disabled])', picker); if (f) f.focus(); }
    }
    trigger.addEventListener('click', function () { openPicker(picker.hidden); });
    $('[data-close-picker]').addEventListener('click', function () { openPicker(false); trigger.focus(); });
    picker.addEventListener('keydown', function (e) { if (e.key === 'Escape') { openPicker(false); trigger.focus(); } });

    var bcal = new RangeCalendar($('[data-calendar]', picker), {
      booked: bookedFor(st.cabin.id), title: 'Choose your dates',
      onChange: function (a, b, msg) {
        st.a = a; st.b = b; render(msg);
        clearTimeout(closeTimer);
        if (a && b) closeTimer = setTimeout(function () { openPicker(false); trigger.focus(); }, 650);
      }
    });
    $('[data-clear-dates]').addEventListener('click', function () { bcal.clear(); });

    // steppers
    $$('[data-stepper]').forEach(function (s) {
      var key = s.dataset.stepper, out = $('output', s), min = +s.dataset.min, max = +s.dataset.max;
      var btns = $$('button', s);
      function sync() { out.textContent = st[key]; btns[0].disabled = st[key] <= min; btns[1].disabled = st[key] >= max; }
      btns.forEach(function (b) { b.addEventListener('click', function () { st[key] = Math.min(max, Math.max(min, st[key] + (+b.dataset.step))); sync(); render(); }); });
      s._sync = sync; sync();
    });

    radios.forEach(function (r) {
      if (r.value === st.cabin.id) r.checked = true;
      r.addEventListener('change', function () {
        if (!r.checked) return;
        st.cabin = findCabin(r.value);
        bcal.setBooked(bookedFor(st.cabin.id));
        var msg = null;
        if (st.a && st.b && !bcal.rangeFree(st.a, st.b)) { msg = st.cabin.name + ' is booked for part of those dates. Please choose new dates.'; bcal.clear(); st.a = st.b = null; openPicker(true); }
        render(msg);
      });
    });
    $('[data-rental]').addEventListener('change', function (e) { st.rental = +e.target.value; render(); });

    // prefill dates
    var pa = parseISO(p.get('in')), pb = parseISO(p.get('out'));
    if (pa && pb && pa >= TODAY && diffDays(pa, pb) >= 2) {
      if (bcal.rangeFree(pa, pb)) { st.a = pa; st.b = pb; bcal.set(pa, pb); }
      else { bcal.goTo(pa); setTimeout(function () { render('Those dates aren’t fully open at ' + st.cabin.name + '. Pick new dates or try another cabin.'); }, 0); }
    }

    function render(msg) {
      var c = st.cabin, guests = st.adults + st.kids;
      // cabin availability by group size / pets
      radios.forEach(function (r) {
        var cc = findCabin(r.value), warn = r.parentNode.querySelector('.co-warn');
        var tooSmall = cc.sleeps < guests, noPets = st.pets > 0 && !cc.pet;
        r.disabled = tooSmall || noPets;
        warn.textContent = tooSmall ? 'Too small for ' + guests + ' guests' : (noPets ? 'Not pet friendly' : '');
      });
      if (findRadio(c.id).disabled) {
        var alt = radios.filter(function (r) { return !r.disabled; })[0];
        if (alt) { alt.checked = true; st.cabin = c = findCabin(alt.value); bcal.setBooked(bookedFor(c.id)); if (st.a && st.b && !bcal.rangeFree(st.a, st.b)) { bcal.clear(); st.a = st.b = null; } msg = msg || 'We switched you to ' + c.name + ', which fits your group.'; }
      }
      // labels
      inLbl.textContent = st.a ? shortDate(st.a) + ', ' + st.a.getFullYear() : 'Add date';
      outLbl.textContent = st.b ? shortDate(st.b) + ', ' + st.b.getFullYear() : 'Add date';
      inLbl.classList.toggle('placeholder', !st.a); outLbl.classList.toggle('placeholder', !st.b);
      var n = st.a && st.b ? diffDays(st.a, st.b) : 0;
      nightsLbl.textContent = msg ? msg : (n ? n + ' nights · ' + shortDate(st.a) + ' – ' + shortDate(st.b) : (st.a ? 'Now choose your check-out date' : 'Select a check-in date'));
      nightsLbl.style.color = msg ? 'var(--ember-600)' : '';
      if (n) dateErr.hidden = true;
      // summary
      $('[data-sum-img]').src = 'img/' + c.img + '.jpg';
      $('[data-sum-name]').textContent = c.name;
      $('[data-sum-meta]').textContent = 'Sleeps ' + c.sleeps + ' · ' + c.beds + (c.beds === 1 ? ' bedroom' : ' bedrooms') + ' · ' + money(c.nightly) + '/night';
      $('[data-sum-tag]').innerHTML = c.lakeside ? icon(ICON_WAVE) + ' Lakeside' : icon(ICON_TREE) + ' Wooded';
      $('[data-sum-dates]').textContent = n ? shortDate(st.a) + ' – ' + shortDate(st.b) + ' (' + n + ' nights)' : 'Not selected';
      $('[data-sum-guests]').textContent = guests + ' guest' + (guests === 1 ? '' : 's') + (st.pets ? ', ' + st.pets + ' dog' + (st.pets > 1 ? 's' : '') : '');
      var est = estimate(c, n, st.pets, st.rental);
      $('[data-sum-lodging-label]').textContent = n ? (n >= 7 ? 'Lodging (' + n + ' nights)' : money(c.nightly) + ' × ' + n + ' nights') : 'Lodging';
      $('[data-sum-lodging]').textContent = n ? money(est.full) : '—';
      $('[data-row-discount]').hidden = !(n && est.discount > 0);
      $('[data-sum-discount]').textContent = '−' + money(est.discount);
      $('[data-row-pets]').hidden = !(n && est.petFee);
      $('[data-sum-pets]').textContent = money(est.petFee);
      $('[data-row-rental]').hidden = !st.rental;
      $('[data-sum-rental]').textContent = money(st.rental);
      $('[data-sum-clean]').textContent = money(est.cleaning);
      $('[data-sum-tax]').textContent = n ? money(est.tax) : '—';
      var newTotal = n ? money(est.total) : '—';
      if (totalEl.textContent !== newTotal) { totalEl.textContent = newTotal; if (!reduceMotion && n) { totalEl.classList.remove('bump'); void totalEl.offsetWidth; totalEl.classList.add('bump'); } }
      st.est = est; st.n = n;
      var mt = $('[data-mt-total]'); if (mt) { mt.textContent = n ? money(est.total) : 'Choose dates'; $('[data-mt-label]').textContent = n ? c.name + ' \u00b7 ' + n + ' nights' : 'Estimated total'; }
    }
    function findRadio(id) { return radios.filter(function (r) { return r.value === id; })[0]; }
    $$('[data-stepper]').forEach(function (s) { s._sync(); });
    render();

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var datesOk = !!(st.a && st.b);
      dateErr.hidden = datesOk;
      var fieldsOk = validateForm(form);
      if (!datesOk) { trigger.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' }); openPicker(true); return; }
      if (!fieldsOk) return;
      var first = $('#b-first').value.trim();
      var ref = 'LH-' + (st.a.getFullYear() % 100) + String(Math.floor(1000 + Math.random() * 9000));
      $('[data-succ-name]').textContent = first;
      $('[data-succ-ref]').textContent = ref;
      $('[data-succ-recap]').innerHTML =
        '<div><span>Cabin</span><b>' + st.cabin.name + '</b></div>' +
        '<div><span>Check in</span><b>' + longDate(st.a) + '</b></div>' +
        '<div><span>Check out</span><b>' + longDate(st.b) + '</b></div>' +
        '<div><span>Guests</span><b>' + (st.adults + st.kids) + (st.pets ? ' + ' + st.pets + ' dog' + (st.pets > 1 ? 's' : '') : '') + '</b></div>' +
        '<div><span>Estimated total</span><b>' + money(st.est.total) + '</b></div>';
      book.hidden = true; var mtb = $('[data-mobile-total]'); if (mtb) mtb.hidden = true;
      var sw = $('[data-book-success]'); sw.classList.add('is-visible');
      window.scrollTo({ top: sw.getBoundingClientRect().top + window.scrollY - 120, behavior: reduceMotion ? 'auto' : 'smooth' });
      sw.focus({ preventScroll: true });
    });
  }
})();
