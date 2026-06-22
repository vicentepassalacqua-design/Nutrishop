import { useState, useMemo, useEffect } from "react";
import {
  Leaf, Users, ShoppingCart, CalendarDays, Plus, Trash2, Pencil, Check,
  Wallet, UtensilsCrossed, Sparkles, TrendingDown, Save, ChevronDown, ChevronUp,
  RefreshCw, Utensils, Heart, AlertCircle, PackagePlus, ChevronLeft, ChevronRight,
  Clock, Bell, Store, RotateCcw, User, Home, Flame, Scale,
} from "lucide-react";

/* ═══════════════ BASE DE DATOS — 75 ALIMENTOS ═══════════════ */
const FOODS = {
  pollo:      { name:"Pechuga de pollo",      cat:"Proteínas",         kcal:165, p:31,  c:0,   f:3.6, buyGrams:1000, buyPrice:5490,  label:"kg",    mult:1,  perishCat:"semanal"   },
  muslo:      { name:"Muslo de pollo",        cat:"Proteínas",         kcal:209, p:26,  c:0,   f:11,  buyGrams:1000, buyPrice:3990,  label:"kg",    mult:1,  perishCat:"semanal"   },
  huevo:      { name:"Huevos",               cat:"Proteínas",         kcal:143, p:12.6,c:0.7, f:9.5, buyGrams:1500, buyPrice:4990,  label:"un",    mult:30, perishCat:"quincenal" },
  atun:       { name:"Atún en agua",         cat:"Proteínas",         kcal:116, p:26,  c:0,   f:1,   buyGrams:100,  buyPrice:1290,  label:"latas", mult:1,  perishCat:"mensual"   },
  sardina:    { name:"Sardinas en aceite",   cat:"Proteínas",         kcal:208, p:24,  c:0,   f:12,  buyGrams:120,  buyPrice:990,   label:"latas", mult:1,  perishCat:"mensual"   },
  carne:      { name:"Carne molida",         cat:"Proteínas",         kcal:170, p:21,  c:0,   f:9,   buyGrams:1000, buyPrice:7990,  label:"kg",    mult:1,  perishCat:"semanal"   },
  lomo:       { name:"Lomo liso",            cat:"Proteínas",         kcal:180, p:26,  c:0,   f:8,   buyGrams:1000, buyPrice:9990,  label:"kg",    mult:1,  perishCat:"semanal"   },
  cerdo:      { name:"Filete de cerdo",      cat:"Proteínas",         kcal:143, p:26,  c:0,   f:4,   buyGrams:1000, buyPrice:6490,  label:"kg",    mult:1,  perishCat:"semanal"   },
  salmon:     { name:"Salmón fresco",        cat:"Proteínas",         kcal:208, p:20,  c:0,   f:13,  buyGrams:1000, buyPrice:12990, label:"kg",    mult:1,  perishCat:"semanal"   },
  camarones:  { name:"Camarones",            cat:"Proteínas",         kcal:99,  p:24,  c:0.2, f:0.3, buyGrams:500,  buyPrice:5990,  label:"bolsa", mult:1,  perishCat:"semanal"   },
  leche:      { name:"Leche descremada",     cat:"Lácteos",           kcal:35,  p:3.4, c:5,   f:0.1, buyGrams:1000, buyPrice:1090,  label:"L",     mult:1,  perishCat:"semanal"   },
  lecheSemi:  { name:"Leche semidescremada", cat:"Lácteos",           kcal:46,  p:3.3, c:4.8, f:1.5, buyGrams:1000, buyPrice:1090,  label:"L",     mult:1,  perishCat:"semanal"   },
  yogurt:     { name:"Yogurt natural",       cat:"Lácteos",           kcal:60,  p:5,   c:7,   f:1.5, buyGrams:150,  buyPrice:690,   label:"un",    mult:1,  perishCat:"semanal"   },
  yogurtGr:   { name:"Yogurt griego",        cat:"Lácteos",           kcal:97,  p:9,   c:4,   f:5,   buyGrams:150,  buyPrice:990,   label:"un",    mult:1,  perishCat:"semanal"   },
  quesillo:   { name:"Quesillo",             cat:"Lácteos",           kcal:120, p:14,  c:3,   f:5,   buyGrams:250,  buyPrice:1890,  label:"un",    mult:1,  perishCat:"quincenal" },
  quesoGouda: { name:"Queso Gouda",          cat:"Lácteos",           kcal:356, p:25,  c:2,   f:27,  buyGrams:200,  buyPrice:2490,  label:"un",    mult:1,  perishCat:"quincenal" },
  mantequilla:{ name:"Mantequilla",          cat:"Lácteos",           kcal:717, p:0.9, c:0.1, f:81,  buyGrams:200,  buyPrice:1990,  label:"un",    mult:1,  perishCat:"mensual"   },
  platano:    { name:"Plátano",              cat:"Frutas y verduras", kcal:89,  p:1.1, c:23,  f:0.3, buyGrams:1000, buyPrice:1290,  label:"kg",    mult:1,  perishCat:"semanal"   },
  manzana:    { name:"Manzana",              cat:"Frutas y verduras", kcal:52,  p:0.3, c:14,  f:0.2, buyGrams:1000, buyPrice:1490,  label:"kg",    mult:1,  perishCat:"quincenal" },
  pera:       { name:"Pera",                cat:"Frutas y verduras", kcal:57,  p:0.4, c:15,  f:0.1, buyGrams:1000, buyPrice:1690,  label:"kg",    mult:1,  perishCat:"quincenal" },
  naranja:    { name:"Naranja",             cat:"Frutas y verduras", kcal:47,  p:0.9, c:12,  f:0.1, buyGrams:1000, buyPrice:1190,  label:"kg",    mult:1,  perishCat:"quincenal" },
  frutilla:   { name:"Frutillas",           cat:"Frutas y verduras", kcal:33,  p:0.7, c:8,   f:0.3, buyGrams:500,  buyPrice:1990,  label:"bolsa", mult:1,  perishCat:"semanal"   },
  uva:        { name:"Uvas",               cat:"Frutas y verduras", kcal:69,  p:0.7, c:18,  f:0.2, buyGrams:1000, buyPrice:2190,  label:"kg",    mult:1,  perishCat:"semanal"   },
  sandia:     { name:"Sandía",             cat:"Frutas y verduras", kcal:30,  p:0.6, c:8,   f:0.2, buyGrams:1000, buyPrice:890,   label:"kg",    mult:1,  perishCat:"semanal"   },
  kiwi:       { name:"Kiwi",              cat:"Frutas y verduras", kcal:61,  p:1.1, c:15,  f:0.5, buyGrams:1000, buyPrice:2490,  label:"kg",    mult:1,  perishCat:"quincenal" },
  tomate:     { name:"Tomate",            cat:"Frutas y verduras", kcal:18,  p:0.9, c:3.9, f:0.2, buyGrams:1000, buyPrice:1190,  label:"kg",    mult:1,  perishCat:"semanal"   },
  lechuga:    { name:"Lechuga",           cat:"Frutas y verduras", kcal:15,  p:1.4, c:2.9, f:0.2, buyGrams:300,  buyPrice:790,   label:"un",    mult:1,  perishCat:"semanal"   },
  palta:      { name:"Palta",             cat:"Frutas y verduras", kcal:160, p:2,   c:9,   f:15,  buyGrams:1000, buyPrice:2990,  label:"kg",    mult:1,  perishCat:"semanal"   },
  cebolla:    { name:"Cebolla",           cat:"Frutas y verduras", kcal:40,  p:1.1, c:9,   f:0.1, buyGrams:1000, buyPrice:990,   label:"kg",    mult:1,  perishCat:"quincenal" },
  zanahoria:  { name:"Zanahoria",         cat:"Frutas y verduras", kcal:41,  p:0.9, c:10,  f:0.2, buyGrams:1000, buyPrice:990,   label:"kg",    mult:1,  perishCat:"quincenal" },
  brocoli:    { name:"Brócoli",           cat:"Frutas y verduras", kcal:34,  p:2.8, c:7,   f:0.4, buyGrams:500,  buyPrice:990,   label:"bolsa", mult:1,  perishCat:"semanal"   },
  espinaca:   { name:"Espinaca",          cat:"Frutas y verduras", kcal:23,  p:2.9, c:3.6, f:0.4, buyGrams:300,  buyPrice:890,   label:"bolsa", mult:1,  perishCat:"semanal"   },
  zapallo:    { name:"Zapallo",           cat:"Frutas y verduras", kcal:26,  p:1,   c:6.5, f:0.1, buyGrams:1000, buyPrice:790,   label:"kg",    mult:1,  perishCat:"quincenal" },
  camote:     { name:"Camote",            cat:"Frutas y verduras", kcal:86,  p:1.6, c:20,  f:0.1, buyGrams:1000, buyPrice:1290,  label:"kg",    mult:1,  perishCat:"quincenal" },
  papa:       { name:"Papa",              cat:"Frutas y verduras", kcal:77,  p:2,   c:17,  f:0.1, buyGrams:1000, buyPrice:890,   label:"kg",    mult:1,  perishCat:"quincenal" },
  pepino:     { name:"Pepino",            cat:"Frutas y verduras", kcal:16,  p:0.7, c:3.6, f:0.1, buyGrams:1000, buyPrice:890,   label:"kg",    mult:1,  perishCat:"semanal"   },
  apio:       { name:"Apio",             cat:"Frutas y verduras", kcal:16,  p:0.7, c:3,   f:0.2, buyGrams:500,  buyPrice:690,   label:"bolsa", mult:1,  perishCat:"semanal"   },
  champinon:  { name:"Champiñones",       cat:"Frutas y verduras", kcal:22,  p:3.1, c:3.3, f:0.3, buyGrams:300,  buyPrice:1290,  label:"bolsa", mult:1,  perishCat:"semanal"   },
  porotoV:    { name:"Porotos verdes",    cat:"Frutas y verduras", kcal:31,  p:1.8, c:7,   f:0.1, buyGrams:500,  buyPrice:990,   label:"bolsa", mult:1,  perishCat:"semanal"   },
  avena:      { name:"Avena",            cat:"Despensa",          kcal:380, p:13,  c:67,  f:7,   buyGrams:1000, buyPrice:1690,  label:"kg",    mult:1,  perishCat:"mensual"   },
  arroz:      { name:"Arroz",            cat:"Despensa",          kcal:360, p:7,   c:78,  f:1,   buyGrams:1000, buyPrice:1190,  label:"kg",    mult:1,  perishCat:"mensual"   },
  lentejas:   { name:"Lentejas",         cat:"Despensa",          kcal:350, p:24,  c:60,  f:1,   buyGrams:1000, buyPrice:1890,  label:"kg",    mult:1,  perishCat:"mensual"   },
  garbanzos:  { name:"Garbanzos",        cat:"Despensa",          kcal:364, p:19,  c:61,  f:6,   buyGrams:500,  buyPrice:1290,  label:"bolsa", mult:1,  perishCat:"mensual"   },
  porotosN:   { name:"Porotos negros",   cat:"Despensa",          kcal:339, p:21,  c:63,  f:1.4, buyGrams:500,  buyPrice:1090,  label:"bolsa", mult:1,  perishCat:"mensual"   },
  quinoa:     { name:"Quinoa",           cat:"Despensa",          kcal:368, p:14,  c:64,  f:6,   buyGrams:500,  buyPrice:2990,  label:"bolsa", mult:1,  perishCat:"mensual"   },
  pan:        { name:"Pan integral",     cat:"Despensa",          kcal:250, p:9,   c:43,  f:4,   buyGrams:500,  buyPrice:1690,  label:"bolsas",mult:1,  perishCat:"semanal"   },
  panMarraq:  { name:"Pan marraqueta",   cat:"Despensa",          kcal:270, p:8,   c:56,  f:1,   buyGrams:500,  buyPrice:890,   label:"bolsas",mult:1,  perishCat:"semanal"   },
  pasta:      { name:"Pasta",            cat:"Despensa",          kcal:370, p:13,  c:75,  f:1.5, buyGrams:500,  buyPrice:990,   label:"bolsas",mult:1,  perishCat:"mensual"   },
  aceite:     { name:"Aceite de oliva",  cat:"Despensa",          kcal:884, p:0,   c:0,   f:100, buyGrams:1000, buyPrice:5990,  label:"L",     mult:1,  perishCat:"mensual"   },
  aceiteGira: { name:"Aceite girasol",   cat:"Despensa",          kcal:884, p:0,   c:0,   f:100, buyGrams:1000, buyPrice:2490,  label:"L",     mult:1,  perishCat:"mensual"   },
  mantecaM:   { name:"Manteca de maní",  cat:"Despensa",          kcal:588, p:25,  c:20,  f:50,  buyGrams:400,  buyPrice:3990,  label:"un",    mult:1,  perishCat:"mensual"   },
  miel:       { name:"Miel",             cat:"Despensa",          kcal:304, p:0.3, c:82,  f:0,   buyGrams:500,  buyPrice:3490,  label:"un",    mult:1,  perishCat:"mensual"   },
  sal:        { name:"Sal",              cat:"Despensa",          kcal:0,   p:0,   c:0,   f:0,   buyGrams:1000, buyPrice:490,   label:"kg",    mult:1,  perishCat:"mensual"   },
  azucar:     { name:"Azúcar",           cat:"Despensa",          kcal:400, p:0,   c:100, f:0,   buyGrams:1000, buyPrice:890,   label:"kg",    mult:1,  perishCat:"mensual"   },
  aguaMin:    { name:"Agua mineral",     cat:"Bebidas",           kcal:0,   p:0,   c:0,   f:0,   buyGrams:6000, buyPrice:2990,  label:"pack",  mult:1,  perishCat:"mensual"   },
  teVerde:    { name:"Té verde",         cat:"Bebidas",           kcal:2,   p:0,   c:0.4, f:0,   buyGrams:40,   buyPrice:1490,  label:"caja",  mult:1,  perishCat:"mensual"   },
  cafe:       { name:"Café molido",      cat:"Bebidas",           kcal:2,   p:0.3, c:0,   f:0,   buyGrams:250,  buyPrice:3990,  label:"bolsa", mult:1,  perishCat:"mensual"   },
  almendras:  { name:"Almendras",        cat:"Snacks y extras",   kcal:579, p:21,  c:22,  f:50,  buyGrams:200,  buyPrice:2990,  label:"bolsa", mult:1,  perishCat:"mensual"   },
  nueces:     { name:"Nueces",           cat:"Snacks y extras",   kcal:654, p:15,  c:14,  f:65,  buyGrams:200,  buyPrice:3490,  label:"bolsa", mult:1,  perishCat:"mensual"   },
  granola:    { name:"Granola",          cat:"Snacks y extras",   kcal:471, p:10,  c:64,  f:20,  buyGrams:500,  buyPrice:2990,  label:"bolsa", mult:1,  perishCat:"mensual"   },
  barritaCer: { name:"Barrita de cereal",cat:"Snacks y extras",   kcal:380, p:6,   c:70,  f:8,   buyGrams:25,   buyPrice:390,   label:"un",    mult:1,  perishCat:"mensual"   },
  proteina:   { name:"Proteína en polvo",cat:"Snacks y extras",   kcal:370, p:80,  c:8,   f:3,   buyGrams:900,  buyPrice:19990, label:"kg",    mult:1,  perishCat:"mensual"   },
  chocolate:  { name:"Chocolate negro",  cat:"Snacks y extras",   kcal:598, p:8,   c:46,  f:43,  buyGrams:100,  buyPrice:1290,  label:"un",    mult:1,  perishCat:"mensual"   },
  ajo:        { name:"Ajo",             cat:"Condimentos",       kcal:149, p:6.4, c:33,  f:0.5, buyGrams:100,  buyPrice:490,   label:"cabeza",mult:1,  perishCat:"mensual"   },
  limon:      { name:"Limón",           cat:"Condimentos",       kcal:29,  p:1.1, c:9,   f:0.3, buyGrams:500,  buyPrice:790,   label:"bolsa", mult:1,  perishCat:"quincenal" },
  perejil:    { name:"Perejil",         cat:"Condimentos",       kcal:36,  p:3,   c:6,   f:0.8, buyGrams:50,   buyPrice:390,   label:"mano",  mult:1,  perishCat:"semanal"   },
  oregano:    { name:"Orégano",         cat:"Condimentos",       kcal:265, p:9,   c:69,  f:4,   buyGrams:50,   buyPrice:490,   label:"bolsa", mult:1,  perishCat:"mensual"   },
  comino:     { name:"Comino",          cat:"Condimentos",       kcal:375, p:18,  c:44,  f:22,  buyGrams:50,   buyPrice:490,   label:"bolsa", mult:1,  perishCat:"mensual"   },
  merken:     { name:"Merkén",          cat:"Condimentos",       kcal:282, p:12,  c:55,  f:5,   buyGrams:50,   buyPrice:990,   label:"bolsa", mult:1,  perishCat:"mensual"   },
};

