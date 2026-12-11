import {gateRecord} from './reference-gate.mjs';
const sourceRecords=[
  {
    "brand": "Samsung",
    "category": "washer",
    "code": "4E",
    "issue": "fill",
    "source": "https://www.samsung.com/africa_en/support/home-appliances/check-out-the-information-codes-on-my-washing-machine/",
    "scope": [
      "Samsung regional washer support; verify exact display and model.",
      "Assistance Samsung régionale lave-linge ; vérifier modèle et affichage.",
      "دعم سامسونج الإقليمي للغسالات؛ تحقق من الطراز والرمز.",
      "Soporte regional Samsung de lavadoras; confirma modelo y pantalla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-washer-4e"
  },
  {
    "brand": "Samsung",
    "category": "washer",
    "code": "4C",
    "issue": "fill",
    "source": "https://www.samsung.com/africa_en/support/home-appliances/check-out-the-information-codes-on-my-washing-machine/",
    "scope": [
      "Samsung regional washer support; verify exact display and model.",
      "Assistance Samsung régionale lave-linge ; vérifier modèle et affichage.",
      "دعم سامسونج الإقليمي للغسالات؛ تحقق من الطراز والرمز.",
      "Soporte regional Samsung de lavadoras; confirma modelo y pantalla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-washer-4c"
  },
  {
    "brand": "Samsung",
    "category": "washer",
    "code": "5E",
    "issue": "drain",
    "source": "https://www.samsung.com/africa_en/support/home-appliances/check-out-the-information-codes-on-my-washing-machine/",
    "scope": [
      "Samsung regional washer support; verify exact display and model.",
      "Assistance Samsung régionale lave-linge ; vérifier modèle et affichage.",
      "دعم سامسونج الإقليمي للغسالات؛ تحقق من الطراز والرمز.",
      "Soporte regional Samsung de lavadoras; confirma modelo y pantalla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-washer-5e"
  },
  {
    "brand": "Samsung",
    "category": "washer",
    "code": "5C",
    "issue": "drain",
    "source": "https://www.samsung.com/africa_en/support/home-appliances/check-out-the-information-codes-on-my-washing-machine/",
    "scope": [
      "Samsung regional washer support; verify exact display and model.",
      "Assistance Samsung régionale lave-linge ; vérifier modèle et affichage.",
      "دعم سامسونج الإقليمي للغسالات؛ تحقق من الطراز والرمز.",
      "Soporte regional Samsung de lavadoras; confirma modelo y pantalla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-washer-5c"
  },
  {
    "brand": "Samsung",
    "category": "washer",
    "code": "UE",
    "issue": "balance",
    "source": "https://www.samsung.com/africa_en/support/home-appliances/check-out-the-information-codes-on-my-washing-machine/",
    "scope": [
      "Samsung regional washer support; verify exact display and model.",
      "Assistance Samsung régionale lave-linge ; vérifier modèle et affichage.",
      "دعم سامسونج الإقليمي للغسالات؛ تحقق من الطراز والرمز.",
      "Soporte regional Samsung de lavadoras; confirma modelo y pantalla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-washer-ue"
  },
  {
    "brand": "Samsung",
    "category": "washer",
    "code": "dE",
    "issue": "door",
    "source": "https://www.samsung.com/africa_en/support/home-appliances/check-out-the-information-codes-on-my-washing-machine/",
    "scope": [
      "Samsung regional washer support; verify exact display and model.",
      "Assistance Samsung régionale lave-linge ; vérifier modèle et affichage.",
      "دعم سامسونج الإقليمي للغسالات؛ تحقق من الطراز والرمز.",
      "Soporte regional Samsung de lavadoras; confirma modelo y pantalla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-washer-de"
  },
  {
    "brand": "Samsung",
    "category": "washer",
    "code": "dC",
    "issue": "door",
    "source": "https://www.samsung.com/africa_en/support/home-appliances/check-out-the-information-codes-on-my-washing-machine/",
    "scope": [
      "Samsung regional washer support; verify exact display and model.",
      "Assistance Samsung régionale lave-linge ; vérifier modèle et affichage.",
      "دعم سامسونج الإقليمي للغسالات؛ تحقق من الطراز والرمز.",
      "Soporte regional Samsung de lavadoras; confirma modelo y pantalla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-washer-dc"
  },
  {
    "brand": "Samsung",
    "category": "washer",
    "code": "LE",
    "issue": "drainSetup",
    "source": "https://www.samsung.com/africa_en/support/home-appliances/check-out-the-information-codes-on-my-washing-machine/",
    "scope": [
      "Samsung regional washer support; verify exact display and model.",
      "Assistance Samsung régionale lave-linge ; vérifier modèle et affichage.",
      "دعم سامسونج الإقليمي للغسالات؛ تحقق من الطراز والرمز.",
      "Soporte regional Samsung de lavadoras; confirma modelo y pantalla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-washer-le"
  },
  {
    "brand": "Samsung",
    "category": "washer",
    "code": "OE",
    "issue": "overflow",
    "source": "https://www.samsung.com/africa_en/support/home-appliances/check-out-the-information-codes-on-my-washing-machine/",
    "scope": [
      "Samsung regional washer support; verify exact display and model.",
      "Assistance Samsung régionale lave-linge ; vérifier modèle et affichage.",
      "دعم سامسونج الإقليمي للغسالات؛ تحقق من الطراز والرمز.",
      "Soporte regional Samsung de lavadoras; confirma modelo y pantalla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-washer-oe"
  },
  {
    "brand": "Samsung",
    "category": "washer",
    "code": "HE",
    "issue": "heat",
    "source": "https://www.samsung.com/africa_en/support/home-appliances/check-out-the-information-codes-on-my-washing-machine/",
    "scope": [
      "Samsung regional washer support; verify exact display and model.",
      "Assistance Samsung régionale lave-linge ; vérifier modèle et affichage.",
      "دعم سامسونج الإقليمي للغسالات؛ تحقق من الطراز والرمز.",
      "Soporte regional Samsung de lavadoras; confirma modelo y pantalla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-washer-he"
  },
  {
    "brand": "LG",
    "category": "washer",
    "code": "OE",
    "issue": "drain",
    "source": "https://www.lg.com/us/support/help-library/lg-top-load-washer-error-code-list--20154403824105",
    "scope": [
      "LG top-load washer error list; other models may use different codes.",
      "Liste LG lave-linge à chargement supérieur ; autres modèles possibles.",
      "قائمة غسالات إل جي ذات التحميل العلوي؛ قد تختلف الطرازات الأخرى.",
      "Lista LG de carga superior; otros modelos pueden variar."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-washer-oe"
  },
  {
    "brand": "LG",
    "category": "washer",
    "code": "IE",
    "issue": "fill",
    "source": "https://www.lg.com/us/support/help-library/lg-top-load-washer-error-code-list--20154403824105",
    "scope": [
      "LG top-load washer error list; other models may use different codes.",
      "Liste LG lave-linge à chargement supérieur ; autres modèles possibles.",
      "قائمة غسالات إل جي ذات التحميل العلوي؛ قد تختلف الطرازات الأخرى.",
      "Lista LG de carga superior; otros modelos pueden variar."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-washer-ie"
  },
  {
    "brand": "LG",
    "category": "washer",
    "code": "UE",
    "issue": "balance",
    "source": "https://www.lg.com/us/support/help-library/lg-top-load-washer-error-code-list--20154403824105",
    "scope": [
      "LG top-load washer error list; other models may use different codes.",
      "Liste LG lave-linge à chargement supérieur ; autres modèles possibles.",
      "قائمة غسالات إل جي ذات التحميل العلوي؛ قد تختلف الطرازات الأخرى.",
      "Lista LG de carga superior; otros modelos pueden variar."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-washer-ue"
  },
  {
    "brand": "LG",
    "category": "washer",
    "code": "LE",
    "issue": "motor",
    "source": "https://www.lg.com/us/support/help-library/lg-top-load-washer-error-code-list--20154403824105",
    "scope": [
      "LG top-load washer error list; other models may use different codes.",
      "Liste LG lave-linge à chargement supérieur ; autres modèles possibles.",
      "قائمة غسالات إل جي ذات التحميل العلوي؛ قد تختلف الطرازات الأخرى.",
      "Lista LG de carga superior; otros modelos pueden variar."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-washer-le"
  },
  {
    "brand": "LG",
    "category": "washer",
    "code": "FE",
    "issue": "overflow",
    "source": "https://www.lg.com/us/support/help-library/lg-top-load-washer-error-code-list--20154403824105",
    "scope": [
      "LG top-load washer error list; other models may use different codes.",
      "Liste LG lave-linge à chargement supérieur ; autres modèles possibles.",
      "قائمة غسالات إل جي ذات التحميل العلوي؛ قد تختلف الطرازات الأخرى.",
      "Lista LG de carga superior; otros modelos pueden variar."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-washer-fe"
  },
  {
    "brand": "LG",
    "category": "washer",
    "code": "PE",
    "issue": "pressure",
    "source": "https://www.lg.com/us/support/help-library/lg-top-load-washer-error-code-list--20154403824105",
    "scope": [
      "LG top-load washer error list; other models may use different codes.",
      "Liste LG lave-linge à chargement supérieur ; autres modèles possibles.",
      "قائمة غسالات إل جي ذات التحميل العلوي؛ قد تختلف الطرازات الأخرى.",
      "Lista LG de carga superior; otros modelos pueden variar."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-washer-pe"
  },
  {
    "brand": "LG",
    "category": "washer",
    "code": "dE",
    "issue": "door",
    "source": "https://www.lg.com/us/support/help-library/lg-top-load-washer-error-code-list--20154403824105",
    "scope": [
      "LG top-load washer error list; other models may use different codes.",
      "Liste LG lave-linge à chargement supérieur ; autres modèles possibles.",
      "قائمة غسالات إل جي ذات التحميل العلوي؛ قد تختلف الطرازات الأخرى.",
      "Lista LG de carga superior; otros modelos pueden variar."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-washer-de"
  },
  {
    "brand": "LG",
    "category": "washer",
    "code": "tE",
    "issue": "sensor",
    "source": "https://www.lg.com/us/support/help-library/lg-top-load-washer-error-code-list--20154403824105",
    "scope": [
      "LG top-load washer error list; other models may use different codes.",
      "Liste LG lave-linge à chargement supérieur ; autres modèles possibles.",
      "قائمة غسالات إل جي ذات التحميل العلوي؛ قد تختلف الطرازات الأخرى.",
      "Lista LG de carga superior; otros modelos pueden variar."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-washer-te"
  },
  {
    "brand": "LG",
    "category": "dryer",
    "code": "d90",
    "issue": "airflow",
    "source": "https://www.lg.com/us/support/help-library/lg-dryer-error-codes-CT10000011-20152310891742",
    "scope": [
      "LG vented dryer models covered by the cited guide.",
      "Modèles LG à évacuation couverts par le guide.",
      "مجففات إل جي ذات العادم المشمولة بالدليل.",
      "Secadoras LG con ventilación incluidas en la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-dryer-d90"
  },
  {
    "brand": "LG",
    "category": "dryer",
    "code": "d95",
    "issue": "airflow",
    "source": "https://www.lg.com/us/support/help-library/lg-dryer-error-codes-CT10000011-20152310891742",
    "scope": [
      "LG vented dryer models covered by the cited guide.",
      "Modèles LG à évacuation couverts par le guide.",
      "مجففات إل جي ذات العادم المشمولة بالدليل.",
      "Secadoras LG con ventilación incluidas en la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-dryer-d95"
  },
  {
    "brand": "LG",
    "category": "dryer",
    "code": "d80",
    "issue": "airflow",
    "source": "https://www.lg.com/us/support/help-library/lg-dryer-error-codes-CT10000011-20152310891742",
    "scope": [
      "LG vented dryer models covered by the cited guide.",
      "Modèles LG à évacuation couverts par le guide.",
      "مجففات إل جي ذات العادم المشمولة بالدليل.",
      "Secadoras LG con ventilación incluidas en la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-dryer-d80"
  },
  {
    "brand": "Samsung",
    "category": "fridge",
    "code": "22E",
    "issue": "fridgeFan",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10007315/",
    "scope": [
      "Samsung refrigerator support, US models covered by the cited guide.",
      "Assistance Samsung réfrigérateurs, modèles américains du guide.",
      "دعم ثلاجات سامسونج، الطرازات الأمريكية في الدليل.",
      "Soporte Samsung frigoríficos, modelos estadounidenses de la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-fridge-22e"
  },
  {
    "brand": "Samsung",
    "category": "fridge",
    "code": "22C",
    "issue": "fridgeFan",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10007315/",
    "scope": [
      "Samsung refrigerator support, US models covered by the cited guide.",
      "Assistance Samsung réfrigérateurs, modèles américains du guide.",
      "دعم ثلاجات سامسونج، الطرازات الأمريكية في الدليل.",
      "Soporte Samsung frigoríficos, modelos estadounidenses de la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-fridge-22c"
  },
  {
    "brand": "Samsung",
    "category": "fridge",
    "code": "21E",
    "issue": "freezerFan",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10007315/",
    "scope": [
      "Samsung refrigerator support, US models covered by the cited guide.",
      "Assistance Samsung réfrigérateurs, modèles américains du guide.",
      "دعم ثلاجات سامسونج، الطرازات الأمريكية في الدليل.",
      "Soporte Samsung frigoríficos, modelos estadounidenses de la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-fridge-21e"
  },
  {
    "brand": "Samsung",
    "category": "fridge",
    "code": "5E",
    "issue": "defrostSensor",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10007315/",
    "scope": [
      "Samsung refrigerator support, US models covered by the cited guide.",
      "Assistance Samsung réfrigérateurs, modèles américains du guide.",
      "دعم ثلاجات سامسونج، الطرازات الأمريكية في الدليل.",
      "Soporte Samsung frigoríficos, modelos estadounidenses de la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-fridge-5e"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E09",
    "issue": "heatPump",
    "source": "https://www.bosch-home.com/us/owner-support/dishwashers/error-codes",
    "scope": [
      "Bosch US dishwashers covered by the cited error guide.",
      "Lave-vaisselle Bosch américains couverts par le guide.",
      "غسالات صحون بوش الأمريكية المشمولة بالدليل.",
      "Lavavajillas Bosch estadounidenses de la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e09"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E15",
    "issue": "leak",
    "source": "https://www.bosch-home.com/us/owner-support/dishwashers/error-codes",
    "scope": [
      "Bosch US dishwashers covered by the cited error guide.",
      "Lave-vaisselle Bosch américains couverts par le guide.",
      "غسالات صحون بوش الأمريكية المشمولة بالدليل.",
      "Lavavajillas Bosch estadounidenses de la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e15"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E18",
    "issue": "fill",
    "source": "https://www.bosch-home.com/us/owner-support/dishwashers/error-codes",
    "scope": [
      "Bosch US dishwashers covered by the cited error guide.",
      "Lave-vaisselle Bosch américains couverts par le guide.",
      "غسالات صحون بوش الأمريكية المشمولة بالدليل.",
      "Lavavajillas Bosch estadounidenses de la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e18"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E22",
    "issue": "filter",
    "source": "https://www.bosch-home.com/us/owner-support/dishwashers/error-codes",
    "scope": [
      "Bosch US dishwashers covered by the cited error guide.",
      "Lave-vaisselle Bosch américains couverts par le guide.",
      "غسالات صحون بوش الأمريكية المشمولة بالدليل.",
      "Lavavajillas Bosch estadounidenses de la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e22"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E24",
    "issue": "drain",
    "source": "https://www.bosch-home.com/us/owner-support/dishwashers/error-codes",
    "scope": [
      "Bosch US dishwashers covered by the cited error guide.",
      "Lave-vaisselle Bosch américains couverts par le guide.",
      "غسالات صحون بوش الأمريكية المشمولة بالدليل.",
      "Lavavajillas Bosch estadounidenses de la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e24"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E25",
    "issue": "drain",
    "source": "https://www.bosch-home.com/us/owner-support/dishwashers/error-codes",
    "scope": [
      "Bosch US dishwashers covered by the cited error guide.",
      "Lave-vaisselle Bosch américains couverts par le guide.",
      "غسالات صحون بوش الأمريكية المشمولة بالدليل.",
      "Lavavajillas Bosch estadounidenses de la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e25"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E19",
    "issue": "dispenserCircuit",
    "source": "https://www.bosch-home.com/us/owner-support/dishwashers/error-codes",
    "scope": [
      "Bosch US dishwashers covered by the cited error guide.",
      "Lave-vaisselle Bosch américains couverts par le guide.",
      "غسالات صحون بوش الأمريكية المشمولة بالدليل.",
      "Lavavajillas Bosch estadounidenses de la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e19"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E27",
    "issue": "voltageLow",
    "source": "https://www.bosch-home.com/us/owner-support/dishwashers/error-codes",
    "scope": [
      "Bosch US dishwashers covered by the cited error guide.",
      "Lave-vaisselle Bosch américains couverts par le guide.",
      "غسالات صحون بوش الأمريكية المشمولة بالدليل.",
      "Lavavajillas Bosch estadounidenses de la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e27"
  },
  {
    "brand": "Whirlpool",
    "category": "washer",
    "code": "F21",
    "issue": "drain",
    "source": "https://producthelp.whirlpool.com/Laundry/Washers/Front_Load_Washers/Error_Codes/%22F%22_Error_Codes/F21_-_Front_Load_Washer",
    "scope": [
      "Whirlpool front-load washer family; verify model manual.",
      "Famille Whirlpool à chargement frontal ; vérifier la notice.",
      "غسالات ويرلبول ذات التحميل الأمامي؛ راجع الدليل.",
      "Familia Whirlpool de carga frontal; consulta el manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "whirlpool-washer-f21"
  },
  {
    "brand": "Whirlpool",
    "category": "washer",
    "code": "F20",
    "issue": "fill",
    "source": "https://producthelp.whirlpool.com/Laundry/Washers/Front_Load_Washers/Error_Codes/%22F%22_Error_Codes/F20_-_Front_Load_Washer",
    "scope": [
      "Whirlpool front-load washer family; verify model manual.",
      "Famille Whirlpool à chargement frontal ; vérifier la notice.",
      "غسالات ويرلبول ذات التحميل الأمامي؛ راجع الدليل.",
      "Familia Whirlpool de carga frontal; consulta el manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "whirlpool-washer-f20"
  },
  {
    "brand": "Whirlpool",
    "category": "washer",
    "code": "F5 E2",
    "issue": "door",
    "source": "https://producthelp.whirlpool.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Front_Load_Washers",
    "scope": [
      "Whirlpool front-load washer family; verify model manual.",
      "Famille Whirlpool à chargement frontal ; vérifier la notice.",
      "غسالات ويرلبول ذات التحميل الأمامي؛ راجع الدليل.",
      "Familia Whirlpool de carga frontal; consulta el manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "whirlpool-washer-f5-e2"
  },
  {
    "brand": "Whirlpool",
    "category": "washer",
    "code": "F8 E1",
    "issue": "fill",
    "source": "https://producthelp.whirlpool.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Front_Load_Washers",
    "scope": [
      "Whirlpool front-load washer family; verify model manual.",
      "Famille Whirlpool à chargement frontal ; vérifier la notice.",
      "غسالات ويرلبول ذات التحميل الأمامي؛ راجع الدليل.",
      "Familia Whirlpool de carga frontal; consulta el manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "whirlpool-washer-f8-e1"
  },
  {
    "brand": "Whirlpool",
    "category": "washer",
    "code": "F9 E1",
    "issue": "drain",
    "source": "https://producthelp.whirlpool.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Front_Load_Washers",
    "scope": [
      "Whirlpool front-load washer family; verify model manual.",
      "Famille Whirlpool à chargement frontal ; vérifier la notice.",
      "غسالات ويرلبول ذات التحميل الأمامي؛ راجع الدليل.",
      "Familia Whirlpool de carga frontal; consulta el manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "whirlpool-washer-f9-e1"
  },
  {
    "brand": "Whirlpool",
    "category": "washer",
    "code": "F0 E5",
    "issue": "balance",
    "source": "https://producthelp.whirlpool.com/Laundry/Washers/Front_Load_Washers/Error_Codes/%2522F%2522_Error_Codes/F0_E5_-_Front_Load_Washer",
    "scope": [
      "Whirlpool front-load washer family; verify model manual.",
      "Famille Whirlpool à chargement frontal ; vérifier la notice.",
      "غسالات ويرلبول ذات التحميل الأمامي؛ راجع الدليل.",
      "Familia Whirlpool de carga frontal; consulta el manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "whirlpool-washer-f0-e5"
  },
  {
    "brand": "Beko",
    "category": "dishwasher",
    "code": "E01",
    "issue": "leak",
    "source": "https://www.beko.com/content/dam/czechia-cz-aem/czechia-cz-aemProductCatalog/product-documents/7657303935-BDFS26121XQ/en-US-7657303935-202212142207236-User-Manual---File-Longen-US.pdf#page=38",
    "scope": [
      "Beko BDFS26121XQ dishwasher manual, p.38; E:01/E:02 display.",
      "Notice Beko BDFS26121XQ, p.38 ; affichage E:01/E:02.",
      "دليل غسالة صحون Beko BDFS26121XQ، ص38؛ عرض E:01/E:02.",
      "Manual Beko BDFS26121XQ, p.38; pantalla E:01/E:02."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "beko-dishwasher-e01"
  },
  {
    "brand": "Electrolux",
    "category": "washer",
    "code": "E10",
    "issue": "fillDrain",
    "source": "https://support.electrolux.co.uk/support-articles/article/washing-machine-displays-error-code-e10-e11-c1-or-emits-1-beep-1-flash?locale=en-GB",
    "scope": [
      "Electrolux UK washer support; verify exact model.",
      "Assistance Electrolux Royaume-Uni ; vérifier le modèle.",
      "دعم غسالات إلكترولوكس البريطاني؛ تحقق من الطراز.",
      "Soporte Electrolux Reino Unido; confirma modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "electrolux-washer-e10"
  },
  {
    "brand": "Electrolux",
    "category": "washer",
    "code": "E20",
    "issue": "drain",
    "source": "https://support.electrolux.co.uk/support-articles/article/electrolux-washing-machine-displays-an-error-code-causes-and-solutions",
    "scope": [
      "Electrolux UK washer support; verify exact model.",
      "Assistance Electrolux Royaume-Uni ; vérifier le modèle.",
      "دعم غسالات إلكترولوكس البريطاني؛ تحقق من الطراز.",
      "Soporte Electrolux Reino Unido; confirma modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "electrolux-washer-e20"
  },
  {
    "brand": "Electrolux",
    "category": "washer",
    "code": "E40",
    "issue": "door",
    "source": "https://support.electrolux.co.uk/support-articles/article/electrolux-washing-machine-displays-an-error-code-causes-and-solutions",
    "scope": [
      "Electrolux UK washer support; verify exact model.",
      "Assistance Electrolux Royaume-Uni ; vérifier le modèle.",
      "دعم غسالات إلكترولوكس البريطاني؛ تحقق من الطراز.",
      "Soporte Electrolux Reino Unido; confirma modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "electrolux-washer-e40"
  },
  {
    "brand": "Electrolux",
    "category": "washer",
    "code": "E50",
    "issue": "motor",
    "source": "https://support.electrolux.co.uk/support-articles/article/electrolux-washing-machine-displays-an-error-code-causes-and-solutions",
    "scope": [
      "Electrolux UK washer support; verify exact model.",
      "Assistance Electrolux Royaume-Uni ; vérifier le modèle.",
      "دعم غسالات إلكترولوكس البريطاني؛ تحقق من الطراز.",
      "Soporte Electrolux Reino Unido; confirma modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "electrolux-washer-e50"
  },
  {
    "brand": "Electrolux",
    "category": "washer",
    "code": "E60",
    "issue": "heat",
    "source": "https://support.electrolux.co.uk/support-articles/article/electrolux-washing-machine-displays-an-error-code-causes-and-solutions",
    "scope": [
      "Electrolux UK washer support; verify exact model.",
      "Assistance Electrolux Royaume-Uni ; vérifier le modèle.",
      "دعم غسالات إلكترولوكس البريطاني؛ تحقق من الطراز.",
      "Soporte Electrolux Reino Unido; confirma modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "electrolux-washer-e60"
  },
  {
    "brand": "Electrolux",
    "category": "dishwasher",
    "code": "i10",
    "issue": "fill",
    "source": "https://support.electrolux.co.uk/support-articles/article/dishwasher-displays-error-code-i10-i11-al5-c1-beeps-once-or-the-warning-light-flashes-once?locale=en-GB",
    "scope": [
      "Electrolux UK dishwasher support; verify exact model.",
      "Assistance Electrolux lave-vaisselle Royaume-Uni ; vérifier le modèle.",
      "دعم غسالات صحون إلكترولوكس البريطاني؛ تحقق من الطراز.",
      "Soporte Electrolux lavavajillas Reino Unido; confirma modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "electrolux-dishwasher-i10"
  },
  {
    "brand": "Electrolux",
    "category": "dishwasher",
    "code": "i20",
    "issue": "drain",
    "source": "https://support.electrolux.co.uk/support-articles/article/dishwasher-displays-error-code-i20-c2-f2-or-al6-or-beeps-twice-not-draining?locale=en-GB",
    "scope": [
      "Electrolux UK dishwasher support; verify exact model.",
      "Assistance Electrolux lave-vaisselle Royaume-Uni ; vérifier le modèle.",
      "دعم غسالات صحون إلكترولوكس البريطاني؛ تحقق من الطراز.",
      "Soporte Electrolux lavavajillas Reino Unido; confirma modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "electrolux-dishwasher-i20"
  },
  {
    "brand": "Electrolux",
    "category": "dishwasher",
    "code": "i30",
    "issue": "leak",
    "source": "https://support.electrolux.co.uk/support-articles/article/dishwasher-displays-error-code-i30?locale=en-GB",
    "scope": [
      "Electrolux UK dishwasher support; verify exact model.",
      "Assistance Electrolux lave-vaisselle Royaume-Uni ; vérifier le modèle.",
      "دعم غسالات صحون إلكترولوكس البريطاني؛ تحقق من الطراز.",
      "Soporte Electrolux lavavajillas Reino Unido; confirma modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "electrolux-dishwasher-i30"
  },
  {
    "brand": "GE",
    "category": "oven",
    "code": "F2",
    "issue": "overheat",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16238",
    "scope": [
      "GE range and wall oven fault guide; code varies by model.",
      "Guide GE cuisinières et fours encastrables ; selon modèle.",
      "دليل أفران ومواقد GE؛ يختلف الرمز حسب الطراز.",
      "Guía GE de cocinas y hornos empotrados; según modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-oven-f2"
  },
  {
    "brand": "GE",
    "category": "oven",
    "code": "F3",
    "issue": "sensor",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16238",
    "scope": [
      "GE range and wall oven fault guide; code varies by model.",
      "Guide GE cuisinières et fours encastrables ; selon modèle.",
      "دليل أفران ومواقد GE؛ يختلف الرمز حسب الطراز.",
      "Guía GE de cocinas y hornos empotrados; según modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-oven-f3"
  },
  {
    "brand": "GE",
    "category": "oven",
    "code": "F9",
    "issue": "door",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16238",
    "scope": [
      "GE range and wall oven fault guide; code varies by model.",
      "Guide GE cuisinières et fours encastrables ; selon modèle.",
      "دليل أفران ومواقد GE؛ يختلف الرمز حسب الطراز.",
      "Guía GE de cocinas y hornos empotrados; según modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-oven-f9"
  },
  {
    "brand": "Maytag",
    "category": "washer",
    "code": "F8 E1",
    "issue": "fill",
    "source": "https://producthelp.maytag.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Front_Load_Washers",
    "scope": [
      "Maytag front-load washer family; verify model manual.",
      "Famille Maytag à chargement frontal ; vérifier la notice.",
      "غسالات ميتاغ ذات التحميل الأمامي؛ راجع الدليل.",
      "Familia Maytag de carga frontal; consulta el manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-washer-f8-e1"
  },
  {
    "brand": "Maytag",
    "category": "washer",
    "code": "F9 E1",
    "issue": "drain",
    "source": "https://producthelp.maytag.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Front_Load_Washers",
    "scope": [
      "Maytag front-load washer family; verify model manual.",
      "Famille Maytag à chargement frontal ; vérifier la notice.",
      "غسالات ميتاغ ذات التحميل الأمامي؛ راجع الدليل.",
      "Familia Maytag de carga frontal; consulta el manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-washer-f9-e1"
  },
  {
    "brand": "Maytag",
    "category": "washer",
    "code": "F5 E2",
    "issue": "door",
    "source": "https://producthelp.maytag.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Front_Load_Washers",
    "scope": [
      "Maytag front-load washer family; verify model manual.",
      "Famille Maytag à chargement frontal ; vérifier la notice.",
      "غسالات ميتاغ ذات التحميل الأمامي؛ راجع الدليل.",
      "Familia Maytag de carga frontal; consulta el manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-washer-f5-e2"
  },
  {
    "brand": "Maytag",
    "category": "washer",
    "code": "F0 E5",
    "issue": "balance",
    "source": "https://producthelp.maytag.com/Laundry/Washers/Front_Load_Washers/Error_Codes/%22F%22_Error_Codes/F0_E5_-_Front_Load_Washer",
    "scope": [
      "Maytag front-load washer family; verify model manual.",
      "Famille Maytag à chargement frontal ; vérifier la notice.",
      "غسالات ميتاغ ذات التحميل الأمامي؛ راجع الدليل.",
      "Familia Maytag de carga frontal; consulta el manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-washer-f0-e5"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "U4",
    "issue": "communication",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1",
    "scope": [
      "Daikin SM-TS3 RA, SkyAir and VRV matrix; applicability varies by system. Technician reference.",
      "Tableau Daikin SM-TS3 RA, SkyAir et VRV ; selon système. Référence technicien.",
      "جدول دايكن SM-TS3 لأنظمة RA وSkyAir وVRV؛ يختلف حسب النظام. مرجع فني.",
      "Matriz Daikin SM-TS3 RA, SkyAir y VRV; depende del sistema. Referencia técnica."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-u4"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "E3",
    "issue": "pressureHigh",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1",
    "scope": [
      "Daikin SM-TS3 RA, SkyAir and VRV matrix; applicability varies by system. Technician reference.",
      "Tableau Daikin SM-TS3 RA, SkyAir et VRV ; selon système. Référence technicien.",
      "جدول دايكن SM-TS3 لأنظمة RA وSkyAir وVRV؛ يختلف حسب النظام. مرجع فني.",
      "Matriz Daikin SM-TS3 RA, SkyAir y VRV; depende del sistema. Referencia técnica."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-e3"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "E4",
    "issue": "pressureLow",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1",
    "scope": [
      "Daikin SM-TS3 RA, SkyAir and VRV matrix; applicability varies by system. Technician reference.",
      "Tableau Daikin SM-TS3 RA, SkyAir et VRV ; selon système. Référence technicien.",
      "جدول دايكن SM-TS3 لأنظمة RA وSkyAir وVRV؛ يختلف حسب النظام. مرجع فني.",
      "Matriz Daikin SM-TS3 RA, SkyAir y VRV; depende del sistema. Referencia técnica."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-e4"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "E5",
    "issue": "compressor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1",
    "scope": [
      "Daikin SM-TS3 RA, SkyAir and VRV matrix; applicability varies by system. Technician reference.",
      "Tableau Daikin SM-TS3 RA, SkyAir et VRV ; selon système. Référence technicien.",
      "جدول دايكن SM-TS3 لأنظمة RA وSkyAir وVRV؛ يختلف حسب النظام. مرجع فني.",
      "Matriz Daikin SM-TS3 RA, SkyAir y VRV; depende del sistema. Referencia técnica."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-e5"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "E7",
    "issue": "fan",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1",
    "scope": [
      "Daikin SM-TS3 RA, SkyAir and VRV matrix; applicability varies by system. Technician reference.",
      "Tableau Daikin SM-TS3 RA, SkyAir et VRV ; selon système. Référence technicien.",
      "جدول دايكن SM-TS3 لأنظمة RA وSkyAir وVRV؛ يختلف حسب النظام. مرجع فني.",
      "Matriz Daikin SM-TS3 RA, SkyAir y VRV; depende del sistema. Referencia técnica."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-e7"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "F3",
    "issue": "dischargeTemp",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1",
    "scope": [
      "Daikin SM-TS3 RA, SkyAir and VRV matrix; applicability varies by system. Technician reference.",
      "Tableau Daikin SM-TS3 RA, SkyAir et VRV ; selon système. Référence technicien.",
      "جدول دايكن SM-TS3 لأنظمة RA وSkyAir وVRV؛ يختلف حسب النظام. مرجع فني.",
      "Matriz Daikin SM-TS3 RA, SkyAir y VRV; depende del sistema. Referencia técnica."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-f3"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "A1",
    "issue": "control",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1",
    "scope": [
      "Daikin SM-TS3 RA, SkyAir and VRV matrix; applicability varies by system. Technician reference.",
      "Tableau Daikin SM-TS3 RA, SkyAir et VRV ; selon système. Référence technicien.",
      "جدول دايكن SM-TS3 لأنظمة RA وSkyAir وVRV؛ يختلف حسب النظام. مرجع فني.",
      "Matriz Daikin SM-TS3 RA, SkyAir y VRV; depende del sistema. Referencia técnica."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-a1"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "A3",
    "issue": "drainLevel",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1",
    "scope": [
      "Daikin SM-TS3 RA, SkyAir and VRV matrix; applicability varies by system. Technician reference.",
      "Tableau Daikin SM-TS3 RA, SkyAir et VRV ; selon système. Référence technicien.",
      "جدول دايكن SM-TS3 لأنظمة RA وSkyAir وVRV؛ يختلف حسب النظام. مرجع فني.",
      "Matriz Daikin SM-TS3 RA, SkyAir y VRV; depende del sistema. Referencia técnica."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-a3"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "A5",
    "issue": "temperature",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1",
    "scope": [
      "Daikin SM-TS3 RA, SkyAir and VRV matrix; applicability varies by system. Technician reference.",
      "Tableau Daikin SM-TS3 RA, SkyAir et VRV ; selon système. Référence technicien.",
      "جدول دايكن SM-TS3 لأنظمة RA وSkyAir وVRV؛ يختلف حسب النظام. مرجع فني.",
      "Matriz Daikin SM-TS3 RA, SkyAir y VRV; depende del sistema. Referencia técnica."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-a5"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "A6",
    "issue": "fan",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1",
    "scope": [
      "Daikin SM-TS3 RA, SkyAir and VRV matrix; applicability varies by system. Technician reference.",
      "Tableau Daikin SM-TS3 RA, SkyAir et VRV ; selon système. Référence technicien.",
      "جدول دايكن SM-TS3 لأنظمة RA وSkyAir وVRV؛ يختلف حسب النظام. مرجع فني.",
      "Matriz Daikin SM-TS3 RA, SkyAir y VRV; depende del sistema. Referencia técnica."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-a6"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "C4",
    "issue": "liquidThermistor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1",
    "scope": [
      "Daikin SM-TS3 RA, SkyAir and VRV matrix; applicability varies by system. Technician reference.",
      "Tableau Daikin SM-TS3 RA, SkyAir et VRV ; selon système. Référence technicien.",
      "جدول دايكن SM-TS3 لأنظمة RA وSkyAir وVRV؛ يختلف حسب النظام. مرجع فني.",
      "Matriz Daikin SM-TS3 RA, SkyAir y VRV; depende del sistema. Referencia técnica."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-c4"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "C9",
    "issue": "airThermistor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1",
    "scope": [
      "Daikin SM-TS3 RA, SkyAir and VRV matrix; applicability varies by system. Technician reference.",
      "Tableau Daikin SM-TS3 RA, SkyAir et VRV ; selon système. Référence technicien.",
      "جدول دايكن SM-TS3 لأنظمة RA وSkyAir وVRV؛ يختلف حسب النظام. مرجع فني.",
      "Matriz Daikin SM-TS3 RA, SkyAir y VRV; depende del sistema. Referencia técnica."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-c9"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "U2",
    "issue": "voltage",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1",
    "scope": [
      "Daikin SM-TS3 RA, SkyAir and VRV matrix; applicability varies by system. Technician reference.",
      "Tableau Daikin SM-TS3 RA, SkyAir et VRV ; selon système. Référence technicien.",
      "جدول دايكن SM-TS3 لأنظمة RA وSkyAir وVRV؛ يختلف حسب النظام. مرجع فني.",
      "Matriz Daikin SM-TS3 RA, SkyAir y VRV; depende del sistema. Referencia técnica."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-u2"
  },
  {
    "brand": "Carrier",
    "category": "ac",
    "code": "E1",
    "issue": "communication",
    "source": "https://www.carrier.com/commercial/en/ae/media/ClassiCool%20%2060-72-84-90%20R410A%20-%20IOM_tcm478-51422.pdf#page=54",
    "scope": [
      "Carrier ClassiCool 60/72/84/90 R410A ducted systems, self-diagnostic table p.52–53; not universal.",
      "Carrier ClassiCool 60/72/84/90 R410A gainable, tableau p.52–53 ; non universel.",
      "أنظمة Carrier ClassiCool 60/72/84/90 R410A، جدول ص52–53؛ ليس عاماً.",
      "Carrier ClassiCool 60/72/84/90 R410A por conductos, tabla p.52–53; no universal."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "carrier-ac-e1"
  },
  {
    "brand": "Samsung",
    "category": "washer",
    "code": "Ub",
    "issue": "balance",
    "source": "https://www.samsung.com/africa_en/support/home-appliances/check-out-the-information-codes-on-my-washing-machine/",
    "scope": [
      "Samsung regional washer support; verify exact display and model.",
      "Assistance Samsung régionale lave-linge ; vérifier modèle et affichage.",
      "دعم سامسونج الإقليمي للغسالات؛ تحقق من الطراز والرمز.",
      "Soporte regional Samsung de lavadoras; confirma modelo y pantalla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-washer-ub"
  },
  {
    "brand": "Samsung",
    "category": "washer",
    "code": "OC",
    "issue": "overflow",
    "source": "https://www.samsung.com/africa_en/support/home-appliances/check-out-the-information-codes-on-my-washing-machine/",
    "scope": [
      "Samsung regional washer support; verify exact display and model.",
      "Assistance Samsung régionale lave-linge ; vérifier modèle et affichage.",
      "دعم سامسونج الإقليمي للغسالات؛ تحقق من الطراز والرمز.",
      "Soporte regional Samsung de lavadoras; confirma modelo y pantalla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-washer-oc"
  },
  {
    "brand": "Samsung",
    "category": "washer",
    "code": "OF",
    "issue": "overflow",
    "source": "https://www.samsung.com/africa_en/support/home-appliances/check-out-the-information-codes-on-my-washing-machine/",
    "scope": [
      "Samsung regional washer support; verify exact display and model.",
      "Assistance Samsung régionale lave-linge ; vérifier modèle et affichage.",
      "دعم سامسونج الإقليمي للغسالات؛ تحقق من الطراز والرمز.",
      "Soporte regional Samsung de lavadoras; confirma modelo y pantalla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-washer-of"
  },
  {
    "brand": "Samsung",
    "category": "washer",
    "code": "AC",
    "issue": "communication",
    "source": "https://www.samsung.com/africa_en/support/home-appliances/check-out-the-information-codes-on-my-washing-machine/",
    "scope": [
      "Samsung regional washer support; verify exact display and model.",
      "Assistance Samsung régionale lave-linge ; vérifier modèle et affichage.",
      "دعم سامسونج الإقليمي للغسالات؛ تحقق من الطراز والرمز.",
      "Soporte regional Samsung de lavadoras; confirma modelo y pantalla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-washer-ac"
  },
  {
    "brand": "Samsung",
    "category": "washer",
    "code": "AE",
    "issue": "communication",
    "source": "https://www.samsung.com/africa_en/support/home-appliances/check-out-the-information-codes-on-my-washing-machine/",
    "scope": [
      "Samsung regional washer support; verify exact display and model.",
      "Assistance Samsung régionale lave-linge ; vérifier modèle et affichage.",
      "دعم سامسونج الإقليمي للغسالات؛ تحقق من الطراز والرمز.",
      "Soporte regional Samsung de lavadoras; confirma modelo y pantalla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-washer-ae"
  },
  {
    "brand": "Samsung",
    "category": "washer",
    "code": "dC1",
    "issue": "door",
    "source": "https://www.samsung.com/africa_en/support/home-appliances/check-out-the-information-codes-on-my-washing-machine/",
    "scope": [
      "Samsung regional washer support; verify exact display and model.",
      "Assistance Samsung régionale lave-linge ; vérifier modèle et affichage.",
      "دعم سامسونج الإقليمي للغسالات؛ تحقق من الطراز والرمز.",
      "Soporte regional Samsung de lavadoras; confirma modelo y pantalla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-washer-dc1"
  },
  {
    "brand": "Samsung",
    "category": "washer",
    "code": "dE1",
    "issue": "door",
    "source": "https://www.samsung.com/africa_en/support/home-appliances/check-out-the-information-codes-on-my-washing-machine/",
    "scope": [
      "Samsung regional washer support; verify exact display and model.",
      "Assistance Samsung régionale lave-linge ; vérifier modèle et affichage.",
      "دعم سامسونج الإقليمي للغسالات؛ تحقق من الطراز والرمز.",
      "Soporte regional Samsung de lavadoras; confirma modelo y pantalla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-washer-de1"
  },
  {
    "brand": "Samsung",
    "category": "washer",
    "code": "LC",
    "issue": "drainSetup",
    "source": "https://www.samsung.com/africa_en/support/home-appliances/check-out-the-information-codes-on-my-washing-machine/",
    "scope": [
      "Samsung regional washer support; verify exact display and model.",
      "Assistance Samsung régionale lave-linge ; vérifier modèle et affichage.",
      "دعم سامسونج الإقليمي للغسالات؛ تحقق من الطراز والرمز.",
      "Soporte regional Samsung de lavadoras; confirma modelo y pantalla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-washer-lc"
  },
  {
    "brand": "Samsung",
    "category": "washer",
    "code": "LC1",
    "issue": "drainSetup",
    "source": "https://www.samsung.com/africa_en/support/home-appliances/check-out-the-information-codes-on-my-washing-machine/",
    "scope": [
      "Samsung regional washer support; verify exact display and model.",
      "Assistance Samsung régionale lave-linge ; vérifier modèle et affichage.",
      "دعم سامسونج الإقليمي للغسالات؛ تحقق من الطراز والرمز.",
      "Soporte regional Samsung de lavadoras; confirma modelo y pantalla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-washer-lc1"
  },
  {
    "brand": "Samsung",
    "category": "washer",
    "code": "LE1",
    "issue": "drainSetup",
    "source": "https://www.samsung.com/africa_en/support/home-appliances/check-out-the-information-codes-on-my-washing-machine/",
    "scope": [
      "Samsung regional washer support; verify exact display and model.",
      "Assistance Samsung régionale lave-linge ; vérifier modèle et affichage.",
      "دعم سامسونج الإقليمي للغسالات؛ تحقق من الطراز والرمز.",
      "Soporte regional Samsung de lavadoras; confirma modelo y pantalla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-washer-le1"
  },
  {
    "brand": "Samsung",
    "category": "washer",
    "code": "3C",
    "issue": "motor",
    "source": "https://www.samsung.com/africa_en/support/home-appliances/check-out-the-information-codes-on-my-washing-machine/",
    "scope": [
      "Samsung regional washer support; verify exact display and model.",
      "Assistance Samsung régionale lave-linge ; vérifier modèle et affichage.",
      "دعم سامسونج الإقليمي للغسالات؛ تحقق من الطراز والرمز.",
      "Soporte regional Samsung de lavadoras; confirma modelo y pantalla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-washer-3c"
  },
  {
    "brand": "Samsung",
    "category": "washer",
    "code": "8C",
    "issue": "vibration",
    "source": "https://www.samsung.com/africa_en/support/home-appliances/check-out-the-information-codes-on-my-washing-machine/",
    "scope": [
      "Samsung regional washer support; verify exact display and model.",
      "Assistance Samsung régionale lave-linge ; vérifier modèle et affichage.",
      "دعم سامسونج الإقليمي للغسالات؛ تحقق من الطراز والرمز.",
      "Soporte regional Samsung de lavadoras; confirma modelo y pantalla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-washer-8c"
  },
  {
    "brand": "Samsung",
    "category": "washer",
    "code": "UC",
    "issue": "voltage",
    "source": "https://www.samsung.com/africa_en/support/home-appliances/check-out-the-information-codes-on-my-washing-machine/",
    "scope": [
      "Samsung regional washer support; verify exact display and model.",
      "Assistance Samsung régionale lave-linge ; vérifier modèle et affichage.",
      "دعم سامسونج الإقليمي للغسالات؛ تحقق من الطراز والرمز.",
      "Soporte regional Samsung de lavadoras; confirma modelo y pantalla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-washer-uc"
  },
  {
    "brand": "Samsung",
    "category": "washer",
    "code": "HC",
    "issue": "heat",
    "source": "https://www.samsung.com/africa_en/support/home-appliances/check-out-the-information-codes-on-my-washing-machine/",
    "scope": [
      "Samsung regional washer support; verify exact display and model.",
      "Assistance Samsung régionale lave-linge ; vérifier modèle et affichage.",
      "دعم سامسونج الإقليمي للغسالات؛ تحقق من الطراز والرمز.",
      "Soporte regional Samsung de lavadoras; confirma modelo y pantalla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-washer-hc"
  },
  {
    "brand": "Samsung",
    "category": "washer",
    "code": "1C",
    "issue": "pressure",
    "source": "https://www.samsung.com/africa_en/support/home-appliances/check-out-the-information-codes-on-my-washing-machine/",
    "scope": [
      "Samsung regional washer support; verify exact display and model.",
      "Assistance Samsung régionale lave-linge ; vérifier modèle et affichage.",
      "دعم سامسونج الإقليمي للغسالات؛ تحقق من الطراز والرمز.",
      "Soporte regional Samsung de lavadoras; confirma modelo y pantalla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-washer-1c"
  },
  {
    "brand": "Samsung",
    "category": "fridge",
    "code": "83E",
    "issue": "compressorCurrent",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10007315/",
    "scope": [
      "Samsung refrigerator support, US models covered by the cited guide.",
      "Assistance Samsung réfrigérateurs, modèles américains du guide.",
      "دعم ثلاجات سامسونج، الطرازات الأمريكية في الدليل.",
      "Soporte Samsung frigoríficos, modelos estadounidenses de la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-fridge-83e"
  },
  {
    "brand": "Samsung",
    "category": "fridge",
    "code": "85E",
    "issue": "voltageLow",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10007315/",
    "scope": [
      "Samsung refrigerator support, US models covered by the cited guide.",
      "Assistance Samsung réfrigérateurs, modèles américains du guide.",
      "دعم ثلاجات سامسونج، الطرازات الأمريكية في الدليل.",
      "Soporte Samsung frigoríficos, modelos estadounidenses de la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-fridge-85e"
  },
  {
    "brand": "Samsung",
    "category": "fridge",
    "code": "86E",
    "issue": "voltageHigh",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10007315/",
    "scope": [
      "Samsung refrigerator support, US models covered by the cited guide.",
      "Assistance Samsung réfrigérateurs, modèles américains du guide.",
      "دعم ثلاجات سامسونج، الطرازات الأمريكية في الدليل.",
      "Soporte Samsung frigoríficos, modelos estadounidenses de la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-fridge-86e"
  },
  {
    "brand": "Samsung",
    "category": "fridge",
    "code": "PC ER",
    "issue": "communication",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10007315/",
    "scope": [
      "Samsung refrigerator support, US models covered by the cited guide.",
      "Assistance Samsung réfrigérateurs, modèles américains du guide.",
      "دعم ثلاجات سامسونج، الطرازات الأمريكية في الدليل.",
      "Soporte Samsung frigoríficos, modelos estadounidenses de la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-fridge-pc-er"
  },
  {
    "brand": "Samsung",
    "category": "fridge",
    "code": "PC CH",
    "issue": "communication",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10007315/",
    "scope": [
      "Samsung refrigerator support, US models covered by the cited guide.",
      "Assistance Samsung réfrigérateurs, modèles américains du guide.",
      "دعم ثلاجات سامسونج، الطرازات الأمريكية في الدليل.",
      "Soporte Samsung frigoríficos, modelos estadounidenses de la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-fridge-pc-ch"
  },
  {
    "brand": "LG",
    "category": "washer",
    "code": "AE",
    "issue": "motor",
    "source": "https://www.lg.com/us/support/help-library/lg-top-load-washer-error-code-list--20154403824105",
    "scope": [
      "LG top-load washer error list; other models may use different codes.",
      "Liste LG lave-linge à chargement supérieur ; autres modèles possibles.",
      "قائمة غسالات إل جي ذات التحميل العلوي؛ قد تختلف الطرازات الأخرى.",
      "Lista LG de carga superior; otros modelos pueden variar."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-washer-ae"
  },
  {
    "brand": "LG",
    "category": "washer",
    "code": "LE1",
    "issue": "motor",
    "source": "https://www.lg.com/us/support/help-library/lg-top-load-washer-error-code-list--20154403824105",
    "scope": [
      "LG top-load washer error list; other models may use different codes.",
      "Liste LG lave-linge à chargement supérieur ; autres modèles possibles.",
      "قائمة غسالات إل جي ذات التحميل العلوي؛ قد تختلف الطرازات الأخرى.",
      "Lista LG de carga superior; otros modelos pueden variar."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-washer-le1"
  },
  {
    "brand": "LG",
    "category": "washer",
    "code": "dL",
    "issue": "door",
    "source": "https://www.lg.com/us/support/help-library/lg-top-load-washer-error-code-list--20154403824105",
    "scope": [
      "LG top-load washer error list; other models may use different codes.",
      "Liste LG lave-linge à chargement supérieur ; autres modèles possibles.",
      "قائمة غسالات إل جي ذات التحميل العلوي؛ قد تختلف الطرازات الأخرى.",
      "Lista LG de carga superior; otros modelos pueden variar."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-washer-dl"
  },
  {
    "brand": "LG",
    "category": "washer",
    "code": "vS",
    "issue": "vibration",
    "source": "https://www.lg.com/us/support/help-library/lg-top-load-washer-error-code-list--20154403824105",
    "scope": [
      "LG top-load washer error list; other models may use different codes.",
      "Liste LG lave-linge à chargement supérieur ; autres modèles possibles.",
      "قائمة غسالات إل جي ذات التحميل العلوي؛ قد تختلف الطرازات الأخرى.",
      "Lista LG de carga superior; otros modelos pueden variar."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-washer-vs"
  },
  {
    "brand": "LG",
    "category": "washer",
    "code": "uS",
    "issue": "vibration",
    "source": "https://www.lg.com/us/support/help-library/lg-top-load-washer-error-code-list--20154403824105",
    "scope": [
      "LG top-load washer error list; other models may use different codes.",
      "Liste LG lave-linge à chargement supérieur ; autres modèles possibles.",
      "قائمة غسالات إل جي ذات التحميل العلوي؛ قد تختلف الطرازات الأخرى.",
      "Lista LG de carga superior; otros modelos pueden variar."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-washer-us"
  },
  {
    "brand": "LG",
    "category": "washer",
    "code": "E3",
    "issue": "drainMotor",
    "source": "https://www.lg.com/us/support/help-library/lg-top-load-washer-error-code-list--20154403824105",
    "scope": [
      "LG top-load washer error list; other models may use different codes.",
      "Liste LG lave-linge à chargement supérieur ; autres modèles possibles.",
      "قائمة غسالات إل جي ذات التحميل العلوي؛ قد تختلف الطرازات الأخرى.",
      "Lista LG de carga superior; otros modelos pueden variar."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-washer-e3"
  },
  {
    "brand": "LG",
    "category": "dryer",
    "code": "d75",
    "issue": "airflow",
    "source": "https://www.lg.com/us/support/help-library/lg-dryer-error-codes-CT10000011-20152310891742",
    "scope": [
      "LG vented dryer models covered by the cited guide.",
      "Modèles LG à évacuation couverts par le guide.",
      "مجففات إل جي ذات العادم المشمولة بالدليل.",
      "Secadoras LG con ventilación incluidas en la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-dryer-d75"
  },
  {
    "brand": "LG",
    "category": "dryer",
    "code": "dE",
    "issue": "door",
    "source": "https://www.lg.com/us/support/help-library/lg-dryer-error-codes-CT10000011-20152310891742",
    "scope": [
      "LG vented dryer models covered by the cited guide.",
      "Modèles LG à évacuation couverts par le guide.",
      "مجففات إل جي ذات العادم المشمولة بالدليل.",
      "Secadoras LG con ventilación incluidas en la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-dryer-de"
  },
  {
    "brand": "LG",
    "category": "dryer",
    "code": "tE2",
    "issue": "sensor",
    "source": "https://www.lg.com/us/support/help-library/lg-dryer-error-codes-CT10000011-20152310891742",
    "scope": [
      "LG vented dryer models covered by the cited guide.",
      "Modèles LG à évacuation couverts par le guide.",
      "مجففات إل جي ذات العادم المشمولة بالدليل.",
      "Secadoras LG con ventilación incluidas en la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-dryer-te2"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E04",
    "issue": "heaterElectronics",
    "source": "https://www.bosch-home.com/us/owner-support/dishwashers/error-codes",
    "scope": [
      "Bosch US dishwashers covered by the cited error guide.",
      "Lave-vaisselle Bosch américains couverts par le guide.",
      "غسالات صحون بوش الأمريكية المشمولة بالدليل.",
      "Lavavajillas Bosch estadounidenses de la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e04"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E05",
    "issue": "diverter",
    "source": "https://www.bosch-home.com/us/owner-support/dishwashers/error-codes",
    "scope": [
      "Bosch US dishwashers covered by the cited error guide.",
      "Lave-vaisselle Bosch américains couverts par le guide.",
      "غسالات صحون بوش الأمريكية المشمولة بالدليل.",
      "Lavavajillas Bosch estadounidenses de la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e05"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E06",
    "issue": "doorSensor",
    "source": "https://www.bosch-home.com/us/owner-support/dishwashers/error-codes",
    "scope": [
      "Bosch US dishwashers covered by the cited error guide.",
      "Lave-vaisselle Bosch américains couverts par le guide.",
      "غسالات صحون بوش الأمريكية المشمولة بالدليل.",
      "Lavavajillas Bosch estadounidenses de la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e06"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E07",
    "issue": "dryFan",
    "source": "https://www.bosch-home.com/us/owner-support/dishwashers/error-codes",
    "scope": [
      "Bosch US dishwashers covered by the cited error guide.",
      "Lave-vaisselle Bosch américains couverts par le guide.",
      "غسالات صحون بوش الأمريكية المشمولة بالدليل.",
      "Lavavajillas Bosch estadounidenses de la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e07"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E10",
    "issue": "dryHeater",
    "source": "https://www.bosch-home.com/us/owner-support/dishwashers/error-codes",
    "scope": [
      "Bosch US dishwashers covered by the cited error guide.",
      "Lave-vaisselle Bosch américains couverts par le guide.",
      "غسالات صحون بوش الأمريكية المشمولة بالدليل.",
      "Lavavajillas Bosch estadounidenses de la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e10"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E14",
    "issue": "flowMeter",
    "source": "https://www.bosch-home.com/us/owner-support/dishwashers/error-codes",
    "scope": [
      "Bosch US dishwashers covered by the cited error guide.",
      "Lave-vaisselle Bosch américains couverts par le guide.",
      "غسالات صحون بوش الأمريكية المشمولة بالدليل.",
      "Lavavajillas Bosch estadounidenses de la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e14"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E16",
    "issue": "fill",
    "source": "https://www.bosch-home.com/us/owner-support/dishwashers/error-codes",
    "scope": [
      "Bosch US dishwashers covered by the cited error guide.",
      "Lave-vaisselle Bosch américains couverts par le guide.",
      "غسالات صحون بوش الأمريكية المشمولة بالدليل.",
      "Lavavajillas Bosch estadounidenses de la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e16"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E17",
    "issue": "fill",
    "source": "https://www.bosch-home.com/us/owner-support/dishwashers/error-codes",
    "scope": [
      "Bosch US dishwashers covered by the cited error guide.",
      "Lave-vaisselle Bosch américains couverts par le guide.",
      "غسالات صحون بوش الأمريكية المشمولة بالدليل.",
      "Lavavajillas Bosch estadounidenses de la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e17"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E20",
    "issue": "heatPump",
    "source": "https://www.bosch-home.com/us/owner-support/dishwashers/error-codes",
    "scope": [
      "Bosch US dishwashers covered by the cited error guide.",
      "Lave-vaisselle Bosch américains couverts par le guide.",
      "غسالات صحون بوش الأمريكية المشمولة بالدليل.",
      "Lavavajillas Bosch estadounidenses de la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e20"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E23",
    "issue": "drainMotor",
    "source": "https://www.bosch-home.com/us/owner-support/dishwashers/error-codes",
    "scope": [
      "Bosch US dishwashers covered by the cited error guide.",
      "Lave-vaisselle Bosch américains couverts par le guide.",
      "غسالات صحون بوش الأمريكية المشمولة بالدليل.",
      "Lavavajillas Bosch estadounidenses de la guía."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e23"
  },
  {
    "brand": "Whirlpool",
    "category": "washer",
    "code": "F7 E1",
    "issue": "motor",
    "source": "https://producthelp.whirlpool.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Front_Load_Washers",
    "scope": [
      "Whirlpool front-load washer family; verify model manual.",
      "Famille Whirlpool à chargement frontal ; vérifier la notice.",
      "غسالات ويرلبول ذات التحميل الأمامي؛ راجع الدليل.",
      "Familia Whirlpool de carga frontal; consulta el manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "whirlpool-washer-f7-e1"
  },
  {
    "brand": "Whirlpool",
    "category": "washer",
    "code": "F8 E2",
    "issue": "dispenser",
    "source": "https://producthelp.whirlpool.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Front_Load_Washers",
    "scope": [
      "Whirlpool front-load washer family; verify model manual.",
      "Famille Whirlpool à chargement frontal ; vérifier la notice.",
      "غسالات ويرلبول ذات التحميل الأمامي؛ راجع الدليل.",
      "Familia Whirlpool de carga frontal; consulta el manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "whirlpool-washer-f8-e2"
  },
  {
    "brand": "Maytag",
    "category": "washer",
    "code": "F7 E1",
    "issue": "motor",
    "source": "https://producthelp.maytag.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Front_Load_Washers",
    "scope": [
      "Maytag front-load washer family; verify model manual.",
      "Famille Maytag à chargement frontal ; vérifier la notice.",
      "غسالات ميتاغ ذات التحميل الأمامي؛ راجع الدليل.",
      "Familia Maytag de carga frontal; consulta el manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-washer-f7-e1"
  },
  {
    "brand": "Maytag",
    "category": "washer",
    "code": "F8 E2",
    "issue": "dispenser",
    "source": "https://producthelp.maytag.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Front_Load_Washers",
    "scope": [
      "Maytag front-load washer family; verify model manual.",
      "Famille Maytag à chargement frontal ; vérifier la notice.",
      "غسالات ميتاغ ذات التحميل الأمامي؛ راجع الدليل.",
      "Familia Maytag de carga frontal; consulta el manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-washer-f8-e2"
  },
  {
    "brand": "Electrolux",
    "category": "washer",
    "code": "E30",
    "issue": "pressure",
    "source": "https://support.electrolux.co.uk/support-articles/article/electrolux-washing-machine-displays-an-error-code-causes-and-solutions",
    "scope": [
      "Electrolux UK washer support; verify exact model.",
      "Assistance Electrolux Royaume-Uni ; vérifier le modèle.",
      "دعم غسالات إلكترولوكس البريطاني؛ تحقق من الطراز.",
      "Soporte Electrolux Reino Unido; confirma modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "electrolux-washer-e30"
  },
  {
    "brand": "GE",
    "category": "oven",
    "code": "F0",
    "issue": "keypanel",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16238",
    "scope": [
      "GE range and wall oven fault guide; code varies by model.",
      "Guide GE cuisinières et fours encastrables ; selon modèle.",
      "دليل أفران ومواقد GE؛ يختلف الرمز حسب الطراز.",
      "Guía GE de cocinas y hornos empotrados; según modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-oven-f0"
  },
  {
    "brand": "GE",
    "category": "oven",
    "code": "F1",
    "issue": "keypanel",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16238",
    "scope": [
      "GE range and wall oven fault guide; code varies by model.",
      "Guide GE cuisinières et fours encastrables ; selon modèle.",
      "دليل أفران ومواقد GE؛ يختلف الرمز حسب الطراز.",
      "Guía GE de cocinas y hornos empotrados; según modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-oven-f1"
  },
  {
    "brand": "GE",
    "category": "oven",
    "code": "F20",
    "issue": "overheat",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16238",
    "scope": [
      "GE range and wall oven fault guide; code varies by model.",
      "Guide GE cuisinières et fours encastrables ; selon modèle.",
      "دليل أفران ومواقد GE؛ يختلف الرمز حسب الطراز.",
      "Guía GE de cocinas y hornos empotrados; según modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-oven-f20"
  },
  {
    "brand": "GE",
    "category": "oven",
    "code": "F350",
    "issue": "fan",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16238",
    "scope": [
      "GE range and wall oven fault guide; code varies by model.",
      "Guide GE cuisinières et fours encastrables ; selon modèle.",
      "دليل أفران ومواقد GE؛ يختلف الرمز حسب الطراز.",
      "Guía GE de cocinas y hornos empotrados; según modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-oven-f350"
  },
  {
    "brand": "GE",
    "category": "oven",
    "code": "F4",
    "issue": "sensor",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16238",
    "scope": [
      "GE range and wall oven fault guide; code varies by model.",
      "Guide GE cuisinières et fours encastrables ; selon modèle.",
      "دليل أفران ومواقد GE؛ يختلف الرمز حسب الطراز.",
      "Guía GE de cocinas y hornos empotrados; según modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-oven-f4"
  },
  {
    "brand": "GE",
    "category": "oven",
    "code": "F5",
    "issue": "control",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16238",
    "scope": [
      "GE range and wall oven fault guide; code varies by model.",
      "Guide GE cuisinières et fours encastrables ; selon modèle.",
      "دليل أفران ومواقد GE؛ يختلف الرمز حسب الطراز.",
      "Guía GE de cocinas y hornos empotrados; según modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-oven-f5"
  },
  {
    "brand": "GE",
    "category": "oven",
    "code": "F6",
    "issue": "keypanel",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16238",
    "scope": [
      "GE range and wall oven fault guide; code varies by model.",
      "Guide GE cuisinières et fours encastrables ; selon modèle.",
      "دليل أفران ومواقد GE؛ يختلف الرمز حسب الطراز.",
      "Guía GE de cocinas y hornos empotrados; según modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-oven-f6"
  },
  {
    "brand": "GE",
    "category": "oven",
    "code": "F7",
    "issue": "keypanel",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16238",
    "scope": [
      "GE range and wall oven fault guide; code varies by model.",
      "Guide GE cuisinières et fours encastrables ; selon modèle.",
      "دليل أفران ومواقد GE؛ يختلف الرمز حسب الطراز.",
      "Guía GE de cocinas y hornos empotrados; según modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-oven-f7"
  },
  {
    "brand": "GE",
    "category": "oven",
    "code": "F8",
    "issue": "control",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16238",
    "scope": [
      "GE range and wall oven fault guide; code varies by model.",
      "Guide GE cuisinières et fours encastrables ; selon modèle.",
      "دليل أفران ومواقد GE؛ يختلف الرمز حسب الطراز.",
      "Guía GE de cocinas y hornos empotrados; según modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-oven-f8"
  },
  {
    "brand": "GE",
    "category": "oven",
    "code": "FC",
    "issue": "door",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16238",
    "scope": [
      "GE range and wall oven fault guide; code varies by model.",
      "Guide GE cuisinières et fours encastrables ; selon modèle.",
      "دليل أفران ومواقد GE؛ يختلف الرمز حسب الطراز.",
      "Guía GE de cocinas y hornos empotrados; según modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-oven-fc"
  },
  {
    "brand": "GE",
    "category": "oven",
    "code": "FD",
    "issue": "probe",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16238",
    "scope": [
      "GE range and wall oven fault guide; code varies by model.",
      "Guide GE cuisinières et fours encastrables ; selon modèle.",
      "دليل أفران ومواقد GE؛ يختلف الرمز حسب الطراز.",
      "Guía GE de cocinas y hornos empotrados; según modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-oven-fd"
  },
  {
    "brand": "GE",
    "category": "oven",
    "code": "FF",
    "issue": "control",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16238",
    "scope": [
      "GE range and wall oven fault guide; code varies by model.",
      "Guide GE cuisinières et fours encastrables ; selon modèle.",
      "دليل أفران ومواقد GE؛ يختلف الرمز حسب الطراز.",
      "Guía GE de cocinas y hornos empotrados; según modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-oven-ff"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "A8",
    "issue": "voltage",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1",
    "scope": [
      "Daikin SM-TS3 RA, SkyAir and VRV matrix; applicability varies by system. Technician reference.",
      "Tableau Daikin SM-TS3 RA, SkyAir et VRV ; selon système. Référence technicien.",
      "جدول دايكن SM-TS3 لأنظمة RA وSkyAir وVRV؛ يختلف حسب النظام. مرجع فني.",
      "Matriz Daikin SM-TS3 RA, SkyAir y VRV; depende del sistema. Referencia técnica."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-a8"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "A9",
    "issue": "expansionValve",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1",
    "scope": [
      "Daikin SM-TS3 RA, SkyAir and VRV matrix; applicability varies by system. Technician reference.",
      "Tableau Daikin SM-TS3 RA, SkyAir et VRV ; selon système. Référence technicien.",
      "جدول دايكن SM-TS3 لأنظمة RA وSkyAir وVRV؛ يختلف حسب النظام. مرجع فني.",
      "Matriz Daikin SM-TS3 RA, SkyAir y VRV; depende del sistema. Referencia técnica."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-a9"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "E1",
    "issue": "control",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1",
    "scope": [
      "Daikin SM-TS3 RA, SkyAir and VRV matrix; applicability varies by system. Technician reference.",
      "Tableau Daikin SM-TS3 RA, SkyAir et VRV ; selon système. Référence technicien.",
      "جدول دايكن SM-TS3 لأنظمة RA وSkyAir وVRV؛ يختلف حسب النظام. مرجع فني.",
      "Matriz Daikin SM-TS3 RA, SkyAir y VRV; depende del sistema. Referencia técnica."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-e1"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "E6",
    "issue": "compressorCurrent",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1",
    "scope": [
      "Daikin SM-TS3 RA, SkyAir and VRV matrix; applicability varies by system. Technician reference.",
      "Tableau Daikin SM-TS3 RA, SkyAir et VRV ; selon système. Référence technicien.",
      "جدول دايكن SM-TS3 لأنظمة RA وSkyAir وVRV؛ يختلف حسب النظام. مرجع فني.",
      "Matriz Daikin SM-TS3 RA, SkyAir y VRV; depende del sistema. Referencia técnica."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-e6"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "E8",
    "issue": "compressorCurrent",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1",
    "scope": [
      "Daikin SM-TS3 RA, SkyAir and VRV matrix; applicability varies by system. Technician reference.",
      "Tableau Daikin SM-TS3 RA, SkyAir et VRV ; selon système. Référence technicien.",
      "جدول دايكن SM-TS3 لأنظمة RA وSkyAir وVRV؛ يختلف حسب النظام. مرجع فني.",
      "Matriz Daikin SM-TS3 RA, SkyAir y VRV; depende del sistema. Referencia técnica."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-e8"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "E9",
    "issue": "expansionValve",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1",
    "scope": [
      "Daikin SM-TS3 RA, SkyAir and VRV matrix; applicability varies by system. Technician reference.",
      "Tableau Daikin SM-TS3 RA, SkyAir et VRV ; selon système. Référence technicien.",
      "جدول دايكن SM-TS3 لأنظمة RA وSkyAir وVRV؛ يختلف حسب النظام. مرجع فني.",
      "Matriz Daikin SM-TS3 RA, SkyAir y VRV; depende del sistema. Referencia técnica."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-e9"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "H3",
    "issue": "pressureSwitch",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1",
    "scope": [
      "Daikin SM-TS3 RA, SkyAir and VRV matrix; applicability varies by system. Technician reference.",
      "Tableau Daikin SM-TS3 RA, SkyAir et VRV ; selon système. Référence technicien.",
      "جدول دايكن SM-TS3 لأنظمة RA وSkyAir وVRV؛ يختلف حسب النظام. مرجع فني.",
      "Matriz Daikin SM-TS3 RA, SkyAir y VRV; depende del sistema. Referencia técnica."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-h3"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "H4",
    "issue": "pressureSwitch",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1",
    "scope": [
      "Daikin SM-TS3 RA, SkyAir and VRV matrix; applicability varies by system. Technician reference.",
      "Tableau Daikin SM-TS3 RA, SkyAir et VRV ; selon système. Référence technicien.",
      "جدول دايكن SM-TS3 لأنظمة RA وSkyAir وVRV؛ يختلف حسب النظام. مرجع فني.",
      "Matriz Daikin SM-TS3 RA, SkyAir y VRV; depende del sistema. Referencia técnica."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-h4"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "U0",
    "issue": "refrigerant",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1",
    "scope": [
      "Daikin SM-TS3 RA, SkyAir and VRV matrix; applicability varies by system. Technician reference.",
      "Tableau Daikin SM-TS3 RA, SkyAir et VRV ; selon système. Référence technicien.",
      "جدول دايكن SM-TS3 لأنظمة RA وSkyAir وVRV؛ يختلف حسب النظام. مرجع فني.",
      "Matriz Daikin SM-TS3 RA, SkyAir y VRV; depende del sistema. Referencia técnica."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-u0"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "U5",
    "issue": "remoteCommunication",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1",
    "scope": [
      "Daikin SM-TS3 RA, SkyAir and VRV matrix; applicability varies by system. Technician reference.",
      "Tableau Daikin SM-TS3 RA, SkyAir et VRV ; selon système. Référence technicien.",
      "جدول دايكن SM-TS3 لأنظمة RA وSkyAir وVRV؛ يختلف حسب النظام. مرجع فني.",
      "Matriz Daikin SM-TS3 RA, SkyAir y VRV; depende del sistema. Referencia técnica."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-u5"
  },
  {
    "brand": "Beko",
    "category": "dishwasher",
    "code": "E02",
    "issue": "fill",
    "source": "https://www.beko.com/content/dam/czechia-cz-aem/czechia-cz-aemProductCatalog/product-documents/7657303935-BDFS26121XQ/en-US-7657303935-202212142207236-User-Manual---File-Longen-US.pdf#page=38",
    "scope": [
      "Beko BDFS26121XQ dishwasher manual, p.38; E:01/E:02 display.",
      "Notice Beko BDFS26121XQ, p.38 ; affichage E:01/E:02.",
      "دليل غسالة صحون Beko BDFS26121XQ، ص38؛ عرض E:01/E:02.",
      "Manual Beko BDFS26121XQ, p.38; pantalla E:01/E:02."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "beko-dishwasher-e02"
  },
  {
    "brand": "Carrier",
    "category": "ac",
    "code": "E2",
    "issue": "roomThermistor",
    "source": "https://www.carrier.com/commercial/en/ae/media/ClassiCool%20%2060-72-84-90%20R410A%20-%20IOM_tcm478-51422.pdf#page=54",
    "scope": [
      "Carrier ClassiCool 60/72/84/90 R410A ducted systems, self-diagnostic table p.52–53; not universal.",
      "Carrier ClassiCool 60/72/84/90 R410A gainable, tableau p.52–53 ; non universel.",
      "أنظمة Carrier ClassiCool 60/72/84/90 R410A، جدول ص52–53؛ ليس عاماً.",
      "Carrier ClassiCool 60/72/84/90 R410A por conductos, tabla p.52–53; no universal."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "carrier-ac-e2"
  },
  {
    "brand": "Carrier",
    "category": "ac",
    "code": "E3",
    "issue": "coilThermistor",
    "source": "https://www.carrier.com/commercial/en/ae/media/ClassiCool%20%2060-72-84-90%20R410A%20-%20IOM_tcm478-51422.pdf#page=54",
    "scope": [
      "Carrier ClassiCool 60/72/84/90 R410A ducted systems, self-diagnostic table p.52–53; not universal.",
      "Carrier ClassiCool 60/72/84/90 R410A gainable, tableau p.52–53 ; non universel.",
      "أنظمة Carrier ClassiCool 60/72/84/90 R410A، جدول ص52–53؛ ليس عاماً.",
      "Carrier ClassiCool 60/72/84/90 R410A por conductos, tabla p.52–53; no universal."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "carrier-ac-e3"
  },
  {
    "brand": "Carrier",
    "category": "ac",
    "code": "E4",
    "issue": "coilThermistor",
    "source": "https://www.carrier.com/commercial/en/ae/media/ClassiCool%20%2060-72-84-90%20R410A%20-%20IOM_tcm478-51422.pdf#page=54",
    "scope": [
      "Carrier ClassiCool 60/72/84/90 R410A ducted systems, self-diagnostic table p.52–53; not universal.",
      "Carrier ClassiCool 60/72/84/90 R410A gainable, tableau p.52–53 ; non universel.",
      "أنظمة Carrier ClassiCool 60/72/84/90 R410A، جدول ص52–53؛ ليس عاماً.",
      "Carrier ClassiCool 60/72/84/90 R410A por conductos, tabla p.52–53; no universal."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "carrier-ac-e4"
  },
  {
    "brand": "Carrier",
    "category": "ac",
    "code": "E7",
    "issue": "control",
    "source": "https://www.carrier.com/commercial/en/ae/media/ClassiCool%20%2060-72-84-90%20R410A%20-%20IOM_tcm478-51422.pdf#page=54",
    "scope": [
      "Carrier ClassiCool 60/72/84/90 R410A ducted systems, self-diagnostic table p.52–53; not universal.",
      "Carrier ClassiCool 60/72/84/90 R410A gainable, tableau p.52–53 ; non universel.",
      "أنظمة Carrier ClassiCool 60/72/84/90 R410A، جدول ص52–53؛ ليس عاماً.",
      "Carrier ClassiCool 60/72/84/90 R410A por conductos, tabla p.52–53; no universal."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "carrier-ac-e7"
  },
  {
    "brand": "Carrier",
    "category": "ac",
    "code": "Ed",
    "issue": "voltage",
    "source": "https://www.carrier.com/commercial/en/ae/media/ClassiCool%20%2060-72-84-90%20R410A%20-%20IOM_tcm478-51422.pdf#page=54",
    "scope": [
      "Carrier ClassiCool 60/72/84/90 R410A ducted systems, self-diagnostic table p.52–53; not universal.",
      "Carrier ClassiCool 60/72/84/90 R410A gainable, tableau p.52–53 ; non universel.",
      "أنظمة Carrier ClassiCool 60/72/84/90 R410A، جدول ص52–53؛ ليس عاماً.",
      "Carrier ClassiCool 60/72/84/90 R410A por conductos, tabla p.52–53; no universal."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "carrier-ac-ed"
  },
  {
    "brand": "Carrier",
    "category": "ac",
    "code": "EE",
    "issue": "drainLevel",
    "source": "https://www.carrier.com/commercial/en/ae/media/ClassiCool%20%2060-72-84-90%20R410A%20-%20IOM_tcm478-51422.pdf#page=54",
    "scope": [
      "Carrier ClassiCool 60/72/84/90 R410A ducted systems, self-diagnostic table p.52–53; not universal.",
      "Carrier ClassiCool 60/72/84/90 R410A gainable, tableau p.52–53 ; non universel.",
      "أنظمة Carrier ClassiCool 60/72/84/90 R410A، جدول ص52–53؛ ليس عاماً.",
      "Carrier ClassiCool 60/72/84/90 R410A por conductos, tabla p.52–53; no universal."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "carrier-ac-ee"
  },
  {
    "brand": "Electrolux",
    "category": "washer",
    "code": "E11",
    "issue": "fillDrain",
    "source": "https://support.electrolux.co.uk/support-articles/article/washing-machine-displays-error-code-e10-e11-c1-or-emits-1-beep-1-flash?locale=en-GB",
    "scope": [
      "Electrolux UK washer support; verify exact model.",
      "Assistance Electrolux Royaume-Uni ; vérifier le modèle.",
      "دعم غسالات إلكترولوكس البريطاني؛ تحقق من الطراز.",
      "Soporte Electrolux Reino Unido; confirma modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "electrolux-washer-e11"
  },
  {
    "brand": "Electrolux",
    "category": "washer",
    "code": "E41",
    "issue": "door",
    "source": "https://support.electrolux.co.uk/support-articles/article/washing-machine-displays-error-code-e40",
    "scope": [
      "Electrolux UK washer support; verify exact model.",
      "Assistance Electrolux Royaume-Uni ; vérifier le modèle.",
      "دعم غسالات إلكترولوكس البريطاني؛ تحقق من الطراز.",
      "Soporte Electrolux Reino Unido; confirma modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "electrolux-washer-e41"
  },
  {
    "brand": "Electrolux",
    "category": "dishwasher",
    "code": "i11",
    "issue": "fill",
    "source": "https://support.electrolux.co.uk/support-articles/article/dishwasher-displays-error-code-i10-i11-al5-c1-beeps-once-or-the-warning-light-flashes-once?locale=en-GB",
    "scope": [
      "Electrolux UK dishwasher support; verify exact model.",
      "Assistance Electrolux lave-vaisselle Royaume-Uni ; vérifier le modèle.",
      "دعم غسالات صحون إلكترولوكس البريطاني؛ تحقق من الطراز.",
      "Soporte Electrolux lavavajillas Reino Unido; confirma modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "electrolux-dishwasher-i11"
  },
  {
    "brand": "Electrolux",
    "category": "dryer",
    "code": "E40",
    "issue": "door",
    "source": "https://support.electrolux.co.uk/support-articles/article/tumble-dryer-displays-error-message-e40-e45?locale=en-GB",
    "scope": [
      "Electrolux UK washer support; verify exact model.",
      "Assistance Electrolux Royaume-Uni ; vérifier le modèle.",
      "دعم غسالات إلكترولوكس البريطاني؛ تحقق من الطراز.",
      "Soporte Electrolux Reino Unido; confirma modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "electrolux-dryer-e40"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "9C1",
    "issue": "voltage",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-9c1"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "9E",
    "issue": "voltage",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-9e"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "2E",
    "issue": "voltage",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-2e"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "9E1",
    "issue": "voltage",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-9e1"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "bE",
    "issue": "dryerStuckButton",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-11",
    "slug": "samsung-dryer-be",
    "evidence_review": {
      "date": "2026-12-11",
      "section": "Jammed button errors",
      "scope": "manufacturer-listed display; exact model applicability must be checked"
    }
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "bE2",
    "issue": "dryerStuckButton",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-11",
    "slug": "samsung-dryer-be2",
    "evidence_review": {
      "date": "2026-12-11",
      "section": "Jammed button errors",
      "scope": "manufacturer-listed display; exact model applicability must be checked"
    }
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "bC2",
    "issue": "dryerStuckButton",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-11",
    "slug": "samsung-dryer-bc2",
    "evidence_review": {
      "date": "2026-12-11",
      "section": "Jammed button errors",
      "scope": "manufacturer-listed display; exact model applicability must be checked"
    }
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "6E",
    "issue": "dryerStuckButton",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-11",
    "slug": "samsung-dryer-6e",
    "evidence_review": {
      "date": "2026-12-11",
      "section": "Jammed button errors",
      "scope": "manufacturer-listed display; exact model applicability must be checked"
    }
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "6E2",
    "issue": "dryerStuckButton",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-11",
    "slug": "samsung-dryer-6e2",
    "evidence_review": {
      "date": "2026-12-11",
      "section": "Jammed button errors",
      "scope": "manufacturer-listed display; exact model applicability must be checked"
    }
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "6C2",
    "issue": "dryerStuckButton",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-11",
    "slug": "samsung-dryer-6c2",
    "evidence_review": {
      "date": "2026-12-11",
      "section": "Jammed button errors",
      "scope": "manufacturer-listed display; exact model applicability must be checked"
    }
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "dC",
    "issue": "door",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-dc"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "dE",
    "issue": "door",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-de"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "dF",
    "issue": "door",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-df"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "d0",
    "issue": "door",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-d0"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "1 DC",
    "issue": "door",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-1-dc"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "1 dF",
    "issue": "door",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-1-df"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "tS",
    "issue": "sensor",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-ts"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "tC",
    "issue": "sensor",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-tc"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "t0",
    "issue": "sensor",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-t0"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "tE",
    "issue": "sensor",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-te"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "tE3",
    "issue": "sensor",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-te3"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "tC5",
    "issue": "sensor",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-tc5"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "tCS",
    "issue": "sensor",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-tcs"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "1 tC",
    "issue": "sensor",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-1-tc"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "1tC5",
    "issue": "sensor",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-1tc5"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "1tCS",
    "issue": "sensor",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-1tcs"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "HC",
    "issue": "dryerHeat",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-hc"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "hE",
    "issue": "dryerHeat",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-he"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "HC4",
    "issue": "dryerHeat",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-hc4"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "1 HC",
    "issue": "dryerHeat",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-1-hc"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "AC",
    "issue": "communication",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-ac"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "Et",
    "issue": "communication",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-et"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "AE",
    "issue": "communication",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-ae"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "EEE",
    "issue": "communication",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-eee"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "AE4",
    "issue": "communication",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-ae4"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "AE3",
    "issue": "communication",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-ae3"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "AE5",
    "issue": "communication",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-ae5"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "E3",
    "issue": "communication",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-e3"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "1 AC",
    "issue": "communication",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-1-ac"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "FC",
    "issue": "frequency",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-fc"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "FE",
    "issue": "frequency",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-fe"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "1 FC",
    "issue": "frequency",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-1-fc"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "3C",
    "issue": "motor",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-3c"
  },
  {
    "brand": "Samsung",
    "category": "dryer",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10001006/",
    "code": "1 AC7",
    "issue": "control",
    "scope": [
      "Samsung manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Samsung ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Samsung؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Samsung; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-dryer-1-ac7"
  },
  {
    "brand": "LG",
    "category": "dryer",
    "source": "https://www.lg.com/us/support/help-library/lg-dryer-error-codes-CT10000011-20152310891742",
    "code": "tE1",
    "issue": "sensor",
    "scope": [
      "LG manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant LG ; uniquement les modèles couverts par l’article.",
      "دليل الشركة LG؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante LG; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-dryer-te1"
  },
  {
    "brand": "LG",
    "category": "dryer",
    "source": "https://www.lg.com/us/support/help-library/lg-dryer-error-codes-CT10000011-20152310891742",
    "code": "tE3",
    "issue": "sensor",
    "scope": [
      "LG manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant LG ; uniquement les modèles couverts par l’article.",
      "دليل الشركة LG؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante LG; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-dryer-te3"
  },
  {
    "brand": "LG",
    "category": "dryer",
    "source": "https://www.lg.com/us/support/help-library/lg-dryer-error-codes-CT10000011-20152310891742",
    "code": "nP",
    "issue": "heaterSupply",
    "scope": [
      "LG manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant LG ; uniquement les modèles couverts par l’article.",
      "دليل الشركة LG؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante LG; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-dryer-np"
  },
  {
    "brand": "LG",
    "category": "fridge",
    "source": "https://www.lg.com/us/support/help-library/lg-refrigerator-digital-and-analog-error-codes--20154835849096",
    "code": "CF",
    "issue": "condenserFan",
    "scope": [
      "LG manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant LG ; uniquement les modèles couverts par l’article.",
      "دليل الشركة LG؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante LG; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-fridge-cf"
  },
  {
    "brand": "LG",
    "category": "fridge",
    "source": "https://www.lg.com/us/support/help-library/lg-refrigerator-digital-and-analog-error-codes--20154835849096",
    "code": "CO",
    "issue": "communication",
    "scope": [
      "LG manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant LG ; uniquement les modèles couverts par l’article.",
      "دليل الشركة LG؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante LG; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-fridge-co"
  },
  {
    "brand": "LG",
    "category": "fridge",
    "source": "https://www.lg.com/us/support/help-library/lg-refrigerator-digital-and-analog-error-codes--20154835849096",
    "code": "FF",
    "issue": "freezerFan",
    "scope": [
      "LG manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant LG ; uniquement les modèles couverts par l’article.",
      "دليل الشركة LG؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante LG; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-fridge-ff"
  },
  {
    "brand": "LG",
    "category": "fridge",
    "source": "https://www.lg.com/us/support/help-library/lg-refrigerator-digital-and-analog-error-codes--20154835849096",
    "code": "IF",
    "issue": "iceFan",
    "scope": [
      "LG manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant LG ; uniquement les modèles couverts par l’article.",
      "دليل الشركة LG؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante LG; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-fridge-if"
  },
  {
    "brand": "LG",
    "category": "fridge",
    "source": "https://www.lg.com/us/support/help-library/lg-refrigerator-digital-and-analog-error-codes--20154835849096",
    "code": "IS",
    "issue": "iceSensor",
    "scope": [
      "LG manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant LG ; uniquement les modèles couverts par l’article.",
      "دليل الشركة LG؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante LG; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-fridge-is"
  },
  {
    "brand": "LG",
    "category": "fridge",
    "source": "https://www.lg.com/us/support/help-library/lg-refrigerator-digital-and-analog-error-codes--20154835849096",
    "code": "It",
    "issue": "iceMotor",
    "scope": [
      "LG manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant LG ; uniquement les modèles couverts par l’article.",
      "دليل الشركة LG؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante LG; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-fridge-it"
  },
  {
    "brand": "LG",
    "category": "fridge",
    "source": "https://www.lg.com/us/support/help-library/lg-refrigerator-digital-and-analog-error-codes--20154835849096",
    "code": "rS",
    "issue": "sensor",
    "scope": [
      "LG manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant LG ; uniquement les modèles couverts par l’article.",
      "دليل الشركة LG؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante LG; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-fridge-rs"
  },
  {
    "brand": "LG",
    "category": "fridge",
    "source": "https://www.lg.com/us/support/help-library/lg-refrigerator-digital-and-analog-error-codes--20154835849096",
    "code": "dS",
    "issue": "defrostSensor",
    "scope": [
      "LG manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant LG ; uniquement les modèles couverts par l’article.",
      "دليل الشركة LG؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante LG; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-fridge-ds"
  },
  {
    "brand": "LG",
    "category": "fridge",
    "source": "https://www.lg.com/us/support/help-library/lg-refrigerator-digital-and-analog-error-codes--20154835849096",
    "code": "rT",
    "issue": "roomThermistor",
    "scope": [
      "LG manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant LG ; uniquement les modèles couverts par l’article.",
      "دليل الشركة LG؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante LG; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-fridge-rt"
  },
  {
    "brand": "LG",
    "category": "fridge",
    "source": "https://www.lg.com/us/support/help-library/lg-refrigerator-digital-and-analog-error-codes--20154835849096",
    "code": "dH",
    "issue": "defrostHeat",
    "scope": [
      "LG manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant LG ; uniquement les modèles couverts par l’article.",
      "دليل الشركة LG؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante LG; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-fridge-dh"
  },
  {
    "brand": "LG",
    "category": "fridge",
    "source": "https://www.lg.com/us/support/help-library/lg-refrigerator-digital-and-analog-error-codes--20154835849096",
    "code": "FdH",
    "issue": "defrostHeat",
    "scope": [
      "LG manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant LG ; uniquement les modèles couverts par l’article.",
      "دليل الشركة LG؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante LG; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-fridge-fdh"
  },
  {
    "brand": "LG",
    "category": "fridge",
    "source": "https://www.lg.com/us/support/help-library/lg-refrigerator-digital-and-analog-error-codes--20154835849096",
    "code": "dHF",
    "issue": "defrostHeat",
    "scope": [
      "LG manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant LG ; uniquement les modèles couverts par l’article.",
      "دليل الشركة LG؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante LG; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-fridge-dhf"
  },
  {
    "brand": "KitchenAid",
    "category": "dishwasher",
    "source": "https://producthelp.kitchenaid.com/Dishwashers/Product_Info/Dishwasher_Product_Assistance/Dishwasher_Error_Codes_-_Reading",
    "code": "F8E4",
    "issue": "leak",
    "scope": [
      "KitchenAid manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant KitchenAid ; uniquement les modèles couverts par l’article.",
      "دليل الشركة KitchenAid؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante KitchenAid; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "kitchenaid-dishwasher-f8e4"
  },
  {
    "brand": "KitchenAid",
    "category": "dishwasher",
    "source": "https://producthelp.kitchenaid.com/Dishwashers/Product_Info/Dishwasher_Product_Assistance/Dishwasher_Error_Codes_-_Reading",
    "code": "F7E2",
    "issue": "motor",
    "scope": [
      "KitchenAid manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant KitchenAid ; uniquement les modèles couverts par l’article.",
      "دليل الشركة KitchenAid؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante KitchenAid; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "kitchenaid-dishwasher-f7e2"
  },
  {
    "brand": "KitchenAid",
    "category": "dishwasher",
    "source": "https://producthelp.kitchenaid.com/Dishwashers/Product_Info/Dishwasher_Product_Assistance/Dishwasher_Error_Codes_-_Reading",
    "code": "F9E1",
    "issue": "drain",
    "scope": [
      "KitchenAid manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant KitchenAid ; uniquement les modèles couverts par l’article.",
      "دليل الشركة KitchenAid؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante KitchenAid; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "kitchenaid-dishwasher-f9e1"
  },
  {
    "brand": "KitchenAid",
    "category": "dishwasher",
    "source": "https://producthelp.kitchenaid.com/Dishwashers/Product_Info/Dishwasher_Product_Assistance/Dishwasher_Error_Codes_-_Reading",
    "code": "F6E1",
    "issue": "communication",
    "scope": [
      "KitchenAid manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant KitchenAid ; uniquement les modèles couverts par l’article.",
      "دليل الشركة KitchenAid؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante KitchenAid; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "kitchenaid-dishwasher-f6e1"
  },
  {
    "brand": "KitchenAid",
    "category": "dishwasher",
    "source": "https://producthelp.kitchenaid.com/Dishwashers/Product_Info/Dishwasher_Product_Assistance/Dishwasher_Error_Codes_-_Reading",
    "code": "H20",
    "issue": "fill",
    "scope": [
      "KitchenAid manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant KitchenAid ; uniquement les modèles couverts par l’article.",
      "دليل الشركة KitchenAid؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante KitchenAid; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "kitchenaid-dishwasher-h20"
  },
  {
    "brand": "Whirlpool",
    "category": "dryer",
    "source": "https://producthelp.whirlpool.com/Laundry/Dryers/Product_Info/Dryer_Product_Assistance/Error_Codes_in_Dryers",
    "code": "AF",
    "issue": "airflow",
    "scope": [
      "Whirlpool manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Whirlpool ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Whirlpool؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Whirlpool; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "whirlpool-dryer-af"
  },
  {
    "brand": "Whirlpool",
    "category": "dryer",
    "source": "https://producthelp.whirlpool.com/Laundry/Dryers/Product_Info/Dryer_Product_Assistance/Error_Codes_in_Dryers",
    "code": "F4 E3",
    "issue": "airflow",
    "scope": [
      "Whirlpool manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Whirlpool ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Whirlpool؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Whirlpool; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "whirlpool-dryer-f4-e3"
  },
  {
    "brand": "Whirlpool",
    "category": "dryer",
    "source": "https://producthelp.whirlpool.com/Laundry/Dryers/Product_Info/Dryer_Product_Assistance/Error_Codes_in_Dryers",
    "code": "L2",
    "issue": "heaterSupply",
    "scope": [
      "Whirlpool manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Whirlpool ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Whirlpool؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Whirlpool; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "whirlpool-dryer-l2"
  },
  {
    "brand": "Whirlpool",
    "category": "dryer",
    "source": "https://producthelp.whirlpool.com/Laundry/Dryers/Product_Info/Dryer_Product_Assistance/Error_Codes_in_Dryers",
    "code": "PF",
    "issue": "powerInterrupted",
    "scope": [
      "Whirlpool manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Whirlpool ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Whirlpool؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Whirlpool; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "whirlpool-dryer-pf"
  },
  {
    "brand": "Maytag",
    "category": "dryer",
    "source": "https://producthelp.maytag.com/Laundry/Dryers/Product_Info/Dryer_Product_Assistance/Error_Codes_in_Dryers",
    "code": "AF",
    "issue": "airflow",
    "scope": [
      "Maytag manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Maytag ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Maytag؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Maytag; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-dryer-af"
  },
  {
    "brand": "Maytag",
    "category": "dryer",
    "source": "https://producthelp.maytag.com/Laundry/Dryers/Product_Info/Dryer_Product_Assistance/Error_Codes_in_Dryers",
    "code": "F4 E3",
    "issue": "airflow",
    "scope": [
      "Maytag manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Maytag ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Maytag؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Maytag; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-dryer-f4-e3"
  },
  {
    "brand": "Maytag",
    "category": "dryer",
    "source": "https://producthelp.maytag.com/Laundry/Dryers/Product_Info/Dryer_Product_Assistance/Error_Codes_in_Dryers",
    "code": "L2",
    "issue": "heaterSupply",
    "scope": [
      "Maytag manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Maytag ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Maytag؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Maytag; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-dryer-l2"
  },
  {
    "brand": "Maytag",
    "category": "dryer",
    "source": "https://producthelp.maytag.com/Laundry/Dryers/Product_Info/Dryer_Product_Assistance/Error_Codes_in_Dryers",
    "code": "PF",
    "issue": "powerInterrupted",
    "scope": [
      "Maytag manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Maytag ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Maytag؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Maytag; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-dryer-pf"
  },
  {
    "brand": "Frigidaire",
    "category": "dishwasher",
    "source": "https://owner.frigidaire.com/support-articles/article/1830367-dishwasher-error-code-i20-unit-did-not-drain-properly",
    "code": "i20",
    "issue": "drain",
    "scope": [
      "Frigidaire manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Frigidaire ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Frigidaire؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Frigidaire; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "frigidaire-dishwasher-i20"
  },
  {
    "brand": "Frigidaire",
    "category": "dishwasher",
    "source": "https://owner.frigidaire.com/support-articles/article/1831281-dishwasher-error-code-i40-clogged-filter-or-sump",
    "code": "i40",
    "issue": "filter",
    "scope": [
      "Frigidaire manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Frigidaire ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Frigidaire؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Frigidaire; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "frigidaire-dishwasher-i40"
  },
  {
    "brand": "Frigidaire",
    "category": "fridge",
    "source": "https://owner.frigidaire.com/support-articles/article/1917064-refrigerator-error-code-h-or-hi-high-temperature",
    "code": "H",
    "issue": "fridgeWarm",
    "scope": [
      "Frigidaire manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Frigidaire ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Frigidaire؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Frigidaire; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "frigidaire-fridge-h"
  },
  {
    "brand": "Frigidaire",
    "category": "fridge",
    "source": "https://owner.frigidaire.com/support-articles/article/1917064-refrigerator-error-code-h-or-hi-high-temperature",
    "code": "HI",
    "issue": "fridgeWarm",
    "scope": [
      "Frigidaire manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Frigidaire ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Frigidaire؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Frigidaire; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "frigidaire-fridge-hi"
  },
  {
    "brand": "Frigidaire",
    "category": "fridge",
    "source": "https://owner.frigidaire.com/support-articles/article/refrigerators-pf-or-power-failure-light-error-code-power-outage",
    "code": "PF",
    "issue": "powerInterrupted",
    "scope": [
      "Frigidaire manufacturer support guide; only models covered by the linked article.",
      "Guide fabricant Frigidaire ; uniquement les modèles couverts par l’article.",
      "دليل الشركة Frigidaire؛ للطرازات المشمولة بالمقال فقط.",
      "Guía del fabricante Frigidaire; solo modelos incluidos en el artículo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "frigidaire-fridge-pf"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "source": "https://www.midea.com/content/dam/midea-aem/th/air-conditioners/residential-air-conditioner/inverter-ac/msepb-09crfn8-qd3w/SM_EP%28GA%29_R32_3D%20INV_SG_NA_H_200429_7.pdf#page=132",
    "code": "EH00",
    "issue": "control",
    "scope": [
      "Midea R32 inverter service manual SM_EP(GA), troubleshooting tables; match indoor and outdoor model and table before applying.",
      "Notice Midea R32 SM_EP(GA), tableaux de dépannage ; vérifier modèles intérieur/extérieur et tableau.",
      "دليل خدمة ميديا R32 SM_EP(GA)، جداول الأعطال؛ طابق طراز الوحدتين والجدول.",
      "Manual Midea R32 SM_EP(GA), tablas de fallos; verifica modelos interior/exterior y tabla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-eh00"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "source": "https://www.midea.com/content/dam/midea-aem/th/air-conditioners/residential-air-conditioner/inverter-ac/msepb-09crfn8-qd3w/SM_EP%28GA%29_R32_3D%20INV_SG_NA_H_200429_7.pdf#page=132",
    "code": "EH0A",
    "issue": "control",
    "scope": [
      "Midea R32 inverter service manual SM_EP(GA), troubleshooting tables; match indoor and outdoor model and table before applying.",
      "Notice Midea R32 SM_EP(GA), tableaux de dépannage ; vérifier modèles intérieur/extérieur et tableau.",
      "دليل خدمة ميديا R32 SM_EP(GA)، جداول الأعطال؛ طابق طراز الوحدتين والجدول.",
      "Manual Midea R32 SM_EP(GA), tablas de fallos; verifica modelos interior/exterior y tabla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-eh0a"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "source": "https://www.midea.com/content/dam/midea-aem/th/air-conditioners/residential-air-conditioner/inverter-ac/msepb-09crfn8-qd3w/SM_EP%28GA%29_R32_3D%20INV_SG_NA_H_200429_7.pdf#page=132",
    "code": "EH02",
    "issue": "zeroCross",
    "scope": [
      "Midea R32 inverter service manual SM_EP(GA), troubleshooting tables; match indoor and outdoor model and table before applying.",
      "Notice Midea R32 SM_EP(GA), tableaux de dépannage ; vérifier modèles intérieur/extérieur et tableau.",
      "دليل خدمة ميديا R32 SM_EP(GA)، جداول الأعطال؛ طابق طراز الوحدتين والجدول.",
      "Manual Midea R32 SM_EP(GA), tablas de fallos; verifica modelos interior/exterior y tabla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-eh02"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "source": "https://www.midea.com/content/dam/midea-aem/th/air-conditioners/residential-air-conditioner/inverter-ac/msepb-09crfn8-qd3w/SM_EP%28GA%29_R32_3D%20INV_SG_NA_H_200429_7.pdf#page=132",
    "code": "EH03",
    "issue": "fan",
    "scope": [
      "Midea R32 inverter service manual SM_EP(GA), troubleshooting tables; match indoor and outdoor model and table before applying.",
      "Notice Midea R32 SM_EP(GA), tableaux de dépannage ; vérifier modèles intérieur/extérieur et tableau.",
      "دليل خدمة ميديا R32 SM_EP(GA)، جداول الأعطال؛ طابق طراز الوحدتين والجدول.",
      "Manual Midea R32 SM_EP(GA), tablas de fallos; verifica modelos interior/exterior y tabla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-eh03"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "source": "https://www.midea.com/content/dam/midea-aem/th/air-conditioners/residential-air-conditioner/inverter-ac/msepb-09crfn8-qd3w/SM_EP%28GA%29_R32_3D%20INV_SG_NA_H_200429_7.pdf#page=132",
    "code": "EC51",
    "issue": "control",
    "scope": [
      "Midea R32 inverter service manual SM_EP(GA), troubleshooting tables; match indoor and outdoor model and table before applying.",
      "Notice Midea R32 SM_EP(GA), tableaux de dépannage ; vérifier modèles intérieur/extérieur et tableau.",
      "دليل خدمة ميديا R32 SM_EP(GA)، جداول الأعطال؛ طابق طراز الوحدتين والجدول.",
      "Manual Midea R32 SM_EP(GA), tablas de fallos; verifica modelos interior/exterior y tabla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-ec51"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "source": "https://www.midea.com/content/dam/midea-aem/th/air-conditioners/residential-air-conditioner/inverter-ac/msepb-09crfn8-qd3w/SM_EP%28GA%29_R32_3D%20INV_SG_NA_H_200429_7.pdf#page=132",
    "code": "EC52",
    "issue": "coilThermistor",
    "scope": [
      "Midea R32 inverter service manual SM_EP(GA), troubleshooting tables; match indoor and outdoor model and table before applying.",
      "Notice Midea R32 SM_EP(GA), tableaux de dépannage ; vérifier modèles intérieur/extérieur et tableau.",
      "دليل خدمة ميديا R32 SM_EP(GA)، جداول الأعطال؛ طابق طراز الوحدتين والجدول.",
      "Manual Midea R32 SM_EP(GA), tablas de fallos; verifica modelos interior/exterior y tabla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-ec52"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "source": "https://www.midea.com/content/dam/midea-aem/th/air-conditioners/residential-air-conditioner/inverter-ac/msepb-09crfn8-qd3w/SM_EP%28GA%29_R32_3D%20INV_SG_NA_H_200429_7.pdf#page=132",
    "code": "EC53",
    "issue": "roomThermistor",
    "scope": [
      "Midea R32 inverter service manual SM_EP(GA), troubleshooting tables; match indoor and outdoor model and table before applying.",
      "Notice Midea R32 SM_EP(GA), tableaux de dépannage ; vérifier modèles intérieur/extérieur et tableau.",
      "دليل خدمة ميديا R32 SM_EP(GA)، جداول الأعطال؛ طابق طراز الوحدتين والجدول.",
      "Manual Midea R32 SM_EP(GA), tablas de fallos; verifica modelos interior/exterior y tabla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-ec53"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "source": "https://www.midea.com/content/dam/midea-aem/th/air-conditioners/residential-air-conditioner/inverter-ac/msepb-09crfn8-qd3w/SM_EP%28GA%29_R32_3D%20INV_SG_NA_H_200429_7.pdf#page=132",
    "code": "EC54",
    "issue": "sensor",
    "scope": [
      "Midea R32 inverter service manual SM_EP(GA), troubleshooting tables; match indoor and outdoor model and table before applying.",
      "Notice Midea R32 SM_EP(GA), tableaux de dépannage ; vérifier modèles intérieur/extérieur et tableau.",
      "دليل خدمة ميديا R32 SM_EP(GA)، جداول الأعطال؛ طابق طراز الوحدتين والجدول.",
      "Manual Midea R32 SM_EP(GA), tablas de fallos; verifica modelos interior/exterior y tabla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-ec54"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "source": "https://www.midea.com/content/dam/midea-aem/th/air-conditioners/residential-air-conditioner/inverter-ac/msepb-09crfn8-qd3w/SM_EP%28GA%29_R32_3D%20INV_SG_NA_H_200429_7.pdf#page=132",
    "code": "EC56",
    "issue": "coilThermistor",
    "scope": [
      "Midea R32 inverter service manual SM_EP(GA), troubleshooting tables; match indoor and outdoor model and table before applying.",
      "Notice Midea R32 SM_EP(GA), tableaux de dépannage ; vérifier modèles intérieur/extérieur et tableau.",
      "دليل خدمة ميديا R32 SM_EP(GA)، جداول الأعطال؛ طابق طراز الوحدتين والجدول.",
      "Manual Midea R32 SM_EP(GA), tablas de fallos; verifica modelos interior/exterior y tabla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-ec56"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "source": "https://www.midea.com/content/dam/midea-aem/th/air-conditioners/residential-air-conditioner/inverter-ac/msepb-09crfn8-qd3w/SM_EP%28GA%29_R32_3D%20INV_SG_NA_H_200429_7.pdf#page=132",
    "code": "EH60",
    "issue": "roomThermistor",
    "scope": [
      "Midea R32 inverter service manual SM_EP(GA), troubleshooting tables; match indoor and outdoor model and table before applying.",
      "Notice Midea R32 SM_EP(GA), tableaux de dépannage ; vérifier modèles intérieur/extérieur et tableau.",
      "دليل خدمة ميديا R32 SM_EP(GA)، جداول الأعطال؛ طابق طراز الوحدتين والجدول.",
      "Manual Midea R32 SM_EP(GA), tablas de fallos; verifica modelos interior/exterior y tabla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-eh60"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "source": "https://www.midea.com/content/dam/midea-aem/th/air-conditioners/residential-air-conditioner/inverter-ac/msepb-09crfn8-qd3w/SM_EP%28GA%29_R32_3D%20INV_SG_NA_H_200429_7.pdf#page=132",
    "code": "EH61",
    "issue": "coilThermistor",
    "scope": [
      "Midea R32 inverter service manual SM_EP(GA), troubleshooting tables; match indoor and outdoor model and table before applying.",
      "Notice Midea R32 SM_EP(GA), tableaux de dépannage ; vérifier modèles intérieur/extérieur et tableau.",
      "دليل خدمة ميديا R32 SM_EP(GA)، جداول الأعطال؛ طابق طراز الوحدتين والجدول.",
      "Manual Midea R32 SM_EP(GA), tablas de fallos; verifica modelos interior/exterior y tabla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-eh61"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "source": "https://www.midea.com/content/dam/midea-aem/th/air-conditioners/residential-air-conditioner/inverter-ac/msepb-09crfn8-qd3w/SM_EP%28GA%29_R32_3D%20INV_SG_NA_H_200429_7.pdf#page=132",
    "code": "EC07",
    "issue": "fan",
    "scope": [
      "Midea R32 inverter service manual SM_EP(GA), troubleshooting tables; match indoor and outdoor model and table before applying.",
      "Notice Midea R32 SM_EP(GA), tableaux de dépannage ; vérifier modèles intérieur/extérieur et tableau.",
      "دليل خدمة ميديا R32 SM_EP(GA)، جداول الأعطال؛ طابق طراز الوحدتين والجدول.",
      "Manual Midea R32 SM_EP(GA), tablas de fallos; verifica modelos interior/exterior y tabla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-ec07"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "source": "https://www.midea.com/content/dam/midea-aem/th/air-conditioners/residential-air-conditioner/inverter-ac/msepb-09crfn8-qd3w/SM_EP%28GA%29_R32_3D%20INV_SG_NA_H_200429_7.pdf#page=132",
    "code": "EH0b",
    "issue": "communication",
    "scope": [
      "Midea R32 inverter service manual SM_EP(GA), troubleshooting tables; match indoor and outdoor model and table before applying.",
      "Notice Midea R32 SM_EP(GA), tableaux de dépannage ; vérifier modèles intérieur/extérieur et tableau.",
      "دليل خدمة ميديا R32 SM_EP(GA)، جداول الأعطال؛ طابق طراز الوحدتين والجدول.",
      "Manual Midea R32 SM_EP(GA), tablas de fallos; verifica modelos interior/exterior y tabla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-eh0b"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "source": "https://www.midea.com/content/dam/midea-aem/th/air-conditioners/residential-air-conditioner/inverter-ac/msepb-09crfn8-qd3w/SM_EP%28GA%29_R32_3D%20INV_SG_NA_H_200429_7.pdf#page=132",
    "code": "EL01",
    "issue": "communication",
    "scope": [
      "Midea R32 inverter service manual SM_EP(GA), troubleshooting tables; match indoor and outdoor model and table before applying.",
      "Notice Midea R32 SM_EP(GA), tableaux de dépannage ; vérifier modèles intérieur/extérieur et tableau.",
      "دليل خدمة ميديا R32 SM_EP(GA)، جداول الأعطال؛ طابق طراز الوحدتين والجدول.",
      "Manual Midea R32 SM_EP(GA), tablas de fallos; verifica modelos interior/exterior y tabla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-el01"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "source": "https://www.midea.com/content/dam/midea-aem/th/air-conditioners/residential-air-conditioner/inverter-ac/msepb-09crfn8-qd3w/SM_EP%28GA%29_R32_3D%20INV_SG_NA_H_200429_7.pdf#page=132",
    "code": "EL0C",
    "issue": "refrigerant",
    "scope": [
      "Midea R32 inverter service manual SM_EP(GA), troubleshooting tables; match indoor and outdoor model and table before applying.",
      "Notice Midea R32 SM_EP(GA), tableaux de dépannage ; vérifier modèles intérieur/extérieur et tableau.",
      "دليل خدمة ميديا R32 SM_EP(GA)، جداول الأعطال؛ طابق طراز الوحدتين والجدول.",
      "Manual Midea R32 SM_EP(GA), tablas de fallos; verifica modelos interior/exterior y tabla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-el0c"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "source": "https://www.midea.com/content/dam/midea-aem/th/air-conditioners/residential-air-conditioner/inverter-ac/msepb-09crfn8-qd3w/SM_EP%28GA%29_R32_3D%20INV_SG_NA_H_200429_7.pdf#page=132",
    "code": "PC00",
    "issue": "inverterFault",
    "scope": [
      "Midea R32 inverter service manual SM_EP(GA), troubleshooting tables; match indoor and outdoor model and table before applying.",
      "Notice Midea R32 SM_EP(GA), tableaux de dépannage ; vérifier modèles intérieur/extérieur et tableau.",
      "دليل خدمة ميديا R32 SM_EP(GA)، جداول الأعطال؛ طابق طراز الوحدتين والجدول.",
      "Manual Midea R32 SM_EP(GA), tablas de fallos; verifica modelos interior/exterior y tabla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-pc00"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "source": "https://www.midea.com/content/dam/midea-aem/th/air-conditioners/residential-air-conditioner/inverter-ac/msepb-09crfn8-qd3w/SM_EP%28GA%29_R32_3D%20INV_SG_NA_H_200429_7.pdf#page=132",
    "code": "PC40",
    "issue": "communication",
    "scope": [
      "Midea R32 inverter service manual SM_EP(GA), troubleshooting tables; match indoor and outdoor model and table before applying.",
      "Notice Midea R32 SM_EP(GA), tableaux de dépannage ; vérifier modèles intérieur/extérieur et tableau.",
      "دليل خدمة ميديا R32 SM_EP(GA)، جداول الأعطال؛ طابق طراز الوحدتين والجدول.",
      "Manual Midea R32 SM_EP(GA), tablas de fallos; verifica modelos interior/exterior y tabla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-pc40"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "source": "https://www.midea.com/content/dam/midea-aem/th/air-conditioners/residential-air-conditioner/inverter-ac/msepb-09crfn8-qd3w/SM_EP%28GA%29_R32_3D%20INV_SG_NA_H_200429_7.pdf#page=132",
    "code": "PC04",
    "issue": "compressor",
    "scope": [
      "Midea R32 inverter service manual SM_EP(GA), troubleshooting tables; match indoor and outdoor model and table before applying.",
      "Notice Midea R32 SM_EP(GA), tableaux de dépannage ; vérifier modèles intérieur/extérieur et tableau.",
      "دليل خدمة ميديا R32 SM_EP(GA)، جداول الأعطال؛ طابق طراز الوحدتين والجدول.",
      "Manual Midea R32 SM_EP(GA), tablas de fallos; verifica modelos interior/exterior y tabla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-pc04"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "source": "https://www.midea.com/content/dam/midea-aem/th/air-conditioners/residential-air-conditioner/inverter-ac/msepb-09crfn8-qd3w/SM_EP%28GA%29_R32_3D%20INV_SG_NA_H_200429_7.pdf#page=132",
    "code": "PC10",
    "issue": "voltageLow",
    "scope": [
      "Midea R32 inverter service manual SM_EP(GA), troubleshooting tables; match indoor and outdoor model and table before applying.",
      "Notice Midea R32 SM_EP(GA), tableaux de dépannage ; vérifier modèles intérieur/extérieur et tableau.",
      "دليل خدمة ميديا R32 SM_EP(GA)، جداول الأعطال؛ طابق طراز الوحدتين والجدول.",
      "Manual Midea R32 SM_EP(GA), tablas de fallos; verifica modelos interior/exterior y tabla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-pc10"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "source": "https://www.midea.com/content/dam/midea-aem/th/air-conditioners/residential-air-conditioner/inverter-ac/msepb-09crfn8-qd3w/SM_EP%28GA%29_R32_3D%20INV_SG_NA_H_200429_7.pdf#page=132",
    "code": "PC11",
    "issue": "voltageHigh",
    "scope": [
      "Midea R32 inverter service manual SM_EP(GA), troubleshooting tables; match indoor and outdoor model and table before applying.",
      "Notice Midea R32 SM_EP(GA), tableaux de dépannage ; vérifier modèles intérieur/extérieur et tableau.",
      "دليل خدمة ميديا R32 SM_EP(GA)، جداول الأعطال؛ طابق طراز الوحدتين والجدول.",
      "Manual Midea R32 SM_EP(GA), tablas de fallos; verifica modelos interior/exterior y tabla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-pc11"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "source": "https://www.midea.com/content/dam/midea-aem/th/air-conditioners/residential-air-conditioner/inverter-ac/msepb-09crfn8-qd3w/SM_EP%28GA%29_R32_3D%20INV_SG_NA_H_200429_7.pdf#page=132",
    "code": "PC42",
    "issue": "compressor",
    "scope": [
      "Midea R32 inverter service manual SM_EP(GA), troubleshooting tables; match indoor and outdoor model and table before applying.",
      "Notice Midea R32 SM_EP(GA), tableaux de dépannage ; vérifier modèles intérieur/extérieur et tableau.",
      "دليل خدمة ميديا R32 SM_EP(GA)، جداول الأعطال؛ طابق طراز الوحدتين والجدول.",
      "Manual Midea R32 SM_EP(GA), tablas de fallos; verifica modelos interior/exterior y tabla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-pc42"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "source": "https://www.midea.com/content/dam/midea-aem/th/air-conditioners/residential-air-conditioner/inverter-ac/msepb-09crfn8-qd3w/SM_EP%28GA%29_R32_3D%20INV_SG_NA_H_200429_7.pdf#page=132",
    "code": "PC49",
    "issue": "compressorCurrent",
    "scope": [
      "Midea R32 inverter service manual SM_EP(GA), troubleshooting tables; match indoor and outdoor model and table before applying.",
      "Notice Midea R32 SM_EP(GA), tableaux de dépannage ; vérifier modèles intérieur/extérieur et tableau.",
      "دليل خدمة ميديا R32 SM_EP(GA)، جداول الأعطال؛ طابق طراز الوحدتين والجدول.",
      "Manual Midea R32 SM_EP(GA), tablas de fallos; verifica modelos interior/exterior y tabla."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-pc49"
  },
  {
    "brand": "LG",
    "category": "ac",
    "code": "CH04",
    "issue": "drainLevel",
    "source": "https://www.lg.com/us/support/help-library/lg-air-conditioner-guide-to-error-codes--20155047719306",
    "scope": [
      "LG air conditioner support guide; model and software variants differ, particularly display aliases.",
      "Guide LG climatiseurs ; variantes selon modèle et logiciel, notamment les alias.",
      "دليل دعم مكيفات LG؛ تختلف الطرازات والبرمجيات خصوصاً الرموز البديلة.",
      "Guía LG de climatización; variantes según modelo y software, especialmente alias."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-ac-ch04"
  },
  {
    "brand": "LG",
    "category": "ac",
    "code": "FL",
    "issue": "drainLevel",
    "source": "https://www.lg.com/us/support/help-library/lg-air-conditioner-guide-to-error-codes--20155047719306",
    "scope": [
      "LG air conditioner support guide; model and software variants differ, particularly display aliases.",
      "Guide LG climatiseurs ; variantes selon modèle et logiciel, notamment les alias.",
      "دليل دعم مكيفات LG؛ تختلف الطرازات والبرمجيات خصوصاً الرموز البديلة.",
      "Guía LG de climatización; variantes según modelo y software, especialmente alias."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-ac-fl"
  },
  {
    "brand": "LG",
    "category": "ac",
    "code": "CH05",
    "issue": "communication",
    "source": "https://www.lg.com/us/support/help-library/lg-air-conditioner-guide-to-error-codes--20155047719306",
    "scope": [
      "LG air conditioner support guide; model and software variants differ, particularly display aliases.",
      "Guide LG climatiseurs ; variantes selon modèle et logiciel, notamment les alias.",
      "دليل دعم مكيفات LG؛ تختلف الطرازات والبرمجيات خصوصاً الرموز البديلة.",
      "Guía LG de climatización; variantes según modelo y software, especialmente alias."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-ac-ch05"
  },
  {
    "brand": "LG",
    "category": "ac",
    "code": "E0",
    "issue": "communication",
    "source": "https://www.lg.com/us/support/help-library/lg-air-conditioner-guide-to-error-codes--20155047719306",
    "scope": [
      "LG air conditioner support guide; model and software variants differ, particularly display aliases.",
      "Guide LG climatiseurs ; variantes selon modèle et logiciel, notamment les alias.",
      "دليل دعم مكيفات LG؛ تختلف الطرازات والبرمجيات خصوصاً الرموز البديلة.",
      "Guía LG de climatización; variantes según modelo y software, especialmente alias."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-ac-e0"
  },
  {
    "brand": "LG",
    "category": "ac",
    "code": "CH53",
    "issue": "communication",
    "source": "https://www.lg.com/us/support/help-library/lg-air-conditioner-guide-to-error-codes--20155047719306",
    "scope": [
      "LG air conditioner support guide; model and software variants differ, particularly display aliases.",
      "Guide LG climatiseurs ; variantes selon modèle et logiciel, notamment les alias.",
      "دليل دعم مكيفات LG؛ تختلف الطرازات والبرمجيات خصوصاً الرموز البديلة.",
      "Guía LG de climatización; variantes según modelo y software, especialmente alias."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-ac-ch53"
  },
  {
    "brand": "LG",
    "category": "ac",
    "code": "CH07",
    "issue": "modeConflict",
    "source": "https://www.lg.com/us/support/help-library/lg-air-conditioner-guide-to-error-codes--20155047719306",
    "scope": [
      "LG air conditioner support guide; model and software variants differ, particularly display aliases.",
      "Guide LG climatiseurs ; variantes selon modèle et logiciel, notamment les alias.",
      "دليل دعم مكيفات LG؛ تختلف الطرازات والبرمجيات خصوصاً الرموز البديلة.",
      "Guía LG de climatización; variantes según modelo y software, especialmente alias."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-ac-ch07"
  },
  {
    "brand": "LG",
    "category": "ac",
    "code": "CH38",
    "issue": "refrigerant",
    "source": "https://www.lg.com/us/support/help-library/lg-air-conditioner-guide-to-error-codes--20155047719306",
    "scope": [
      "LG air conditioner support guide; model and software variants differ, particularly display aliases.",
      "Guide LG climatiseurs ; variantes selon modèle et logiciel, notamment les alias.",
      "دليل دعم مكيفات LG؛ تختلف الطرازات والبرمجيات خصوصاً الرموز البديلة.",
      "Guía LG de climatización; variantes según modelo y software, especialmente alias."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-ac-ch38"
  },
  {
    "brand": "LG",
    "category": "ac",
    "code": "CH54",
    "issue": "phaseDetection",
    "source": "https://www.lg.com/us/support/help-library/lg-air-conditioner-guide-to-error-codes--20155047719306",
    "scope": [
      "LG air conditioner support guide; model and software variants differ, particularly display aliases.",
      "Guide LG climatiseurs ; variantes selon modèle et logiciel, notamment les alias.",
      "دليل دعم مكيفات LG؛ تختلف الطرازات والبرمجيات خصوصاً الرموز البديلة.",
      "Guía LG de climatización; variantes según modelo y software, especialmente alias."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-ac-ch54"
  },
  {
    "brand": "LG",
    "category": "ac",
    "code": "CH61",
    "issue": "overheat",
    "source": "https://www.lg.com/us/support/help-library/lg-air-conditioner-guide-to-error-codes--20155047719306",
    "scope": [
      "LG air conditioner support guide; model and software variants differ, particularly display aliases.",
      "Guide LG climatiseurs ; variantes selon modèle et logiciel, notamment les alias.",
      "دليل دعم مكيفات LG؛ تختلف الطرازات والبرمجيات خصوصاً الرموز البديلة.",
      "Guía LG de climatización; variantes según modelo y software, especialmente alias."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-ac-ch61"
  },
  {
    "brand": "LG",
    "category": "ac",
    "code": "CH34",
    "issue": "overheat",
    "source": "https://www.lg.com/us/support/help-library/lg-air-conditioner-guide-to-error-codes--20155047719306",
    "scope": [
      "LG air conditioner support guide; model and software variants differ, particularly display aliases.",
      "Guide LG climatiseurs ; variantes selon modèle et logiciel, notamment les alias.",
      "دليل دعم مكيفات LG؛ تختلف الطرازات والبرمجيات خصوصاً الرموز البديلة.",
      "Guía LG de climatización; variantes según modelo y software, especialmente alias."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-ac-ch34"
  },
  {
    "brand": "LG",
    "category": "ac",
    "code": "P4",
    "issue": "overheat",
    "source": "https://www.lg.com/us/support/help-library/lg-air-conditioner-guide-to-error-codes--20155047719306",
    "scope": [
      "LG air conditioner support guide; model and software variants differ, particularly display aliases.",
      "Guide LG climatiseurs ; variantes selon modèle et logiciel, notamment les alias.",
      "دليل دعم مكيفات LG؛ تختلف الطرازات والبرمجيات خصوصاً الرموز البديلة.",
      "Guía LG de climatización; variantes según modelo y software, especialmente alias."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-ac-p4"
  },
  {
    "brand": "LG",
    "category": "ac",
    "code": "P6",
    "issue": "overheat",
    "source": "https://www.lg.com/us/support/help-library/lg-air-conditioner-guide-to-error-codes--20155047719306",
    "scope": [
      "LG air conditioner support guide; model and software variants differ, particularly display aliases.",
      "Guide LG climatiseurs ; variantes selon modèle et logiciel, notamment les alias.",
      "دليل دعم مكيفات LG؛ تختلف الطرازات والبرمجيات خصوصاً الرموز البديلة.",
      "Guía LG de climatización; variantes según modelo y software, especialmente alias."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-ac-p6"
  },
  {
    "brand": "LG",
    "category": "ac",
    "code": "P7",
    "issue": "overheat",
    "source": "https://www.lg.com/us/support/help-library/lg-air-conditioner-guide-to-error-codes--20155047719306",
    "scope": [
      "LG air conditioner support guide; model and software variants differ, particularly display aliases.",
      "Guide LG climatiseurs ; variantes selon modèle et logiciel, notamment les alias.",
      "دليل دعم مكيفات LG؛ تختلف الطرازات والبرمجيات خصوصاً الرموز البديلة.",
      "Guía LG de climatización; variantes según modelo y software, especialmente alias."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-ac-p7"
  },
  {
    "brand": "LG",
    "category": "ac",
    "code": "P8",
    "issue": "overheat",
    "source": "https://www.lg.com/us/support/help-library/lg-air-conditioner-guide-to-error-codes--20155047719306",
    "scope": [
      "LG air conditioner support guide; model and software variants differ, particularly display aliases.",
      "Guide LG climatiseurs ; variantes selon modèle et logiciel, notamment les alias.",
      "دليل دعم مكيفات LG؛ تختلف الطرازات والبرمجيات خصوصاً الرموز البديلة.",
      "Guía LG de climatización; variantes según modelo y software, especialmente alias."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-ac-p8"
  },
  {
    "brand": "LG",
    "category": "ac",
    "code": "CH66",
    "issue": "installationConnection",
    "source": "https://www.lg.com/us/support/help-library/lg-air-conditioner-guide-to-error-codes--20155047719306",
    "scope": [
      "LG air conditioner support guide; model and software variants differ, particularly display aliases.",
      "Guide LG climatiseurs ; variantes selon modèle et logiciel, notamment les alias.",
      "دليل دعم مكيفات LG؛ تختلف الطرازات والبرمجيات خصوصاً الرموز البديلة.",
      "Guía LG de climatización; variantes según modelo y software, especialmente alias."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-ac-ch66"
  },
  {
    "brand": "LG",
    "category": "ac",
    "code": "CH10",
    "issue": "indoorFan",
    "source": "https://www.lg.com/us/support/help-library/lg-air-conditioner-guide-to-error-codes--20155047719306",
    "scope": [
      "LG air conditioner support guide; model and software variants differ, particularly display aliases.",
      "Guide LG climatiseurs ; variantes selon modèle et logiciel, notamment les alias.",
      "دليل دعم مكيفات LG؛ تختلف الطرازات والبرمجيات خصوصاً الرموز البديلة.",
      "Guía LG de climatización; variantes según modelo y software, especialmente alias."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-ac-ch10"
  },
  {
    "brand": "LG",
    "category": "ac",
    "code": "E6",
    "issue": "indoorFan",
    "source": "https://www.lg.com/us/support/help-library/lg-air-conditioner-guide-to-error-codes--20155047719306",
    "scope": [
      "LG air conditioner support guide; model and software variants differ, particularly display aliases.",
      "Guide LG climatiseurs ; variantes selon modèle et logiciel, notamment les alias.",
      "دليل دعم مكيفات LG؛ تختلف الطرازات والبرمجيات خصوصاً الرموز البديلة.",
      "Guía LG de climatización; variantes según modelo y software, especialmente alias."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-ac-e6"
  },
  {
    "brand": "LG",
    "category": "ac",
    "code": "CH67",
    "issue": "outdoorFan",
    "source": "https://www.lg.com/us/support/help-library/lg-air-conditioner-guide-to-error-codes--20155047719306",
    "scope": [
      "LG air conditioner support guide; model and software variants differ, particularly display aliases.",
      "Guide LG climatiseurs ; variantes selon modèle et logiciel, notamment les alias.",
      "دليل دعم مكيفات LG؛ تختلف الطرازات والبرمجيات خصوصاً الرموز البديلة.",
      "Guía LG de climatización; variantes según modelo y software, especialmente alias."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-ac-ch67"
  },
  {
    "brand": "LG",
    "category": "ac",
    "code": "EF",
    "issue": "outdoorFan",
    "source": "https://www.lg.com/us/support/help-library/lg-air-conditioner-guide-to-error-codes--20155047719306",
    "scope": [
      "LG air conditioner support guide; model and software variants differ, particularly display aliases.",
      "Guide LG climatiseurs ; variantes selon modèle et logiciel, notamment les alias.",
      "دليل دعم مكيفات LG؛ تختلف الطرازات والبرمجيات خصوصاً الرموز البديلة.",
      "Guía LG de climatización; variantes según modelo y software, especialmente alias."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-ac-ef"
  },
  {
    "brand": "LG",
    "category": "ac",
    "code": "CH90",
    "issue": "testRun",
    "source": "https://www.lg.com/us/support/help-library/lg-air-conditioner-guide-to-error-codes--20155047719306",
    "scope": [
      "LG air conditioner support guide; model and software variants differ, particularly display aliases.",
      "Guide LG climatiseurs ; variantes selon modèle et logiciel, notamment les alias.",
      "دليل دعم مكيفات LG؛ تختلف الطرازات والبرمجيات خصوصاً الرموز البديلة.",
      "Guía LG de climatización; variantes según modelo y software, especialmente alias."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-ac-ch90"
  },
  {
    "brand": "LG",
    "category": "ac",
    "code": "CH91",
    "issue": "testRun",
    "source": "https://www.lg.com/us/support/help-library/lg-air-conditioner-guide-to-error-codes--20155047719306",
    "scope": [
      "LG air conditioner support guide; model and software variants differ, particularly display aliases.",
      "Guide LG climatiseurs ; variantes selon modèle et logiciel, notamment les alias.",
      "دليل دعم مكيفات LG؛ تختلف الطرازات والبرمجيات خصوصاً الرموز البديلة.",
      "Guía LG de climatización; variantes según modelo y software, especialmente alias."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-ac-ch91"
  },
  {
    "brand": "LG",
    "category": "ac",
    "code": "CH93",
    "issue": "communication",
    "source": "https://www.lg.com/us/support/help-library/lg-air-conditioner-guide-to-error-codes--20155047719306",
    "scope": [
      "LG air conditioner support guide; model and software variants differ, particularly display aliases.",
      "Guide LG climatiseurs ; variantes selon modèle et logiciel, notamment les alias.",
      "دليل دعم مكيفات LG؛ تختلف الطرازات والبرمجيات خصوصاً الرموز البديلة.",
      "Guía LG de climatización; variantes según modelo y software, especialmente alias."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-ac-ch93"
  },
  {
    "brand": "GE",
    "category": "dishwasher",
    "code": "C1",
    "issue": "drain",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16673",
    "scope": [
      "GE support for applicable electronic-control models; confirm the exact appliance manual.",
      "Assistance GE pour modèles électroniques concernés ; vérifiez la notice exacte.",
      "دعم GE للطرازات الإلكترونية المعنية؛ تحقق من الدليل الدقيق.",
      "Soporte GE para modelos electrónicos aplicables; confirma manual exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-dishwasher-c1"
  },
  {
    "brand": "GE",
    "category": "dishwasher",
    "code": "C2",
    "issue": "drain",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16673",
    "scope": [
      "GE support for applicable electronic-control models; confirm the exact appliance manual.",
      "Assistance GE pour modèles électroniques concernés ; vérifiez la notice exacte.",
      "دعم GE للطرازات الإلكترونية المعنية؛ تحقق من الدليل الدقيق.",
      "Soporte GE para modelos electrónicos aplicables; confirma manual exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-dishwasher-c2"
  },
  {
    "brand": "GE",
    "category": "dishwasher",
    "code": "C3",
    "issue": "drain",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16673",
    "scope": [
      "GE support for applicable electronic-control models; confirm the exact appliance manual.",
      "Assistance GE pour modèles électroniques concernés ; vérifiez la notice exacte.",
      "دعم GE للطرازات الإلكترونية المعنية؛ تحقق من الدليل الدقيق.",
      "Soporte GE para modelos electrónicos aplicables; confirma manual exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-dishwasher-c3"
  },
  {
    "brand": "GE",
    "category": "dishwasher",
    "code": "C4",
    "issue": "overflow",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16673",
    "scope": [
      "GE support for applicable electronic-control models; confirm the exact appliance manual.",
      "Assistance GE pour modèles électroniques concernés ; vérifiez la notice exacte.",
      "دعم GE للطرازات الإلكترونية المعنية؛ تحقق من الدليل الدقيق.",
      "Soporte GE para modelos electrónicos aplicables; confirma manual exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-dishwasher-c4"
  },
  {
    "brand": "GE",
    "category": "dishwasher",
    "code": "C5",
    "issue": "shortDrain",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16673",
    "scope": [
      "GE support for applicable electronic-control models; confirm the exact appliance manual.",
      "Assistance GE pour modèles électroniques concernés ; vérifiez la notice exacte.",
      "دعم GE للطرازات الإلكترونية المعنية؛ تحقق من الدليل الدقيق.",
      "Soporte GE para modelos electrónicos aplicables; confirma manual exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-dishwasher-c5"
  },
  {
    "brand": "GE",
    "category": "dishwasher",
    "code": "C6",
    "issue": "waterCold",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16673",
    "scope": [
      "GE support for applicable electronic-control models; confirm the exact appliance manual.",
      "Assistance GE pour modèles électroniques concernés ; vérifiez la notice exacte.",
      "دعم GE للطرازات الإلكترونية المعنية؛ تحقق من الدليل الدقيق.",
      "Soporte GE para modelos electrónicos aplicables; confirma manual exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-dishwasher-c6"
  },
  {
    "brand": "GE",
    "category": "dishwasher",
    "code": "C7",
    "issue": "sensor",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16673",
    "scope": [
      "GE support for applicable electronic-control models; confirm the exact appliance manual.",
      "Assistance GE pour modèles électroniques concernés ; vérifiez la notice exacte.",
      "دعم GE للطرازات الإلكترونية المعنية؛ تحقق من الدليل الدقيق.",
      "Soporte GE para modelos electrónicos aplicables; confirma manual exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-dishwasher-c7"
  },
  {
    "brand": "GE",
    "category": "dishwasher",
    "code": "C8",
    "issue": "dispenser",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16673",
    "scope": [
      "GE support for applicable electronic-control models; confirm the exact appliance manual.",
      "Assistance GE pour modèles électroniques concernés ; vérifiez la notice exacte.",
      "دعم GE للطرازات الإلكترونية المعنية؛ تحقق من الدليل الدقيق.",
      "Soporte GE para modelos electrónicos aplicables; confirma manual exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-dishwasher-c8"
  },
  {
    "brand": "GE",
    "category": "dishwasher",
    "code": "PF",
    "issue": "powerInterrupted",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16673",
    "scope": [
      "GE support for applicable electronic-control models; confirm the exact appliance manual.",
      "Assistance GE pour modèles électroniques concernés ; vérifiez la notice exacte.",
      "دعم GE للطرازات الإلكترونية المعنية؛ تحقق من الدليل الدقيق.",
      "Soporte GE para modelos electrónicos aplicables; confirma manual exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-dishwasher-pf"
  },
  {
    "brand": "GE",
    "category": "dishwasher",
    "code": "FTD",
    "issue": "drain",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16673",
    "scope": [
      "GE support for applicable electronic-control models; confirm the exact appliance manual.",
      "Assistance GE pour modèles électroniques concernés ; vérifiez la notice exacte.",
      "دعم GE للطرازات الإلكترونية المعنية؛ تحقق من الدليل الدقيق.",
      "Soporte GE para modelos electrónicos aplicables; confirma manual exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-dishwasher-ftd"
  },
  {
    "brand": "GE",
    "category": "dishwasher",
    "code": "F56",
    "issue": "drain",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16673",
    "scope": [
      "GE support for applicable electronic-control models; confirm the exact appliance manual.",
      "Assistance GE pour modèles électroniques concernés ; vérifiez la notice exacte.",
      "دعم GE للطرازات الإلكترونية المعنية؛ تحقق من الدليل الدقيق.",
      "Soporte GE para modelos electrónicos aplicables; confirma manual exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-dishwasher-f56"
  },
  {
    "brand": "GE",
    "category": "dishwasher",
    "code": "LEAK DETECTED",
    "issue": "leak",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16673",
    "scope": [
      "GE support for applicable electronic-control models; confirm the exact appliance manual.",
      "Assistance GE pour modèles électroniques concernés ; vérifiez la notice exacte.",
      "دعم GE للطرازات الإلكترونية المعنية؛ تحقق من الدليل الدقيق.",
      "Soporte GE para modelos electrónicos aplicables; confirma manual exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-dishwasher-leak-detected"
  },
  {
    "brand": "GE",
    "category": "dishwasher",
    "code": "H2O",
    "issue": "fill",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16673",
    "scope": [
      "GE support for applicable electronic-control models; confirm the exact appliance manual.",
      "Assistance GE pour modèles électroniques concernés ; vérifiez la notice exacte.",
      "دعم GE للطرازات الإلكترونية المعنية؛ تحقق من الدليل الدقيق.",
      "Soporte GE para modelos electrónicos aplicables; confirma manual exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-dishwasher-h2o"
  },
  {
    "brand": "GE",
    "category": "dishwasher",
    "code": "PrS",
    "issue": "pressure",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16673",
    "scope": [
      "GE support for applicable electronic-control models; confirm the exact appliance manual.",
      "Assistance GE pour modèles électroniques concernés ; vérifiez la notice exacte.",
      "دعم GE للطرازات الإلكترونية المعنية؛ تحقق من الدليل الدقيق.",
      "Soporte GE para modelos electrónicos aplicables; confirma manual exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-dishwasher-prs"
  },
  {
    "brand": "GE",
    "category": "washer",
    "code": "H2O SUPPLY",
    "issue": "fill",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=35949",
    "scope": [
      "GE support for applicable electronic-control models; confirm the exact appliance manual.",
      "Assistance GE pour modèles électroniques concernés ; vérifiez la notice exacte.",
      "دعم GE للطرازات الإلكترونية المعنية؛ تحقق من الدليل الدقيق.",
      "Soporte GE para modelos electrónicos aplicables; confirma manual exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-washer-h2o-supply"
  },
  {
    "brand": "GE",
    "category": "washer",
    "code": "IE",
    "issue": "fill",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=35949",
    "scope": [
      "GE support for applicable electronic-control models; confirm the exact appliance manual.",
      "Assistance GE pour modèles électroniques concernés ; vérifiez la notice exacte.",
      "دعم GE للطرازات الإلكترونية المعنية؛ تحقق من الدليل الدقيق.",
      "Soporte GE para modelos electrónicos aplicables; confirma manual exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-washer-ie"
  },
  {
    "brand": "Electrolux",
    "category": "dishwasher",
    "code": "i50",
    "issue": "washMotor",
    "source": "https://support.electrolux.co.uk/support-articles/article/dishwasher-displays-error-code-i50",
    "scope": [
      "Electrolux UK integrated and freestanding dishwasher support, i50 family; the specific component requires diagnosis.",
      "Assistance Electrolux Royaume-Uni lave-vaisselle intégrés et autonomes, famille i50 ; composant à diagnostiquer.",
      "دعم إلكترولوكس البريطاني لغسالات الصحون المدمجة والمستقلة، عائلة i50؛ يلزم تشخيص القطعة.",
      "Soporte Electrolux Reino Unido de lavavajillas integrados e independientes, familia i50; componente por diagnosticar."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-11",
    "slug": "electrolux-dishwasher-i50",
    "evidence_review": {
      "date": "2026-12-11",
      "section": "Applies to / Resolution",
      "scope": "manufacturer-listed display; exact model applicability must be checked"
    }
  },
  {
    "brand": "Electrolux",
    "category": "dishwasher",
    "code": "i51",
    "issue": "washMotor",
    "source": "https://support.electrolux.co.uk/support-articles/article/dishwasher-displays-error-code-i50",
    "scope": [
      "Electrolux UK integrated and freestanding dishwasher support, i50 family; the specific component requires diagnosis.",
      "Assistance Electrolux Royaume-Uni lave-vaisselle intégrés et autonomes, famille i50 ; composant à diagnostiquer.",
      "دعم إلكترولوكس البريطاني لغسالات الصحون المدمجة والمستقلة، عائلة i50؛ يلزم تشخيص القطعة.",
      "Soporte Electrolux Reino Unido de lavavajillas integrados e independientes, familia i50; componente por diagnosticar."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-11",
    "slug": "electrolux-dishwasher-i51",
    "evidence_review": {
      "date": "2026-12-11",
      "section": "Applies to / Resolution",
      "scope": "manufacturer-listed display; exact model applicability must be checked"
    }
  },
  {
    "brand": "Electrolux",
    "category": "dishwasher",
    "code": "i52",
    "issue": "washMotor",
    "source": "https://support.electrolux.co.uk/support-articles/article/dishwasher-displays-error-code-i50",
    "scope": [
      "Electrolux UK integrated and freestanding dishwasher support, i50 family; the specific component requires diagnosis.",
      "Assistance Electrolux Royaume-Uni lave-vaisselle intégrés et autonomes, famille i50 ; composant à diagnostiquer.",
      "دعم إلكترولوكس البريطاني لغسالات الصحون المدمجة والمستقلة، عائلة i50؛ يلزم تشخيص القطعة.",
      "Soporte Electrolux Reino Unido de lavavajillas integrados e independientes, familia i50; componente por diagnosticar."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-11",
    "slug": "electrolux-dishwasher-i52",
    "evidence_review": {
      "date": "2026-12-11",
      "section": "Applies to / Resolution",
      "scope": "manufacturer-listed display; exact model applicability must be checked"
    }
  },
  {
    "brand": "Electrolux",
    "category": "dishwasher",
    "code": "i53",
    "issue": "washMotor",
    "source": "https://support.electrolux.co.uk/support-articles/article/dishwasher-displays-error-code-i50",
    "scope": [
      "Electrolux UK integrated and freestanding dishwasher support, i50 family; the specific component requires diagnosis.",
      "Assistance Electrolux Royaume-Uni lave-vaisselle intégrés et autonomes, famille i50 ; composant à diagnostiquer.",
      "دعم إلكترولوكس البريطاني لغسالات الصحون المدمجة والمستقلة، عائلة i50؛ يلزم تشخيص القطعة.",
      "Soporte Electrolux Reino Unido de lavavajillas integrados e independientes, familia i50; componente por diagnosticar."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-11",
    "slug": "electrolux-dishwasher-i53",
    "evidence_review": {
      "date": "2026-12-11",
      "section": "Applies to / Resolution",
      "scope": "manufacturer-listed display; exact model applicability must be checked"
    }
  },
  {
    "brand": "Electrolux",
    "category": "dishwasher",
    "code": "i54",
    "issue": "washMotor",
    "source": "https://support.electrolux.co.uk/support-articles/article/dishwasher-displays-error-code-i50",
    "scope": [
      "Electrolux UK integrated and freestanding dishwasher support, i50 family; the specific component requires diagnosis.",
      "Assistance Electrolux Royaume-Uni lave-vaisselle intégrés et autonomes, famille i50 ; composant à diagnostiquer.",
      "دعم إلكترولوكس البريطاني لغسالات الصحون المدمجة والمستقلة، عائلة i50؛ يلزم تشخيص القطعة.",
      "Soporte Electrolux Reino Unido de lavavajillas integrados e independientes, familia i50; componente por diagnosticar."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-11",
    "slug": "electrolux-dishwasher-i54",
    "evidence_review": {
      "date": "2026-12-11",
      "section": "Applies to / Resolution",
      "scope": "manufacturer-listed display; exact model applicability must be checked"
    }
  },
  {
    "brand": "Electrolux",
    "category": "dishwasher",
    "code": "i55",
    "issue": "washMotor",
    "source": "https://support.electrolux.co.uk/support-articles/article/dishwasher-displays-error-code-i50",
    "scope": [
      "Electrolux UK integrated and freestanding dishwasher support, i50 family; the specific component requires diagnosis.",
      "Assistance Electrolux Royaume-Uni lave-vaisselle intégrés et autonomes, famille i50 ; composant à diagnostiquer.",
      "دعم إلكترولوكس البريطاني لغسالات الصحون المدمجة والمستقلة، عائلة i50؛ يلزم تشخيص القطعة.",
      "Soporte Electrolux Reino Unido de lavavajillas integrados e independientes, familia i50; componente por diagnosticar."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-11",
    "slug": "electrolux-dishwasher-i55",
    "evidence_review": {
      "date": "2026-12-11",
      "section": "Applies to / Resolution",
      "scope": "manufacturer-listed display; exact model applicability must be checked"
    }
  },
  {
    "brand": "Electrolux",
    "category": "dishwasher",
    "code": "i56",
    "issue": "washMotor",
    "source": "https://support.electrolux.co.uk/support-articles/article/dishwasher-displays-error-code-i50",
    "scope": [
      "Electrolux UK integrated and freestanding dishwasher support, i50 family; the specific component requires diagnosis.",
      "Assistance Electrolux Royaume-Uni lave-vaisselle intégrés et autonomes, famille i50 ; composant à diagnostiquer.",
      "دعم إلكترولوكس البريطاني لغسالات الصحون المدمجة والمستقلة، عائلة i50؛ يلزم تشخيص القطعة.",
      "Soporte Electrolux Reino Unido de lavavajillas integrados e independientes, familia i50; componente por diagnosticar."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-11",
    "slug": "electrolux-dishwasher-i56",
    "evidence_review": {
      "date": "2026-12-11",
      "section": "Applies to / Resolution",
      "scope": "manufacturer-listed display; exact model applicability must be checked"
    }
  },
  {
    "brand": "Electrolux",
    "category": "dishwasher",
    "code": "i57",
    "issue": "washMotor",
    "source": "https://support.electrolux.co.uk/support-articles/article/dishwasher-displays-error-code-i50",
    "scope": [
      "Electrolux UK integrated and freestanding dishwasher support, i50 family; the specific component requires diagnosis.",
      "Assistance Electrolux Royaume-Uni lave-vaisselle intégrés et autonomes, famille i50 ; composant à diagnostiquer.",
      "دعم إلكترولوكس البريطاني لغسالات الصحون المدمجة والمستقلة، عائلة i50؛ يلزم تشخيص القطعة.",
      "Soporte Electrolux Reino Unido de lavavajillas integrados e independientes, familia i50; componente por diagnosticar."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-11",
    "slug": "electrolux-dishwasher-i57",
    "evidence_review": {
      "date": "2026-12-11",
      "section": "Applies to / Resolution",
      "scope": "manufacturer-listed display; exact model applicability must be checked"
    }
  },
  {
    "brand": "Electrolux",
    "category": "dishwasher",
    "code": "i58",
    "issue": "washMotor",
    "source": "https://support.electrolux.co.uk/support-articles/article/dishwasher-displays-error-code-i50",
    "scope": [
      "Electrolux UK integrated and freestanding dishwasher support, i50 family; the specific component requires diagnosis.",
      "Assistance Electrolux Royaume-Uni lave-vaisselle intégrés et autonomes, famille i50 ; composant à diagnostiquer.",
      "دعم إلكترولوكس البريطاني لغسالات الصحون المدمجة والمستقلة، عائلة i50؛ يلزم تشخيص القطعة.",
      "Soporte Electrolux Reino Unido de lavavajillas integrados e independientes, familia i50; componente por diagnosticar."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-11",
    "slug": "electrolux-dishwasher-i58",
    "evidence_review": {
      "date": "2026-12-11",
      "section": "Applies to / Resolution",
      "scope": "manufacturer-listed display; exact model applicability must be checked"
    }
  },
  {
    "brand": "Electrolux",
    "category": "dishwasher",
    "code": "i59",
    "issue": "washMotor",
    "source": "https://support.electrolux.co.uk/support-articles/article/dishwasher-displays-error-code-i50",
    "scope": [
      "Electrolux UK integrated and freestanding dishwasher support, i50 family; the specific component requires diagnosis.",
      "Assistance Electrolux Royaume-Uni lave-vaisselle intégrés et autonomes, famille i50 ; composant à diagnostiquer.",
      "دعم إلكترولوكس البريطاني لغسالات الصحون المدمجة والمستقلة، عائلة i50؛ يلزم تشخيص القطعة.",
      "Soporte Electrolux Reino Unido de lavavajillas integrados e independientes, familia i50; componente por diagnosticar."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-11",
    "slug": "electrolux-dishwasher-i59",
    "evidence_review": {
      "date": "2026-12-11",
      "section": "Applies to / Resolution",
      "scope": "manufacturer-listed display; exact model applicability must be checked"
    }
  },
  {
    "brand": "Electrolux",
    "category": "dishwasher",
    "code": "i5A",
    "issue": "washMotor",
    "source": "https://support.electrolux.co.uk/support-articles/article/dishwasher-displays-error-code-i50",
    "scope": [
      "Electrolux UK integrated and freestanding dishwasher support, i50 family; the specific component requires diagnosis.",
      "Assistance Electrolux Royaume-Uni lave-vaisselle intégrés et autonomes, famille i50 ; composant à diagnostiquer.",
      "دعم إلكترولوكس البريطاني لغسالات الصحون المدمجة والمستقلة، عائلة i50؛ يلزم تشخيص القطعة.",
      "Soporte Electrolux Reino Unido de lavavajillas integrados e independientes, familia i50; componente por diagnosticar."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-11",
    "slug": "electrolux-dishwasher-i5a",
    "evidence_review": {
      "date": "2026-12-11",
      "section": "Applies to / Resolution",
      "scope": "manufacturer-listed display; exact model applicability must be checked"
    }
  },
  {
    "brand": "Electrolux",
    "category": "dishwasher",
    "code": "i5B",
    "issue": "washMotor",
    "source": "https://support.electrolux.co.uk/support-articles/article/dishwasher-displays-error-code-i50",
    "scope": [
      "Electrolux UK integrated and freestanding dishwasher support, i50 family; the specific component requires diagnosis.",
      "Assistance Electrolux Royaume-Uni lave-vaisselle intégrés et autonomes, famille i50 ; composant à diagnostiquer.",
      "دعم إلكترولوكس البريطاني لغسالات الصحون المدمجة والمستقلة، عائلة i50؛ يلزم تشخيص القطعة.",
      "Soporte Electrolux Reino Unido de lavavajillas integrados e independientes, familia i50; componente por diagnosticar."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-11",
    "slug": "electrolux-dishwasher-i5b",
    "evidence_review": {
      "date": "2026-12-11",
      "section": "Applies to / Resolution",
      "scope": "manufacturer-listed display; exact model applicability must be checked"
    }
  },
  {
    "brand": "Electrolux",
    "category": "dishwasher",
    "code": "i5H",
    "issue": "washMotor",
    "source": "https://support.electrolux.co.uk/support-articles/article/dishwasher-displays-error-code-i50",
    "scope": [
      "Electrolux UK integrated and freestanding dishwasher support, i50 family; the specific component requires diagnosis.",
      "Assistance Electrolux Royaume-Uni lave-vaisselle intégrés et autonomes, famille i50 ; composant à diagnostiquer.",
      "دعم إلكترولوكس البريطاني لغسالات الصحون المدمجة والمستقلة، عائلة i50؛ يلزم تشخيص القطعة.",
      "Soporte Electrolux Reino Unido de lavavajillas integrados e independientes, familia i50; componente por diagnosticar."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-11",
    "slug": "electrolux-dishwasher-i5h",
    "evidence_review": {
      "date": "2026-12-11",
      "section": "Applies to / Resolution",
      "scope": "manufacturer-listed display; exact model applicability must be checked"
    }
  },
  {
    "brand": "Electrolux",
    "category": "dishwasher",
    "code": "i5C",
    "issue": "washMotor",
    "source": "https://support.electrolux.co.uk/support-articles/article/dishwasher-displays-error-code-i50",
    "scope": [
      "Electrolux UK integrated and freestanding dishwasher support, i50 family; the specific component requires diagnosis.",
      "Assistance Electrolux Royaume-Uni lave-vaisselle intégrés et autonomes, famille i50 ; composant à diagnostiquer.",
      "دعم إلكترولوكس البريطاني لغسالات الصحون المدمجة والمستقلة، عائلة i50؛ يلزم تشخيص القطعة.",
      "Soporte Electrolux Reino Unido de lavavajillas integrados e independientes, familia i50; componente por diagnosticar."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-11",
    "slug": "electrolux-dishwasher-i5c",
    "evidence_review": {
      "date": "2026-12-11",
      "section": "Applies to / Resolution",
      "scope": "manufacturer-listed display; exact model applicability must be checked"
    }
  },
  {
    "brand": "Electrolux",
    "category": "dishwasher",
    "code": "i5D",
    "issue": "washMotor",
    "source": "https://support.electrolux.co.uk/support-articles/article/dishwasher-displays-error-code-i50",
    "scope": [
      "Electrolux UK integrated and freestanding dishwasher support, i50 family; the specific component requires diagnosis.",
      "Assistance Electrolux Royaume-Uni lave-vaisselle intégrés et autonomes, famille i50 ; composant à diagnostiquer.",
      "دعم إلكترولوكس البريطاني لغسالات الصحون المدمجة والمستقلة، عائلة i50؛ يلزم تشخيص القطعة.",
      "Soporte Electrolux Reino Unido de lavavajillas integrados e independientes, familia i50; componente por diagnosticar."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-11",
    "slug": "electrolux-dishwasher-i5d",
    "evidence_review": {
      "date": "2026-12-11",
      "section": "Applies to / Resolution",
      "scope": "manufacturer-listed display; exact model applicability must be checked"
    }
  },
  {
    "brand": "Electrolux",
    "category": "dishwasher",
    "code": "i5E",
    "issue": "washMotor",
    "source": "https://support.electrolux.co.uk/support-articles/article/dishwasher-displays-error-code-i50",
    "scope": [
      "Electrolux UK integrated and freestanding dishwasher support, i50 family; the specific component requires diagnosis.",
      "Assistance Electrolux Royaume-Uni lave-vaisselle intégrés et autonomes, famille i50 ; composant à diagnostiquer.",
      "دعم إلكترولوكس البريطاني لغسالات الصحون المدمجة والمستقلة، عائلة i50؛ يلزم تشخيص القطعة.",
      "Soporte Electrolux Reino Unido de lavavajillas integrados e independientes, familia i50; componente por diagnosticar."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-11",
    "slug": "electrolux-dishwasher-i5e",
    "evidence_review": {
      "date": "2026-12-11",
      "section": "Applies to / Resolution",
      "scope": "manufacturer-listed display; exact model applicability must be checked"
    }
  },
  {
    "brand": "Electrolux",
    "category": "dishwasher",
    "code": "i5F",
    "issue": "washMotor",
    "source": "https://support.electrolux.co.uk/support-articles/article/dishwasher-displays-error-code-i50",
    "scope": [
      "Electrolux UK integrated and freestanding dishwasher support, i50 family; the specific component requires diagnosis.",
      "Assistance Electrolux Royaume-Uni lave-vaisselle intégrés et autonomes, famille i50 ; composant à diagnostiquer.",
      "دعم إلكترولوكس البريطاني لغسالات الصحون المدمجة والمستقلة، عائلة i50؛ يلزم تشخيص القطعة.",
      "Soporte Electrolux Reino Unido de lavavajillas integrados e independientes, familia i50; componente por diagnosticar."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-11",
    "slug": "electrolux-dishwasher-i5f",
    "evidence_review": {
      "date": "2026-12-11",
      "section": "Applies to / Resolution",
      "scope": "manufacturer-listed display; exact model applicability must be checked"
    }
  },
  {
    "brand": "Siemens",
    "category": "dishwasher",
    "code": "E01",
    "issue": "control",
    "source": "https://www.siemens-home.bsh-group.com/ie/customer-service/support/troubleshooting/problems/dishcare/dishcare-error-codes",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-dishwasher-e01"
  },
  {
    "brand": "Siemens",
    "category": "dishwasher",
    "code": "E02",
    "issue": "control",
    "source": "https://www.siemens-home.bsh-group.com/ie/customer-service/support/troubleshooting/problems/dishcare/dishcare-error-codes",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-dishwasher-e02"
  },
  {
    "brand": "Siemens",
    "category": "dishwasher",
    "code": "E03",
    "issue": "control",
    "source": "https://www.siemens-home.bsh-group.com/ie/customer-service/support/troubleshooting/problems/dishcare/dishcare-error-codes",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-dishwasher-e03"
  },
  {
    "brand": "Siemens",
    "category": "dishwasher",
    "code": "E04",
    "issue": "control",
    "source": "https://www.siemens-home.bsh-group.com/ie/customer-service/support/troubleshooting/problems/dishcare/dishcare-error-codes",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-dishwasher-e04"
  },
  {
    "brand": "Siemens",
    "category": "dishwasher",
    "code": "E05",
    "issue": "control",
    "source": "https://www.siemens-home.bsh-group.com/ie/customer-service/support/troubleshooting/problems/dishcare/dishcare-error-codes",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-dishwasher-e05"
  },
  {
    "brand": "Siemens",
    "category": "dishwasher",
    "code": "E06",
    "issue": "doorSensor",
    "source": "https://www.siemens-home.bsh-group.com/ie/customer-service/support/troubleshooting/problems/dishcare/dishcare-error-codes",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-dishwasher-e06"
  },
  {
    "brand": "Siemens",
    "category": "dishwasher",
    "code": "E07",
    "issue": "dryerSystem",
    "source": "https://www.siemens-home.bsh-group.com/ie/customer-service/support/troubleshooting/problems/dishcare/dishcare-error-codes",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-dishwasher-e07"
  },
  {
    "brand": "Siemens",
    "category": "dishwasher",
    "code": "E08",
    "issue": "lowRinse",
    "source": "https://www.siemens-home.bsh-group.com/ie/customer-service/support/troubleshooting/problems/dishcare/dishcare-error-codes",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-dishwasher-e08"
  },
  {
    "brand": "Siemens",
    "category": "dishwasher",
    "code": "E09",
    "issue": "heat",
    "source": "https://www.siemens-home.bsh-group.com/ie/customer-service/support/troubleshooting/problems/dishcare/dishcare-error-codes",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-dishwasher-e09"
  },
  {
    "brand": "Siemens",
    "category": "dishwasher",
    "code": "E11",
    "issue": "heat",
    "source": "https://www.siemens-home.bsh-group.com/ie/customer-service/support/troubleshooting/problems/dishcare/dishcare-error-codes",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-dishwasher-e11"
  },
  {
    "brand": "Siemens",
    "category": "dishwasher",
    "code": "E10",
    "issue": "dryerSystem",
    "source": "https://www.siemens-home.bsh-group.com/ie/customer-service/support/troubleshooting/problems/dishcare/dishcare-error-codes",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-dishwasher-e10"
  },
  {
    "brand": "Siemens",
    "category": "dishwasher",
    "code": "E12",
    "issue": "scaleHeat",
    "source": "https://www.siemens-home.bsh-group.com/ie/customer-service/support/troubleshooting/problems/dishcare/dishcare-error-codes",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-dishwasher-e12"
  },
  {
    "brand": "Siemens",
    "category": "dishwasher",
    "code": "E14",
    "issue": "fill",
    "source": "https://www.siemens-home.bsh-group.com/ie/customer-service/support/troubleshooting/problems/dishcare/dishcare-error-codes",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-dishwasher-e14"
  },
  {
    "brand": "Siemens",
    "category": "dishwasher",
    "code": "E15",
    "issue": "leak",
    "source": "https://www.siemens-home.bsh-group.com/ie/customer-service/support/troubleshooting/problems/dishcare/dishcare-error-codes",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-dishwasher-e15"
  },
  {
    "brand": "Siemens",
    "category": "dishwasher",
    "code": "E16",
    "issue": "fill",
    "source": "https://www.siemens-home.bsh-group.com/ie/customer-service/support/troubleshooting/problems/dishcare/dishcare-error-codes",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-dishwasher-e16"
  },
  {
    "brand": "Siemens",
    "category": "dishwasher",
    "code": "E18",
    "issue": "fill",
    "source": "https://www.siemens-home.bsh-group.com/ie/customer-service/support/troubleshooting/problems/dishcare/dishcare-error-codes",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-dishwasher-e18"
  },
  {
    "brand": "Siemens",
    "category": "dishwasher",
    "code": "E19",
    "issue": "dispenser",
    "source": "https://www.siemens-home.bsh-group.com/ie/customer-service/support/troubleshooting/problems/dishcare/dishcare-error-codes",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-dishwasher-e19"
  },
  {
    "brand": "Siemens",
    "category": "dishwasher",
    "code": "E20",
    "issue": "siemensCirculation",
    "source": "https://www.siemens-home.bsh-group.com/fr/nos-services/aide-en-ligne/aide-en-ligne/lave-vaisselle/codes-erreur",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-11",
    "slug": "siemens-dishwasher-e20",
    "evidence_review": {
      "date": "2026-12-11",
      "section": "E20 ou E21",
      "scope": "manufacturer-listed display; exact model applicability must be checked"
    }
  },
  {
    "brand": "Siemens",
    "category": "dishwasher",
    "code": "E21",
    "issue": "siemensCirculation",
    "source": "https://www.siemens-home.bsh-group.com/fr/nos-services/aide-en-ligne/aide-en-ligne/lave-vaisselle/codes-erreur",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-11",
    "slug": "siemens-dishwasher-e21",
    "evidence_review": {
      "date": "2026-12-11",
      "section": "E20 ou E21",
      "scope": "manufacturer-listed display; exact model applicability must be checked"
    }
  },
  {
    "brand": "Siemens",
    "category": "dishwasher",
    "code": "E22",
    "issue": "filter",
    "source": "https://www.siemens-home.bsh-group.com/ie/customer-service/support/troubleshooting/problems/dishcare/dishcare-error-codes",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-dishwasher-e22"
  },
  {
    "brand": "Siemens",
    "category": "dishwasher",
    "code": "E23",
    "issue": "drainMotor",
    "source": "https://www.siemens-home.bsh-group.com/ie/customer-service/support/troubleshooting/problems/dishcare/dishcare-error-codes",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-dishwasher-e23"
  },
  {
    "brand": "Siemens",
    "category": "dishwasher",
    "code": "E26",
    "issue": "waterCircuit",
    "source": "https://www.siemens-home.bsh-group.com/ie/customer-service/support/troubleshooting/problems/dishcare/dishcare-error-codes",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-dishwasher-e26"
  },
  {
    "brand": "Siemens",
    "category": "washer",
    "code": "E16",
    "issue": "door",
    "source": "https://www.siemens-home.bsh-group.com/ae/customer-service/support/troubleshooting/washing-machines/error-codes-symbols",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-washer-e16"
  },
  {
    "brand": "Siemens",
    "category": "washer",
    "code": "F16",
    "issue": "door",
    "source": "https://www.siemens-home.bsh-group.com/ae/customer-service/support/troubleshooting/washing-machines/error-codes-symbols",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-washer-f16"
  },
  {
    "brand": "Siemens",
    "category": "washer",
    "code": "E17",
    "issue": "fill",
    "source": "https://www.siemens-home.bsh-group.com/ae/customer-service/support/troubleshooting/washing-machines/error-codes-symbols",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-washer-e17"
  },
  {
    "brand": "Siemens",
    "category": "washer",
    "code": "F17",
    "issue": "fill",
    "source": "https://www.siemens-home.bsh-group.com/ae/customer-service/support/troubleshooting/washing-machines/error-codes-symbols",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-washer-f17"
  },
  {
    "brand": "Siemens",
    "category": "washer",
    "code": "E18",
    "issue": "drain",
    "source": "https://www.siemens-home.bsh-group.com/ae/customer-service/support/troubleshooting/washing-machines/error-codes-symbols",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-washer-e18"
  },
  {
    "brand": "Siemens",
    "category": "washer",
    "code": "F18",
    "issue": "drain",
    "source": "https://www.siemens-home.bsh-group.com/ae/customer-service/support/troubleshooting/washing-machines/error-codes-symbols",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-washer-f18"
  },
  {
    "brand": "Siemens",
    "category": "washer",
    "code": "E19",
    "issue": "heat",
    "source": "https://www.siemens-home.bsh-group.com/ae/customer-service/support/troubleshooting/washing-machines/error-codes-symbols",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-washer-e19"
  },
  {
    "brand": "Siemens",
    "category": "washer",
    "code": "F19",
    "issue": "heat",
    "source": "https://www.siemens-home.bsh-group.com/ae/customer-service/support/troubleshooting/washing-machines/error-codes-symbols",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-washer-f19"
  },
  {
    "brand": "Siemens",
    "category": "washer",
    "code": "E20",
    "issue": "overheat",
    "source": "https://www.siemens-home.bsh-group.com/ae/customer-service/support/troubleshooting/washing-machines/error-codes-symbols",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-washer-e20"
  },
  {
    "brand": "Siemens",
    "category": "washer",
    "code": "F20",
    "issue": "overheat",
    "source": "https://www.siemens-home.bsh-group.com/ae/customer-service/support/troubleshooting/washing-machines/error-codes-symbols",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-washer-f20"
  },
  {
    "brand": "Siemens",
    "category": "washer",
    "code": "E23",
    "issue": "leak",
    "source": "https://www.siemens-home.bsh-group.com/ae/customer-service/support/troubleshooting/washing-machines/error-codes-symbols",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-washer-e23"
  },
  {
    "brand": "Siemens",
    "category": "washer",
    "code": "E25",
    "issue": "turbidity",
    "source": "https://www.siemens-home.bsh-group.com/ae/customer-service/support/troubleshooting/washing-machines/error-codes-symbols",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-washer-e25"
  },
  {
    "brand": "Siemens",
    "category": "washer",
    "code": "F25",
    "issue": "turbidity",
    "source": "https://www.siemens-home.bsh-group.com/ae/customer-service/support/troubleshooting/washing-machines/error-codes-symbols",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-washer-f25"
  },
  {
    "brand": "Siemens",
    "category": "washer",
    "code": "E26",
    "issue": "pressure",
    "source": "https://www.siemens-home.bsh-group.com/ae/customer-service/support/troubleshooting/washing-machines/error-codes-symbols",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-washer-e26"
  },
  {
    "brand": "Siemens",
    "category": "washer",
    "code": "F26",
    "issue": "pressure",
    "source": "https://www.siemens-home.bsh-group.com/ae/customer-service/support/troubleshooting/washing-machines/error-codes-symbols",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-washer-f26"
  },
  {
    "brand": "Siemens",
    "category": "washer",
    "code": "E27",
    "issue": "pressure",
    "source": "https://www.siemens-home.bsh-group.com/ae/customer-service/support/troubleshooting/washing-machines/error-codes-symbols",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-washer-e27"
  },
  {
    "brand": "Siemens",
    "category": "washer",
    "code": "F27",
    "issue": "pressure",
    "source": "https://www.siemens-home.bsh-group.com/ae/customer-service/support/troubleshooting/washing-machines/error-codes-symbols",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-washer-f27"
  },
  {
    "brand": "Siemens",
    "category": "washer",
    "code": "E29",
    "issue": "fill",
    "source": "https://www.siemens-home.bsh-group.com/ae/customer-service/support/troubleshooting/washing-machines/error-codes-symbols",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-washer-e29"
  },
  {
    "brand": "Siemens",
    "category": "washer",
    "code": "E33",
    "issue": "suds",
    "source": "https://www.siemens-home.bsh-group.com/ae/customer-service/support/troubleshooting/washing-machines/error-codes-symbols",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-washer-e33"
  },
  {
    "brand": "Siemens",
    "category": "washer",
    "code": "E34",
    "issue": "door",
    "source": "https://www.siemens-home.bsh-group.com/ae/customer-service/support/troubleshooting/washing-machines/error-codes-symbols",
    "scope": [
      "Siemens support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Siemens ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Siemens؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Siemens; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-washer-e34"
  },
  {
    "brand": "Bosch",
    "category": "washer",
    "code": "E16",
    "issue": "door",
    "source": "https://www.bosch-home.com/us/en/c/spotlight/blt6c1ab9aa05023c1f/tips-and-tricks-washer-error-codes",
    "scope": [
      "Bosch support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Bosch ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Bosch؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Bosch; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-washer-e16"
  },
  {
    "brand": "Bosch",
    "category": "washer",
    "code": "F16",
    "issue": "door",
    "source": "https://www.bosch-home.com/us/en/c/spotlight/blt6c1ab9aa05023c1f/tips-and-tricks-washer-error-codes",
    "scope": [
      "Bosch support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Bosch ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Bosch؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Bosch; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-washer-f16"
  },
  {
    "brand": "Bosch",
    "category": "washer",
    "code": "E19",
    "issue": "heat",
    "source": "https://www.bosch-home.com/us/en/c/spotlight/blt6c1ab9aa05023c1f/tips-and-tricks-washer-error-codes",
    "scope": [
      "Bosch support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Bosch ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Bosch؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Bosch; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-washer-e19"
  },
  {
    "brand": "Bosch",
    "category": "washer",
    "code": "F19",
    "issue": "heat",
    "source": "https://www.bosch-home.com/us/en/c/spotlight/blt6c1ab9aa05023c1f/tips-and-tricks-washer-error-codes",
    "scope": [
      "Bosch support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Bosch ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Bosch؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Bosch; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-washer-f19"
  },
  {
    "brand": "Bosch",
    "category": "washer",
    "code": "E20",
    "issue": "overheat",
    "source": "https://www.bosch-home.com/us/en/c/spotlight/blt6c1ab9aa05023c1f/tips-and-tricks-washer-error-codes",
    "scope": [
      "Bosch support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Bosch ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Bosch؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Bosch; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-washer-e20"
  },
  {
    "brand": "Bosch",
    "category": "washer",
    "code": "F20",
    "issue": "overheat",
    "source": "https://www.bosch-home.com/us/en/c/spotlight/blt6c1ab9aa05023c1f/tips-and-tricks-washer-error-codes",
    "scope": [
      "Bosch support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Bosch ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Bosch؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Bosch; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-washer-f20"
  },
  {
    "brand": "Bosch",
    "category": "washer",
    "code": "E23",
    "issue": "leak",
    "source": "https://www.bosch-home.com/us/en/c/spotlight/blt6c1ab9aa05023c1f/tips-and-tricks-washer-error-codes",
    "scope": [
      "Bosch support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Bosch ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Bosch؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Bosch; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-washer-e23"
  },
  {
    "brand": "Bosch",
    "category": "washer",
    "code": "F23",
    "issue": "leak",
    "source": "https://www.bosch-home.com/us/en/c/spotlight/blt6c1ab9aa05023c1f/tips-and-tricks-washer-error-codes",
    "scope": [
      "Bosch support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Bosch ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Bosch؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Bosch; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-washer-f23"
  },
  {
    "brand": "Bosch",
    "category": "washer",
    "code": "E25",
    "issue": "turbidity",
    "source": "https://www.bosch-home.com/us/en/c/spotlight/blt6c1ab9aa05023c1f/tips-and-tricks-washer-error-codes",
    "scope": [
      "Bosch support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Bosch ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Bosch؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Bosch; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-washer-e25"
  },
  {
    "brand": "Bosch",
    "category": "washer",
    "code": "F25",
    "issue": "turbidity",
    "source": "https://www.bosch-home.com/us/en/c/spotlight/blt6c1ab9aa05023c1f/tips-and-tricks-washer-error-codes",
    "scope": [
      "Bosch support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Bosch ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Bosch؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Bosch; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-washer-f25"
  },
  {
    "brand": "Bosch",
    "category": "washer",
    "code": "E26",
    "issue": "pressure",
    "source": "https://www.bosch-home.com/us/en/c/spotlight/blt6c1ab9aa05023c1f/tips-and-tricks-washer-error-codes",
    "scope": [
      "Bosch support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Bosch ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Bosch؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Bosch; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-washer-e26"
  },
  {
    "brand": "Bosch",
    "category": "washer",
    "code": "F26",
    "issue": "pressure",
    "source": "https://www.bosch-home.com/us/en/c/spotlight/blt6c1ab9aa05023c1f/tips-and-tricks-washer-error-codes",
    "scope": [
      "Bosch support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Bosch ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Bosch؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Bosch; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-washer-f26"
  },
  {
    "brand": "Bosch",
    "category": "washer",
    "code": "E17",
    "issue": "fill",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/washers/",
    "scope": [
      "Bosch support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Bosch ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Bosch؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Bosch; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-washer-e17"
  },
  {
    "brand": "Bosch",
    "category": "washer",
    "code": "F17",
    "issue": "fill",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/washers/",
    "scope": [
      "Bosch support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Bosch ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Bosch؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Bosch; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-washer-f17"
  },
  {
    "brand": "Bosch",
    "category": "washer",
    "code": "F29",
    "issue": "fill",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/washers/",
    "scope": [
      "Bosch support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Bosch ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Bosch؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Bosch; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-washer-f29"
  },
  {
    "brand": "Bosch",
    "category": "washer",
    "code": "E34",
    "issue": "door",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/washers/",
    "scope": [
      "Bosch support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Bosch ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Bosch؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Bosch; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-washer-e34"
  },
  {
    "brand": "Bosch",
    "category": "washer",
    "code": "F34",
    "issue": "door",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/washers/",
    "scope": [
      "Bosch support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Bosch ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Bosch؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Bosch; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-washer-f34"
  },
  {
    "brand": "Bosch",
    "category": "washer",
    "code": "E32",
    "issue": "balance",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/washers/",
    "scope": [
      "Bosch support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Bosch ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Bosch؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Bosch; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-washer-e32"
  },
  {
    "brand": "Bosch",
    "category": "washer",
    "code": "F32",
    "issue": "balance",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/washers/",
    "scope": [
      "Bosch support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Bosch ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Bosch؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Bosch; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-washer-f32"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E01",
    "issue": "motorCircuit",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/dishwashers/",
    "scope": [
      "Bosch support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Bosch ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Bosch؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Bosch; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e01"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E02",
    "issue": "control",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/dishwashers/",
    "scope": [
      "Bosch support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Bosch ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Bosch؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Bosch; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e02"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E03",
    "issue": "control",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/dishwashers/",
    "scope": [
      "Bosch support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Bosch ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Bosch؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Bosch; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e03"
  },
  {
    "brand": "Samsung",
    "category": "fridge",
    "code": "8E",
    "issue": "iceSensor",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10007315/",
    "scope": [
      "Samsung support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Samsung ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Samsung؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Samsung; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-fridge-8e"
  },
  {
    "brand": "Samsung",
    "category": "fridge",
    "code": "14E",
    "issue": "iceSensor",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10007315/",
    "scope": [
      "Samsung support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Samsung ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Samsung؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Samsung; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-fridge-14e"
  },
  {
    "brand": "Samsung",
    "category": "fridge",
    "code": "33E",
    "issue": "iceHeater",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10007315/",
    "scope": [
      "Samsung support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Samsung ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Samsung؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Samsung; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-fridge-33e"
  },
  {
    "brand": "Samsung",
    "category": "fridge",
    "code": "39E",
    "issue": "iceFunction",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10007315/",
    "scope": [
      "Samsung support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Samsung ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Samsung؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Samsung; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-fridge-39e"
  },
  {
    "brand": "Samsung",
    "category": "fridge",
    "code": "39C",
    "issue": "iceFunction",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10007315/",
    "scope": [
      "Samsung support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Samsung ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Samsung؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Samsung; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-fridge-39c"
  },
  {
    "brand": "Samsung",
    "category": "fridge",
    "code": "40E",
    "issue": "iceFan",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10007315/",
    "scope": [
      "Samsung support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Samsung ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Samsung؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Samsung; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-fridge-40e"
  },
  {
    "brand": "Samsung",
    "category": "fridge",
    "code": "40C",
    "issue": "iceFan",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10007315/",
    "scope": [
      "Samsung support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Samsung ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Samsung؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Samsung; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-fridge-40c"
  },
  {
    "brand": "Samsung",
    "category": "fridge",
    "code": "84C",
    "issue": "compressor",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10007315/",
    "scope": [
      "Samsung support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Samsung ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Samsung؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Samsung; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-fridge-84c"
  },
  {
    "brand": "Samsung",
    "category": "fridge",
    "code": "41C",
    "issue": "hubSoftware",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10007315/",
    "scope": [
      "Samsung support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Samsung ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Samsung؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Samsung; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-fridge-41c"
  },
  {
    "brand": "Samsung",
    "category": "fridge",
    "code": "76C",
    "issue": "autofillWater",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10007315/",
    "scope": [
      "Samsung support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Samsung ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Samsung؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Samsung; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-fridge-76c"
  },
  {
    "brand": "Samsung",
    "category": "fridge",
    "code": "85C",
    "issue": "voltageLow",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10007315/",
    "scope": [
      "Samsung support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Samsung ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Samsung؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Samsung; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-fridge-85c"
  },
  {
    "brand": "Samsung",
    "category": "fridge",
    "code": "88 88",
    "issue": "voltage",
    "source": "https://www.samsung.com/us/support/troubleshoot/TSG10007315/",
    "scope": [
      "Samsung support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Samsung ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Samsung؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Samsung; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-fridge-88-88"
  },
  {
    "brand": "Whirlpool",
    "category": "washer",
    "code": "LO FL",
    "issue": "fill",
    "source": "https://producthelp.whirlpool.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Front_Load_Washers",
    "scope": [
      "Whirlpool support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Whirlpool ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Whirlpool؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Whirlpool; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "whirlpool-washer-lo-fl"
  },
  {
    "brand": "Whirlpool",
    "category": "washer",
    "code": "Sud",
    "issue": "suds",
    "source": "https://producthelp.whirlpool.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Front_Load_Washers",
    "scope": [
      "Whirlpool support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Whirlpool ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Whirlpool؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Whirlpool; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "whirlpool-washer-sud"
  },
  {
    "brand": "Whirlpool",
    "category": "washer",
    "code": "Sd",
    "issue": "suds",
    "source": "https://producthelp.whirlpool.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Front_Load_Washers",
    "scope": [
      "Whirlpool support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Whirlpool ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Whirlpool؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Whirlpool; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "whirlpool-washer-sd"
  },
  {
    "brand": "Maytag",
    "category": "washer",
    "code": "LO FL",
    "issue": "fill",
    "source": "https://producthelp.maytag.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Front_Load_Washer_Door_Will_Not_Open",
    "scope": [
      "Maytag support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Maytag ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Maytag؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Maytag; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-washer-lo-fl"
  },
  {
    "brand": "Whirlpool",
    "category": "washer",
    "code": "F5 E3",
    "issue": "door",
    "source": "https://producthelp.whirlpool.com/Laundry/Washers/Front_Load_Washers/Error_Codes/%2522F%2522_Error_Codes/F5_E3_-_Front_Load_Washer",
    "scope": [
      "Whirlpool support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Whirlpool ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Whirlpool؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Whirlpool; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "whirlpool-washer-f5-e3"
  },
  {
    "brand": "Maytag",
    "category": "washer",
    "code": "F5 E3",
    "issue": "door",
    "source": "https://producthelp.maytag.com/Laundry/Washers/Front_Load_Washers/Error_Codes/%2522F%2522_Error_Codes/F5_E3_-_Front_Load_Washer",
    "scope": [
      "Maytag support article; applies only to models covered by the linked guide. Confirm the exact model and display.",
      "Assistance Maytag ; uniquement modèles couverts par le guide. Vérifiez le modèle et l’affichage exacts.",
      "دعم Maytag؛ فقط للطرازات المشمولة بالدليل. تحقق من الطراز والرمز الدقيقين.",
      "Soporte Maytag; solo modelos incluidos en la guía. Confirma modelo y pantalla exactos."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-washer-f5-e3"
  },
  {
    "brand": "Siemens",
    "category": "dishwasher",
    "code": "E24",
    "issue": "drain",
    "source": "https://www.siemens-home.bsh-group.com/ie/customer-service/support/troubleshooting/problems/dishcare/dishcare-error-codes",
    "scope": [
      "Siemens Ireland dishwasher support",
      "Assistance Siemens lave-vaisselle ; confirmer le modèle.",
      "دعم سيمنز غسالات الصحون؛ تحقق من الطراز.",
      "Soporte Siemens lavavajillas; confirma modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-dishwasher-e24"
  },
  {
    "brand": "Siemens",
    "category": "dishwasher",
    "code": "E25",
    "issue": "drain",
    "source": "https://www.siemens-home.bsh-group.com/ie/customer-service/support/troubleshooting/problems/dishcare/dishcare-error-codes",
    "scope": [
      "Siemens Ireland dishwasher support",
      "Assistance Siemens lave-vaisselle ; confirmer le modèle.",
      "دعم سيمنز غسالات الصحون؛ تحقق من الطراز.",
      "Soporte Siemens lavavajillas; confirma modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-dishwasher-e25"
  },
  {
    "brand": "Siemens",
    "category": "dishwasher",
    "code": "E27",
    "issue": "voltageLow",
    "source": "https://www.siemens-home.bsh-group.com/ie/customer-service/support/troubleshooting/problems/dishcare/dishcare-error-codes",
    "scope": [
      "Siemens Ireland dishwasher support",
      "Assistance Siemens lave-vaisselle ; confirmer le modèle.",
      "دعم سيمنز غسالات الصحون؛ تحقق من الطراز.",
      "Soporte Siemens lavavajillas; confirma modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-dishwasher-e27"
  },
  {
    "brand": "Siemens",
    "category": "dishwasher",
    "code": "E31",
    "issue": "dryerSystem",
    "source": "https://www.siemens-home.bsh-group.com/ie/customer-service/support/troubleshooting/problems/dishcare/dishcare-error-codes",
    "scope": [
      "Siemens Ireland dishwasher support",
      "Assistance Siemens lave-vaisselle ; confirmer le modèle.",
      "دعم سيمنز غسالات الصحون؛ تحقق من الطراز.",
      "Soporte Siemens lavavajillas; confirma modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-dishwasher-e31"
  },
  {
    "brand": "Siemens",
    "category": "washer",
    "code": "E32",
    "issue": "balance",
    "source": "https://www.siemens-home.bsh-group.com/ae/customer-service/support/troubleshooting/washing-machines/error-codes-symbols",
    "scope": [
      "Siemens UAE washing machine support",
      "Assistance Siemens lave-linge ; confirmer le modèle.",
      "دعم سيمنز غسالات الملابس؛ تحقق من الطراز.",
      "Soporte Siemens lavadoras; confirma modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "siemens-washer-e32"
  },
  {
    "brand": "Samsung",
    "category": "fridge",
    "code": "41",
    "issue": "hubFlashing",
    "source": "https://www.samsung.com/ca/support/home-appliances/samsung-refrigerator-error-codes/",
    "scope": [
      "Samsung Canada Family Hub; applies only when interior blue lights flash",
      "Samsung Canada Family Hub : uniquement avec voyants bleus intérieurs clignotants.",
      "سامسونج كندا Family Hub: فقط مع وميض الأضواء الزرقاء الداخلية.",
      "Samsung Canadá Family Hub: solo con luces azules interiores parpadeantes."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-fridge-41"
  },
  {
    "brand": "Samsung",
    "category": "fridge",
    "code": "42",
    "issue": "hubFlashing",
    "source": "https://www.samsung.com/ca/support/home-appliances/samsung-refrigerator-error-codes/",
    "scope": [
      "Samsung Canada Family Hub; applies only when interior blue lights flash",
      "Samsung Canada Family Hub : uniquement avec voyants bleus intérieurs clignotants.",
      "سامسونج كندا Family Hub: فقط مع وميض الأضواء الزرقاء الداخلية.",
      "Samsung Canadá Family Hub: solo con luces azules interiores parpadeantes."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-fridge-42"
  },
  {
    "brand": "Samsung",
    "category": "fridge",
    "code": "5C",
    "issue": "defrostSensor",
    "source": "https://support-cacyber.samsung.com/cacyber/popup/iframe/pop_troubleshooting_fr.jsp?idx=899001&lang=ca&modelcode=RF32FMQDBSR%2FAA&modelname=&session_id=2YFXJM6T_qLzOeAIr3rI-GlfsqLBvN6E7IZSWQHg5BJIfZxdQ_ZB%21531840462%21NONE%211697974111891",
    "scope": [
      "Samsung RF32FMQDBSR/AA support reference",
      "Assistance Samsung RF32FMQDBSR/AA ; confirmer le modèle.",
      "دعم سامسونج RF32FMQDBSR/AA؛ تحقق من الطراز.",
      "Soporte Samsung RF32FMQDBSR/AA; confirma modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "samsung-fridge-5c"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "code": "E0",
    "issue": "indoorMemory",
    "source": "https://www.midea.com/content/dam/midea-aem/ph/product-manuals/air-conditioners/window-type/window-type-inverter/Midea_RAC_Window_Type_Inverter.pdf#page=7",
    "scope": [
      "Midea Philippines window-type inverter owner manual, Failure Indicator Display, PDF page 7; not a split-system code table",
      "Notice Midea Philippines, climatiseur de fenêtre inverter, tableau des défauts p. 7 du PDF ; ne pas appliquer aux splits.",
      "دليل ميديا الفلبين لمكيف النافذة العاكس، جدول الأعطال صفحة 7 من PDF؛ لا ينطبق تلقائياً على السبليت.",
      "Manual Midea Filipinas de ventana inverter, tabla de fallos pág. 7 del PDF; no aplicar a equipos split."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-e0"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "code": "E1",
    "issue": "communication",
    "source": "https://www.midea.com/content/dam/midea-aem/ph/product-manuals/air-conditioners/window-type/window-type-inverter/Midea_RAC_Window_Type_Inverter.pdf#page=7",
    "scope": [
      "Midea Philippines window-type inverter owner manual, Failure Indicator Display, PDF page 7; not a split-system code table",
      "Notice Midea Philippines, climatiseur de fenêtre inverter, tableau des défauts p. 7 du PDF ; ne pas appliquer aux splits.",
      "دليل ميديا الفلبين لمكيف النافذة العاكس، جدول الأعطال صفحة 7 من PDF؛ لا ينطبق تلقائياً على السبليت.",
      "Manual Midea Filipinas de ventana inverter, tabla de fallos pág. 7 del PDF; no aplicar a equipos split."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-e1"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "code": "E3",
    "issue": "indoorFan",
    "source": "https://www.midea.com/content/dam/midea-aem/ph/product-manuals/air-conditioners/window-type/window-type-inverter/Midea_RAC_Window_Type_Inverter.pdf#page=7",
    "scope": [
      "Midea Philippines window-type inverter owner manual, Failure Indicator Display, PDF page 7; not a split-system code table",
      "Notice Midea Philippines, climatiseur de fenêtre inverter, tableau des défauts p. 7 du PDF ; ne pas appliquer aux splits.",
      "دليل ميديا الفلبين لمكيف النافذة العاكس، جدول الأعطال صفحة 7 من PDF؛ لا ينطبق تلقائياً على السبليت.",
      "Manual Midea Filipinas de ventana inverter, tabla de fallos pág. 7 del PDF; no aplicar a equipos split."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-e3"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "code": "E4",
    "issue": "roomThermistor",
    "source": "https://www.midea.com/content/dam/midea-aem/ph/product-manuals/air-conditioners/window-type/window-type-inverter/Midea_RAC_Window_Type_Inverter.pdf#page=7",
    "scope": [
      "Midea Philippines window-type inverter owner manual, Failure Indicator Display, PDF page 7; not a split-system code table",
      "Notice Midea Philippines, climatiseur de fenêtre inverter, tableau des défauts p. 7 du PDF ; ne pas appliquer aux splits.",
      "دليل ميديا الفلبين لمكيف النافذة العاكس، جدول الأعطال صفحة 7 من PDF؛ لا ينطبق تلقائياً على السبليت.",
      "Manual Midea Filipinas de ventana inverter, tabla de fallos pág. 7 del PDF; no aplicar a equipos split."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-e4"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "code": "E5",
    "issue": "coilThermistor",
    "source": "https://www.midea.com/content/dam/midea-aem/ph/product-manuals/air-conditioners/window-type/window-type-inverter/Midea_RAC_Window_Type_Inverter.pdf#page=7",
    "scope": [
      "Midea Philippines window-type inverter owner manual, Failure Indicator Display, PDF page 7; not a split-system code table",
      "Notice Midea Philippines, climatiseur de fenêtre inverter, tableau des défauts p. 7 du PDF ; ne pas appliquer aux splits.",
      "دليل ميديا الفلبين لمكيف النافذة العاكس، جدول الأعطال صفحة 7 من PDF؛ لا ينطبق تلقائياً على السبليت.",
      "Manual Midea Filipinas de ventana inverter, tabla de fallos pág. 7 del PDF; no aplicar a equipos split."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-e5"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "code": "EC",
    "issue": "refrigerant",
    "source": "https://www.midea.com/content/dam/midea-aem/ph/product-manuals/air-conditioners/window-type/window-type-inverter/Midea_RAC_Window_Type_Inverter.pdf#page=7",
    "scope": [
      "Midea Philippines window-type inverter owner manual, Failure Indicator Display, PDF page 7; not a split-system code table",
      "Notice Midea Philippines, climatiseur de fenêtre inverter, tableau des défauts p. 7 du PDF ; ne pas appliquer aux splits.",
      "دليل ميديا الفلبين لمكيف النافذة العاكس، جدول الأعطال صفحة 7 من PDF؛ لا ينطبق تلقائياً على السبليت.",
      "Manual Midea Filipinas de ventana inverter, tabla de fallos pág. 7 del PDF; no aplicar a equipos split."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-ec"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "code": "F0",
    "issue": "currentProtection",
    "source": "https://www.midea.com/content/dam/midea-aem/ph/product-manuals/air-conditioners/window-type/window-type-inverter/Midea_RAC_Window_Type_Inverter.pdf#page=7",
    "scope": [
      "Midea Philippines window-type inverter owner manual, Failure Indicator Display, PDF page 7; not a split-system code table",
      "Notice Midea Philippines, climatiseur de fenêtre inverter, tableau des défauts p. 7 du PDF ; ne pas appliquer aux splits.",
      "دليل ميديا الفلبين لمكيف النافذة العاكس، جدول الأعطال صفحة 7 من PDF؛ لا ينطبق تلقائياً على السبليت.",
      "Manual Midea Filipinas de ventana inverter, tabla de fallos pág. 7 del PDF; no aplicar a equipos split."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-f0"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "code": "F1",
    "issue": "outdoorTempSensor",
    "source": "https://www.midea.com/content/dam/midea-aem/ph/product-manuals/air-conditioners/window-type/window-type-inverter/Midea_RAC_Window_Type_Inverter.pdf#page=7",
    "scope": [
      "Midea Philippines window-type inverter owner manual, Failure Indicator Display, PDF page 7; not a split-system code table",
      "Notice Midea Philippines, climatiseur de fenêtre inverter, tableau des défauts p. 7 du PDF ; ne pas appliquer aux splits.",
      "دليل ميديا الفلبين لمكيف النافذة العاكس، جدول الأعطال صفحة 7 من PDF؛ لا ينطبق تلقائياً على السبليت.",
      "Manual Midea Filipinas de ventana inverter, tabla de fallos pág. 7 del PDF; no aplicar a equipos split."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-f1"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "code": "F2",
    "issue": "condenserTempSensor",
    "source": "https://www.midea.com/content/dam/midea-aem/ph/product-manuals/air-conditioners/window-type/window-type-inverter/Midea_RAC_Window_Type_Inverter.pdf#page=7",
    "scope": [
      "Midea Philippines window-type inverter owner manual, Failure Indicator Display, PDF page 7; not a split-system code table",
      "Notice Midea Philippines, climatiseur de fenêtre inverter, tableau des défauts p. 7 du PDF ; ne pas appliquer aux splits.",
      "دليل ميديا الفلبين لمكيف النافذة العاكس، جدول الأعطال صفحة 7 من PDF؛ لا ينطبق تلقائياً على السبليت.",
      "Manual Midea Filipinas de ventana inverter, tabla de fallos pág. 7 del PDF; no aplicar a equipos split."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-f2"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "code": "F3",
    "issue": "exhaustTempSensor",
    "source": "https://www.midea.com/content/dam/midea-aem/ph/product-manuals/air-conditioners/window-type/window-type-inverter/Midea_RAC_Window_Type_Inverter.pdf#page=7",
    "scope": [
      "Midea Philippines window-type inverter owner manual, Failure Indicator Display, PDF page 7; not a split-system code table",
      "Notice Midea Philippines, climatiseur de fenêtre inverter, tableau des défauts p. 7 du PDF ; ne pas appliquer aux splits.",
      "دليل ميديا الفلبين لمكيف النافذة العاكس، جدول الأعطال صفحة 7 من PDF؛ لا ينطبق تلقائياً على السبليت.",
      "Manual Midea Filipinas de ventana inverter, tabla de fallos pág. 7 del PDF; no aplicar a equipos split."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-f3"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "code": "F4",
    "issue": "outdoorMemory",
    "source": "https://www.midea.com/content/dam/midea-aem/ph/product-manuals/air-conditioners/window-type/window-type-inverter/Midea_RAC_Window_Type_Inverter.pdf#page=7",
    "scope": [
      "Midea Philippines window-type inverter owner manual, Failure Indicator Display, PDF page 7; not a split-system code table",
      "Notice Midea Philippines, climatiseur de fenêtre inverter, tableau des défauts p. 7 du PDF ; ne pas appliquer aux splits.",
      "دليل ميديا الفلبين لمكيف النافذة العاكس، جدول الأعطال صفحة 7 من PDF؛ لا ينطبق تلقائياً على السبليت.",
      "Manual Midea Filipinas de ventana inverter, tabla de fallos pág. 7 del PDF; no aplicar a equipos split."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-f4"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "code": "P0",
    "issue": "inverterModule",
    "source": "https://www.midea.com/content/dam/midea-aem/ph/product-manuals/air-conditioners/window-type/window-type-inverter/Midea_RAC_Window_Type_Inverter.pdf#page=7",
    "scope": [
      "Midea Philippines window-type inverter owner manual, Failure Indicator Display, PDF page 7; not a split-system code table",
      "Notice Midea Philippines, climatiseur de fenêtre inverter, tableau des défauts p. 7 du PDF ; ne pas appliquer aux splits.",
      "دليل ميديا الفلبين لمكيف النافذة العاكس، جدول الأعطال صفحة 7 من PDF؛ لا ينطبق تلقائياً على السبليت.",
      "Manual Midea Filipinas de ventana inverter, tabla de fallos pág. 7 del PDF; no aplicar a equipos split."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-p0"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "code": "P1",
    "issue": "voltage",
    "source": "https://www.midea.com/content/dam/midea-aem/ph/product-manuals/air-conditioners/window-type/window-type-inverter/Midea_RAC_Window_Type_Inverter.pdf#page=7",
    "scope": [
      "Midea Philippines window-type inverter owner manual, Failure Indicator Display, PDF page 7; not a split-system code table",
      "Notice Midea Philippines, climatiseur de fenêtre inverter, tableau des défauts p. 7 du PDF ; ne pas appliquer aux splits.",
      "دليل ميديا الفلبين لمكيف النافذة العاكس، جدول الأعطال صفحة 7 من PDF؛ لا ينطبق تلقائياً على السبليت.",
      "Manual Midea Filipinas de ventana inverter, tabla de fallos pág. 7 del PDF; no aplicar a equipos split."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-p1"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "code": "P2",
    "issue": "inverterHot",
    "source": "https://www.midea.com/content/dam/midea-aem/ph/product-manuals/air-conditioners/window-type/window-type-inverter/Midea_RAC_Window_Type_Inverter.pdf#page=7",
    "scope": [
      "Midea Philippines window-type inverter owner manual, Failure Indicator Display, PDF page 7; not a split-system code table",
      "Notice Midea Philippines, climatiseur de fenêtre inverter, tableau des défauts p. 7 du PDF ; ne pas appliquer aux splits.",
      "دليل ميديا الفلبين لمكيف النافذة العاكس، جدول الأعطال صفحة 7 من PDF؛ لا ينطبق تلقائياً على السبليت.",
      "Manual Midea Filipinas de ventana inverter, tabla de fallos pág. 7 del PDF; no aplicar a equipos split."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-p2"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "code": "P3",
    "issue": "outdoorCold",
    "source": "https://www.midea.com/content/dam/midea-aem/ph/product-manuals/air-conditioners/window-type/window-type-inverter/Midea_RAC_Window_Type_Inverter.pdf#page=7",
    "scope": [
      "Midea Philippines window-type inverter owner manual, Failure Indicator Display, PDF page 7; not a split-system code table",
      "Notice Midea Philippines, climatiseur de fenêtre inverter, tableau des défauts p. 7 du PDF ; ne pas appliquer aux splits.",
      "دليل ميديا الفلبين لمكيف النافذة العاكس، جدول الأعطال صفحة 7 من PDF؛ لا ينطبق تلقائياً على السبليت.",
      "Manual Midea Filipinas de ventana inverter, tabla de fallos pág. 7 del PDF; no aplicar a equipos split."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-p3"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "code": "P4",
    "issue": "compressorPosition",
    "source": "https://www.midea.com/content/dam/midea-aem/ph/product-manuals/air-conditioners/window-type/window-type-inverter/Midea_RAC_Window_Type_Inverter.pdf#page=7",
    "scope": [
      "Midea Philippines window-type inverter owner manual, Failure Indicator Display, PDF page 7; not a split-system code table",
      "Notice Midea Philippines, climatiseur de fenêtre inverter, tableau des défauts p. 7 du PDF ; ne pas appliquer aux splits.",
      "دليل ميديا الفلبين لمكيف النافذة العاكس، جدول الأعطال صفحة 7 من PDF؛ لا ينطبق تلقائياً على السبليت.",
      "Manual Midea Filipinas de ventana inverter, tabla de fallos pág. 7 del PDF; no aplicar a equipos split."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-p4"
  },
  {
    "brand": "Midea",
    "category": "ac",
    "code": "P7",
    "issue": "igbtSensor",
    "source": "https://www.midea.com/content/dam/midea-aem/ph/product-manuals/air-conditioners/window-type/window-type-inverter/Midea_RAC_Window_Type_Inverter.pdf#page=7",
    "scope": [
      "Midea Philippines window-type inverter owner manual, Failure Indicator Display, PDF page 7; not a split-system code table",
      "Notice Midea Philippines, climatiseur de fenêtre inverter, tableau des défauts p. 7 du PDF ; ne pas appliquer aux splits.",
      "دليل ميديا الفلبين لمكيف النافذة العاكس، جدول الأعطال صفحة 7 من PDF؛ لا ينطبق تلقائياً على السبليت.",
      "Manual Midea Filipinas de ventana inverter, tabla de fallos pág. 7 del PDF; no aplicar a equipos split."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "midea-ac-p7"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "A0",
    "issue": "externalProtection",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 page 1, RA/SkyAir/VRV/PA combined matrix; applies only to systems using this code",
      "Daikin SM-TS3 p. 1, tableau combiné RA/SkyAir/VRV/PA ; confirmer la série exacte.",
      "دايكن SM-TS3 صفحة 1، جدول RA/SkyAir/VRV/PA المشترك؛ تحقق من السلسلة الدقيقة.",
      "Daikin SM-TS3 pág. 1, tabla conjunta RA/SkyAir/VRV/PA; confirma serie exacta."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-a0"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "A4",
    "issue": "freezeProtection",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 page 1, RA/SkyAir/VRV/PA combined matrix; applies only to systems using this code",
      "Daikin SM-TS3 p. 1, tableau combiné RA/SkyAir/VRV/PA ; confirmer la série exacte.",
      "دايكن SM-TS3 صفحة 1، جدول RA/SkyAir/VRV/PA المشترك؛ تحقق من السلسلة الدقيقة.",
      "Daikin SM-TS3 pág. 1, tabla conjunta RA/SkyAir/VRV/PA; confirma serie exacta."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-a4"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "A7",
    "issue": "swingMotor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 page 1, RA/SkyAir/VRV/PA combined matrix; applies only to systems using this code",
      "Daikin SM-TS3 p. 1, tableau combiné RA/SkyAir/VRV/PA ; confirmer la série exacte.",
      "دايكن SM-TS3 صفحة 1، جدول RA/SkyAir/VRV/PA المشترك؛ تحقق من السلسلة الدقيقة.",
      "Daikin SM-TS3 pág. 1, tabla conjunta RA/SkyAir/VRV/PA; confirma serie exacta."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-a7"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "C0",
    "issue": "sensorSystem",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 page 1, RA/SkyAir/VRV/PA combined matrix; applies only to systems using this code",
      "Daikin SM-TS3 p. 1, tableau combiné RA/SkyAir/VRV/PA ; confirmer la série exacte.",
      "دايكن SM-TS3 صفحة 1، جدول RA/SkyAir/VRV/PA المشترك؛ تحقق من السلسلة الدقيقة.",
      "Daikin SM-TS3 pág. 1, tabla conjunta RA/SkyAir/VRV/PA; confirma serie exacta."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-c0"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "C1",
    "issue": "boardCommunication",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 page 1, RA/SkyAir/VRV/PA combined matrix; applies only to systems using this code",
      "Daikin SM-TS3 p. 1, tableau combiné RA/SkyAir/VRV/PA ; confirmer la série exacte.",
      "دايكن SM-TS3 صفحة 1، جدول RA/SkyAir/VRV/PA المشترك؛ تحقق من السلسلة الدقيقة.",
      "Daikin SM-TS3 pág. 1, tabla conjunta RA/SkyAir/VRV/PA; confirma serie exacta."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-c1"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "C3",
    "issue": "drainSensor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 page 1, RA/SkyAir/VRV/PA combined matrix; applies only to systems using this code",
      "Daikin SM-TS3 p. 1, tableau combiné RA/SkyAir/VRV/PA ; confirmer la série exacte.",
      "دايكن SM-TS3 صفحة 1، جدول RA/SkyAir/VRV/PA المشترك؛ تحقق من السلسلة الدقيقة.",
      "Daikin SM-TS3 pág. 1, tabla conjunta RA/SkyAir/VRV/PA; confirma serie exacta."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-c3"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "C5",
    "issue": "gasPipeSensor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 page 1, RA/SkyAir/VRV/PA combined matrix; applies only to systems using this code",
      "Daikin SM-TS3 p. 1, tableau combiné RA/SkyAir/VRV/PA ; confirmer la série exacte.",
      "دايكن SM-TS3 صفحة 1، جدول RA/SkyAir/VRV/PA المشترك؛ تحقق من السلسلة الدقيقة.",
      "Daikin SM-TS3 pág. 1, tabla conjunta RA/SkyAir/VRV/PA; confirma serie exacta."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-c5"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "C6",
    "issue": "fanFeedback",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 page 1, RA/SkyAir/VRV/PA combined matrix; applies only to systems using this code",
      "Daikin SM-TS3 p. 1, tableau combiné RA/SkyAir/VRV/PA ; confirmer la série exacte.",
      "دايكن SM-TS3 صفحة 1، جدول RA/SkyAir/VRV/PA المشترك؛ تحقق من السلسلة الدقيقة.",
      "Daikin SM-TS3 pág. 1, tabla conjunta RA/SkyAir/VRV/PA; confirma serie exacta."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-c6"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "C7",
    "issue": "panelMotor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 page 1, RA/SkyAir/VRV/PA combined matrix; applies only to systems using this code",
      "Daikin SM-TS3 p. 1, tableau combiné RA/SkyAir/VRV/PA ; confirmer la série exacte.",
      "دايكن SM-TS3 صفحة 1، جدول RA/SkyAir/VRV/PA المشترك؛ تحقق من السلسلة الدقيقة.",
      "Daikin SM-TS3 pág. 1, tabla conjunta RA/SkyAir/VRV/PA; confirma serie exacta."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-c7"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "C8",
    "issue": "currentSensor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 page 1, RA/SkyAir/VRV/PA combined matrix; applies only to systems using this code",
      "Daikin SM-TS3 p. 1, tableau combiné RA/SkyAir/VRV/PA ; confirmer la série exacte.",
      "دايكن SM-TS3 صفحة 1، جدول RA/SkyAir/VRV/PA المشترك؛ تحقق من السلسلة الدقيقة.",
      "Daikin SM-TS3 pág. 1, tabla conjunta RA/SkyAir/VRV/PA; confirma serie exacta."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-c8"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "E0",
    "issue": "externalProtection",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 page 1, RA/SkyAir/VRV/PA combined matrix; applies only to systems using this code",
      "Daikin SM-TS3 p. 1, tableau combiné RA/SkyAir/VRV/PA ; confirmer la série exacte.",
      "دايكن SM-TS3 صفحة 1، جدول RA/SkyAir/VRV/PA المشترك؛ تحقق من السلسلة الدقيقة.",
      "Daikin SM-TS3 pág. 1, tabla conjunta RA/SkyAir/VRV/PA; confirma serie exacta."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-e0"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "E2",
    "issue": "earthDetection",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 page 1, RA/SkyAir/VRV/PA combined matrix; applies only to systems using this code",
      "Daikin SM-TS3 p. 1, tableau combiné RA/SkyAir/VRV/PA ; confirmer la série exacte.",
      "دايكن SM-TS3 صفحة 1، جدول RA/SkyAir/VRV/PA المشترك؛ تحقق من السلسلة الدقيقة.",
      "Daikin SM-TS3 pág. 1, tabla conjunta RA/SkyAir/VRV/PA; confirma serie exacta."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-e2"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "H5",
    "issue": "compressorThermistor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 page 1, RA/SkyAir/VRV/PA combined matrix; applies only to systems using this code",
      "Daikin SM-TS3 p. 1, tableau combiné RA/SkyAir/VRV/PA ; confirmer la série exacte.",
      "دايكن SM-TS3 صفحة 1، جدول RA/SkyAir/VRV/PA المشترك؛ تحقق من السلسلة الدقيقة.",
      "Daikin SM-TS3 pág. 1, tabla conjunta RA/SkyAir/VRV/PA; confirma serie exacta."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-h5"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "H6",
    "issue": "compressorPositionSensor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 page 1, RA/SkyAir/VRV/PA combined matrix; applies only to systems using this code",
      "Daikin SM-TS3 p. 1, tableau combiné RA/SkyAir/VRV/PA ; confirmer la série exacte.",
      "دايكن SM-TS3 صفحة 1، جدول RA/SkyAir/VRV/PA المشترك؛ تحقق من السلسلة الدقيقة.",
      "Daikin SM-TS3 pág. 1, tabla conjunta RA/SkyAir/VRV/PA; confirma serie exacta."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-h6"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "H9",
    "issue": "outdoorTempSensor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=EB9A47B35985182BC51091ECC254E40F&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 page 1, RA/SkyAir/VRV/PA combined matrix; applies only to systems using this code",
      "Daikin SM-TS3 p. 1, tableau combiné RA/SkyAir/VRV/PA ; confirmer la série exacte.",
      "دايكن SM-TS3 صفحة 1، جدول RA/SkyAir/VRV/PA المشترك؛ تحقق من السلسلة الدقيقة.",
      "Daikin SM-TS3 pág. 1, tabla conjunta RA/SkyAir/VRV/PA; confirma serie exacta."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-h9"
  },
  {
    "brand": "Whirlpool",
    "category": "washer",
    "code": "dET",
    "issue": "cartridgeMissing",
    "source": "https://producthelp.whirlpool.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Front_Load_Washers",
    "scope": [
      "Whirlpool front-load washer support",
      "Assistance Whirlpool, lave-linge à chargement frontal ; confirmer la notice.",
      "دعم Whirlpool، غسالات التحميل الأمامي؛ تحقق من الدليل.",
      "Soporte Whirlpool, lavadora de carga frontal; confirma manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "whirlpool-washer-det"
  },
  {
    "brand": "Whirlpool",
    "category": "washer",
    "code": "rL",
    "issue": "cleanLoad",
    "source": "https://producthelp.whirlpool.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Front_Load_Washers",
    "scope": [
      "Whirlpool front-load washer support",
      "Assistance Whirlpool, lave-linge à chargement frontal ; confirmer la notice.",
      "دعم Whirlpool، غسالات التحميل الأمامي؛ تحقق من الدليل.",
      "Soporte Whirlpool, lavadora de carga frontal; confirma manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "whirlpool-washer-rl"
  },
  {
    "brand": "Whirlpool",
    "category": "washer",
    "code": "F34",
    "issue": "cleanLoad",
    "source": "https://producthelp.whirlpool.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Front_Load_Washers",
    "scope": [
      "Whirlpool front-load washer support",
      "Assistance Whirlpool, lave-linge à chargement frontal ; confirmer la notice.",
      "دعم Whirlpool، غسالات التحميل الأمامي؛ تحقق من الدليل.",
      "Soporte Whirlpool, lavadora de carga frontal; confirma manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "whirlpool-washer-f34"
  },
  {
    "brand": "Whirlpool",
    "category": "washer",
    "code": "F0 E1",
    "issue": "cleanLoad",
    "source": "https://producthelp.whirlpool.com/Laundry/Washers/Front_Load_Washers/Error_Codes/%22F%22_Error_Codes/F0_E1_or_rL_-_Front_Load_Washer",
    "scope": [
      "Whirlpool front-load washer Clean Washer cycle",
      "Assistance Whirlpool, lave-linge à chargement frontal ; confirmer la notice.",
      "دعم Whirlpool، غسالات التحميل الأمامي؛ تحقق من الدليل.",
      "Soporte Whirlpool, lavadora de carga frontal; confirma manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "whirlpool-washer-f0-e1"
  },
  {
    "brand": "Whirlpool",
    "category": "washer",
    "code": "drn",
    "issue": "drain",
    "source": "https://producthelp.whirlpool.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Top_Load_HE_Washers",
    "scope": [
      "Whirlpool top-load HE washer support",
      "Assistance Whirlpool, lave-linge à chargement supérieur HE ; confirmer la notice.",
      "دعم Whirlpool، غسالات التحميل العلوي HE؛ تحقق من الدليل.",
      "Soporte Whirlpool, lavadora de carga superior HE; confirma manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "whirlpool-washer-drn"
  },
  {
    "brand": "Whirlpool",
    "category": "washer",
    "code": "HC",
    "issue": "reversedHoses",
    "source": "https://producthelp.whirlpool.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Top_Load_HE_Washers",
    "scope": [
      "Whirlpool top-load HE washer support",
      "Assistance Whirlpool, lave-linge à chargement supérieur HE ; confirmer la notice.",
      "دعم Whirlpool، غسالات التحميل العلوي HE؛ تحقق من الدليل.",
      "Soporte Whirlpool, lavadora de carga superior HE; confirma manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "whirlpool-washer-hc"
  },
  {
    "brand": "Whirlpool",
    "category": "washer",
    "code": "LdL",
    "issue": "lidLock",
    "source": "https://producthelp.whirlpool.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Top_Load_HE_Washers",
    "scope": [
      "Whirlpool top-load HE washer support",
      "Assistance Whirlpool, lave-linge à chargement supérieur HE ; confirmer la notice.",
      "دعم Whirlpool، غسالات التحميل العلوي HE؛ تحقق من الدليل.",
      "Soporte Whirlpool, lavadora de carga superior HE; confirma manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "whirlpool-washer-ldl"
  },
  {
    "brand": "Whirlpool",
    "category": "washer",
    "code": "LdU",
    "issue": "lidUnlock",
    "source": "https://producthelp.whirlpool.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Top_Load_HE_Washers",
    "scope": [
      "Whirlpool top-load HE washer support",
      "Assistance Whirlpool, lave-linge à chargement supérieur HE ; confirmer la notice.",
      "دعم Whirlpool، غسالات التحميل العلوي HE؛ تحقق من الدليل.",
      "Soporte Whirlpool, lavadora de carga superior HE; confirma manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "whirlpool-washer-ldu"
  },
  {
    "brand": "Whirlpool",
    "category": "washer",
    "code": "LF",
    "issue": "fill",
    "source": "https://producthelp.whirlpool.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Top_Load_HE_Washers",
    "scope": [
      "Whirlpool top-load HE washer support",
      "Assistance Whirlpool, lave-linge à chargement supérieur HE ; confirmer la notice.",
      "دعم Whirlpool، غسالات التحميل العلوي HE؛ تحقق من الدليل.",
      "Soporte Whirlpool, lavadora de carga superior HE; confirma manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "whirlpool-washer-lf"
  },
  {
    "brand": "Whirlpool",
    "category": "washer",
    "code": "lid",
    "issue": "lidOpen",
    "source": "https://producthelp.whirlpool.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Top_Load_HE_Washers",
    "scope": [
      "Whirlpool top-load HE washer support",
      "Assistance Whirlpool, lave-linge à chargement supérieur HE ; confirmer la notice.",
      "دعم Whirlpool، غسالات التحميل العلوي HE؛ تحقق من الدليل.",
      "Soporte Whirlpool, lavadora de carga superior HE; confirma manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "whirlpool-washer-lid"
  },
  {
    "brand": "Whirlpool",
    "category": "washer",
    "code": "Ofb",
    "issue": "balance",
    "source": "https://producthelp.whirlpool.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Top_Load_HE_Washers",
    "scope": [
      "Whirlpool top-load HE washer support",
      "Assistance Whirlpool, lave-linge à chargement supérieur HE ; confirmer la notice.",
      "دعم Whirlpool، غسالات التحميل العلوي HE؛ تحقق من الدليل.",
      "Soporte Whirlpool, lavadora de carga superior HE; confirma manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "whirlpool-washer-ofb"
  },
  {
    "brand": "Whirlpool",
    "category": "washer",
    "code": "OL",
    "issue": "overload",
    "source": "https://producthelp.whirlpool.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Top_Load_HE_Washers",
    "scope": [
      "Whirlpool top-load HE washer support",
      "Assistance Whirlpool, lave-linge à chargement supérieur HE ; confirmer la notice.",
      "دعم Whirlpool، غسالات التحميل العلوي HE؛ تحقق من الدليل.",
      "Soporte Whirlpool, lavadora de carga superior HE; confirma manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "whirlpool-washer-ol"
  },
  {
    "brand": "Whirlpool",
    "category": "washer",
    "code": "PF",
    "issue": "powerInterrupted",
    "source": "https://producthelp.whirlpool.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Top_Load_HE_Washers",
    "scope": [
      "Whirlpool top-load HE washer support",
      "Assistance Whirlpool, lave-linge à chargement supérieur HE ; confirmer la notice.",
      "دعم Whirlpool، غسالات التحميل العلوي HE؛ تحقق من الدليل.",
      "Soporte Whirlpool, lavadora de carga superior HE; confirma manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "whirlpool-washer-pf"
  },
  {
    "brand": "Maytag",
    "category": "washer",
    "code": "dET",
    "issue": "cartridgeMissing",
    "source": "https://producthelp.maytag.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Front_Load_Washers",
    "scope": [
      "Maytag front-load washer support",
      "Assistance Maytag, lave-linge à chargement frontal ; confirmer la notice.",
      "دعم Maytag، غسالات التحميل الأمامي؛ تحقق من الدليل.",
      "Soporte Maytag, lavadora de carga frontal; confirma manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-washer-det"
  },
  {
    "brand": "Maytag",
    "category": "washer",
    "code": "rL",
    "issue": "cleanLoad",
    "source": "https://producthelp.maytag.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Front_Load_Washers",
    "scope": [
      "Maytag front-load washer support",
      "Assistance Maytag, lave-linge à chargement frontal ; confirmer la notice.",
      "دعم Maytag، غسالات التحميل الأمامي؛ تحقق من الدليل.",
      "Soporte Maytag, lavadora de carga frontal; confirma manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-washer-rl"
  },
  {
    "brand": "Maytag",
    "category": "washer",
    "code": "F34",
    "issue": "cleanLoad",
    "source": "https://producthelp.maytag.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Front_Load_Washers",
    "scope": [
      "Maytag front-load washer support",
      "Assistance Maytag, lave-linge à chargement frontal ; confirmer la notice.",
      "دعم Maytag، غسالات التحميل الأمامي؛ تحقق من الدليل.",
      "Soporte Maytag, lavadora de carga frontal; confirma manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-washer-f34"
  },
  {
    "brand": "Maytag",
    "category": "washer",
    "code": "Sud",
    "issue": "suds",
    "source": "https://producthelp.maytag.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Front_Load_Washers",
    "scope": [
      "Maytag front-load washer support",
      "Assistance Maytag, lave-linge à chargement frontal ; confirmer la notice.",
      "دعم Maytag، غسالات التحميل الأمامي؛ تحقق من الدليل.",
      "Soporte Maytag, lavadora de carga frontal; confirma manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-washer-sud"
  },
  {
    "brand": "Maytag",
    "category": "washer",
    "code": "Sd",
    "issue": "suds",
    "source": "https://producthelp.maytag.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Front_Load_Washers",
    "scope": [
      "Maytag front-load washer support",
      "Assistance Maytag, lave-linge à chargement frontal ; confirmer la notice.",
      "دعم Maytag، غسالات التحميل الأمامي؛ تحقق من الدليل.",
      "Soporte Maytag, lavadora de carga frontal; confirma manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-washer-sd"
  },
  {
    "brand": "Maytag",
    "category": "washer",
    "code": "F0 E1",
    "issue": "cleanLoad",
    "source": "https://producthelp.maytag.com/Laundry/Washers/Front_Load_Washers/Error_Codes/%22F%22_Error_Codes/F0_E1_or_rL_-_Front_Load_Washer",
    "scope": [
      "Maytag front-load washer Clean Washer cycle",
      "Assistance Maytag, lave-linge à chargement frontal ; confirmer la notice.",
      "دعم Maytag، غسالات التحميل الأمامي؛ تحقق من الدليل.",
      "Soporte Maytag, lavadora de carga frontal; confirma manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-washer-f0-e1"
  },
  {
    "brand": "Maytag",
    "category": "washer",
    "code": "drn",
    "issue": "drain",
    "source": "https://producthelp.maytag.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Top_Load_HE_Washers",
    "scope": [
      "Maytag top-load HE washer support",
      "Assistance Maytag, lave-linge à chargement supérieur HE ; confirmer la notice.",
      "دعم Maytag، غسالات التحميل العلوي HE؛ تحقق من الدليل.",
      "Soporte Maytag, lavadora de carga superior HE; confirma manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-washer-drn"
  },
  {
    "brand": "Maytag",
    "category": "washer",
    "code": "HC",
    "issue": "reversedHoses",
    "source": "https://producthelp.maytag.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Top_Load_HE_Washers",
    "scope": [
      "Maytag top-load HE washer support",
      "Assistance Maytag, lave-linge à chargement supérieur HE ; confirmer la notice.",
      "دعم Maytag، غسالات التحميل العلوي HE؛ تحقق من الدليل.",
      "Soporte Maytag, lavadora de carga superior HE; confirma manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-washer-hc"
  },
  {
    "brand": "Maytag",
    "category": "washer",
    "code": "LdL",
    "issue": "lidLock",
    "source": "https://producthelp.maytag.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Top_Load_HE_Washers",
    "scope": [
      "Maytag top-load HE washer support",
      "Assistance Maytag, lave-linge à chargement supérieur HE ; confirmer la notice.",
      "دعم Maytag، غسالات التحميل العلوي HE؛ تحقق من الدليل.",
      "Soporte Maytag, lavadora de carga superior HE; confirma manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-washer-ldl"
  },
  {
    "brand": "Maytag",
    "category": "washer",
    "code": "LdU",
    "issue": "lidUnlock",
    "source": "https://producthelp.maytag.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Top_Load_HE_Washers",
    "scope": [
      "Maytag top-load HE washer support",
      "Assistance Maytag, lave-linge à chargement supérieur HE ; confirmer la notice.",
      "دعم Maytag، غسالات التحميل العلوي HE؛ تحقق من الدليل.",
      "Soporte Maytag, lavadora de carga superior HE; confirma manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-washer-ldu"
  },
  {
    "brand": "Maytag",
    "category": "washer",
    "code": "LF",
    "issue": "fill",
    "source": "https://producthelp.maytag.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Top_Load_HE_Washers",
    "scope": [
      "Maytag top-load HE washer support",
      "Assistance Maytag, lave-linge à chargement supérieur HE ; confirmer la notice.",
      "دعم Maytag، غسالات التحميل العلوي HE؛ تحقق من الدليل.",
      "Soporte Maytag, lavadora de carga superior HE; confirma manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-washer-lf"
  },
  {
    "brand": "Maytag",
    "category": "washer",
    "code": "lid",
    "issue": "lidOpen",
    "source": "https://producthelp.maytag.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Top_Load_HE_Washers",
    "scope": [
      "Maytag top-load HE washer support",
      "Assistance Maytag, lave-linge à chargement supérieur HE ; confirmer la notice.",
      "دعم Maytag، غسالات التحميل العلوي HE؛ تحقق من الدليل.",
      "Soporte Maytag, lavadora de carga superior HE; confirma manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-washer-lid"
  },
  {
    "brand": "Maytag",
    "category": "washer",
    "code": "Ofb",
    "issue": "balance",
    "source": "https://producthelp.maytag.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Top_Load_HE_Washers",
    "scope": [
      "Maytag top-load HE washer support",
      "Assistance Maytag, lave-linge à chargement supérieur HE ; confirmer la notice.",
      "دعم Maytag، غسالات التحميل العلوي HE؛ تحقق من الدليل.",
      "Soporte Maytag, lavadora de carga superior HE; confirma manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-washer-ofb"
  },
  {
    "brand": "Maytag",
    "category": "washer",
    "code": "OL",
    "issue": "overload",
    "source": "https://producthelp.maytag.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Top_Load_HE_Washers",
    "scope": [
      "Maytag top-load HE washer support",
      "Assistance Maytag, lave-linge à chargement supérieur HE ; confirmer la notice.",
      "دعم Maytag، غسالات التحميل العلوي HE؛ تحقق من الدليل.",
      "Soporte Maytag, lavadora de carga superior HE; confirma manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-washer-ol"
  },
  {
    "brand": "Maytag",
    "category": "washer",
    "code": "PF",
    "issue": "powerInterrupted",
    "source": "https://producthelp.maytag.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Error_Codes_in_Top_Load_HE_Washers",
    "scope": [
      "Maytag top-load HE washer support",
      "Assistance Maytag, lave-linge à chargement supérieur HE ; confirmer la notice.",
      "دعم Maytag، غسالات التحميل العلوي HE؛ تحقق من الدليل.",
      "Soporte Maytag, lavadora de carga superior HE; confirma manual."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-washer-pf"
  },
  {
    "brand": "LG",
    "category": "washer",
    "code": "E03",
    "issue": "drain",
    "source": "https://www.lg.com/us/support/help-library/lg-washer-error-code-list--20155069413456",
    "scope": [
      "LG front-load washer support; confirm exact model and display.",
      "Assistance LG, lave-linge frontal ; vérifier le modèle exact.",
      "دعم LG، غسالات التحميل الأمامي؛ تحقق من الطراز الدقيق.",
      "Soporte LG, lavadora frontal; confirma el modelo exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-washer-e03"
  },
  {
    "brand": "LG",
    "category": "washer",
    "code": "E21",
    "issue": "drain",
    "source": "https://www.lg.com/us/support/help-library/lg-washer-error-code-list--20155069413456",
    "scope": [
      "LG front-load washer support; confirm exact model and display.",
      "Assistance LG, lave-linge frontal ; vérifier le modèle exact.",
      "دعم LG، غسالات التحميل الأمامي؛ تحقق من الطراز الدقيق.",
      "Soporte LG, lavadora frontal; confirma el modelo exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-washer-e21"
  },
  {
    "brand": "LG",
    "category": "washer",
    "code": "E02",
    "issue": "fill",
    "source": "https://www.lg.com/us/support/help-library/lg-washer-error-code-list--20155069413456",
    "scope": [
      "LG front-load washer support; confirm exact model and display.",
      "Assistance LG, lave-linge frontal ; vérifier le modèle exact.",
      "دعم LG، غسالات التحميل الأمامي؛ تحقق من الطراز الدقيق.",
      "Soporte LG, lavadora frontal; confirma el modelo exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-washer-e02"
  },
  {
    "brand": "LG",
    "category": "washer",
    "code": "E10",
    "issue": "fill",
    "source": "https://www.lg.com/us/support/help-library/lg-washer-error-code-list--20155069413456",
    "scope": [
      "LG front-load washer support; confirm exact model and display.",
      "Assistance LG, lave-linge frontal ; vérifier le modèle exact.",
      "دعم LG، غسالات التحميل الأمامي؛ تحقق من الطراز الدقيق.",
      "Soporte LG, lavadora frontal; confirma el modelo exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-washer-e10"
  },
  {
    "brand": "LG",
    "category": "washer",
    "code": "dE1",
    "issue": "door",
    "source": "https://www.lg.com/us/support/help-library/lg-washer-error-code-list--20155069413456",
    "scope": [
      "LG front-load washer support; confirm exact model and display.",
      "Assistance LG, lave-linge frontal ; vérifier le modèle exact.",
      "دعم LG، غسالات التحميل الأمامي؛ تحقق من الطراز الدقيق.",
      "Soporte LG, lavadora frontal; confirma el modelo exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-washer-de1"
  },
  {
    "brand": "LG",
    "category": "washer",
    "code": "dE2",
    "issue": "door",
    "source": "https://www.lg.com/us/support/help-library/lg-washer-error-code-list--20155069413456",
    "scope": [
      "LG front-load washer support; confirm exact model and display.",
      "Assistance LG, lave-linge frontal ; vérifier le modèle exact.",
      "دعم LG، غسالات التحميل الأمامي؛ تحقق من الطراز الدقيق.",
      "Soporte LG, lavadora frontal; confirma el modelo exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-washer-de2"
  },
  {
    "brand": "LG",
    "category": "washer",
    "code": "E01",
    "issue": "door",
    "source": "https://www.lg.com/us/support/help-library/lg-washer-error-code-list--20155069413456",
    "scope": [
      "LG front-load washer support; confirm exact model and display.",
      "Assistance LG, lave-linge frontal ; vérifier le modèle exact.",
      "دعم LG، غسالات التحميل الأمامي؛ تحقق من الطراز الدقيق.",
      "Soporte LG, lavadora frontal; confirma el modelo exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-washer-e01"
  },
  {
    "brand": "LG",
    "category": "washer",
    "code": "E30",
    "issue": "door",
    "source": "https://www.lg.com/us/support/help-library/lg-washer-error-code-list--20155069413456",
    "scope": [
      "LG front-load washer support; confirm exact model and display.",
      "Assistance LG, lave-linge frontal ; vérifier le modèle exact.",
      "دعم LG، غسالات التحميل الأمامي؛ تحقق من الطراز الدقيق.",
      "Soporte LG, lavadora frontal; confirma el modelo exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-washer-e30"
  },
  {
    "brand": "LG",
    "category": "washer",
    "code": "E04",
    "issue": "overflow",
    "source": "https://www.lg.com/us/support/help-library/lg-washer-error-code-list--20155069413456",
    "scope": [
      "LG front-load washer support; confirm exact model and display.",
      "Assistance LG, lave-linge frontal ; vérifier le modèle exact.",
      "دعم LG، غسالات التحميل الأمامي؛ تحقق من الطراز الدقيق.",
      "Soporte LG, lavadora frontal; confirma el modelo exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-washer-e04"
  },
  {
    "brand": "LG",
    "category": "washer",
    "code": "E12",
    "issue": "overflow",
    "source": "https://www.lg.com/us/support/help-library/lg-washer-error-code-list--20155069413456",
    "scope": [
      "LG front-load washer support; confirm exact model and display.",
      "Assistance LG, lave-linge frontal ; vérifier le modèle exact.",
      "دعم LG، غسالات التحميل الأمامي؛ تحقق من الطراز الدقيق.",
      "Soporte LG, lavadora frontal; confirma el modelo exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-washer-e12"
  },
  {
    "brand": "LG",
    "category": "washer",
    "code": "E33",
    "issue": "pressure",
    "source": "https://www.lg.com/us/support/help-library/lg-washer-error-code-list--20155069413456",
    "scope": [
      "LG front-load washer support; confirm exact model and display.",
      "Assistance LG, lave-linge frontal ; vérifier le modèle exact.",
      "دعم LG، غسالات التحميل الأمامي؛ تحقق من الطراز الدقيق.",
      "Soporte LG, lavadora frontal; confirma el modelo exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-washer-e33"
  },
  {
    "brand": "LG",
    "category": "washer",
    "code": "PF",
    "issue": "powerInterrupted",
    "source": "https://www.lg.com/us/support/help-library/lg-washer-error-code-list--20155069413456",
    "scope": [
      "LG front-load washer support; confirm exact model and display.",
      "Assistance LG, lave-linge frontal ; vérifier le modèle exact.",
      "دعم LG، غسالات التحميل الأمامي؛ تحقق من الطراز الدقيق.",
      "Soporte LG, lavadora frontal; confirma el modelo exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-washer-pf"
  },
  {
    "brand": "LG",
    "category": "washer",
    "code": "dHE",
    "issue": "dryerSystem",
    "source": "https://www.lg.com/us/support/help-library/lg-washer-error-code-list--20155069413456",
    "scope": [
      "LG front-load washer support; confirm exact model and display.",
      "Assistance LG, lave-linge frontal ; vérifier le modèle exact.",
      "دعم LG، غسالات التحميل الأمامي؛ تحقق من الطراز الدقيق.",
      "Soporte LG, lavadora frontal; confirma el modelo exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-washer-dhe"
  },
  {
    "brand": "LG",
    "category": "washer",
    "code": "Sud",
    "issue": "suds",
    "source": "https://www.lg.com/us/support/help-library/lg-washer-error-code-list--20155069413456",
    "scope": [
      "LG front-load washer support; confirm exact model and display.",
      "Assistance LG, lave-linge frontal ; vérifier le modèle exact.",
      "دعم LG، غسالات التحميل الأمامي؛ تحقق من الطراز الدقيق.",
      "Soporte LG, lavadora frontal; confirma el modelo exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-washer-sud"
  },
  {
    "brand": "LG",
    "category": "washer",
    "code": "dE4",
    "issue": "door",
    "source": "https://www.lg.com/africa/support/product-help/CT20080042-20152500935884",
    "scope": [
      "LG front-load washer common messages; confirm exact model and display.",
      "Assistance LG, lave-linge frontal ; vérifier le modèle exact.",
      "دعم LG، غسالات التحميل الأمامي؛ تحقق من الطراز الدقيق.",
      "Soporte LG, lavadora frontal; confirma el modelo exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-washer-de4"
  },
  {
    "brand": "LG",
    "category": "washer",
    "code": "FF",
    "issue": "frozenWater",
    "source": "https://www.lg.com/africa/support/product-help/CT20080042-20152500935884",
    "scope": [
      "LG front-load washer common messages; confirm exact model and display.",
      "Assistance LG, lave-linge frontal ; vérifier le modèle exact.",
      "دعم LG، غسالات التحميل الأمامي؛ تحقق من الطراز الدقيق.",
      "Soporte LG, lavadora frontal; confirma el modelo exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-washer-ff"
  },
  {
    "brand": "Bosch",
    "category": "dryer",
    "code": "E01",
    "issue": "filter",
    "source": "https://www.bosch-home.com/eg/en/service/get-support/28_support_error_codes_dryers_seo_update",
    "scope": [
      "Bosch regional dryer support; confirm exact model and display.",
      "Assistance Bosch, sèche-linge ; vérifier le modèle exact.",
      "دعم Bosch، مجففات الملابس؛ تحقق من الطراز الدقيق.",
      "Soporte Bosch, secadora; confirma el modelo exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dryer-e01"
  },
  {
    "brand": "Bosch",
    "category": "dryer",
    "code": "E02",
    "issue": "filter",
    "source": "https://www.bosch-home.com/eg/en/service/get-support/28_support_error_codes_dryers_seo_update",
    "scope": [
      "Bosch regional dryer support; confirm exact model and display.",
      "Assistance Bosch, sèche-linge ; vérifier le modèle exact.",
      "دعم Bosch، مجففات الملابس؛ تحقق من الطراز الدقيق.",
      "Soporte Bosch, secadora; confirma el modelo exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dryer-e02"
  },
  {
    "brand": "Bosch",
    "category": "dryer",
    "code": "E03",
    "issue": "drainSetup",
    "source": "https://www.bosch-home.com/eg/en/service/get-support/28_support_error_codes_dryers_seo_update",
    "scope": [
      "Bosch regional dryer support; confirm exact model and display.",
      "Assistance Bosch, sèche-linge ; vérifier le modèle exact.",
      "دعم Bosch، مجففات الملابس؛ تحقق من الطراز الدقيق.",
      "Soporte Bosch, secadora; confirma el modelo exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dryer-e03"
  },
  {
    "brand": "Bosch",
    "category": "dryer",
    "code": "E06",
    "issue": "heat",
    "source": "https://www.bosch-home.com/eg/en/service/get-support/28_support_error_codes_dryers_seo_update",
    "scope": [
      "Bosch regional dryer support; confirm exact model and display.",
      "Assistance Bosch, sèche-linge ; vérifier le modèle exact.",
      "دعم Bosch، مجففات الملابس؛ تحقق من الطراز الدقيق.",
      "Soporte Bosch, secadora; confirma el modelo exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dryer-e06"
  },
  {
    "brand": "Bosch",
    "category": "dryer",
    "code": "E56",
    "issue": "moistureSensor",
    "source": "https://www.bosch-home.com/us/en/c/spotlight/blt56ded3b491bda225/owner-support/dryers/error-codes",
    "scope": [
      "Bosch US dryer support; confirm exact model and display.",
      "Assistance Bosch, sèche-linge ; vérifier le modèle exact.",
      "دعم Bosch، مجففات الملابس؛ تحقق من الطراز الدقيق.",
      "Soporte Bosch, secadora; confirma el modelo exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dryer-e56"
  },
  {
    "brand": "GE",
    "category": "fridge",
    "code": "FF",
    "issue": "fridgeWarm",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16912",
    "scope": [
      "GE refrigerator models equipped with diagnostic display; confirm exact model and display.",
      "Assistance GE, réfrigérateur avec afficheur de diagnostic ; vérifier le modèle exact.",
      "دعم GE، ثلاجات بشاشة تشخيص؛ تحقق من الطراز الدقيق.",
      "Soporte GE, frigorífico con pantalla de diagnóstico; confirma el modelo exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-fridge-ff"
  },
  {
    "brand": "GE",
    "category": "fridge",
    "code": "PF",
    "issue": "powerInterrupted",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16912",
    "scope": [
      "GE refrigerator models equipped with diagnostic display; confirm exact model and display.",
      "Assistance GE, réfrigérateur avec afficheur de diagnostic ; vérifier le modèle exact.",
      "دعم GE، ثلاجات بشاشة تشخيص؛ تحقق من الطراز الدقيق.",
      "Soporte GE, frigorífico con pantalla de diagnóstico; confirma el modelo exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-fridge-pf"
  },
  {
    "brand": "GE",
    "category": "fridge",
    "code": "CI",
    "issue": "iceFunction",
    "source": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16912",
    "scope": [
      "GE refrigerator models equipped with diagnostic display; confirm exact model and display.",
      "Assistance GE, réfrigérateur avec afficheur de diagnostic ; vérifier le modèle exact.",
      "دعم GE، ثلاجات بشاشة تشخيص؛ تحقق من الطراز الدقيق.",
      "Soporte GE, frigorífico con pantalla de diagnóstico; confirma el modelo exacto."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "ge-fridge-ci"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E12",
    "issue": "scaleHeat",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/dishwashers/",
    "scope": [
      "Bosch US dishwasher error guide; exact display and model required.",
      "Guide Bosch US lave-vaisselle ; vérifier affichage et modèle.",
      "دليل غسالات صحون بوش الأمريكي؛ تحقق من الرمز والطراز.",
      "Guía Bosch US de lavavajillas; verifica pantalla y modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e12"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E21",
    "issue": "boschHeatPumpBlocked",
    "source": "https://www.bosch-home.com/us/owner-support/dishwashers/error-codes",
    "scope": [
      "Bosch US dishwasher error guide; exact display and model required.",
      "Guide Bosch US lave-vaisselle ; vérifier affichage et modèle.",
      "دليل غسالات صحون بوش الأمريكي؛ تحقق من الرمز والطراز.",
      "Guía Bosch US de lavavajillas; verifica pantalla y modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-11",
    "slug": "bosch-dishwasher-e21",
    "evidence_review": {
      "date": "2026-12-11",
      "section": "Error Code E21 / Error Code E6002",
      "scope": "manufacturer-listed display; exact model applicability must be checked"
    }
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E0100",
    "issue": "motorCircuit",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/dishwashers/",
    "scope": [
      "Bosch US dishwasher error guide; exact display and model required.",
      "Guide Bosch US lave-vaisselle ; vérifier affichage et modèle.",
      "دليل غسالات صحون بوش الأمريكي؛ تحقق من الرمز والطراز.",
      "Guía Bosch US de lavavajillas; verifica pantalla y modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e0100"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E0103",
    "issue": "control",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/dishwashers/",
    "scope": [
      "Bosch US dishwasher error guide; exact display and model required.",
      "Guide Bosch US lave-vaisselle ; vérifier affichage et modèle.",
      "دليل غسالات صحون بوش الأمريكي؛ تحقق من الرمز والطراز.",
      "Guía Bosch US de lavavajillas; verifica pantalla y modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e0103"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E0105",
    "issue": "heaterElectronics",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/dishwashers/",
    "scope": [
      "Bosch US dishwasher error guide; exact display and model required.",
      "Guide Bosch US lave-vaisselle ; vérifier affichage et modèle.",
      "دليل غسالات صحون بوش الأمريكي؛ تحقق من الرمز والطراز.",
      "Guía Bosch US de lavavajillas; verifica pantalla y modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e0105"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E0106",
    "issue": "diverter",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/dishwashers/",
    "scope": [
      "Bosch US dishwasher error guide; exact display and model required.",
      "Guide Bosch US lave-vaisselle ; vérifier affichage et modèle.",
      "دليل غسالات صحون بوش الأمريكي؛ تحقق من الرمز والطراز.",
      "Guía Bosch US de lavavajillas; verifica pantalla y modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e0106"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E0107",
    "issue": "control",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/dishwashers/",
    "scope": [
      "Bosch US dishwasher error guide; exact display and model required.",
      "Guide Bosch US lave-vaisselle ; vérifier affichage et modèle.",
      "دليل غسالات صحون بوش الأمريكي؛ تحقق من الرمز والطراز.",
      "Guía Bosch US de lavavajillas; verifica pantalla y modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e0107"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E0110",
    "issue": "communication",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/dishwashers/",
    "scope": [
      "Bosch US dishwasher error guide; exact display and model required.",
      "Guide Bosch US lave-vaisselle ; vérifier affichage et modèle.",
      "دليل غسالات صحون بوش الأمريكي؛ تحقق من الرمز والطراز.",
      "Guía Bosch US de lavavajillas; verifica pantalla y modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e0110"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E2030",
    "issue": "heatPump",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/dishwashers/",
    "scope": [
      "Bosch US dishwasher error guide; exact display and model required.",
      "Guide Bosch US lave-vaisselle ; vérifier affichage et modèle.",
      "دليل غسالات صحون بوش الأمريكي؛ تحقق من الرمز والطراز.",
      "Guía Bosch US de lavavajillas; verifica pantalla y modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e2030"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E2060",
    "issue": "scaleHeat",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/dishwashers/",
    "scope": [
      "Bosch US dishwasher error guide; exact display and model required.",
      "Guide Bosch US lave-vaisselle ; vérifier affichage et modèle.",
      "دليل غسالات صحون بوش الأمريكي؛ تحقق من الرمز والطراز.",
      "Guía Bosch US de lavavajillas; verifica pantalla y modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e2060"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E2120",
    "issue": "dryHeater",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/dishwashers/",
    "scope": [
      "Bosch US dishwasher error guide; exact display and model required.",
      "Guide Bosch US lave-vaisselle ; vérifier affichage et modèle.",
      "دليل غسالات صحون بوش الأمريكي؛ تحقق من الرمز والطراز.",
      "Guía Bosch US de lavavajillas; verifica pantalla y modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e2120"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E2130",
    "issue": "dryFan",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/dishwashers/",
    "scope": [
      "Bosch US dishwasher error guide; exact display and model required.",
      "Guide Bosch US lave-vaisselle ; vérifier affichage et modèle.",
      "دليل غسالات صحون بوش الأمريكي؛ تحقق من الرمز والطراز.",
      "Guía Bosch US de lavavajillas; verifica pantalla y modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e2130"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E3000",
    "issue": "flowMeter",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/dishwashers/",
    "scope": [
      "Bosch US dishwasher error guide; exact display and model required.",
      "Guide Bosch US lave-vaisselle ; vérifier affichage et modèle.",
      "دليل غسالات صحون بوش الأمريكي؛ تحقق من الرمز والطراز.",
      "Guía Bosch US de lavavajillas; verifica pantalla y modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e3000"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E3100",
    "issue": "leak",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/dishwashers/",
    "scope": [
      "Bosch US dishwasher error guide; exact display and model required.",
      "Guide Bosch US lave-vaisselle ; vérifier affichage et modèle.",
      "دليل غسالات صحون بوش الأمريكي؛ تحقق من الرمز والطراز.",
      "Guía Bosch US de lavavajillas; verifica pantalla y modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e3100"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E3200",
    "issue": "fill",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/dishwashers/",
    "scope": [
      "Bosch US dishwasher error guide; exact display and model required.",
      "Guide Bosch US lave-vaisselle ; vérifier affichage et modèle.",
      "دليل غسالات صحون بوش الأمريكي؛ تحقق من الرمز والطراز.",
      "Guía Bosch US de lavavajillas; verifica pantalla y modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e3200"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E3300",
    "issue": "fill",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/dishwashers/",
    "scope": [
      "Bosch US dishwasher error guide; exact display and model required.",
      "Guide Bosch US lave-vaisselle ; vérifier affichage et modèle.",
      "دليل غسالات صحون بوش الأمريكي؛ تحقق من الرمز والطراز.",
      "Guía Bosch US de lavavajillas; verifica pantalla y modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e3300"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E3400",
    "issue": "fill",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/dishwashers/",
    "scope": [
      "Bosch US dishwasher error guide; exact display and model required.",
      "Guide Bosch US lave-vaisselle ; vérifier affichage et modèle.",
      "دليل غسالات صحون بوش الأمريكي؛ تحقق من الرمز والطراز.",
      "Guía Bosch US de lavavajillas; verifica pantalla y modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e3400"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E6001",
    "issue": "heatPump",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/dishwashers/",
    "scope": [
      "Bosch US dishwasher error guide; exact display and model required.",
      "Guide Bosch US lave-vaisselle ; vérifier affichage et modèle.",
      "دليل غسالات صحون بوش الأمريكي؛ تحقق من الرمز والطراز.",
      "Guía Bosch US de lavavajillas; verifica pantalla y modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e6001"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E6002",
    "issue": "boschHeatPumpBlocked",
    "source": "https://www.bosch-home.com/us/owner-support/dishwashers/error-codes",
    "scope": [
      "Bosch US dishwasher error guide; exact display and model required.",
      "Guide Bosch US lave-vaisselle ; vérifier affichage et modèle.",
      "دليل غسالات صحون بوش الأمريكي؛ تحقق من الرمز والطراز.",
      "Guía Bosch US de lavavajillas; verifica pantalla y modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-11",
    "slug": "bosch-dishwasher-e6002",
    "evidence_review": {
      "date": "2026-12-11",
      "section": "Error Code E21 / Error Code E6002",
      "scope": "manufacturer-listed display; exact model applicability must be checked"
    }
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E6101",
    "issue": "drainMotor",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/dishwashers/",
    "scope": [
      "Bosch US dishwasher error guide; exact display and model required.",
      "Guide Bosch US lave-vaisselle ; vérifier affichage et modèle.",
      "دليل غسالات صحون بوش الأمريكي؛ تحقق من الرمز والطراز.",
      "Guía Bosch US de lavavajillas; verifica pantalla y modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e6101"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E6102",
    "issue": "drain",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/dishwashers/",
    "scope": [
      "Bosch US dishwasher error guide; exact display and model required.",
      "Guide Bosch US lave-vaisselle ; vérifier affichage et modèle.",
      "دليل غسالات صحون بوش الأمريكي؛ تحقق من الرمز والطراز.",
      "Guía Bosch US de lavavajillas; verifica pantalla y modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e6102"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E6103",
    "issue": "drain",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/dishwashers/",
    "scope": [
      "Bosch US dishwasher error guide; exact display and model required.",
      "Guide Bosch US lave-vaisselle ; vérifier affichage et modèle.",
      "دليل غسالات صحون بوش الأمريكي؛ تحقق من الرمز والطراز.",
      "Guía Bosch US de lavavajillas; verifica pantalla y modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e6103"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E6160",
    "issue": "sprayPosition",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/dishwashers/",
    "scope": [
      "Bosch US dishwasher error guide; exact display and model required.",
      "Guide Bosch US lave-vaisselle ; vérifier affichage et modèle.",
      "دليل غسالات صحون بوش الأمريكي؛ تحقق من الرمز والطراز.",
      "Guía Bosch US de lavavajillas; verifica pantalla y modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e6160"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E6900",
    "issue": "dispenserCircuit",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/dishwashers/",
    "scope": [
      "Bosch US dishwasher error guide; exact display and model required.",
      "Guide Bosch US lave-vaisselle ; vérifier affichage et modèle.",
      "دليل غسالات صحون بوش الأمريكي؛ تحقق من الرمز والطراز.",
      "Guía Bosch US de lavavajillas; verifica pantalla y modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e6900"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E8000",
    "issue": "doorSensor",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/dishwashers/",
    "scope": [
      "Bosch US dishwasher error guide; exact display and model required.",
      "Guide Bosch US lave-vaisselle ; vérifier affichage et modèle.",
      "دليل غسالات صحون بوش الأمريكي؛ تحقق من الرمز والطراز.",
      "Guía Bosch US de lavavajillas; verifica pantalla y modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e8000"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E9001",
    "issue": "voltageLow",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/dishwashers/",
    "scope": [
      "Bosch US dishwasher error guide; exact display and model required.",
      "Guide Bosch US lave-vaisselle ; vérifier affichage et modèle.",
      "دليل غسالات صحون بوش الأمريكي؛ تحقق من الرمز والطراز.",
      "Guía Bosch US de lavavajillas; verifica pantalla y modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e9001"
  },
  {
    "brand": "Bosch",
    "category": "dishwasher",
    "code": "E9240",
    "issue": "filter",
    "source": "https://www.bosch-home.com/us/owner-support/error-codes/dishwashers/",
    "scope": [
      "Bosch US dishwasher error guide; exact display and model required.",
      "Guide Bosch US lave-vaisselle ; vérifier affichage et modèle.",
      "دليل غسالات صحون بوش الأمريكي؛ تحقق من الرمز والطراز.",
      "Guía Bosch US de lavavajillas; verifica pantalla y modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "bosch-dishwasher-e9240"
  },
  {
    "brand": "LG",
    "category": "dryer",
    "code": "tE4",
    "issue": "sensor",
    "source": "https://www.lg.com/us/support/help-library/lg-dryer-error-code-list--20154710772482",
    "scope": [
      "LG US dryer support guide, applicable dryer technology only; E1/E4 refer to steam models and E13 to hybrid condensing models.",
      "Guide LG US sèche-linge selon technologie ; E1/E4 vapeur et E13 condensation hybride.",
      "دليل مجففات إل جي الأمريكي حسب التقنية؛ E1/E4 للبخار وE13 للتكثيف الهجين.",
      "Guía LG US de secadoras según tecnología; E1/E4 vapor y E13 condensación híbrida."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-dryer-te4"
  },
  {
    "brand": "LG",
    "category": "dryer",
    "code": "tE5",
    "issue": "sensor",
    "source": "https://www.lg.com/us/support/help-library/lg-dryer-error-code-list--20154710772482",
    "scope": [
      "LG US dryer support guide, applicable dryer technology only; E1/E4 refer to steam models and E13 to hybrid condensing models.",
      "Guide LG US sèche-linge selon technologie ; E1/E4 vapeur et E13 condensation hybride.",
      "دليل مجففات إل جي الأمريكي حسب التقنية؛ E1/E4 للبخار وE13 للتكثيف الهجين.",
      "Guía LG US de secadoras según tecnología; E1/E4 vapor y E13 condensación híbrida."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-dryer-te5"
  },
  {
    "brand": "LG",
    "category": "dryer",
    "code": "tE6",
    "issue": "sensor",
    "source": "https://www.lg.com/us/support/help-library/lg-dryer-error-code-list--20154710772482",
    "scope": [
      "LG US dryer support guide, applicable dryer technology only; E1/E4 refer to steam models and E13 to hybrid condensing models.",
      "Guide LG US sèche-linge selon technologie ; E1/E4 vapeur et E13 condensation hybride.",
      "دليل مجففات إل جي الأمريكي حسب التقنية؛ E1/E4 للبخار وE13 للتكثيف الهجين.",
      "Guía LG US de secadoras según tecnología; E1/E4 vapor y E13 condensación híbrida."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-dryer-te6"
  },
  {
    "brand": "LG",
    "category": "dryer",
    "code": "LE1",
    "issue": "motor",
    "source": "https://www.lg.com/us/support/help-library/lg-dryer-error-code-list--20154710772482",
    "scope": [
      "LG US dryer support guide, applicable dryer technology only; E1/E4 refer to steam models and E13 to hybrid condensing models.",
      "Guide LG US sèche-linge selon technologie ; E1/E4 vapeur et E13 condensation hybride.",
      "دليل مجففات إل جي الأمريكي حسب التقنية؛ E1/E4 للبخار وE13 للتكثيف الهجين.",
      "Guía LG US de secadoras según tecnología; E1/E4 vapor y E13 condensación híbrida."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-dryer-le1"
  },
  {
    "brand": "LG",
    "category": "dryer",
    "code": "LE2",
    "issue": "compressor",
    "source": "https://www.lg.com/us/support/help-library/lg-dryer-error-code-list--20154710772482",
    "scope": [
      "LG US dryer support guide, applicable dryer technology only; E1/E4 refer to steam models and E13 to hybrid condensing models.",
      "Guide LG US sèche-linge selon technologie ; E1/E4 vapeur et E13 condensation hybride.",
      "دليل مجففات إل جي الأمريكي حسب التقنية؛ E1/E4 للبخار وE13 للتكثيف الهجين.",
      "Guía LG US de secadoras según tecnología; E1/E4 vapor y E13 condensación híbrida."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-dryer-le2"
  },
  {
    "brand": "LG",
    "category": "dryer",
    "code": "AE",
    "issue": "compressor",
    "source": "https://www.lg.com/us/support/help-library/lg-dryer-error-code-list--20154710772482",
    "scope": [
      "LG US dryer support guide, applicable dryer technology only; E1/E4 refer to steam models and E13 to hybrid condensing models.",
      "Guide LG US sèche-linge selon technologie ; E1/E4 vapeur et E13 condensation hybride.",
      "دليل مجففات إل جي الأمريكي حسب التقنية؛ E1/E4 للبخار وE13 للتكثيف الهجين.",
      "Guía LG US de secadoras según tecnología; E1/E4 vapor y E13 condensación híbrida."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-dryer-ae"
  },
  {
    "brand": "LG",
    "category": "dryer",
    "code": "CE1",
    "issue": "compressor",
    "source": "https://www.lg.com/us/support/help-library/lg-dryer-error-code-list--20154710772482",
    "scope": [
      "LG US dryer support guide, applicable dryer technology only; E1/E4 refer to steam models and E13 to hybrid condensing models.",
      "Guide LG US sèche-linge selon technologie ; E1/E4 vapeur et E13 condensation hybride.",
      "دليل مجففات إل جي الأمريكي حسب التقنية؛ E1/E4 للبخار وE13 للتكثيف الهجين.",
      "Guía LG US de secadoras según tecnología; E1/E4 vapor y E13 condensación híbrida."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-dryer-ce1"
  },
  {
    "brand": "LG",
    "category": "dryer",
    "code": "LE3",
    "issue": "fan",
    "source": "https://www.lg.com/us/support/help-library/lg-dryer-error-code-list--20154710772482",
    "scope": [
      "LG US dryer support guide, applicable dryer technology only; E1/E4 refer to steam models and E13 to hybrid condensing models.",
      "Guide LG US sèche-linge selon technologie ; E1/E4 vapeur et E13 condensation hybride.",
      "دليل مجففات إل جي الأمريكي حسب التقنية؛ E1/E4 للبخار وE13 للتكثيف الهجين.",
      "Guía LG US de secadoras según tecnología; E1/E4 vapor y E13 condensación híbrida."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-dryer-le3"
  },
  {
    "brand": "LG",
    "category": "dryer",
    "code": "IF",
    "issue": "filter",
    "source": "https://www.lg.com/us/support/help-library/lg-dryer-error-code-list--20154710772482",
    "scope": [
      "LG US dryer support guide, applicable dryer technology only; E1/E4 refer to steam models and E13 to hybrid condensing models.",
      "Guide LG US sèche-linge selon technologie ; E1/E4 vapeur et E13 condensation hybride.",
      "دليل مجففات إل جي الأمريكي حسب التقنية؛ E1/E4 للبخار وE13 للتكثيف الهجين.",
      "Guía LG US de secadoras según tecnología; E1/E4 vapor y E13 condensación híbrida."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-dryer-if"
  },
  {
    "brand": "LG",
    "category": "dryer",
    "code": "E1",
    "issue": "steamFault",
    "source": "https://www.lg.com/us/support/help-library/lg-dryer-error-code-list--20154710772482",
    "scope": [
      "LG US dryer support guide, applicable dryer technology only; E1/E4 refer to steam models and E13 to hybrid condensing models.",
      "Guide LG US sèche-linge selon technologie ; E1/E4 vapeur et E13 condensation hybride.",
      "دليل مجففات إل جي الأمريكي حسب التقنية؛ E1/E4 للبخار وE13 للتكثيف الهجين.",
      "Guía LG US de secadoras según tecnología; E1/E4 vapor y E13 condensación híbrida."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-dryer-e1"
  },
  {
    "brand": "LG",
    "category": "dryer",
    "code": "E4",
    "issue": "steamFault",
    "source": "https://www.lg.com/us/support/help-library/lg-dryer-error-code-list--20154710772482",
    "scope": [
      "LG US dryer support guide, applicable dryer technology only; E1/E4 refer to steam models and E13 to hybrid condensing models.",
      "Guide LG US sèche-linge selon technologie ; E1/E4 vapeur et E13 condensation hybride.",
      "دليل مجففات إل جي الأمريكي حسب التقنية؛ E1/E4 للبخار وE13 للتكثيف الهجين.",
      "Guía LG US de secadoras según tecnología; E1/E4 vapor y E13 condensación híbrida."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-dryer-e4"
  },
  {
    "brand": "LG",
    "category": "dryer",
    "code": "PS",
    "issue": "voltage",
    "source": "https://www.lg.com/us/support/help-library/lg-dryer-error-code-list--20154710772482",
    "scope": [
      "LG US dryer support guide, applicable dryer technology only; E1/E4 refer to steam models and E13 to hybrid condensing models.",
      "Guide LG US sèche-linge selon technologie ; E1/E4 vapeur et E13 condensation hybride.",
      "دليل مجففات إل جي الأمريكي حسب التقنية؛ E1/E4 للبخار وE13 للتكثيف الهجين.",
      "Guía LG US de secadoras según tecnología; E1/E4 vapor y E13 condensación híbrida."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-dryer-ps"
  },
  {
    "brand": "LG",
    "category": "dryer",
    "code": "dE4",
    "issue": "door",
    "source": "https://www.lg.com/us/support/help-library/lg-dryer-error-code-list--20154710772482",
    "scope": [
      "LG US dryer support guide, applicable dryer technology only; E1/E4 refer to steam models and E13 to hybrid condensing models.",
      "Guide LG US sèche-linge selon technologie ; E1/E4 vapeur et E13 condensation hybride.",
      "دليل مجففات إل جي الأمريكي حسب التقنية؛ E1/E4 للبخار وE13 للتكثيف الهجين.",
      "Guía LG US de secadoras según tecnología; E1/E4 vapor y E13 condensación híbrida."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-dryer-de4"
  },
  {
    "brand": "LG",
    "category": "dryer",
    "code": "E13",
    "issue": "drain",
    "source": "https://www.lg.com/us/support/help-library/lg-dryer-error-code-list--20154710772482",
    "scope": [
      "LG US dryer support guide, applicable dryer technology only; E1/E4 refer to steam models and E13 to hybrid condensing models.",
      "Guide LG US sèche-linge selon technologie ; E1/E4 vapeur et E13 condensation hybride.",
      "دليل مجففات إل جي الأمريكي حسب التقنية؛ E1/E4 للبخار وE13 للتكثيف الهجين.",
      "Guía LG US de secadoras según tecnología; E1/E4 vapor y E13 condensación híbrida."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-dryer-e13"
  },
  {
    "brand": "LG",
    "category": "dryer",
    "code": "FO",
    "issue": "filter",
    "source": "https://www.lg.com/us/support/help-library/lg-dryer-error-code-list--20154710772482",
    "scope": [
      "LG US dryer support guide, applicable dryer technology only; E1/E4 refer to steam models and E13 to hybrid condensing models.",
      "Guide LG US sèche-linge selon technologie ; E1/E4 vapeur et E13 condensation hybride.",
      "دليل مجففات إل جي الأمريكي حسب التقنية؛ E1/E4 للبخار وE13 للتكثيف الهجين.",
      "Guía LG US de secadoras según tecnología; E1/E4 vapor y E13 condensación híbrida."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-dryer-fo"
  },
  {
    "brand": "LG",
    "category": "dryer",
    "code": "HS",
    "issue": "moistureSensor",
    "source": "https://www.lg.com/us/support/help-library/lg-dryer-error-code-list--20154710772482",
    "scope": [
      "LG US dryer support guide, applicable dryer technology only; E1/E4 refer to steam models and E13 to hybrid condensing models.",
      "Guide LG US sèche-linge selon technologie ; E1/E4 vapeur et E13 condensation hybride.",
      "دليل مجففات إل جي الأمريكي حسب التقنية؛ E1/E4 للبخار وE13 للتكثيف الهجين.",
      "Guía LG US de secadoras según tecnología; E1/E4 vapor y E13 condensación híbrida."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-dryer-hs"
  },
  {
    "brand": "LG",
    "category": "dryer",
    "code": "PF",
    "issue": "powerInterrupted",
    "source": "https://www.lg.com/us/support/help-library/lg-dryer-error-code-list--20154710772482",
    "scope": [
      "LG US dryer support guide, applicable dryer technology only; E1/E4 refer to steam models and E13 to hybrid condensing models.",
      "Guide LG US sèche-linge selon technologie ; E1/E4 vapeur et E13 condensation hybride.",
      "دليل مجففات إل جي الأمريكي حسب التقنية؛ E1/E4 للبخار وE13 للتكثيف الهجين.",
      "Guía LG US de secadoras según tecnología; E1/E4 vapor y E13 condensación híbrida."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-dryer-pf"
  },
  {
    "brand": "LG",
    "category": "dryer",
    "code": "gAS",
    "issue": "gasSupply",
    "source": "https://www.lg.com/us/support/help-library/lg-dryer-error-code-list--20154710772482",
    "scope": [
      "LG US dryer support guide, applicable dryer technology only; E1/E4 refer to steam models and E13 to hybrid condensing models.",
      "Guide LG US sèche-linge selon technologie ; E1/E4 vapeur et E13 condensation hybride.",
      "دليل مجففات إل جي الأمريكي حسب التقنية؛ E1/E4 للبخار وE13 للتكثيف الهجين.",
      "Guía LG US de secadoras según tecnología; E1/E4 vapor y E13 condensación híbrida."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-dryer-gas"
  },
  {
    "brand": "LG",
    "category": "dryer",
    "code": "E05",
    "issue": "fill",
    "source": "https://www.lg.com/us/support/help-library/lg-dryer-error-code-list--20154710772482",
    "scope": [
      "LG US dryer support guide, applicable dryer technology only; E1/E4 refer to steam models and E13 to hybrid condensing models.",
      "Guide LG US sèche-linge selon technologie ; E1/E4 vapeur et E13 condensation hybride.",
      "دليل مجففات إل جي الأمريكي حسب التقنية؛ E1/E4 للبخار وE13 للتكثيف الهجين.",
      "Guía LG US de secadoras según tecnología; E1/E4 vapor y E13 condensación híbrida."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "lg-dryer-e05"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "AA",
    "issue": "overheat",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-aa"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "AC",
    "issue": "lowWater",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-ac"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "AE",
    "issue": "fill",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-ae"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "AF",
    "issue": "humidifierFault",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-af"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "AJ",
    "issue": "capacitySetting",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-aj"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "CA",
    "issue": "dischargeAirSensor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-ca"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "CC",
    "issue": "humiditySensor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-cc"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "CE",
    "issue": "sensor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-ce"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "CF",
    "issue": "pressureSwitch",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-cf"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "CJ",
    "issue": "roomThermistor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-cj"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "EA",
    "issue": "reversingValve",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-ea"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "EC",
    "issue": "sensor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-ec"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "EE",
    "issue": "drainSensor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-ee"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "EJ",
    "issue": "externalProtection",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-ej"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "F4",
    "issue": "wetAlarm",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-f4"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "F6",
    "issue": "pressureHigh",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-f6"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "FA",
    "issue": "pressureHigh",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-fa"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "H0",
    "issue": "sensorSystem",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-h0"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "H1",
    "issue": "sensorSystem",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-h1"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "H2",
    "issue": "sensor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-h2"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "H7",
    "issue": "fanFeedback",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-h7"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "H8",
    "issue": "currentSensor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-h8"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "HA",
    "issue": "dischargeAirSensor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-ha"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "HC",
    "issue": "sensor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-hc"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "HE",
    "issue": "drainSensor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-he"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "HH",
    "issue": "overheat",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-hh"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "J0",
    "issue": "sensorWiring",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-j0"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "J1",
    "issue": "pressure",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-j1"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "J2",
    "issue": "currentSensor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-j2"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "J3",
    "issue": "dischargePipeSensor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-j3"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "J4",
    "issue": "sensor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-j4"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "J5",
    "issue": "sensor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-j5"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "J6",
    "issue": "coilThermistor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-j6"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "J7",
    "issue": "sensor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-j7"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "J8",
    "issue": "sensor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-j8"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "J9",
    "issue": "sensor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-j9"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "JA",
    "issue": "pressure",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-ja"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "JC",
    "issue": "pressure",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-jc"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "L0",
    "issue": "inverterFault",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-l0"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "L1",
    "issue": "control",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-l1"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "L3",
    "issue": "overheat",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-l3"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "L4",
    "issue": "inverterHot",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-l4"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "L5",
    "issue": "currentProtection",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-l5"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "L6",
    "issue": "currentProtection",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-l6"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "L7",
    "issue": "currentProtection",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-l7"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "L8",
    "issue": "compressorCurrent",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-l8"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "L9",
    "issue": "compressorPosition",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-l9"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "LA",
    "issue": "inverterModule",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-la"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "LC",
    "issue": "boardCommunication",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-lc"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "P1",
    "issue": "voltage",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-p1"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "P4",
    "issue": "sensor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-p4"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "P5",
    "issue": "currentSensor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-p5"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "P6",
    "issue": "currentSensor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-p6"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "P7",
    "issue": "currentSensor",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-p7"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "PJ",
    "issue": "installationConnection",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-pj"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "U1",
    "issue": "phaseDetection",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-u1"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "U3",
    "issue": "testRun",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-u3"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "U6",
    "issue": "communication",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-u6"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "U7",
    "issue": "communication",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-u7"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "U8",
    "issue": "remoteCommunication",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-u8"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "U9",
    "issue": "communication",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-u9"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "UA",
    "issue": "installationConnection",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-ua"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "UC",
    "issue": "addressSetting",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-uc"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "UE",
    "issue": "communication",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-ue"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "UF",
    "issue": "addressSetting",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-uf"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "UH",
    "issue": "control",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-uh"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "UJ",
    "issue": "communication",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-uj"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "M1",
    "issue": "control",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-m1"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "M8",
    "issue": "communication",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-m8"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "MA",
    "issue": "installationConnection",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-ma"
  },
  {
    "brand": "Daikin",
    "category": "ac",
    "code": "MC",
    "issue": "addressSetting",
    "source": "https://www.daikin.com/-/media/Project/Daikin/daikin_com/products/ac/services/error_codes/pdf/sm-ts3_p1-6_errorcode-pdf.pdf?hash=0C5B15A10CD08DD64B417662A3365EF9&rev=-1#page=1",
    "scope": [
      "Daikin SM-TS3 combined RA/SkyAir/VRV/PA matrix, p. 1; only systems with the listed function, not universal.",
      "Daikin SM-TS3, tableau combiné p. 1 ; uniquement systèmes dotés de la fonction indiquée.",
      "جدول دايكن SM-TS3 المشترك ص1؛ للأنظمة المزودة بالوظيفة المذكورة فقط.",
      "Matriz conjunta Daikin SM-TS3 pág. 1; solo sistemas con la función indicada."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "daikin-ac-mc"
  },
  {
    "brand": "Whirlpool",
    "category": "washer",
    "code": "F0 E2",
    "issue": "suds",
    "source": "https://producthelp.whirlpool.com/Laundry/Washers/Front_Load_Washers/Error_Codes/%22F%22_Error_Codes/F0_E2_-_Front_Load_Washer",
    "scope": [
      "Whirlpool front-load washer support; confirm exact model.",
      "Assistance Whirlpool, lave-linge frontal ; vérifier le modèle.",
      "دعم Whirlpool لغسالات التحميل الأمامي؛ تحقق من الطراز.",
      "Soporte Whirlpool lavadora frontal; confirma modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "whirlpool-washer-f0-e2"
  },
  {
    "brand": "Maytag",
    "category": "washer",
    "code": "F0 E2",
    "issue": "suds",
    "source": "https://producthelp.maytag.com/Laundry/Washers/Front_Load_Washers/Error_Codes/%22F%22_Error_Codes/F0_E2_-_Front_Load_Washer",
    "scope": [
      "Maytag front-load washer support; confirm exact model.",
      "Assistance Maytag, lave-linge frontal ; vérifier le modèle.",
      "دعم Maytag لغسالات التحميل الأمامي؛ تحقق من الطراز.",
      "Soporte Maytag lavadora frontal; confirma modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-washer-f0-e2"
  },
  {
    "brand": "Whirlpool",
    "category": "washer",
    "code": "F5 E1",
    "issue": "doorSensor",
    "source": "https://producthelp.whirlpool.com/Laundry/Washers/Front_Load_Washers/Error_Codes/%22F%22_Error_Codes/F5_E1_-_Front_Load_Washer",
    "scope": [
      "Whirlpool front-load washer support; confirm exact model.",
      "Assistance Whirlpool, lave-linge frontal ; vérifier le modèle.",
      "دعم Whirlpool لغسالات التحميل الأمامي؛ تحقق من الطراز.",
      "Soporte Whirlpool lavadora frontal; confirma modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "whirlpool-washer-f5-e1"
  },
  {
    "brand": "Maytag",
    "category": "washer",
    "code": "F5 E1",
    "issue": "doorSensor",
    "source": "https://producthelp.maytag.com/Laundry/Washers/Front_Load_Washers/Error_Codes/%22F%22_Error_Codes/F5_E1_-_Front_Load_Washer",
    "scope": [
      "Maytag front-load washer support; confirm exact model.",
      "Assistance Maytag, lave-linge frontal ; vérifier le modèle.",
      "دعم Maytag لغسالات التحميل الأمامي؛ تحقق من الطراز.",
      "Soporte Maytag lavadora frontal; confirma modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-washer-f5-e1"
  },
  {
    "brand": "Maytag",
    "category": "washer",
    "code": "F20",
    "issue": "fill",
    "source": "https://producthelp.maytag.com/Laundry/Washers/Front_Load_Washers/Error_Codes/%22F%22_Error_Codes/F20_-_Front_Load_Washer",
    "scope": [
      "Maytag front-load washer support; confirm exact model.",
      "Assistance Maytag, lave-linge frontal ; vérifier le modèle.",
      "دعم Maytag لغسالات التحميل الأمامي؛ تحقق من الطراز.",
      "Soporte Maytag lavadora frontal; confirma modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-washer-f20"
  },
  {
    "brand": "Maytag",
    "category": "washer",
    "code": "F21",
    "issue": "drain",
    "source": "https://producthelp.maytag.com/Laundry/Washers/Front_Load_Washers/Error_Codes/%22F%22_Error_Codes/F21_-_Front_Load_Washer",
    "scope": [
      "Maytag front-load washer support; confirm exact model.",
      "Assistance Maytag, lave-linge frontal ; vérifier le modèle.",
      "دعم Maytag لغسالات التحميل الأمامي؛ تحقق من الطراز.",
      "Soporte Maytag lavadora frontal; confirma modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-washer-f21"
  },
  {
    "brand": "Whirlpool",
    "category": "washer",
    "code": "F8 E3",
    "issue": "overflow",
    "source": "https://producthelp.whirlpool.com/Laundry/Washers/Front_Load_Washers/Error_Codes/%22F%22_Error_Codes/F8_E3_-_Front_Load_Washer",
    "scope": [
      "Whirlpool front-load washer support; confirm exact model.",
      "Assistance Whirlpool, lave-linge frontal ; vérifier le modèle.",
      "دعم Whirlpool لغسالات التحميل الأمامي؛ تحقق من الطراز.",
      "Soporte Whirlpool lavadora frontal; confirma modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "whirlpool-washer-f8-e3"
  },
  {
    "brand": "Maytag",
    "category": "washer",
    "code": "F8 E3",
    "issue": "overflow",
    "source": "https://producthelp.maytag.com/Laundry/Washers/Front_Load_Washers/Error_Codes/%22F%22_Error_Codes/F8_E3_-_Front_Load_Washer",
    "scope": [
      "Maytag front-load washer support; confirm exact model.",
      "Assistance Maytag, lave-linge frontal ; vérifier le modèle.",
      "دعم Maytag لغسالات التحميل الأمامي؛ تحقق من الطراز.",
      "Soporte Maytag lavadora frontal; confirma modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-washer-f8-e3"
  },
  {
    "brand": "Maytag",
    "category": "washer",
    "code": "F22",
    "issue": "door",
    "source": "https://producthelp.maytag.com/Laundry/Washers/Front_Load_Washers/Error_Codes/%22F%22_Error_Codes/F22_-_Front_Load_Washer",
    "scope": [
      "Maytag front-load washer support; confirm exact model.",
      "Assistance Maytag, lave-linge frontal ; vérifier le modèle.",
      "دعم Maytag لغسالات التحميل الأمامي؛ تحقق من الطراز.",
      "Soporte Maytag lavadora frontal; confirma modelo."
    ],
    "status": "reference-listed",
    "reviewed": "2026-12-10",
    "slug": "maytag-washer-f22"
  }
,
{"brand":"AEG","category":"washer","code":"E10","issue":"fill","source":"https://support.aeg.co.uk/support-articles/article/washing-machine-displays-error-code-e10-e11-c1-or-emits-1-beep-1-flash","scope":["AEG UK washer support; confirm exact model and regional manual.","AEG — documentation citée ; confirmer le modèle exact et la notice régionale.","AEG — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","AEG — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"aeg-washer-e10"},
{"brand":"AEG","category":"washer","code":"E11","issue":"fill","source":"https://support.aeg.co.uk/support-articles/article/washing-machine-displays-error-code-e10-e11-c1-or-emits-1-beep-1-flash","scope":["AEG UK washer support; confirm exact model and regional manual.","AEG — documentation citée ; confirmer le modèle exact et la notice régionale.","AEG — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","AEG — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"aeg-washer-e11"},
{"brand":"AEG","category":"washer","code":"C1","issue":"fill","source":"https://support.aeg.co.uk/support-articles/article/washing-machine-displays-error-code-e10-e11-c1-or-emits-1-beep-1-flash","scope":["AEG UK washer support; confirm exact model and regional manual.","AEG — documentation citée ; confirmer le modèle exact et la notice régionale.","AEG — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","AEG — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"aeg-washer-c1"},
{"brand":"AEG","category":"washer","code":"E20","issue":"drain","source":"https://support.aeg.co.uk/support-articles/article/washing-machine-displays-error-code-e20-e21-or-c2-emits-2-beeps-or-2-flashes","scope":["AEG UK washer support; confirm exact model and regional manual.","AEG — documentation citée ; confirmer le modèle exact et la notice régionale.","AEG — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","AEG — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"aeg-washer-e20"},
{"brand":"AEG","category":"washer","code":"E21","issue":"drain","source":"https://support.aeg.co.uk/support-articles/article/washing-machine-displays-error-code-e20-e21-or-c2-emits-2-beeps-or-2-flashes","scope":["AEG UK washer support; confirm exact model and regional manual.","AEG — documentation citée ; confirmer le modèle exact et la notice régionale.","AEG — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","AEG — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"aeg-washer-e21"},
{"brand":"AEG","category":"washer","code":"E22","issue":"drain","source":"https://support.aeg.co.uk/support-articles/article/washing-machine-displays-error-code-e20-e21-or-c2-emits-2-beeps-or-2-flashes","scope":["AEG UK washer support; confirm exact model and regional manual.","AEG — documentation citée ; confirmer le modèle exact et la notice régionale.","AEG — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","AEG — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"aeg-washer-e22"},
{"brand":"AEG","category":"washer","code":"E23","issue":"drain","source":"https://support.aeg.co.uk/support-articles/article/washing-machine-displays-error-code-e20-e21-or-c2-emits-2-beeps-or-2-flashes","scope":["AEG UK washer support; confirm exact model and regional manual.","AEG — documentation citée ; confirmer le modèle exact et la notice régionale.","AEG — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","AEG — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"aeg-washer-e23"},
{"brand":"AEG","category":"washer","code":"E24","issue":"drain","source":"https://support.aeg.co.uk/support-articles/article/washing-machine-displays-error-code-e20-e21-or-c2-emits-2-beeps-or-2-flashes","scope":["AEG UK washer support; confirm exact model and regional manual.","AEG — documentation citée ; confirmer le modèle exact et la notice régionale.","AEG — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","AEG — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"aeg-washer-e24"},
{"brand":"AEG","category":"washer","code":"C2","issue":"drain","source":"https://support.aeg.co.uk/support-articles/article/washing-machine-displays-error-code-e20-e21-or-c2-emits-2-beeps-or-2-flashes","scope":["AEG UK washer support; confirm exact model and regional manual.","AEG — documentation citée ; confirmer le modèle exact et la notice régionale.","AEG — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","AEG — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"aeg-washer-c2"},
{"brand":"AEG","category":"dishwasher","code":"i10","issue":"fill","source":"https://support.aeg.co.uk/support-articles/article/dishwasher-displays-an-error-code-how-to-fix-it","scope":["AEG UK dishwasher support; confirm exact model and regional manual.","AEG — documentation citée ; confirmer le modèle exact et la notice régionale.","AEG — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","AEG — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"aeg-dishwasher-i10"},
{"brand":"AEG","category":"dishwasher","code":"i11","issue":"fill","source":"https://support.aeg.co.uk/support-articles/article/dishwasher-displays-an-error-code-how-to-fix-it","scope":["AEG UK dishwasher support; confirm exact model and regional manual.","AEG — documentation citée ; confirmer le modèle exact et la notice régionale.","AEG — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","AEG — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"aeg-dishwasher-i11"},
{"brand":"AEG","category":"dishwasher","code":"AL5","issue":"fill","source":"https://support.aeg.co.uk/support-articles/article/dishwasher-displays-an-error-code-how-to-fix-it","scope":["AEG UK dishwasher support; confirm exact model and regional manual.","AEG — documentation citée ; confirmer le modèle exact et la notice régionale.","AEG — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","AEG — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"aeg-dishwasher-al5"},
{"brand":"AEG","category":"dishwasher","code":"C1","issue":"fill","source":"https://support.aeg.co.uk/support-articles/article/dishwasher-displays-an-error-code-how-to-fix-it","scope":["AEG UK dishwasher support; confirm exact model and regional manual.","AEG — documentation citée ; confirmer le modèle exact et la notice régionale.","AEG — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","AEG — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"aeg-dishwasher-c1"},
{"brand":"AEG","category":"dishwasher","code":"i20","issue":"drain","source":"https://support.aeg.co.uk/support-articles/article/dishwasher-displays-an-error-code-how-to-fix-it","scope":["AEG UK dishwasher support; confirm exact model and regional manual.","AEG — documentation citée ; confirmer le modèle exact et la notice régionale.","AEG — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","AEG — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"aeg-dishwasher-i20"},
{"brand":"AEG","category":"dishwasher","code":"C2","issue":"drain","source":"https://support.aeg.co.uk/support-articles/article/dishwasher-displays-an-error-code-how-to-fix-it","scope":["AEG UK dishwasher support; confirm exact model and regional manual.","AEG — documentation citée ; confirmer le modèle exact et la notice régionale.","AEG — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","AEG — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"aeg-dishwasher-c2"},
{"brand":"AEG","category":"dishwasher","code":"F2","issue":"drain","source":"https://support.aeg.co.uk/support-articles/article/dishwasher-displays-an-error-code-how-to-fix-it","scope":["AEG UK dishwasher support; confirm exact model and regional manual.","AEG — documentation citée ; confirmer le modèle exact et la notice régionale.","AEG — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","AEG — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"aeg-dishwasher-f2"},
{"brand":"AEG","category":"dishwasher","code":"AL6","issue":"drain","source":"https://support.aeg.co.uk/support-articles/article/dishwasher-displays-an-error-code-how-to-fix-it","scope":["AEG UK dishwasher support; confirm exact model and regional manual.","AEG — documentation citée ; confirmer le modèle exact et la notice régionale.","AEG — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","AEG — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"aeg-dishwasher-al6"},
{"brand":"AEG","category":"dishwasher","code":"i30","issue":"leak","source":"https://support.aeg.co.uk/support-articles/article/dishwasher-displays-an-error-code-how-to-fix-it","scope":["AEG UK dishwasher support; confirm exact model and regional manual.","AEG — documentation citée ; confirmer le modèle exact et la notice régionale.","AEG — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","AEG — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"aeg-dishwasher-i30"},
{"brand":"AEG","category":"dishwasher","code":"i40","issue":"pressure","source":"https://support.aeg.co.uk/support-articles/article/dishwasher-displays-an-error-code-how-to-fix-it","scope":["AEG UK dishwasher support; confirm exact model and regional manual.","AEG — documentation citée ; confirmer le modèle exact et la notice régionale.","AEG — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","AEG — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"aeg-dishwasher-i40"},
{"brand":"AEG","category":"dishwasher","code":"i43","issue":"pressure","source":"https://support.aeg.co.uk/support-articles/article/dishwasher-displays-an-error-code-how-to-fix-it","scope":["AEG UK dishwasher support; confirm exact model and regional manual.","AEG — documentation citée ; confirmer le modèle exact et la notice régionale.","AEG — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","AEG — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"aeg-dishwasher-i43"},
{"brand":"AEG","category":"dishwasher","code":"i44","issue":"pressure","source":"https://support.aeg.co.uk/support-articles/article/dishwasher-displays-an-error-code-how-to-fix-it","scope":["AEG UK dishwasher support; confirm exact model and regional manual.","AEG — documentation citée ; confirmer le modèle exact et la notice régionale.","AEG — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","AEG — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"aeg-dishwasher-i44"},
{"brand":"AEG","category":"dishwasher","code":"i50","issue":"motor","source":"https://support.aeg.co.uk/support-articles/article/dishwasher-displays-an-error-code-how-to-fix-it","scope":["AEG UK dishwasher support; confirm exact model and regional manual.","AEG — documentation citée ; confirmer le modèle exact et la notice régionale.","AEG — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","AEG — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"aeg-dishwasher-i50"},
{"brand":"AEG","category":"dishwasher","code":"i60","issue":"heat","source":"https://support.aeg.co.uk/support-articles/article/dishwasher-displays-an-error-code-how-to-fix-it","scope":["AEG UK dishwasher support; confirm exact model and regional manual.","AEG — documentation citée ; confirmer le modèle exact et la notice régionale.","AEG — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","AEG — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"aeg-dishwasher-i60"},
{"brand":"AEG","category":"dishwasher","code":"i61","issue":"heat","source":"https://support.aeg.co.uk/support-articles/article/dishwasher-displays-an-error-code-how-to-fix-it","scope":["AEG UK dishwasher support; confirm exact model and regional manual.","AEG — documentation citée ; confirmer le modèle exact et la notice régionale.","AEG — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","AEG — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"aeg-dishwasher-i61"},
{"brand":"AEG","category":"dishwasher","code":"i69","issue":"heat","source":"https://support.aeg.co.uk/support-articles/article/dishwasher-displays-an-error-code-how-to-fix-it","scope":["AEG UK dishwasher support; confirm exact model and regional manual.","AEG — documentation citée ; confirmer le modèle exact et la notice régionale.","AEG — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","AEG — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"aeg-dishwasher-i69"},
{"brand":"AEG","category":"dishwasher","code":"i6C","issue":"heat","source":"https://support.aeg.co.uk/support-articles/article/dishwasher-displays-an-error-code-how-to-fix-it","scope":["AEG UK dishwasher support; confirm exact model and regional manual.","AEG — documentation citée ; confirmer le modèle exact et la notice régionale.","AEG — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","AEG — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"aeg-dishwasher-i6c"},
{"brand":"AEG","category":"dishwasher","code":"iF0","issue":"pressure","source":"https://support.aeg.co.uk/support-articles/article/dishwasher-displays-an-error-code-how-to-fix-it","scope":["AEG UK dishwasher support; confirm exact model and regional manual.","AEG — documentation citée ; confirmer le modèle exact et la notice régionale.","AEG — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","AEG — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"aeg-dishwasher-if0"},
{"brand":"AEG","category":"dishwasher","code":"iF1","issue":"pressure","source":"https://support.aeg.co.uk/support-articles/article/dishwasher-displays-an-error-code-how-to-fix-it","scope":["AEG UK dishwasher support; confirm exact model and regional manual.","AEG — documentation citée ; confirmer le modèle exact et la notice régionale.","AEG — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","AEG — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"aeg-dishwasher-if1"},
{"brand":"Indesit","category":"washer","code":"F01","issue":"control","source":"https://indesitservice.co.uk/washing-machine-repair/error-codes","scope":["Indesit UK washer support; confirm exact model and regional manual.","Indesit — documentation citée ; confirmer le modèle exact et la notice régionale.","Indesit — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Indesit — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"indesit-washer-f01"},
{"brand":"Indesit","category":"washer","code":"F05","issue":"drain","source":"https://indesitservice.co.uk/washing-machine-repair/error-codes","scope":["Indesit UK washer support; confirm exact model and regional manual.","Indesit — documentation citée ; confirmer le modèle exact et la notice régionale.","Indesit — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Indesit — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"indesit-washer-f05"},
{"brand":"Indesit","category":"washer","code":"F06","issue":"door","source":"https://indesitservice.co.uk/washing-machine-repair/error-codes","scope":["Indesit UK washer support; confirm exact model and regional manual.","Indesit — documentation citée ; confirmer le modèle exact et la notice régionale.","Indesit — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Indesit — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"indesit-washer-f06"},
{"brand":"Indesit","category":"washer","code":"F07","issue":"heat","source":"https://indesitservice.co.uk/washing-machine-repair/error-codes","scope":["Indesit UK washer support; confirm exact model and regional manual.","Indesit — documentation citée ; confirmer le modèle exact et la notice régionale.","Indesit — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Indesit — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"indesit-washer-f07"},
{"brand":"Indesit","category":"washer","code":"F08","issue":"heat","source":"https://indesitservice.co.uk/washing-machine-repair/error-codes","scope":["Indesit UK washer support; confirm exact model and regional manual.","Indesit — documentation citée ; confirmer le modèle exact et la notice régionale.","Indesit — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Indesit — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"indesit-washer-f08"},
{"brand":"Indesit","category":"washer","code":"F09","issue":"control","source":"https://indesitservice.co.uk/washing-machine-repair/error-codes","scope":["Indesit UK washer support; confirm exact model and regional manual.","Indesit — documentation citée ; confirmer le modèle exact et la notice régionale.","Indesit — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Indesit — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"indesit-washer-f09"},
{"brand":"Indesit","category":"washer","code":"F11","issue":"drainMotor","source":"https://indesitservice.co.uk/washing-machine-repair/error-codes","scope":["Indesit UK washer support; confirm exact model and regional manual.","Indesit — documentation citée ; confirmer le modèle exact et la notice régionale.","Indesit — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Indesit — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"indesit-washer-f11"},
{"brand":"Indesit","category":"washer","code":"F12","issue":"control","source":"https://indesitservice.co.uk/washing-machine-repair/error-codes","scope":["Indesit UK washer support; confirm exact model and regional manual.","Indesit — documentation citée ; confirmer le modèle exact et la notice régionale.","Indesit — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Indesit — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"indesit-washer-f12"},
{"brand":"Indesit","category":"dishwasher","code":"F01","issue":"leak","source":"https://indesitservice.co.uk/search","scope":["Indesit UK dishwasher support; confirm exact model and regional manual.","Indesit — documentation citée ; confirmer le modèle exact et la notice régionale.","Indesit — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Indesit — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"indesit-dishwasher-f01"},
{"brand":"Indesit","category":"dishwasher","code":"F02","issue":"fill","source":"https://indesitservice.co.uk/search","scope":["Indesit UK dishwasher support; confirm exact model and regional manual.","Indesit — documentation citée ; confirmer le modèle exact et la notice régionale.","Indesit — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Indesit — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"indesit-dishwasher-f02"},
{"brand":"Indesit","category":"dishwasher","code":"F03","issue":"drain","source":"https://indesitservice.co.uk/search","scope":["Indesit UK dishwasher support; confirm exact model and regional manual.","Indesit — documentation citée ; confirmer le modèle exact et la notice régionale.","Indesit — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Indesit — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"indesit-dishwasher-f03"},
{"brand":"Haier","category":"washer","code":"E2","issue":"door","source":"https://www.haier.com/ae/service-support/self-service/20150215_83241.shtml","scope":["Haier UAE washer support; confirm exact model and regional manual.","Haier — documentation citée ; confirmer le modèle exact et la notice régionale.","Haier — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Haier — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"haier-washer-e2"},
{"brand":"Haier","category":"washer","code":"E4","issue":"fillDrain","source":"https://www.haier.com/ae/service-support/self-service/20150215_83241.shtml","scope":["Haier UAE washer support; confirm exact model and regional manual.","Haier — documentation citée ; confirmer le modèle exact et la notice régionale.","Haier — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Haier — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"haier-washer-e4"},
{"brand":"Haier","category":"washer","code":"E1","issue":"drain","source":"https://www.haier.com/in/service-support/self-service/20180511_102696.shtml","scope":["Haier India drum washer support; confirm exact model and regional manual.","Haier — documentation citée ; confirmer le modèle exact et la notice régionale.","Haier — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Haier — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"haier-washer-e1"},
{"brand":"Haier","category":"fridge","code":"F1","issue":"sensor","source":"https://www.haier.com/in/service-support/self-service/20230118_205350.shtml","scope":["Haier India refrigerator series; manufacturer requires service; confirm exact model and regional manual.","Haier — documentation citée ; confirmer le modèle exact et la notice régionale.","Haier — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Haier — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"haier-fridge-f1"},
{"brand":"Haier","category":"fridge","code":"F2","issue":"sensor","source":"https://www.haier.com/in/service-support/self-service/20230118_205350.shtml","scope":["Haier India refrigerator series; manufacturer requires service; confirm exact model and regional manual.","Haier — documentation citée ; confirmer le modèle exact et la notice régionale.","Haier — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Haier — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"haier-fridge-f2"},
{"brand":"Haier","category":"fridge","code":"F3","issue":"sensor","source":"https://www.haier.com/in/service-support/self-service/20230118_205350.shtml","scope":["Haier India refrigerator series; manufacturer requires service; confirm exact model and regional manual.","Haier — documentation citée ; confirmer le modèle exact et la notice régionale.","Haier — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Haier — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"haier-fridge-f3"},
{"brand":"Haier","category":"fridge","code":"F4","issue":"sensor","source":"https://www.haier.com/in/service-support/self-service/20230118_205350.shtml","scope":["Haier India refrigerator series; manufacturer requires service; confirm exact model and regional manual.","Haier — documentation citée ; confirmer le modèle exact et la notice régionale.","Haier — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Haier — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"haier-fridge-f4"},
{"brand":"Haier","category":"fridge","code":"F5","issue":"sensor","source":"https://www.haier.com/in/service-support/self-service/20230118_205350.shtml","scope":["Haier India refrigerator series; manufacturer requires service; confirm exact model and regional manual.","Haier — documentation citée ; confirmer le modèle exact et la notice régionale.","Haier — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Haier — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"haier-fridge-f5"},
{"brand":"Haier","category":"fridge","code":"F6","issue":"sensor","source":"https://www.haier.com/in/service-support/self-service/20230118_205350.shtml","scope":["Haier India refrigerator series; manufacturer requires service; confirm exact model and regional manual.","Haier — documentation citée ; confirmer le modèle exact et la notice régionale.","Haier — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Haier — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"haier-fridge-f6"},
{"brand":"Haier","category":"fridge","code":"F7","issue":"sensor","source":"https://www.haier.com/in/service-support/self-service/20230118_205350.shtml","scope":["Haier India refrigerator series; manufacturer requires service; confirm exact model and regional manual.","Haier — documentation citée ; confirmer le modèle exact et la notice régionale.","Haier — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Haier — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"haier-fridge-f7"},
{"brand":"Haier","category":"fridge","code":"F8","issue":"sensor","source":"https://www.haier.com/in/service-support/self-service/20230118_205350.shtml","scope":["Haier India refrigerator series; manufacturer requires service; confirm exact model and regional manual.","Haier — documentation citée ; confirmer le modèle exact et la notice régionale.","Haier — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Haier — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"haier-fridge-f8"},
{"brand":"Haier","category":"fridge","code":"F9","issue":"sensor","source":"https://www.haier.com/in/service-support/self-service/20230118_205350.shtml","scope":["Haier India refrigerator series; manufacturer requires service; confirm exact model and regional manual.","Haier — documentation citée ; confirmer le modèle exact et la notice régionale.","Haier — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Haier — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"haier-fridge-f9"},
{"brand":"Haier","category":"fridge","code":"E0","issue":"communication","source":"https://www.haier.com/in/service-support/self-service/20230118_205350.shtml","scope":["Haier India refrigerator series; manufacturer requires service; confirm exact model and regional manual.","Haier — documentation citée ; confirmer le modèle exact et la notice régionale.","Haier — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Haier — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"haier-fridge-e0"},
{"brand":"Haier","category":"fridge","code":"E1","issue":"fan","source":"https://www.haier.com/in/service-support/self-service/20230118_205350.shtml","scope":["Haier India refrigerator series; manufacturer requires service; confirm exact model and regional manual.","Haier — documentation citée ; confirmer le modèle exact et la notice régionale.","Haier — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Haier — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"haier-fridge-e1"},
{"brand":"Haier","category":"fridge","code":"E2","issue":"fan","source":"https://www.haier.com/in/service-support/self-service/20230118_205350.shtml","scope":["Haier India refrigerator series; manufacturer requires service; confirm exact model and regional manual.","Haier — documentation citée ; confirmer le modèle exact et la notice régionale.","Haier — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Haier — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"haier-fridge-e2"},
{"brand":"Haier","category":"fridge","code":"E6","issue":"fan","source":"https://www.haier.com/in/service-support/self-service/20230118_205350.shtml","scope":["Haier India refrigerator series; manufacturer requires service; confirm exact model and regional manual.","Haier — documentation citée ; confirmer le modèle exact et la notice régionale.","Haier — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Haier — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"haier-fridge-e6"},
{"brand":"Haier","category":"fridge","code":"E9","issue":"fan","source":"https://www.haier.com/in/service-support/self-service/20230118_205350.shtml","scope":["Haier India refrigerator series; manufacturer requires service; confirm exact model and regional manual.","Haier — documentation citée ; confirmer le modèle exact et la notice régionale.","Haier — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Haier — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"haier-fridge-e9"},
{"brand":"Haier","category":"fridge","code":"Er","issue":"iceFunction","source":"https://www.haier.com/in/service-support/self-service/20230118_205350.shtml","scope":["Haier India refrigerator series; manufacturer requires service; confirm exact model and regional manual.","Haier — documentation citée ; confirmer le modèle exact et la notice régionale.","Haier — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Haier — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"haier-fridge-er"},
{"brand":"Haier","category":"ac","code":"E7","issue":"communication","source":"https://www.haier.com/in/service-support/self-service/20160120_102612.shtml","scope":["Haier India indoor-display AC series; qualified service only; confirm exact model and regional manual.","Haier — documentation citée ; confirmer le modèle exact et la notice régionale.","Haier — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Haier — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"haier-ac-e7"},
{"brand":"Haier","category":"ac","code":"E1","issue":"roomThermistor","source":"https://www.haier.com/in/service-support/self-service/20160120_102612.shtml","scope":["Haier India indoor-display AC series; qualified service only; confirm exact model and regional manual.","Haier — documentation citée ; confirmer le modèle exact et la notice régionale.","Haier — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Haier — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"haier-ac-e1"},
{"brand":"Haier","category":"ac","code":"E2","issue":"coilThermistor","source":"https://www.haier.com/in/service-support/self-service/20160120_102612.shtml","scope":["Haier India indoor-display AC series; qualified service only; confirm exact model and regional manual.","Haier — documentation citée ; confirmer le modèle exact et la notice régionale.","Haier — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Haier — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"haier-ac-e2"},
{"brand":"Haier","category":"ac","code":"E5","issue":"freezeProtection","source":"https://www.haier.com/in/service-support/self-service/20160120_102612.shtml","scope":["Haier India indoor-display AC series; qualified service only; confirm exact model and regional manual.","Haier — documentation citée ; confirmer le modèle exact et la notice régionale.","Haier — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Haier — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"haier-ac-e5"},
{"brand":"Haier","category":"ac","code":"E14","issue":"indoorFan","source":"https://www.haier.com/in/service-support/self-service/20160120_102612.shtml","scope":["Haier India indoor-display AC series; qualified service only; confirm exact model and regional manual.","Haier — documentation citée ; confirmer le modèle exact et la notice régionale.","Haier — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Haier — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"haier-ac-e14"},
{"brand":"Haier","category":"ac","code":"F6","issue":"outdoorTempSensor","source":"https://www.haier.com/in/service-support/self-service/20160120_102612.shtml","scope":["Haier India indoor-display AC series; qualified service only; confirm exact model and regional manual.","Haier — documentation citée ; confirmer le modèle exact et la notice régionale.","Haier — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Haier — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"haier-ac-f6"},
{"brand":"Haier","category":"ac","code":"F8","issue":"fan","source":"https://www.haier.com/in/service-support/self-service/20160120_102612.shtml","scope":["Haier India indoor-display AC series; qualified service only; confirm exact model and regional manual.","Haier — documentation citée ; confirmer le modèle exact et la notice régionale.","Haier — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Haier — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"haier-ac-f8"},
{"brand":"Haier","category":"ac","code":"F13","issue":"refrigerant","source":"https://www.haier.com/in/service-support/self-service/20160120_102612.shtml","scope":["Haier India indoor-display AC series; qualified service only; confirm exact model and regional manual.","Haier — documentation citée ; confirmer le modèle exact et la notice régionale.","Haier — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Haier — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"haier-ac-f13"},
{"brand":"Haier","category":"ac","code":"F19","issue":"voltage","source":"https://www.haier.com/in/service-support/self-service/20160120_102612.shtml","scope":["Haier India indoor-display AC series; qualified service only; confirm exact model and regional manual.","Haier — documentation citée ; confirmer le modèle exact et la notice régionale.","Haier — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Haier — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"haier-ac-f19"},
{"brand":"Haier","category":"ac","code":"F20","issue":"pressureHigh","source":"https://www.haier.com/in/service-support/self-service/20160120_102612.shtml","scope":["Haier India indoor-display AC series; qualified service only; confirm exact model and regional manual.","Haier — documentation citée ; confirmer le modèle exact et la notice régionale.","Haier — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Haier — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"haier-ac-f20"},
{"brand":"Haier","category":"ac","code":"F21","issue":"coilThermistor","source":"https://www.haier.com/in/service-support/self-service/20160120_102612.shtml","scope":["Haier India indoor-display AC series; qualified service only; confirm exact model and regional manual.","Haier — documentation citée ; confirmer le modèle exact et la notice régionale.","Haier — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Haier — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"haier-ac-f21"},
{"brand":"Haier","category":"ac","code":"F25","issue":"dischargePipeSensor","source":"https://www.haier.com/in/service-support/self-service/20160120_102612.shtml","scope":["Haier India indoor-display AC series; qualified service only; confirm exact model and regional manual.","Haier — documentation citée ; confirmer le modèle exact et la notice régionale.","Haier — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Haier — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"haier-ac-f25"},
{"brand":"Haier","category":"ac","code":"F28","issue":"compressorPosition","source":"https://www.haier.com/in/service-support/self-service/20160120_102612.shtml","scope":["Haier India indoor-display AC series; qualified service only; confirm exact model and regional manual.","Haier — documentation citée ; confirmer le modèle exact et la notice régionale.","Haier — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Haier — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"haier-ac-f28"},
{"brand":"Hisense","category":"washer","code":"F01","issue":"fill","source":"https://dtc-aus-api.hisense.com/medias/manual-HWFY1014-UM.pdf?context=bWFzdGVyfG1hbnVhbHwyODg0MzM0fGFwcGxpY2F0aW9uL3BkZnxhRGxpTDJoa1lTODROems1TVRjMk1qazBORE13TDBoWFJsa3hNREUwTFZWTkxuQmtaZ3xmOGE0Y2U1MmExMDc5N2FhMjJhZDUyZGUzMjZhNDAxMjg3NjI5ZGZkOGJmZmQxMzUxZmMwOTAxZjZiYzZkODAz#page=2","scope":["Hisense HWFY7514/8514/9514/1014 series, quick manual p.2; confirm exact model and regional manual.","Hisense — documentation citée ; confirmer le modèle exact et la notice régionale.","Hisense — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Hisense — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"hisense-washer-f01"},
{"brand":"Hisense","category":"washer","code":"F03","issue":"drain","source":"https://dtc-aus-api.hisense.com/medias/manual-HWFY1014-UM.pdf?context=bWFzdGVyfG1hbnVhbHwyODg0MzM0fGFwcGxpY2F0aW9uL3BkZnxhRGxpTDJoa1lTODROems1TVRjMk1qazBORE13TDBoWFJsa3hNREUwTFZWTkxuQmtaZ3xmOGE0Y2U1MmExMDc5N2FhMjJhZDUyZGUzMjZhNDAxMjg3NjI5ZGZkOGJmZmQxMzUxZmMwOTAxZjZiYzZkODAz#page=2","scope":["Hisense HWFY7514/8514/9514/1014 series, quick manual p.2; confirm exact model and regional manual.","Hisense — documentation citée ; confirmer le modèle exact et la notice régionale.","Hisense — المرجع المرفق؛ تحقق من الطراز الدقيق والدليل الإقليمي.","Hisense — documentación citada; confirma el modelo exacto y el manual regional."],"status":"reference-listed","reviewed":"2026-12-10","slug":"hisense-washer-f03"}
];

export const records=sourceRecords.map(gateRecord);
