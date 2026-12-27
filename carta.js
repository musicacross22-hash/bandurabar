/* Carta de Bandura. La usan la página (index.html) y el panel (admin/). */

/* ---------- Conexión con Firebase (productos agotados) ----------
   Estos datos son públicos: lo que protege los cambios son las reglas y la contraseña.
   Si están vacíos, la carta se muestra completa y el panel avisa que falta conectarlo. */
const FIREBASE={apiKey:"AIzaSyDD97SVHW221u9YmXw8iMMi_59G2dQv544",databaseURL:"https://bandurabar-default-rtdb.firebaseio.com"};
const ADMIN_EMAIL="admin@bandurarestobar.cl";

/* ---------- Datos ----------
   I(nombreES, nombreEN | 0 = igual, descES, descEN, precio, opciones)
   precio: "14.500"  o  [[etiquetaES, etiquetaEN, "valor"], ...]
   opciones: {nuevo:true, q:[fraseES, fraseEN]}
   S(tituloES, tituloEN) = subtítulo dentro de una sección                 */
const I=(n,ne,d,de,p,o={})=>Object.assign({n,ne:ne||n,d,de,p},o);
const S=(n,ne)=>({sub:true,n,ne:ne||n});
const V=(...a)=>a; // variantes

/* ===== COCINA ===== */
const FOOD=[
{id:"frias",img:["img/entradas-frias.jpg"],es:"Entradas frías",en:"Cold starters",items:[
 I("Causa Limeña",0,"Masa a base de papa amarilla rellena con pollo y palta, saborizada con especias peruanas.","Yellow potato terrine filled with chicken and avocado, seasoned with Peruvian spices.","9.900"),
 I("Causa de Camarones y Jaibas","Shrimp & Crab Causa","Masa a base de papa amarilla rellena con camarones y pulpa de jaiba, saborizada con especias peruanas.","Yellow potato terrine filled with shrimp and crab meat, seasoned with Peruvian spices.","14.500"),
 I("Pulpo al Olivo","Octopus in Olive Sauce","Láminas de pulpo aliñadas con limón, orégano y sal, bañadas con salsa de aceituna.","Sliced octopus dressed with lime, oregano and salt, topped with olive sauce.","14.500"),
 I("Ensalada Mixta","Mixed Salad","Lechuga, tomate, palta y palmito.","Lettuce, tomato, avocado and hearts of palm.","6.000"),
 I("Ensalada del Chef","Chef's Salad","Lechuga, tomate, palta, palmito, jamón, queso, aceituna y alcachofa.","Lettuce, tomato, avocado, hearts of palm, ham, cheese, olives and artichoke.","8.500")
]},
{id:"calientes",es:"Entradas calientes",en:"Hot starters",items:[
 I("Camarones al Panko","Panko Shrimp","Camarones apanados con huevo y harina, fritos y aliñados con especias peruanas, con salsa tártara.","Breaded shrimp, fried and seasoned with Peruvian spices, served with tartar sauce.","14.500"),
 I("Chicharrón de Pollo","Chicken Chicharrón","Finos trozos de pollo apanados con huevo y harina, fritos, acompañados de yuca y salsa tártara.","Fine strips of breaded chicken, fried, served with cassava and tartar sauce.","10.900"),
 I("Chicharrón de Pescado","Fish Chicharrón","Finos trozos de pescado apanados con huevo y harina, fritos, acompañados de yuca y salsa tártara.","Fine pieces of breaded fish, fried, served with cassava and tartar sauce.","12.000"),
 I("Chicharrón de Calamar","Squid Chicharrón","Aros de calamar apanados con huevo y harina, fritos, acompañados de yuca y salsa tártara.","Breaded squid rings, fried, served with cassava and tartar sauce.","11.500"),
 I("Camarones Bandura",0,"Camarones enrollados con pollo, fritos, bañados en salsa agridulce, con yucas fritas.","Shrimp rolled with chicken, fried, in sweet and sour sauce, with fried cassava.","13.500")
]},
{id:"ceviches",es:"Ceviches y tiraditos",en:"Ceviches & tiraditos",items:[
 I("Ceviche Mixto","Mixed Ceviche","Pescado, láminas de pulpo, camarones, machas y calamar, aliñados con limón peruano, leche de tigre y especias peruanas.","Fish, sliced octopus, shrimp, clams and squid, dressed with Peruvian lime, leche de tigre and Peruvian spices.","15.500"),
 I("Ceviche Bandura",0,"Pescado, láminas de pulpo, calamar, camarones, machas, ostiones y pinzas de jaiba, aliñados con limón peruano, salsa de rocoto y leche de tigre, con choclo, camote y el secreto del chef.","Fish, sliced octopus, squid, shrimp, clams, scallops and crab claws, dressed with Peruvian lime, rocoto sauce and leche de tigre, with corn, sweet potato and the chef's secret.","18.500",{img:"img/ceviche-bandura.jpg"}),
 I("Ceviche de Palteado","Avocado Ceviche","Cubos de salmón, palta y camarones, aliñados con limón peruano y especias peruanas.","Cubes of salmon, avocado and shrimp, dressed with Peruvian lime and Peruvian spices.","16.000",{img:"img/ceviche-palteado.jpg"}),
 I("Ceviche de Reineta","Reineta Ceviche","Trozos de reineta aliñados con limón peruano, leche de tigre, cebolla y especias peruanas.","Pieces of reineta (Pacific pomfret) dressed with Peruvian lime, leche de tigre, onion and Peruvian spices.","13.500"),
 I("Ceviche de Corvina","Sea Bass Ceviche","Cubos de corvina aliñados con limón peruano y especias peruanas.","Cubes of sea bass dressed with Peruvian lime and Peruvian spices.","14.500"),
 I("Tiradito Criollo",0,"Láminas de pescado aliñadas con limón peruano, crema de ají amarillo y leche de tigre, sazonado por chef peruano.","Thin slices of fish dressed with Peruvian lime, yellow chili cream and leche de tigre, seasoned by a Peruvian chef.","14.500"),
 I("Tiradito Natural",0,"Láminas de pescado sazonadas con limón peruano, leche de tigre y especias peruanas.","Thin slices of fish seasoned with Peruvian lime, leche de tigre and Peruvian spices.","13.500"),
 I("Leche de Tigre",0,"Delicioso concentrado de pescado y mariscos con limón peruano, especias, secretos del chef y un toque de picante. El alma del ceviche.","A delicious concentrate of fish and seafood with Peruvian lime, spices, the chef's secrets and a hint of heat. The soul of ceviche.","8.500")
]},
{id:"compartir",es:"Para compartir",en:"To share",items:[
 I("Tabla Bandura",0,"Pulpo al olivo, ceviche de pescado, ceviche mixto, ceviche de marisco con mostaza y coctel camarones.","Octopus in olive sauce, fish ceviche, mixed ceviche, seafood ceviche with mustard and shrimp cocktail.","31.990"),
 I("Piqueo del Chef","Chef's Sampler","Brochetas de pescado, pollo, vacuno, chicharrón mixto, ají de gallina, lomito saltado.","Fish, chicken and beef skewers, mixed chicharrón, ají de gallina and sautéed beef.","31.990"),
 I("Pichanga Bandura",0,"Papas fritas, carne de vacuno, pollo, jamón, queso, palta y tomate.","French fries, beef, chicken, ham, cheese, avocado and tomato.","24.990"),
 I("Dúo Mixto","Mixed Duo","Ceviche palteado y chicharrón mixto con yuca frita y choclo peruano.","Avocado ceviche and mixed chicharrón with fried cassava and Peruvian corn.","24.900"),
 I("Pachamanca Marina","Seafood Pachamanca","Brochetas de camarón, trozos de corvina, reineta y salmón, láminas de pulpo, calamares, camarones y ostiones bañados en salsa de huacatay, con yuca frita y salsa criolla.","Shrimp skewers, pieces of sea bass, reineta and salmon, sliced octopus, squid, shrimp and scallops in huacatay sauce, with fried cassava and salsa criolla.","31.990"),
 I("Pulpo a la Parrilla","Grilled Octopus","300 g de pulpo aliñado con especias peruanas, con papas salteadas y verduras.","300 g of octopus seasoned with Peruvian spices, with sautéed potatoes and vegetables.","24.900",{nuevo:true}),
 I("Chicharrones Bandura (3 personas)","Bandura Chicharrones (serves 3)","Chicharrón mixto de pescado, calamar, camarones y pulpo, con yuca frita y salsa criolla peruana de cebolla, tomate y choclo condimentados con especias peruanas.","Mixed chicharrón of fish, squid, shrimp and octopus, with fried cassava and Peruvian salsa criolla of onion, tomato and corn seasoned with Peruvian spices.","35.990")
]},
{id:"nuevo",es:"Lo nuevo de Bandura",en:"New at Bandura",items:[
 I("Filete Bandura",0,"Filete relleno de pulpa de jaiba y camarones, sobre un puré de papa bañado en salsa huancaína.","Beef tenderloin stuffed with crab meat and shrimp, over mashed potatoes, in huancaína sauce.","18.900",{nuevo:true}),
 I("Pollo Bandura",0,"Pollo envuelto con tocino y relleno con champiñón, pimento y queso crema acompañado de quinoto, bañado en salsa de perejil.","Bacon-wrapped chicken stuffed with mushroom, bell pepper and cream cheese, served with quinotto, in parsley sauce.","15.990",{nuevo:true})
]},
{id:"fuentes",es:"Fuentes Bandura",en:"Bandura platters",note:["Todas con crocantes papas fritas y salsa a elección: huancaína, bechamel o macho.","All served over crispy fries with your choice of sauce: huancaína, béchamel or macho."],items:[
 I("Fuente El Self",0,"Papas fritas con saltado de pollo, carne y champiñones.","Fries with sautéed chicken, beef and mushrooms.","19.500",{q:["La totalidad de tu experiencia en una sola fuente de sabor y equilibrio.","Your whole experience in a single platter of flavor and balance."]}),
 I("Fuente Condicionada",0,"Papas fritas con pollo y champiñones salteados.","Fries with sautéed chicken and mushrooms.","16.000",{q:["Te vuelve adicto en el primer bocado.","Addictive from the very first bite."]}),
 I("Fuente Complejo Edipo",0,"Papas fritas con carne y champiñones salteados.","Fries with sautéed beef and mushrooms.","17.000",{q:["La favorita de todos, aunque no lo admitan.","Everyone's favorite, even if they won't admit it."]}),
 I("Fuente Dopamina",0,"Papas fritas con carne, champiñones, pollo y camarones salteados.","Fries with sautéed beef, mushrooms, chicken and shrimp.","22.500",{q:["Literalmente felicidad en cada bocado.","Literally happiness in every bite."]})
]},
{id:"burgers",es:"Hamburguesas",en:"Burgers",note:["Hamburguesa casera en pan brioche, acompañada de papas fritas. Agregados: hamburguesa extra $2.500 · palta o champiñón $1.500 · lechuga o tomate $700.","Homemade patty on a brioche bun, served with fries. Extras: extra patty $2.500 · avocado or mushroom $1.500 · lettuce or tomato $700."],items:[
 I("Burger Royal",0,"Tomate, pepinillo, lechuga, tocino y huevo frito.","Tomato, pickle, lettuce, bacon and fried egg.","8.500",{q:["El equilibrio perfecto entre cuerpo, mente y placer supremo.","The perfect balance of body, mind and supreme pleasure."]}),
 I("Burger Bandura",0,"Palta, queso cheddar o gouda, pepinillo, tocino y lechuga.","Avocado, cheddar or gouda cheese, pickle, bacon and lettuce.","9.000",{q:["El sabor del aprendizaje por observación. Cada bocado refuerza tu autoeficacia.","The taste of observational learning. Every bite strengthens your self-efficacy."]}),
 I("Burger Freud",0,"Lechuga, tomate y queso cheddar o gouda.","Lettuce, tomato and cheddar or gouda cheese.","8.000",{q:["Placer, deseo y puro instinto en cada capa de sabor.","Pleasure, desire and pure instinct in every layer of flavor."]}),
 I("Burger Maslow",0,"Champiñones, cebolla caramelizada, tocino, lechuga y queso cheddar o gouda.","Mushrooms, caramelized onion, bacon, lettuce and cheddar or gouda cheese.","9.500",{q:["Satisfacción garantizada: del hambre a la autorrealización.","Guaranteed satisfaction: from hunger to self-actualization."]})
]},
{id:"tipicos",es:"Platos típicos peruanos",en:"Peruvian classics",items:[
 I("Ají de Gallina",0,"Pechuga de ave deshilachada en fina salsa especial de ají amarillo, crema de leche y pecanas, con arroz blanco.","Shredded chicken breast in a fine special yellow chili sauce with cream and pecans, served with white rice.","14.500"),
 I("Chaufa de Carne","Beef Chaufa","Trozos de carne salteados con salsa de soya, arroz frito, aceite de sésamo y cebollín.","Pieces of beef sautéed with soy sauce, fried rice, sesame oil and scallions.","14.900"),
 I("Chaufa de Pollo","Chicken Chaufa","Trozos de pollo salteados en salsa de soya y ostras, mezclados con arroz frito, aceite de sésamo y especias peruanas.","Pieces of chicken sautéed in soy and oyster sauce, mixed with fried rice, sesame oil and Peruvian spices.","11.900"),
 I("Chaufa Tres Sabores","Three-Flavor Chaufa","Trozos de carne, pollo y camarones salteados con salsa de soya y de ostras, mezclados con arroz frito, aceite de sésamo y especias peruanas.","Beef, chicken and shrimp sautéed in soy and oyster sauce, mixed with fried rice, sesame oil and Peruvian spices.","15.900",{nuevo:true}),
 I("Filete a lo Macho","Filete a lo Macho (beef with seafood)","Filete de vacuno a la plancha coronado con mariscos salteados en vino blanco y salsa de coral. Acompañamiento a elección.","Grilled beef tenderloin topped with seafood sautéed in white wine and coral sauce. Choice of side.","18.000"),
 I("Lomo Saltado","Lomo Saltado (Peruvian beef stir-fry)","Trozos de filete de vacuno salteados con cebolla, tomate, salsa de soya y especias peruanas, con arroz blanco y papas fritas.","Pieces of beef tenderloin stir-fried with onion, tomato, soy sauce and Peruvian spices, served with white rice and fries.","17.000",{img:"img/lomo-saltado.jpg"}),
 I("Arroz con Mariscos","Seafood Rice","Salteado de mariscos en vino blanco, salsa macho y especias peruanas, mezclado con arroz cremoso al estilo peruano.","Seafood sautéed in white wine, macho sauce and Peruvian spices, mixed with creamy Peruvian-style rice.","16.000")
]},
{id:"aves",es:"Aves",en:"Poultry",note:["Con acompañamiento a elección (ver Agregados).","With your choice of side (see Sides)."],items:[
 I("Pollo en Salsa de Champiñones","Chicken in Mushroom Sauce","Filete de pollo a la plancha bañado en salsa bechamel con champiñones, aromatizado con vino blanco.","Grilled chicken fillet in béchamel sauce with mushrooms, scented with white wine.","14.500"),
 I("Gordonblue de Pollo","Chicken Cordon Bleu","Pollo relleno con jamón y queso, apanado en harina, huevo y panko, frito y bañado con salsa bechamel.","Chicken stuffed with ham and cheese, breaded in flour, egg and panko, fried and topped with béchamel sauce.","14.000"),
 I("Pollo a la Plancha","Grilled Chicken","Pollo a la plancha.","Grilled chicken.","11.000"),
 I("Pollo en Salsa Se Teriyaki","Chicken Teriyaki","Pollo saltado con verduras en salsa teriyaki.","Chicken sautéed with vegetables in teriyaki sauce.","14.500",{img:"img/pollo-teriyaki.jpg"}),
 I("Pollo del Chef","Chef's Chicken","Pollo relleno de queso a la plancha, bañado en salsa huancaína con camarones.","Grilled cheese-stuffed chicken in huancaína sauce with shrimp.","14.500")
]},
{id:"carnes",img:["img/carnes.jpg"],es:"Carnes",en:"Beef",items:[
 I("Filete a la Plancha","Grilled Tenderloin","Filete a la plancha con acompañamiento a elección.","Grilled beef tenderloin with your choice of side.","14.500"),
 I("Filete Mar y Tierra","Surf & Turf Tenderloin","Filete de vacuno a la plancha coronado con camarones ecuatorianos, flameado con pisco en salsa de ají amarillo y estragón.","Grilled beef tenderloin topped with Ecuadorian shrimp, flambéed with pisco in yellow chili and tarragon sauce.","17.500"),
 I("Filete Ritual",0,"Filete a la plancha en salsa pesto con alcachofas y champiñones, acompañado de ñoquis.","Grilled tenderloin in pesto sauce with artichokes and mushrooms, served with gnocchi.","16.900"),
 I("Filete Genovés","Genovese Tenderloin","Filete de vacuno a la plancha montado sobre risotto, bañado con salsa al pesto y camarones.","Grilled beef tenderloin over risotto with pesto sauce and shrimp.","17.500"),
 I("Filete Mignone",0,"Filete de vacuno a la plancha bañado en salsa demi-glace con champiñones y vino tinto.","Grilled beef tenderloin in demi-glace sauce with mushrooms and red wine.","15.500"),
 I("Filete de Fantasía","Fantasy Tenderloin","Filete a la plancha con ostiones y camarones en salsa de queso azul.","Grilled tenderloin with scallops and shrimp in blue cheese sauce.","17.500"),
 I("Delirio de un Loco","Delirio de un Loco (with Chilean abalone)","Filete a la plancha bañado en salsa huacatay con locos (abulón chileno).","Grilled tenderloin in huacatay sauce with locos (Chilean abalone).","16.500"),
 I("Filete a la Mostaza","Mustard Tenderloin","Filete a la plancha bañado en salsa de mostaza, miel de abeja, vino blanco y sazón peruana, con papas fritas.","Grilled tenderloin in a sauce of mustard, honey, white wine and Peruvian seasoning, with fries.","15.500"),
 I("Bistec a lo Pobre","Bistec a lo Pobre (steak with egg and fries)","Bistec con papas fritas, huevo frito y cebolla caramelizada.","Steak with fries, fried egg and caramelized onion.","14.900"),
 I("Filete del Chef","Chef's Tenderloin","Filete de vacuno a la plancha con marisco salteado, flameado en vino blanco con salsa huacatay. Acompañamiento a elección.","Grilled beef tenderloin with sautéed seafood, flambéed in white wine with huacatay sauce. Choice of side.","18.000"),
 I("Lomo Strogonoff",0,"Trozos de filete salteados en vino tinto con salsa demi-glace y champiñones, con risotto.","Pieces of tenderloin sautéed in red wine with demi-glace sauce and mushrooms, served with risotto.","15.900",{nuevo:true})
]},
{id:"pescados",es:"Pescados",en:"Fish",items:[
 I("Reineta a la Plancha","Grilled Reineta","Reineta a la plancha.","Grilled reineta (Pacific pomfret).","13.000"),
 I("Merluza a la Plancha","Grilled Hake","Merluza a la plancha.","Grilled hake.","13.000"),
 I("Corvina a la Plancha","Grilled Sea Bass","Corvina a la plancha.","Grilled sea bass.","14.000"),
 I("Salmón a la Plancha","Grilled Salmon","Salmón a la plancha.","Grilled salmon.","15.000"),
 I("Salmón a la Mantequilla Negra","Salmon in Black Butter","Salmón a la plancha cubierto de salsa de mantequilla negra con alcaparras.","Grilled salmon covered in black butter sauce with capers.","16.000"),
 I("Reineta Pacífico","Pacific Reineta","Reineta a la plancha con camarones bañados en salsa de coral y especias peruanas.","Grilled reineta with shrimp in coral sauce and Peruvian spices.","15.000"),
 I("Reineta a lo Macho",0,"Reineta a la plancha con camarones salteados en vino blanco, salsa de coral y especias peruanas.","Grilled reineta with shrimp sautéed in white wine, coral sauce and Peruvian spices.","16.000"),
 I("Corvina a lo Macho",0,"Corvina a la plancha con camarones salteados en vino blanco, salsa de coral y especias peruanas.","Grilled sea bass with shrimp sautéed in white wine, coral sauce and Peruvian spices.","17.000"),
 I("Salmón a lo Macho",0,"Salmón a la plancha con camarones salteados en vino blanco, salsa de coral y especias peruanas.","Grilled salmon with shrimp sautéed in white wine, coral sauce and Peruvian spices.","17.500"),
 I("Salmón Risotado","Salmon over Risotto","Salmón a la plancha sobre risotto con camarones flameados en vino blanco, salsa bechamel y champiñones.","Grilled salmon over risotto with shrimp flambéed in white wine, béchamel sauce and mushrooms.","17.000"),
 I("Salmón Centorial",0,"Salmón a la plancha bañado en salsa huancaína con camarones y centolla.","Grilled salmon in huancaína sauce with shrimp and king crab.","17.500"),
 I("Salmón del Chef","Chef's Salmon","Salmón a la plancha bañado en salsa de la casa con camarones y pulpo.","Grilled salmon in the house sauce with shrimp and octopus.","16.900"),
 I("Risotto de Camarones","Shrimp Risotto","Risotto con azafrán cubierto con fina salsa de camarones, champiñones y vino blanco.","Saffron risotto covered in a fine shrimp sauce with mushrooms and white wine.","16.500")
]},
{id:"pastas",img:["img/pastas.jpg"],es:"Pastas",en:"Pasta",items:[
 I("Fetuccini Andino","Andean Fettuccine","Fetuccini en salsa huancaína con lomo saltado.","Fettuccine in huancaína sauce with lomo saltado.","16.900"),
 I("Fetuccini Saltado de Vacuno","Beef Stir-Fry Fettuccine","Trozos de filete de vacuno salteados con cebolla, tomate y pimiento, con un toque de soya y especias orientales.","Pieces of beef tenderloin sautéed with onion, tomato and bell pepper, with a touch of soy and oriental spices.","16.500"),
 I("Fetuccini Tres Sabores","Three-Flavor Fettuccine","Salteado de carne, pollo y camarones en salsa de soya, tomate, cebolla y especias peruanas.","Beef, chicken and shrimp sautéed in soy sauce, tomato, onion and Peruvian spices.","17.500"),
 I("Timbal de Mariscos","Seafood Timbale","Fetuccini con salsa de coral, láminas de pulpo, machas, camarones y calamar.","Fettuccine with coral sauce, sliced octopus, clams, shrimp and squid.","17.500")
]},
{id:"sopas",img:["img/sopa-1.jpg","img/sopa-2.jpg"],es:"Sopas",en:"Soups",items:[
 I("Parihuela",0,"Mixtura de mariscos y pescado en salsa de coral y fondo de pescado.","A mix of seafood and fish in coral sauce and fish stock.","16.500"),
 I("Chupe Peruano","Peruvian Chupe","Camarones en salsa de coral con fondo de pescado, arroz y huevo escalfado.","Shrimp in coral sauce with fish stock, rice and poached egg.","15.500"),
 I("Caldillo de Congrio","Conger Eel Soup","Salsa de coral con camarones, yuca y congrio aromatizado con vino blanco.","Coral sauce with shrimp, cassava and conger eel scented with white wine.","14.500"),
 I("Sudado de Pescado","Fish Sudado","Salsa de camarones con cebolla, ostiones, camarones flameados en vino blanco, pescado y especias peruanas.","Shrimp sauce with onion, scallops, shrimp flambéed in white wine, fish and Peruvian spices.","15.500"),
 I("Dieta de Pollo","Chicken Broth","Pechuga de pollo con fideos cabello de ángel y verduras.","Chicken breast with angel hair noodles and vegetables.","12.000")
]},
{id:"agregados",es:"Agregados",en:"Sides",items:[
 I("Arroz","Rice","","","2.500"),
 I("Puré","Mashed potatoes","","","2.500"),
 I("Papas fritas","French fries","","","3.500"),
 I("Verduras salteadas","Sautéed vegetables","","","3.500")
]},
{id:"criollo",es:"Menú Criollo Bandura",en:"Bandura Chilean Menu",items:[
 S("Parrilladas Bandura","Bandura Grill Platters"),
 I("Parrilladas Bandura","Bandura Grill Platter","Lomo de vacuno, pechuga de pollo, chuleta de cerdo, chunchules, papas cocidas, longaniza y prieta, con sopaipillas y pebre.","Beef loin, chicken breast, pork chop, chunchules (tripe), boiled potatoes, longaniza sausage and blood sausage, with sopaipillas and pebre.",[["Para 2 personas","For 2 people","38.000"],["Para 3 personas","For 3 people","58.000"]],{bare:true}),
 S("Masas Bandura","Bandura Pastries"),
 I("Empanada de Pino","Beef Empanada (pino)","Empanada frita.","Fried empanada.",[["6 unidades","6 pieces","8.000"],["Unidad","Each","1.800"]]),
 I("Empanadas de Queso","Cheese Empanada","Empanada frita.","Fried empanada.",[["6 unidades","6 pieces","7.500"],["Unidad","Each","1.600"]]),
 I("Sopaipillas",0,"","",[["6 unidades","6 pieces","5.000"],["Unidad","Each","1.200"]],{nuevo:true}),
 S("Parrillada Marina","Seafood Grill Platter"),
 I("Parrillada Marina","Seafood Grill Platter","Brochetas de pescado de temporada, pulpo y saltado de mariscos (machas, calamar y camarones), ostiones parmesanos sobre una rica base de papas doradas. Incluye salsa de la casa.","Skewers of seasonal fish, octopus and sautéed seafood (clams, squid and shrimp), parmesan scallops over a base of golden potatoes. House sauce included.",[["Para 2 personas","For 2 people","35.000"],["Para 3 personas","For 3 people","48.000"]],{bare:true})
]},
{id:"ninos",es:"Menú niños",en:"Kids' menu",items:[
 I("Pollo a la plancha con papas fritas","Grilled chicken with fries","","","8.000"),
 I("Bistec Junior con papas fritas","Junior steak with fries","","","10.500"),
 I("Salchipapas",0,"","","6.500"),
 I("Porción de papas fritas","Portion of fries","","","5.900")
]},
{id:"postres",es:"Postres",en:"Desserts",items:[
 I("Suspiro Limeño",0,"Postre peruano tradicional de textura suave y sabor envolvente, preparado con leche evaporada, yemas de huevo y leche condensada. Se finaliza con un delicado merengue bañado en almíbar con un sutil toque de vino de Oporto.","Traditional Peruvian dessert with a soft texture and rich flavor, made with evaporated milk, egg yolks and condensed milk. Finished with a delicate meringue in syrup and a subtle touch of port wine.","3.900"),
 I("Leche Asada","Baked Milk Custard","Clásico postre peruano de textura suave y cremosa, preparado con leche fresca, huevos y un toque de leche condensada. Una delicia dorada al horno que evoca tradición y dulzura en cada bocado.","Classic Peruvian dessert with a soft, creamy texture, made with fresh milk, eggs and a touch of condensed milk. A golden oven-baked delight that evokes tradition and sweetness in every bite.","3.900"),
 I("Cheesecake","Passion Fruit Cheesecake","Base crocante de masa fina, rellena con una sedosa crema de maracuyá y queso crema, coronada con una delicada salsa de maracuyá. Fresco, equilibrado y lleno de carácter tropical.","Crisp thin pastry base filled with a silky passion fruit and cream cheese filling, topped with a delicate passion fruit sauce. Fresh, balanced and full of tropical character.","3.900"),
 I("Tiramisú",0,"Clásico postre italiano preparado con suave queso mascarpone, crema de leche batida, yemas de huevo y un toque de cacao y chocolate rallado. Una mezcla irresistible de textura cremosa y sabor delicado.","Classic Italian dessert made with soft mascarpone cheese, whipped cream, egg yolks and a touch of cocoa and grated chocolate. An irresistible blend of creamy texture and delicate flavor.","4.500"),
 I("Crème Brûlée",0,"","","4.000")
]}
];