const TASTE_OPTIONS = [
  { id:"pollo",    label:"Pollo"        }, { id:"pescado",  label:"Pescado"     },
  { id:"carne",    label:"Carne roja"   }, { id:"huevo",    label:"Huevo"       },
  { id:"lacteos",  label:"Lácteos"      }, { id:"legumbres",label:"Legumbres"   },
  { id:"verduras", label:"Verduras"     }, { id:"frutas",   label:"Frutas"      },
  { id:"pasta",    label:"Pasta/Arroz"  }, { id:"frutosSe", label:"Frutos secos"},
  { id:"avena",    label:"Avena"        }, { id:"palta",    label:"Palta"       },
];

const PERISH_COLOR = {
  semanal:   { dot:"bg-rose-400",   text:"text-rose-600",   label:"Compra semanal"   },
  quincenal: { dot:"bg-amber-400",  text:"text-amber-600",  label:"Compra quincenal" },
  mensual:   { dot:"bg-emerald-500",text:"text-emerald-600",label:"Compra mensual"   },
};

/* ════ PLATOS ════ */
const DISHES = [
  { id:"des1", meal:"desayuno", name:"Avena con plátano y yogurt griego",   tags:["lacteo"],          tastes:["avena","lacteos","frutas"],   ing:[["avena",80],["platano",120],["yogurtGr",150],["miel",10]]             },
  { id:"des2", meal:"desayuno", name:"Tostadas con palta y huevo revuelto", tags:["huevo","gluten"],  tastes:["huevo","palta"],              ing:[["pan",80],["palta",60],["huevo",100],["tomate",60]]                    },
  { id:"des3", meal:"desayuno", name:"Yogurt con granola y frutillas",      tags:["lacteo","gluten"], tastes:["lacteos","frutas"],           ing:[["yogurt",200],["granola",60],["frutilla",100]]                         },
  { id:"des4", meal:"desayuno", name:"Avena con manzana y almendras",       tags:[],                  tastes:["avena","frutosSe","frutas"],  ing:[["avena",90],["manzana",150],["almendras",30],["miel",10]]              },
  { id:"des5", meal:"desayuno", name:"Revuelto de huevo con pan",           tags:["huevo","gluten"],  tastes:["huevo"],                     ing:[["huevo",150],["pan",80],["tomate",80],["espinaca",50]]                  },
  { id:"des6", meal:"desayuno", name:"Batido de plátano con proteína",      tags:[],                  tastes:["frutas","lacteos"],          ing:[["platano",120],["proteina",30],["leche",200],["mantecaM",20]]           },
  { id:"des7", meal:"desayuno", name:"Pan con mantequilla y miel",          tags:["lacteo","gluten"], tastes:["lacteos"],                   ing:[["panMarraq",80],["mantequilla",15],["miel",15]]                         },
  { id:"alm1", meal:"almuerzo", name:"Pollo con arroz y ensalada",          tags:["carne"],           tastes:["pollo","pasta","verduras"],  ing:[["pollo",180],["arroz",90],["tomate",80],["lechuga",60],["palta",40],["aceite",10]] },
  { id:"alm2", meal:"almuerzo", name:"Carne molida con papas",              tags:["carne"],           tastes:["carne"],                    ing:[["carne",160],["papa",150],["zanahoria",80],["cebolla",40],["aceite",8]] },
  { id:"alm3", meal:"almuerzo", name:"Lentejas guisadas con arroz",         tags:[],                  tastes:["legumbres","pasta"],         ing:[["lentejas",100],["arroz",90],["tomate",80],["cebolla",40],["aceite",10]] },
  { id:"alm4", meal:"almuerzo", name:"Salmón con quinoa y brócoli",         tags:["pescado"],         tastes:["pescado","pasta","verduras"],ing:[["salmon",180],["quinoa",80],["brocoli",120],["limon",30],["aceite",8]]  },
  { id:"alm5", meal:"almuerzo", name:"Pasta con atún y tomate",             tags:["pescado","gluten"],tastes:["pescado","pasta"],           ing:[["pasta",100],["atun",100],["tomate",120],["ajo",5],["aceite",10]]       },
  { id:"alm6", meal:"almuerzo", name:"Garbanzos salteados con camote",      tags:[],                  tastes:["legumbres","verduras"],      ing:[["garbanzos",100],["camote",150],["espinaca",60],["aceite",10],["comino",3]] },
  { id:"alm7", meal:"almuerzo", name:"Muslo de pollo con arroz y zapallo",  tags:["carne"],           tastes:["pollo","pasta","verduras"],  ing:[["muslo",200],["arroz",90],["zapallo",100],["cebolla",40],["aceite",8]] },
  { id:"alm8", meal:"almuerzo", name:"Cerdo con porotos negros y arroz",    tags:["carne"],           tastes:["carne","legumbres","pasta"], ing:[["cerdo",170],["porotosN",90],["arroz",80],["ajo",5],["aceite",8]]      },
  { id:"alm9", meal:"almuerzo", name:"Camarones salteados con pasta",       tags:["pescado","gluten"],tastes:["pescado","pasta"],           ing:[["camarones",150],["pasta",100],["ajo",5],["tomate",80],["aceite",10]]   },
  { id:"cen1", meal:"cena",     name:"Pollo con lentejas guisadas",         tags:["carne"],           tastes:["pollo","legumbres"],         ing:[["pollo",150],["lentejas",80],["tomate",80],["cebolla",40],["ajo",5]]   },
  { id:"cen2", meal:"cena",     name:"Tortilla de huevo con ensalada",      tags:["huevo"],           tastes:["huevo","verduras","palta"],  ing:[["huevo",150],["tomate",80],["lechuga",60],["palta",50],["aceite",8]]   },
  { id:"cen3", meal:"cena",     name:"Atún con arroz y verduras",           tags:["pescado"],         tastes:["pescado","pasta","verduras"],ing:[["atun",120],["arroz",80],["brocoli",80],["zanahoria",60],["aceite",8]]  },
  { id:"cen4", meal:"cena",     name:"Sopa de zapallo con pan",             tags:["gluten"],          tastes:["verduras"],                 ing:[["zapallo",200],["cebolla",60],["ajo",5],["pan",60],["aceite",8]]        },
  { id:"cen5", meal:"cena",     name:"Sardinas con papas y ensalada",       tags:["pescado"],         tastes:["pescado"],                  ing:[["sardina",120],["papa",150],["lechuga",60],["tomate",60],["aceite",8]]  },
  { id:"cen6", meal:"cena",     name:"Garbanzos con espinaca",              tags:[],                  tastes:["legumbres","verduras"],     ing:[["garbanzos",120],["espinaca",80],["tomate",80],["ajo",5],["aceite",10]] },
  { id:"cen7", meal:"cena",     name:"Carne molida con champiñones",        tags:["carne"],           tastes:["carne","verduras"],         ing:[["carne",140],["champinon",100],["cebolla",40],["ajo",5],["aceite",8]]  },
  { id:"sna1", meal:"snack",    name:"Atún con pan integral",               tags:["pescado","gluten"],tastes:["pescado"],                  ing:[["atun",100],["pan",60],["tomate",60]]                                   },
  { id:"sna2", meal:"snack",    name:"Yogurt griego con nueces",            tags:["lacteo"],          tastes:["lacteos","frutosSe"],       ing:[["yogurtGr",150],["nueces",30]]                                          },
  { id:"sna3", meal:"snack",    name:"Plátano con manteca de maní",         tags:[],                  tastes:["frutas","frutosSe"],        ing:[["platano",120],["mantecaM",30]]                                         },
  { id:"sna4", meal:"snack",    name:"Barrita de cereal con té",            tags:["gluten"],          tastes:["avena"],                   ing:[["barritaCer",50],["teVerde",5]]                                          },
  { id:"sna5", meal:"snack",    name:"Almendras con chocolate negro",       tags:[],                  tastes:["frutosSe"],                 ing:[["almendras",30],["chocolate",20]]                                       },
  { id:"sna6", meal:"snack",    name:"Quesillo con tomate",                 tags:["lacteo"],          tastes:["lacteos"],                  ing:[["quesillo",100],["tomate",80],["pan",40]]                               },
  { id:"sna7", meal:"snack",    name:"Manzana con almendras",               tags:[],                  tastes:["frutas","frutosSe"],        ing:[["manzana",150],["almendras",25]]                                        },
  { id:"sna8", meal:"snack",    name:"Yogurt con granola",                  tags:["lacteo","gluten"], tastes:["lacteos","avena"],          ing:[["yogurt",150],["granola",40]]                                           },
];
DISHES.forEach(d => { d.baseKcal = d.ing.reduce((s,[f,g]) => s+(FOODS[f].kcal/100)*g, 0); });

