export type BelarusLocationType = 'oblast' | 'district' | 'city'

export interface BelarusLocation {
  id: string
  name: string
  regionId: string
  cityId: string | null
  regionName: string
  type: BelarusLocationType
}

export const BELARUS_REGIONS: BelarusLocation[] = [
  {
    "id": "region:207",
    "name": "г. Минск",
    "regionId": "207",
    "cityId": null,
    "regionName": "г. Минск",
    "type": "oblast"
  },
  {
    "id": "region:201",
    "name": "Брестская область",
    "regionId": "201",
    "cityId": null,
    "regionName": "Брестская область",
    "type": "oblast"
  },
  {
    "id": "region:202",
    "name": "Витебская область",
    "regionId": "202",
    "cityId": null,
    "regionName": "Витебская область",
    "type": "oblast"
  },
  {
    "id": "region:203",
    "name": "Гомельская область",
    "regionId": "203",
    "cityId": null,
    "regionName": "Гомельская область",
    "type": "oblast"
  },
  {
    "id": "region:204",
    "name": "Гродненская область",
    "regionId": "204",
    "cityId": null,
    "regionName": "Гродненская область",
    "type": "oblast"
  },
  {
    "id": "region:205",
    "name": "Минская область",
    "regionId": "205",
    "cityId": null,
    "regionName": "Минская область",
    "type": "oblast"
  },
  {
    "id": "region:206",
    "name": "Могилевская область",
    "regionId": "206",
    "cityId": null,
    "regionName": "Могилевская область",
    "type": "oblast"
  }
]