/* ===== BAR ===== */
const BAR=[
{id:"jugos",es:"Jugos y limonadas",en:"Juices & lemonades",items:[
 I("Jugos Natural","Fresh Juice","Frambuesa, maracuyá, frutilla, piña o mango.","Raspberry, passion fruit, strawberry, pineapple or mango.","3.500"),
 S("Jugos Bandura","Bandura juices"),
 I("Pasión Fresca","Pasión Fresca Juice","Mango o maracuyá, piña y menta.","Mango or passion fruit, pineapple and mint.","4.200"),
 I("Aroma Dulce","Aroma Dulce Juice","Manzana roja, canela y naranja.","Red apple, cinnamon and orange.","4.200"),
 I("Detox","Detox Juice","Pepino, albahaca, jengibre y apio.","Cucumber, basil, ginger and celery.","4.200"),
 S("Limonadas","Lemonades"),
 I("Limonada Tradicional","Classic Lemonade","Limón, goma y agua.","Lemon, syrup and water.","3.900"),
 I("Limonada Menta","Mint Lemonade","Limón, menta, agua y goma.","Lemon, mint, water and syrup.","3.900"),
 I("Limonada Menta-Jengibre","Mint & Ginger Lemonade","Limón, menta, jengibre, agua y goma.","Lemon, mint, ginger, water and syrup.","4.200"),
 I("Limonada Sabores","Flavored Lemonade","Limón y menta con sabor a elección.","Lemon and mint with your choice of flavor.","4.500")
]},
{id:"autor",es:"Coctelería Bandura",en:"Bandura signature cocktails",items:[
 I("Frescor Neural",0,"Gin, reducción de pepino-jengibre, mix limón-mandarina y un fill de agua tónica.","Gin, cucumber-ginger reduction, lemon-mandarin mix topped with tonic water.","8.200"),
 I("Honney Freud","Honey Freud","Whisky de miel, Havana Especial, jugo de naranja, jugo de limón y syrup simple.","Honey whisky, Havana Especial rum, orange juice, lemon juice and simple syrup.","7.500",{nuevo:true}),
 I("Berry Bandura",0,"Baileys, Chambord, pulpa de frambuesa y syrup simple.","Baileys, Chambord, raspberry pulp and simple syrup.","7.500",{nuevo:true}),
 I("Apple Jung",0,"Bacardí manzana, St-Germain, triple sec, jugo de limón y syrup simple.","Bacardí apple, St-Germain, triple sec, lemon juice and simple syrup.","8.000",{nuevo:true}),
 I("Espresso Skinner",0,"Vodka, licor de menta, licor de café y syrup simple.","Vodka, mint liqueur, coffee liqueur and simple syrup.","7.000",{nuevo:true}),
 I("Camino Nonguén",0,"Vodka, limón, goma, ginger beer y mix de cítricos.","Vodka, lemon, syrup, ginger beer and citrus mix.","7.900"),
 I("Pear Maslow",0,"Vodka de pera, sirope de pepino, reducción de jengibre, jugo de limón y soda.","Pear vodka, cucumber syrup, ginger reduction, lemon juice and soda.","7.000",{nuevo:true}),
 I("Ginbeer Rogers",0,"Gin, jugo de limón, syrup simple y cerveza a elección.","Gin, lemon juice, simple syrup and beer of your choice.","7.500",{nuevo:true})
]},
{id:"pecera",es:"Pecera Bandura (4 Ltrs)",en:"Bandura fishbowl (4 L)",note:["Spritz en pecera de 4 litros, ideal para compartir.","Spritz served in a 4-liter fishbowl, perfect for sharing."],items:[
 I("Aperol","Aperol Fishbowl","","","36.900"),
 I("Ramazzotti","Ramazzotti Fishbowl","","","39.900"),
 I("Tropical Gin","Tropical Gin Fishbowl","","","45.900")
]},
{id:"mojitos",es:"Mojitos",en:"Mojitos",items:[
 I("Mojito Tradicional","Classic Mojito","","","6.000"),
 I("Mojito Sabores","Flavored Mojito","","","6.700"),
 I("Mojito Espumante","Sparkling Mojito","","","6.700"),
 I("Mojito Aperol / Ramazzotti",0,"","","7.000"),
 I("Mojito Vodka Tradicional o Sabores","Vodka Mojito","","Classic or flavored.","6.500"),
 I("Mojito Jäger",0,"Con Jägermeister.","With Jägermeister.","7.200"),
 I("Mojito Beer",0,"","","7.000")
]},
{id:"tragos",es:"Daiquiris, margaritas y más",en:"Daiquiris, margaritas & more",items:[
 I("Daiquiri Tradicional o Sabores","Daiquiri","Borde a elección: sal o azúcar rubia.","Classic or flavored. Rim of your choice: salt or brown sugar.","6.500"),
 I("Margaritas Tradicional","Classic Margarita","","","6.200"),
 I("Margaritas Sabores","Flavored Margarita","","","6.500"),
 I("Coladas Sabores","Coladas","Piña, frambuesa, mango o maracuyá.","Pineapple, raspberry, mango or passion fruit.","6.500"),
 I("Moscow Mule Tradicional","Moscow Mule","","","6.800"),
 I("London Mule",0,"","","6.800")
]},
{id:"spritz",es:"Spritz y Tropical Gin",en:"Spritz & Tropical Gin",items:[
 I("Aperol Spritz",0,"","","6.900"),
 I("Campari Spritz",0,"","","6.900"),
 I("Ramazzotti Spritz",0,"","","6.900"),
 I("Ramazzotti Violetto Spritz",0,"","","6.900"),
 I("Saint Germain Spritz",0,"","","7.500"),
 I("Gin Bombay + Redbull Sabores","Bombay Gin + Red Bull","Red Bull de sabores.","Bombay gin + flavored Red Bull.","7.000"),
 I("Red Bull (250 ml)",0,"Original, Red, Yellow o Purple.","Original, Red, Yellow or Purple.","3.000")
]},
{id:"sours",es:"Sours",en:"Sours",items:[
 I("Tradicional","Classic Pisco Sour","","",V(["Normal","Regular","6.000"],["Catedral","Catedral (large)","8.900"])),
 I("Sour Peruano","Peruvian Sour","","",V(["Normal","Regular","6.500"],["Catedral","Catedral (large)","9.500"])),
 I("Sour Sabores (Pulpa a Elección)","Flavored Sour","","Fruit pulp of your choice.","6.500"),
 I("Sour Menta","Mint Sour","","","6.500"),
 I("Sour Jengibre","Ginger Sour","","","6.500"),
 I("Whisky Sour",0,"","","6.800"),
 I("Amaretto Sour",0,"","","6.800")
]},
{id:"clasicos",es:"Coctelería clásica",en:"Classic cocktails",items:[
 I("Ruso Blanco","White Russian","","","6.800"),
 I("Ruso Negro","Black Russian","","","6.500"),
 I("Old Fashioned",0,"","","6.500"),
 I("Negroni",0,"","","6.500"),
 I("Mai Tai",0,"","","6.500"),
 I("Americano",0,"","","6.500"),
 I("Clavo Oxidado","Rusty Nail","","","6.500"),
 I("Orgasmo",0,"","","6.500"),
 I("Kir Royal",0,"","","6.200"),
 I("Cosmopolitan",0,"","","6.500"),
 I("Long Island Ice Tea","Long Island Iced Tea","","","6.500"),
 I("Tequila Sunrise",0,"","","6.200"),
 I("Tom Collins",0,"","","6.500"),
 I("Bramble",0,"","","6.500"),
 I("Paloma",0,"","","6.500"),
 I("Godfather",0,"","","7.500"),
 I("Dry Martini",0,"","","6.000")
]},
{id:"mocktails",es:"Mocktails",en:"Mocktails",note:["Tragos sin alcohol.","Alcohol-free drinks."],items:[
 I("Cognición Cacao",0,"Leche, cacao amargo, syrup de vainilla y galleta de mantequilla.","Milk, dark cocoa, vanilla syrup and butter cookie.","5.500"),
 I("Inconscienté",0,"Reducción de té negro, mix limón-mandarina y fill de agua tónica.","Black tea reduction, lemon-mandarin mix topped with tonic water.","5.500")
]},
{id:"cervezas",es:"Cervezas",en:"Beers",items:[
 S("Botella","Bottled"),
 I("Stella Artois",0,"","","4.200"),
 I("Budweiser",0,"","","4.200"),
 I("Corona",0,"","","4.200"),
 I("Cusqueña",0,"","","4.000"),
 I("Heineken",0,"","","4.200"),
 I("Austral Calafate",0,"","","4.900"),
 I("Kunstmann Torobayo",0,"","","4.900"),
 I("Sin alcohol","Alcohol-free","Heineken o Kunstmann.","Heineken or Kunstmann.","4.500"),
 S("Cerveza Arte","Arte craft beer"),
 I("Red Ale",0,"","","6.500"),
 I("Calafate",0,"","","6.500"),
 S("Shop","Draft"),
 I("Stella Artois","Stella Artois Draft","","","5.900"),
 I("Corona","Corona Draft","","","5.900"),
 I("Base Michelada / Chelada","Michelada / Chelada mix","","","1.200")
]},
{id:"destilados",porVariante:true,es:"Destilados",en:"Spirits",items:[
 S("Ron","Rum"),
 I("Ron Diplomático","Diplomático Rum","","","7.200"),
 I("Ron Habanna","Havana Club Rum","","",V(["Especial","Especial","6.000"],["Reserva","Reserva","6.500"],["7 años","7 years","7.500"])),
 I("Ron Bacardí Blanco","Bacardí White Rum","","","5.500"),
 I("Ron Kraken","Kraken Rum","","","6.500"),
 S("Vodka"),
 I("Vodka Stolichnaya",0,"","","5.900"),
 I("Vodka Absolut",0,"Variedades.","Assorted flavors.","6.900"),
 S("Whisky"),
 I("Jack Daniels 7","Jack Daniel's Old No. 7","","",V(["Tradicional","Classic","6.800"],["Sabores","Flavors","7.500"])),
 I("Jack Daniels Gentelman","Gentleman Jack","","","8.000"),
 I("Johnnie Walker",0,"","",V(["Red","Red Label","5.900"],["Black","Black Label","6.900"],["Doble Black","Double Black","7.900"])),
 I("Chivas Regal",0,"","",V(["12 años","12 years","8.200"],["18 años","18 years","11.500"])),
 S("Gin"),
 I("Gin Bombay","Bombay Gin","","","6.500"),
 I("Bombay Bramble",0,"","","7.000"),
 I("Gin Bulldog","Bulldog Gin","","","7.500"),
 I("Gin Hendrick's","Hendrick's Gin","","","8.500"),
 I("Gin Beefeater","Beefeater Gin","","","6.500"),
 S("Pisco"),
 I("Mistral",0,"","",V(["Nobel","Nobel","6.900"],["Barrica tostada","Toasted barrel","6.900"],["Apple","Apple","6.900"],["Mistral 35°","Mistral 35%","5.500"])),
 I("Alto del Carmen",0,"","",V(["35°","35%","5.500"],["Doble destilado","Double distilled","6.200"],["Etiqueta negra","Black label","6.500"])),
 I("Pisco El Gobernador",0,"","","6.500"),
 S("Licores","Liqueurs"),
 I("Jägermeister",0,"","","6.500"),
 I("Araucano",0,"","","4.900")
]},
{id:"shots",es:"Shots",en:"Shots",items:[
 S("Tequilas","Tequila"),
 I("Don Julio","Don Julio Tequila","","","7.900"),
 I("Olmeca Blanco","Olmeca Blanco Tequila","","","4.300"),
 I("José Cuervo (Silver/Reposado)","José Cuervo Tequila (Silver/Reposado)","","","4.000"),
 I("Jägermeister","Jägermeister Shot","","","4.000"),
 I("Cucaracha",0,"","","5.000"),
 I("Jack Fire",0,"","","5.000")
]},
{id:"vinos",es:"Vinos y espumantes",en:"Wines & sparkling",items:[
 S("Espumantes","Sparkling"),
 I("Copa Espumante Demi Sec","Glass of Demi-Sec Sparkling","","","4.000"),
 I("Martini Asti / Rosé",0,"Botella.","Bottle.","19.990"),
 I("Viña Mar Moscato",0,"Botella.","Bottle.","16.200"),
 S("Vinos","Wines"),
 I("Castillo Molina (Copa)","Castillo de Molina (glass)","Carménère o Cabernet Sauvignon.","Carménère or Cabernet Sauvignon.","4.000"),
 I("Marqués Casa Concha",0,"Carménère o Cabernet. Botella.","Carménère or Cabernet. Bottle.","19.990"),
 I("Castillo Molina Late Harvest",0,"","","8.000"),
 I("Vino Diablo","Diablo Wine","Diablo Dark, Diablo Red o Diablo Blue. Botella.","Diablo Dark, Diablo Red or Diablo Blue. Bottle.","12.990"),
 I("Vino Tarapacá Etiqueta Negra","Tarapacá Black Label","Botella.","Bottle.","15.990"),
 I("Borgoña","Borgoña (red wine with strawberries)","","",V(["Copa","Glass","6.000"],["Jarra","Pitcher","11.000"])),
 I("Sangría","Sangria","","",V(["Copa","Glass","7.000"],["Jarra","Pitcher","13.000"]))
]},
{id:"sinalcohol",es:"Bebidas, aguas y café",en:"Soft drinks, water & coffee",items:[
 I("Coca Cola","Coca-Cola","Normal, light o zero.","Regular, light or zero.","2.500"),
 I("Fanta",0,"","","2.500"),
 I("Sprite",0,"Normal, light o zero.","Regular, light or zero.","2.500"),
 I("Aguas Vital / Cachantun","Vital / Cachantun Water","Con o sin gas.","Sparkling or still.","2.000"),
 I("Té","Tea","","","3.000"),
 I("Café","Coffee","","","3.000")
]}
];

/* ---------- Agotados ----------
   Cada producto se identifica por sección + subtítulo + nombre en español.
   Ojo: si se le cambia el nombre a un producto agotado, vuelve a salir disponible.
   porVariante:true en una sección = cada variante se agota por separado (ej. Johnnie Walker Red / Black). */
const slug=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
[...FOOD,...BAR].forEach(c=>{
  let sub="";
  c.items.forEach(it=>{
    if(it.sub){sub=it.n;return}
    it.grupo=sub;
    it.key=[c.id,sub,it.n].filter(Boolean).map(slug).join("_");
    if(c.porVariante&&Array.isArray(it.p)) it.vkeys=it.p.map(v=>it.key+"_"+slug(v[0]));
  });
});
const urlAgotados=(key="")=>FIREBASE.databaseURL.replace(/\/+$/,"")+"/agotados"+(key&&"/"+key)+".json";