/* ════ CONFIGURACIÓN DE COMIDAS SEGÚN N° DE COMIDAS/DÍA ════ */
// slot: identificador único ; base: tipo de plato ; frac: % kcal ; time: hora sugerida ; label
const MEAL_PLANS = {
  2: [
    { slot:"almuerzo", base:"almuerzo", frac:0.55, time:"13:30", label:"Almuerzo" },
    { slot:"cena",     base:"cena",     frac:0.45, time:"20:30", label:"Cena"     },
  ],
  3: [
    { slot:"desayuno", base:"desayuno", frac:0.30, time:"08:00", label:"Desayuno" },
    { slot:"almuerzo", base:"almuerzo", frac:0.40, time:"13:30", label:"Almuerzo" },
    { slot:"cena",     base:"cena",     frac:0.30, time:"20:30", label:"Cena"     },
  ],
  4: [
    { slot:"desayuno", base:"desayuno", frac:0.25, time:"08:00", label:"Desayuno" },
    { slot:"snack1",   base:"snack",    frac:0.10, time:"11:00", label:"Snack 1"  },
    { slot:"almuerzo", base:"almuerzo", frac:0.35, time:"13:30", label:"Almuerzo" },
    { slot:"cena",     base:"cena",     frac:0.30, time:"20:30", label:"Cena"     },
  ],
  5: [
    { slot:"desayuno", base:"desayuno", frac:0.25, time:"08:00", label:"Desayuno" },
    { slot:"snack1",   base:"snack",    frac:0.10, time:"11:00", label:"Snack 1"  },
    { slot:"almuerzo", base:"almuerzo", frac:0.30, time:"13:30", label:"Almuerzo" },
    { slot:"snack2",   base:"snack",    frac:0.10, time:"17:00", label:"Snack 2"  },
    { slot:"cena",     base:"cena",     frac:0.25, time:"20:30", label:"Cena"     },
  ],
};

const ACT       = { sedentario:1.2, ligero:1.375, moderado:1.55, intenso:1.725 };
const ACT_LABEL = { sedentario:"Sedentario", ligero:"Ligero", moderado:"Moderado", intenso:"Intenso" };
const OBJ       = { deficit:0.8, mantencion:1.0, volumen:1.1 };
const OBJ_LABEL = { deficit:"Déficit", mantencion:"Mantención", volumen:"Volumen" };
const PPK       = { deficit:2.2, mantencion:1.9, volumen:2.0 };
const RESTR     = [
  { id:"gluten",      label:"Sin gluten",       avoid:["gluten"]          },
  { id:"lacteos",     label:"Sin lácteos",      avoid:["lacteo"]          },
  { id:"huevo",       label:"Sin huevo",        avoid:["huevo"]           },
  { id:"pescado",     label:"Sin pescado",      avoid:["pescado"]         },
  { id:"mani",        label:"Sin maní",         avoid:["mani"]            },
  { id:"frutosSecos", label:"Sin frutos secos", avoid:["frutosSecos"]     },
  { id:"veg",         label:"Vegetariano",      avoid:["carne","pescado"] },
];
// Conflictos derivados de los INGREDIENTES reales de cada plato (no de etiquetas manuales)
const FLAG_FOODS = {
  lacteo:      new Set(["leche","lecheSemi","yogurt","yogurtGr","quesillo","quesoGouda","mantequilla"]),
  gluten:      new Set(["pan","panMarraq","pasta","barritaCer","granola"]),
  huevo:       new Set(["huevo"]),
  pescado:     new Set(["atun","sardina","salmon","camarones"]),
  carne:       new Set(["pollo","muslo","carne","lomo","cerdo"]),
  mani:        new Set(["mantecaM"]),
  frutosSecos: new Set(["almendras","nueces"]),
};
const foodFlags    = f => { const o=[]; for(const k in FLAG_FOODS) if(FLAG_FOODS[k].has(f)) o.push(k); return o; };
const dishConflicts = (dish, avoid) => dish.ing.some(([f]) => foodFlags(f).some(fl => avoid.has(fl)));
const WD     = ["L","M","M","J","V","S","D"];
const WD_FULL = ["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"];
const MONTHS = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
const clp    = n => "$" + Math.round(n).toLocaleString("es-CL");
const pGram  = f => FOODS[f].buyPrice / FOODS[f].buyGrams;
const CAT_ORDER = ["Proteínas","Lácteos","Frutas y verduras","Despensa","Bebidas","Snacks y extras","Condimentos"];