export const BELARUS_CITIES_AND_DISTRICTS: BelarusLocation[] = [
  {
    "id": "city:207:133",
    "name": "Минск",
    "regionId": "207",
    "cityId": "133",
    "regionName": "г. Минск",
    "type": "city"
  },
  {
    "id": "city:203:104",
    "name": "Гомель",
    "regionId": "203",
    "cityId": "104",
    "regionName": "Гомельская область",
    "type": "city"
  },
  {
    "id": "city:201:72",
    "name": "Брест",
    "regionId": "201",
    "cityId": "72",
    "regionName": "Брестская область",
    "type": "city"
  },
  {
    "id": "city:202:130",
    "name": "Витебск",
    "regionId": "202",
    "cityId": "130",
    "regionName": "Витебская область",
    "type": "city"
  },
  {
    "id": "city:204:67",
    "name": "Гродно",
    "regionId": "204",
    "cityId": "67",
    "regionName": "Гродненская область",
    "type": "city"
  },
  {
    "id": "city:206:131",
    "name": "Могилев",
    "regionId": "206",
    "cityId": "131",
    "regionName": "Могилевская область",
    "type": "city"
  },
  {
    "id": "city:201:48",
    "name": "Антополь",
    "regionId": "201",
    "cityId": "48",
    "regionName": "Брестская область",
    "type": "city"
  },
  {
    "id": "city:204:168",
    "name": "Б. Берестовица",
    "regionId": "204",
    "cityId": "168",
    "regionName": "Гродненская область",
    "type": "city"
  },
  {
    "id": "city:201:10",
    "name": "Барановичи",
    "regionId": "201",
    "cityId": "10",
    "regionName": "Брестская область",
    "type": "city"
  },
  {
    "id": "city:201:1010",
    "name": "Барановичский р-н",
    "regionId": "201",
    "cityId": "1010",
    "regionName": "Брестская область",
    "type": "district"
  },
  {
    "id": "city:202:93",
    "name": "Барань",
    "regionId": "202",
    "cityId": "93",
    "regionName": "Витебская область",
    "type": "city"
  },
  {
    "id": "city:202:78",
    "name": "Бегомль",
    "regionId": "202",
    "cityId": "78",
    "regionName": "Витебская область",
    "type": "city"
  },
  {
    "id": "city:201:17",
    "name": "Белоозерск",
    "regionId": "201",
    "cityId": "17",
    "regionName": "Брестская область",
    "type": "city"
  },
  {
    "id": "city:206:116",
    "name": "Белыничи",
    "regionId": "206",
    "cityId": "116",
    "regionName": "Могилевская область",
    "type": "city"
  },
  {
    "id": "city:206:1116",
    "name": "Белыничский р-н",
    "regionId": "206",
    "cityId": "1116",
    "regionName": "Могилевская область",
    "type": "district"
  },
  {
    "id": "city:201:16",
    "name": "Береза",
    "regionId": "201",
    "cityId": "16",
    "regionName": "Брестская область",
    "type": "city"
  },
  {
    "id": "city:205:159",
    "name": "Березино",
    "regionId": "205",
    "cityId": "159",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:205:1159",
    "name": "Березинский р-н",
    "regionId": "205",
    "cityId": "1159",
    "regionName": "Минская область",
    "type": "district"
  },
  {
    "id": "city:204:102",
    "name": "Березовка",
    "regionId": "204",
    "cityId": "102",
    "regionName": "Гродненская область",
    "type": "city"
  },
  {
    "id": "city:201:1016",
    "name": "Березовский р-н",
    "regionId": "201",
    "cityId": "1016",
    "regionName": "Брестская область",
    "type": "district"
  },
  {
    "id": "city:204:1168",
    "name": "Берестовицкий р-н",
    "regionId": "204",
    "cityId": "1168",
    "regionName": "Гродненская область",
    "type": "district"
  },
  {
    "id": "city:202:64",
    "name": "Бешенковичи",
    "regionId": "202",
    "cityId": "64",
    "regionName": "Витебская область",
    "type": "city"
  },
  {
    "id": "city:202:1064",
    "name": "Бешенковичский р-н",
    "regionId": "202",
    "cityId": "1064",
    "regionName": "Витебская область",
    "type": "district"
  },
  {
    "id": "city:206:106",
    "name": "Бобруйск",
    "regionId": "206",
    "cityId": "106",
    "regionName": "Могилевская область",
    "type": "city"
  },
  {
    "id": "city:206:1106",
    "name": "Бобруйский р-н",
    "regionId": "206",
    "cityId": "1106",
    "regionName": "Могилевская область",
    "type": "district"
  },
  {
    "id": "city:202:81",
    "name": "Богушевск",
    "regionId": "202",
    "cityId": "81",
    "regionName": "Витебская область",
    "type": "city"
  },
  {
    "id": "city:205:156",
    "name": "Борисов",
    "regionId": "205",
    "cityId": "156",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:205:1156",
    "name": "Борисовский р-н",
    "regionId": "205",
    "cityId": "1156",
    "regionName": "Минская область",
    "type": "district"
  },
  {
    "id": "city:203:32",
    "name": "Брагин",
    "regionId": "203",
    "cityId": "32",
    "regionName": "Гомельская область",
    "type": "city"
  },
  {
    "id": "city:203:1032",
    "name": "Брагинский р-н",
    "regionId": "203",
    "cityId": "1032",
    "regionName": "Гомельская область",
    "type": "district"
  },
  {
    "id": "city:202:61",
    "name": "Браслав",
    "regionId": "202",
    "cityId": "61",
    "regionName": "Витебская область",
    "type": "city"
  },
  {
    "id": "city:202:1061",
    "name": "Браславский р-н",
    "regionId": "202",
    "cityId": "1061",
    "regionName": "Витебская область",
    "type": "district"
  },
  {
    "id": "city:201:1072",
    "name": "Брестский р-н",
    "regionId": "201",
    "cityId": "1072",
    "regionName": "Брестская область",
    "type": "district"
  },
  {
    "id": "city:203:33",
    "name": "Буда-Кошелево",
    "regionId": "203",
    "cityId": "33",
    "regionName": "Гомельская область",
    "type": "city"
  },
  {
    "id": "city:203:1033",
    "name": "Буда-Кошелёвский р-н",
    "regionId": "203",
    "cityId": "1033",
    "regionName": "Гомельская область",
    "type": "district"
  },
  {
    "id": "city:206:118",
    "name": "Быхов",
    "regionId": "206",
    "cityId": "118",
    "regionName": "Могилевская область",
    "type": "city"
  },
  {
    "id": "city:206:1118",
    "name": "Быховский р-н",
    "regionId": "206",
    "cityId": "1118",
    "regionName": "Могилевская область",
    "type": "district"
  },
  {
    "id": "city:203:236",
    "name": "Василевичи",
    "regionId": "203",
    "cityId": "236",
    "regionName": "Гомельская область",
    "type": "city"
  },
  {
    "id": "city:202:75",
    "name": "Верхнедвинск",
    "regionId": "202",
    "cityId": "75",
    "regionName": "Витебская область",
    "type": "city"
  },
  {
    "id": "city:202:1075",
    "name": "Верхнедвинский р-н",
    "regionId": "202",
    "cityId": "1075",
    "regionName": "Витебская область",
    "type": "district"
  },
  {
    "id": "city:203:34",
    "name": "Ветка",
    "regionId": "203",
    "cityId": "34",
    "regionName": "Гомельская область",
    "type": "city"
  },
  {
    "id": "city:203:1034",
    "name": "Ветковский р-н",
    "regionId": "203",
    "cityId": "1034",
    "regionName": "Гомельская область",
    "type": "district"
  },
  {
    "id": "city:205:151",
    "name": "Вилейка",
    "regionId": "205",
    "cityId": "151",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:205:1151",
    "name": "Вилейский р-н",
    "regionId": "205",
    "cityId": "1151",
    "regionName": "Минская область",
    "type": "district"
  },
  {
    "id": "city:202:1130",
    "name": "Витебский р-н",
    "regionId": "202",
    "cityId": "1130",
    "regionName": "Витебская область",
    "type": "district"
  },
  {
    "id": "city:204:3",
    "name": "Волковыск",
    "regionId": "204",
    "cityId": "3",
    "regionName": "Гродненская область",
    "type": "city"
  },
  {
    "id": "city:204:1003",
    "name": "Волковысский р-н",
    "regionId": "204",
    "cityId": "1003",
    "regionName": "Гродненская область",
    "type": "district"
  },
  {
    "id": "city:205:148",
    "name": "Воложин",
    "regionId": "205",
    "cityId": "148",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:205:1148",
    "name": "Воложинский р-н",
    "regionId": "205",
    "cityId": "1148",
    "regionName": "Минская область",
    "type": "district"
  },
  {
    "id": "city:204:101",
    "name": "Вороново",
    "regionId": "204",
    "cityId": "101",
    "regionName": "Гродненская область",
    "type": "city"
  },
  {
    "id": "city:204:1101",
    "name": "Вороновский р-н",
    "regionId": "204",
    "cityId": "1101",
    "regionName": "Гродненская область",
    "type": "district"
  },
  {
    "id": "city:201:128",
    "name": "Высокое",
    "regionId": "201",
    "cityId": "128",
    "regionName": "Брестская область",
    "type": "city"
  },
  {
    "id": "city:201:28",
    "name": "Ганцевичи",
    "regionId": "201",
    "cityId": "28",
    "regionName": "Брестская область",
    "type": "city"
  },
  {
    "id": "city:201:1028",
    "name": "Ганцевичский р-н",
    "regionId": "201",
    "cityId": "1028",
    "regionName": "Брестская область",
    "type": "district"
  },
  {
    "id": "city:202:54",
    "name": "Глубокое",
    "regionId": "202",
    "cityId": "54",
    "regionName": "Витебская область",
    "type": "city"
  },
  {
    "id": "city:202:1054",
    "name": "Глубокский р-н",
    "regionId": "202",
    "cityId": "1054",
    "regionName": "Витебская область",
    "type": "district"
  },
  {
    "id": "city:206:115",
    "name": "Глуск",
    "regionId": "206",
    "cityId": "115",
    "regionName": "Могилевская область",
    "type": "city"
  },
  {
    "id": "city:206:1115",
    "name": "Глусский р-н",
    "regionId": "206",
    "cityId": "1115",
    "regionName": "Могилевская область",
    "type": "district"
  },
  {
    "id": "city:203:1104",
    "name": "Гомельский р-н",
    "regionId": "203",
    "cityId": "1104",
    "regionName": "Гомельская область",
    "type": "district"
  },
  {
    "id": "city:206:1109",
    "name": "Горецкий р-н",
    "regionId": "206",
    "cityId": "1109",
    "regionName": "Могилевская область",
    "type": "district"
  },
  {
    "id": "city:206:109",
    "name": "Горки",
    "regionId": "206",
    "cityId": "109",
    "regionName": "Могилевская область",
    "type": "city"
  },
  {
    "id": "city:205:137",
    "name": "Городея",
    "regionId": "205",
    "cityId": "137",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:201:52",
    "name": "Городище",
    "regionId": "201",
    "cityId": "52",
    "regionName": "Брестская область",
    "type": "city"
  },
  {
    "id": "city:202:83",
    "name": "Городок",
    "regionId": "202",
    "cityId": "83",
    "regionName": "Витебская область",
    "type": "city"
  },
  {
    "id": "city:202:1083",
    "name": "Городокский р-н",
    "regionId": "202",
    "cityId": "1083",
    "regionName": "Витебская область",
    "type": "district"
  },
  {
    "id": "city:204:1067",
    "name": "Гродненский р-н",
    "regionId": "204",
    "cityId": "1067",
    "regionName": "Гродненская область",
    "type": "district"
  },
  {
    "id": "city:201:129",
    "name": "Давид-Городок",
    "regionId": "201",
    "cityId": "129",
    "regionName": "Брестская область",
    "type": "city"
  },
  {
    "id": "city:205:143",
    "name": "Дзержинск",
    "regionId": "205",
    "cityId": "143",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:205:1143",
    "name": "Дзержинский р-н",
    "regionId": "205",
    "cityId": "1143",
    "regionName": "Минская область",
    "type": "district"
  },
  {
    "id": "city:202:58",
    "name": "Дисна",
    "regionId": "202",
    "cityId": "58",
    "regionName": "Витебская область",
    "type": "city"
  },
  {
    "id": "city:203:35",
    "name": "Добруш",
    "regionId": "203",
    "cityId": "35",
    "regionName": "Гомельская область",
    "type": "city"
  },
  {
    "id": "city:203:1035",
    "name": "Добрушский р-н",
    "regionId": "203",
    "cityId": "1035",
    "regionName": "Гомельская область",
    "type": "district"
  },
  {
    "id": "city:202:1092",
    "name": "Докшицкий р-н",
    "regionId": "202",
    "cityId": "1092",
    "regionName": "Витебская область",
    "type": "district"
  },
  {
    "id": "city:202:92",
    "name": "Докшицы",
    "regionId": "202",
    "cityId": "92",
    "regionName": "Витебская область",
    "type": "city"
  },
  {
    "id": "city:206:113",
    "name": "Дрибин",
    "regionId": "206",
    "cityId": "113",
    "regionName": "Могилевская область",
    "type": "city"
  },
  {
    "id": "city:206:1113",
    "name": "Дрибинский р-н",
    "regionId": "206",
    "cityId": "1113",
    "regionName": "Могилевская область",
    "type": "district"
  },
  {
    "id": "city:201:47",
    "name": "Дрогичин",
    "regionId": "201",
    "cityId": "47",
    "regionName": "Брестская область",
    "type": "city"
  },
  {
    "id": "city:201:1047",
    "name": "Дрогичинский р-н",
    "regionId": "201",
    "cityId": "1047",
    "regionName": "Брестская область",
    "type": "district"
  },
  {
    "id": "city:202:1079",
    "name": "Дубровенский р-н",
    "regionId": "202",
    "cityId": "1079",
    "regionName": "Витебская область",
    "type": "district"
  },
  {
    "id": "city:202:79",
    "name": "Дубровно",
    "regionId": "202",
    "cityId": "79",
    "regionName": "Витебская область",
    "type": "city"
  },
  {
    "id": "city:204:38",
    "name": "Дятлово",
    "regionId": "204",
    "cityId": "38",
    "regionName": "Гродненская область",
    "type": "city"
  },
  {
    "id": "city:204:1038",
    "name": "Дятловский р-н",
    "regionId": "204",
    "cityId": "1038",
    "regionName": "Гродненская область",
    "type": "district"
  },
  {
    "id": "city:202:84",
    "name": "Езерище",
    "regionId": "202",
    "cityId": "84",
    "regionName": "Витебская область",
    "type": "city"
  },
  {
    "id": "city:203:14",
    "name": "Ельск",
    "regionId": "203",
    "cityId": "14",
    "regionName": "Гомельская область",
    "type": "city"
  },
  {
    "id": "city:203:1014",
    "name": "Ельский р-н",
    "regionId": "203",
    "cityId": "1014",
    "regionName": "Гомельская область",
    "type": "district"
  },
  {
    "id": "city:201:105",
    "name": "Жабинка",
    "regionId": "201",
    "cityId": "105",
    "regionName": "Брестская область",
    "type": "city"
  },
  {
    "id": "city:201:1105",
    "name": "Жабинковский р-н",
    "regionId": "201",
    "cityId": "1105",
    "regionName": "Брестская область",
    "type": "district"
  },
  {
    "id": "city:204:96",
    "name": "Желудок",
    "regionId": "204",
    "cityId": "96",
    "regionName": "Гродненская область",
    "type": "city"
  },
  {
    "id": "city:203:12",
    "name": "Житковичи",
    "regionId": "203",
    "cityId": "12",
    "regionName": "Гомельская область",
    "type": "city"
  },
  {
    "id": "city:203:1012",
    "name": "Житковичский р-н",
    "regionId": "203",
    "cityId": "1012",
    "regionName": "Гомельская область",
    "type": "district"
  },
  {
    "id": "city:203:36",
    "name": "Жлобин",
    "regionId": "203",
    "cityId": "36",
    "regionName": "Гомельская область",
    "type": "city"
  },
  {
    "id": "city:203:1036",
    "name": "Жлобинский р-н",
    "regionId": "203",
    "cityId": "1036",
    "regionName": "Гомельская область",
    "type": "district"
  },
  {
    "id": "city:205:162",
    "name": "Жодино",
    "regionId": "205",
    "cityId": "162",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:205:167",
    "name": "Заславль",
    "regionId": "205",
    "cityId": "167",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:204:2",
    "name": "Зельва",
    "regionId": "204",
    "cityId": "2",
    "regionName": "Гродненская область",
    "type": "city"
  },
  {
    "id": "city:204:1002",
    "name": "Зельвенский р-н",
    "regionId": "204",
    "cityId": "1002",
    "regionName": "Гродненская область",
    "type": "district"
  },
  {
    "id": "city:201:31",
    "name": "Иваново",
    "regionId": "201",
    "cityId": "31",
    "regionName": "Брестская область",
    "type": "city"
  },
  {
    "id": "city:201:1031",
    "name": "Ивановский р-н",
    "regionId": "201",
    "cityId": "1031",
    "regionName": "Брестская область",
    "type": "district"
  },
  {
    "id": "city:201:49",
    "name": "Ивацевичи",
    "regionId": "201",
    "cityId": "49",
    "regionName": "Брестская область",
    "type": "city"
  },
  {
    "id": "city:201:1049",
    "name": "Ивацевичский р-н",
    "regionId": "201",
    "cityId": "1049",
    "regionName": "Брестская область",
    "type": "district"
  },
  {
    "id": "city:205:150",
    "name": "Ивенец",
    "regionId": "205",
    "cityId": "150",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:204:99",
    "name": "Ивье",
    "regionId": "204",
    "cityId": "99",
    "regionName": "Гродненская область",
    "type": "city"
  },
  {
    "id": "city:204:1099",
    "name": "Ивьевский р-н",
    "regionId": "204",
    "cityId": "1099",
    "regionName": "Гродненская область",
    "type": "district"
  },
  {
    "id": "city:203:7",
    "name": "Калинковичи",
    "regionId": "203",
    "cityId": "7",
    "regionName": "Гомельская область",
    "type": "city"
  },
  {
    "id": "city:203:1007",
    "name": "Калинковичский р-н",
    "regionId": "203",
    "cityId": "1007",
    "regionName": "Гомельская область",
    "type": "district"
  },
  {
    "id": "city:201:127",
    "name": "Каменец",
    "regionId": "201",
    "cityId": "127",
    "regionName": "Брестская область",
    "type": "city"
  },
  {
    "id": "city:201:1127",
    "name": "Каменецкий р-н",
    "regionId": "201",
    "cityId": "1127",
    "regionName": "Брестская область",
    "type": "district"
  },
  {
    "id": "city:206:114",
    "name": "Кировск",
    "regionId": "206",
    "cityId": "114",
    "regionName": "Могилевская область",
    "type": "city"
  },
  {
    "id": "city:206:1114",
    "name": "Кировский р-н",
    "regionId": "206",
    "cityId": "1114",
    "regionName": "Могилевская область",
    "type": "district"
  },
  {
    "id": "city:205:138",
    "name": "Клецк",
    "regionId": "205",
    "cityId": "138",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:205:1138",
    "name": "Клецкий р-н",
    "regionId": "205",
    "cityId": "1138",
    "regionName": "Минская область",
    "type": "district"
  },
  {
    "id": "city:206:111",
    "name": "Климовичи",
    "regionId": "206",
    "cityId": "111",
    "regionName": "Могилевская область",
    "type": "city"
  },
  {
    "id": "city:206:1111",
    "name": "Климовичский р-н",
    "regionId": "206",
    "cityId": "1111",
    "regionName": "Могилевская область",
    "type": "district"
  },
  {
    "id": "city:206:120",
    "name": "Кличев",
    "regionId": "206",
    "cityId": "120",
    "regionName": "Могилевская область",
    "type": "city"
  },
  {
    "id": "city:206:1120",
    "name": "Кличевский р-н",
    "regionId": "206",
    "cityId": "1120",
    "regionName": "Могилевская область",
    "type": "district"
  },
  {
    "id": "city:201:65",
    "name": "Кобрин",
    "regionId": "201",
    "cityId": "65",
    "regionName": "Брестская область",
    "type": "city"
  },
  {
    "id": "city:201:1065",
    "name": "Кобринский р-н",
    "regionId": "201",
    "cityId": "1065",
    "regionName": "Брестская область",
    "type": "district"
  },
  {
    "id": "city:204:5",
    "name": "Козловщина",
    "regionId": "204",
    "cityId": "5",
    "regionName": "Гродненская область",
    "type": "city"
  },
  {
    "id": "city:205:142",
    "name": "Копыль",
    "regionId": "205",
    "cityId": "142",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:205:1142",
    "name": "Копыльский р-н",
    "regionId": "205",
    "cityId": "1142",
    "regionName": "Минская область",
    "type": "district"
  },
  {
    "id": "city:204:41",
    "name": "Кореличи",
    "regionId": "204",
    "cityId": "41",
    "regionName": "Гродненская область",
    "type": "city"
  },
  {
    "id": "city:204:1041",
    "name": "Кореличский р-н",
    "regionId": "204",
    "cityId": "1041",
    "regionName": "Гродненская область",
    "type": "district"
  },
  {
    "id": "city:203:22",
    "name": "Корма",
    "regionId": "203",
    "cityId": "22",
    "regionName": "Гомельская область",
    "type": "city"
  },
  {
    "id": "city:203:1022",
    "name": "Кормянский р-н",
    "regionId": "203",
    "cityId": "1022",
    "regionName": "Гомельская область",
    "type": "district"
  },
  {
    "id": "city:201:50",
    "name": "Коссово",
    "regionId": "201",
    "cityId": "50",
    "regionName": "Брестская область",
    "type": "city"
  },
  {
    "id": "city:206:110",
    "name": "Костюковичи",
    "regionId": "206",
    "cityId": "110",
    "regionName": "Могилевская область",
    "type": "city"
  },
  {
    "id": "city:206:1110",
    "name": "Костюковичский р-н",
    "regionId": "206",
    "cityId": "1110",
    "regionName": "Могилевская область",
    "type": "district"
  },
  {
    "id": "city:202:74",
    "name": "Коханово",
    "regionId": "202",
    "cityId": "74",
    "regionName": "Витебская область",
    "type": "city"
  },
  {
    "id": "city:205:70",
    "name": "Красная Слобода",
    "regionId": "205",
    "cityId": "70",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:206:123",
    "name": "Краснополье",
    "regionId": "206",
    "cityId": "123",
    "regionName": "Могилевская область",
    "type": "city"
  },
  {
    "id": "city:206:1123",
    "name": "Краснопольский р-н",
    "regionId": "206",
    "cityId": "1123",
    "regionName": "Могилевская область",
    "type": "district"
  },
  {
    "id": "city:204:103",
    "name": "Красносельский",
    "regionId": "204",
    "cityId": "103",
    "regionName": "Гродненская область",
    "type": "city"
  },
  {
    "id": "city:206:125",
    "name": "Кричев",
    "regionId": "206",
    "cityId": "125",
    "regionName": "Могилевская область",
    "type": "city"
  },
  {
    "id": "city:206:1125",
    "name": "Кричевский р-н",
    "regionId": "206",
    "cityId": "1125",
    "regionName": "Могилевская область",
    "type": "district"
  },
  {
    "id": "city:206:117",
    "name": "Круглое",
    "regionId": "206",
    "cityId": "117",
    "regionName": "Могилевская область",
    "type": "city"
  },
  {
    "id": "city:206:1117",
    "name": "Круглянский р-н",
    "regionId": "206",
    "cityId": "1117",
    "regionName": "Могилевская область",
    "type": "district"
  },
  {
    "id": "city:205:163",
    "name": "Крупки",
    "regionId": "205",
    "cityId": "163",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:205:1163",
    "name": "Крупский р-н",
    "regionId": "205",
    "cityId": "1163",
    "regionName": "Минская область",
    "type": "district"
  },
  {
    "id": "city:203:1170",
    "name": "Лельчицкий р-н",
    "regionId": "203",
    "cityId": "1170",
    "regionName": "Гомельская область",
    "type": "district"
  },
  {
    "id": "city:203:170",
    "name": "Лельчицы",
    "regionId": "203",
    "cityId": "170",
    "regionName": "Гомельская область",
    "type": "city"
  },
  {
    "id": "city:202:62",
    "name": "Лепель",
    "regionId": "202",
    "cityId": "62",
    "regionName": "Витебская область",
    "type": "city"
  },
  {
    "id": "city:202:1062",
    "name": "Лепельский р-н",
    "regionId": "202",
    "cityId": "1062",
    "regionName": "Витебская область",
    "type": "district"
  },
  {
    "id": "city:204:21",
    "name": "Лида",
    "regionId": "204",
    "cityId": "21",
    "regionName": "Гродненская область",
    "type": "city"
  },
  {
    "id": "city:204:1021",
    "name": "Лидский р-н",
    "regionId": "204",
    "cityId": "1021",
    "regionName": "Гродненская область",
    "type": "district"
  },
  {
    "id": "city:202:1082",
    "name": "Лиозненский р-н",
    "regionId": "202",
    "cityId": "1082",
    "regionName": "Витебская область",
    "type": "district"
  },
  {
    "id": "city:202:82",
    "name": "Лиозно",
    "regionId": "202",
    "cityId": "82",
    "regionName": "Витебская область",
    "type": "city"
  },
  {
    "id": "city:205:165",
    "name": "Логойск",
    "regionId": "205",
    "cityId": "165",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:205:1165",
    "name": "Логойский р-н",
    "regionId": "205",
    "cityId": "1165",
    "regionName": "Минская область",
    "type": "district"
  },
  {
    "id": "city:203:169",
    "name": "Лоев",
    "regionId": "203",
    "cityId": "169",
    "regionName": "Гомельская область",
    "type": "city"
  },
  {
    "id": "city:203:1169",
    "name": "Лоевский р-н",
    "regionId": "203",
    "cityId": "1169",
    "regionName": "Гомельская область",
    "type": "district"
  },
  {
    "id": "city:201:27",
    "name": "Лунинец",
    "regionId": "201",
    "cityId": "27",
    "regionName": "Брестская область",
    "type": "city"
  },
  {
    "id": "city:201:1027",
    "name": "Лунинецкий р-н",
    "regionId": "201",
    "cityId": "1027",
    "regionName": "Брестская область",
    "type": "district"
  },
  {
    "id": "city:205:1139",
    "name": "Любанский р-н",
    "regionId": "205",
    "cityId": "1139",
    "regionName": "Минская область",
    "type": "district"
  },
  {
    "id": "city:205:139",
    "name": "Любань",
    "regionId": "205",
    "cityId": "139",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:201:46",
    "name": "Ляховичи",
    "regionId": "201",
    "cityId": "46",
    "regionName": "Брестская область",
    "type": "city"
  },
  {
    "id": "city:201:1046",
    "name": "Ляховичский р-н",
    "regionId": "201",
    "cityId": "1046",
    "regionName": "Брестская область",
    "type": "district"
  },
  {
    "id": "city:201:126",
    "name": "Малорита",
    "regionId": "201",
    "cityId": "126",
    "regionName": "Брестская область",
    "type": "city"
  },
  {
    "id": "city:201:1126",
    "name": "Малоритский р-н",
    "regionId": "201",
    "cityId": "1126",
    "regionName": "Брестская область",
    "type": "district"
  },
  {
    "id": "city:205:157",
    "name": "Марьина Горка",
    "regionId": "205",
    "cityId": "157",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:201:66",
    "name": "Микашевичи",
    "regionId": "201",
    "cityId": "66",
    "regionName": "Брестская область",
    "type": "city"
  },
  {
    "id": "city:207:1133",
    "name": "Минский р-н",
    "regionId": "207",
    "cityId": "1133",
    "regionName": "г. Минск",
    "type": "district"
  },
  {
    "id": "city:202:1057",
    "name": "Миорский р-н",
    "regionId": "202",
    "cityId": "1057",
    "regionName": "Витебская область",
    "type": "district"
  },
  {
    "id": "city:202:57",
    "name": "Миоры",
    "regionId": "202",
    "cityId": "57",
    "regionName": "Витебская область",
    "type": "city"
  },
  {
    "id": "city:204:42",
    "name": "Мир",
    "regionId": "204",
    "cityId": "42",
    "regionName": "Гродненская область",
    "type": "city"
  },
  {
    "id": "city:206:1131",
    "name": "Могилевский р-н",
    "regionId": "206",
    "cityId": "1131",
    "regionName": "Могилевская область",
    "type": "district"
  },
  {
    "id": "city:203:1006",
    "name": "Мозырский р-н",
    "regionId": "203",
    "cityId": "1006",
    "regionName": "Гомельская область",
    "type": "district"
  },
  {
    "id": "city:203:6",
    "name": "Мозырь",
    "regionId": "203",
    "cityId": "6",
    "regionName": "Гомельская область",
    "type": "city"
  },
  {
    "id": "city:203:104001",
    "name": "Мозырь-11",
    "regionId": "203",
    "cityId": "104001",
    "regionName": "Гомельская область",
    "type": "city"
  },
  {
    "id": "city:205:1146",
    "name": "Молодечненский р-н",
    "regionId": "205",
    "cityId": "1146",
    "regionName": "Минская область",
    "type": "district"
  },
  {
    "id": "city:205:146",
    "name": "Молодечно",
    "regionId": "205",
    "cityId": "146",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:204:1037",
    "name": "Мостовский р-н",
    "regionId": "204",
    "cityId": "1037",
    "regionName": "Гродненская область",
    "type": "district"
  },
  {
    "id": "city:204:37",
    "name": "Мосты",
    "regionId": "204",
    "cityId": "37",
    "regionName": "Гродненская область",
    "type": "city"
  },
  {
    "id": "city:206:119",
    "name": "Мстиславль",
    "regionId": "206",
    "cityId": "119",
    "regionName": "Могилевская область",
    "type": "city"
  },
  {
    "id": "city:206:1119",
    "name": "Мстиславский р-н",
    "regionId": "206",
    "cityId": "1119",
    "regionName": "Могилевская область",
    "type": "district"
  },
  {
    "id": "city:205:152",
    "name": "Мядель",
    "regionId": "205",
    "cityId": "152",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:205:1152",
    "name": "Мядельский р-н",
    "regionId": "205",
    "cityId": "1152",
    "regionName": "Минская область",
    "type": "district"
  },
  {
    "id": "city:203:11",
    "name": "Наровля",
    "regionId": "203",
    "cityId": "11",
    "regionName": "Гомельская область",
    "type": "city"
  },
  {
    "id": "city:203:1011",
    "name": "Наровлянский р-н",
    "regionId": "203",
    "cityId": "1011",
    "regionName": "Гомельская область",
    "type": "district"
  },
  {
    "id": "city:205:155",
    "name": "Нарочь",
    "regionId": "205",
    "cityId": "155",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:205:144",
    "name": "Негорелое",
    "regionId": "205",
    "cityId": "144",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:205:136",
    "name": "Несвиж",
    "regionId": "205",
    "cityId": "136",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:205:1136",
    "name": "Несвижский р-н",
    "regionId": "205",
    "cityId": "1136",
    "regionName": "Минская область",
    "type": "district"
  },
  {
    "id": "city:204:40",
    "name": "Новогрудок",
    "regionId": "204",
    "cityId": "40",
    "regionName": "Гродненская область",
    "type": "city"
  },
  {
    "id": "city:204:1040",
    "name": "Новогрудский р-н",
    "regionId": "204",
    "cityId": "1040",
    "regionName": "Гродненская область",
    "type": "district"
  },
  {
    "id": "city:204:39",
    "name": "Новоельня",
    "regionId": "204",
    "cityId": "39",
    "regionName": "Гродненская область",
    "type": "city"
  },
  {
    "id": "city:202:59",
    "name": "Новолукомль",
    "regionId": "202",
    "cityId": "59",
    "regionName": "Витебская область",
    "type": "city"
  },
  {
    "id": "city:202:56",
    "name": "Новополоцк",
    "regionId": "202",
    "cityId": "56",
    "regionName": "Витебская область",
    "type": "city"
  },
  {
    "id": "city:202:86",
    "name": "Оболь",
    "regionId": "202",
    "cityId": "86",
    "regionName": "Витебская область",
    "type": "city"
  },
  {
    "id": "city:203:171",
    "name": "Октябрьский",
    "regionId": "203",
    "cityId": "171",
    "regionName": "Гомельская область",
    "type": "city"
  },
  {
    "id": "city:203:1171",
    "name": "Октябрьский р-н",
    "regionId": "203",
    "cityId": "1171",
    "regionName": "Гомельская область",
    "type": "district"
  },
  {
    "id": "city:202:60",
    "name": "Орша",
    "regionId": "202",
    "cityId": "60",
    "regionName": "Витебская область",
    "type": "city"
  },
  {
    "id": "city:202:1060",
    "name": "Оршанский р-н",
    "regionId": "202",
    "cityId": "1060",
    "regionName": "Витебская область",
    "type": "district"
  },
  {
    "id": "city:202:76",
    "name": "Освея",
    "regionId": "202",
    "cityId": "76",
    "regionName": "Витебская область",
    "type": "city"
  },
  {
    "id": "city:206:107",
    "name": "Осиповичи",
    "regionId": "206",
    "cityId": "107",
    "regionName": "Могилевская область",
    "type": "city"
  },
  {
    "id": "city:206:1107",
    "name": "Осиповичский р-н",
    "regionId": "206",
    "cityId": "1107",
    "regionName": "Могилевская область",
    "type": "district"
  },
  {
    "id": "city:204:43",
    "name": "Острино",
    "regionId": "204",
    "cityId": "43",
    "regionName": "Гродненская область",
    "type": "city"
  },
  {
    "id": "city:204:97",
    "name": "Островец",
    "regionId": "204",
    "cityId": "97",
    "regionName": "Гродненская область",
    "type": "city"
  },
  {
    "id": "city:204:1097",
    "name": "Островецкий р-н",
    "regionId": "204",
    "cityId": "1097",
    "regionName": "Гродненская область",
    "type": "district"
  },
  {
    "id": "city:204:1023",
    "name": "Ошмянский р-н",
    "regionId": "204",
    "cityId": "1023",
    "regionName": "Гродненская область",
    "type": "district"
  },
  {
    "id": "city:204:23",
    "name": "Ошмяны",
    "regionId": "204",
    "cityId": "23",
    "regionName": "Гродненская область",
    "type": "city"
  },
  {
    "id": "city:203:13",
    "name": "Петриков",
    "regionId": "203",
    "cityId": "13",
    "regionName": "Гомельская область",
    "type": "city"
  },
  {
    "id": "city:203:1013",
    "name": "Петриковский р-н",
    "regionId": "203",
    "cityId": "1013",
    "regionName": "Гомельская область",
    "type": "district"
  },
  {
    "id": "city:201:9",
    "name": "Пинск",
    "regionId": "201",
    "cityId": "9",
    "regionName": "Брестская область",
    "type": "city"
  },
  {
    "id": "city:201:1009",
    "name": "Пинский р-н",
    "regionId": "201",
    "cityId": "1009",
    "regionName": "Брестская область",
    "type": "district"
  },
  {
    "id": "city:205:166",
    "name": "Плещеницы",
    "regionId": "205",
    "cityId": "166",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:202:91",
    "name": "Подсвилье",
    "regionId": "202",
    "cityId": "91",
    "regionName": "Витебская область",
    "type": "city"
  },
  {
    "id": "city:202:55",
    "name": "Полоцк",
    "regionId": "202",
    "cityId": "55",
    "regionName": "Витебская область",
    "type": "city"
  },
  {
    "id": "city:202:1055",
    "name": "Полоцкий р-н",
    "regionId": "202",
    "cityId": "1055",
    "regionName": "Витебская область",
    "type": "district"
  },
  {
    "id": "city:202:1053",
    "name": "Поставский р-н",
    "regionId": "202",
    "cityId": "1053",
    "regionName": "Витебская область",
    "type": "district"
  },
  {
    "id": "city:202:53",
    "name": "Поставы",
    "regionId": "202",
    "cityId": "53",
    "regionName": "Витебская область",
    "type": "city"
  },
  {
    "id": "city:201:1044",
    "name": "Пружанский р-н",
    "regionId": "201",
    "cityId": "1044",
    "regionName": "Брестская область",
    "type": "district"
  },
  {
    "id": "city:201:44",
    "name": "Пружаны",
    "regionId": "201",
    "cityId": "44",
    "regionName": "Брестская область",
    "type": "city"
  },
  {
    "id": "city:205:1157",
    "name": "Пуховичский р-н",
    "regionId": "205",
    "cityId": "1157",
    "regionName": "Минская область",
    "type": "district"
  },
  {
    "id": "city:205:147",
    "name": "Радошковичи",
    "regionId": "205",
    "cityId": "147",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:204:100",
    "name": "Радунь",
    "regionId": "204",
    "cityId": "100",
    "regionName": "Гродненская область",
    "type": "city"
  },
  {
    "id": "city:205:149",
    "name": "Раков",
    "regionId": "205",
    "cityId": "149",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:203:20",
    "name": "Речица",
    "regionId": "203",
    "cityId": "20",
    "regionName": "Гомельская область",
    "type": "city"
  },
  {
    "id": "city:203:1020",
    "name": "Речицкий р-н",
    "regionId": "203",
    "cityId": "1020",
    "regionName": "Гомельская область",
    "type": "district"
  },
  {
    "id": "city:203:15",
    "name": "Рогачев",
    "regionId": "203",
    "cityId": "15",
    "regionName": "Гомельская область",
    "type": "city"
  },
  {
    "id": "city:203:1015",
    "name": "Рогачевский р-н",
    "regionId": "203",
    "cityId": "1015",
    "regionName": "Гомельская область",
    "type": "district"
  },
  {
    "id": "city:202:1089",
    "name": "Россонский р-н",
    "regionId": "202",
    "cityId": "1089",
    "regionName": "Витебская область",
    "type": "district"
  },
  {
    "id": "city:202:89",
    "name": "Россоны",
    "regionId": "202",
    "cityId": "89",
    "regionName": "Витебская область",
    "type": "city"
  },
  {
    "id": "city:204:172",
    "name": "Россь",
    "regionId": "204",
    "cityId": "172",
    "regionName": "Гродненская область",
    "type": "city"
  },
  {
    "id": "city:205:158",
    "name": "Руденск",
    "regionId": "205",
    "cityId": "158",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:201:45",
    "name": "Ружаны",
    "regionId": "201",
    "cityId": "45",
    "regionName": "Брестская область",
    "type": "city"
  },
  {
    "id": "city:203:19",
    "name": "Светлогорск",
    "regionId": "203",
    "cityId": "19",
    "regionName": "Гомельская область",
    "type": "city"
  },
  {
    "id": "city:203:1019",
    "name": "Светлогорский р-н",
    "regionId": "203",
    "cityId": "1019",
    "regionName": "Гомельская область",
    "type": "district"
  },
  {
    "id": "city:204:1004",
    "name": "Свислочский р-н",
    "regionId": "204",
    "cityId": "1004",
    "regionName": "Гродненская область",
    "type": "district"
  },
  {
    "id": "city:204:4",
    "name": "Свислочь",
    "regionId": "204",
    "cityId": "4",
    "regionName": "Гродненская область",
    "type": "city"
  },
  {
    "id": "city:202:1080",
    "name": "Сенненский р-н",
    "regionId": "202",
    "cityId": "1080",
    "regionName": "Витебская область",
    "type": "district"
  },
  {
    "id": "city:202:80",
    "name": "Сенно",
    "regionId": "202",
    "cityId": "80",
    "regionName": "Витебская область",
    "type": "city"
  },
  {
    "id": "city:204:25",
    "name": "Скидель",
    "regionId": "204",
    "cityId": "25",
    "regionName": "Гродненская область",
    "type": "city"
  },
  {
    "id": "city:206:122",
    "name": "Славгород",
    "regionId": "206",
    "cityId": "122",
    "regionName": "Могилевская область",
    "type": "city"
  },
  {
    "id": "city:206:1122",
    "name": "Славгородский р-н",
    "regionId": "206",
    "cityId": "1122",
    "regionName": "Могилевская область",
    "type": "district"
  },
  {
    "id": "city:204:1",
    "name": "Слоним",
    "regionId": "204",
    "cityId": "1",
    "regionName": "Гродненская область",
    "type": "city"
  },
  {
    "id": "city:204:1001",
    "name": "Слонимский р-н",
    "regionId": "204",
    "cityId": "1001",
    "regionName": "Гродненская область",
    "type": "district"
  },
  {
    "id": "city:205:132",
    "name": "Слуцк",
    "regionId": "205",
    "cityId": "132",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:205:1132",
    "name": "Слуцкий р-н",
    "regionId": "205",
    "cityId": "1132",
    "regionName": "Минская область",
    "type": "district"
  },
  {
    "id": "city:205:161",
    "name": "Смиловичи",
    "regionId": "205",
    "cityId": "161",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:205:71",
    "name": "Смолевичи",
    "regionId": "205",
    "cityId": "71",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:205:1071",
    "name": "Смолевичский р-н",
    "regionId": "205",
    "cityId": "1071",
    "regionName": "Минская область",
    "type": "district"
  },
  {
    "id": "city:204:1024",
    "name": "Сморгонский р-н",
    "regionId": "204",
    "cityId": "1024",
    "regionName": "Гродненская область",
    "type": "district"
  },
  {
    "id": "city:204:24",
    "name": "Сморгонь",
    "regionId": "204",
    "cityId": "24",
    "regionName": "Гродненская область",
    "type": "city"
  },
  {
    "id": "city:205:68",
    "name": "Солигорск",
    "regionId": "205",
    "cityId": "68",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:205:1068",
    "name": "Солигорский р-н",
    "regionId": "205",
    "cityId": "1068",
    "regionName": "Минская область",
    "type": "district"
  },
  {
    "id": "city:204:95",
    "name": "Сопоцкин",
    "regionId": "204",
    "cityId": "95",
    "regionName": "Гродненская область",
    "type": "city"
  },
  {
    "id": "city:205:69",
    "name": "Старобин",
    "regionId": "205",
    "cityId": "69",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:205:1141",
    "name": "Стародорожский р-н",
    "regionId": "205",
    "cityId": "1141",
    "regionName": "Минская область",
    "type": "district"
  },
  {
    "id": "city:205:141",
    "name": "Старые Дороги",
    "regionId": "205",
    "cityId": "141",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:205:1134",
    "name": "Столбцовский р-н",
    "regionId": "205",
    "cityId": "1134",
    "regionName": "Минская область",
    "type": "district"
  },
  {
    "id": "city:205:134",
    "name": "Столбцы",
    "regionId": "205",
    "cityId": "134",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:201:29",
    "name": "Столин",
    "regionId": "201",
    "cityId": "29",
    "regionName": "Брестская область",
    "type": "city"
  },
  {
    "id": "city:201:1029",
    "name": "Столинский р-н",
    "regionId": "201",
    "cityId": "1029",
    "regionName": "Брестская область",
    "type": "district"
  },
  {
    "id": "city:201:51",
    "name": "Телеханы",
    "regionId": "201",
    "cityId": "51",
    "regionName": "Брестская область",
    "type": "city"
  },
  {
    "id": "city:202:73",
    "name": "Толочин",
    "regionId": "202",
    "cityId": "73",
    "regionName": "Витебская область",
    "type": "city"
  },
  {
    "id": "city:202:1073",
    "name": "Толочинский р-н",
    "regionId": "202",
    "cityId": "1073",
    "regionName": "Витебская область",
    "type": "district"
  },
  {
    "id": "city:203:235",
    "name": "Туров",
    "regionId": "203",
    "cityId": "235",
    "regionName": "Гомельская область",
    "type": "city"
  },
  {
    "id": "city:205:135",
    "name": "Узда",
    "regionId": "205",
    "cityId": "135",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:205:1135",
    "name": "Узденский р-н",
    "regionId": "205",
    "cityId": "1135",
    "regionName": "Минская область",
    "type": "district"
  },
  {
    "id": "city:205:140",
    "name": "Уречье",
    "regionId": "205",
    "cityId": "140",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:202:87",
    "name": "Ушачи",
    "regionId": "202",
    "cityId": "87",
    "regionName": "Витебская область",
    "type": "city"
  },
  {
    "id": "city:202:1087",
    "name": "Ушачский р-н",
    "regionId": "202",
    "cityId": "1087",
    "regionName": "Витебская область",
    "type": "district"
  },
  {
    "id": "city:205:145",
    "name": "Фаниполь",
    "regionId": "205",
    "cityId": "145",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:203:8",
    "name": "Хойники",
    "regionId": "203",
    "cityId": "8",
    "regionName": "Гомельская область",
    "type": "city"
  },
  {
    "id": "city:203:1008",
    "name": "Хойникский р-н",
    "regionId": "203",
    "cityId": "1008",
    "regionName": "Гомельская область",
    "type": "district"
  },
  {
    "id": "city:205:164",
    "name": "Холопеничи",
    "regionId": "205",
    "cityId": "164",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:206:112",
    "name": "Хотимск",
    "regionId": "206",
    "cityId": "112",
    "regionName": "Могилевская область",
    "type": "city"
  },
  {
    "id": "city:206:1112",
    "name": "Хотимский р-н",
    "regionId": "206",
    "cityId": "1112",
    "regionName": "Могилевская область",
    "type": "district"
  },
  {
    "id": "city:206:1121",
    "name": "Чаусский р-н",
    "regionId": "206",
    "cityId": "1121",
    "regionName": "Могилевская область",
    "type": "district"
  },
  {
    "id": "city:206:121",
    "name": "Чаусы",
    "regionId": "206",
    "cityId": "121",
    "regionName": "Могилевская область",
    "type": "city"
  },
  {
    "id": "city:202:63",
    "name": "Чашники",
    "regionId": "202",
    "cityId": "63",
    "regionName": "Витебская область",
    "type": "city"
  },
  {
    "id": "city:202:1063",
    "name": "Чашникский р-н",
    "regionId": "202",
    "cityId": "1063",
    "regionName": "Витебская область",
    "type": "district"
  },
  {
    "id": "city:205:1160",
    "name": "Червенский р-н",
    "regionId": "205",
    "cityId": "1160",
    "regionName": "Минская область",
    "type": "district"
  },
  {
    "id": "city:205:160",
    "name": "Червень",
    "regionId": "205",
    "cityId": "160",
    "regionName": "Минская область",
    "type": "city"
  },
  {
    "id": "city:206:124",
    "name": "Чериков",
    "regionId": "206",
    "cityId": "124",
    "regionName": "Могилевская область",
    "type": "city"
  },
  {
    "id": "city:206:1124",
    "name": "Чериковский р-н",
    "regionId": "206",
    "cityId": "1124",
    "regionName": "Могилевская область",
    "type": "district"
  },
  {
    "id": "city:203:18",
    "name": "Чечерск",
    "regionId": "203",
    "cityId": "18",
    "regionName": "Гомельская область",
    "type": "city"
  },
  {
    "id": "city:203:1018",
    "name": "Чечерский р-н",
    "regionId": "203",
    "cityId": "1018",
    "regionName": "Гомельская область",
    "type": "district"
  },
  {
    "id": "city:202:90",
    "name": "Шарковщина",
    "regionId": "202",
    "cityId": "90",
    "regionName": "Витебская область",
    "type": "city"
  },
  {
    "id": "city:202:1090",
    "name": "Шарковщинский р-н",
    "regionId": "202",
    "cityId": "1090",
    "regionName": "Витебская область",
    "type": "district"
  },
  {
    "id": "city:206:108",
    "name": "Шклов",
    "regionId": "206",
    "cityId": "108",
    "regionName": "Могилевская область",
    "type": "city"
  },
  {
    "id": "city:206:1108",
    "name": "Шкловский р-н",
    "regionId": "206",
    "cityId": "1108",
    "regionName": "Могилевская область",
    "type": "district"
  },
  {
    "id": "city:202:85",
    "name": "Шумилино",
    "regionId": "202",
    "cityId": "85",
    "regionName": "Витебская область",
    "type": "city"
  },
  {
    "id": "city:202:1085",
    "name": "Шумилинский р-н",
    "regionId": "202",
    "cityId": "1085",
    "regionName": "Витебская область",
    "type": "district"
  },
  {
    "id": "city:204:26",
    "name": "Щучин",
    "regionId": "204",
    "cityId": "26",
    "regionName": "Гродненская область",
    "type": "city"
  },
  {
    "id": "city:204:1026",
    "name": "Щучинский р-н",
    "regionId": "204",
    "cityId": "1026",
    "regionName": "Гродненская область",
    "type": "district"
  },
  {
    "id": "city:204:98",
    "name": "Юратишки",
    "regionId": "204",
    "cityId": "98",
    "regionName": "Гродненская область",
    "type": "city"
  }
]

export const BELARUS_LOCATIONS: BelarusLocation[] = [
  ...BELARUS_REGIONS,
  ...BELARUS_CITIES_AND_DISTRICTS,
]

export const PARSER_CATEGORY_PRESETS = [
  { value: '', label: 'Все организации' },
  { value: 'авто', label: 'Авто / СТО / Автосалоны' },
  { value: 'такси', label: 'Такси и автопарки' },
  { value: 'перевозки', label: 'Грузоперевозки и логистика' },
  { value: 'аренда авто', label: 'Аренда и прокат авто' },
  { value: 'строительство', label: 'Строительство и спецтехника' },
  { value: 'торговля', label: 'Торговля и дистрибуция' },
  { value: 'производство', label: 'Производство' },
  { value: 'услуги', label: 'Услуги для бизнеса' },
] as const