/* ════ SUPERMERCADOS (precios referenciales diferenciados por cadena) ════ */
const MARKETS      = ["lider","jumbo","tottus","unimarc"];
const MARKET_LABEL = { lider:"Líder", jumbo:"Jumbo", tottus:"Tottus", unimarc:"Unimarc" };
const MARKET_MULT  = { lider:0.93, jumbo:1.06, tottus:0.98, unimarc:1.03 };
const marketPrice  = (food, market) => Math.round(food.buyPrice * MARKET_MULT[market] / 10) * 10;
const MARKET_URL   = { lider:"https://www.lider.cl", jumbo:"https://www.jumbo.cl", tottus:"https://www.tottus.cl", unimarc:"https://www.unimarc.cl" };

/* ════ FILTROS DE COMPRA ════ */
const SCOPE_FACTOR = { semanal:7/30, quincenal:15/30, mensual:1 };
const SCOPE_CATS   = { semanal:new Set(["semanal"]), quincenal:new Set(["semanal","quincenal"]), mensual:new Set(["semanal","quincenal","mensual"]) };
const SCOPE_LABEL  = { semanal:"Semanal", quincenal:"Quincenal", mensual:"Mensual" };
const ALL_CATS     = SCOPE_CATS.mensual;

/* ════ RECETAS CUSTOMIZABLES: ingredientes efectivos y macros ════ */
function effIng(dish, dishEdits) {
  const ov = (dishEdits && dishEdits[dish.id]) || {};
  return dish.ing.map(([f,g]) => [f, ov[f] !== undefined ? ov[f] : g]);
}
const ingKcal = ing => ing.reduce((s,[f,g]) => s + (FOODS[f].kcal/100)*g, 0);
const ingMac  = (ing,key) => Math.round(ing.reduce((s,[f,g]) => s + (FOODS[f][key]/100)*g, 0));

function targets(p) {
  const s = p.sex === "M" ? 5 : -161;
  const bmr = 10*p.weight + 6.25*p.height - 5*p.age + s;
  const kcal = Math.round((bmr * ACT[p.activity] * OBJ[p.objetivo]) / 10) * 10;
  const protein = Math.round(p.weight * PPK[p.objetivo]);
  const fat     = Math.round((kcal * 0.25) / 9);
  const carbs   = Math.max(Math.round((kcal - protein*4 - fat*9) / 4), 0);
  return { kcal, protein, carbs, fat };
}

function dishForPerson(base, dayIdx, personIdx, slotOffset, avoid, tastes) {
  let list = DISHES.filter(d => d.meal === base && !dishConflicts(d, avoid));
  if (list.length === 0) list = DISHES.filter(d => d.meal === base);
  const preferred = tastes && tastes.length > 0
    ? list.filter(d => d.tastes && d.tastes.some(t => tastes.includes(t))) : [];
  // Preferencias SUAVES: los gustos aparecen más seguido, pero igual rota por toda la variedad
  const pool = preferred.length > 0 ? preferred.concat(list) : list;
  return pool[(dayIdx + personIdx*3 + slotOffset) % pool.length];
}


/* ════ BUILD PLAN — comidas variables, recetas editables, rebalanceo por categoría ════ */
function buildPlan(household, eatOutPerWeek, manualMeals, outLogs, manualItems, dishEdits, autoBalance) {
  const tCache = {};
  household.forEach(p => { tCache[p.id] = targets(p); });

  const eatOutTotal = Math.round((eatOutPerWeek * 30) / 7);
  const eatOutDays  = new Set();
  for (let i = 0; i < eatOutTotal; i++)
    eatOutDays.add(Math.floor((i+0.5)*(30/Math.max(eatOutTotal,1))));

  const grams = {};
  let savings = 0;
  const calendar = [];

  for (let d = 0; d < 30; d++) {
    const dayMeals = {};
    const allSlots = new Set();
    household.forEach(p => (MEAL_PLANS[p.meals||3]).forEach(s => allSlots.add(s.slot)));
    allSlots.forEach(slot => {
      const personDishes = {};
      household.forEach((p, pi) => {
        const planArr = MEAL_PLANS[p.meals||3];
        const cfg = planArr.find(s => s.slot === slot);
        if (!cfg) return;
        const avoid = new Set();
        p.restr.forEach(r => { const def=RESTR.find(x=>x.id===r); if(def) def.avoid.forEach(a=>avoid.add(a)); });
        const slotOffset = slot==="snack2" ? 4 : (slot==="snack1" ? 1 : 0);
        const manualKey = `${p.id}-${d}-${slot}`;
        const dish = manualMeals[manualKey]
          ? (DISHES.find(x => x.id === manualMeals[manualKey]) || dishForPerson(cfg.base,d,pi,slotOffset,avoid,p.tastes))
          : dishForPerson(cfg.base,d,pi,slotOffset,avoid,p.tastes);
        const eff = effIng(dish, dishEdits);
        const bk  = ingKcal(eff) || 1;
        const out = outLogs[`${d}-${slot}`];
        personDishes[p.id] = { dish, kcal:Math.round((tCache[p.id].kcal*cfg.frac)/10)*10, cfg };
        const factor = (tCache[p.id].kcal * cfg.frac) / bk;
        eff.forEach(([f,g]) => { const add=g*factor; if(out) savings+=add*pGram(f); else grams[f]=(grams[f]||0)+add; });
      });
      dayMeals[slot] = { personDishes };
    });
    calendar.push({ dayIdx:d, meals:dayMeals });
  }

  // kcal base por categoría (objetivo a preservar al rebalancear)
  const catBaseKcal = {};
  Object.entries(grams).forEach(([f,g]) => { const c=FOODS[f].cat; catBaseKcal[c]=(catBaseKcal[c]||0)+(FOODS[f].kcal/100)*g; });

  // ediciones manuales de la lista (eliminar / fijar cantidad / agregar)
  const adjusted = { ...grams };
  if (manualItems) {
    Object.entries(manualItems).forEach(([f,val]) => {
      if (val === null) delete adjusted[f];
      else if (typeof val === "number") adjusted[f] = val;
    });
  }

  // rebalanceo automático: restaura la kcal base de la categoría usando los productos NO fijados por el usuario
  const balanced = new Set();
  if (autoBalance) {
    const pinned = new Set(Object.entries(manualItems||{}).filter(([k,v])=>typeof v==="number").map(([k])=>k));
    const byCat = {};
    Object.keys(adjusted).forEach(f => { if(!FOODS[f]) return; const c=FOODS[f].cat; (byCat[c]=byCat[c]||[]).push(f); });
    Object.entries(byCat).forEach(([c,foods]) => {
      const target = catBaseKcal[c];
      if (!target) return;
      const free = foods.filter(f => !pinned.has(f));
      if (free.length === 0) return;
      const pinnedKcal = foods.filter(f=>pinned.has(f)).reduce((s,f)=> s + (FOODS[f].kcal/100)*adjusted[f], 0);
      const freeKcal   = free.reduce((s,f)=> s + (FOODS[f].kcal/100)*adjusted[f], 0);
      const targetFree = target - pinnedKcal;
      if (freeKcal <= 0 || targetFree <= 0) return;
      const factor = targetFree / freeKcal;
      if (Math.abs(factor-1) < 0.005) return;
      free.forEach(f => { adjusted[f] = adjusted[f]*factor; balanced.add(f); });
    });
  }

  const hKcal = household.reduce((s,p)=>s+tCache[p.id].kcal,0);
  return { adjustedGrams:adjusted, balanced, savings, eatOutTotal, calendar, tCache, hKcal };
}

/* ════ COMPUTA LA LISTA (filtro de scope + supermercado seleccionado) ════ */
function computeShopping(grams, market, factor, cats) {
  const map = {}; let total=0, itemCount=0;
  Object.entries(grams).forEach(([f,g]) => {
    if (!FOODS[f]) return;
    const food = FOODS[f];
    if (!cats.has(food.perishCat)) return;
    const sg = g*factor;
    const units = Math.max(1, Math.ceil(sg/food.buyGrams));
    const cost  = units*marketPrice(food,market);
    total += cost; itemCount++;
    (map[food.cat]=map[food.cat]||[]).push({ key:f, name:food.name, qty:units*food.mult+" "+food.label, rawGrams:g, cost, perishCat:food.perishCat });
  });
  const groups = CAT_ORDER.filter(c=>map[c]).map(c=>({ cat:c, items:map[c].sort((a,b)=>b.cost-a.cost), subtotal:map[c].reduce((s,i)=>s+i.cost,0) }));
  return { groups, total, itemCount };
}
/* ════ ORDEN CRONOLÓGICO DE SLOTS ════ */
const SLOT_ORDER = ["desayuno","snack1","almuerzo","snack2","cena"];
const SLOT_META = {
  desayuno:{label:"Desayuno",time:"08:00"}, snack1:{label:"Snack 1",time:"11:00"},
  almuerzo:{label:"Almuerzo",time:"13:30"}, snack2:{label:"Snack 2",time:"17:00"},
  cena:{label:"Cena",time:"20:30"},
};

/* ════════════ COMPONENTES ════════════ */
function Stat({ icon, label, value, sub, accent }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 px-4 py-3">
      <div className="flex items-center gap-1.5 text-slate-500 text-xs">{icon}<span>{label}</span></div>
      <div className={"text-xl font-semibold mt-1 "+(accent||"text-slate-800")}>{value}</div>
      {sub && <div className="text-xs text-slate-400 mt-0.5">{sub}</div>}
    </div>
  );
}
function Slider({ label, value, min, max, step, suffix, onChange }) {
  return (
    <label className="block">
      <div className="flex justify-between text-xs text-slate-500 mb-1">
        <span>{label}</span><span className="font-medium text-slate-700">{value}{suffix}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={e=>onChange(Number(e.target.value))} className="w-full accent-emerald-600"/>
    </label>
  );
}

function PersonCard({ p, t, editing, onEdit, onChange, onRemove, canRemove }) {
  const [tab, setTab] = useState("info");
  const set = (k,v)=>onChange({...p,[k]:v});
  const toggleR = id => set("restr",  p.restr.includes(id) ? p.restr.filter(x=>x!==id) : [...p.restr,id]);
  const toggleT = id => set("tastes", (p.tastes||[]).includes(id) ? (p.tastes||[]).filter(x=>x!==id) : [...(p.tastes||[]),id]);
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-semibold text-lg">{p.name.slice(0,1)}</div>
          <div>
            <div className="font-medium text-slate-800">{p.name}</div>
            <div className="flex gap-1 mt-0.5 flex-wrap">
              <span className="text-xs px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">{p.sex==="M"?"Hombre":"Mujer"}</span>
              <span className="text-xs px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700">{OBJ_LABEL[p.objetivo]}</span>
              <span className="text-xs px-2 py-0.5 rounded-md bg-sky-50 text-sky-600">{p.meals||3} comidas</span>
            </div>
          </div>
        </div>
        <div className="flex gap-1">
          <button onClick={onEdit} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500">{editing?<Check size={16}/>:<Pencil size={16}/>}</button>
          {canRemove && <button onClick={onRemove} className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-500"><Trash2 size={16}/></button>}
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 mt-3 text-center">
        {[["kcal/día",t.kcal],["proteína",t.protein+"g"],["C/G",t.carbs+"/"+t.fat]].map(([lb,vl])=>(
          <div key={lb} className="bg-slate-50 rounded-lg py-2">
            <div className="text-sm font-semibold text-slate-800">{vl}</div>
            <div className="text-xs text-slate-400">{lb}</div>
          </div>
        ))}
      </div>
      {editing && (
        <div className="mt-4 border-t border-slate-100 pt-3">
          <div className="flex gap-1 mb-3 bg-slate-50 rounded-lg p-1">
            {[["info","Perfil"],["tastes","Gustos"],["restr","Restricciones"]].map(([id,lb])=>(
              <button key={id} onClick={()=>setTab(id)}
                className={"flex-1 text-xs py-1.5 rounded-md font-medium transition-colors "+(tab===id?"bg-white text-slate-800 shadow-sm":"text-slate-500 hover:text-slate-700")}>{lb}</button>
            ))}
          </div>
          {tab==="info" && (
            <div className="space-y-3">
              <input value={p.name} onChange={e=>set("name",e.target.value)} className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2" placeholder="Nombre"/>
              <Slider label="Peso" value={p.weight} min={40} max={130} step={1} suffix=" kg" onChange={v=>set("weight",v)}/>
              <Slider label="Estatura" value={p.height} min={140} max={205} step={1} suffix=" cm" onChange={v=>set("height",v)}/>
              <Slider label="Edad" value={p.age} min={16} max={80} step={1} suffix=" años" onChange={v=>set("age",v)}/>
              <Slider label="Comidas por día" value={p.meals||3} min={2} max={5} step={1} suffix=" comidas" onChange={v=>set("meals",v)}/>
              <div className="text-xs text-slate-400 -mt-1">
                {(MEAL_PLANS[p.meals||3]).map(s=>s.label).join(" · ")}
              </div>
              <div className="grid grid-cols-3 gap-2">
                <select value={p.sex} onChange={e=>set("sex",e.target.value)} className="text-sm border border-slate-200 rounded-lg px-2 py-2">
                  <option value="M">Hombre</option><option value="F">Mujer</option>
                </select>
                <select value={p.activity} onChange={e=>set("activity",e.target.value)} className="text-sm border border-slate-200 rounded-lg px-2 py-2">
                  {Object.keys(ACT).map(a=><option key={a} value={a}>{ACT_LABEL[a]}</option>)}
                </select>
                <select value={p.objetivo} onChange={e=>set("objetivo",e.target.value)} className="text-sm border border-slate-200 rounded-lg px-2 py-2">
                  {Object.keys(OBJ).map(o=><option key={o} value={o}>{OBJ_LABEL[o]}</option>)}
                </select>
              </div>
            </div>
          )}
          {tab==="tastes" && (
            <div>
              <p className="text-xs text-slate-400 mb-2 flex items-center gap-1"><Heart size={12} className="text-rose-400"/>El motor priorizará estos alimentos en tus menús</p>
              <div className="flex flex-wrap gap-1.5">
                {TASTE_OPTIONS.map(tt=>{
                  const active=(p.tastes||[]).includes(tt.id);
                  return <button key={tt.id} onClick={()=>toggleT(tt.id)} className={"text-xs px-2.5 py-1 rounded-full border transition-colors "+(active?"bg-rose-500 text-white border-rose-500":"bg-white text-slate-500 border-slate-200 hover:border-rose-300 hover:text-rose-500")}>{tt.label}</button>;
                })}
              </div>
            </div>
          )}
          {tab==="restr" && (
            <div>
              <p className="text-xs text-slate-400 mb-2 flex items-center gap-1"><AlertCircle size={12} className="text-amber-400"/>Los platos con estos ingredientes se excluyen</p>
              <div className="flex flex-wrap gap-1.5">
                {RESTR.map(r=>(
                  <button key={r.id} onClick={()=>toggleR(r.id)} className={"text-xs px-2.5 py-1 rounded-full border transition-colors "+(p.restr.includes(r.id)?"bg-amber-500 text-white border-amber-500":"bg-white text-slate-500 border-slate-200 hover:border-amber-300 hover:text-amber-600")}>{r.label}</button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ════════════ APP ════════════ */

/* ════════════ APP ════════════ */
const DEFAULT_HH = [
  { id:1, name:"Benjamín", sex:"M", age:26, weight:78, height:178, activity:"moderado", objetivo:"volumen", restr:[], tastes:["pollo","avena","frutosSe"], meals:5 },
  { id:2, name:"Catalina", sex:"F", age:24, weight:60, height:165, activity:"ligero",   objetivo:"deficit", restr:[], tastes:["pescado","verduras","frutas"], meals:3 },
];
function loadState() { try { const r=localStorage.getItem("nutrishop_v300"); if(r) return JSON.parse(r); } catch {} return null; }

export default function NutrishopV230() {
  const sv = loadState();
  const [household,   setHousehold]   = useState(sv?.household   || DEFAULT_HH);
  const [eatOut,      setEatOut]      = useState(sv?.eatOut       ?? 2);
  const [budget,      setBudget]      = useState(sv?.budget       ?? 320000);
  const [manualMeals, setManualMeals] = useState(sv?.manualMeals  || {});
  const [outLogs,     setOutLogs]     = useState(sv?.outLogs      || {});
  const [manualItems, setManualItems] = useState(sv?.manualItems  || {});
  const [dishEdits,   setDishEdits]   = useState(sv?.dishEdits    || {});
  const [buyDay,      setBuyDay]      = useState(sv?.buyDay       ?? 0);
  const [market,      setMarket]      = useState(sv?.market       || "lider");
  const [autoBalance, setAutoBalance] = useState(sv?.autoBalance  ?? true);
  const [homeMode,    setHomeMode]    = useState(sv?.homeMode     ?? false);

  const [view,        setView]        = useState("hogar");
  const [editId,      setEditId]      = useState(null);
  const [savedOk,     setSavedOk]     = useState(false);
  const [openMeal,    setOpenMeal]    = useState(null);
  const [mealTab,     setMealTab]     = useState("receta");
  const [showPerish,  setShowPerish]  = useState(false);
  const [showAddCat,  setShowAddCat]  = useState(null);
  const [addSearch,   setAddSearch]   = useState("");
  const [editQtyKey,  setEditQtyKey]  = useState(null);
  const [scope,       setScope]       = useState("mensual");

  const today = new Date();
  const [calYear,  setCalYear]  = useState(today.getFullYear());
  const [calMonth, setCalMonth] = useState(today.getMonth());
  const [selDate,  setSelDate]  = useState(today.getDate());
  const now = today;
  const todayNum = today.getDate();

  // Modo individual = solo la primera persona; modo hogar = todas
  const activeHousehold = homeMode ? household : household.slice(0,1);

  const plan = useMemo(()=>buildPlan(activeHousehold,eatOut,manualMeals,outLogs,manualItems,dishEdits,autoBalance),
    [activeHousehold,eatOut,manualMeals,outLogs,manualItems,dishEdits,autoBalance]);
  const full = useMemo(()=>computeShopping(plan.adjustedGrams,market,1,ALL_CATS),[plan,market]);
  const scopedShopping = useMemo(()=>computeShopping(plan.adjustedGrams,market,SCOPE_FACTOR[scope],SCOPE_CATS[scope]),[plan,market,scope]);

  const saveAll = () => {
    localStorage.setItem("nutrishop_v300", JSON.stringify({household,eatOut,budget,manualMeals,outLogs,manualItems,dishEdits,buyDay,market,autoBalance,homeMode}));
    setSavedOk(true); setTimeout(()=>setSavedOk(false),2000);
  };
  const updatePerson = np => setHousehold(h=>h.map(p=>p.id===np.id?np:p));
  const addPerson = () => {
    const id = Math.max(...household.map(p=>p.id))+1;
    setHousehold(h=>[...h,{id,name:"Persona "+id,sex:"M",age:28,weight:72,height:172,activity:"moderado",objetivo:"mantencion",restr:[],tastes:[],meals:3}]);
    setEditId(id);
  };
  const removePerson = id => { setHousehold(h=>h.filter(p=>p.id!==id)); if(editId===id) setEditId(null); };

  const setManual   = (pid,d,slot,dishId) => setManualMeals(prev=>({...prev,[`${pid}-${d}-${slot}`]:dishId}));
  const clearManual = (pid,d,slot)        => setManualMeals(prev=>{const n={...prev};delete n[`${pid}-${d}-${slot}`];return n;});
  const toggleOut   = (d,slot)            => setOutLogs(prev=>({...prev,[`${d}-${slot}`]:!prev[`${d}-${slot}`]}));

  const removeItem  = key => setManualItems(prev=>({...prev,[key]:null}));
  const setItemGrams= (key,g) => setManualItems(prev=>({...prev,[key]:Number(g)}));
  const addItem     = key => { if(!FOODS[key])return; setManualItems(prev=>({...prev,[key]:FOODS[key].buyGrams})); setAddSearch(""); setShowAddCat(null); };
  const resetItem   = key => setManualItems(prev=>{const n={...prev};delete n[key];return n;});

  // Edición de receta (cantidades de ingredientes)
  const setIngGrams = (dishId,foodKey,g) => setDishEdits(prev=>({...prev,[dishId]:{...(prev[dishId]||{}),[foodKey]:Math.max(0,Number(g))}}));
  const resetDish   = dishId => setDishEdits(prev=>{const n={...prev};delete n[dishId];return n;});

  const over = full.total > budget;
  const pct  = Math.min(Math.round((full.total/budget)*100),100);
  // Ahorro estimado vs. comprar sin plan (~25% por desperdicio, impulso y delivery) + comidas fuera
  const nutriSavings = Math.round(full.total*0.25) + Math.round(plan.savings);

  // Calendario con fecha real
  const daysInMonth = new Date(calYear, calMonth+1, 0).getDate();
  const firstDow = (new Date(calYear, calMonth, 1).getDay()+6)%7;
  const isCurrentMonth = calYear===today.getFullYear() && calMonth===today.getMonth();
  const planIdxFor = dnum => (dnum-1)%30;
  const buyTypeForDay = dnum => {
    const dow = (new Date(calYear, calMonth, dnum).getDay()+6)%7;
    if (dow !== buyDay) return null;
    if (dnum <= 7) return "mensual";
    if (dnum >= 15 && dnum <= 21) return "quincenal";
    return "semanal";
  };
  const selPlanIdx = planIdxFor(selDate);
  const selMeals = plan.calendar[selPlanIdx]?.meals || {};
  const slotsToday = SLOT_ORDER.filter(s=>selMeals[s]);
  const selDayKcal = slotsToday.reduce((s,slot)=> outLogs[`${selPlanIdx}-${slot}`] ? s : s + Object.values(selMeals[slot].personDishes).reduce((a,pd)=>a+pd.kcal,0), 0);
  const nowMinutes = now.getHours()*60+now.getMinutes();
  const nextMealSlot = (isCurrentMonth && selDate===todayNum)
    ? slotsToday.find(s=>{ const [h,m]=SLOT_META[s].time.split(":").map(Number); return h*60+m > nowMinutes; })
    : null;

  const currentKeys = new Set(full.groups.flatMap(c=>c.items.map(i=>i.key)));
  const addableFor = cat => Object.entries(FOODS)
    .filter(([k,v])=>v.cat===cat && !currentKeys.has(k) && manualItems[k]===undefined)
    .filter(([k,v])=>addSearch==='' || v.name.toLowerCase().includes(addSearch.toLowerCase()));

  const Tab = ({id,icon,label}) => (
    <button onClick={()=>setView(id)} className={"flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors "+(view===id?"bg-emerald-600 text-white":"text-slate-600 hover:bg-slate-100")}>
      {icon}<span className="hidden sm:inline">{label}</span>
    </button>
  );
  const prevMonth = () => { if(calMonth===0){setCalMonth(11);setCalYear(y=>y-1);}else setCalMonth(m=>m-1); setSelDate(1); };
  const nextMonth = () => { if(calMonth===11){setCalMonth(0);setCalYear(y=>y+1);}else setCalMonth(m=>m+1); setSelDate(1); };

  return (
    <div className="min-h-screen bg-stone-50 text-slate-800 p-4 sm:p-6" style={{fontFamily:"ui-sans-serif,system-ui,sans-serif"}}>
      <div className="max-w-3xl mx-auto">

        {/* HEADER */}
        <div className="flex items-center justify-between mb-4 gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center"><Leaf size={20}/></div>
            <div>
              <div className="font-semibold leading-tight">Nutrishop</div>
              <div className="text-xs text-slate-400 leading-tight">Listo para servir</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex gap-1 bg-white border border-slate-200 rounded-xl p-1">
              <Tab id="hogar"      icon={<Users size={16}/>}        label={homeMode?"Hogar":"Perfil"}/>
              <Tab id="lista"      icon={<ShoppingCart size={16}/>}  label="Lista"/>
              <Tab id="calendario" icon={<CalendarDays size={16}/>}  label="Calendario"/>
            </div>
            <button onClick={saveAll} className={"flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium border transition-colors "+(savedOk?"bg-emerald-600 text-white border-emerald-600":"bg-white border-slate-200 text-slate-600 hover:bg-slate-50")}>
              <Save size={15}/><span className="hidden sm:inline">{savedOk?"¡Guardado!":"Guardar"}</span>
            </button>
          </div>
        </div>

        <div className="mb-4 px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-100 text-sm text-emerald-800 flex items-center gap-2">
          <Sparkles size={15} className="text-emerald-600 flex-shrink-0"/>
          <span>Come según tus metas, compra en el súper más barato y no botes comida.</span>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
          <Stat icon={<Wallet size={13}/>} label="Costo del mes" value={clp(full.total)} sub={over?clp(full.total-budget)+" sobre":clp(budget-full.total)+" bajo presupuesto"} accent={over?"text-rose-600":"text-emerald-700"}/>
          <Stat icon={<Store size={13}/>} label="Supermercado" value={MARKET_LABEL[market]} sub="precios referenciales"/>
          <Stat icon={homeMode?<Users size={13}/>:<User size={13}/>} label={homeMode?"Personas":"Modo"} value={homeMode?activeHousehold.length:"Individual"} sub={plan.hKcal.toLocaleString("es-CL")+" kcal/día"}/>
          <Stat icon={<TrendingDown size={13}/>} label="Ahorro estimado" value={clp(nutriSavings)} sub="vs. comprar sin plan" accent="text-emerald-700"/>
        </div>

        {/* ══ HOGAR / PERFIL ══ */}
        {view==="hogar" && (
          <div className="space-y-4">
            {/* Selector de modo */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4">
              <div className="flex items-center gap-2 mb-2"><Home size={16} className="text-emerald-600"/><span className="font-medium">Modo de uso</span></div>
              <div className="flex gap-1 bg-slate-50 rounded-xl p-1">
                <button onClick={()=>setHomeMode(false)} className={"flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm font-medium transition-colors "+(!homeMode?"bg-white text-emerald-700 shadow-sm":"text-slate-500 hover:text-slate-700")}>
                  <User size={14}/>Individual
                </button>
                <button onClick={()=>setHomeMode(true)} className={"flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm font-medium transition-colors "+(homeMode?"bg-white text-emerald-700 shadow-sm":"text-slate-500 hover:text-slate-700")}>
                  <Users size={14}/>Hogar
                </button>
              </div>
              <p className="text-xs text-slate-400 mt-2">{homeMode?"Planifica compras para todo el hogar; cada persona tiene su propio menú y porciones.":"Planifica solo para ti. Activa Hogar para incluir a más personas en la misma compra."}</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {activeHousehold.map(p=>(
                <PersonCard key={p.id} p={p} t={plan.tCache[p.id]} editing={editId===p.id} onEdit={()=>setEditId(editId===p.id?null:p.id)} onChange={updatePerson} onRemove={()=>removePerson(p.id)} canRemove={homeMode && household.length>1}/>
              ))}
              {homeMode && (
                <button onClick={addPerson} className="rounded-2xl border-2 border-dashed border-slate-200 text-slate-400 hover:border-emerald-300 hover:text-emerald-600 flex flex-col items-center justify-center gap-1 py-8 transition-colors">
                  <Plus size={22}/><span className="text-sm font-medium">Agregar persona</span>
                </button>
              )}
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-4">
              <div className="flex items-center gap-2 mb-1"><Sparkles size={16} className="text-emerald-600"/><span className="font-medium">Hábito: salir a comer</span></div>
              <p className="text-xs text-slate-500 mb-3">Registra salidas por comida en el Calendario. Aquí ajustas el estimado mensual.</p>
              <Slider label="Cenas fuera estimadas por semana" value={eatOut} min={0} max={7} step={1} suffix=" / sem" onChange={setEatOut}/>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-4">
              <div className="flex items-center gap-2 mb-1"><ShoppingCart size={16} className="text-emerald-600"/><span className="font-medium">Día de compra</span></div>
              <p className="text-xs text-slate-500 mb-3">¿Qué día sueles ir al supermercado o feria? Se refleja en el calendario y la lista.</p>
              <div className="flex flex-wrap gap-1.5">
                {WD_FULL.map((d,i)=>(
                  <button key={i} onClick={()=>setBuyDay(i)} className={"text-xs px-3 py-1.5 rounded-full border transition-colors "+(buyDay===i?"bg-emerald-600 text-white border-emerald-600":"bg-white text-slate-500 border-slate-200 hover:border-emerald-300 hover:text-emerald-600")}>{d}</button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ══ LISTA ══ */}
        {view==="lista" && (
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <div className="font-semibold text-lg capitalize">Compra de {MONTHS[calMonth]} {calYear}</div>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-violet-50 text-violet-600 font-medium">✦ Plan generado por IA</span>
                </div>
                <div className="text-xs text-slate-400">Hoy es {todayNum} de {MONTHS[today.getMonth()]} · próxima compra {SCOPE_LABEL[scope].toLowerCase()} el {WD_FULL[buyDay].toLowerCase()}</div>
              </div>
              <button onClick={()=>setShowPerish(!showPerish)} className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600"><RefreshCw size={12}/>{showPerish?"Ocultar":"Cuándo comprar"}</button>
            </div>

            {/* Supermercado */}
            <div className="mb-3">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1"><Store size={12}/>Supermercado · compara precios</div>
              <div className="flex gap-1 bg-slate-50 rounded-xl p-1">
                {MARKETS.map(mk=>{
                  const tot = computeShopping(plan.adjustedGrams,mk,SCOPE_FACTOR[scope],SCOPE_CATS[scope]).total;
                  const cheapest = MARKETS.every(o=>computeShopping(plan.adjustedGrams,o,SCOPE_FACTOR[scope],SCOPE_CATS[scope]).total >= tot);
                  return (
                    <button key={mk} onClick={()=>setMarket(mk)} className={"flex-1 flex flex-col items-center py-2 rounded-lg text-xs font-medium transition-colors "+(market===mk?"bg-white text-emerald-700 shadow-sm":"text-slate-500 hover:text-slate-700")}>
                      <span>{MARKET_LABEL[mk]}{cheapest && <span className="text-emerald-500"> ·$</span>}</span>
                      <span className="text-slate-400 font-normal mt-0.5">{clp(tot)}</span>
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-slate-400 mt-1 flex items-center gap-1"><RefreshCw size={10}/>Sincronizado {now.toLocaleTimeString("es-CL",{hour:"2-digit",minute:"2-digit"})} · se actualiza periódicamente</p>
            </div>

            {/* Filtro de scope */}
            <div className="flex gap-1 bg-slate-50 rounded-xl p-1 mb-3">
              {["semanal","quincenal","mensual"].map(s=>(
                <button key={s} onClick={()=>setScope(s)} className={"flex-1 flex flex-col items-center py-2 rounded-lg text-xs font-medium transition-colors "+(scope===s?"bg-white text-emerald-700 shadow-sm":"text-slate-500 hover:text-slate-700")}>
                  <span>{SCOPE_LABEL[s]}</span>
                  <span className="text-slate-400 font-normal mt-0.5">{s==="semanal"?"solo frescos":s==="quincenal"?"frescos + medios":"todo el mes"}</span>
                </button>
              ))}
            </div>

            {/* Rebalanceo */}
            <div className="flex items-center justify-between mb-3 p-2.5 rounded-xl bg-slate-50">
              <div className="flex items-center gap-2">
                <Scale size={15} className="text-slate-500"/>
                <div>
                  <div className="text-xs font-medium text-slate-700">✦ Rebalanceo por IA</div>
                  <div className="text-xs text-slate-400">Al quitar o agregar, la IA ajusta el resto de la categoría para mantener tus macros</div>
                </div>
              </div>
              <button onClick={()=>setAutoBalance(!autoBalance)} className={"w-11 h-6 rounded-full flex items-center px-0.5 transition-colors flex-shrink-0 "+(autoBalance?"bg-emerald-500 justify-end":"bg-slate-300 justify-start")}>
                <span className="w-5 h-5 rounded-full bg-white"/>
              </button>
            </div>

            <div className="flex items-center justify-between mb-3">
              <p className="text-xs text-slate-400">{scopedShopping.itemCount} ítems · compra {SCOPE_LABEL[scope].toLowerCase()}</p>
              <span className={"text-xs px-2.5 py-1 rounded-md "+(scope==="mensual"&&over?"bg-rose-50 text-rose-600":"bg-emerald-50 text-emerald-700")}>
                {scope==="mensual"?(over?clp(full.total-budget)+" sobre":clp(budget-full.total)+" bajo")+" presupuesto":clp(scopedShopping.total)+" esta compra"}
              </span>
            </div>

            {showPerish && (
              <div className="flex flex-wrap gap-3 mb-3 p-3 bg-slate-50 rounded-xl">
                {Object.entries(PERISH_COLOR).map(([k,v])=>(<div key={k} className="flex items-center gap-1.5"><div className={"w-2 h-2 rounded-full "+v.dot}/><span className="text-xs text-slate-600">{v.label}</span></div>))}
              </div>
            )}

            {scopedShopping.groups.length===0 && <p className="text-sm text-slate-400 text-center py-6">No hay productos en este filtro.</p>}

            {scopedShopping.groups.map(cat=>(
              <div key={cat.cat} className="mb-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-1.5 mb-1.5">
                  <span className="text-sm font-medium text-slate-700">{cat.cat}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">{clp(cat.subtotal)}</span>
                    <button onClick={()=>{setShowAddCat(showAddCat===cat.cat?null:cat.cat);setAddSearch("");}} className="p-1 rounded-md text-emerald-600 hover:bg-emerald-50" title="Agregar a esta categoría"><Plus size={14}/></button>
                  </div>
                </div>
                {showAddCat===cat.cat && (
                  <div className="mb-2 p-2 bg-emerald-50 rounded-lg border border-emerald-100">
                    <input value={addSearch} onChange={e=>setAddSearch(e.target.value)} className="w-full text-xs border border-emerald-200 rounded-lg px-2 py-1.5 bg-white mb-1.5" placeholder={"Buscar en "+cat.cat+"…"}/>
                    <div className="space-y-1 max-h-36 overflow-y-auto">
                      {addableFor(cat.cat).length===0 ? <p className="text-xs text-slate-400 px-1">Sin productos disponibles</p>
                        : addableFor(cat.cat).map(([k,v])=>(<button key={k} onClick={()=>addItem(k)} className="w-full text-left text-xs px-2 py-1.5 rounded-md bg-white border border-emerald-100 hover:bg-emerald-50 text-slate-700">{v.name}</button>))}
                    </div>
                  </div>
                )}
                {cat.items.map(it=>{
                  const pc = PERISH_COLOR[it.perishCat];
                  const isManual = manualItems[it.key]!==undefined && manualItems[it.key]!==null;
                  const isBalanced = plan.balanced.has(it.key);
                  const step = FOODS[it.key].buyGrams;
                  return (
                    <div key={it.key} className={"rounded-lg px-2 py-1.5 mb-1 "+(isManual?"bg-amber-50":isBalanced?"bg-sky-50":"")}>
                      <div className="flex gap-1.5 items-center text-sm">
                        {showPerish && <div className={"w-2 h-2 rounded-full flex-shrink-0 "+pc.dot}/>}
                        <span className="flex-1 truncate">{it.name}
                          {isManual&&<span className="ml-1 text-xs text-amber-500">✎</span>}
                          {isBalanced&&!isManual&&<span className="ml-1 text-xs text-sky-500" title="Ajustado por la IA">⇄</span>}
                        </span>
                        <button onClick={()=>setItemGrams(it.key, Math.max(0, it.rawGrams - step))} className="w-6 h-6 rounded-md border border-slate-200 text-slate-500 hover:bg-slate-100 flex items-center justify-center flex-shrink-0 leading-none">−</button>
                        <span className="text-slate-500 text-xs w-14 text-center">{it.qty}</span>
                        <button onClick={()=>setItemGrams(it.key, it.rawGrams + step)} className="w-6 h-6 rounded-md border border-slate-200 text-slate-500 hover:bg-slate-100 flex items-center justify-center flex-shrink-0 leading-none">+</button>
                        <span className="tabular-nums text-right text-xs w-16">{clp(it.cost)}</span>
                        <button onClick={()=>removeItem(it.key)} className="p-1 rounded text-slate-400 hover:text-rose-500 hover:bg-rose-50 flex-shrink-0"><Trash2 size={13}/></button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}

            <div className="flex justify-between items-center mt-4 pt-3 border-t border-slate-200">
              <span className="font-medium">Total compra {SCOPE_LABEL[scope].toLowerCase()}</span><span className="text-lg font-semibold">{clp(scopedShopping.total)}</span>
            </div>
            <button onClick={()=>window.open(MARKET_URL[market],"_blank")} className="w-full mt-3 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition-colors">
              <Store size={15}/>Comprar en {MARKET_LABEL[market]} →
            </button>
            {scope==="mensual" ? (
              <div className="mt-3">
                <div className="flex justify-between text-xs text-slate-400 mb-1"><span>Presupuesto {clp(budget)}</span><span>{pct}%</span></div>
                <div className="h-2 rounded-full bg-slate-100 overflow-hidden"><div className={"h-full rounded-full "+(over?"bg-rose-500":"bg-emerald-500")} style={{width:pct+"%"}}/></div>
                <Slider label="Ajustar presupuesto" value={budget} min={150000} max={800000} step={10000} suffix="" onChange={setBudget}/>
              </div>
            ) : (
              <p className="text-xs text-slate-400 mt-3">Cantidades y precios ajustados a una compra {SCOPE_LABEL[scope].toLowerCase()}. Cambia a "Mensual" para el total y presupuesto completo.</p>
            )}
          </div>
        )}

        {/* ══ CALENDARIO ══ */}
        {view==="calendario" && (
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <div className="flex items-center justify-between mb-3">
              <button onClick={prevMonth} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500"><ChevronLeft size={18}/></button>
              <div className="font-semibold text-lg capitalize">{MONTHS[calMonth]} {calYear}</div>
              <button onClick={nextMonth} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500"><ChevronRight size={18}/></button>
            </div>
            <div className="flex flex-wrap gap-3 mb-3 text-xs text-slate-500">
              <span className="flex items-center gap-1"><ShoppingCart size={12} className="text-rose-500"/>Semanal</span>
              <span className="flex items-center gap-1"><ShoppingCart size={12} className="text-amber-500"/>Quincenal</span>
              <span className="flex items-center gap-1"><ShoppingCart size={12} className="text-emerald-600"/>Mensual</span>
              <span className="flex items-center gap-1"><div className="w-2.5 h-2.5 rounded-full bg-sky-500"/>Hoy</span>
            </div>
            <div className="grid grid-cols-7 gap-1 mb-1">{WD.map((d,i)=><div key={i} className="text-center text-xs text-slate-400">{d}</div>)}</div>
            <div className="grid grid-cols-7 gap-1">
              {Array.from({length:firstDow}).map((_,i)=><div key={"e"+i}/>)}
              {Array.from({length:daysInMonth}).map((_,i)=>{
                const dnum=i+1;
                const isToday = isCurrentMonth && dnum===todayNum;
                const isSel = dnum===selDate;
                const buyType = buyTypeForDay(dnum);
                const fuera = Object.keys(outLogs).some(k=>k.startsWith(`${planIdxFor(dnum)}-`)&&outLogs[k]);
                const pIdx = planIdxFor(dnum);
                const dMeals = plan.calendar[pIdx]?.meals||{};
                let dKcal=0; SLOT_ORDER.forEach(s=>{ if(!dMeals[s]||outLogs[`${pIdx}-${s}`]) return; Object.values(dMeals[s].personDishes).forEach(pd=>dKcal+=pd.kcal); });
                return (
                  <button key={dnum} onClick={()=>setSelDate(dnum)} style={{minHeight:"3.4rem"}}
                    className={"rounded-lg p-1 flex flex-col items-start justify-between text-left border transition-colors "+(isSel?"border-emerald-500 bg-emerald-50":isToday?"border-sky-300 bg-sky-50":"border-transparent bg-slate-50 hover:bg-slate-100")}>
                    <div className="flex items-center justify-between w-full">
                      <span className={"text-xs font-medium "+(isToday?"text-sky-600":"text-slate-700")}>{dnum}</span>
                      {buyType && <ShoppingCart size={11} className={PERISH_COLOR[buyType].text}/>}
                    </div>
                    <span className={"text-xs "+(fuera?"text-rose-400":"text-slate-400")}>{(dKcal/1000).toFixed(1)}k</span>
                  </button>
                );
              })}
            </div>

            {nextMealSlot && (
              <div className="mt-4 flex items-center gap-2 px-4 py-3 rounded-xl bg-sky-50 border border-sky-100">
                <Bell size={16} className="text-sky-600"/>
                <div className="text-sm text-sky-800">Próxima comida: <span className="font-medium">{SLOT_META[nextMealSlot].label}</span> a las <span className="font-medium">{SLOT_META[nextMealSlot].time}</span></div>
              </div>
            )}

            <div className="mt-5 pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="font-medium capitalize">{selDate} de {MONTHS[calMonth]}</div>
                  <div className="text-xs text-slate-400">{selDayKcal.toLocaleString("es-CL")} kcal planificadas{homeMode?" (hogar)":""}</div>
                </div>
                {buyTypeForDay(selDate) && <span className={"flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-slate-50 "+PERISH_COLOR[buyTypeForDay(selDate)].text}><ShoppingCart size={12}/>Día de compra {buyTypeForDay(selDate)}</span>}
              </div>

              <div className="space-y-3">
                {slotsToday.map(slot=>{
                  const slotData = selMeals[slot];
                  const isNext = slot===nextMealSlot;
                  const isOut = outLogs[`${selPlanIdx}-${slot}`];
                  return (
                    <div key={slot} className={"rounded-xl px-4 py-3 border "+(isNext?"bg-sky-50 border-sky-200":"bg-slate-50 border-transparent")}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-medium text-slate-500">{SLOT_META[slot].label}</span>
                          <span className="flex items-center gap-1 text-xs text-slate-400"><Clock size={11}/>{SLOT_META[slot].time}</span>
                          {isNext && <span className="text-xs px-1.5 py-0.5 rounded bg-sky-200 text-sky-700">próxima</span>}
                        </div>
                        <button onClick={()=>toggleOut(selPlanIdx,slot)} className={"flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg border transition-colors "+(isOut?"bg-rose-50 text-rose-600 border-rose-200":"bg-white text-slate-500 border-slate-200 hover:border-rose-200 hover:text-rose-500")}>
                          <Utensils size={11}/>{isOut?"✓ Salí":"Salí a comer"}
                        </button>
                      </div>
                      {isOut ? (
                        <div className="flex items-center gap-1.5 text-xs text-emerald-600 py-1"><Check size={12}/>Ingredientes descontados de tu lista · no botas comida</div>
                      ) : (
                        activeHousehold.filter(p=>slotData.personDishes[p.id]).map(p=>{
                          const avoid=new Set(); p.restr.forEach(r=>{const def=RESTR.find(x=>x.id===r);if(def)def.avoid.forEach(a=>avoid.add(a));});
                          const pd = slotData.personDishes[p.id];
                          const dish = pd.dish;
                          const eff = effIng(dish, dishEdits);
                          const baseK = ingKcal(eff)||1;
                          const mainIng = eff[0];
                          const gramsAmt = Math.round((mainIng[1]*pd.kcal)/baseK);
                          const mealKey = `${p.id}-${selPlanIdx}-${slot}`;
                          const isOpen = openMeal===mealKey;
                          const edited = !!dishEdits[dish.id];
                          return (
                            <div key={p.id} className="mt-2 p-2 rounded-lg bg-white border border-slate-100">
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <div className="flex items-center gap-1.5 mb-0.5">
                                    <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-semibold">{p.name.slice(0,1)}</div>
                                    <span className="text-xs font-medium text-slate-700">{p.name}</span>
                                  </div>
                                  <div className="text-sm font-medium text-slate-800">{dish.name}{edited&&<span className="ml-1 text-xs text-amber-500">✎</span>}</div>
                                  <div className="text-xs text-slate-400 mt-0.5">{pd.kcal} kcal · {gramsAmt}g {FOODS[mainIng[0]].name.toLowerCase()}</div>
                                </div>
                                <button onClick={()=>{setOpenMeal(isOpen?null:mealKey);setMealTab("receta");}} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 flex-shrink-0">{isOpen?<ChevronUp size={14}/>:<ChevronDown size={14}/>}</button>
                              </div>

                              {isOpen && (
                                <div className="mt-2 pt-2 border-t border-slate-100">
                                  <div className="flex gap-1 mb-2 bg-slate-50 rounded-lg p-1">
                                    {[["receta","Receta y macros"],["cambiar","Cambiar plato"]].map(([id,lb])=>(
                                      <button key={id} onClick={()=>setMealTab(id)} className={"flex-1 text-xs py-1.5 rounded-md font-medium transition-colors "+(mealTab===id?"bg-white text-slate-800 shadow-sm":"text-slate-500")}>{lb}</button>
                                    ))}
                                  </div>

                                  {mealTab==="receta" && (
                                    <div>
                                      <div className="text-xs text-slate-400 mb-2">Receta base (editable) · escala automática por persona</div>
                                      <div className="space-y-1">
                                        {eff.map(([f,g])=>(
                                          <div key={f} className="flex items-center gap-2 text-xs">
                                            <span className="flex-1 text-slate-700">{FOODS[f].name}</span>
                                            <input type="number" value={g} onChange={e=>setIngGrams(dish.id,f,e.target.value)} className="w-16 text-xs border border-slate-200 rounded-md px-2 py-1 text-right"/>
                                            <span className="text-slate-400 w-6">g</span>
                                            <span className="text-slate-400 w-28 text-right">{Math.round((FOODS[f].kcal/100)*g)} kcal · P{ingMac([[f,g]],"p")}/C{ingMac([[f,g]],"c")}/G{ingMac([[f,g]],"f")}</span>
                                          </div>
                                        ))}
                                      </div>
                                      <div className="flex justify-between items-center mt-2 pt-2 border-t border-slate-100 text-xs">
                                        <span className="font-medium text-slate-700">Total receta base</span>
                                        <span className="text-slate-600">{Math.round(ingKcal(eff))} kcal · P{ingMac(eff,"p")} · C{ingMac(eff,"c")} · G{ingMac(eff,"f")}</span>
                                      </div>
                                      {edited && <button onClick={()=>resetDish(dish.id)} className="mt-2 text-xs text-slate-400 hover:text-emerald-600 flex items-center gap-1"><RotateCcw size={11}/>Restaurar receta original</button>}
                                      <p className="text-xs text-slate-400 mt-2">Editar la receta la cambia en todo el plan y ajusta la lista de compra.</p>
                                    </div>
                                  )}

                                  {mealTab==="cambiar" && (
                                    <div>
                                      <div className="text-xs text-slate-400 mb-1.5">Cambiar plato para {p.name}:</div>
                                      <div className="space-y-1 max-h-40 overflow-y-auto">
                                        {DISHES.filter(d=>d.meal===pd.cfg.base && !dishConflicts(d,avoid)).map(d=>(
                                          <button key={d.id} onClick={()=>{setManual(p.id,selPlanIdx,slot,d.id);setOpenMeal(null);}} className={"w-full text-left text-xs px-3 py-2 rounded-lg border transition-colors "+(dish.id===d.id?"bg-emerald-50 border-emerald-200 text-emerald-700":"bg-white border-slate-100 hover:bg-slate-50 text-slate-700")}>{d.name}</button>
                                        ))}
                                      </div>
                                      {manualMeals[mealKey] && <button onClick={()=>{clearManual(p.id,selPlanIdx,slot);setOpenMeal(null);}} className="mt-2 text-xs text-slate-400 hover:text-rose-500 flex items-center gap-1"><RefreshCw size={11}/>Restaurar automático</button>}
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          );
                        })
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        <div className="text-center text-xs text-slate-300 mt-6">Nutrishop MVP v3.0 · restricciones por ingrediente · plan por IA · comprar en cadena · ajuste de lista al salir</div>
      </div>
    </div>
  );
}
