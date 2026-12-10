-- KitchenMate data dump
-- Exported 2026-08-12T13:22:39.627Z from https://fqdbwnajwmwznszgxhhm.supabase.co
-- Run schema.sql first, then this file.

-- categories: 12 row(s)
INSERT INTO public.categories (id, name, color, sort_order, created_at, icon, name_it, name_zh) VALUES
  ('cee65ea0-4e6b-4bd5-adb3-3a1adaf71eb0', 'Veggie & Fruit', '#8b9b8f', 0, '2026-07-21T18:19:46.372488+00:00', 'carrot', 'Verdura e Frutta', '蔬菜和水果'),
  ('3ca437ff-7869-4b65-9e34-7cfc91ba1998', 'Bakery & Bread', '#cda36a', 1, '2026-07-21T18:19:46.372488+00:00', 'croissant', 'Panetteria e Pane', '烘焙和面包'),
  ('43d6600f-7f51-4665-b476-a108a209f48a', 'Dairy & Refrigerated', '#d8c48a', 2, '2026-07-21T18:19:46.372488+00:00', 'milk', 'Latticini e Refrigerati', '乳制品和冷藏'),
  ('2f69ad7e-d198-4c83-adbf-8b32a827660a', 'Shelf-Stable', '#b79b6e', 3, '2026-07-21T18:19:46.372488+00:00', 'package', 'Dispensa', '常温储存'),
  ('af496699-c124-4c1a-b69d-cc699f8165c7', 'Sauces & Condiments', '#c98a63', 4, '2026-07-24T12:05:22.672925+00:00', 'wine', 'Salse e Condimenti', '酱料和调味品'),
  ('32878f5e-2f3f-401c-895d-76c882cb0758', 'Frozen Foods', '#8fa7b3', 5, '2026-07-21T18:19:46.372488+00:00', 'snowflake', 'Surgelati', '冷冻食品'),
  ('2a1adb68-8d30-4c7c-85ad-607ba80e9602', 'Meat & Seafood', '#c17a6f', 6, '2026-07-21T18:19:46.372488+00:00', 'beef', 'Carne e Pesce', '肉类和海鲜'),
  ('b5803154-0d59-47c5-8c79-41740b47126c', 'Cleaning & Household', '#9a94b3', 7, '2026-07-21T18:19:46.372488+00:00', 'spray-can', 'Pulizia e Casa', '清洁和家居'),
  ('cf78c66d-f5b4-48d4-a114-ad467489c5ff', 'Personal Care & Hygiene', '#c58fa6', 8, '2026-07-21T18:19:46.372488+00:00', 'sparkles', 'Cura della Persona', '个人护理'),
  ('449ca4d4-0c2b-458a-81c6-10f8dbd5b2f3', 'Noodles & Grains', '#b79b6e', 9, '2026-07-24T12:05:22.672925+00:00', 'wheat', 'Riso e Cereali', '面食和谷物'),
  ('0c34cfd9-9fd3-4812-a6e2-8109aba9c3b9', 'Snacks & Beverages', '#c58fa6', 10, '2026-07-24T12:05:22.672925+00:00', 'cookie', 'Snack e Dolci', '零食和饮料'),
  ('f5ef77e0-b606-412c-b2cc-a2839aa5fc43', 'Baking & Staples', '#d8c48a', 11, '2026-07-24T12:05:22.672925+00:00', 'egg', 'Prodotti da Forno e Base', '烘焙和基础食材')
ON CONFLICT DO NOTHING;

-- tags: 14 row(s)
INSERT INTO public.tags (id, category, label_en, label_it, label_zh) VALUES
  ('0999d283-03b0-43ab-a0e7-826b27d5ece4', 'meal_type', 'Picnic', 'Picnic', '野餐'),
  ('1452e682-c2f9-40a1-8863-e699e436d927', 'cuisine', 'Pan-Asian', 'Pan-asiatica', '泛亚洲'),
  ('252c9a94-fe0a-42fb-98ba-74597ab39741', 'time_investment', 'Standard', 'Standard', '标准'),
  ('31681e71-cd0e-429f-a003-6b1d70c9b851', 'meal_type', 'Bento', 'Bento', '便当'),
  ('3c0e7e83-981a-43f6-a1da-9b9c0d0f82b5', 'diet', 'No restriction', 'Nessuna restrizione', '无限制'),
  ('3c8f53da-5fd6-487d-8f8b-0eeed265de4e', 'cuisine', 'Chinese', 'Cinese', '中餐'),
  ('5abfa3c8-c570-4aca-90c4-ba38492c154d', 'meal_type', 'Lunch / Dinner', 'Pranzo / Cena', '午餐 / 晚餐'),
  ('618d6e17-0341-410a-b492-cf2efc51554d', 'diet', 'Vegetarian', 'Vegetariano', '素食'),
  ('83d27de5-1b21-483f-a38a-2b30fcd934e7', 'cuisine', 'Italian', 'Italiana', '意大利菜'),
  ('a0a389e4-8bad-4ffe-8468-6445ba1e65d5', 'meal_type', 'Breakfast', 'Colazione', '早餐'),
  ('d4737896-0170-4275-92e0-6069103c3384', 'time_investment', 'Quick', 'Veloce', '快手'),
  ('f3040be0-5579-4a68-b105-d62b2f910dc5', 'cuisine', 'Pan-European', 'Pan-europea', '泛欧洲'),
  ('f77159ca-0fff-457c-8845-0b82a27292e8', 'time_investment', 'Project', 'Impegnativo', '大工程'),
  ('ff5d63a3-ab45-4bd3-a1ba-3843070e4327', 'diet', 'Vegan', 'Vegano', '纯素')
ON CONFLICT DO NOTHING;

-- recipes: 52 row(s)
INSERT INTO public.recipes (id, title_en, title_it, title_zh, steps_en, steps_it, steps_zh, created_at, updated_at) VALUES
  ('dabeccd5-3978-422b-b9aa-0b29c73c7696', 'Rustic Ratatouille', 'Ratatouille rustica', '普罗旺斯炖菜', '1. Sear eggplant, zucchini and peppers separately in olive oil.
2. Build a tomato and onion base with garlic and herbs.
3. Fold everything together and simmer slowly until melting.
4. Rest, then serve warm with crusty bread.', '1. Rosola separatamente melanzane, zucchine e peperoni in olio d''oliva.
2. Prepara una base di pomodoro e cipolla con aglio ed erbe.
3. Unisci tutto e fai sobbollire lentamente fino a farlo sciogliere.
4. Lascia riposare e servi tiepido con pane croccante.', '1. 将茄子、西葫芦和彩椒分别用橄榄油煎香。
2. 用大蒜和香草做一个番茄洋葱底。
3. 全部混合，小火慢炖至软烂入味。
4. 稍作静置，配脆皮面包温热享用。', '2026-07-21T10:09:24.105721+00:00', '2026-07-21T10:09:24.105721+00:00'),
  ('a4bf6877-c7e4-40f3-9bab-0af726562335', 'Mapo Tofu', 'Tofu Mapo', '麻婆豆腐', '1. Bloom doubanjiang and fermented black beans in hot oil.
2. Add stock, then slide in the cubed tofu and simmer gently.
3. Thicken with a cornstarch slurry.
4. Finish with scallions and ground Sichuan pepper.', '1. Fai sciogliere il doubanjiang e i fagioli neri fermentati nell''olio caldo.
2. Aggiungi il brodo, unisci il tofu a cubetti e fai sobbollire.
3. Addensa con un poco di amido di mais sciolto in acqua.
4. Completa con cipollotto e pepe di Sichuan macinato.', '1. 热油中炒香豆瓣酱和豆豉。
2. 加入高汤，放入豆腐块小火慢煮。
3. 用水淀粉勾芡。
4. 撒上葱花和花椒粉即可。', '2026-07-21T10:09:24.105721+00:00', '2026-07-21T10:09:24.105721+00:00'),
  ('e7c9789d-a466-482c-bd1d-ab249bd90017', 'Sunday Shakshuka', NULL, NULL, '1. Soften onion and peppers, then add garlic and spices.
2. Simmer with crushed tomatoes until thick.
3. Make wells and crack in the eggs.
4. Cover and cook until whites are set; scatter herbs and serve from the pan.', NULL, NULL, '2026-07-21T10:09:24.105721+00:00', '2026-07-21T18:32:53.14061+00:00'),
  ('e0773218-924c-43ae-9744-6c4711d2a305', 'Garden Rainbow Poke Bowl', NULL, NULL, '1. Cook and season sushi rice, then let it cool slightly.
2. Arrange edamame, mango, cucumber, carrot and avocado over the rice.
3. Whisk a soy, sesame and lime dressing.
4. Drizzle over the bowl and finish with sesame seeds.', NULL, NULL, '2026-07-21T10:09:24.105721+00:00', '2026-07-23T14:59:59.812987+00:00'),
  ('abeed08e-0f0f-4985-8e96-1fb99e8980f6', 'Zesty Garlic & Herb Linguine', 'Linguine all''aglio e erbe aromatiche', '蒜香香草扁面', '1. Cook linguine in salted boiling water until al dente.
2. Gently warm olive oil with sliced garlic and chili flakes.
3. Toss the drained pasta with the garlic oil, lemon zest and parsley.
4. Season and serve immediately.', '1. Cuoci le linguine in acqua salata bollente fino ad al dente.
2. Scalda delicatamente l''olio d''oliva con aglio a fette e peperoncino.
3. Manteca la pasta scolata con l''olio all''aglio, scorza di limone e prezzemolo.
4. Aggiusta di sale e servi subito.', '1. 将扁面放入加盐的沸水中煮至弹牙。
2. 用橄榄油小火煸香蒜片和辣椒碎。
3. 沥干面条，与蒜油、柠檬皮屑和欧芹拌匀。
4. 调味后立即享用。', '2026-07-21T10:09:24.105721+00:00', '2026-07-21T10:09:24.105721+00:00'),
  ('8aab987f-e74f-4257-b444-88840cfc08e7', 'Stir-Fried Pork Strips', NULL, '青椒肉丝', '1. Marinate the pork strips with white pepper, salt, light soy sauce, black pepper, tenderiser powder, and a small drop of oil.
2. Heat oil in a wok on high heat; stir-fry the pork strips quickly until just cooked through, about 2 minutes.
3. Add the chili rings and toss together until slightly softened, then serve.', '1. Marinare le listarelle di maiale con pepe bianco, sale, salsa di soia chiara, pepe nero, ammorbidente e una goccia d''olio.
2. Scaldare l''olio nel wok a fuoco alto; saltare velocemente le listarelle finché cotte, circa 2 minuti.
3. Aggiungere gli anelli di peperoncino e saltare finché leggermente ammorbiditi, poi servire.', '1. 猪肉丝用白胡椒、盐、生抽、黑胡椒、嫩肉粉和少许油腌制。
2. 炒锅大火热油，快速滑炒肉丝至断生，约2分钟。
3. 加入青椒圈快速翻炒至微软，出锅装盘。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T15:29:58.758347+00:00'),
  ('50cd1469-2bff-4126-ae2b-f542cb2bc9d1', 'Spicy and Sour Fish', NULL, '酸菜鱼', '1. Marinate the fish slices with salt, egg white, and cornstarch.
2. Stir-fry the pickled greens, garlic, and ginger, then add the broth and bring to a boil.
3. Gently drop in the fish slices, cook for 2 minutes, pour into a bowl, and finish with hot oil poured over the chilies on top.', '1. Marinare le fette di pesce con sale, albume e amido di mais.
2. Saltare la verdura sottaceto, aglio e zenzero, poi aggiungere il brodo e portare a bollore.
3. Immergere delicatamente le fette di pesce, cuocere 2 minuti, versare in una ciotola e finire con olio caldo versato sui peperoncini.', '1. 鱼片用盐、蛋清和淀粉腌制。
2. 炒香酸菜、蒜和姜，加入鸡汤煮沸。
3. 轻轻放入鱼片，煮2分钟后盛入碗中，最后将热油浇在辣椒上即可。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T15:19:07.084778+00:00'),
  ('7be9dec5-9bd6-48ec-bf2c-a69d83925b94', 'Spicy Sour Cabbage Stir-Fry', NULL, '醋溜白菜', '1. Separate the cabbage stems from the leaves.
2. Fry the chilies and garlic in oil, add the stems first and fry for 2 minutes, then add the leaves.
3. Add the vinegar, soy sauce, and sugar, then pour in the cornstarch slurry to thicken.', '1. Separare i gambi del cavolo dalle foglie.
2. Friggere peperoncini e aglio nell''olio, aggiungere prima i gambi e cuocere 2 minuti, poi le foglie.
3. Aggiungere aceto, salsa di soia e zucchero, poi versare l''amido sciolto per addensare.', '1. 白菜帮与叶子分开。
2. 油锅炒香辣椒和蒜，先放白菜帮炒2分钟，再放菜叶。
3. 加入醋、生抽和糖，倒入水淀粉勾芡即可。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T15:19:48.509196+00:00'),
  ('b0db6fcc-db48-4ad3-8a00-0b164c5cf7ba', 'Coca-Cola Chicken Wings', NULL, '可乐鸡翅', '1. Score the wings and sear both sides in a pan until golden.
2. Add the ginger, light soy sauce, dark soy sauce, and Coca-Cola.
3. Simmer covered for 15 minutes, then reduce the sauce on high heat until it glazes the wings.', '1. Incidere le ali e rosolarle da entrambi i lati finché dorate.
2. Aggiungere zenzero, salsa di soia chiara, salsa di soia scura e Coca-Cola.
3. Cuocere coperto per 15 minuti, poi ridurre la salsa a fuoco alto finché glassa le ali.', '1. 鸡翅划刀，两面煎至金黄。
2. 加入姜片、生抽、老抽和可乐。
3. 盖锅焖煮15分钟，大火收汁至挂在鸡翅上即可。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T15:20:05.173479+00:00'),
  ('0ee0dfd9-5018-4a6e-b072-b27ac82fc5e4', 'Dumplings (Jiaozi)', NULL, '饺子', '1. Mix the pork mince, cabbage, spring onion, ginger, soy sauce, sesame oil, salt, pepper, and egg into a filling.
2. Place about 1 tsp of filling in the centre of each wrapper; wet the edges and pleat to seal.
3. Boil in water, adding cold water each time it returns to a boil (about 3 times), until they float and are cooked, about 8 minutes.
4. Serve with a vinegar and chili oil dipping sauce.', '1. Mescolare carne, cavolo, cipollotto, zenzero, salsa di soia, olio di sesamo, sale, pepe e uovo per il ripieno.
2. Mettere circa 1 cucchiaino di ripieno al centro di ogni sfoglia; bagnare i bordi e sigillare a pieghe.
3. Lessare in acqua, aggiungendo acqua fredda ogni volta che riprende il bollore (circa 3 volte), finché galleggiano e sono cotti, circa 8 minuti.
4. Servire con salsa di aceto e olio piccante per intingere.', '1. 将猪肉末、白菜、葱、姜末、生抽、香油、盐、胡椒和鸡蛋拌匀成馅。
2. 每张饺子皮中间放约1茶匙馅料，边缘蘸水捏褶封口。
3. 水煮，每次煮沸后加一次冷水（约3次），至饺子浮起煮熟，约8分钟。
4. 蘸醋和辣椒油食用。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T15:21:17.242162+00:00'),
  ('f580aaf8-d659-4fe2-9f33-134c8bcc936c', 'Mince-Filled Bread', NULL, '肉菜饼', '1. Mix flour, yeast, salt, and warm water into a soft dough; knead smooth and rest 30 minutes.
2. Mix the mince with the chopped vegetables, soy sauce, sesame oil, salt, and pepper for the filling.
3. Divide the dough into balls, flatten, add the filling, and seal into a stuffed patty.
4. Flatten gently and pan-fry over medium heat, covered, until both sides are golden, about 4 minutes per side.', '1. Mescolare farina, lievito, sale e acqua tiepida in un impasto morbido; lavorare fino a renderlo liscio e riposare 30 minuti.
2. Mescolare la carne con le verdure tritate, salsa di soia, olio di sesamo, sale e pepe per il ripieno.
3. Dividere l''impasto in palline, appiattire, aggiungere il ripieno e sigillare a forma di focaccia farcita.
4. Appiattire delicatamente e cuocere in padella a fuoco medio, coperto, finché dorato da entrambi i lati, circa 4 minuti per lato.', '1. 面粉、酵母、盐和温水和成软面团，揉光滑后醒发30分钟。
2. 肉末与切碎的蔬菜、生抽、香油、盐和胡椒拌匀成馅。
3. 面团分成小份，压扁，包入馅料，封口成饼状。
4. 轻轻压扁，中火加盖煎至两面金黄，每面约4分钟。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T15:22:31.834185+00:00'),
  ('3e5c3e83-6295-4632-8e3d-4794a0878f52', 'Spring Onion Pastry', NULL, '葱油饼', '1. Mix flour with hot water first, then add cold water; knead smooth and rest 20 minutes.
2. Roll the dough into a large thin rectangle, brush with oil, sprinkle with salt and spring onions.
3. Roll up into a log, coil into a spiral, rest 10 minutes, then flatten into a disc.
4. Pan-fry in oil over medium heat until both sides are golden and crispy.', '1. Mescolare la farina prima con l''acqua calda, poi aggiungere l''acqua fredda; impastare fino a renderlo liscio e riposare 20 minuti.
2. Stendere l''impasto in un grande rettangolo sottile, spennellare con olio e cospargere di sale e cipollotti.
3. Arrotolare a salsicciotto, avvolgere a spirale, riposare 10 minuti, poi appiattire a disco.
4. Friggere in padella a fuoco medio finché dorato e croccante da entrambi i lati.', '1. 面粉先加热水拌匀，再加凉水，揉光滑后醒发20分钟。
2. 将面团擀成大薄片，刷油，撒盐和葱花。
3. 卷成长条，盘成螺旋状，静置10分钟后压扁成饼。
4. 中火煎至两面金黄酥脆即可。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T15:23:45.833122+00:00'),
  ('362dfadc-d169-4e97-ac18-bc1d4b56f829', 'Spicy Tomato and Egg Noodles', NULL, '辣番茄鸡蛋拌面', '1. Cook the noodles according to package instructions; drain.
2. Scramble the eggs in hot oil until just set; remove and set aside.
3. Sauté the garlic and chili, add the tomatoes, and cook until they break down; season with soy sauce and sugar.
4. Return the eggs to the pan, toss with the noodles, and garnish with spring onion.', '1. Cuocere i noodles seguendo le istruzioni della confezione; scolare.
2. Strapazzare le uova nell''olio caldo finché appena rapprese; togliere e mettere da parte.
3. Soffriggere aglio e peperoncino, aggiungere i pomodori e cuocere finché si disfano; insaporire con salsa di soia e zucchero.
4. Rimettere le uova in padella, unire ai noodles e guarnire con cipollotto.', '1. 按包装说明煮熟面条，沥干。
2. 热油炒散鸡蛋至凝固，盛出备用。
3. 炒香蒜和辣椒，加入西红柿炒至软烂，加生抽和糖调味。
4. 鸡蛋回锅，与面条拌匀，撒葱花即可。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T15:25:04.202105+00:00'),
  ('afc9e9f8-7f34-4279-824d-72c4de3dd3ae', 'Honey Braised Ribs', NULL, '糖醋排骨', '1. Blanch the ribs in boiling water for 2 minutes; drain and rinse.
2. Sear the ribs in oil until golden, then add the ginger.
3. Add both soy sauces, vinegar, sugar/honey, cooking wine, and water; bring to a boil.
4. Cover and simmer 30–40 minutes until tender, then reduce the sauce until glossy. Garnish with sesame seeds.', '1. Sbollentare le costine per 2 minuti; scolare e sciacquare.
2. Rosolare le costine nell''olio finché dorate, poi aggiungere lo zenzero.
3. Aggiungere entrambe le salse di soia, aceto, zucchero/miele, vino da cucina e acqua; portare a bollore.
4. Coprire e cuocere 30-40 minuti finché tenere, poi ridurre la salsa fino a renderla lucida. Guarnire con sesamo.', '1. 排骨焯水2分钟，捞出冲洗。
2. 油锅煎排骨至金黄，加姜片。
3. 加入两种酱油、醋、糖/蜂蜜、料酒和水，煮沸。
4. 盖锅小火炖30-40分钟至软烂，开盖收汁至浓稠发亮，撒芝麻即可。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T15:25:32.293935+00:00'),
  ('d2b65202-4448-42f8-a753-971848907ee7', 'Coriander Beef Mince Curry Rice', NULL, '咖喱碎牛肉香菜盖饭', '1. Sauté the onion and garlic until soft, add the beef mince, and brown.
2. Stir in the curry powder and cook until fragrant.
3. Add the soy sauce and water/stock; simmer until the sauce thickens.
4. Stir in the fresh coriander and serve over rice.', '1. Soffriggere cipolla e aglio finché morbidi, aggiungere il manzo macinato e rosolare.
2. Aggiungere il curry in polvere e cuocere finché profumato.
3. Aggiungere la salsa di soia e acqua/brodo; cuocere a fuoco lento finché la salsa si addensa.
4. Unire il coriandolo fresco e servire sul riso.', '1. 炒香洋葱和蒜至软，加入牛肉末炒至变色。
2. 加入咖喱粉炒香。
3. 加入生抽和水/高汤，小火炖至汤汁浓稠。
4. 拌入新鲜香菜，浇在米饭上即可。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T15:26:38.448576+00:00'),
  ('f1718b64-015b-4014-b817-d9b7afa700cd', 'American-Style Pancakes (Makes 6)', 'Pancake Americani (6)', '美式松饼（6个）', '1. Whisk the flour, baking powder, sugar, and salt in a bowl.
2. Whisk the milk, vanilla, egg, and melted butter in another bowl.
3. Pour wet into dry ingredients and gently whisk until just combined; do not overmix.
4. Melt butter in a pan over medium-low heat, pour in batter rounds, cook until bubbles pop, flip, and cook until golden.', '1. Sbattere farina, lievito, zucchero e sale in una ciotola.
2. Sbattere latte, vaniglia, uovo e burro fuso in un''altra ciotola.
3. Versare gli ingredienti umidi in quelli secchi e mescolare delicatamente fino ad amalgamare; non lavorare troppo.
4. Sciogliere burro in padella a fuoco medio-basso, versare porzioni di pastella, cuocere finché le bolle scoppiano, girare e cuocere finché dorato.', '1. 面粉、泡打粉、糖和盐混合搅匀。
2. 牛奶、香草精、鸡蛋和融化黄油混合搅匀。
3. 将湿性材料倒入干性材料，轻轻搅匀即可，不要过度搅拌。
4. 中小火化黄油，倒入面糊，煎至冒泡后翻面，煎至两面金黄。', '2026-07-24T19:05:12.519336+00:00', '2026-07-24T19:05:12.519336+00:00'),
  ('36e9f24c-e9af-4b1d-91d4-23f2ddf65b26', 'Ragù Pasta', 'Pasta al Ragù', '肉酱意面', '1. Finely dice the onion, carrot, and celery; sauté in olive oil until soft.
2. Add the minced meat and brown.
3. Stir in the crushed tomatoes, season, and simmer on low for 45 minutes. Serve over cooked pasta.', '1. Tagliare finemente cipolla, carota e sedano; soffriggere nell''olio finché morbidi.
2. Aggiungere la carne macinata e rosolare.
3. Unire i pomodori, condire e cuocere a fuoco basso per 45 minuti. Servire sulla pasta cotta.', '1. 洋葱、胡萝卜、芹菜切碎，用橄榄油炒软。
2. 加入肉末炒至变色。
3. 加入番茄碎，调味后小火炖45分钟，浇在煮好的意面上即可。', '2026-07-24T19:05:12.519336+00:00', '2026-07-24T19:05:12.519336+00:00'),
  ('2cd87c6d-a521-4edf-8b5d-a49937b1a486', 'Hot and Spicy Chicken Stew', NULL, '鸡公煲', '1. Marinate the chicken with light soy sauce and cooking wine for 10 minutes.
2. Fry the ginger, garlic, dried chilies, and Sichuan peppercorns in oil until fragrant, then add the doubanjiang.
3. Add the chicken and potato, and stir-fry until the chicken is browned.
4. Pour in the beer/stock, dark soy sauce, and sugar; cover and simmer 20 minutes. Garnish with spring onion.', '1. Marinare il pollo con salsa di soia chiara e vino da cucina per 10 minuti.
2. Friggere zenzero, aglio, peperoncini secchi e pepe di Sichuan nell''olio finché profumati, poi aggiungere il doubanjiang.
3. Aggiungere pollo e patata, saltare finché il pollo è rosolato.
4. Versare birra/brodo, salsa di soia scura e zucchero; coprire e cuocere 20 minuti. Guarnire con cipollotto.', '1. 鸡肉用生抽和料酒腌制10分钟。
2. 油锅爆香姜、蒜、干辣椒和花椒，加入豆瓣酱。
3. 加入鸡肉和土豆，炒至鸡肉变色。
4. 倒入啤酒/高汤、老抽和糖，盖锅焖煮20分钟，撒葱花即可。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T15:28:44.512364+00:00'),
  ('891ff05c-cde3-46cd-93d0-39fb1f33e6d7', 'Banana Bread', 'Pane alla Banana', '香蕉面包', '1. Whisk the dry mix together in a bowl.
2. Cream the softened butter and sugar until light and fluffy.
3. Beat in the eggs one at a time, then mix in lemon juice, mashed bananas, and vanilla.
4. Fold the dry mix into the wet mix until just combined.
5. Pour into a greased loaf pan and bake at 180°C (350°F) for 40 minutes.', '1. Sbattere insieme gli ingredienti secchi in una ciotola.
2. Montare burro e zucchero finché chiari e spumosi.
3. Incorporare le uova una alla volta, poi aggiungere succo di limone, banana schiacciata e vaniglia.
4. Incorporare gli ingredienti secchi in quelli umidi fino ad amalgamare.
5. Versare in uno stampo da plumcake imburrato e cuocere a 180°C per 40 minuti.', '1. 干性材料混合搅匀。
2. 软化黄油与糖打发至蓬松发白。
3. 逐个加入鸡蛋打匀，再加柠檬汁、香蕉泥和香草精。
4. 将干性材料拌入湿性材料至混合均匀。
5. 倒入抹油的吐司模，180°C烤40分钟。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T15:31:25.433863+00:00'),
  ('f11dbcc6-afbb-4347-94e6-abfe76a525d6', 'Sauce-Glazed Pancake (Jiangxiangbing, makes 3)', NULL, '酱香饼（3张）', '1. Combine dough ingredients, rest, and knead briefly until smooth.
2. Roux: mix five-spice, cumin, and hot oil, then stir in flour until a thick paste forms.
3. Sauce: fry onion and garlic until fragrant, add remaining sauce ingredients and simmer until thick.
4. Roll out dough, brush with roux, fold into layers, roll flat, and fry until crispy. Brush with sauce before serving.', '1. Unire gli ingredienti dell''impasto, riposare e impastare brevemente fino a renderlo liscio.
2. Roux: mescolare cinque spezie, cumino e olio caldo, poi unire la farina fino a ottenere una pasta densa.
3. Salsa: friggere cipolla e aglio finché profumati, aggiungere gli altri ingredienti e cuocere finché denso.
4. Stendere l''impasto, spennellare con il roux, piegare a strati, stendere e friggere finché croccante. Spennellare con la salsa prima di servire.', '1. 混合面团材料，醒发后简单揉光滑。
2. 油酥：五香粉、孜然粉与热油混合，加面粉搅成浓稠糊状。
3. 酱料：炒香洋葱蒜末，加入其余酱料材料煮至浓稠。
4. 面团擀开，刷油酥，折叠成层，擀平后煎至酥脆，出锅刷酱即可。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T15:34:32.749087+00:00'),
  ('f7bd4c0d-064a-4b1e-9665-ed22c8acf58e', 'Mushroom Risotto', 'Risotto ai Funghi', '蘑菇烩饭', '1. Sauté the mushrooms in butter until browned; set aside.
2. Sauté the onion, add the rice, and toast for 1 minute.
3. Add the warm broth one ladle at a time, stirring until absorbed before adding more.
4. Stir in the mushrooms, butter, and parmesan once the rice is cooked al dente.', '1. Soffriggere i funghi nel burro finché dorati; mettere da parte.
2. Soffriggere la cipolla, aggiungere il riso e tostare per 1 minuto.
3. Aggiungere il brodo caldo un mestolo alla volta, mescolando finché assorbito prima di aggiungerne altro.
4. Unire funghi, burro e parmigiano quando il riso è cotto al dente.', '1. 蘑菇用黄油炒至变色，盛出备用。
2. 炒香洋葱，加入米粒炒1分钟。
3. 逐勺加入热高汤，搅拌至吸收后再加下一勺。
4. 米饭煮至有嚼劲后，拌入蘑菇、黄油和帕玛森芝士即可。', '2026-07-24T19:05:12.519336+00:00', '2026-07-24T19:05:12.519336+00:00'),
  ('713d28b7-eb61-49c7-ad12-b5102fdc1c0a', 'Cheese & Cold Cut Sandwich', 'Panino con Formaggio e Affettati', '芝士冷切三明治', '1. Spread mustard or mayonnaise on the bread slices.
2. Layer the cheese, deli meat, lettuce, and tomato.
3. Close the sandwich, slice in half, and serve.', '1. Spalmare senape o maionese sulle fette di pane.
2. Aggiungere formaggio, affettati, lattuga e pomodoro.
3. Chiudere il panino, tagliare a metà e servire.', '1. 面包片上抹芥末或蛋黄酱。
2. 依次铺上芝士、冷切肉、生菜和番茄。
3. 合上三明治，对半切开即可食用。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T14:58:45.783819+00:00'),
  ('73ffd515-6f58-400d-9f93-cc85d5e95e09', 'Courgette Pasta', 'Pasta alle Zucchine', '西葫芦意面', '1. Sauté the sliced courgettes in olive oil until golden and soft, seasoning with salt.
2. Add the garlic and chili flakes, and cook until fragrant.
3. Cook the pasta until al dente, reserving some pasta water.
4. Toss the pasta with the courgettes, a splash of pasta water, parmesan, and lemon zest.', '1. Soffriggere le zucchine a fette nell''olio finché dorate e morbide, salando.
2. Aggiungere aglio e peperoncino, cuocere finché profumati.
3. Cuocere la pasta al dente, conservando un po'' d''acqua di cottura.
4. Mantecare la pasta con le zucchine, un po'' d''acqua di cottura, parmigiano e scorza di limone.', '1. 西葫芦片用橄榄油炒至金黄变软，加盐调味。
2. 加入蒜和辣椒碎炒香。
3. 意面煮至有嚼劲，留一些煮面水。
4. 意面与西葫芦、少许煮面水、帕玛森芝士和柠檬皮屑拌匀即可。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T15:06:00.297146+00:00'),
  ('c4a634f8-1a7f-4c88-a7ae-5257bd48ee8f', 'Onion Pasta', 'Pasta alle Cipolle', '洋葱意面', '1. Slowly caramelise the onions in butter and olive oil over low heat, 25–30 minutes, until golden and sweet.
2. Deglaze with white wine, if using.
3. Cook the pasta until al dente, reserving some pasta water.
4. Toss the pasta with the caramelised onions, a splash of pasta water, and parmesan. Season and serve.', '1. Caramellare lentamente le cipolle in burro e olio a fuoco basso, 25-30 minuti, finché dorate e dolci.
2. Sfumare con vino bianco, se usato.
3. Cuocere la pasta al dente, conservando un po'' d''acqua di cottura.
4. Mantecare la pasta con le cipolle caramellate, un po'' d''acqua di cottura e parmigiano. Condire e servire.', '1. 洋葱用黄油和橄榄油小火慢炒25-30分钟，至焦糖化变金黄。
2. 如使用白酒，此时加入炝锅。
3. 意面煮至有嚼劲，留一些煮面水。
4. 意面与焦糖洋葱、少许煮面水和帕玛森芝士拌匀，调味后即可食用。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T15:04:58.384431+00:00'),
  ('51b28ac8-1825-4c1d-8b52-59d133482327', 'Tortellini in Sage Butter', 'Tortellini al Burro e Salvia', '鼠尾草黄油云吞', '1. Cook the tortellini in salted boiling water according to package instructions.
2. Melt the butter in a pan with the sage leaves until fragrant and lightly browned.
3. Drain the tortellini and toss in the sage butter.
4. Serve topped with grated parmesan and black pepper.', '1. Cuocere i tortellini in acqua bollente salata secondo le istruzioni della confezione.
2. Sciogliere il burro in padella con le foglie di salvia finché profumato e leggermente dorato.
3. Scolare i tortellini e mantecare nel burro alla salvia.
4. Servire con parmigiano grattugiato e pepe nero.', '1. 按包装说明将云吞放入加盐沸水中煮熟。
2. 黄油与鼠尾草叶入锅化开，煎至微香微焦。
3. 云吞捞出，与鼠尾草黄油拌匀。
4. 撒上帕玛森芝士碎和黑胡椒即可享用。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T15:07:12.049748+00:00'),
  ('0a8fde52-3547-43d1-a53c-3dbd74608b2f', 'Spinach & Ricotta Lasagna', 'Lasagna Spinaci e Ricotta', '菠菜芝士千层面', '1. Mix the ricotta and chopped cooked spinach; season with salt and pepper.
2. Layer marinara sauce, lasagna sheets, spinach-ricotta mix, and mozzarella in a baking dish.
3. Repeat the layers, then bake at 180°C (350°F) for 30 minutes.', '1. Mescolare ricotta e spinaci cotti tritati; condire con sale e pepe.
2. Alternare in una teglia salsa marinara, sfoglie, ripieno di spinaci-ricotta e mozzarella.
3. Ripetere gli strati, poi cuocere a 180°C per 30 minuti.', '1. 里科塔芝士与切碎的熟菠菜拌匀，加盐和胡椒调味。
2. 在烤盘中依次铺番茄酱、面皮、菠菜芝士馅和马苏里拉芝士。
3. 重复铺层，180°C烤30分钟即可。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T15:07:45.95902+00:00'),
  ('ccd830f3-bcd7-44f9-9216-698daf252e7f', 'Bibimbap', NULL, '石锅拌饭', '1. Marinate and stir-fry the beef strips until cooked.
2. Blanch the spinach and bean sprouts separately, seasoning each with sesame oil and salt.
3. Stir-fry the carrot and mushrooms separately until just tender.
4. Arrange the rice in a bowl, top with the beef and vegetables in sections, add a fried egg, and serve with gochujang and sesame oil.', '1. Marinare e saltare le listarelle di manzo finché cotte.
2. Sbollentare separatamente spinaci e germogli, condendo ciascuno con olio di sesamo e sale.
3. Saltare separatamente carota e funghi finché appena teneri.
4. Disporre il riso in una ciotola, guarnire con manzo e verdure a sezioni, aggiungere un uovo fritto e servire con gochujang e olio di sesamo.', '1. 牛肉丝腌制后炒熟。
2. 菠菜和豆芽分别焯水，各自用香油和盐调味。
3. 胡萝卜丝和蘑菇分别炒至断生。
4. 米饭盛入碗中，分区摆上牛肉和各种蔬菜，加一个煎蛋，配韩式辣椒酱和香油拌食。', '2026-07-24T19:05:12.519336+00:00', '2026-07-24T19:05:12.519336+00:00'),
  ('25df804f-1f25-4a9a-8331-345102892d14', 'Katsu Curry Rice', 'Riso al Curry Katsu', '日式咖喱饭', '1. Fry the onions, carrots, and potatoes with water and simmer until soft. Stir in the curry roux until melted.
2. Bread the cutlet in flour, egg, and panko, then deep-fry until golden.
3. Slice the cutlet and serve over rice with the curry sauce.', '1. Soffriggere cipolle, carote e patate con acqua e cuocere finché morbide. Unire il roux al curry finché sciolto.
2. Impanare la cotoletta in farina, uovo e panko, poi friggere finché dorata.
3. Tagliare la cotoletta a fette e servire sul riso con la salsa al curry.', '1. 洋葱、胡萝卜和土豆加水炖煮至软，加入咖喱块搅至融化。
2. 猪排/鸡排裹面粉、蛋液和面包糠，炸至金黄。
3. 炸排切片，与咖喱酱一起浇在米饭上即可。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T14:47:43.307323+00:00'),
  ('a5a56f0a-622e-402c-9534-0f8459ecb316', 'Thai Basil Mince Rice', 'Riso al Basilico Thai con Carne Macinata', '泰式打抛饭', '1. Sauté the garlic and chilies in oil.
2. Add the minced meat and cook through.
3. Add the soy sauce and fish sauce. Turn off the heat, stir in the basil, and serve with rice and a fried egg.', '1. Soffriggere aglio e peperoncino nell''olio.
2. Aggiungere la carne macinata e cuocere completamente.
3. Aggiungere salsa di soia e salsa di pesce. Spegnere il fuoco, unire il basilico e servire con riso e uovo fritto.', '1. 油锅炒香蒜末和辣椒末。
2. 加入肉末炒熟。
3. 加入酱油和鱼露，关火拌入罗勒叶，配米饭和煎蛋食用。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T14:48:41.162649+00:00'),
  ('10a4ac78-9fbd-44be-b090-fea864147004', 'Osaka-Style Cabbage Pancake (Okonomiyaki)', 'Frittella di Cavolo Stile Osaka', '大阪烧', '1. Mix flour, dashi/water, and eggs into a batter, then fold in the cabbage and spring onion.
2. Heat oil in a pan, pour the batter into a round, top with pork slices if using.
3. Cook covered over medium heat 4–5 minutes, flip, and cook another 4–5 minutes.
4. Top with okonomiyaki sauce, mayonnaise, bonito flakes, and seaweed flakes.', '1. Mescolare farina, dashi/acqua e uova per la pastella, poi unire cavolo e cipollotto.
2. Scaldare l''olio in padella, versare la pastella a forma tonda, guarnire con la pancetta se usata.
3. Cuocere coperto a fuoco medio 4-5 minuti, girare e cuocere altri 4-5 minuti.
4. Guarnire con salsa okonomiyaki, maionese, fiocchi di bonito e alga.', '1. 面粉、高汤/水和鸡蛋调成面糊，拌入卷心菜丝和葱花。
2. 锅中热油，倒入面糊摊成圆形，如用五花肉片铺在上面。
3. 中火加盖煎4-5分钟，翻面再煎4-5分钟至熟透。
4. 表面刷御好烧酱、蛋黄酱，撒木鱼花和海苔碎即可。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T14:49:28.838192+00:00'),
  ('d0051fdc-c510-4cb6-8b48-0484f54ace7f', 'Seafood Kimchi Pancake', 'Frittella di Kimchi e Frutti di Mare', '海鲜大葱泡菜煎饼', '1. Whisk the flour, egg, and cold water into a smooth batter.
2. Mix in the kimchi, spring onions, and seafood.
3. Heat oil in a pan, pour the batter into a thin round, and fry both sides until crispy.', '1. Sbattere farina, uovo e acqua fredda per una pastella liscia.
2. Unire kimchi, cipollotti e frutti di mare.
3. Scaldare l''olio in padella, versare la pastella a forma sottile e tonda, friggere entrambi i lati finché croccanti.', '1. 面粉、鸡蛋和凉水搅拌成顺滑面糊。
2. 拌入泡菜、葱段和海鲜。
3. 锅中热油，倒入面糊摊成薄圆饼，两面煎至酥脆即可。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T14:50:55.209707+00:00'),
  ('5014518e-4871-4313-a7cf-e689ef25c5d8', 'Egg & Cucumber Sandwich', 'Panino con Uovo e Cetriolo', '鸡蛋黄瓜三明治', '1. Mash the boiled eggs with mayonnaise, salt, and pepper.
2. Spread the egg mixture on the bread slices.
3. Layer with cucumber slices, close the sandwich, and slice.', '1. Schiacciare le uova sode con maionese, sale e pepe.
2. Spalmare il composto di uova sulle fette di pane.
3. Aggiungere fette di cetriolo, chiudere il panino e tagliare.', '1. 水煮蛋与蛋黄酱、盐和胡椒拌压均匀。
2. 面包片上抹上蛋泥。
3. 铺上黄瓜片，合上三明治切开即可。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T15:03:02.350985+00:00'),
  ('2070432b-ef6a-49cf-8f38-0126c3f913e8', 'Cream Tomato Curry Rice', 'Riso al Curry di Pomodoro e Panna', '牛奶番茄咖喱饭', '1. Sauté the onion until soft, add the meat, and cook through.
2. Add the chopped tomatoes and simmer until they break down.
3. Add water to cover, bring to a boil, then stir in the curry roux until melted.
4. Stir in the milk/cream, simmer for 5 minutes, and serve over rice.', '1. Soffriggere la cipolla finché morbida, aggiungere la carne e cuocere completamente.
2. Aggiungere i pomodori a pezzi e cuocere finché si disfano.
3. Aggiungere acqua a coprire, portare a bollore, poi unire il roux al curry finché sciolto.
4. Unire latte/panna, cuocere 5 minuti e servire sul riso.', '1. 洋葱炒软，加入肉类炒熟。
2. 加入西红柿块炖煮至软烂。
3. 加水没过食材，煮沸后加入咖喱块搅至融化。
4. 加入牛奶/奶油，小火煮5分钟，浇在米饭上即可。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T14:54:24.794804+00:00'),
  ('80559425-37f4-407c-8bc8-3dbe089dfbb4', 'Veggie Frittata with Toasted Bread', 'Frittata di Verdure con Pane Tostato', '蔬菜蛋饼配烤面包', '1. Sauté the onion and vegetables in olive oil until softened.
2. Whisk the eggs with parmesan, salt, and pepper, then pour over the vegetables in an oven-safe pan.
3. Cook on the stovetop until edges set, then bake at 180°C (350°F) for 10–12 minutes until fully set.
4. Slice and serve with toasted bread.', '1. Soffriggere cipolla e verdure nell''olio finché morbide.
2. Sbattere le uova con parmigiano, sale e pepe, poi versare sulle verdure in una padella da forno.
3. Cuocere sul fornello finché i bordi si rassodano, poi in forno a 180°C per 10-12 minuti finché ben soda.
4. Tagliare a fette e servire con pane tostato.', '1. 洋葱和蔬菜用橄榄油炒软。
2. 鸡蛋加帕玛森芝士、盐和胡椒打散，倒入装有蔬菜的耐烤锅中。
3. 炉上加热至边缘凝固，再放入烤箱180°C烤10-12分钟至完全凝固。
4. 切块，配烤面包食用。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T15:09:31.396685+00:00'),
  ('23ec6c3a-2e44-47b7-86ea-c2368017ef87', 'Yogurt Lemon Chicken Wrap', 'Wrap di Pollo allo Yogurt e Limone', '酸奶柠檬鸡肉卷', '1. Pan-fry the chicken breast strips with salt and pepper.
2. Mix the Greek yogurt, lemon juice, garlic powder, salt, and pepper into a sauce.
3. Spread the sauce onto the tortillas, layer with lettuce and chicken, wrap, and serve.', '1. Cuocere in padella le strisce di pollo con sale e pepe.
2. Mescolare yogurt greco, succo di limone, aglio in polvere, sale e pepe per la salsa.
3. Spalmare la salsa sulle tortillas, aggiungere lattuga e pollo, arrotolare e servire.', '1. 鸡胸肉条用盐和胡椒煎熟。
2. 希腊酸奶、柠檬汁、蒜粉、盐和胡椒调成酱汁。
3. 薄饼上抹酱汁，铺生菜和鸡肉，卷起即可食用。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T14:55:25.347648+00:00'),
  ('3c267030-67ce-43e5-9281-9db7efe42c47', 'Braised Pork Belly Rice', NULL, '卤肉饭', '1. Sear the sliced pork in a hot pan until golden and the fat renders out.
2. Add light soy sauce, cooking wine, oyster sauce, dark soy sauce, honey, and salt.
3. Add the star anise, cinnamon stick, bay leaves, and fennel seeds.
4. Pour in warm water, cover, and simmer on low heat for 45 minutes until the pork is tender and the sauce has thickened. Serve over hot rice.', '1. Rosolare il maiale a fette in padella calda finché dorato e il grasso si scioglie.
2. Aggiungere salsa di soia chiara, vino da cucina, salsa di ostriche, salsa di soia scura, miele e sale.
3. Aggiungere anice stellato, cannella, alloro e semi di finocchio.
4. Versare l''acqua tiepida, coprire e cuocere a fuoco basso per 45 minuti finché il maiale è tenero e la salsa si è addensata. Servire su riso caldo.', '1. 五花肉片入热锅煎至金黄出油。
2. 加入生抽、料酒、蚝油、老抽、蜂蜜和盐。
3. 加入八角、桂皮、香叶和茴香籽。
4. 倒入温水，盖锅小火炖45分钟，至猪肉软烂、汤汁浓稠，浇在热米饭上即可。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T15:28:11.472277+00:00'),
  ('c4cba2ab-0745-49be-8d33-1a40e8f12733', 'Zha Jiang Mian (Fried Sauce Noodles)', NULL, '炸酱面', '1. Boil noodles according to package instructions, drain, and set aside.
2. Heat oil in a pan, add garlic, and sauté until fragrant.
3. Add pork mince and fry until it changes colour.
4. Stir in dark soy sauce, sweet bean sauce, and five-spice powder (add tomato/wine here if using).
5. Cook until the sauce darkens and thickens, then serve over the noodles with a splash of vinegar.', '1. Lessare i noodles seguendo le istruzioni della confezione, scolare e mettere da parte.
2. Scaldare l''olio in padella, aggiungere l''aglio e soffriggere finché profumato.
3. Aggiungere la carne macinata e cuocere finché non cambia colore.
4. Unire salsa di soia scura, salsa di fagioli dolce e cinque spezie (aggiungere pomodoro/vino ora, se usati).
5. Cuocere finché la salsa non si scurisce e si addensa, poi servire sui noodles con un filo di aceto.', '1. 按包装说明煮熟面条，捞出沥干备用。
2. 锅中热油，放入蒜末爆香。
3. 加入猪肉末，炒至变色。
4. 加入老抽、甜面酱和五香粉调味（如用西红柿/黄酒，此时加入）。
5. 炒至酱汁浓稠变深，盛出淋在面条上，加少许醋即可。', '2026-07-24T19:05:12.519336+00:00', '2026-07-24T19:05:12.519336+00:00'),
  ('a0558b17-47a0-442d-973e-a199cd4d5a53', 'Hot Dry Noodles', NULL, '热干面', '1. Cook the noodles and drain well.
2. Loosen the sesame paste with a little warm water or oil.
3. Whisk the sesame paste with both soy sauces, vinegar, and the spice cubes.
4. Toss the noodles immediately with the sauce, pickled radish, and scallions.', '1. Cuocere i noodles e scolare bene.
2. Sciogliere la pasta di sesamo con un po'' d''acqua tiepida o olio.
3. Sbattere la pasta di sesamo con entrambe le salse di soia, aceto e cubetti di spezie.
4. Condire subito i noodles con la salsa, il ravanello sottaceto e i cipollotti.', '1. 面条煮熟，沥干。
2. 芝麻酱用少许温水或油澥开。
3. 将芝麻酱与两种酱油、醋和香料块调匀。
4. 趁热将面条与酱汁、腌萝卜丁和葱花拌匀即可。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T15:12:16.967419+00:00'),
  ('8d4f8b79-51a8-4444-a292-419bdfe4ee52', 'Cold Shredded Chicken Noodles', NULL, '鸡丝凉面', '1. Poach the chicken breast in boiling water for 5 minutes, then turn off the heat, cover, and let sit for 10 minutes; shred once cooled.
2. Cook the noodles, rinse in cold water, and drain well.
3. Whisk together the soy sauce, oyster sauce, sugar/bouillon, chili oil, sesame paste, vinegar, and spice cubes.
4. Top the noodles with the shredded chicken, cucumber, and sauce.', '1. Sbollentare il petto di pollo per 5 minuti, spegnere, coprire e lasciar riposare 10 minuti; sfilacciare una volta freddo.
2. Cuocere i noodles, sciacquare in acqua fredda e scolare bene.
3. Sbattere insieme salsa di soia, salsa di ostriche, zucchero/dado, olio piccante, pasta di sesamo, aceto e cubetti di spezie.
4. Guarnire i noodles con pollo sfilacciato, cetriolo e salsa.', '1. 鸡胸肉煮5分钟后关火加盖焖10分钟，放凉后撕成丝。
2. 面条煮熟后过冷水，沥干。
3. 将酱油、蚝油、糖/鸡精、辣椒油、芝麻酱、醋和香料块调匀成酱汁。
4. 面条上铺鸡丝、黄瓜丝，淋上酱汁即可。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T15:16:50.299341+00:00'),
  ('66d3d127-0a89-468d-a7c8-7a24a797a428', 'Tuna & Cucumber Sandwich', 'Tramezzino al tonno e cetriolo', '金枪鱼黄瓜三明治', 'Drain the tuna well and mix it with mayonnaise until well combined.
Wash the cucumber, remove the ends, and slice it into thin rounds or strips.
Spread the tuna mayonnaise mixture evenly over one slice of bread.
Arrange the cucumber slices evenly on top of the tuna mixture.
Cover with another slice of bread and press gently to secure the filling.
Cut the sandwich in half or into triangles with a sharp knife.
Serve immediately or wrap it and store it in the refrigerator.', 'Scolare bene il tonno e mescolarlo con la maionese fino a ottenere un composto uniforme.
Lavare il cetriolo, eliminare le estremità e tagliarlo a fettine sottili o a bastoncini.
Spalmare uniformemente il composto di tonno e maionese su una fetta di pane.
Disporre le fettine di cetriolo sopra il composto di tonno.
Coprire con un’altra fetta di pane e premere delicatamente per compattare il ripieno.
Tagliare il tramezzino a metà o a triangoli con un coltello affilato.
Servire subito oppure avvolgerlo e conservarlo in frigorifero.', '将金枪鱼充分沥干，与蛋黄酱混合均匀。
黄瓜洗净，去掉两端，切成薄片或长条。
将金枪鱼蛋黄酱均匀涂抹在一片面包上。
将黄瓜片均匀铺在金枪鱼酱上。
盖上另一片面包，轻轻按压，使夹心固定。
用锋利的刀将三明治切成两半或三角形。
可立即食用，也可以包好后放入冰箱保存。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T15:02:26.445218+00:00'),
  ('f3fb1c2f-77f2-4a26-89e0-b58386f8541b', 'Ma La Tang (Numbing-Spicy Hot Pot Soup)', NULL, '麻辣烫', '1. Simmer the leg bones in 2L of water for 3 hours to make a rich broth.
2. In a fresh pot, sauté the hot pot base paste, then strain in the bone broth.
3. Stir in the whole milk, sesame paste, salt, and chicken bouillon.
4. Add your preferred vegetables, meat, and noodles, and boil until fully cooked.', '1. Cuocere le ossa in 2L d''acqua per 3 ore per ottenere un brodo ricco.
2. In una pentola pulita, soffriggere la pasta base, poi filtrare e aggiungere il brodo.
3. Unire latte intero, pasta di sesamo, sale e dado di pollo.
4. Aggiungere verdure, carne e noodles a piacere, e cuocere finché pronti.', '1. 棒骨加2升水炖煮3小时，制成浓汤。
2. 另起锅炒香火锅底料，滤入骨汤。
3. 加入全脂牛奶、麻酱、盐和鸡精调味。
4. 放入喜欢的蔬菜、肉类和面条，煮熟即可。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T15:11:32.609336+00:00'),
  ('649a849b-7f30-4fd0-b3a0-8f342d787258', 'Wontons', NULL, '馄饨', '1. Mix the pork, shrimp, spring onion, ginger, soy sauce, sesame oil, and salt into a filling.
2. Place a small spoonful in the centre of each wrapper, fold into a triangle, then pinch the two bottom corners together.
3. Bring the broth to a boil and season with salt and white pepper.
4. Boil the wontons separately in water for 3–4 minutes until they float, drain, and add to bowls of hot broth.', '1. Mescolare maiale, gamberi, cipollotto, zenzero, salsa di soia, olio di sesamo e sale per il ripieno.
2. Mettere un cucchiaino di ripieno al centro, piegare a triangolo, poi unire i due angoli inferiori.
3. Portare il brodo a bollore e insaporire con sale e pepe bianco.
4. Lessare i wonton separatamente per 3-4 minuti finché galleggiano, scolare e aggiungere alle ciotole di brodo caldo.', '1. 将猪肉末、虾仁、葱、姜末、生抽、香油和盐拌匀成馅。
2. 每张皮中间放少许馅料，折成三角形，再捏合底部两角。
3. 汤底煮沸，加盐和白胡椒调味。
4. 馄饨另起水锅煮3-4分钟至浮起，捞出放入热汤碗中，撒紫菜和葱花即可。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T15:20:44.26867+00:00'),
  ('bcd8ce3e-ca1f-467f-953e-b8d22be8c0a2', 'Hot Pot', NULL, '火锅', '1. Bring the hot pot base to a boil in a tabletop pot.
2. Add ingredients in batches, cooking meat briefly (10–30 seconds) and vegetables until just tender.
3. Dip the cooked ingredients into the sauce and eat immediately, topping up the broth as needed.', '1. Portare a bollore la base per hot pot in una pentola da tavolo.
2. Aggiungere gli ingredienti a più riprese, cuocendo la carne brevemente (10-30 secondi) e le verdure finché tenere.
3. Intingere gli ingredienti cotti nella salsa e mangiare subito, rabboccando il brodo se necessario.', '1. 火锅底料在桌上煮沸。
2. 分批下入食材，肉类涮10-30秒，蔬菜煮至刚熟。
3. 煮熟后蘸料食用，随时补充锅底汤汁。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T15:27:12.934901+00:00'),
  ('8583796f-02cb-4279-bb46-8de8ad08f24f', 'Tomato Beef Stew', NULL, '番茄炖牛肉', '1. Marinate the beef cubes with white pepper and salt for 10 minutes.
2. Heat oil in a pot and fry the beef until the moisture cooks off, then add the cooking wine.
3. Add the Sichuan peppercorns (or five-spice powder) and sliced onion; sauté briefly.
4. Stir in the red chili, green pepper, and ginger slices.
5. Add the chopped tomatoes, cover, and simmer on medium-low heat until they break down into a sauce.
6. Season with light soy sauce, vinegar, and chicken bouillon; simmer until the beef is tender.', '1. Marinare i cubetti di manzo con pepe bianco e sale per 10 minuti.
2. Scaldare l''olio in una pentola e cuocere il manzo finché l''acqua evapora, poi aggiungere il vino da cucina.
3. Aggiungere pepe di Sichuan (o cinque spezie) e cipolla a fette; saltare brevemente.
4. Unire peperoncino rosso, peperone verde e zenzero.
5. Aggiungere i pomodori a pezzi, coprire e cuocere a fuoco medio-basso finché non si disfano in salsa.
6. Insaporire con salsa di soia chiara, aceto e dado di pollo; cuocere finché il manzo è tenero.', '1. 牛肉块用白胡椒粉和盐腌制10分钟。
2. 锅中热油，炒牛肉至水分收干，加料酒。
3. 加入花椒（或五香粉）和洋葱片，略炒。
4. 加入红尖椒、青椒和姜片。
5. 加入西红柿块，盖锅中小火炖至软烂成汁。
6. 加生抽、醋和鸡精调味，炖至牛肉软烂。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T15:30:29.902776+00:00'),
  ('ffbf7ae2-7f0f-4988-809a-35fb687860bc', 'Beef Flatbread (Makes 6)', NULL, '牛肉泡泡饼（6个）', '1. Mix water, yeast, and sugar; combine with flour to form a dough. Ferment until doubled, then divide into 6 portions.
2. Flatten each portion, sprinkle with five-spice and salt, spread with beef filling, roll up, and seal.
3. Sprinkle top with sesame seeds, spray with oil, and rest 10 minutes.
4. Flatten the dough and pan-fry in hot oil until set.
5. Transfer to the oven and bake at 180°C (350°F) for 5–10 minutes until puffed and golden.', '1. Mescolare acqua, lievito e zucchero; unire alla farina per formare l''impasto. Far lievitare finché raddoppia, poi dividere in 6 porzioni.
2. Appiattire ogni porzione, cospargere di cinque spezie e sale, spalmare il ripieno di manzo, arrotolare e sigillare.
3. Cospargere di semi di sesamo, spruzzare con olio e riposare 10 minuti.
4. Appiattire l''impasto e friggere in olio caldo finché rassodato.
5. Trasferire in forno e cuocere a 180°C per 5-10 minuti finché gonfio e dorato.', '1. 水、酵母和糖混合，与面粉揉成面团，发酵至两倍大后分成6份。
2. 面团擀开，撒五香粉和盐，铺上牛肉馅，卷起并封口。
3. 表面撒芝麻，喷油，静置10分钟。
4. 压扁面饼，热油煎至定型。
5. 放入烤箱180°C烤5-10分钟，至鼓起金黄即可。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T15:32:51.671004+00:00'),
  ('fb9b53d7-c01c-4001-baec-baefff0191bd', 'Spinach Mushroom Egg Toast', 'Toast con Spinaci, Funghi e Uova', '蘑菇菠菜煎蛋吐司', '1. Sauté the mushrooms in butter until golden, then add the spinach and wilt.
2. Toast the bread slices.
3. Scramble or fry the eggs, seasoning with salt and pepper.
4. Top the toast with the mushroom-spinach mix and eggs; add cheese if desired.', '1. Soffriggere i funghi nel burro finché dorati, poi aggiungere gli spinaci e farli appassire.
2. Tostare le fette di pane.
3. Strapazzare o friggere le uova, condendo con sale e pepe.
4. Guarnire il toast con il mix di funghi e spinaci e le uova; aggiungere formaggio a piacere.', '1. 黄油炒香蘑菇至金黄，加入菠菜炒软。
2. 面包片烤脆。
3. 鸡蛋炒散或煎熟，加盐和胡椒调味。
4. 烤面包上铺蘑菇菠菜和鸡蛋，可加芝士。', '2026-07-24T19:05:12.519336+00:00', '2026-07-31T14:57:45.512466+00:00'),
  ('83034d7b-ed09-467a-9cff-07fb056be198', 'Gimbap', 'Gimbap (Rotolo di riso coreano con alga nori)', '紫菜包饭', 'Cook the white rice. Once cooked, fluff it with a rice paddle or fork and let it cool slightly.
Beat the eggs, then cook them into a thin omelette in a frying pan. Let it cool before cutting into thin strips.
Lightly sauté the spinach until just cooked.
Cut the cucumber into long strips and remove the seeds.
Mix the tuna with mayonnaise. Add chili oil if desired.
Place a sheet of plastic wrap over a bamboo sushi mat. Lay down the nori sheet, spread the rice evenly, then arrange the fillings. Roll tightly.
Brush the finished sushi roll with sesame oil. Slice with a sharp knife and pack into a lunch box.', 'Cuocere il riso bianco. Una volta cotto, sgranarlo delicatamente e lasciarlo intiepidire.
Sbattere le uova e preparare una frittata sottile in una padella. Lasciarla raffreddare e tagliarla a striscioline.
Saltare leggermente gli spinaci fino a quando sono appena cotti.
Tagliare il cetriolo a bastoncini lunghi ed eliminare i semi.
Mescolare il tonno con la maionese. Aggiungere olio al peperoncino, se desiderato.
Rivestire una stuoia per sushi con della pellicola trasparente. Disporre nell''ordine l''alga nori, il riso e i vari ingredienti, quindi arrotolare ben stretto.
Spennellare il rotolo con olio di sesamo. Tagliare a fette con un coltello ben affilato e sistemare nel contenitore.', '煮白米饭，焖熟后打散，稍微放凉。
鸡蛋打匀，平底锅煎成薄蛋饼，放凉后切成细丝。
菠菜稍微炒熟。
黄瓜切成长条，并去除瓜瓤。
将金枪鱼和蛋黄酱拌匀，可根据口味加入辣椒油。
在寿司帘上铺一层保鲜膜，依次放上紫菜、米饭和各项配料，卷紧成型。
成品表面刷一层芝麻油，用锋利的刀切片后装盒。', '2026-07-31T14:43:01.82544+00:00', '2026-07-31T14:43:01.82544+00:00'),
  ('5b17b841-b55f-4e1c-8fe7-f2afd359dd5b', 'Pesto Pasta', NULL, NULL, 'cook pesto pasta', NULL, NULL, '2026-07-31T17:27:28.473808+00:00', '2026-07-31T17:28:33.72072+00:00'),
  ('a401c3b7-4910-4e0f-8a93-91981ddbf17b', 'Salad', NULL, NULL, 'make salad', NULL, NULL, '2026-07-31T17:31:08.787715+00:00', '2026-07-31T17:31:08.787715+00:00'),
  ('75e6d13f-ce5a-42f2-8d38-cee5ab1057ad', 'indian curry', NULL, NULL, 'cook curry', NULL, NULL, '2026-07-31T17:34:48.447947+00:00', '2026-07-31T17:34:48.447947+00:00'),
  ('fddfcc38-68fb-4968-a412-1a5a9e6c4f4b', 'fish fingers', NULL, NULL, 'cook', NULL, NULL, '2026-07-31T17:37:20.522376+00:00', '2026-07-31T17:37:20.522376+00:00'),
  ('d26b302e-7d65-4ff3-a460-226d43e38e38', 'Giga salad', NULL, NULL, 'make salad', NULL, NULL, '2026-07-31T17:41:23.637404+00:00', '2026-07-31T17:41:23.637404+00:00')
ON CONFLICT DO NOTHING;

-- ingredient_lines: 340 row(s)
INSERT INTO public.ingredient_lines (id, recipe_id, sort_order, quantity, unit, name_en, name_it, name_zh) VALUES
  ('000e970d-c15f-4e53-b335-852214095858', 'dabeccd5-3978-422b-b9aa-0b29c73c7696', 2, 400, 'g', 'Crushed tomatoes', 'pomodori pelati', '番茄碎'),
  ('00cddddf-43e2-4d74-a9cc-a7aa1f3386b1', 'c4cba2ab-0745-49be-8d33-1a40e8f12733', 3, 1, 'tbsp', 'Sweet bean sauce', 'Salsa di fagioli dolce (tianmianjiang)', '甜面酱'),
  ('01a862cb-96ec-475b-9573-26212b3db59a', 'afc9e9f8-7f34-4279-824d-72c4de3dd3ae', 8, NULL, NULL, 'Sesame seeds, to garnish', 'Semi di sesamo, per guarnire', '芝麻，装饰用'),
  ('01d3cd88-9a49-4653-8124-a9a388210e14', 'ffbf7ae2-7f0f-4988-809a-35fb687860bc', 2, NULL, NULL, 'Toppings/seasoning: five-spice powder, salt, sesame seeds, cooking oil', 'Guarnizione/condimento: cinque spezie, sale, semi di sesamo, olio da cucina', '调味：五香粉、盐、芝麻、食用油'),
  ('02c4efac-5442-4b70-a872-979feb4fd572', 'dabeccd5-3978-422b-b9aa-0b29c73c7696', 0, 1, NULL, 'Eggplant', 'melanzana', '茄子'),
  ('038ec083-f211-4f82-9b74-4b0a557799e8', '8aab987f-e74f-4257-b444-88840cfc08e7', 3, 0.5, 'tsp', 'Black pepper', 'Pepe nero', '黑胡椒'),
  ('059a72f8-eb28-4a18-8977-97514bb937d7', '649a849b-7f30-4fd0-b3a0-8f342d787258', 7, 0.5, 'tsp', 'Salt', 'Sale', '盐'),
  ('063527c3-1dd1-412d-829a-fcbaca91eb22', '3c267030-67ce-43e5-9281-9db7efe42c47', 1, 2, 'tbsp', 'Light soy sauce', 'Salsa di soia chiara', '生抽'),
  ('066f97bc-5d69-4e59-939d-2eeff77c5b66', '10a4ac78-9fbd-44be-b090-fea864147004', 7, NULL, NULL, 'Japanese mayonnaise', 'Maionese giapponese', '日式蛋黄酱'),
  ('06da4e96-d98c-4a80-b129-9e6380b653ac', '80559425-37f4-407c-8bc8-3dbe089dfbb4', 4, NULL, NULL, 'Salt and pepper, to taste', 'Sale e pepe, q.b.', '盐和胡椒 – 适量'),
  ('06e27e55-5f88-4836-8da9-461767f042ea', 'd26b302e-7d65-4ff3-a460-226d43e38e38', 3, 1, NULL, 'Tomato', NULL, NULL),
  ('074c1957-d0aa-451e-8302-f1a4bb9ff1e4', '3e5c3e83-6295-4632-8e3d-4794a0878f52', 5, 3, 'tbsp', 'Vegetable oil', 'Olio vegetale', '食用油'),
  ('07cc9f2d-842c-4067-9bd9-313dd65168a4', 'f7bd4c0d-064a-4b1e-9665-ed22c8acf58e', 5, 0.5, NULL, 'Onion', 'Cipolla', '洋葱 – 半个，切丁'),
  ('07d6bf31-bf18-465c-ac21-0fc5c2ffa603', 'c4cba2ab-0745-49be-8d33-1a40e8f12733', 7, NULL, NULL, 'Optional: 1 tomato, diced, and 1 tbsp Shaoxing wine', 'Facoltativo: 1 pomodoro a cubetti e 1 cucchiaio di vino Shaoxing', '可选：西红柿1个切丁，黄酒1汤匙'),
  ('08fde601-059e-4b96-af77-f8ada13e4c07', 'd2b65202-4448-42f8-a753-971848907ee7', 1, 1, NULL, 'Onion', 'Cipolla', '洋葱'),
  ('0a60af30-3b4a-494b-99ec-a7a254933adf', '2cd87c6d-a521-4edf-8b5d-a49937b1a486', 6, 1, 'tbsp', 'Light soy sauce', 'Salsa di soia chiara', '生抽'),
  ('0a8dc475-9670-4c73-b1d9-c522bdc2473a', '649a849b-7f30-4fd0-b3a0-8f342d787258', 1, 250, 'g', 'Pork mince', 'Carne di maiale macinata', '猪肉末'),
  ('0ac8bfa8-84c8-4d9c-81a2-eedc1659d9bd', 'd0051fdc-c510-4cb6-8b48-0484f54ace7f', 3, 100, 'g', 'Flour', 'Farina', '面粉'),
  ('0aff692f-8a28-4e83-9f1c-d5c4cea5604e', 'c4a634f8-1a7f-4c88-a7ae-5257bd48ee8f', 1, 3, 'large', 'Onions', 'Cipolle', '洋葱'),
  ('0bf0521f-6bae-438e-94aa-20679470acf3', '50cd1469-2bff-4126-ae2b-f542cb2bc9d1', 7, 500, 'ml', 'Chicken broth', 'Brodo di pollo', '鸡汤'),
  ('0c6a217f-b72c-4dad-96db-d2a22b1f9c48', '10a4ac78-9fbd-44be-b090-fea864147004', 5, 100, 'g', 'Pork belly slices', 'Fette di pancetta di maiale', '五花肉片'),
  ('0c9b02df-5af3-48bf-a814-496af3caba84', '649a849b-7f30-4fd0-b3a0-8f342d787258', 9, NULL, NULL, 'Dried seaweed and spring onion, for the soup', 'Alga secca e cipollotto, per la zuppa', '紫菜和葱花，用于汤底'),
  ('0d20ed0f-b28a-44b1-aae6-dcbefbff4adb', 'a5a56f0a-622e-402c-9534-0f8459ecb316', 1, 1, 'cup', 'Thai basil leaves', 'Foglie di basilico thai', '泰式罗勒叶'),
  ('0dc1f3c8-79be-448d-bbf8-5b873619c553', '7be9dec5-9bd6-48ec-bf2c-a69d83925b94', 0, 300, 'g', 'Napa cabbage', 'Cavolo cinese', '大白菜'),
  ('0faf122f-c081-486e-86e6-03a0bc1ae325', 'afc9e9f8-7f34-4279-824d-72c4de3dd3ae', 3, 2, 'tbsp', 'Chinese black vinegar', 'Aceto nero cinese', '香醋'),
  ('1040be86-7d79-4d4b-afe2-415e2a3fb633', 'f3fb1c2f-77f2-4a26-89e0-b58386f8541b', 2, 2, 'tbsp', 'Hot pot base paste', 'Pasta base per hot pot', '火锅底料'),
  ('1175f57b-ea7a-40e7-82c8-7f2cdde5e1eb', '362dfadc-d169-4e97-ac18-bc1d4b56f829', 3, 2, 'clove', 'Garlic', 'Aglio', '大蒜'),
  ('11d4a8f2-fd32-4fbb-8e61-54175ea26fbd', 'fb9b53d7-c01c-4001-baec-baefff0191bd', 4, 1, 'tbsp', 'Butter', 'Burro', '黄油'),
  ('1256c251-b596-4ba6-b795-c21311074704', '36e9f24c-e9af-4b1d-91d4-23f2ddf65b26', 1, 1, NULL, 'Onion', 'Cipolla', '洋葱'),
  ('129a1fec-eff2-48c3-8ee8-212886c7190e', '8583796f-02cb-4279-bb46-8de8ad08f24f', 7, 3, 'slice', 'Ginger', 'Zenzero', '姜'),
  ('134154ac-bafc-49f0-912c-a7f9e9e710d0', '5014518e-4871-4313-a7cf-e689ef25c5d8', 0, 2, NULL, 'Bread slices', 'Fette di pane', '面包片'),
  ('138ea29a-02c7-4978-a7a0-3ee122bd3afe', 'b0db6fcc-db48-4ad3-8a00-0b164c5cf7ba', 4, NULL, NULL, 'Ginger', 'Zenzero, a fette', '姜片'),
  ('1398874a-0c47-4df5-8ecb-3a031aaea556', '0ee0dfd9-5018-4a6e-b072-b27ac82fc5e4', 4, 1, 'tsp', 'Ginger', 'Zenzero', '姜末'),
  ('14c4497f-b95c-4e77-a6fe-eb38e2d9b2e3', 'c4cba2ab-0745-49be-8d33-1a40e8f12733', 0, 200, 'g', 'Noodles', 'Noodles', '面条'),
  ('19501c70-d5fd-4283-a966-3831d253ec4c', '5014518e-4871-4313-a7cf-e689ef25c5d8', 3, NULL, NULL, 'Cucumber', 'Cetriolo, a fette sottili', '黄瓜，切薄片'),
  ('19d707ee-c186-4a97-b547-a0d208806164', '25df804f-1f25-4a9a-8331-345102892d14', 3, 1, NULL, 'Carrot', 'Carota', '胡萝卜'),
  ('1a4d885d-4da0-4181-800d-4156196b96c9', '5014518e-4871-4313-a7cf-e689ef25c5d8', 2, 1.5, 'tbsp', 'Mayonnaise', 'Maionese', '蛋黄酱'),
  ('1b07bbba-fc49-4b56-bf8b-21d4a07387b3', 'd2b65202-4448-42f8-a753-971848907ee7', 2, 2, 'clove', 'Garlic', 'Aglio', '大蒜'),
  ('1bd09bba-6693-4b3a-b029-3e9807dc4e3a', 'a5a56f0a-622e-402c-9534-0f8459ecb316', 5, NULL, NULL, 'Fried egg', 'Uovo fritto', '煎蛋'),
  ('1cfd4900-a038-4940-a685-0160ca0ef626', '50cd1469-2bff-4126-ae2b-f542cb2bc9d1', 1, 150, 'g', 'Pickled mustard greens', 'Verdura senape sottaceto', '酸菜'),
  ('1d8137cc-927e-4d40-b5e4-575b05cc1818', 'b0db6fcc-db48-4ad3-8a00-0b164c5cf7ba', 1, 250, 'ml', 'Coca-Cola', 'Coca-Cola', '可乐'),
  ('1e078b86-97f2-42c8-8b8a-9fa84c2b1d45', '7be9dec5-9bd6-48ec-bf2c-a69d83925b94', 6, 1, 'tsp', 'Cornstarch', 'Amido di mais', '淀粉'),
  ('1e70e808-c943-4ed7-8a13-82c0031f7d40', '7be9dec5-9bd6-48ec-bf2c-a69d83925b94', 2, 2, 'clove', 'Garlic', 'Aglio', '大蒜'),
  ('1ee3fabe-361d-40a7-aae9-c1b9cbb4e0ee', '0ee0dfd9-5018-4a6e-b072-b27ac82fc5e4', 8, 0.25, 'tsp', 'White pepper', 'Pepe bianco', '白胡椒'),
  ('1fbd61f6-3ca4-4829-91dd-29db0cf9eff3', '23ec6c3a-2e44-47b7-86ea-c2368017ef87', 5, NULL, NULL, 'Lettuce leaves', 'Foglie di lattuga', '生菜叶'),
  ('201919a8-bb01-4536-9364-3c762f7b3139', 'd26b302e-7d65-4ff3-a460-226d43e38e38', 1, 1, NULL, 'Carrot', NULL, NULL),
  ('20217387-8c97-4199-b84b-7c4fcd09c3ab', 'ffbf7ae2-7f0f-4988-809a-35fb687860bc', 0, NULL, NULL, 'Dough: 400g flour, 310g water, 5g active dry yeast, 10g sugar', 'Impasto: 400g farina, 310g acqua, 5g lievito secco attivo, 10g zucchero', '面团：面粉400g，水310g，酵母5g，糖10g'),
  ('20263080-c542-4465-ad5b-7c2158b80165', '0ee0dfd9-5018-4a6e-b072-b27ac82fc5e4', 3, 2, NULL, 'Spring onion', 'Cipollotto', '葱'),
  ('21975845-ea3a-4f0a-9358-c3cbe652f855', '73ffd515-6f58-400d-9f93-cc85d5e95e09', 4, NULL, NULL, 'Parmesan cheese', 'Parmigiano', '帕玛森芝士'),
  ('22ccf37e-2325-4ade-9097-e4bdb193d652', '2cd87c6d-a521-4edf-8b5d-a49937b1a486', 1, 1, NULL, 'Potato', 'Patata', '土豆'),
  ('2355b420-1f56-4057-84f1-3607ea0a1eb5', 'a401c3b7-4910-4e0f-8a93-91981ddbf17b', 1, 1, NULL, 'Carrot', NULL, NULL),
  ('23cdf79e-24ac-49dc-bd92-d874157c1bcb', '51b28ac8-1825-4c1d-8b52-59d133482327', 4, NULL, NULL, 'Salt and pepper, to taste', 'Sale e pepe, q.b.', '盐和胡椒 – 适量'),
  ('24789930-b042-44cc-8f92-5766ae0269c1', 'a0558b17-47a0-442d-973e-a199cd4d5a53', 1, 2, 'tbsp', 'Sesame paste', 'Pasta di sesamo', '芝麻酱'),
  ('24fcf2fc-c3b6-443b-99d5-b7d07aedaf02', '8583796f-02cb-4279-bb46-8de8ad08f24f', 1, 0.5, 'tsp', 'White pepper powder', 'Pepe bianco in polvere', '白胡椒粉'),
  ('2502ba08-9840-4a39-9fdd-17d600dbbc85', 'd0051fdc-c510-4cb6-8b48-0484f54ace7f', 0, 100, 'g', 'Kimchi', 'Kimchi', '泡菜'),
  ('25388287-f7df-41f2-b24d-865c729f4746', '75e6d13f-ce5a-42f2-8d38-cee5ab1057ad', 1, NULL, NULL, 'Meat', NULL, NULL),
  ('26d162f7-1b6f-4bc4-bb95-83b67ce5e9f2', '80559425-37f4-407c-8bc8-3dbe089dfbb4', 5, NULL, NULL, 'Olive oil', 'Olio d''oliva', '橄榄油'),
  ('26ddb4e1-e6e6-4110-9c31-9ab3bc6a3939', 'd26b302e-7d65-4ff3-a460-226d43e38e38', 5, 1, NULL, 'Tuna tin', NULL, NULL),
  ('26e2dc35-ce3d-4a69-961e-12310cb6c548', '8d4f8b79-51a8-4444-a292-419bdfe4ee52', 4, 1, 'tbsp', 'Oyster sauce', 'Salsa di ostriche', '蚝油'),
  ('2723d828-60a5-4602-b57e-b2d83536a52b', 'd26b302e-7d65-4ff3-a460-226d43e38e38', 6, 2, NULL, 'Eggs', NULL, NULL),
  ('2798b13e-fc09-4fdb-8af4-c47a24c9ea3d', 'f580aaf8-d659-4fe2-9f33-134c8bcc936c', 4, 200, 'g', 'Pork or beef mince', 'Carne di maiale o manzo macinata', '猪肉或牛肉末'),
  ('283100a1-3abc-479d-a160-674b28ebcc84', 'c4cba2ab-0745-49be-8d33-1a40e8f12733', 1, 200, 'g', 'Pork mince', 'Carne di maiale macinata', '猪肉末'),
  ('28558f87-8acf-4c77-a3a2-49476b8cece6', 'f580aaf8-d659-4fe2-9f33-134c8bcc936c', 3, NULL, NULL, 'Salt – a pinch', 'Sale – un pizzico', '盐 – 少许'),
  ('287c24a2-a1b8-48a1-bc0d-899d48033fbe', '10a4ac78-9fbd-44be-b090-fea864147004', 1, 100, 'g', 'Flour', 'Farina', '面粉'),
  ('29d81583-0a15-41b2-80ba-655c5daa3781', 'f1718b64-015b-4014-b817-d9b7afa700cd', 6, 1, NULL, 'Egg', 'uovo', '鸡蛋'),
  ('2aa62cdc-b611-4f68-a8bf-5d4965f586c6', 'f3fb1c2f-77f2-4a26-89e0-b58386f8541b', 1, 2, 'litre', 'Water', 'Acqua', '水'),
  ('2b823068-922f-4744-b710-fc3dbba88f8c', 'fb9b53d7-c01c-4001-baec-baefff0191bd', 5, NULL, NULL, 'Salt and pepper, to taste', 'Sale e pepe, q.b.', '盐和胡椒 – 适量'),
  ('2b9eb9a2-ae3c-4d8e-8aea-c967c8a89d86', '50cd1469-2bff-4126-ae2b-f542cb2bc9d1', 3, NULL, NULL, 'Ginger', 'Zenzero', '姜'),
  ('2c0c23d4-28d5-4223-b49c-75b7db7f5f07', 'f1718b64-015b-4014-b817-d9b7afa700cd', 1, 0.5, 'tsp', 'Baking powder', 'Lievito in polvere', '泡打粉'),
  ('2c222271-866f-4b3e-993b-3ff02dbad015', '23ec6c3a-2e44-47b7-86ea-c2368017ef87', 4, 0.5, 'tsp', 'Garlic powder', 'Aglio in polvere', '蒜粉'),
  ('2cda923b-c330-485a-be18-7a342939e57b', '649a849b-7f30-4fd0-b3a0-8f342d787258', 8, 1, 'litre', 'Chicken or pork broth', 'Brodo di pollo o maiale', '鸡汤或猪骨汤'),
  ('2d17d98f-746d-4c4e-a11b-3eb0e23c49d6', '3e5c3e83-6295-4632-8e3d-4794a0878f52', 4, 4, NULL, 'Spring onions', 'Cipollotti', '葱'),
  ('2e84f44a-9eaa-4edd-99c0-866a60b8061a', '0ee0dfd9-5018-4a6e-b072-b27ac82fc5e4', 7, 0.5, 'tsp', 'Salt', 'Sale', '盐'),
  ('2ee4d6ef-5c0c-4b6f-8716-43d111409bc2', 'f3fb1c2f-77f2-4a26-89e0-b58386f8541b', 3, 200, 'ml', 'Whole milk', 'Latte intero', '全脂牛奶'),
  ('3225f8d2-7594-4ae1-b86d-3d70fa6d9759', 'dabeccd5-3978-422b-b9aa-0b29c73c7696', 1, 2, NULL, 'Zucchini', 'zucchine', '西葫芦'),
  ('32e98e29-114c-4d31-b299-e9a026c60627', 'ffbf7ae2-7f0f-4988-809a-35fb687860bc', 1, NULL, NULL, 'Filling: 300g minced beef, 1 tbsp light soy sauce, 1 tbsp chopped chili bean paste, 1 tsp sesame oil', 'Ripieno: 300g manzo macinato, 1 cucchiaio salsa di soia chiara, 1 cucchiaio pasta di fagioli piccante tritata, 1 cucchiaino olio di sesamo', '馅料：牛肉末300g，生抽1汤匙，红油豆瓣1汤匙，香油1茶匙'),
  ('345a2470-6af3-4306-a69e-089a308a0f3b', 'ccd830f3-bcd7-44f9-9216-698daf252e7f', 2, 100, 'g', 'Spinach', 'Spinaci', '菠菜'),
  ('34a9d1a0-dde6-4bb0-ac62-a137883265f5', '83034d7b-ed09-467a-9cff-07fb056be198', 4, 1, 'can', 'Tuna', NULL, '金枪鱼'),
  ('353d98fc-2886-4cc6-a788-1249707b491f', '8aab987f-e74f-4257-b444-88840cfc08e7', 4, 0.25, 'tsp', 'White pepper', 'Pepe bianco', '白胡椒'),
  ('35cd5d59-80f1-45e2-94ef-b142c5a7a779', '50cd1469-2bff-4126-ae2b-f542cb2bc9d1', 0, 300, 'g', 'Fish fillet', 'Filetto di pesce', '鱼片'),
  ('362c70c0-e713-4953-aac2-6b8b99195cc5', '0ee0dfd9-5018-4a6e-b072-b27ac82fc5e4', 0, 40, NULL, 'Dumpling wrappers', 'Sfoglie per ravioli', '饺子皮'),
  ('38f8d141-cebe-4e67-910e-9d0d19a560f2', 'b0db6fcc-db48-4ad3-8a00-0b164c5cf7ba', 2, 1.5, 'tbsp', 'Light soy sauce', 'Salsa di soia chiara', '生抽'),
  ('39d60271-34c6-4784-9509-fc067db74d97', 'ccd830f3-bcd7-44f9-9216-698daf252e7f', 5, NULL, NULL, 'Mushrooms', 'Funghi, a fette', '蘑菇，切片'),
  ('3a6b9b51-f670-480e-ab2d-bae343544e8d', 'ccd830f3-bcd7-44f9-9216-698daf252e7f', 8, NULL, NULL, 'Sesame oil', 'Olio di sesamo', '香油'),
  ('3a76e951-db97-4f90-881d-e43a8458e5bd', 'fb9b53d7-c01c-4001-baec-baefff0191bd', 0, 2, NULL, 'Bread slices', 'Fette di pane', '面包片'),
  ('3a8a0e3b-524c-4c2a-80ae-bbb4003ba0df', 'f3fb1c2f-77f2-4a26-89e0-b58386f8541b', 0, 500, 'g', 'Pork or beef leg bones', 'Ossa di gamba di maiale o manzo', '猪/牛棒骨'),
  ('3abedffb-cdc0-4ced-9665-9dcd16cea055', 'e0773218-924c-43ae-9744-6c4711d2a305', 4, 1, NULL, 'Egg', NULL, NULL),
  ('3b552d13-6e2d-464b-bd48-13dac0121d68', 'f7bd4c0d-064a-4b1e-9665-ed22c8acf58e', 1, 200, 'g', 'Sliced mushrooms', 'Funghi a fette', '蘑菇片'),
  ('3ca7085a-ccc0-4b80-a4c8-1b6f393b5965', '362dfadc-d169-4e97-ac18-bc1d4b56f829', 4, 1, 'tbsp', 'Chili flakes or chili oil', 'Peperoncino in fiocchi o olio piccante', '辣椒碎或辣椒油'),
  ('3d9e0a01-2e0c-4612-89a1-551f67409a6d', '362dfadc-d169-4e97-ac18-bc1d4b56f829', 5, 1, 'tbsp', 'Light soy sauce', 'Salsa di soia chiara', '生抽'),
  ('3da7bde2-90ae-4486-8f1f-62d26ba60338', 'ccd830f3-bcd7-44f9-9216-698daf252e7f', 6, NULL, NULL, 'Fried egg', 'Uovo fritto', '煎蛋'),
  ('3e6aab5b-f90f-4873-902f-c0a85b809e50', '2cd87c6d-a521-4edf-8b5d-a49937b1a486', 2, 5, NULL, 'Dried chilies', 'Peperoncini secchi', '干辣椒'),
  ('3f493382-e0bc-4355-9422-64ea3513e226', '362dfadc-d169-4e97-ac18-bc1d4b56f829', 2, 2, NULL, 'Eggs', 'Uova', '鸡蛋'),
  ('3fecc3e6-d923-4769-ae72-e5d936c24d1a', '3c267030-67ce-43e5-9281-9db7efe42c47', 8, 400, 'ml', 'Warm water', 'Acqua tiepida', '温水'),
  ('40e18f85-8967-4603-ae46-5569dde429d4', '36e9f24c-e9af-4b1d-91d4-23f2ddf65b26', 0, 300, 'g', 'Beef or pork mince', 'Carne di manzo o maiale macinata', '牛肉或猪肉末'),
  ('4151b40d-eeaf-4490-a695-765cf1c3b68e', 'e7c9789d-a466-482c-bd1d-ab249bd90017', 3, 1, 'tsp', 'Ground cumin', NULL, NULL),
  ('42f4d227-c6e0-4d16-b7b0-b5153ff68236', 'dabeccd5-3978-422b-b9aa-0b29c73c7696', 3, 1, NULL, 'Onion', 'cipolla', '洋葱'),
  ('435845e0-4b3f-47e2-8862-4b4183f01b3d', '66d3d127-0a89-468d-a7c8-7a24a797a428', 3, NULL, NULL, 'Black pepper', 'Pepe nero', '黑胡椒'),
  ('457d8f32-1406-4568-b231-1ef7326f6903', '713d28b7-eb61-49c7-ad12-b5102fdc1c0a', 3, NULL, NULL, 'Lettuce', 'Lattuga', '生菜'),
  ('45fd0d52-295a-4e9c-9139-b42c133540c2', 'a5a56f0a-622e-402c-9534-0f8459ecb316', 0, 200, 'g', 'Pork or chicken mince', 'Maiale o pollo macinato', '猪肉或鸡肉末'),
  ('463902d3-3199-4bd6-9ead-7e5409fbed22', '73ffd515-6f58-400d-9f93-cc85d5e95e09', 0, 250, 'g', 'Pasta', 'Pasta', '意面'),
  ('464bc33e-6008-423d-83c7-b80d5c2356e1', '2070432b-ef6a-49cf-8f38-0126c3f913e8', 4, 150, 'ml', 'Whole milk or cream', 'Latte intero o panna', '全脂牛奶或奶油'),
  ('4730c0ef-5eee-4aae-802b-8b9cb02cd586', 'bcd8ce3e-ca1f-467f-953e-b8d22be8c0a2', 1, NULL, NULL, 'Thinly sliced beef or lamb', 'Manzo o agnello a fette sottili', '牛肉或羊肉薄片'),
  ('4972876f-9573-48a7-bf3d-8a77291a9155', '66d3d127-0a89-468d-a7c8-7a24a797a428', 2, NULL, NULL, 'Cucumber', 'Cetriolo, a fette sottili', '黄瓜，切薄片'),
  ('4adc2839-a453-4bce-805f-0303b496b929', '649a849b-7f30-4fd0-b3a0-8f342d787258', 4, 1, 'tsp', 'Ginger', 'Zenzero', '姜末'),
  ('4b28d220-627c-425d-8e43-5a15930219df', 'afc9e9f8-7f34-4279-824d-72c4de3dd3ae', 1, 2, 'tbsp', 'Light soy sauce', 'Salsa di soia chiara', '生抽'),
  ('4bfe5b7f-2cf6-4c62-8fc3-121f9a68ac4d', '5014518e-4871-4313-a7cf-e689ef25c5d8', 1, 2, NULL, 'Hard-boiled eggs', 'Uova sode', '水煮蛋'),
  ('4c3f2124-57a5-4920-a8a0-0b0ac8d4fabd', '8d4f8b79-51a8-4444-a292-419bdfe4ee52', 1, 200, 'g', 'Noodles', 'Noodles', '面条'),
  ('4d81508d-302c-460a-ae50-a5aeccbd15b0', 'b0db6fcc-db48-4ad3-8a00-0b164c5cf7ba', 0, 8, NULL, 'Chicken wings', 'Ali di pollo', '鸡翅'),
  ('4f4e9cc2-b50b-4352-846c-d466d25e068f', 'd2b65202-4448-42f8-a753-971848907ee7', 6, 1, 'handful', 'Coriander (cilantro)', 'Coriandolo', '香菜'),
  ('4fee4f37-3165-43bb-b06a-f6182b994a94', '0a8fde52-3547-43d1-a53c-3dbd74608b2f', 4, 150, 'g', 'Shredded mozzarella', 'Mozzarella grattugiata', '马苏里拉芝士碎'),
  ('513daad2-c940-47d9-9675-38df149d6204', 'fb9b53d7-c01c-4001-baec-baefff0191bd', 3, 1, 'handful', 'Spinach', 'Spinaci', '菠菜'),
  ('519e8557-b925-4040-8f2d-160a3db0df19', '10a4ac78-9fbd-44be-b090-fea864147004', 0, 300, 'g', 'Cabbage', 'Cavolo', '卷心菜'),
  ('51cdb1c2-5b7a-4f1f-affb-013994b4b059', '8aab987f-e74f-4257-b444-88840cfc08e7', 1, 2, NULL, 'Green chili peppers', 'Peperoncini verdi', '青椒'),
  ('526ced04-8d79-4e39-b95b-9ac7f94c9cfc', 'e7c9789d-a466-482c-bd1d-ab249bd90017', 0, 4, NULL, 'Egg', NULL, NULL),
  ('52a0c27f-52be-4df2-a8ef-72d443923f06', '8583796f-02cb-4279-bb46-8de8ad08f24f', 3, 1, 'tbsp', 'Cooking wine', 'Vino da cucina', '料酒'),
  ('53f0a2bf-aedc-468d-9385-dca44c62dd54', 'a5a56f0a-622e-402c-9534-0f8459ecb316', 3, 1, 'tbsp', 'Soy sauce', 'Salsa di soia', '酱油'),
  ('55aa3681-8217-4eda-8183-1c6888ddef1e', '0a8fde52-3547-43d1-a53c-3dbd74608b2f', 2, 200, 'g', 'Fresh spinach', 'Spinaci freschi', '新鲜菠菜'),
  ('55fec401-647a-4ddc-b60c-a6b7f47be6f6', 'fddfcc38-68fb-4968-a412-1a5a9e6c4f4b', 0, NULL, NULL, 'Fish fingers', NULL, NULL),
  ('5631dd12-09f3-4c47-8746-21a863a61a6e', 'abeed08e-0f0f-4985-8e96-1fb99e8980f6', 2, 3, 'tbsp', 'Olive oil', 'olio d''oliva', '橄榄油'),
  ('5655529e-de52-4479-8126-9ee42b7c4482', 'c4cba2ab-0745-49be-8d33-1a40e8f12733', 2, 2, 'clove', 'Garlic', 'Aglio', '大蒜'),
  ('567c12b4-8dc2-4a86-ad33-75528d37ca10', '362dfadc-d169-4e97-ac18-bc1d4b56f829', 1, 2, 'large', 'Tomatoes', 'Pomodori', '西红柿'),
  ('56fe0021-a71b-4011-8a51-b3ebe651d36b', 'a4bf6877-c7e4-40f3-9bab-0af726562335', 1, 2, 'tbsp', 'Doubanjiang', 'doubanjiang', '豆瓣酱'),
  ('57640d46-b021-494a-b7a7-6e307d7043bc', 'afc9e9f8-7f34-4279-824d-72c4de3dd3ae', 0, 500, 'g', 'Pork ribs', 'Costine di maiale', '排骨'),
  ('57b16d58-5222-4069-8ad9-970f01c7d201', 'a0558b17-47a0-442d-973e-a199cd4d5a53', 3, 1, 'tbsp', 'Light soy sauce', 'Salsa di soia chiara', '生抽'),
  ('5831d06b-e35a-4da8-8d6e-341b0488e683', 'f3fb1c2f-77f2-4a26-89e0-b58386f8541b', 6, NULL, NULL, 'Assorted greens, mushrooms, meatballs, and noodles', 'Verdure miste, funghi, polpette e noodles', '各类蔬菜、蘑菇、丸子和面条'),
  ('58c51122-e41a-4cbd-aa65-ffd407dcee65', '73ffd515-6f58-400d-9f93-cc85d5e95e09', 7, NULL, NULL, 'Salt and pepper, to taste', 'Sale e pepe, q.b.', '盐和胡椒 – 适量'),
  ('59465a79-937d-465b-9c32-99dee52aa8c6', 'a401c3b7-4910-4e0f-8a93-91981ddbf17b', 3, 1, NULL, 'Bell pepper', NULL, NULL),
  ('5a2029d2-9887-4ccc-a236-c4db7cb941a5', 'a0558b17-47a0-442d-973e-a199cd4d5a53', 0, 200, 'g', 'Noodles', 'Noodles', '面条'),
  ('5a5a69b9-7e82-42e3-a7c9-4086e4df74ef', '649a849b-7f30-4fd0-b3a0-8f342d787258', 0, 30, NULL, 'Wonton wrappers', 'Sfoglie per wonton', '馄饨皮'),
  ('5b886296-f805-45cc-84d1-1c6e47b255bf', 'd0051fdc-c510-4cb6-8b48-0484f54ace7f', 2, 3, 'stalk', 'Spring onions', 'Cipollotti', '葱'),
  ('5c396334-da78-4255-b71b-a51dfb87c0f5', '3c267030-67ce-43e5-9281-9db7efe42c47', 3, 1, 'tbsp', 'Oyster sauce', 'Salsa di ostriche', '蚝油'),
  ('5d1803c9-035a-4155-ad5e-05d113e00c01', 'bcd8ce3e-ca1f-467f-953e-b8d22be8c0a2', 5, NULL, NULL, 'Noodles', 'Noodles', '面条'),
  ('5d571599-5bfd-4076-a659-a7da963f4c58', '83034d7b-ed09-467a-9cff-07fb056be198', 5, 20, 'ml', 'Mayonnaise', NULL, '蛋黄酱'),
  ('5d7f8011-7521-4783-aabc-ddb2221608d8', '3c267030-67ce-43e5-9281-9db7efe42c47', 7, NULL, NULL, 'Aromatics: 1 star anise, 1 cinnamon stick, 2 bay leaves, 1 tsp fennel seeds', 'Aromi: 1 anice stellato, 1 stecca di cannella, 2 foglie di alloro, 1 cucchiaino di semi di finocchio', '香料：八角1个，桂皮1根，香叶2片，茴香籽1茶匙'),
  ('5def9877-a5f1-44eb-884a-a972bd8d3709', 'e0773218-924c-43ae-9744-6c4711d2a305', 3, 1, NULL, 'Avocado', NULL, NULL),
  ('5e7025b3-bbed-4a81-8a18-23e7430f23d0', 'd26b302e-7d65-4ff3-a460-226d43e38e38', 0, 1, NULL, 'Cucumber', NULL, NULL),
  ('5f839154-9b98-49f5-bcd4-c11fc2062f54', '36e9f24c-e9af-4b1d-91d4-23f2ddf65b26', 5, 250, 'g', 'Pasta', 'Pasta', '意面'),
  ('5fd3981a-9d35-45b6-9fdb-29f01ca03747', '23ec6c3a-2e44-47b7-86ea-c2368017ef87', 2, 3, 'tbsp', 'Greek yogurt', 'Yogurt greco', '希腊酸奶'),
  ('606f5962-263d-420a-a236-0d5a02608125', '649a849b-7f30-4fd0-b3a0-8f342d787258', 3, 1, NULL, 'Spring onion', 'Cipollotto', '葱'),
  ('611499b1-53ac-4643-8d2e-a9561b6716c9', '80559425-37f4-407c-8bc8-3dbe089dfbb4', 3, 30, 'g', 'Parmesan cheese', 'Parmigiano', '帕玛森芝士'),
  ('6254e58f-ed9a-4b8b-8006-0d7770c61d38', 'f1718b64-015b-4014-b817-d9b7afa700cd', 3, 1, 'pinch', 'Salt', 'Sale', '盐 – 一小撮'),
  ('62e59b4f-0e93-4e28-892c-4ddfe6e25b64', 'ccd830f3-bcd7-44f9-9216-698daf252e7f', 4, 100, 'g', 'Bean sprouts', 'Germogli di soia', '豆芽'),
  ('638b4ee3-044d-4de2-86eb-a76b524f4c8b', '3c267030-67ce-43e5-9281-9db7efe42c47', 2, 2, 'tbsp', 'Cooking wine', 'Vino da cucina cinese', '料酒'),
  ('64d1cf36-7dd9-4532-97e4-d7c2fe13b77a', 'afc9e9f8-7f34-4279-824d-72c4de3dd3ae', 4, 2, 'tbsp', 'Sugar or honey', 'Zucchero o miele', '糖或蜂蜜'),
  ('653e43be-ff7d-48f2-8251-3ddf23173b26', '73ffd515-6f58-400d-9f93-cc85d5e95e09', 1, 2, NULL, 'Courgettes (zucchini)', 'Zucchine', '西葫芦'),
  ('6545af6b-14b8-4146-bde9-394a006abc98', 'c4a634f8-1a7f-4c88-a7ae-5257bd48ee8f', 6, 50, 'ml', 'White wine', 'Vino bianco', '白葡萄酒'),
  ('66085fca-49bf-44b9-8275-9d9cee12156d', 'c4cba2ab-0745-49be-8d33-1a40e8f12733', 4, 1, 'tbsp', 'Dark soy sauce', 'Salsa di soia scura', '老抽'),
  ('66957bc7-f99e-44a0-872c-58261ac2f4d4', 'c4a634f8-1a7f-4c88-a7ae-5257bd48ee8f', 4, NULL, NULL, 'Parmesan cheese', 'Parmigiano grattugiato', '帕玛森芝士，磨碎'),
  ('66aef6bc-04f0-46f7-b35f-124ca85ca4f5', '649a849b-7f30-4fd0-b3a0-8f342d787258', 6, 1, 'tsp', 'Sesame oil', 'Olio di sesamo', '香油'),
  ('685dc464-fb1e-4518-abcf-53acb74df876', '3e5c3e83-6295-4632-8e3d-4794a0878f52', 1, 90, 'ml', 'Hot water', 'Acqua calda', '热水'),
  ('69eb8d3c-470d-44d8-9e63-5da0cb9edf92', 'f7bd4c0d-064a-4b1e-9665-ed22c8acf58e', 3, 30, 'g', 'Butter', 'Burro', '黄油'),
  ('6ac9969c-2630-4aa6-9872-84937704e96d', '10a4ac78-9fbd-44be-b090-fea864147004', 9, NULL, NULL, 'Seaweed flakes', 'Alga in fiocchi', '海苔碎'),
  ('6c18d731-8ff7-4910-98a2-61b2b0acbc39', 'f580aaf8-d659-4fe2-9f33-134c8bcc936c', 2, 3, 'g', 'Yeast', 'Lievito', '酵母'),
  ('6c20e4e6-913e-4a25-b973-8f9235e3853e', '50cd1469-2bff-4126-ae2b-f542cb2bc9d1', 2, NULL, NULL, 'Garlic', 'Aglio', '大蒜'),
  ('6c5952c5-7aab-4246-9c11-daed28d9ec9e', '8583796f-02cb-4279-bb46-8de8ad08f24f', 4, 1, 'tsp', 'Sichuan peppercorns or five-spice powder', 'Pepe di Sichuan o cinque spezie', '花椒或五香粉'),
  ('6ca0e1bc-9ed5-429c-81c7-505cd619b87d', 'afc9e9f8-7f34-4279-824d-72c4de3dd3ae', 6, 3, 'slice', 'Ginger', 'Zenzero', '姜'),
  ('6d0932c5-17ea-45fe-8107-bc665eb79bfe', '8583796f-02cb-4279-bb46-8de8ad08f24f', 5, 0.5, NULL, 'Onion', 'Cipolla', '洋葱 – 半个，切片'),
  ('6ddf11ff-3ede-48a9-ae9a-fd9763f86b1f', 'ccd830f3-bcd7-44f9-9216-698daf252e7f', 3, 1, NULL, 'Carrot', 'Carota', '胡萝卜'),
  ('6ef6efcc-1faf-4333-9ff1-f4d7e645c551', 'e0773218-924c-43ae-9744-6c4711d2a305', 1, 100, 'g', 'Edamame', NULL, NULL),
  ('6f5f2ede-77dc-4973-bf66-20a60a76a399', '10a4ac78-9fbd-44be-b090-fea864147004', 2, 2, NULL, 'Eggs', 'Uova', '鸡蛋'),
  ('6fe35c8d-1fc1-4f7b-a5ba-9a23d3417c54', '8583796f-02cb-4279-bb46-8de8ad08f24f', 6, 1, 'each', 'Red chili and green bell pepper', 'Peperoncino rosso e peperone verde', '红尖椒和青椒 – 各1个，切片'),
  ('6feaa712-fb5d-4fc4-84b3-5fd9723caa01', 'e7c9789d-a466-482c-bd1d-ab249bd90017', 1, 400, 'g', 'Crushed tomato', NULL, NULL),
  ('6fee43af-dd2e-426c-b5d3-1360fa968822', 'afc9e9f8-7f34-4279-824d-72c4de3dd3ae', 2, 1, 'tbsp', 'Dark soy sauce', 'Salsa di soia scura', '老抽'),
  ('7060eb94-77a8-4f48-9db4-a7e6278a9229', '23ec6c3a-2e44-47b7-86ea-c2368017ef87', 1, 200, 'g', 'Chicken breast', 'Petto di pollo', '鸡胸肉'),
  ('70dc49c4-ffee-44cf-9226-f34727d09ce4', 'a401c3b7-4910-4e0f-8a93-91981ddbf17b', 4, 1, NULL, 'Tomato', NULL, NULL),
  ('71b3dce8-fa6c-4c7c-a804-f4c3418e85a0', '8d4f8b79-51a8-4444-a292-419bdfe4ee52', 5, 1, 'tbsp', 'Sugar or chicken bouillon', 'Zucchero o dado di pollo', '糖或鸡精'),
  ('72d1d1d0-f431-444e-8ded-1bb95cd2250e', 'f11dbcc6-afbb-4347-94e6-abfe76a525d6', 0, NULL, NULL, 'Dough: 500g flour, 180g hot water, 180g cold water', 'Impasto: 500g farina, 180g acqua calda, 180g acqua fredda', '面团：面粉500g，热水180g，凉水180g'),
  ('73216326-6857-4d63-93c5-639b8b3506d3', 'bcd8ce3e-ca1f-467f-953e-b8d22be8c0a2', 4, NULL, NULL, 'Leafy greens', 'Verdure a foglia', '绿叶蔬菜'),
  ('74073df0-c403-4bb4-a51f-c3c1f971ba15', 'fb9b53d7-c01c-4001-baec-baefff0191bd', 2, 100, 'g', 'Mushrooms', 'Funghi', '蘑菇'),
  ('744d7487-18e2-4317-af2d-2b48313c3e97', '25df804f-1f25-4a9a-8331-345102892d14', 1, 2, NULL, 'Japanese curry roux blocks', 'Blocchi di roux al curry giapponese', '日式咖喱块'),
  ('74ab843b-23f6-4920-aea2-cf4c4e09793c', 'fddfcc38-68fb-4968-a412-1a5a9e6c4f4b', 1, NULL, NULL, 'Fries', NULL, NULL),
  ('759772a9-5b8f-49ee-8853-32e4d79e4693', '2cd87c6d-a521-4edf-8b5d-a49937b1a486', 10, 200, 'ml', 'Beer or stock', 'Birra o brodo', '啤酒或高汤'),
  ('76bca985-f24b-4edb-a461-2d0464ff5a6b', 'd2b65202-4448-42f8-a753-971848907ee7', 5, 150, 'ml', 'Water or stock', 'Acqua o brodo', '水或高汤'),
  ('7763650b-b898-48a9-a731-4a9035bf8812', '73ffd515-6f58-400d-9f93-cc85d5e95e09', 5, NULL, NULL, 'Chili flakes (optional)', 'Peperoncino in fiocchi (facoltativo)', '辣椒碎'),
  ('78edcb61-d235-4818-b735-803f41e1dbed', 'bcd8ce3e-ca1f-467f-953e-b8d22be8c0a2', 6, NULL, NULL, 'Dipping sauce: sesame paste, garlic, chili oil, spring onion', 'Salsa da intingere: pasta di sesamo, aglio, olio piccante, cipollotto', '蘸料：芝麻酱、蒜末、辣椒油、葱花'),
  ('798b211e-32a9-4e08-b775-a11f1e82be07', '2070432b-ef6a-49cf-8f38-0126c3f913e8', 3, 2, 'block', 'Curry roux', 'Roux al curry', '咖喱块'),
  ('7bcdd591-9f47-4bb6-ad84-43f32f08fefd', 'ccd830f3-bcd7-44f9-9216-698daf252e7f', 7, NULL, NULL, 'Gochujang (Korean chili paste)', 'Gochujang (pasta di peperoncino coreana)', '韩式辣椒酱'),
  ('7df36cbd-ebbe-4d22-9faf-6cab85ed5245', '0ee0dfd9-5018-4a6e-b072-b27ac82fc5e4', 1, 300, 'g', 'Pork mince', 'Carne di maiale macinata', '猪肉末'),
  ('7e565454-1d32-4726-8340-e7599a910598', '713d28b7-eb61-49c7-ad12-b5102fdc1c0a', 4, NULL, NULL, 'Tomato', 'Pomodoro', '番茄'),
  ('7e77c721-9dc9-4ccf-a2d9-02fe6a152ed0', '36e9f24c-e9af-4b1d-91d4-23f2ddf65b26', 3, 1, NULL, 'Celery stick', 'Gambo di sedano', '芹菜'),
  ('7fc20995-40d7-4d18-8a1e-80ff15de91d8', '23ec6c3a-2e44-47b7-86ea-c2368017ef87', 0, 2, NULL, 'Tortilla wraps', 'Tortillas', '墨西哥薄饼'),
  ('80ce396f-679c-4005-98f2-641c05b013dc', '2cd87c6d-a521-4edf-8b5d-a49937b1a486', 4, 1.5, 'tbsp', 'Doubanjiang', 'Doubanjiang (pasta di fagioli piccante)', '豆瓣酱'),
  ('80eb88e2-adb0-4512-aa0b-cf4ce2aee8f6', '83034d7b-ed09-467a-9cff-07fb056be198', 0, 140, 'g', 'Rice', NULL, '米饭'),
  ('80eff078-2ef9-4756-a3fa-3e957eecbdfb', '8583796f-02cb-4279-bb46-8de8ad08f24f', 0, 500, 'g', 'Beef chuck', 'Spalla di manzo', '牛肉'),
  ('825f8c4e-64fb-452b-a2ff-9f2178284bfb', 'f580aaf8-d659-4fe2-9f33-134c8bcc936c', 5, 100, 'g', 'Chopped Chinese chives or cabbage', 'Erba cipollina cinese o cavolo tritato', '韭菜或白菜末'),
  ('8313e7f2-a9e0-400d-8bcd-31d2435ded88', 'f1718b64-015b-4014-b817-d9b7afa700cd', 0, 150, 'g', 'Flour', 'Farina', '面粉'),
  ('8323d85c-93d3-4b5f-8220-3134c5bf7a03', 'ccd830f3-bcd7-44f9-9216-698daf252e7f', 0, NULL, NULL, 'Cooked rice', 'Riso cotto', '米饭'),
  ('8376ef91-ee84-4ec2-b627-d2aa541b6419', '80559425-37f4-407c-8bc8-3dbe089dfbb4', 6, NULL, NULL, 'Bread slices, for toasting', 'Fette di pane, da tostare', '面包片，用于烤制'),
  ('8396446a-0539-420a-bbd1-c5f8a08d43c9', '2cd87c6d-a521-4edf-8b5d-a49937b1a486', 5, NULL, NULL, 'Ginger and garlic', 'Zenzero e aglio', '姜和蒜'),
  ('83c824a2-4d4b-49aa-aeab-80ae24c248dc', '75e6d13f-ce5a-42f2-8d38-cee5ab1057ad', 0, 1, NULL, 'Curry jar', NULL, NULL),
  ('84be021e-5cf1-442b-b0f5-d6040c871ea9', '8583796f-02cb-4279-bb46-8de8ad08f24f', 9, 1, 'tbsp', 'Light soy sauce', 'Salsa di soia chiara', '生抽'),
  ('8531dedb-95fc-4cf5-8862-ad0a17187a7b', '10a4ac78-9fbd-44be-b090-fea864147004', 6, NULL, NULL, 'Okonomiyaki sauce', 'Salsa okonomiyaki', '御好烧酱'),
  ('85694d7f-e8a5-4b0e-afa1-102fa9102ed7', '8d4f8b79-51a8-4444-a292-419bdfe4ee52', 2, 0.5, NULL, 'Cucumber', 'Cetriolo', '黄瓜 – 半根，切丝'),
  ('85d26f6e-48e0-45dd-a118-6362f8e5f299', 'c4a634f8-1a7f-4c88-a7ae-5257bd48ee8f', 3, 1, 'tbsp', 'Olive oil', 'Olio d''oliva', '橄榄油'),
  ('876430aa-db4a-4ee8-ba4c-ecd29daf109d', 'abeed08e-0f0f-4985-8e96-1fb99e8980f6', 3, NULL, NULL, 'Fresh parsley', 'prezzemolo fresco', '新鲜欧芹'),
  ('8815542d-54b0-4636-80ff-dafec4f1bb59', '51b28ac8-1825-4c1d-8b52-59d133482327', 3, NULL, NULL, 'Parmesan cheese', 'Parmigiano', '帕玛森芝士'),
  ('8adc620e-895b-4f2d-bb3e-404aea71d163', '83034d7b-ed09-467a-9cff-07fb056be198', 1, 2, NULL, 'Egg', NULL, '鸡蛋'),
  ('8ae5b361-67a1-495e-9f89-dbe2e71e2021', '10a4ac78-9fbd-44be-b090-fea864147004', 8, NULL, NULL, 'Bonito flakes', 'Fiocchi di bonito', '木鱼花'),
  ('8b28c72d-bc30-4745-883c-c78e168301d7', 'e7c9789d-a466-482c-bd1d-ab249bd90017', 2, 1, NULL, 'Red bell pepper', NULL, NULL),
  ('8c403c18-c3a4-4d87-9ad6-92ecc4ca191e', '8d4f8b79-51a8-4444-a292-419bdfe4ee52', 0, 200, 'g', 'Chicken breast', 'Petto di pollo', '鸡胸肉'),
  ('8ee3cd2f-ed75-4b82-8151-4922addf3280', 'fb9b53d7-c01c-4001-baec-baefff0191bd', 1, 2, NULL, 'Eggs', 'Uova', '鸡蛋'),
  ('8f2aa814-89ad-4500-98a3-fc9e47d842ba', '51b28ac8-1825-4c1d-8b52-59d133482327', 0, 400, 'g', 'Fresh or store-bought tortellini', 'Tortellini freschi o confezionati', '意式云吞'),
  ('8fa6b348-2ef6-46a1-be25-fe0b8522f2d5', '2070432b-ef6a-49cf-8f38-0126c3f913e8', 0, 200, 'g', 'Chicken or beef mince/cubes', 'Pollo o manzo macinato/a cubetti', '鸡肉或牛肉末/块'),
  ('90729f0e-7371-4740-8dfe-75c10370d5a0', '8583796f-02cb-4279-bb46-8de8ad08f24f', 11, 0.5, 'tsp', 'Chicken bouillon powder', 'Dado di pollo in polvere', '鸡精'),
  ('90838573-d74e-45d8-86fd-db36f2f3a835', '5b17b841-b55f-4e1c-8fe7-f2afd359dd5b', 0, 80, 'g', 'Pasta', NULL, NULL),
  ('9183e308-86d9-4362-85ed-f9197041febb', '0a8fde52-3547-43d1-a53c-3dbd74608b2f', 1, 250, 'g', 'Ricotta cheese', 'Ricotta', '里科塔芝士'),
  ('92737308-017d-4bf5-b2f7-fa882faca241', 'd26b302e-7d65-4ff3-a460-226d43e38e38', 2, 1, NULL, 'Bell pepper', NULL, NULL),
  ('9289da39-fd30-451e-8a6c-5967db3970ab', 'a0558b17-47a0-442d-973e-a199cd4d5a53', 2, 1, 'tbsp', 'Dark soy sauce', 'Salsa di soia scura', '老抽'),
  ('92bce434-ac0e-447b-aa85-72ff0254d3b9', 'a4bf6877-c7e4-40f3-9bab-0af726562335', 3, 1, 'tsp', 'Sichuan pepper', 'pepe di Sichuan', '花椒'),
  ('93af88c3-cafe-4965-952f-876543227063', '8583796f-02cb-4279-bb46-8de8ad08f24f', 10, 1, 'tsp', 'Vinegar', 'Aceto', '醋'),
  ('94574ebc-6f0d-43fc-970f-6dc9a75835a4', 'a0558b17-47a0-442d-973e-a199cd4d5a53', 7, 1, 'tbsp', 'Vinegar', 'Aceto', '醋'),
  ('95b160c5-191d-4fc7-b0ef-4ab8ec3b2106', 'd2b65202-4448-42f8-a753-971848907ee7', 4, 1, 'tbsp', 'Light soy sauce', 'Salsa di soia chiara', '生抽'),
  ('9606fb0f-f49c-4cb5-aafb-46ed03c39e98', 'b0db6fcc-db48-4ad3-8a00-0b164c5cf7ba', 3, 0.5, 'tbsp', 'Dark soy sauce', 'Salsa di soia scura', '老抽'),
  ('968143e4-116d-4889-bc26-e6c3b398581b', '649a849b-7f30-4fd0-b3a0-8f342d787258', 5, 1, 'tbsp', 'Light soy sauce', 'Salsa di soia chiara', '生抽'),
  ('9775d834-2aab-4857-b7e2-a6ee23dcb5db', '7be9dec5-9bd6-48ec-bf2c-a69d83925b94', 3, 2, 'tbsp', 'Vinegar', 'Aceto', '醋'),
  ('978bfda6-efd6-495b-912a-036337b39f6f', '83034d7b-ed09-467a-9cff-07fb056be198', 6, 8, 'g', 'Sesame oil', NULL, '芝麻油'),
  ('98eb30ca-f78c-48d7-839e-1d3dd80ec632', '2cd87c6d-a521-4edf-8b5d-a49937b1a486', 0, 500, 'g', 'Chicken thighs', 'Cosce di pollo', '鸡腿肉'),
  ('9a8d6092-0c02-4a72-aab7-6b04d6e28bd7', '10a4ac78-9fbd-44be-b090-fea864147004', 3, 100, 'ml', 'Dashi or water', 'Dashi o acqua', '高汤或水'),
  ('9aa1eca7-6bc7-48c6-8b67-5ebd78fe52eb', 'a0558b17-47a0-442d-973e-a199cd4d5a53', 5, NULL, NULL, 'Green onions', 'Cipollotti, tritati', '葱花'),
  ('9ad3f0a0-a0ce-410e-9f15-ed6c4774fddd', '3e5c3e83-6295-4632-8e3d-4794a0878f52', 3, 1, 'tsp', 'Salt', 'Sale', '盐'),
  ('9b554fb6-fbaa-4029-8daa-a64e829fea6e', '3c267030-67ce-43e5-9281-9db7efe42c47', 5, 1, 'tbsp', 'Honey', 'Miele', '蜂蜜'),
  ('9c01d400-37b5-4905-9855-9c9b0d63b0c2', 'fb9b53d7-c01c-4001-baec-baefff0191bd', 6, NULL, NULL, 'Cheese, optional', 'Formaggio, facoltativo', '芝士'),
  ('9eaa5874-b5fe-4457-b321-d490acb45e6c', '25df804f-1f25-4a9a-8331-345102892d14', 4, 1, NULL, 'Onion', 'Cipolla', '洋葱'),
  ('9f80669c-084d-4f86-9d35-8acd33648dcb', '8583796f-02cb-4279-bb46-8de8ad08f24f', 8, 3, 'large', 'Tomatoes', 'Pomodori', '西红柿'),
  ('a07e0eff-b94c-4fbc-b91a-e73107c717ae', '8aab987f-e74f-4257-b444-88840cfc08e7', 6, 0.5, 'tsp', 'Meat tenderiser powder', 'Ammorbidente per carne in polvere', '嫩肉粉'),
  ('a0ce4f9b-c8b7-4947-8f66-a02741dd3aa9', '0ee0dfd9-5018-4a6e-b072-b27ac82fc5e4', 6, 1, 'tsp', 'Sesame oil', 'Olio di sesamo', '香油'),
  ('a2a64083-207b-47b4-88a6-d5ece6d0dee3', '2070432b-ef6a-49cf-8f38-0126c3f913e8', 5, NULL, NULL, 'Cooked rice', 'Riso cotto', '米饭'),
  ('a31079c6-9b19-4f97-8f7d-ee561ce489c2', '3c267030-67ce-43e5-9281-9db7efe42c47', 4, 1, 'tbsp', 'Dark soy sauce', 'Salsa di soia scura', '老抽'),
  ('a3f336b8-470a-4b84-879c-138df54a74f5', 'f1718b64-015b-4014-b817-d9b7afa700cd', 7, 20, 'g', 'Melted butter', 'Burro fuso', '融化黄油'),
  ('a5dc2617-55e2-4f59-bafc-9e227f970c86', '2070432b-ef6a-49cf-8f38-0126c3f913e8', 2, 1, NULL, 'Onion', 'Cipolla', '洋葱'),
  ('a7682979-4c7b-4cab-bf11-8e8f24c6a6ae', 'e0773218-924c-43ae-9744-6c4711d2a305', 0, 1, 'cup', 'Sushi rice', NULL, NULL),
  ('a7718183-7f8e-48f3-9cc1-f67a6b573243', 'abeed08e-0f0f-4985-8e96-1fb99e8980f6', 1, 4, 'clove', 'Garlic', 'aglio', '大蒜'),
  ('a88b1e11-8915-484a-9698-9060d2dbe417', 'f7bd4c0d-064a-4b1e-9665-ed22c8acf58e', 4, 40, 'g', 'Parmesan cheese', 'Parmigiano', '帕玛森芝士'),
  ('a8c251ca-457b-422c-afe1-397e1c278c4c', 'a5a56f0a-622e-402c-9534-0f8459ecb316', 4, 1, 'tsp', 'Fish sauce', 'Salsa di pesce', '鱼露'),
  ('aad30e42-db75-46ba-b4f7-9d0f2a559dbc', '7be9dec5-9bd6-48ec-bf2c-a69d83925b94', 1, 3, NULL, 'Dried red chilies', 'Peperoncini rossi secchi', '干红辣椒'),
  ('ad56d537-3c13-4958-ac2b-2f80d1026f61', 'a401c3b7-4910-4e0f-8a93-91981ddbf17b', 2, 1, NULL, 'Salad leaves', NULL, NULL),
  ('ade7e8bd-2b04-4dbe-85f7-94200b07002d', 'e0773218-924c-43ae-9744-6c4711d2a305', 2, 1, NULL, 'Mango', NULL, NULL),
  ('b0b78215-1b79-46d9-acbb-30a7a733346f', 'afc9e9f8-7f34-4279-824d-72c4de3dd3ae', 5, 1, 'tbsp', 'Cooking wine', 'Vino da cucina', '料酒'),
  ('b0ec5c4e-863f-479a-950b-d95c14e1e5fe', '80559425-37f4-407c-8bc8-3dbe089dfbb4', 0, 6, NULL, 'Eggs', 'Uova', '鸡蛋'),
  ('b2e4f3bb-e156-441d-a258-898becdc1db4', '3c267030-67ce-43e5-9281-9db7efe42c47', 0, 400, 'g', 'Pork belly', 'Pancetta di maiale', '五花肉'),
  ('b35c9d0c-9d72-4f28-93d3-4a5575612d7f', 'f580aaf8-d659-4fe2-9f33-134c8bcc936c', 1, 160, 'ml', 'Warm water', 'Acqua tiepida', '温水'),
  ('b4bcc0df-e940-4933-acf8-f8aea1ebe40e', '66d3d127-0a89-468d-a7c8-7a24a797a428', 0, 2, NULL, 'Bread slices', 'Fette di pane', '面包片'),
  ('b56bfbcd-d707-4ba4-976b-d3b85756a9df', 'f3fb1c2f-77f2-4a26-89e0-b58386f8541b', 4, 2, 'tbsp', 'Sesame paste', 'Pasta di sesamo', '麻酱'),
  ('b5a00bd1-1ad3-489e-bd18-da39162d6d23', 'd2b65202-4448-42f8-a753-971848907ee7', 3, 1.5, 'tbsp', 'Curry powder', 'Curry in polvere', '咖喱粉'),
  ('b6a677c4-dfdd-44de-8793-7b25e8eb2435', 'f1718b64-015b-4014-b817-d9b7afa700cd', 5, 1, 'tsp', 'Vanilla extract', 'Estratto di vaniglia', '香草精'),
  ('b7937aca-ffaf-45d1-bac7-9b7ff76017ff', 'f11dbcc6-afbb-4347-94e6-abfe76a525d6', 2, NULL, NULL, 'Sauce: onion & garlic, doubanjiang, soybean paste, sweet bean sauce, ketchup, water, cornstarch', 'Salsa: cipolla e aglio, doubanjiang, pasta di soia gialla, salsa di fagioli dolce, ketchup, acqua, amido di mais', '酱料：洋葱蒜末、豆瓣酱、黄豆酱、甜面酱、番茄沙司、水、淀粉'),
  ('b9346890-1048-41b7-8286-1f284da7b8aa', '2cd87c6d-a521-4edf-8b5d-a49937b1a486', 3, 1, 'tsp', 'Sichuan peppercorns', 'Pepe di Sichuan', '花椒'),
  ('b98b3d3d-3f74-4a7e-a71d-fda93a209b5c', '0ee0dfd9-5018-4a6e-b072-b27ac82fc5e4', 2, 200, 'g', 'Napa cabbage', 'Cavolo cinese', '大白菜'),
  ('bb009320-4285-4789-b7d8-fcd8aadb55e3', 'f7bd4c0d-064a-4b1e-9665-ed22c8acf58e', 2, 700, 'ml', 'Vegetable broth', 'Brodo vegetale', '蔬菜高汤'),
  ('bb21ce88-4adc-4f57-9f5d-d597f6428051', 'f580aaf8-d659-4fe2-9f33-134c8bcc936c', 8, NULL, NULL, 'Salt and pepper, to taste', 'Sale e pepe, q.b.', '盐和胡椒 – 适量'),
  ('bcf95cea-0ac8-4291-8c11-685555daa8df', '0ee0dfd9-5018-4a6e-b072-b27ac82fc5e4', 9, 1, NULL, 'Egg', 'uovo', '鸡蛋'),
  ('be91cda8-9646-4378-8db4-164206bdca0e', 'a0558b17-47a0-442d-973e-a199cd4d5a53', 4, NULL, NULL, 'Pickled radish', 'Ravanello sottaceto, a cubetti', '榨菜/腌萝卜 – 切丁'),
  ('bebcb2fb-a714-4299-9406-26393030b016', '713d28b7-eb61-49c7-ad12-b5102fdc1c0a', 1, 2, 'slice', 'Sliced cheese', 'Formaggio a fette', '芝士片'),
  ('bfa8aec0-af38-4101-a464-70c8be1f78d1', 'a4bf6877-c7e4-40f3-9bab-0af726562335', 2, 3, 'stalk', 'Scallions', 'cipollotto', '葱'),
  ('bfd99b02-99bf-48e5-8745-f2f7a2cf0483', '83034d7b-ed09-467a-9cff-07fb056be198', 2, 0.5, NULL, 'Cucumber', NULL, '黄瓜'),
  ('bfda5929-b947-4e09-8ddf-664854406c80', '25df804f-1f25-4a9a-8331-345102892d14', 0, 2, NULL, 'Chicken or pork cutlet', 'Cotoletta di pollo o maiale', '鸡排或猪排'),
  ('c084e251-4b19-44b9-8540-5d04fa1b4f1d', '5014518e-4871-4313-a7cf-e689ef25c5d8', 4, NULL, NULL, 'Salt and pepper, to taste', 'Sale e pepe, q.b.', '盐和胡椒 – 适量'),
  ('c2c643c5-54fc-4604-b941-38509e8f6fd9', '713d28b7-eb61-49c7-ad12-b5102fdc1c0a', 2, 3, NULL, 'Sliced deli meat (ham or turkey)', 'Affettati (prosciutto o tacchino)', '火腿或火鸡肉片'),
  ('c3ce66d9-dea3-4f5e-9a27-210d0948bfee', '7be9dec5-9bd6-48ec-bf2c-a69d83925b94', 4, 1, 'tbsp', 'Light soy sauce', 'Salsa di soia chiara', '生抽'),
  ('c4460539-b704-4d29-bb7d-70391d8cc75a', 'd0051fdc-c510-4cb6-8b48-0484f54ace7f', 4, 120, 'ml', 'Cold water', 'Acqua fredda', '凉水'),
  ('c52c2db3-6005-4505-9b4e-17948d26d6e1', '36e9f24c-e9af-4b1d-91d4-23f2ddf65b26', 2, 1, NULL, 'Carrot', 'Carota', '胡萝卜'),
  ('c709071a-5267-4f61-a0ea-07b9a5b52127', '83034d7b-ed09-467a-9cff-07fb056be198', 3, 300, 'g', 'Spinach', NULL, '菠菜'),
  ('c7e55cb3-a47c-42af-a19e-a582d346561c', '50cd1469-2bff-4126-ae2b-f542cb2bc9d1', 4, NULL, NULL, 'Chili', 'Peperoncino', '辣椒'),
  ('c8adafcc-65c9-4f59-b8ea-8e843b14ee4a', 'bcd8ce3e-ca1f-467f-953e-b8d22be8c0a2', 2, NULL, NULL, 'Tofu', 'Tofu', '豆腐'),
  ('c9186182-79b8-4ca2-9aec-4138af6b1289', 'f580aaf8-d659-4fe2-9f33-134c8bcc936c', 7, 1, 'tsp', 'Sesame oil', 'Olio di sesamo', '香油'),
  ('ca6ed810-7d5f-46aa-9394-12dfd8355026', 'd0051fdc-c510-4cb6-8b48-0484f54ace7f', 5, 1, NULL, 'Egg', 'uovo', '鸡蛋'),
  ('cb5faf5a-53fb-438c-9bf5-5aed99df6247', '649a849b-7f30-4fd0-b3a0-8f342d787258', 2, 100, 'g', 'Shrimp', 'Gamberi', '虾仁'),
  ('cd1fa5dd-dc5e-4a3c-a72a-da08f265939b', '362dfadc-d169-4e97-ac18-bc1d4b56f829', 6, 0.5, 'tsp', 'Sugar', 'Zucchero', '糖'),
  ('cd68a1a6-6240-4b68-a20c-96a6d4efc18b', '73ffd515-6f58-400d-9f93-cc85d5e95e09', 6, NULL, NULL, 'Lemon zest', 'Scorza di limone', '柠檬皮屑'),
  ('cf155302-3fbb-4e4d-a00e-dbc244056e45', '3e5c3e83-6295-4632-8e3d-4794a0878f52', 0, 300, 'g', 'Flour', 'Farina', '面粉'),
  ('d121daf1-62d0-406b-9a17-eebadea05444', 'c4a634f8-1a7f-4c88-a7ae-5257bd48ee8f', 0, 250, 'g', 'Pasta', 'Pasta', '意面'),
  ('d1f493aa-265a-4108-9a08-10b53c22724b', '50cd1469-2bff-4126-ae2b-f542cb2bc9d1', 5, 1, NULL, 'Egg white', 'Albume d''uovo', '蛋清'),
  ('d243b46b-35d1-4ed5-b94d-2bcd99f70e92', '0a8fde52-3547-43d1-a53c-3dbd74608b2f', 0, 8, NULL, 'Lasagna sheets', 'Sfoglie per lasagna', '千层面皮'),
  ('d2d6b796-e425-44d4-ab64-e23ed8418f94', 'a401c3b7-4910-4e0f-8a93-91981ddbf17b', 0, 1, NULL, 'Cucumber', NULL, NULL),
  ('d2f0aa05-d66b-4770-adcb-5eec417bd51c', '713d28b7-eb61-49c7-ad12-b5102fdc1c0a', 0, 2, NULL, 'Bread slices', 'Fette di pane', '面包片'),
  ('d387908c-5c71-4782-b5cc-715520d10683', 'd0051fdc-c510-4cb6-8b48-0484f54ace7f', 1, 100, 'g', 'Seafood mix', 'Misto di mare', '海鲜什锦'),
  ('d5572219-6448-4968-bbd1-325c0fda9474', 'ccd830f3-bcd7-44f9-9216-698daf252e7f', 1, 150, 'g', 'Beef strips', 'Manzo a listarelle', '牛肉丝'),
  ('d587cf8f-8b67-474e-85c9-0a788fd8dff9', '0a8fde52-3547-43d1-a53c-3dbd74608b2f', 3, 400, 'g', 'Marinara sauce', 'Salsa marinara', '番茄意面酱'),
  ('d58bd27a-f405-4bfb-b77c-eceb972c724c', '50cd1469-2bff-4126-ae2b-f542cb2bc9d1', 6, 1, 'tbsp', 'Cornstarch', 'Amido di mais', '淀粉'),
  ('d60ca9cc-ae39-4386-81f9-9125c095562a', '2cd87c6d-a521-4edf-8b5d-a49937b1a486', 9, NULL, NULL, 'Spring onion', 'Cipollotto', '葱'),
  ('d68da716-a4e1-4045-9a8a-60ef5656e70a', 'bcd8ce3e-ca1f-467f-953e-b8d22be8c0a2', 3, NULL, NULL, 'Mushrooms', 'Funghi', '蘑菇'),
  ('d7052b64-b97c-4ab8-995c-2a71245c42e3', '23ec6c3a-2e44-47b7-86ea-c2368017ef87', 3, 1, 'tbsp', 'Lemon juice', 'Succo di limone', '柠檬汁'),
  ('d7479316-518f-4773-b558-0b9bcff7ec72', '3e5c3e83-6295-4632-8e3d-4794a0878f52', 2, 90, 'ml', 'Cold water', 'Acqua fredda', '凉水'),
  ('d79c755d-bcf0-4ceb-8e5a-703e14c33a21', '8d4f8b79-51a8-4444-a292-419bdfe4ee52', 9, 2, NULL, 'Spice cubes', 'cubetti di spezie', '2块香料块'),
  ('d7bc0217-7e38-4620-bce2-7d0cb77f2da0', '2cd87c6d-a521-4edf-8b5d-a49937b1a486', 7, 1, 'tsp', 'Dark soy sauce', 'Salsa di soia scura', '老抽'),
  ('d9d263da-424c-4ec9-ba98-b6a6ee762dda', 'f3fb1c2f-77f2-4a26-89e0-b58386f8541b', 5, NULL, NULL, 'Salt and chicken bouillon – to taste', 'Sale e dado di pollo – q.b.', '盐和鸡精 – 适量'),
  ('da533cbe-35d1-48f7-a592-b3ad0e9dd060', '7be9dec5-9bd6-48ec-bf2c-a69d83925b94', 5, 0.5, 'tsp', 'Sugar', 'Zucchero', '糖'),
  ('da917029-9a19-42a1-b619-24760c582096', 'afc9e9f8-7f34-4279-824d-72c4de3dd3ae', 7, 200, 'ml', 'Water', 'Acqua', '水'),
  ('db57947f-3354-44ca-b050-8423f318ade8', '36e9f24c-e9af-4b1d-91d4-23f2ddf65b26', 6, 2, 'tbsp', 'Olive oil', 'Olio extravergine d''oliva', '橄榄油'),
  ('dba1cab2-f89e-4c4e-8911-7608388e8cd9', 'f7bd4c0d-064a-4b1e-9665-ed22c8acf58e', 0, 200, 'g', 'Arborio rice', 'Riso Arborio', '阿博里奥米'),
  ('dbb8e678-9070-4c6a-bca4-620712944cab', '25df804f-1f25-4a9a-8331-345102892d14', 2, 1, NULL, 'Potato', 'Patata', '土豆'),
  ('dbd19ca9-a693-4161-b0ea-a41e6a4fbfb0', '36e9f24c-e9af-4b1d-91d4-23f2ddf65b26', 7, NULL, NULL, 'Salt and black pepper, to taste', 'Sale e pepe nero, q.b.', '盐和黑胡椒 – 适量'),
  ('dc303059-08cd-49ea-8785-8fb5dce71b8c', 'c4cba2ab-0745-49be-8d33-1a40e8f12733', 5, 1, 'tsp', 'Black vinegar', 'Aceto nero cinese', '黑醋'),
  ('dc4edf34-83d1-4c2a-899d-f42bb6e4472e', 'd26b302e-7d65-4ff3-a460-226d43e38e38', 4, 1, NULL, 'Sweet corn', NULL, NULL),
  ('dc5e9f0e-6662-4802-af63-ac294b08c6f0', '8aab987f-e74f-4257-b444-88840cfc08e7', 5, 0.5, 'tsp', 'Salt', 'Sale', '盐'),
  ('dc60b8e5-0c66-47dd-adff-811cd8042a9f', 'abeed08e-0f0f-4985-8e96-1fb99e8980f6', 0, 200, 'g', 'Linguine', 'linguine', '扁面'),
  ('dcaf47d9-c328-49d9-9e55-84f2ef1c89e0', '8d4f8b79-51a8-4444-a292-419bdfe4ee52', 8, 1, 'tbsp', 'Vinegar', 'Aceto', '醋'),
  ('dcc14761-b7e4-4bac-b0b9-2957d9197a66', '8aab987f-e74f-4257-b444-88840cfc08e7', 7, 2, 'tbsp', 'Vegetable oil', 'Olio vegetale', '食用油'),
  ('de565f08-922c-4441-911f-f4bb9525f8d2', '8d4f8b79-51a8-4444-a292-419bdfe4ee52', 7, 1, 'tbsp', 'Sesame paste', 'Pasta di sesamo', '芝麻酱'),
  ('e0ed5ead-3c6b-4ebf-b7b2-d47853694013', 'f1718b64-015b-4014-b817-d9b7afa700cd', 4, 150, 'ml', 'Whole milk', 'Latte intero', '全脂牛奶'),
  ('e102f6bc-1981-4ed0-8a16-e09d65bb05b9', '51b28ac8-1825-4c1d-8b52-59d133482327', 2, 6, NULL, 'Sage leaves', 'Foglie di salvia', '鼠尾草叶'),
  ('e15094c7-2a8e-4f49-9f3d-1f326497548a', '362dfadc-d169-4e97-ac18-bc1d4b56f829', 7, NULL, NULL, 'Spring onion, for garnish', 'Cipollotto, per guarnire', '葱花，装饰用'),
  ('e1aef1a3-d37a-4a0b-b525-f7764529758e', 'bcd8ce3e-ca1f-467f-953e-b8d22be8c0a2', 0, NULL, NULL, 'Hot pot broth base (spicy or clear)', 'Base di brodo per hot pot (piccante o in bianco)', '火锅锅底'),
  ('e1c1562c-6cdd-4464-928a-74151c41e36d', '73ffd515-6f58-400d-9f93-cc85d5e95e09', 2, 2, 'clove', 'Garlic', 'Aglio', '大蒜'),
  ('e2765a97-ae72-4d3f-bde5-f4dfdc15a581', '2cd87c6d-a521-4edf-8b5d-a49937b1a486', 8, 0.5, 'tsp', 'Sugar', 'Zucchero', '糖'),
  ('e3bd7318-3ba6-4ac5-b341-55c450eb7546', 'f11dbcc6-afbb-4347-94e6-abfe76a525d6', 1, NULL, NULL, 'Roux: five-spice powder, cumin powder, hot oil, flour', 'Roux: cinque spezie, cumino in polvere, olio caldo, farina', '油酥：五香粉、孜然粉、热油、面粉'),
  ('e3dfa050-79d3-42fa-8566-50b52811220c', '80559425-37f4-407c-8bc8-3dbe089dfbb4', 1, 200, 'g', 'Mixed vegetables (bell pepper, spinach, zucchini)', 'Verdure miste (peperone, spinaci, zucchine)', '混合蔬菜'),
  ('e4469058-c2b0-4b5a-b608-6eff97b5164c', '362dfadc-d169-4e97-ac18-bc1d4b56f829', 0, 200, 'g', 'Noodles', 'Noodles', '面条'),
  ('e4b2148b-a95a-44d3-abb6-2acb0f22d4c4', '891ff05c-cde3-46cd-93d0-39fb1f33e6d7', 0, NULL, NULL, 'Dry mix: 219g flour, 6g baking soda, 4.8g baking powder, 2.84g salt', 'Ingredienti secchi: 219g farina, 6g bicarbonato, 4,8g lievito in polvere, 2,84g sale', '干性材料：面粉219g，小苏打6g，泡打粉4.8g，盐2.84g'),
  ('e4ca4312-3c89-47fd-8105-801961121bb7', '25df804f-1f25-4a9a-8331-345102892d14', 5, NULL, NULL, 'Cooked rice', 'Riso cotto', '米饭'),
  ('e556cb13-7db4-4060-86dd-7d0c154e4f0c', '8d4f8b79-51a8-4444-a292-419bdfe4ee52', 3, 2, 'tbsp', 'Soy sauce', 'Salsa di soia', '酱油'),
  ('e5d8e227-aff9-44e1-8cf1-6fe48fb90ab6', 'c4cba2ab-0745-49be-8d33-1a40e8f12733', 6, 0.5, 'tsp', 'Five-spice powder', 'Cinque spezie in polvere', '五香粉'),
  ('e78fed01-d56d-43e3-b5b7-903a244641c5', 'f580aaf8-d659-4fe2-9f33-134c8bcc936c', 0, 300, 'g', 'Flour', 'Farina', '面粉'),
  ('e837fd6e-3f7c-40c3-81bd-12a4d5f58a37', '713d28b7-eb61-49c7-ad12-b5102fdc1c0a', 5, NULL, NULL, 'Mustard or mayonnaise', 'Senape o maionese', '芥末或蛋黄酱'),
  ('e8992848-3243-4c9c-9e69-db19e4899001', 'd26b302e-7d65-4ff3-a460-226d43e38e38', 7, 1, NULL, 'Mozzarella', NULL, NULL),
  ('e9e8f21e-8316-4673-93f4-16db830c43c4', '10a4ac78-9fbd-44be-b090-fea864147004', 4, NULL, NULL, 'Spring onion', 'Cipollotto, tritato', '葱花'),
  ('ea6f22ba-0fd2-41d7-8baf-392a43954fc7', '8d4f8b79-51a8-4444-a292-419bdfe4ee52', 6, 1, 'tbsp', 'Chili oil', 'Olio piccante', '辣椒油'),
  ('ec0f6438-54c4-46b8-8635-e782cefb30a9', '8aab987f-e74f-4257-b444-88840cfc08e7', 0, 250, 'g', 'Pork loin', 'Lonza di maiale', '猪里脊'),
  ('ecffa12d-5815-4d34-93c2-abd2989d5108', 'f1718b64-015b-4014-b817-d9b7afa700cd', 2, 1, 'tbsp', 'Sugar', 'Zucchero', '糖'),
  ('f1577f72-7155-4b3e-aeba-e4f3a7c6090f', '66d3d127-0a89-468d-a7c8-7a24a797a428', 4, NULL, NULL, 'Mayonnaise', NULL, '蛋黄酱'),
  ('f1d59abb-7f50-41e9-98c4-32d37cb92201', 'c4a634f8-1a7f-4c88-a7ae-5257bd48ee8f', 2, 30, 'g', 'Butter', 'Burro', '黄油'),
  ('f21586a2-7e69-4bad-8330-8a7be7c70ca2', '66d3d127-0a89-468d-a7c8-7a24a797a428', 1, 60, 'g', 'Smoked salmon', 'Salmone affumicato', '金枪鱼'),
  ('f3a3e787-d427-41a7-8458-47db0d34973d', 'c4a634f8-1a7f-4c88-a7ae-5257bd48ee8f', 5, NULL, NULL, 'Salt and pepper, to taste', 'Sale e pepe, q.b.', '盐和胡椒 – 适量'),
  ('f46b3878-2733-450a-9aa5-fbe03be4ec2f', 'd2b65202-4448-42f8-a753-971848907ee7', 0, 250, 'g', 'Beef mince', 'Manzo macinato', '牛肉末'),
  ('f4903bba-fa1d-48fd-90c1-856d09d1338f', '80559425-37f4-407c-8bc8-3dbe089dfbb4', 2, 0.5, NULL, 'Onion', 'Cipolla', '洋葱 – 半个，切丁'),
  ('f5b4a9d8-3aca-444b-9eb6-21f5bb2f8d1f', 'a4bf6877-c7e4-40f3-9bab-0af726562335', 0, 400, 'g', 'Silken tofu', 'tofu vellutato', '嫩豆腐'),
  ('f6a44e3a-7ea4-457b-98b9-7f4e76602aeb', '36e9f24c-e9af-4b1d-91d4-23f2ddf65b26', 4, 400, 'g', 'Canned crushed tomatoes', 'Pomodori pelati/passata', '番茄罐头'),
  ('f772e778-35fd-48b9-8f13-76e1a4223768', 'a5a56f0a-622e-402c-9534-0f8459ecb316', 2, 1, 'tbsp', 'Minced garlic and chili', 'Aglio e peperoncino tritati', '蒜末和辣椒末'),
  ('f905b65b-033d-4d44-b716-2158269dcf37', '8583796f-02cb-4279-bb46-8de8ad08f24f', 2, 1, 'tsp', 'Salt', 'Sale', '盐'),
  ('f9bda559-10ce-4ee6-822c-a90b581f33fd', 'd2b65202-4448-42f8-a753-971848907ee7', 7, NULL, NULL, 'Cooked rice, to serve', 'Riso cotto, per servire', '米饭'),
  ('fa247687-f333-46c0-95c8-2c82807c22b9', '3c267030-67ce-43e5-9281-9db7efe42c47', 6, 1, 'tsp', 'Salt', 'Sale', '盐'),
  ('fb361a06-45c1-4326-a5a2-84e9a3d81ed8', 'f580aaf8-d659-4fe2-9f33-134c8bcc936c', 6, 1, 'tbsp', 'Light soy sauce', 'Salsa di soia chiara', '生抽'),
  ('fbd0c039-8772-4eec-9a27-dd9674128aab', '51b28ac8-1825-4c1d-8b52-59d133482327', 1, 30, 'g', 'Butter', 'Burro', '黄油'),
  ('fbe6497e-f82f-4ad3-b0ac-7b85dae15e45', '8aab987f-e74f-4257-b444-88840cfc08e7', 2, 1, 'tbsp', 'Light soy sauce', 'Salsa di soia chiara', '生抽'),
  ('fd604294-744e-4717-9d81-c87584dead93', '2070432b-ef6a-49cf-8f38-0126c3f913e8', 1, 2, NULL, 'Tomatoes', 'Pomodori', '西红柿'),
  ('fe5307da-868c-47a5-91f9-b9bd50f43b28', '0ee0dfd9-5018-4a6e-b072-b27ac82fc5e4', 5, 1, 'tbsp', 'Light soy sauce', 'Salsa di soia chiara', '生抽'),
  ('ff6eaef4-9db9-46c5-a020-aa73024cc6dc', 'a0558b17-47a0-442d-973e-a199cd4d5a53', 6, 2, NULL, 'Spice cubes', 'cubetti di spezie', '2块香料块'),
  ('ff873768-04f6-4d69-9d86-91da289576e4', '73ffd515-6f58-400d-9f93-cc85d5e95e09', 3, 2, 'tbsp', 'Olive oil', 'Olio d''oliva', '橄榄油'),
  ('fffc21bd-1325-4198-b801-d1350a0f00e2', '891ff05c-cde3-46cd-93d0-39fb1f33e6d7', 1, NULL, NULL, 'Wet mix: 85g butter (softened), 30g sugar, 2 eggs, 2 tbsp lemon juice/vinegar, 1 cup mashed banana, 1 tbsp vanilla', 'Ingredienti umidi: 85g burro ammorbidito, 30g zucchero, 2 uova, 2 cucchiai succo di limone/aceto, 1 tazza banana schiacciata, 1 cucchiaio vaniglia', '湿性材料：软化黄油85g，糖30g，鸡蛋2个，柠檬汁/醋2汤匙，香蕉泥1杯，香草精1汤匙')
ON CONFLICT DO NOTHING;

-- recipe_photos: 52 row(s)
INSERT INTO public.recipe_photos (id, recipe_id, url, sort_order) VALUES
  ('0137a54e-3aac-4286-97a8-a7f3d8e3746e', '362dfadc-d169-4e97-ac18-bc1d4b56f829', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/31b4419c-12d1-47f7-85e6-bd7156f83f52.jpeg', 0),
  ('056f35da-28de-4b2a-85e3-9579baa5b7ca', '50cd1469-2bff-4126-ae2b-f542cb2bc9d1', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/60752df0-0294-46c8-b6e1-ff082755edba.jpeg', 0),
  ('092c67cb-a8de-451e-b611-3267b0caeda4', 'f7bd4c0d-064a-4b1e-9665-ed22c8acf58e', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/import/28_mushroom_risotto_1784884335038.jpg', 0),
  ('0e39f61d-c56e-42ee-b2a9-f082c568df05', '10a4ac78-9fbd-44be-b090-fea864147004', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/c0784cdc-b96b-413f-bd77-ecc3d4fb1721.webp', 0),
  ('10d48ba2-dda3-409c-baab-b422863b6484', '891ff05c-cde3-46cd-93d0-39fb1f33e6d7', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/18b8f8e4-1ddf-41f0-b56c-95f515ba6b34.jpeg', 0),
  ('29952b5a-544b-4a4b-b687-a42b1238fb5a', '7be9dec5-9bd6-48ec-bf2c-a69d83925b94', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/bea16cd7-8c9a-4644-b0e4-6eeb385a24e4.jpg', 0),
  ('2ff92e9e-7318-4cd7-835a-7099a4434fe8', 'a5a56f0a-622e-402c-9534-0f8459ecb316', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/8d646915-0b83-42c8-9644-10ffb1b52753.jpeg', 0),
  ('39c03271-23e0-426d-9d96-9fe56dcdbffd', 'bcd8ce3e-ca1f-467f-953e-b8d22be8c0a2', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/507209ee-f203-4416-952e-94b18a8503b1.webp', 0),
  ('3ca6dd2f-0931-4a68-bd70-5084163f38be', 'ffbf7ae2-7f0f-4988-809a-35fb687860bc', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/ea196359-6d44-4103-a2cc-98946697ab74.jpeg', 0),
  ('3d49d01a-1df7-4abc-b35d-a3ba467e2453', 'afc9e9f8-7f34-4279-824d-72c4de3dd3ae', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/2e6f8225-0b80-4a12-91d4-86f42d16bc43.jpeg', 0),
  ('40e8d0e1-6099-40c1-9611-e26a735a8f5c', '3c267030-67ce-43e5-9281-9db7efe42c47', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/e93e55da-f776-4ea6-86ad-d8f034cd4b23.jpeg', 0),
  ('4716bbed-eb10-4d3c-b670-3a9172d3e916', '649a849b-7f30-4fd0-b3a0-8f342d787258', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/c5402131-c3a1-4140-bafb-175eef1ef03d.jpeg', 0),
  ('4f5cf380-1c04-4fbf-8843-dd28f7d587e6', 'dabeccd5-3978-422b-b9aa-0b29c73c7696', 'https://images.unsplash.com/photo-1572453800999-e8d2d1589b7c?auto=format&fit=crop&w=800&q=80', 0),
  ('64026215-faf8-4584-b121-3b426f3dc699', 'a0558b17-47a0-442d-973e-a199cd4d5a53', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/0fd59866-e7e5-4a29-993a-f0c7133c27fd.jpeg', 0),
  ('64dc1981-e917-454f-8fad-a2732f9fbff3', '75e6d13f-ce5a-42f2-8d38-cee5ab1057ad', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/a16bff5f-186e-4144-ab85-bb66cf994dbc.jpeg', 0),
  ('64eaca0f-e6b9-4fea-9234-9e5cfdd8b599', '3e5c3e83-6295-4632-8e3d-4794a0878f52', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/48b58adc-de22-4540-8f11-72aaa6c94d28.jpeg', 0),
  ('662fbe73-c0d1-4437-99ef-db35673db244', 'a401c3b7-4910-4e0f-8a93-91981ddbf17b', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/2503f2c5-23c1-404d-b071-3ab1e7bc43ed.jpg', 0),
  ('672ad587-4ee4-4abf-a3fb-ea28313c0781', 'b0db6fcc-db48-4ad3-8a00-0b164c5cf7ba', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/a17fab6d-2c4f-49f7-8c64-bdbbeabc4fde.jpg', 0),
  ('6e0d8f4a-5e82-4368-b9c2-d86347f7a60f', 'fb9b53d7-c01c-4001-baec-baefff0191bd', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/964097b4-1b8e-4ab6-92a4-f0b3d8fa24e9.jpeg', 0),
  ('755a972e-b509-47fb-bbef-f8df964990f6', '23ec6c3a-2e44-47b7-86ea-c2368017ef87', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/00e57523-aeba-4a3d-96d3-2ed0f643647e.jpeg', 0),
  ('85c87a40-2b6a-4b9c-8693-9dfe1012d611', '73ffd515-6f58-400d-9f93-cc85d5e95e09', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/26c08e06-a89e-4780-b5ef-ff6468a4128e.jpeg', 0),
  ('86853438-1a7c-4d01-8f5b-fa4c9da88db3', '83034d7b-ed09-467a-9cff-07fb056be198', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/6f766749-910b-4b1c-af0d-fa7ed68c6754.webp', 0),
  ('873dc5f7-87de-4090-bddb-51ffbbba4191', '25df804f-1f25-4a9a-8331-345102892d14', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/24129ba1-3157-432c-9fc4-ec73a76497c5.jpeg', 0),
  ('879d90e7-d4c5-44d8-a58c-c7fe783000d2', '8aab987f-e74f-4257-b444-88840cfc08e7', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/17a0f888-6f75-4bcd-8b12-2f3fb9efa7d0.jpeg', 0),
  ('9ac1afe6-e17c-46a5-909f-37fd2a7557ec', '5014518e-4871-4313-a7cf-e689ef25c5d8', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/75d80ab1-e1e6-4738-8185-3a67e2d710e4.jpeg', 0),
  ('9c98e44f-6106-48d5-839f-f8e8fe92026e', '713d28b7-eb61-49c7-ad12-b5102fdc1c0a', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/69988ae8-e7c6-40f6-81b3-695893d47f33.jpeg', 0),
  ('9eef5b5a-f23f-4fca-a931-dfc217570505', 'fddfcc38-68fb-4968-a412-1a5a9e6c4f4b', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/617f1e01-a6d3-4499-99d5-b424d37e587f.jpeg', 0),
  ('a11433a1-5a1f-4725-bd24-66be89aa972d', '0a8fde52-3547-43d1-a53c-3dbd74608b2f', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/611b2197-18a1-4d15-bf68-c279031f3bb5.jpeg', 0),
  ('a48a3590-f134-4192-9421-2f098d355032', '66d3d127-0a89-468d-a7c8-7a24a797a428', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/9b26c67c-2850-417c-b045-cb8817bef0da.jpg', 0),
  ('ad9c9116-f765-4192-a651-831b7f86b6b1', 'f11dbcc6-afbb-4347-94e6-abfe76a525d6', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/8d69b367-7ac7-4c87-8886-c02153b94916.jpeg', 0),
  ('b5c3e318-9e69-424a-ad87-fd9d3b6bb90c', 'a4bf6877-c7e4-40f3-9bab-0af726562335', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/import/08_mapo_tofu_1784884294545.jpg', 0),
  ('b6a87cc6-2dbf-4610-b7e5-998f9c32ba28', 'f1718b64-015b-4014-b817-d9b7afa700cd', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/import/24_american_pancakes_1784884303902.jpg', 0),
  ('b7da1cbe-e09e-41aa-9f6f-e3a7594f5287', 'ccd830f3-bcd7-44f9-9216-698daf252e7f', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/import/41_bibimbap_1784884323423.jpg', 0),
  ('bc283852-c1a8-4958-b2a2-6381669e8e9e', 'd0051fdc-c510-4cb6-8b48-0484f54ace7f', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/0caa681a-f3f2-493b-929d-6e0e5c9309e3.jpg', 0),
  ('bfecacdb-0b1a-4ee7-8b3b-c970b732e4cc', '5b17b841-b55f-4e1c-8fe7-f2afd359dd5b', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/c7394acd-65d2-473c-bef0-aebec16f7813.jpeg', 0),
  ('c1b1b5e1-491b-40fd-ab00-09654024eaaf', '2cd87c6d-a521-4edf-8b5d-a49937b1a486', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/09b03086-026a-4b6b-9d11-39b6019dc0cb.jpeg', 0),
  ('c2b6032d-40a5-4b0d-8a52-8d9fc1e925af', 'e0773218-924c-43ae-9744-6c4711d2a305', 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80', 0),
  ('c491d0da-8c60-4169-94f2-5c4397496f12', 'abeed08e-0f0f-4985-8e96-1fb99e8980f6', 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80', 0),
  ('c6f39e57-458c-477b-835a-8f56975c8614', 'c4cba2ab-0745-49be-8d33-1a40e8f12733', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/import/01_zha_jiang_mian_1784884284271.jpg', 0),
  ('c87506ca-848a-45ae-b989-cf691fede4c1', 'c4a634f8-1a7f-4c88-a7ae-5257bd48ee8f', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/bf144a82-e9b1-4da2-af7c-a30f41e8e463.jpg', 0),
  ('c913c32b-f02a-4631-a1f0-e5b819f5595e', '2070432b-ef6a-49cf-8f38-0126c3f913e8', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/fdf43efc-e12d-4bf7-8c04-fb54b5d4fa5a.jpg', 0),
  ('ce562c00-86f3-4349-bf55-8f3b708bc7d9', '0ee0dfd9-5018-4a6e-b072-b27ac82fc5e4', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/511e805d-5dbe-4c28-b3d3-7d9b3f4c0663.jpeg', 0),
  ('cf26a4a4-7d3a-4b44-be62-1110faea7c21', 'e7c9789d-a466-482c-bd1d-ab249bd90017', 'https://images.unsplash.com/photo-1590412200988-a436970781fa?auto=format&fit=crop&w=800&q=80', 0),
  ('d7210f36-e102-47b2-bad8-4a71a012b3d0', '36e9f24c-e9af-4b1d-91d4-23f2ddf65b26', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/import/25_ragu_pasta_1784884312957.jpg', 0),
  ('ddf26c1a-b64c-481a-b401-ce00fbb802b4', '80559425-37f4-407c-8bc8-3dbe089dfbb4', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/34c63069-50b4-4490-8761-5433dae37156.jpeg', 0),
  ('e08ea7a6-f51c-4e88-9403-3b032637ea1e', 'd2b65202-4448-42f8-a753-971848907ee7', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/faac21da-f15e-4884-9554-d0eee9cc2fa5.jpg', 0),
  ('e3fe6d6d-f798-4305-9d3c-0c71d85be7ea', '8583796f-02cb-4279-bb46-8de8ad08f24f', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/dab30ff9-bdac-4cbc-89e8-2cecc1a16988.jpeg', 0),
  ('e8b22dc4-9e98-40b1-b633-35309ad158f3', '51b28ac8-1825-4c1d-8b52-59d133482327', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/631b9d6e-ab56-464c-846f-9a48e38c59f0.jpeg', 0),
  ('f4abe47c-adf8-4213-b1b3-ebc43a886451', 'f3fb1c2f-77f2-4a26-89e0-b58386f8541b', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/97d2708b-1d5a-4346-a4fe-0a875b8f89f4.jpg', 0),
  ('fbed43e8-9031-412f-95d4-46609b2866d9', '8d4f8b79-51a8-4444-a292-419bdfe4ee52', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/0746eaaa-e6ce-4c53-b925-f5af2918d518.jpeg', 0),
  ('fc13c5a3-ad5a-4e7f-97ee-76def6dcea28', 'f580aaf8-d659-4fe2-9f33-134c8bcc936c', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/fc37935b-9274-41a1-aa3f-b2731f70c0cc.jpeg', 0),
  ('ffe7dda0-db97-4d1e-90d3-3dc2d5bec5eb', 'd26b302e-7d65-4ff3-a460-226d43e38e38', 'https://fqdbwnajwmwznszgxhhm.supabase.co/storage/v1/object/public/recipe-photos/e150d87f-1610-4ea2-ac68-695f8f7019d7.jpg', 0)
ON CONFLICT DO NOTHING;

-- recipe_tags: 87 row(s)
INSERT INTO public.recipe_tags (recipe_id, tag_id) VALUES
  ('0a8fde52-3547-43d1-a53c-3dbd74608b2f', '83d27de5-1b21-483f-a38a-2b30fcd934e7'),
  ('0ee0dfd9-5018-4a6e-b072-b27ac82fc5e4', '3c8f53da-5fd6-487d-8f8b-0eeed265de4e'),
  ('10a4ac78-9fbd-44be-b090-fea864147004', '1452e682-c2f9-40a1-8863-e699e436d927'),
  ('2070432b-ef6a-49cf-8f38-0126c3f913e8', '31681e71-cd0e-429f-a003-6b1d70c9b851'),
  ('2070432b-ef6a-49cf-8f38-0126c3f913e8', '1452e682-c2f9-40a1-8863-e699e436d927'),
  ('2070432b-ef6a-49cf-8f38-0126c3f913e8', '3c0e7e83-981a-43f6-a1da-9b9c0d0f82b5'),
  ('2070432b-ef6a-49cf-8f38-0126c3f913e8', '5abfa3c8-c570-4aca-90c4-ba38492c154d'),
  ('2070432b-ef6a-49cf-8f38-0126c3f913e8', '252c9a94-fe0a-42fb-98ba-74597ab39741'),
  ('23ec6c3a-2e44-47b7-86ea-c2368017ef87', 'f3040be0-5579-4a68-b105-d62b2f910dc5'),
  ('25df804f-1f25-4a9a-8331-345102892d14', '1452e682-c2f9-40a1-8863-e699e436d927'),
  ('2cd87c6d-a521-4edf-8b5d-a49937b1a486', '3c8f53da-5fd6-487d-8f8b-0eeed265de4e'),
  ('362dfadc-d169-4e97-ac18-bc1d4b56f829', '3c8f53da-5fd6-487d-8f8b-0eeed265de4e'),
  ('36e9f24c-e9af-4b1d-91d4-23f2ddf65b26', '83d27de5-1b21-483f-a38a-2b30fcd934e7'),
  ('3c267030-67ce-43e5-9281-9db7efe42c47', '3c8f53da-5fd6-487d-8f8b-0eeed265de4e'),
  ('3e5c3e83-6295-4632-8e3d-4794a0878f52', '3c8f53da-5fd6-487d-8f8b-0eeed265de4e'),
  ('5014518e-4871-4313-a7cf-e689ef25c5d8', 'f3040be0-5579-4a68-b105-d62b2f910dc5'),
  ('50cd1469-2bff-4126-ae2b-f542cb2bc9d1', '3c8f53da-5fd6-487d-8f8b-0eeed265de4e'),
  ('51b28ac8-1825-4c1d-8b52-59d133482327', '83d27de5-1b21-483f-a38a-2b30fcd934e7'),
  ('5b17b841-b55f-4e1c-8fe7-f2afd359dd5b', 'd4737896-0170-4275-92e0-6069103c3384'),
  ('5b17b841-b55f-4e1c-8fe7-f2afd359dd5b', '5abfa3c8-c570-4aca-90c4-ba38492c154d'),
  ('5b17b841-b55f-4e1c-8fe7-f2afd359dd5b', '618d6e17-0341-410a-b492-cf2efc51554d'),
  ('5b17b841-b55f-4e1c-8fe7-f2afd359dd5b', '83d27de5-1b21-483f-a38a-2b30fcd934e7'),
  ('649a849b-7f30-4fd0-b3a0-8f342d787258', '3c8f53da-5fd6-487d-8f8b-0eeed265de4e'),
  ('66d3d127-0a89-468d-a7c8-7a24a797a428', 'f3040be0-5579-4a68-b105-d62b2f910dc5'),
  ('713d28b7-eb61-49c7-ad12-b5102fdc1c0a', 'f3040be0-5579-4a68-b105-d62b2f910dc5'),
  ('73ffd515-6f58-400d-9f93-cc85d5e95e09', '83d27de5-1b21-483f-a38a-2b30fcd934e7'),
  ('75e6d13f-ce5a-42f2-8d38-cee5ab1057ad', '252c9a94-fe0a-42fb-98ba-74597ab39741'),
  ('75e6d13f-ce5a-42f2-8d38-cee5ab1057ad', '1452e682-c2f9-40a1-8863-e699e436d927'),
  ('75e6d13f-ce5a-42f2-8d38-cee5ab1057ad', '3c0e7e83-981a-43f6-a1da-9b9c0d0f82b5'),
  ('75e6d13f-ce5a-42f2-8d38-cee5ab1057ad', '5abfa3c8-c570-4aca-90c4-ba38492c154d'),
  ('7be9dec5-9bd6-48ec-bf2c-a69d83925b94', '3c8f53da-5fd6-487d-8f8b-0eeed265de4e'),
  ('80559425-37f4-407c-8bc8-3dbe089dfbb4', '83d27de5-1b21-483f-a38a-2b30fcd934e7'),
  ('83034d7b-ed09-467a-9cff-07fb056be198', '1452e682-c2f9-40a1-8863-e699e436d927'),
  ('83034d7b-ed09-467a-9cff-07fb056be198', '252c9a94-fe0a-42fb-98ba-74597ab39741'),
  ('83034d7b-ed09-467a-9cff-07fb056be198', '3c0e7e83-981a-43f6-a1da-9b9c0d0f82b5'),
  ('83034d7b-ed09-467a-9cff-07fb056be198', '31681e71-cd0e-429f-a003-6b1d70c9b851'),
  ('83034d7b-ed09-467a-9cff-07fb056be198', '0999d283-03b0-43ab-a0e7-826b27d5ece4'),
  ('83034d7b-ed09-467a-9cff-07fb056be198', '5abfa3c8-c570-4aca-90c4-ba38492c154d'),
  ('8583796f-02cb-4279-bb46-8de8ad08f24f', '3c8f53da-5fd6-487d-8f8b-0eeed265de4e'),
  ('8aab987f-e74f-4257-b444-88840cfc08e7', '3c8f53da-5fd6-487d-8f8b-0eeed265de4e'),
  ('8d4f8b79-51a8-4444-a292-419bdfe4ee52', '3c8f53da-5fd6-487d-8f8b-0eeed265de4e'),
  ('a0558b17-47a0-442d-973e-a199cd4d5a53', '3c8f53da-5fd6-487d-8f8b-0eeed265de4e'),
  ('a401c3b7-4910-4e0f-8a93-91981ddbf17b', '0999d283-03b0-43ab-a0e7-826b27d5ece4'),
  ('a401c3b7-4910-4e0f-8a93-91981ddbf17b', '252c9a94-fe0a-42fb-98ba-74597ab39741'),
  ('a401c3b7-4910-4e0f-8a93-91981ddbf17b', 'ff5d63a3-ab45-4bd3-a1ba-3843070e4327'),
  ('a4bf6877-c7e4-40f3-9bab-0af726562335', '252c9a94-fe0a-42fb-98ba-74597ab39741'),
  ('a4bf6877-c7e4-40f3-9bab-0af726562335', '3c8f53da-5fd6-487d-8f8b-0eeed265de4e'),
  ('a4bf6877-c7e4-40f3-9bab-0af726562335', '618d6e17-0341-410a-b492-cf2efc51554d'),
  ('a4bf6877-c7e4-40f3-9bab-0af726562335', '5abfa3c8-c570-4aca-90c4-ba38492c154d'),
  ('a5a56f0a-622e-402c-9534-0f8459ecb316', '1452e682-c2f9-40a1-8863-e699e436d927'),
  ('abeed08e-0f0f-4985-8e96-1fb99e8980f6', '618d6e17-0341-410a-b492-cf2efc51554d'),
  ('abeed08e-0f0f-4985-8e96-1fb99e8980f6', '83d27de5-1b21-483f-a38a-2b30fcd934e7'),
  ('abeed08e-0f0f-4985-8e96-1fb99e8980f6', 'd4737896-0170-4275-92e0-6069103c3384'),
  ('abeed08e-0f0f-4985-8e96-1fb99e8980f6', '5abfa3c8-c570-4aca-90c4-ba38492c154d'),
  ('afc9e9f8-7f34-4279-824d-72c4de3dd3ae', '3c8f53da-5fd6-487d-8f8b-0eeed265de4e'),
  ('b0db6fcc-db48-4ad3-8a00-0b164c5cf7ba', '3c8f53da-5fd6-487d-8f8b-0eeed265de4e'),
  ('bcd8ce3e-ca1f-467f-953e-b8d22be8c0a2', '3c8f53da-5fd6-487d-8f8b-0eeed265de4e'),
  ('c4a634f8-1a7f-4c88-a7ae-5257bd48ee8f', '83d27de5-1b21-483f-a38a-2b30fcd934e7'),
  ('c4cba2ab-0745-49be-8d33-1a40e8f12733', '3c8f53da-5fd6-487d-8f8b-0eeed265de4e'),
  ('ccd830f3-bcd7-44f9-9216-698daf252e7f', '1452e682-c2f9-40a1-8863-e699e436d927'),
  ('d0051fdc-c510-4cb6-8b48-0484f54ace7f', '1452e682-c2f9-40a1-8863-e699e436d927'),
  ('d26b302e-7d65-4ff3-a460-226d43e38e38', 'f3040be0-5579-4a68-b105-d62b2f910dc5'),
  ('d26b302e-7d65-4ff3-a460-226d43e38e38', '3c0e7e83-981a-43f6-a1da-9b9c0d0f82b5'),
  ('d26b302e-7d65-4ff3-a460-226d43e38e38', '0999d283-03b0-43ab-a0e7-826b27d5ece4'),
  ('d26b302e-7d65-4ff3-a460-226d43e38e38', 'f77159ca-0fff-457c-8845-0b82a27292e8'),
  ('d26b302e-7d65-4ff3-a460-226d43e38e38', '5abfa3c8-c570-4aca-90c4-ba38492c154d'),
  ('d2b65202-4448-42f8-a753-971848907ee7', '3c8f53da-5fd6-487d-8f8b-0eeed265de4e'),
  ('dabeccd5-3978-422b-b9aa-0b29c73c7696', 'f3040be0-5579-4a68-b105-d62b2f910dc5'),
  ('dabeccd5-3978-422b-b9aa-0b29c73c7696', '5abfa3c8-c570-4aca-90c4-ba38492c154d'),
  ('dabeccd5-3978-422b-b9aa-0b29c73c7696', 'f77159ca-0fff-457c-8845-0b82a27292e8'),
  ('dabeccd5-3978-422b-b9aa-0b29c73c7696', 'ff5d63a3-ab45-4bd3-a1ba-3843070e4327'),
  ('e0773218-924c-43ae-9744-6c4711d2a305', 'ff5d63a3-ab45-4bd3-a1ba-3843070e4327'),
  ('e0773218-924c-43ae-9744-6c4711d2a305', '5abfa3c8-c570-4aca-90c4-ba38492c154d'),
  ('e0773218-924c-43ae-9744-6c4711d2a305', '1452e682-c2f9-40a1-8863-e699e436d927'),
  ('e0773218-924c-43ae-9744-6c4711d2a305', 'd4737896-0170-4275-92e0-6069103c3384'),
  ('e7c9789d-a466-482c-bd1d-ab249bd90017', '252c9a94-fe0a-42fb-98ba-74597ab39741'),
  ('e7c9789d-a466-482c-bd1d-ab249bd90017', 'a0a389e4-8bad-4ffe-8468-6445ba1e65d5'),
  ('e7c9789d-a466-482c-bd1d-ab249bd90017', '618d6e17-0341-410a-b492-cf2efc51554d'),
  ('e7c9789d-a466-482c-bd1d-ab249bd90017', 'f3040be0-5579-4a68-b105-d62b2f910dc5'),
  ('f3fb1c2f-77f2-4a26-89e0-b58386f8541b', '3c8f53da-5fd6-487d-8f8b-0eeed265de4e'),
  ('f580aaf8-d659-4fe2-9f33-134c8bcc936c', '3c8f53da-5fd6-487d-8f8b-0eeed265de4e'),
  ('f7bd4c0d-064a-4b1e-9665-ed22c8acf58e', '83d27de5-1b21-483f-a38a-2b30fcd934e7'),
  ('fb9b53d7-c01c-4001-baec-baefff0191bd', 'f3040be0-5579-4a68-b105-d62b2f910dc5'),
  ('fddfcc38-68fb-4968-a412-1a5a9e6c4f4b', '252c9a94-fe0a-42fb-98ba-74597ab39741'),
  ('fddfcc38-68fb-4968-a412-1a5a9e6c4f4b', 'f3040be0-5579-4a68-b105-d62b2f910dc5'),
  ('fddfcc38-68fb-4968-a412-1a5a9e6c4f4b', '5abfa3c8-c570-4aca-90c4-ba38492c154d'),
  ('fddfcc38-68fb-4968-a412-1a5a9e6c4f4b', '3c0e7e83-981a-43f6-a1da-9b9c0d0f82b5')
ON CONFLICT DO NOTHING;

-- plan_slots: 12 row(s)
INSERT INTO public.plan_slots (id, date, meal_type, eat_out, takeaway, cook_home, cooked_at) VALUES
  ('8f0fd76d-c368-4ee5-a65e-4ae826fda1c0', '2026-07-20', 'breakfast', false, false, true, NULL),
  ('7b9bcafc-3d45-4707-95b1-a255937f2f00', '2026-07-21', 'dinner', false, false, true, NULL),
  ('24c07c52-804b-4d8a-b560-05d273eb486d', '2026-07-22', 'dinner', false, false, true, NULL),
  ('a83cfb66-32e1-41d7-87ce-19eb92b96973', '2026-07-23', 'dinner', false, false, true, NULL),
  ('6e7c61e1-65a7-42bc-9f48-f312a355a390', '2026-07-23', 'lunch', false, false, true, NULL),
  ('d39ae4f9-4d5e-4191-a63e-31d3ab6a590d', '2026-07-23', 'breakfast', false, false, true, NULL),
  ('2f9c2e92-cf7e-4539-a18d-00c039a1cbb2', '2026-08-01', 'dinner', false, false, true, NULL),
  ('20583bc2-a4d0-4e3e-a236-49db7aac47e3', '2026-08-02', 'lunch', false, false, true, NULL),
  ('967dddd1-3fd3-4a29-b15f-215a6d7f5f0f', '2026-08-03', 'dinner', false, false, true, NULL),
  ('d56def02-a419-4d81-8fef-c35f599a3bde', '2026-08-04', 'dinner', false, false, true, NULL),
  ('2aa0b20c-0ff6-4878-a242-78af7df575fc', '2026-08-05', 'dinner', false, false, true, NULL),
  ('0f5f1f57-a60a-4a1b-b956-2569c6a3306f', '2026-08-06', 'dinner', false, false, true, NULL)
ON CONFLICT DO NOTHING;

-- plan_slot_recipes: 14 row(s)
INSERT INTO public.plan_slot_recipes (id, slot_id, recipe_id, sort_order, servings) VALUES
  ('209f79ac-7c70-43be-914f-552264b826d6', '0f5f1f57-a60a-4a1b-b956-2569c6a3306f', 'fddfcc38-68fb-4968-a412-1a5a9e6c4f4b', 0, 1),
  ('2cee7529-28c9-45a3-bf79-0073a95cfb67', '2aa0b20c-0ff6-4878-a242-78af7df575fc', '8aab987f-e74f-4257-b444-88840cfc08e7', 0, 1),
  ('3f1d2e48-54bc-4353-ba06-87755ad289d6', '2f9c2e92-cf7e-4539-a18d-00c039a1cbb2', 'a5a56f0a-622e-402c-9534-0f8459ecb316', 0, 1),
  ('471ab67c-793b-4739-8b1d-b4d556cb45b9', '7b9bcafc-3d45-4707-95b1-a255937f2f00', 'a4bf6877-c7e4-40f3-9bab-0af726562335', 0, 1),
  ('6c1997b6-9258-46b0-8cc3-80055c993b89', 'a83cfb66-32e1-41d7-87ce-19eb92b96973', 'e0773218-924c-43ae-9744-6c4711d2a305', 0, 1),
  ('716866fb-8841-4856-89b8-b0f1b5779120', '24c07c52-804b-4d8a-b560-05d273eb486d', 'e7c9789d-a466-482c-bd1d-ab249bd90017', 0, 1),
  ('72c4692b-e965-47dd-8c42-4bbec5a0d2e4', 'd39ae4f9-4d5e-4191-a63e-31d3ab6a590d', 'dabeccd5-3978-422b-b9aa-0b29c73c7696', 0, 1),
  ('7404cb73-06e9-4aae-ae18-91a6db53b7dc', '6e7c61e1-65a7-42bc-9f48-f312a355a390', 'abeed08e-0f0f-4985-8e96-1fb99e8980f6', 0, 1),
  ('7682903d-5c27-4c02-8c31-1203dc28d2af', '967dddd1-3fd3-4a29-b15f-215a6d7f5f0f', '5b17b841-b55f-4e1c-8fe7-f2afd359dd5b', 0, 1),
  ('8ad0c151-c131-440b-b6bc-5a14e8b95718', 'd56def02-a419-4d81-8fef-c35f599a3bde', 'd26b302e-7d65-4ff3-a460-226d43e38e38', 0, 1),
  ('bae8bf75-68ea-4963-a208-7074c51d746a', 'd56def02-a419-4d81-8fef-c35f599a3bde', '3e5c3e83-6295-4632-8e3d-4794a0878f52', 1, 1),
  ('dd5d639f-b392-483c-b21f-917030a97ca9', '20583bc2-a4d0-4e3e-a236-49db7aac47e3', '2cd87c6d-a521-4edf-8b5d-a49937b1a486', 0, 1),
  ('e9c22ac9-7ce2-4c2e-9cbd-a2169914a335', '8f0fd76d-c368-4ee5-a65e-4ae826fda1c0', 'e7c9789d-a466-482c-bd1d-ab249bd90017', 0, 1),
  ('f6d963d0-7598-4584-a337-6804304b2501', '6e7c61e1-65a7-42bc-9f48-f312a355a390', 'a4bf6877-c7e4-40f3-9bab-0af726562335', 1, 1)
ON CONFLICT DO NOTHING;

-- pantry_items: 92 row(s)
INSERT INTO public.pantry_items (id, name_en, created_at, category_id, name_it, name_zh) VALUES
  ('058763ec-6f81-4271-9bd8-bfa9ec1f1b2a', 'Fusilli', '2026-07-24T12:05:48.677485+00:00', '449ca4d4-0c2b-458a-81c6-10f8dbd5b2f3', 'Fusilli', '螺旋形意面'),
  ('080722f5-d683-4a44-9da9-1f2abe9adecf', 'Cheese slice', '2026-07-24T12:05:48.677485+00:00', '32878f5e-2f3f-401c-895d-76c882cb0758', 'Formaggio a fette', '芝士片'),
  ('092a744d-fb48-49d3-bca6-0705e59d7673', 'Soy sauce', '2026-07-24T12:05:48.677485+00:00', 'af496699-c124-4c1a-b69d-cc699f8165c7', 'Salsa di soia', '酱油'),
  ('0ee76676-7bb9-43fb-a9aa-2b875eba9ee2', 'Black pepper', '2026-07-24T12:05:48.677485+00:00', '2f69ad7e-d198-4c83-adbf-8b32a827660a', 'Pepe nero', '黑胡椒'),
  ('0f970402-d745-4f7a-9c80-9881cb512853', 'White pepper', '2026-07-24T12:05:48.677485+00:00', '2f69ad7e-d198-4c83-adbf-8b32a827660a', 'Pepe bianco', '白胡椒'),
  ('0fbbd57c-e768-4d58-ac68-42d71ea5f564', 'Baozi', '2026-07-24T12:05:48.677485+00:00', '32878f5e-2f3f-401c-895d-76c882cb0758', 'Baozi (panini al vapore)', '包子'),
  ('10f81975-e8be-464a-b487-9e32ad7389cc', 'Hard candies', '2026-07-24T12:05:48.677485+00:00', '0c34cfd9-9fd3-4812-a6e2-8109aba9c3b9', 'Caramelle dure', '硬糖'),
  ('119cceb1-642a-461b-9e03-551f67b51ef1', 'White wine vinegar', '2026-07-24T12:05:48.677485+00:00', '2f69ad7e-d198-4c83-adbf-8b32a827660a', 'Aceto di vino bianco', '白葡萄醋'),
  ('13236240-607c-470f-9356-79c6aba49d49', 'Paprika', '2026-07-24T12:05:48.677485+00:00', '2f69ad7e-d198-4c83-adbf-8b32a827660a', 'Paprika', '红椒粉'),
  ('133a4c1e-3ed9-4a04-ae29-7f4ef5998055', 'Chilli flakes', '2026-07-24T12:05:48.677485+00:00', '2f69ad7e-d198-4c83-adbf-8b32a827660a', 'Peperoncino in fiocchi', '辣椒片'),
  ('141b3424-1870-40d8-843e-8424c9004e03', 'Garlic chili sauce', '2026-07-24T12:05:48.677485+00:00', 'af496699-c124-4c1a-b69d-cc699f8165c7', 'Salsa di peperoncino all''aglio', '蒜蓉辣椒酱'),
  ('1806b129-7578-4bd1-8dae-ff12f83ec8fe', 'Rice cake slices', '2026-07-24T12:05:48.677485+00:00', '32878f5e-2f3f-401c-895d-76c882cb0758', 'Fette di torta di riso', '年糕片'),
  ('1cdb4221-6000-47f2-9da0-17ae306c1916', 'Sweet corn', '2026-07-24T12:05:48.677485+00:00', '2f69ad7e-d198-4c83-adbf-8b32a827660a', 'Mais dolce', '甜玉米'),
  ('1f230d33-f3b5-46b9-b59f-ae946cc9ac26', 'White rice', '2026-07-24T12:05:48.677485+00:00', '449ca4d4-0c2b-458a-81c6-10f8dbd5b2f3', 'Riso bianco', '白米'),
  ('23501785-e662-4b0c-b95a-20639b76c3f8', 'Vietnamese fried spring rolls', '2026-07-24T12:05:48.677485+00:00', '32878f5e-2f3f-401c-895d-76c882cb0758', 'Involtini primavera vietnamiti fritti', '越南炸春卷'),
  ('24182e9d-8ecf-46c4-ad51-7f7056261933', 'Sweet bean sauce', '2026-07-24T12:05:48.677485+00:00', 'af496699-c124-4c1a-b69d-cc699f8165c7', 'Salsa di soia dolce', '甜面酱'),
  ('29ebc412-27f4-4fe9-a756-3af6983d8f59', 'Rosemary', '2026-07-24T12:05:48.677485+00:00', '2f69ad7e-d198-4c83-adbf-8b32a827660a', 'Rosmarino', '迷迭香'),
  ('2ae3afee-d550-4e43-8986-e6db767e6abb', 'Baking powder', '2026-07-24T12:05:48.677485+00:00', 'f5ef77e0-b606-412c-b2cc-a2839aa5fc43', 'Lievito in polvere', '泡打粉'),
  ('2bbe0290-694d-48ee-9398-75e1253f90f0', 'Tomato passata', '2026-07-24T12:05:48.677485+00:00', 'af496699-c124-4c1a-b69d-cc699f8165c7', 'Passata di pomodoro', '番茄泥'),
  ('3d24ac24-7b5f-4b92-982d-a77d5bbf390c', 'Sesame paste', '2026-07-24T12:05:48.677485+00:00', 'af496699-c124-4c1a-b69d-cc699f8165c7', 'Pasta di sesamo', '芝麻酱'),
  ('3f1fe77f-9428-41eb-bb08-84967b4c549e', 'Barilla ground coffee', '2026-07-24T12:05:48.677485+00:00', '0c34cfd9-9fd3-4812-a6e2-8109aba9c3b9', 'Caffè macinato Barilla', '百味来研磨咖啡'),
  ('403c0f29-ee7a-430c-84d8-6bb216cb12a2', 'Spaghetti', '2026-07-24T12:05:48.677485+00:00', '449ca4d4-0c2b-458a-81c6-10f8dbd5b2f3', 'Spaghetti', '意大利细面'),
  ('447d69a4-e367-4c3a-871e-40b1f612485f', 'Chilli rings', '2026-07-24T12:05:48.677485+00:00', '32878f5e-2f3f-401c-895d-76c882cb0758', 'Anelli di peperoncino', '辣椒圈'),
  ('4a225a8b-028f-48c6-949c-38a333e1578b', 'Lavazza coffee', '2026-07-24T12:05:48.677485+00:00', '0c34cfd9-9fd3-4812-a6e2-8109aba9c3b9', 'Caffè Lavazza', '拉瓦萨咖啡'),
  ('4f46eb55-c1a3-46ac-92d0-f81aeeae47e1', 'Olive oil', '2026-07-24T12:05:48.677485+00:00', 'af496699-c124-4c1a-b69d-cc699f8165c7', 'Olio d''oliva', '橄榄油'),
  ('576b2ede-09a1-44a9-b353-3ae4bedc25f9', 'Curry cubes', '2026-07-24T12:05:48.677485+00:00', '2f69ad7e-d198-4c83-adbf-8b32a827660a', 'Cubetti di curry', '咖喱块'),
  ('5779ffd2-ccfe-4812-a0e1-43fde762aa19', 'Rough flour', '2026-07-24T12:05:48.677485+00:00', 'f5ef77e0-b606-412c-b2cc-a2839aa5fc43', 'Farina grezza', '粗磨面粉'),
  ('581bdf07-7f85-45ff-9ecc-52f91f78a84d', 'Fig jam', '2026-07-24T12:05:48.677485+00:00', 'af496699-c124-4c1a-b69d-cc699f8165c7', 'Marmellata di fichi', '无花果酱'),
  ('58587c7d-2e70-416e-b170-e7aae5c637a2', 'Couscous', '2026-07-24T12:05:48.677485+00:00', '449ca4d4-0c2b-458a-81c6-10f8dbd5b2f3', 'Couscous', '古斯米'),
  ('59c03f62-c77e-449d-a820-7b298fbab7da', 'Salmon', '2026-07-24T12:05:48.677485+00:00', '32878f5e-2f3f-401c-895d-76c882cb0758', 'Salmone', '三文鱼'),
  ('5b5c9392-4a01-4164-8997-44662621e4f4', 'Cookies / biscuits', '2026-07-24T12:05:48.677485+00:00', '0c34cfd9-9fd3-4812-a6e2-8109aba9c3b9', 'Biscotti', '饼干'),
  ('5b5fd0cc-ee28-497f-ac91-d176d62a8e5f', 'Peanuts', '2026-07-24T12:05:48.677485+00:00', '2f69ad7e-d198-4c83-adbf-8b32a827660a', 'Arachidi', '花生'),
  ('5d42afb6-76c2-4ea2-a680-2e3b38a30875', 'Paglia e Fieno (egg pasta)', '2026-07-24T12:05:48.677485+00:00', '449ca4d4-0c2b-458a-81c6-10f8dbd5b2f3', 'Paglia e Fieno (pasta all''uovo)', '蛋黄宽细面'),
  ('60ad85d1-0008-47cb-9e9b-43f127799bf9', 'Hot dog buns', '2026-07-24T12:05:48.677485+00:00', '32878f5e-2f3f-401c-895d-76c882cb0758', 'Panini per hot dog', '热狗面包'),
  ('62550e88-5236-4f63-9efb-e59740d21c76', 'Peas', '2026-07-24T12:05:48.677485+00:00', '2f69ad7e-d198-4c83-adbf-8b32a827660a', 'Piselli', '豌豆'),
  ('63e77fc0-d1ac-433f-91ba-0edd4124e367', 'Qingtuan (green rice cake)', '2026-07-24T12:05:48.677485+00:00', '32878f5e-2f3f-401c-895d-76c882cb0758', 'Qingtuan (torta di riso verde)', '青团'),
  ('6563c61c-0a55-4c6a-a924-d233a2ee694d', 'Ketchup', '2026-07-24T12:05:48.677485+00:00', 'af496699-c124-4c1a-b69d-cc699f8165c7', 'Ketchup', '番茄酱'),
  ('688e42bb-d1d6-468c-8362-b4cd9a4be24b', 'Cumin', '2026-07-24T12:05:48.677485+00:00', '2f69ad7e-d198-4c83-adbf-8b32a827660a', 'Cumino', '孜然'),
  ('6fa999f3-0dba-41a3-bd2e-1886ade45227', 'Fresh mozzarella', '2026-07-24T12:05:48.677485+00:00', '43d6600f-7f51-4665-b476-a108a209f48a', 'Mozzarella fresca', '新鲜马苏里拉芝士'),
  ('75048930-f350-4a82-8a67-d7e5cb9f4c18', 'Rice noodles', '2026-07-24T12:05:48.677485+00:00', '449ca4d4-0c2b-458a-81c6-10f8dbd5b2f3', 'Noodles di riso', '米粉'),
  ('7910cdcd-9d36-453b-883e-100fc2f0ee3c', 'Bell pepper', '2026-07-24T12:05:48.677485+00:00', 'cee65ea0-4e6b-4bd5-adb3-3a1adaf71eb0', 'Peperone', '甜椒'),
  ('7af6c76f-d72a-4488-a6e4-70fddf7310f3', 'Sunflower oil', '2026-07-24T12:05:48.677485+00:00', '2f69ad7e-d198-4c83-adbf-8b32a827660a', 'Olio di girasole', '葵花籽油'),
  ('81fdc2e9-ff2d-4eca-ad26-0e1f9cec3303', 'Tuna', '2026-07-24T12:05:48.677485+00:00', '2f69ad7e-d198-4c83-adbf-8b32a827660a', 'Tonno', '金枪鱼'),
  ('85fb9920-7235-4b99-bba5-3181a7bd1198', 'Linguine', '2026-07-24T12:05:48.677485+00:00', '449ca4d4-0c2b-458a-81c6-10f8dbd5b2f3', 'Linguine', '意大利扁面'),
  ('87289ba7-66ab-43bb-ab6d-29509c229a85', 'Silk tofu', '2026-07-24T12:05:48.677485+00:00', '2f69ad7e-d198-4c83-adbf-8b32a827660a', 'Tofu di seta', '绢豆腐'),
  ('8774d74a-6c82-4d67-96c2-b940b39baf27', 'Five-spice powder', '2026-07-24T12:05:48.677485+00:00', '2f69ad7e-d198-4c83-adbf-8b32a827660a', 'Cinque spezie', '五香粉'),
  ('88715a6e-8e3c-416f-a866-47c7dc382378', 'Chili crisp', '2026-07-24T12:05:48.677485+00:00', 'af496699-c124-4c1a-b69d-cc699f8165c7', 'Olio di peperoncino croccante', '辣椒脆油'),
  ('896ca29f-2b41-4c70-bb0d-afd61aa20ae7', 'Salt', '2026-07-24T12:05:48.677485+00:00', 'f5ef77e0-b606-412c-b2cc-a2839aa5fc43', 'Sale', '盐'),
  ('8b8d3499-acef-4e6f-9e75-f84b781ca151', 'Burger Patties', '2026-07-27T07:31:52.896822+00:00', '32878f5e-2f3f-401c-895d-76c882cb0758', NULL, NULL),
  ('8ec7a139-d5dc-4108-861e-3e3cb5d0ab4b', 'Mustard', '2026-07-24T12:05:48.677485+00:00', 'af496699-c124-4c1a-b69d-cc699f8165c7', 'Senape', '芥末'),
  ('90855e3e-f577-4ab9-bfa1-b646f939a3b7', 'Black vinegar', '2026-07-24T12:05:48.677485+00:00', 'af496699-c124-4c1a-b69d-cc699f8165c7', 'Aceto nero', '黑醋'),
  ('911ceec1-5cd6-44ea-a658-c2dfba011d56', 'Ground onion', '2026-07-24T12:05:48.677485+00:00', '32878f5e-2f3f-401c-895d-76c882cb0758', 'Cipolla macinata', '洋葱末'),
  ('93cd4ab0-6440-4156-b899-8883bf145d05', 'Spice cubes', '2026-07-24T12:05:48.677485+00:00', '32878f5e-2f3f-401c-895d-76c882cb0758', 'Cubetti di spezie', '香料块'),
  ('95f57c83-f976-4273-b1b9-1ffb7810f7a4', 'Low-protein flour', '2026-07-27T07:33:46.486295+00:00', 'f5ef77e0-b606-412c-b2cc-a2839aa5fc43', NULL, '低筋面粉'),
  ('96596feb-515f-4f54-8d2b-d8e0047d5145', 'Lime juice', '2026-07-24T12:05:48.677485+00:00', 'af496699-c124-4c1a-b69d-cc699f8165c7', 'Succo di lime', '青柠汁'),
  ('9b00477e-99f3-420d-bf1a-ddc509c1eb55', 'Frozen croissant', '2026-07-24T12:05:48.677485+00:00', '32878f5e-2f3f-401c-895d-76c882cb0758', 'Croissant surgelato', '冷冻牛角包'),
  ('9cf2123a-3182-4ab3-aa42-dd96ff8a5c2f', 'Cheese', '2026-07-24T12:05:48.677485+00:00', '43d6600f-7f51-4665-b476-a108a209f48a', 'Formaggio', '芝士'),
  ('a506bf9e-e650-41c5-bd9d-a077d1ddf5a1', 'Chips', '2026-07-24T12:05:48.677485+00:00', '32878f5e-2f3f-401c-895d-76c882cb0758', 'Patatine fritte', '薯条 / 薯片'),
  ('a8dbbcef-5437-4834-8f68-09fbf8e4f18a', 'Tigullio Radicchio & Speck sauce', '2026-07-24T12:05:48.677485+00:00', 'af496699-c124-4c1a-b69d-cc699f8165c7', 'Sugo Tigullio radicchio e speck', '蒂古利奥菊苣熏火腿酱'),
  ('ac96c000-0ae5-4463-b079-e06e26ad7986', 'Basil', '2026-07-24T12:05:48.677485+00:00', '2f69ad7e-d198-4c83-adbf-8b32a827660a', 'Orzo', '大麦'),
  ('aee44707-2244-460b-9402-db8d236ac002', 'Amatriciana sauce', '2026-07-24T12:05:48.677485+00:00', 'af496699-c124-4c1a-b69d-cc699f8165c7', 'Sugo all''Amatriciana', '阿马特里恰纳酱'),
  ('b101375e-d1bb-43c3-9e95-a39231fc9162', 'Butter', '2026-07-24T12:05:48.677485+00:00', '43d6600f-7f51-4665-b476-a108a209f48a', 'Burro', '黄油'),
  ('b47d770c-27d9-4b3d-8a8f-632ec144614b', 'Cavatappi', '2026-07-24T12:05:48.677485+00:00', '449ca4d4-0c2b-458a-81c6-10f8dbd5b2f3', 'Cavatappi', '螺旋管形意面'),
  ('b92e9f2a-f525-49f7-8ab0-c87e2aa6de05', 'UHT milk', '2026-07-24T12:05:48.677485+00:00', '43d6600f-7f51-4665-b476-a108a209f48a', 'Latte UHT', '常温奶 (UHT)'),
  ('bb5f0669-1a1f-44b4-b411-d8818a1f2146', 'Confit de canard', '2026-07-24T12:05:48.677485+00:00', '32878f5e-2f3f-401c-895d-76c882cb0758', 'Confit d''anatra', '油封鸭'),
  ('be132d19-3d08-4ce1-90d6-1e421043e32d', 'ground cumin', '2026-07-27T07:47:27.832323+00:00', '2f69ad7e-d198-4c83-adbf-8b32a827660a', NULL, NULL),
  ('c231e8cc-ad64-47df-ac6c-3f09332c3a90', 'Green curry paste', '2026-07-24T12:05:48.677485+00:00', 'af496699-c124-4c1a-b69d-cc699f8165c7', 'Pasta di curry verde', '绿咖喱酱'),
  ('c87f413d-139d-4f59-aa28-a405a536ea2b', 'Pumpkin seeds', '2026-07-24T12:05:48.677485+00:00', '2f69ad7e-d198-4c83-adbf-8b32a827660a', 'Semi di zucca', '南瓜籽'),
  ('c886a603-70d9-4c07-8fbb-22132cc7775e', 'Oyster sauce', '2026-07-24T12:05:48.677485+00:00', 'af496699-c124-4c1a-b69d-cc699f8165c7', 'Salsa di ostriche', '蚝油'),
  ('c8b9a158-fca1-4d49-9b23-60e7e915743b', 'Oregano', '2026-07-24T12:05:48.677485+00:00', '2f69ad7e-d198-4c83-adbf-8b32a827660a', 'Origano', '牛至'),
  ('c93d21f0-4a2d-418f-9794-e6759cd6823a', 'Sliced pork belly', '2026-07-24T12:05:48.677485+00:00', '32878f5e-2f3f-401c-895d-76c882cb0758', 'Pancetta di maiale a fette', '五花肉片'),
  ('c986df4e-e982-495b-9cd9-ecd3627ab669', 'Chinese cooking wine', '2026-07-24T12:05:48.677485+00:00', 'af496699-c124-4c1a-b69d-cc699f8165c7', 'Vino di riso cinese', '黄酒'),
  ('c9a481a5-d598-4fc4-8f29-49ab89cb3a72', 'Fried pumpkin flower', '2026-07-24T12:05:48.677485+00:00', '32878f5e-2f3f-401c-895d-76c882cb0758', 'Fiori di zucca fritti', '炸南瓜花'),
  ('cabd2fe7-d784-4932-9bfd-a28275bddcfa', 'Burger buns', '2026-07-24T12:05:48.677485+00:00', '32878f5e-2f3f-401c-895d-76c882cb0758', 'Panini per hamburger', '汉堡包'),
  ('ce65ac12-ca81-4be1-b7f2-f4e42b0e9f63', 'Garlic', '2026-07-24T12:05:48.677485+00:00', '32878f5e-2f3f-401c-895d-76c882cb0758', 'Aglio', '大蒜'),
  ('d1529f78-2943-4e4e-890a-6dbc9a3ec491', 'Mayonnaise', '2026-07-24T12:05:48.677485+00:00', '43d6600f-7f51-4665-b476-a108a209f48a', 'Maionese', '蛋黄酱'),
  ('d2f1f7c2-8a89-4bcc-97e3-af8f292ae7ad', 'Soybean paste', '2026-07-24T12:05:48.677485+00:00', 'af496699-c124-4c1a-b69d-cc699f8165c7', 'Pasta di soia gialla', '黄豆酱'),
  ('d5e179cb-490f-471a-9f62-15ccc5edf651', 'Sesame oil', '2026-07-24T12:05:48.677485+00:00', 'af496699-c124-4c1a-b69d-cc699f8165c7', 'Olio di sesamo', '芝麻油'),
  ('d91aad14-3790-44fa-b5eb-599292a94993', 'Baking soda', '2026-07-24T12:05:48.677485+00:00', 'f5ef77e0-b606-412c-b2cc-a2839aa5fc43', 'Bicarbonato di sodio', '小苏打'),
  ('d9f3485f-aa78-4e0f-be02-130eb17e3a6b', 'Fish nuggets', '2026-07-24T12:05:48.677485+00:00', '32878f5e-2f3f-401c-895d-76c882cb0758', 'Bocconcini di pesce', '鱼块'),
  ('db5b03c2-6f3c-41c2-a89b-926e2b653b48', 'Flaxseed', '2026-07-24T12:05:48.677485+00:00', '2f69ad7e-d198-4c83-adbf-8b32a827660a', 'Semi di lino', '亚麻籽'),
  ('dd2effb7-a2bc-4557-845e-d11bece97ae6', 'silken tofu', '2026-07-27T07:47:58.040745+00:00', '2f69ad7e-d198-4c83-adbf-8b32a827660a', NULL, NULL),
  ('e4e29de6-c74f-45af-922b-62ef2f819df9', 'Pickles / cornichons', '2026-07-24T12:05:48.677485+00:00', '2f69ad7e-d198-4c83-adbf-8b32a827660a', 'Cetriolini sottaceto', '酸黄瓜'),
  ('ea7bc805-22eb-4d4d-926d-54d365a73f18', 'Breadcrumbs', '2026-07-24T12:05:48.677485+00:00', '449ca4d4-0c2b-458a-81c6-10f8dbd5b2f3', 'Pangrattato', '面包糠'),
  ('f51a6419-b042-487d-90bc-26e5944486b5', 'Thirteen-spice powder', '2026-07-24T12:05:48.677485+00:00', '2f69ad7e-d198-4c83-adbf-8b32a827660a', 'Miscela di tredici spezie', '十三香'),
  ('f549e643-c311-46c4-8b8c-570f63e3edbf', 'Diced chicken', '2026-07-24T12:05:48.677485+00:00', '32878f5e-2f3f-401c-895d-76c882cb0758', 'Pollo a cubetti', '鸡肉丁'),
  ('f5a78e7d-7fb0-4b92-ad66-120d9541e228', 'Granola', '2026-07-24T12:05:48.677485+00:00', '2f69ad7e-d198-4c83-adbf-8b32a827660a', 'Granola', '燕麦脆片'),
  ('f8f330c7-1187-445f-bb89-1713718c9cfb', 'Risotto rice', '2026-07-24T12:05:48.677485+00:00', '449ca4d4-0c2b-458a-81c6-10f8dbd5b2f3', 'Riso per risotto', '意式烩饭米'),
  ('fb8f6eb7-5421-4920-b943-aab6935e83f1', 'Flat noodles', '2026-07-24T12:05:48.677485+00:00', '449ca4d4-0c2b-458a-81c6-10f8dbd5b2f3', 'Tagliatelle piatte', '宽面'),
  ('fbdd987d-8bb1-4343-99dc-c519e8c98dd5', 'Beef flatbread', '2026-07-24T12:05:48.677485+00:00', '32878f5e-2f3f-401c-895d-76c882cb0758', 'Piadina di manzo', '牛肉泡泡饼'),
  ('fc32121b-d8c6-4bd1-8541-e422f904eb91', 'Chocolate truffles', '2026-07-24T12:05:48.677485+00:00', '0c34cfd9-9fd3-4812-a6e2-8109aba9c3b9', 'Tartufini al cioccolato', '巧克力松露'),
  ('fd853f6e-7977-4517-8236-e65a5f59743c', 'Thyme', '2026-07-24T12:05:48.677485+00:00', '2f69ad7e-d198-4c83-adbf-8b32a827660a', 'Timo', '百里香')
ON CONFLICT DO NOTHING;

-- shopping_list_items: no rows

-- restaurants: 1 row(s)
INSERT INTO public.restaurants (id, name, created_at) VALUES
  ('4cb25252-253a-4a4f-a2ae-4921997ac944', 'The Ash', '2026-07-21T18:33:41.533637+00:00')
ON CONFLICT DO NOTHING;

-- restaurant_visits: 1 row(s)
INSERT INTO public.restaurant_visits (id, restaurant_id, visit_date, score_location, score_environment, score_service, score_pricing, score_taste, comments, created_at, updated_at) VALUES
  ('4004129d-9a0b-4463-bde3-fc4f527c76f4', '4cb25252-253a-4a4f-a2ae-4921997ac944', '2026-07-21', 4, 4, 4, 3, 4, 'cheap burgers for lunch otherwise super expensive', '2026-07-21T18:34:40.566828+00:00', '2026-07-21T18:34:40.566828+00:00')
ON CONFLICT DO NOTHING;

-- ingredient_lines_backup_2026_08_12: 340 row(s)
INSERT INTO public.ingredient_lines_backup_2026_08_12 (id, recipe_id, sort_order, quantity, unit, name_en, name_it, name_zh) VALUES
  ('000e970d-c15f-4e53-b335-852214095858', 'dabeccd5-3978-422b-b9aa-0b29c73c7696', 2, 400, 'g', 'crushed tomatoes', 'pomodori pelati', '番茄碎'),
  ('00cddddf-43e2-4d74-a9cc-a7aa1f3386b1', 'c4cba2ab-0745-49be-8d33-1a40e8f12733', 3, 1, 'tbsp', 'Sweet bean sauce', 'Salsa di fagioli dolce (tianmianjiang)', '甜面酱'),
  ('01a862cb-96ec-475b-9573-26212b3db59a', 'afc9e9f8-7f34-4279-824d-72c4de3dd3ae', 8, NULL, NULL, 'Sesame seeds, to garnish', 'Semi di sesamo, per guarnire', '芝麻，装饰用'),
  ('01d3cd88-9a49-4653-8124-a9a388210e14', 'ffbf7ae2-7f0f-4988-809a-35fb687860bc', 2, NULL, NULL, 'Toppings/seasoning: five-spice powder, salt, sesame seeds, cooking oil', 'Guarnizione/condimento: cinque spezie, sale, semi di sesamo, olio da cucina', '调味：五香粉、盐、芝麻、食用油'),
  ('02c4efac-5442-4b70-a872-979feb4fd572', 'dabeccd5-3978-422b-b9aa-0b29c73c7696', 0, 1, NULL, 'eggplant', 'melanzana', '茄子'),
  ('038ec083-f211-4f82-9b74-4b0a557799e8', '8aab987f-e74f-4257-b444-88840cfc08e7', 3, 0.5, 'tsp', 'Black pepper', 'Pepe nero', '黑胡椒'),
  ('059a72f8-eb28-4a18-8977-97514bb937d7', '649a849b-7f30-4fd0-b3a0-8f342d787258', 7, 0.5, 'tsp', 'Salt', 'Sale', '盐'),
  ('063527c3-1dd1-412d-829a-fcbaca91eb22', '3c267030-67ce-43e5-9281-9db7efe42c47', 1, 2, 'tbsp', 'Light soy sauce', 'Salsa di soia chiara', '生抽'),
  ('066f97bc-5d69-4e59-939d-2eeff77c5b66', '10a4ac78-9fbd-44be-b090-fea864147004', 7, NULL, NULL, 'Japanese mayonnaise', 'Maionese giapponese', '日式蛋黄酱'),
  ('06da4e96-d98c-4a80-b129-9e6380b653ac', '80559425-37f4-407c-8bc8-3dbe089dfbb4', 4, NULL, NULL, 'Salt and pepper, to taste', 'Sale e pepe, q.b.', '盐和胡椒 – 适量'),
  ('06e27e55-5f88-4836-8da9-461767f042ea', 'd26b302e-7d65-4ff3-a460-226d43e38e38', 3, 1, NULL, 'tomato', NULL, NULL),
  ('074c1957-d0aa-451e-8302-f1a4bb9ff1e4', '3e5c3e83-6295-4632-8e3d-4794a0878f52', 5, 3, 'tbsp', 'Vegetable oil', 'Olio vegetale', '食用油'),
  ('07cc9f2d-842c-4067-9bd9-313dd65168a4', 'f7bd4c0d-064a-4b1e-9665-ed22c8acf58e', 5, 0.5, NULL, 'Onion', 'Cipolla', '洋葱 – 半个，切丁'),
  ('07d6bf31-bf18-465c-ac21-0fc5c2ffa603', 'c4cba2ab-0745-49be-8d33-1a40e8f12733', 7, NULL, NULL, 'Optional: 1 tomato, diced, and 1 tbsp Shaoxing wine', 'Facoltativo: 1 pomodoro a cubetti e 1 cucchiaio di vino Shaoxing', '可选：西红柿1个切丁，黄酒1汤匙'),
  ('08fde601-059e-4b96-af77-f8ada13e4c07', 'd2b65202-4448-42f8-a753-971848907ee7', 1, 1, NULL, 'Onion', 'Cipolla', '洋葱'),
  ('0a60af30-3b4a-494b-99ec-a7a254933adf', '2cd87c6d-a521-4edf-8b5d-a49937b1a486', 6, 1, 'tbsp', 'Light soy sauce', 'Salsa di soia chiara', '生抽'),
  ('0a8dc475-9670-4c73-b1d9-c522bdc2473a', '649a849b-7f30-4fd0-b3a0-8f342d787258', 1, 250, 'g', 'Pork mince', 'Carne di maiale macinata', '猪肉末'),
  ('0ac8bfa8-84c8-4d9c-81a2-eedc1659d9bd', 'd0051fdc-c510-4cb6-8b48-0484f54ace7f', 3, 100, 'g', 'Flour', 'Farina', '面粉'),
  ('0aff692f-8a28-4e83-9f1c-d5c4cea5604e', 'c4a634f8-1a7f-4c88-a7ae-5257bd48ee8f', 1, 3, 'large', 'Onions', 'Cipolle', '洋葱'),
  ('0bf0521f-6bae-438e-94aa-20679470acf3', '50cd1469-2bff-4126-ae2b-f542cb2bc9d1', 7, 500, 'ml', 'Chicken broth', 'Brodo di pollo', '鸡汤'),
  ('0c6a217f-b72c-4dad-96db-d2a22b1f9c48', '10a4ac78-9fbd-44be-b090-fea864147004', 5, 100, 'g', 'Pork belly slices', 'Fette di pancetta di maiale', '五花肉片'),
  ('0c9b02df-5af3-48bf-a814-496af3caba84', '649a849b-7f30-4fd0-b3a0-8f342d787258', 9, NULL, NULL, 'Dried seaweed and spring onion, for the soup', 'Alga secca e cipollotto, per la zuppa', '紫菜和葱花，用于汤底'),
  ('0d20ed0f-b28a-44b1-aae6-dcbefbff4adb', 'a5a56f0a-622e-402c-9534-0f8459ecb316', 1, 1, 'cup', 'Thai basil leaves', 'Foglie di basilico thai', '泰式罗勒叶'),
  ('0dc1f3c8-79be-448d-bbf8-5b873619c553', '7be9dec5-9bd6-48ec-bf2c-a69d83925b94', 0, 300, 'g', 'Napa cabbage', 'Cavolo cinese', '大白菜'),
  ('0faf122f-c081-486e-86e6-03a0bc1ae325', 'afc9e9f8-7f34-4279-824d-72c4de3dd3ae', 3, 2, 'tbsp', 'Chinese black vinegar', 'Aceto nero cinese', '香醋'),
  ('1040be86-7d79-4d4b-afe2-415e2a3fb633', 'f3fb1c2f-77f2-4a26-89e0-b58386f8541b', 2, 2, 'tbsp', 'Hot pot base paste', 'Pasta base per hot pot', '火锅底料'),
  ('1175f57b-ea7a-40e7-82c8-7f2cdde5e1eb', '362dfadc-d169-4e97-ac18-bc1d4b56f829', 3, 2, 'cloves', 'Garlic', 'Aglio', '大蒜'),
  ('11d4a8f2-fd32-4fbb-8e61-54175ea26fbd', 'fb9b53d7-c01c-4001-baec-baefff0191bd', 4, 1, 'tbsp', 'Butter', 'Burro', '黄油'),
  ('1256c251-b596-4ba6-b795-c21311074704', '36e9f24c-e9af-4b1d-91d4-23f2ddf65b26', 1, 1, NULL, 'Onion', 'Cipolla', '洋葱'),
  ('129a1fec-eff2-48c3-8ee8-212886c7190e', '8583796f-02cb-4279-bb46-8de8ad08f24f', 7, 3, 'slices', 'Ginger', 'Zenzero', '姜'),
  ('134154ac-bafc-49f0-912c-a7f9e9e710d0', '5014518e-4871-4313-a7cf-e689ef25c5d8', 0, 2, NULL, 'Bread slices', 'Fette di pane', '面包片'),
  ('138ea29a-02c7-4978-a7a0-3ee122bd3afe', 'b0db6fcc-db48-4ad3-8a00-0b164c5cf7ba', 4, NULL, NULL, 'Ginger', 'Zenzero, a fette', '姜片'),
  ('1398874a-0c47-4df5-8ecb-3a031aaea556', '0ee0dfd9-5018-4a6e-b072-b27ac82fc5e4', 4, 1, 'tsp', 'Ginger', 'Zenzero', '姜末'),
  ('14c4497f-b95c-4e77-a6fe-eb38e2d9b2e3', 'c4cba2ab-0745-49be-8d33-1a40e8f12733', 0, 200, 'g', 'Noodles', 'Noodles', '面条'),
  ('19501c70-d5fd-4283-a966-3831d253ec4c', '5014518e-4871-4313-a7cf-e689ef25c5d8', 3, NULL, NULL, 'Cucumber', 'Cetriolo, a fette sottili', '黄瓜，切薄片'),
  ('19d707ee-c186-4a97-b547-a0d208806164', '25df804f-1f25-4a9a-8331-345102892d14', 3, 1, NULL, 'Carrot', 'Carota', '胡萝卜'),
  ('1a4d885d-4da0-4181-800d-4156196b96c9', '5014518e-4871-4313-a7cf-e689ef25c5d8', 2, 1.5, 'tbsp', 'Mayonnaise', 'Maionese', '蛋黄酱'),
  ('1b07bbba-fc49-4b56-bf8b-21d4a07387b3', 'd2b65202-4448-42f8-a753-971848907ee7', 2, 2, 'cloves', 'Garlic', 'Aglio', '大蒜'),
  ('1bd09bba-6693-4b3a-b029-3e9807dc4e3a', 'a5a56f0a-622e-402c-9534-0f8459ecb316', 5, NULL, NULL, 'Fried egg', 'Uovo fritto', '煎蛋'),
  ('1cfd4900-a038-4940-a685-0160ca0ef626', '50cd1469-2bff-4126-ae2b-f542cb2bc9d1', 1, 150, 'g', 'Pickled mustard greens', 'Verdura senape sottaceto', '酸菜'),
  ('1d8137cc-927e-4d40-b5e4-575b05cc1818', 'b0db6fcc-db48-4ad3-8a00-0b164c5cf7ba', 1, 250, 'ml', 'Coca-Cola', 'Coca-Cola', '可乐'),
  ('1e078b86-97f2-42c8-8b8a-9fa84c2b1d45', '7be9dec5-9bd6-48ec-bf2c-a69d83925b94', 6, 1, 'tsp', 'Cornstarch', 'Amido di mais', '淀粉'),
  ('1e70e808-c943-4ed7-8a13-82c0031f7d40', '7be9dec5-9bd6-48ec-bf2c-a69d83925b94', 2, 2, 'cloves', 'Garlic', 'Aglio', '大蒜'),
  ('1ee3fabe-361d-40a7-aae9-c1b9cbb4e0ee', '0ee0dfd9-5018-4a6e-b072-b27ac82fc5e4', 8, 0.25, 'tsp', 'White pepper', 'Pepe bianco', '白胡椒'),
  ('1fbd61f6-3ca4-4829-91dd-29db0cf9eff3', '23ec6c3a-2e44-47b7-86ea-c2368017ef87', 5, NULL, NULL, 'Lettuce leaves', 'Foglie di lattuga', '生菜叶'),
  ('201919a8-bb01-4536-9364-3c762f7b3139', 'd26b302e-7d65-4ff3-a460-226d43e38e38', 1, 1, NULL, 'carrot', NULL, NULL),
  ('20217387-8c97-4199-b84b-7c4fcd09c3ab', 'ffbf7ae2-7f0f-4988-809a-35fb687860bc', 0, NULL, NULL, 'Dough: 400g flour, 310g water, 5g active dry yeast, 10g sugar', 'Impasto: 400g farina, 310g acqua, 5g lievito secco attivo, 10g zucchero', '面团：面粉400g，水310g，酵母5g，糖10g'),
  ('20263080-c542-4465-ad5b-7c2158b80165', '0ee0dfd9-5018-4a6e-b072-b27ac82fc5e4', 3, 2, NULL, 'Spring onion', 'Cipollotto', '葱'),
  ('21975845-ea3a-4f0a-9358-c3cbe652f855', '73ffd515-6f58-400d-9f93-cc85d5e95e09', 4, NULL, NULL, 'Parmesan cheese', 'Parmigiano', '帕玛森芝士'),
  ('22ccf37e-2325-4ade-9097-e4bdb193d652', '2cd87c6d-a521-4edf-8b5d-a49937b1a486', 1, 1, NULL, 'Potato', 'Patata', '土豆'),
  ('2355b420-1f56-4057-84f1-3607ea0a1eb5', 'a401c3b7-4910-4e0f-8a93-91981ddbf17b', 1, 1, NULL, 'carrot', NULL, NULL),
  ('23cdf79e-24ac-49dc-bd92-d874157c1bcb', '51b28ac8-1825-4c1d-8b52-59d133482327', 4, NULL, NULL, 'Salt and pepper, to taste', 'Sale e pepe, q.b.', '盐和胡椒 – 适量'),
  ('24789930-b042-44cc-8f92-5766ae0269c1', 'a0558b17-47a0-442d-973e-a199cd4d5a53', 1, 2, 'tbsp', 'Sesame paste', 'Pasta di sesamo', '芝麻酱'),
  ('24fcf2fc-c3b6-443b-99d5-b7d07aedaf02', '8583796f-02cb-4279-bb46-8de8ad08f24f', 1, 0.5, 'tsp', 'White pepper powder', 'Pepe bianco in polvere', '白胡椒粉'),
  ('2502ba08-9840-4a39-9fdd-17d600dbbc85', 'd0051fdc-c510-4cb6-8b48-0484f54ace7f', 0, 100, 'g', 'Kimchi', 'Kimchi', '泡菜'),
  ('25388287-f7df-41f2-b24d-865c729f4746', '75e6d13f-ce5a-42f2-8d38-cee5ab1057ad', 1, NULL, NULL, 'meat', NULL, NULL),
  ('26d162f7-1b6f-4bc4-bb95-83b67ce5e9f2', '80559425-37f4-407c-8bc8-3dbe089dfbb4', 5, NULL, NULL, 'Olive oil', 'Olio d''oliva', '橄榄油'),
  ('26ddb4e1-e6e6-4110-9c31-9ab3bc6a3939', 'd26b302e-7d65-4ff3-a460-226d43e38e38', 5, 1, NULL, 'tuna tin', NULL, NULL),
  ('26e2dc35-ce3d-4a69-961e-12310cb6c548', '8d4f8b79-51a8-4444-a292-419bdfe4ee52', 4, 1, 'tbsp', 'Oyster sauce', 'Salsa di ostriche', '蚝油'),
  ('2723d828-60a5-4602-b57e-b2d83536a52b', 'd26b302e-7d65-4ff3-a460-226d43e38e38', 6, 2, NULL, 'eggs', NULL, NULL),
  ('2798b13e-fc09-4fdb-8af4-c47a24c9ea3d', 'f580aaf8-d659-4fe2-9f33-134c8bcc936c', 4, 200, 'g', 'Pork or beef mince', 'Carne di maiale o manzo macinata', '猪肉或牛肉末'),
  ('283100a1-3abc-479d-a160-674b28ebcc84', 'c4cba2ab-0745-49be-8d33-1a40e8f12733', 1, 200, 'g', 'Pork mince', 'Carne di maiale macinata', '猪肉末'),
  ('28558f87-8acf-4c77-a3a2-49476b8cece6', 'f580aaf8-d659-4fe2-9f33-134c8bcc936c', 3, NULL, NULL, 'Salt – a pinch', 'Sale – un pizzico', '盐 – 少许'),
  ('287c24a2-a1b8-48a1-bc0d-899d48033fbe', '10a4ac78-9fbd-44be-b090-fea864147004', 1, 100, 'g', 'Flour', 'Farina', '面粉'),
  ('29d81583-0a15-41b2-80ba-655c5daa3781', 'f1718b64-015b-4014-b817-d9b7afa700cd', 6, 1, NULL, 'egg', 'uovo', '鸡蛋'),
  ('2aa62cdc-b611-4f68-a8bf-5d4965f586c6', 'f3fb1c2f-77f2-4a26-89e0-b58386f8541b', 1, 2, 'litres', 'Water', 'Acqua', '水'),
  ('2b823068-922f-4744-b710-fc3dbba88f8c', 'fb9b53d7-c01c-4001-baec-baefff0191bd', 5, NULL, NULL, 'Salt and pepper, to taste', 'Sale e pepe, q.b.', '盐和胡椒 – 适量'),
  ('2b9eb9a2-ae3c-4d8e-8aea-c967c8a89d86', '50cd1469-2bff-4126-ae2b-f542cb2bc9d1', 3, NULL, NULL, 'Ginger', 'Zenzero', '姜'),
  ('2c0c23d4-28d5-4223-b49c-75b7db7f5f07', 'f1718b64-015b-4014-b817-d9b7afa700cd', 1, 0.5, 'tsp', 'Baking powder', 'Lievito in polvere', '泡打粉'),
  ('2c222271-866f-4b3e-993b-3ff02dbad015', '23ec6c3a-2e44-47b7-86ea-c2368017ef87', 4, 0.5, 'tsp', 'Garlic powder', 'Aglio in polvere', '蒜粉'),
  ('2cda923b-c330-485a-be18-7a342939e57b', '649a849b-7f30-4fd0-b3a0-8f342d787258', 8, 1, 'litre', 'Chicken or pork broth', 'Brodo di pollo o maiale', '鸡汤或猪骨汤'),
  ('2d17d98f-746d-4c4e-a11b-3eb0e23c49d6', '3e5c3e83-6295-4632-8e3d-4794a0878f52', 4, 4, NULL, 'Spring onions', 'Cipollotti', '葱'),
  ('2e84f44a-9eaa-4edd-99c0-866a60b8061a', '0ee0dfd9-5018-4a6e-b072-b27ac82fc5e4', 7, 0.5, 'tsp', 'Salt', 'Sale', '盐'),
  ('2ee4d6ef-5c0c-4b6f-8716-43d111409bc2', 'f3fb1c2f-77f2-4a26-89e0-b58386f8541b', 3, 200, 'ml', 'Whole milk', 'Latte intero', '全脂牛奶'),
  ('3225f8d2-7594-4ae1-b86d-3d70fa6d9759', 'dabeccd5-3978-422b-b9aa-0b29c73c7696', 1, 2, NULL, 'zucchini', 'zucchine', '西葫芦'),
  ('32e98e29-114c-4d31-b299-e9a026c60627', 'ffbf7ae2-7f0f-4988-809a-35fb687860bc', 1, NULL, NULL, 'Filling: 300g minced beef, 1 tbsp light soy sauce, 1 tbsp chopped chili bean paste, 1 tsp sesame oil', 'Ripieno: 300g manzo macinato, 1 cucchiaio salsa di soia chiara, 1 cucchiaio pasta di fagioli piccante tritata, 1 cucchiaino olio di sesamo', '馅料：牛肉末300g，生抽1汤匙，红油豆瓣1汤匙，香油1茶匙'),
  ('345a2470-6af3-4306-a69e-089a308a0f3b', 'ccd830f3-bcd7-44f9-9216-698daf252e7f', 2, 100, 'g', 'Spinach', 'Spinaci', '菠菜'),
  ('34a9d1a0-dde6-4bb0-ac62-a137883265f5', '83034d7b-ed09-467a-9cff-07fb056be198', 4, 1, '罐', 'Tuna', NULL, '金枪鱼'),
  ('353d98fc-2886-4cc6-a788-1249707b491f', '8aab987f-e74f-4257-b444-88840cfc08e7', 4, 0.25, 'tsp', 'White pepper', 'Pepe bianco', '白胡椒'),
  ('35cd5d59-80f1-45e2-94ef-b142c5a7a779', '50cd1469-2bff-4126-ae2b-f542cb2bc9d1', 0, 300, 'g', 'Fish fillet', 'Filetto di pesce', '鱼片'),
  ('362c70c0-e713-4953-aac2-6b8b99195cc5', '0ee0dfd9-5018-4a6e-b072-b27ac82fc5e4', 0, 40, NULL, 'Dumpling wrappers', 'Sfoglie per ravioli', '饺子皮'),
  ('38f8d141-cebe-4e67-910e-9d0d19a560f2', 'b0db6fcc-db48-4ad3-8a00-0b164c5cf7ba', 2, 1.5, 'tbsp', 'Light soy sauce', 'Salsa di soia chiara', '生抽'),
  ('39d60271-34c6-4784-9509-fc067db74d97', 'ccd830f3-bcd7-44f9-9216-698daf252e7f', 5, NULL, NULL, 'Mushrooms', 'Funghi, a fette', '蘑菇，切片'),
  ('3a6b9b51-f670-480e-ab2d-bae343544e8d', 'ccd830f3-bcd7-44f9-9216-698daf252e7f', 8, NULL, NULL, 'Sesame oil', 'Olio di sesamo', '香油'),
  ('3a76e951-db97-4f90-881d-e43a8458e5bd', 'fb9b53d7-c01c-4001-baec-baefff0191bd', 0, 2, NULL, 'Bread slices', 'Fette di pane', '面包片'),
  ('3a8a0e3b-524c-4c2a-80ae-bbb4003ba0df', 'f3fb1c2f-77f2-4a26-89e0-b58386f8541b', 0, 500, 'g', 'Pork or beef leg bones', 'Ossa di gamba di maiale o manzo', '猪/牛棒骨'),
  ('3abedffb-cdc0-4ced-9665-9dcd16cea055', 'e0773218-924c-43ae-9744-6c4711d2a305', 4, 1, NULL, 'egg', NULL, NULL),
  ('3b552d13-6e2d-464b-bd48-13dac0121d68', 'f7bd4c0d-064a-4b1e-9665-ed22c8acf58e', 1, 200, 'g', 'Sliced mushrooms', 'Funghi a fette', '蘑菇片'),
  ('3ca7085a-ccc0-4b80-a4c8-1b6f393b5965', '362dfadc-d169-4e97-ac18-bc1d4b56f829', 4, 1, 'tbsp', 'Chili flakes or chili oil', 'Peperoncino in fiocchi o olio piccante', '辣椒碎或辣椒油'),
  ('3d9e0a01-2e0c-4612-89a1-551f67409a6d', '362dfadc-d169-4e97-ac18-bc1d4b56f829', 5, 1, 'tbsp', 'Light soy sauce', 'Salsa di soia chiara', '生抽'),
  ('3da7bde2-90ae-4486-8f1f-62d26ba60338', 'ccd830f3-bcd7-44f9-9216-698daf252e7f', 6, NULL, NULL, 'Fried egg', 'Uovo fritto', '煎蛋'),
  ('3e6aab5b-f90f-4873-902f-c0a85b809e50', '2cd87c6d-a521-4edf-8b5d-a49937b1a486', 2, 5, NULL, 'Dried chilies', 'Peperoncini secchi', '干辣椒'),
  ('3f493382-e0bc-4355-9422-64ea3513e226', '362dfadc-d169-4e97-ac18-bc1d4b56f829', 2, 2, NULL, 'Eggs', 'Uova', '鸡蛋'),
  ('3fecc3e6-d923-4769-ae72-e5d936c24d1a', '3c267030-67ce-43e5-9281-9db7efe42c47', 8, 400, 'ml', 'Warm water', 'Acqua tiepida', '温水'),
  ('40e18f85-8967-4603-ae46-5569dde429d4', '36e9f24c-e9af-4b1d-91d4-23f2ddf65b26', 0, 300, 'g', 'Beef or pork mince', 'Carne di manzo o maiale macinata', '牛肉或猪肉末'),
  ('4151b40d-eeaf-4490-a695-765cf1c3b68e', 'e7c9789d-a466-482c-bd1d-ab249bd90017', 3, 1, 'tsp', 'ground cumin', NULL, NULL),
  ('42f4d227-c6e0-4d16-b7b0-b5153ff68236', 'dabeccd5-3978-422b-b9aa-0b29c73c7696', 3, 1, NULL, 'onion', 'cipolla', '洋葱'),
  ('435845e0-4b3f-47e2-8862-4b4183f01b3d', '66d3d127-0a89-468d-a7c8-7a24a797a428', 3, NULL, NULL, 'Black pepper', 'Pepe nero', '黑胡椒'),
  ('457d8f32-1406-4568-b231-1ef7326f6903', '713d28b7-eb61-49c7-ad12-b5102fdc1c0a', 3, NULL, NULL, 'Lettuce', 'Lattuga', '生菜'),
  ('45fd0d52-295a-4e9c-9139-b42c133540c2', 'a5a56f0a-622e-402c-9534-0f8459ecb316', 0, 200, 'g', 'Pork or chicken mince', 'Maiale o pollo macinato', '猪肉或鸡肉末'),
  ('463902d3-3199-4bd6-9ead-7e5409fbed22', '73ffd515-6f58-400d-9f93-cc85d5e95e09', 0, 250, 'g', 'Pasta', 'Pasta', '意面'),
  ('464bc33e-6008-423d-83c7-b80d5c2356e1', '2070432b-ef6a-49cf-8f38-0126c3f913e8', 4, 150, 'ml', 'Whole milk or cream', 'Latte intero o panna', '全脂牛奶或奶油'),
  ('4730c0ef-5eee-4aae-802b-8b9cb02cd586', 'bcd8ce3e-ca1f-467f-953e-b8d22be8c0a2', 1, NULL, NULL, 'Thinly sliced beef or lamb', 'Manzo o agnello a fette sottili', '牛肉或羊肉薄片'),
  ('4972876f-9573-48a7-bf3d-8a77291a9155', '66d3d127-0a89-468d-a7c8-7a24a797a428', 2, NULL, NULL, 'Cucumber', 'Cetriolo, a fette sottili', '黄瓜，切薄片'),
  ('4adc2839-a453-4bce-805f-0303b496b929', '649a849b-7f30-4fd0-b3a0-8f342d787258', 4, 1, 'tsp', 'Ginger', 'Zenzero', '姜末'),
  ('4b28d220-627c-425d-8e43-5a15930219df', 'afc9e9f8-7f34-4279-824d-72c4de3dd3ae', 1, 2, 'tbsp', 'Light soy sauce', 'Salsa di soia chiara', '生抽'),
  ('4bfe5b7f-2cf6-4c62-8fc3-121f9a68ac4d', '5014518e-4871-4313-a7cf-e689ef25c5d8', 1, 2, NULL, 'Hard-boiled eggs', 'Uova sode', '水煮蛋'),
  ('4c3f2124-57a5-4920-a8a0-0b0ac8d4fabd', '8d4f8b79-51a8-4444-a292-419bdfe4ee52', 1, 200, 'g', 'Noodles', 'Noodles', '面条'),
  ('4d81508d-302c-460a-ae50-a5aeccbd15b0', 'b0db6fcc-db48-4ad3-8a00-0b164c5cf7ba', 0, 8, 'pieces', 'Chicken wings', 'Ali di pollo', '鸡翅'),
  ('4f4e9cc2-b50b-4352-846c-d466d25e068f', 'd2b65202-4448-42f8-a753-971848907ee7', 6, 1, 'handful', 'Coriander (cilantro)', 'Coriandolo', '香菜'),
  ('4fee4f37-3165-43bb-b06a-f6182b994a94', '0a8fde52-3547-43d1-a53c-3dbd74608b2f', 4, 150, 'g', 'Shredded mozzarella', 'Mozzarella grattugiata', '马苏里拉芝士碎'),
  ('513daad2-c940-47d9-9675-38df149d6204', 'fb9b53d7-c01c-4001-baec-baefff0191bd', 3, 1, 'handful', 'Spinach', 'Spinaci', '菠菜'),
  ('519e8557-b925-4040-8f2d-160a3db0df19', '10a4ac78-9fbd-44be-b090-fea864147004', 0, 300, 'g', 'Cabbage', 'Cavolo', '卷心菜'),
  ('51cdb1c2-5b7a-4f1f-affb-013994b4b059', '8aab987f-e74f-4257-b444-88840cfc08e7', 1, 2, NULL, 'Green chili peppers', 'Peperoncini verdi', '青椒'),
  ('526ced04-8d79-4e39-b95b-9ac7f94c9cfc', 'e7c9789d-a466-482c-bd1d-ab249bd90017', 0, 4, NULL, 'egg', NULL, NULL),
  ('52a0c27f-52be-4df2-a8ef-72d443923f06', '8583796f-02cb-4279-bb46-8de8ad08f24f', 3, 1, 'tbsp', 'Cooking wine', 'Vino da cucina', '料酒'),
  ('53f0a2bf-aedc-468d-9385-dca44c62dd54', 'a5a56f0a-622e-402c-9534-0f8459ecb316', 3, 1, 'tbsp', 'Soy sauce', 'Salsa di soia', '酱油'),
  ('55aa3681-8217-4eda-8183-1c6888ddef1e', '0a8fde52-3547-43d1-a53c-3dbd74608b2f', 2, 200, 'g', 'Fresh spinach', 'Spinaci freschi', '新鲜菠菜'),
  ('55fec401-647a-4ddc-b60c-a6b7f47be6f6', 'fddfcc38-68fb-4968-a412-1a5a9e6c4f4b', 0, NULL, NULL, 'fish fingers', NULL, NULL),
  ('5631dd12-09f3-4c47-8746-21a863a61a6e', 'abeed08e-0f0f-4985-8e96-1fb99e8980f6', 2, 3, 'tbsp', 'olive oil', 'olio d''oliva', '橄榄油'),
  ('5655529e-de52-4479-8126-9ee42b7c4482', 'c4cba2ab-0745-49be-8d33-1a40e8f12733', 2, 2, 'cloves', 'Garlic', 'Aglio', '大蒜'),
  ('567c12b4-8dc2-4a86-ad33-75528d37ca10', '362dfadc-d169-4e97-ac18-bc1d4b56f829', 1, 2, 'large', 'Tomatoes', 'Pomodori', '西红柿'),
  ('56fe0021-a71b-4011-8a51-b3ebe651d36b', 'a4bf6877-c7e4-40f3-9bab-0af726562335', 1, 2, 'tbsp', 'doubanjiang', 'doubanjiang', '豆瓣酱'),
  ('57640d46-b021-494a-b7a7-6e307d7043bc', 'afc9e9f8-7f34-4279-824d-72c4de3dd3ae', 0, 500, 'g', 'Pork ribs', 'Costine di maiale', '排骨'),
  ('57b16d58-5222-4069-8ad9-970f01c7d201', 'a0558b17-47a0-442d-973e-a199cd4d5a53', 3, 1, 'tbsp', 'Light soy sauce', 'Salsa di soia chiara', '生抽'),
  ('5831d06b-e35a-4da8-8d6e-341b0488e683', 'f3fb1c2f-77f2-4a26-89e0-b58386f8541b', 6, NULL, NULL, 'Assorted greens, mushrooms, meatballs, and noodles', 'Verdure miste, funghi, polpette e noodles', '各类蔬菜、蘑菇、丸子和面条'),
  ('58c51122-e41a-4cbd-aa65-ffd407dcee65', '73ffd515-6f58-400d-9f93-cc85d5e95e09', 7, NULL, NULL, 'Salt and pepper, to taste', 'Sale e pepe, q.b.', '盐和胡椒 – 适量'),
  ('59465a79-937d-465b-9c32-99dee52aa8c6', 'a401c3b7-4910-4e0f-8a93-91981ddbf17b', 3, 1, NULL, 'bell pepper', NULL, NULL),
  ('5a2029d2-9887-4ccc-a236-c4db7cb941a5', 'a0558b17-47a0-442d-973e-a199cd4d5a53', 0, 200, 'g', 'Noodles', 'Noodles', '面条'),
  ('5a5a69b9-7e82-42e3-a7c9-4086e4df74ef', '649a849b-7f30-4fd0-b3a0-8f342d787258', 0, 30, NULL, 'Wonton wrappers', 'Sfoglie per wonton', '馄饨皮'),
  ('5b886296-f805-45cc-84d1-1c6e47b255bf', 'd0051fdc-c510-4cb6-8b48-0484f54ace7f', 2, 3, 'stalks', 'Spring onions', 'Cipollotti', '葱'),
  ('5c396334-da78-4255-b71b-a51dfb87c0f5', '3c267030-67ce-43e5-9281-9db7efe42c47', 3, 1, 'tbsp', 'Oyster sauce', 'Salsa di ostriche', '蚝油'),
  ('5d1803c9-035a-4155-ad5e-05d113e00c01', 'bcd8ce3e-ca1f-467f-953e-b8d22be8c0a2', 5, NULL, NULL, 'Noodles', 'Noodles', '面条'),
  ('5d571599-5bfd-4076-a659-a7da963f4c58', '83034d7b-ed09-467a-9cff-07fb056be198', 5, 20, '毫升', 'Mayonnaise', NULL, '蛋黄酱'),
  ('5d7f8011-7521-4783-aabc-ddb2221608d8', '3c267030-67ce-43e5-9281-9db7efe42c47', 7, NULL, NULL, 'Aromatics: 1 star anise, 1 cinnamon stick, 2 bay leaves, 1 tsp fennel seeds', 'Aromi: 1 anice stellato, 1 stecca di cannella, 2 foglie di alloro, 1 cucchiaino di semi di finocchio', '香料：八角1个，桂皮1根，香叶2片，茴香籽1茶匙'),
  ('5def9877-a5f1-44eb-884a-a972bd8d3709', 'e0773218-924c-43ae-9744-6c4711d2a305', 3, 1, NULL, 'avocado', NULL, NULL),
  ('5e7025b3-bbed-4a81-8a18-23e7430f23d0', 'd26b302e-7d65-4ff3-a460-226d43e38e38', 0, 1, NULL, 'cucumber', NULL, NULL),
  ('5f839154-9b98-49f5-bcd4-c11fc2062f54', '36e9f24c-e9af-4b1d-91d4-23f2ddf65b26', 5, 250, 'g', 'Pasta', 'Pasta', '意面'),
  ('5fd3981a-9d35-45b6-9fdb-29f01ca03747', '23ec6c3a-2e44-47b7-86ea-c2368017ef87', 2, 3, 'tbsp', 'Greek yogurt', 'Yogurt greco', '希腊酸奶'),
  ('606f5962-263d-420a-a236-0d5a02608125', '649a849b-7f30-4fd0-b3a0-8f342d787258', 3, 1, NULL, 'Spring onion', 'Cipollotto', '葱'),
  ('611499b1-53ac-4643-8d2e-a9561b6716c9', '80559425-37f4-407c-8bc8-3dbe089dfbb4', 3, 30, 'g', 'Parmesan cheese', 'Parmigiano', '帕玛森芝士'),
  ('6254e58f-ed9a-4b8b-8006-0d7770c61d38', 'f1718b64-015b-4014-b817-d9b7afa700cd', 3, 1, 'pinch', 'Salt', 'Sale', '盐 – 一小撮'),
  ('62e59b4f-0e93-4e28-892c-4ddfe6e25b64', 'ccd830f3-bcd7-44f9-9216-698daf252e7f', 4, 100, 'g', 'Bean sprouts', 'Germogli di soia', '豆芽'),
  ('638b4ee3-044d-4de2-86eb-a76b524f4c8b', '3c267030-67ce-43e5-9281-9db7efe42c47', 2, 2, 'tbsp', 'Cooking wine', 'Vino da cucina cinese', '料酒'),
  ('64d1cf36-7dd9-4532-97e4-d7c2fe13b77a', 'afc9e9f8-7f34-4279-824d-72c4de3dd3ae', 4, 2, 'tbsp', 'Sugar or honey', 'Zucchero o miele', '糖或蜂蜜'),
  ('653e43be-ff7d-48f2-8251-3ddf23173b26', '73ffd515-6f58-400d-9f93-cc85d5e95e09', 1, 2, NULL, 'Courgettes (zucchini)', 'Zucchine', '西葫芦'),
  ('6545af6b-14b8-4146-bde9-394a006abc98', 'c4a634f8-1a7f-4c88-a7ae-5257bd48ee8f', 6, 50, 'ml', 'White wine', 'Vino bianco', '白葡萄酒'),
  ('66085fca-49bf-44b9-8275-9d9cee12156d', 'c4cba2ab-0745-49be-8d33-1a40e8f12733', 4, 1, 'tbsp', 'Dark soy sauce', 'Salsa di soia scura', '老抽'),
  ('66957bc7-f99e-44a0-872c-58261ac2f4d4', 'c4a634f8-1a7f-4c88-a7ae-5257bd48ee8f', 4, NULL, NULL, 'Parmesan cheese', 'Parmigiano grattugiato', '帕玛森芝士，磨碎'),
  ('66aef6bc-04f0-46f7-b35f-124ca85ca4f5', '649a849b-7f30-4fd0-b3a0-8f342d787258', 6, 1, 'tsp', 'Sesame oil', 'Olio di sesamo', '香油'),
  ('685dc464-fb1e-4518-abcf-53acb74df876', '3e5c3e83-6295-4632-8e3d-4794a0878f52', 1, 90, 'ml', 'Hot water', 'Acqua calda', '热水'),
  ('69eb8d3c-470d-44d8-9e63-5da0cb9edf92', 'f7bd4c0d-064a-4b1e-9665-ed22c8acf58e', 3, 30, 'g', 'Butter', 'Burro', '黄油'),
  ('6ac9969c-2630-4aa6-9872-84937704e96d', '10a4ac78-9fbd-44be-b090-fea864147004', 9, NULL, NULL, 'Seaweed flakes', 'Alga in fiocchi', '海苔碎'),
  ('6c18d731-8ff7-4910-98a2-61b2b0acbc39', 'f580aaf8-d659-4fe2-9f33-134c8bcc936c', 2, 3, 'g', 'Yeast', 'Lievito', '酵母'),
  ('6c20e4e6-913e-4a25-b973-8f9235e3853e', '50cd1469-2bff-4126-ae2b-f542cb2bc9d1', 2, NULL, NULL, 'Garlic', 'Aglio', '大蒜'),
  ('6c5952c5-7aab-4246-9c11-daed28d9ec9e', '8583796f-02cb-4279-bb46-8de8ad08f24f', 4, 1, 'tsp', 'Sichuan peppercorns or five-spice powder', 'Pepe di Sichuan o cinque spezie', '花椒或五香粉'),
  ('6ca0e1bc-9ed5-429c-81c7-505cd619b87d', 'afc9e9f8-7f34-4279-824d-72c4de3dd3ae', 6, 3, 'slices', 'Ginger', 'Zenzero', '姜'),
  ('6d0932c5-17ea-45fe-8107-bc665eb79bfe', '8583796f-02cb-4279-bb46-8de8ad08f24f', 5, 0.5, NULL, 'Onion', 'Cipolla', '洋葱 – 半个，切片'),
  ('6ddf11ff-3ede-48a9-ae9a-fd9763f86b1f', 'ccd830f3-bcd7-44f9-9216-698daf252e7f', 3, 1, NULL, 'Carrot', 'Carota', '胡萝卜'),
  ('6ef6efcc-1faf-4333-9ff1-f4d7e645c551', 'e0773218-924c-43ae-9744-6c4711d2a305', 1, 100, 'g', 'edamame', NULL, NULL),
  ('6f5f2ede-77dc-4973-bf66-20a60a76a399', '10a4ac78-9fbd-44be-b090-fea864147004', 2, 2, NULL, 'Eggs', 'Uova', '鸡蛋'),
  ('6fe35c8d-1fc1-4f7b-a5ba-9a23d3417c54', '8583796f-02cb-4279-bb46-8de8ad08f24f', 6, 1, 'each', 'Red chili and green bell pepper', 'Peperoncino rosso e peperone verde', '红尖椒和青椒 – 各1个，切片'),
  ('6feaa712-fb5d-4fc4-84b3-5fd9723caa01', 'e7c9789d-a466-482c-bd1d-ab249bd90017', 1, 400, 'g', 'crushed tomato', NULL, NULL),
  ('6fee43af-dd2e-426c-b5d3-1360fa968822', 'afc9e9f8-7f34-4279-824d-72c4de3dd3ae', 2, 1, 'tbsp', 'Dark soy sauce', 'Salsa di soia scura', '老抽'),
  ('7060eb94-77a8-4f48-9db4-a7e6278a9229', '23ec6c3a-2e44-47b7-86ea-c2368017ef87', 1, 200, 'g', 'Chicken breast', 'Petto di pollo', '鸡胸肉'),
  ('70dc49c4-ffee-44cf-9226-f34727d09ce4', 'a401c3b7-4910-4e0f-8a93-91981ddbf17b', 4, 1, NULL, 'tomato', NULL, NULL),
  ('71b3dce8-fa6c-4c7c-a804-f4c3418e85a0', '8d4f8b79-51a8-4444-a292-419bdfe4ee52', 5, 1, 'tbsp', 'Sugar or chicken bouillon', 'Zucchero o dado di pollo', '糖或鸡精'),
  ('72d1d1d0-f431-444e-8ded-1bb95cd2250e', 'f11dbcc6-afbb-4347-94e6-abfe76a525d6', 0, NULL, NULL, 'Dough: 500g flour, 180g hot water, 180g cold water', 'Impasto: 500g farina, 180g acqua calda, 180g acqua fredda', '面团：面粉500g，热水180g，凉水180g'),
  ('73216326-6857-4d63-93c5-639b8b3506d3', 'bcd8ce3e-ca1f-467f-953e-b8d22be8c0a2', 4, NULL, NULL, 'Leafy greens', 'Verdure a foglia', '绿叶蔬菜'),
  ('74073df0-c403-4bb4-a51f-c3c1f971ba15', 'fb9b53d7-c01c-4001-baec-baefff0191bd', 2, 100, 'g', 'Mushrooms', 'Funghi', '蘑菇'),
  ('744d7487-18e2-4317-af2d-2b48313c3e97', '25df804f-1f25-4a9a-8331-345102892d14', 1, 2, NULL, 'Japanese curry roux blocks', 'Blocchi di roux al curry giapponese', '日式咖喱块'),
  ('74ab843b-23f6-4920-aea2-cf4c4e09793c', 'fddfcc38-68fb-4968-a412-1a5a9e6c4f4b', 1, NULL, NULL, 'fries', NULL, NULL),
  ('759772a9-5b8f-49ee-8853-32e4d79e4693', '2cd87c6d-a521-4edf-8b5d-a49937b1a486', 10, 200, 'ml', 'Beer or stock', 'Birra o brodo', '啤酒或高汤'),
  ('76bca985-f24b-4edb-a461-2d0464ff5a6b', 'd2b65202-4448-42f8-a753-971848907ee7', 5, 150, 'ml', 'Water or stock', 'Acqua o brodo', '水或高汤'),
  ('7763650b-b898-48a9-a731-4a9035bf8812', '73ffd515-6f58-400d-9f93-cc85d5e95e09', 5, NULL, NULL, 'Chili flakes (optional)', 'Peperoncino in fiocchi (facoltativo)', '辣椒碎'),
  ('78edcb61-d235-4818-b735-803f41e1dbed', 'bcd8ce3e-ca1f-467f-953e-b8d22be8c0a2', 6, NULL, NULL, 'Dipping sauce: sesame paste, garlic, chili oil, spring onion', 'Salsa da intingere: pasta di sesamo, aglio, olio piccante, cipollotto', '蘸料：芝麻酱、蒜末、辣椒油、葱花'),
  ('798b211e-32a9-4e08-b775-a11f1e82be07', '2070432b-ef6a-49cf-8f38-0126c3f913e8', 3, 2, 'blocks', 'Curry roux', 'Roux al curry', '咖喱块'),
  ('7bcdd591-9f47-4bb6-ad84-43f32f08fefd', 'ccd830f3-bcd7-44f9-9216-698daf252e7f', 7, NULL, NULL, 'Gochujang (Korean chili paste)', 'Gochujang (pasta di peperoncino coreana)', '韩式辣椒酱'),
  ('7df36cbd-ebbe-4d22-9faf-6cab85ed5245', '0ee0dfd9-5018-4a6e-b072-b27ac82fc5e4', 1, 300, 'g', 'Pork mince', 'Carne di maiale macinata', '猪肉末'),
  ('7e565454-1d32-4726-8340-e7599a910598', '713d28b7-eb61-49c7-ad12-b5102fdc1c0a', 4, NULL, NULL, 'Tomato', 'Pomodoro', '番茄'),
  ('7e77c721-9dc9-4ccf-a2d9-02fe6a152ed0', '36e9f24c-e9af-4b1d-91d4-23f2ddf65b26', 3, 1, NULL, 'Celery stick', 'Gambo di sedano', '芹菜'),
  ('7fc20995-40d7-4d18-8a1e-80ff15de91d8', '23ec6c3a-2e44-47b7-86ea-c2368017ef87', 0, 2, NULL, 'Tortilla wraps', 'Tortillas', '墨西哥薄饼'),
  ('80ce396f-679c-4005-98f2-641c05b013dc', '2cd87c6d-a521-4edf-8b5d-a49937b1a486', 4, 1.5, 'tbsp', 'Doubanjiang', 'Doubanjiang (pasta di fagioli piccante)', '豆瓣酱'),
  ('80eb88e2-adb0-4512-aa0b-cf4ce2aee8f6', '83034d7b-ed09-467a-9cff-07fb056be198', 0, 140, '克', 'Rice', NULL, '米饭'),
  ('80eff078-2ef9-4756-a3fa-3e957eecbdfb', '8583796f-02cb-4279-bb46-8de8ad08f24f', 0, 500, 'g', 'Beef chuck', 'Spalla di manzo', '牛肉'),
  ('825f8c4e-64fb-452b-a2ff-9f2178284bfb', 'f580aaf8-d659-4fe2-9f33-134c8bcc936c', 5, 100, 'g', 'Chopped Chinese chives or cabbage', 'Erba cipollina cinese o cavolo tritato', '韭菜或白菜末'),
  ('8313e7f2-a9e0-400d-8bcd-31d2435ded88', 'f1718b64-015b-4014-b817-d9b7afa700cd', 0, 150, 'g', 'Flour', 'Farina', '面粉'),
  ('8323d85c-93d3-4b5f-8220-3134c5bf7a03', 'ccd830f3-bcd7-44f9-9216-698daf252e7f', 0, NULL, NULL, 'Cooked rice', 'Riso cotto', '米饭'),
  ('8376ef91-ee84-4ec2-b627-d2aa541b6419', '80559425-37f4-407c-8bc8-3dbe089dfbb4', 6, NULL, NULL, 'Bread slices, for toasting', 'Fette di pane, da tostare', '面包片，用于烤制'),
  ('8396446a-0539-420a-bbd1-c5f8a08d43c9', '2cd87c6d-a521-4edf-8b5d-a49937b1a486', 5, NULL, NULL, 'Ginger and garlic', 'Zenzero e aglio', '姜和蒜'),
  ('83c824a2-4d4b-49aa-aeab-80ae24c248dc', '75e6d13f-ce5a-42f2-8d38-cee5ab1057ad', 0, 1, NULL, 'curry jar', NULL, NULL),
  ('84be021e-5cf1-442b-b0f5-d6040c871ea9', '8583796f-02cb-4279-bb46-8de8ad08f24f', 9, 1, 'tbsp', 'Light soy sauce', 'Salsa di soia chiara', '生抽'),
  ('8531dedb-95fc-4cf5-8862-ad0a17187a7b', '10a4ac78-9fbd-44be-b090-fea864147004', 6, NULL, NULL, 'Okonomiyaki sauce', 'Salsa okonomiyaki', '御好烧酱'),
  ('85694d7f-e8a5-4b0e-afa1-102fa9102ed7', '8d4f8b79-51a8-4444-a292-419bdfe4ee52', 2, 0.5, NULL, 'Cucumber', 'Cetriolo', '黄瓜 – 半根，切丝'),
  ('85d26f6e-48e0-45dd-a118-6362f8e5f299', 'c4a634f8-1a7f-4c88-a7ae-5257bd48ee8f', 3, 1, 'tbsp', 'Olive oil', 'Olio d''oliva', '橄榄油'),
  ('876430aa-db4a-4ee8-ba4c-ecd29daf109d', 'abeed08e-0f0f-4985-8e96-1fb99e8980f6', 3, NULL, NULL, 'fresh parsley', 'prezzemolo fresco', '新鲜欧芹'),
  ('8815542d-54b0-4636-80ff-dafec4f1bb59', '51b28ac8-1825-4c1d-8b52-59d133482327', 3, NULL, NULL, 'Parmesan cheese', 'Parmigiano', '帕玛森芝士'),
  ('8adc620e-895b-4f2d-bb3e-404aea71d163', '83034d7b-ed09-467a-9cff-07fb056be198', 1, 2, '个', 'Egg', NULL, '鸡蛋'),
  ('8ae5b361-67a1-495e-9f89-dbe2e71e2021', '10a4ac78-9fbd-44be-b090-fea864147004', 8, NULL, NULL, 'Bonito flakes', 'Fiocchi di bonito', '木鱼花'),
  ('8b28c72d-bc30-4745-883c-c78e168301d7', 'e7c9789d-a466-482c-bd1d-ab249bd90017', 2, 1, NULL, 'red bell pepper', NULL, NULL),
  ('8c403c18-c3a4-4d87-9ad6-92ecc4ca191e', '8d4f8b79-51a8-4444-a292-419bdfe4ee52', 0, 200, 'g', 'Chicken breast', 'Petto di pollo', '鸡胸肉'),
  ('8ee3cd2f-ed75-4b82-8151-4922addf3280', 'fb9b53d7-c01c-4001-baec-baefff0191bd', 1, 2, NULL, 'Eggs', 'Uova', '鸡蛋'),
  ('8f2aa814-89ad-4500-98a3-fc9e47d842ba', '51b28ac8-1825-4c1d-8b52-59d133482327', 0, 400, 'g', 'Fresh or store-bought tortellini', 'Tortellini freschi o confezionati', '意式云吞'),
  ('8fa6b348-2ef6-46a1-be25-fe0b8522f2d5', '2070432b-ef6a-49cf-8f38-0126c3f913e8', 0, 200, 'g', 'Chicken or beef mince/cubes', 'Pollo o manzo macinato/a cubetti', '鸡肉或牛肉末/块'),
  ('90729f0e-7371-4740-8dfe-75c10370d5a0', '8583796f-02cb-4279-bb46-8de8ad08f24f', 11, 0.5, 'tsp', 'Chicken bouillon powder', 'Dado di pollo in polvere', '鸡精'),
  ('90838573-d74e-45d8-86fd-db36f2f3a835', '5b17b841-b55f-4e1c-8fe7-f2afd359dd5b', 0, 80, 'g', 'pasta', NULL, NULL),
  ('9183e308-86d9-4362-85ed-f9197041febb', '0a8fde52-3547-43d1-a53c-3dbd74608b2f', 1, 250, 'g', 'Ricotta cheese', 'Ricotta', '里科塔芝士'),
  ('92737308-017d-4bf5-b2f7-fa882faca241', 'd26b302e-7d65-4ff3-a460-226d43e38e38', 2, 1, NULL, 'bell pepper', NULL, NULL),
  ('9289da39-fd30-451e-8a6c-5967db3970ab', 'a0558b17-47a0-442d-973e-a199cd4d5a53', 2, 1, 'tbsp', 'Dark soy sauce', 'Salsa di soia scura', '老抽'),
  ('92bce434-ac0e-447b-aa85-72ff0254d3b9', 'a4bf6877-c7e4-40f3-9bab-0af726562335', 3, 1, 'tsp', 'Sichuan pepper', 'pepe di Sichuan', '花椒'),
  ('93af88c3-cafe-4965-952f-876543227063', '8583796f-02cb-4279-bb46-8de8ad08f24f', 10, 1, 'tsp', 'Vinegar', 'Aceto', '醋'),
  ('94574ebc-6f0d-43fc-970f-6dc9a75835a4', 'a0558b17-47a0-442d-973e-a199cd4d5a53', 7, 1, 'tbsp', 'Vinegar', 'Aceto', '醋'),
  ('95b160c5-191d-4fc7-b0ef-4ab8ec3b2106', 'd2b65202-4448-42f8-a753-971848907ee7', 4, 1, 'tbsp', 'Light soy sauce', 'Salsa di soia chiara', '生抽'),
  ('9606fb0f-f49c-4cb5-aafb-46ed03c39e98', 'b0db6fcc-db48-4ad3-8a00-0b164c5cf7ba', 3, 0.5, 'tbsp', 'Dark soy sauce', 'Salsa di soia scura', '老抽'),
  ('968143e4-116d-4889-bc26-e6c3b398581b', '649a849b-7f30-4fd0-b3a0-8f342d787258', 5, 1, 'tbsp', 'Light soy sauce', 'Salsa di soia chiara', '生抽'),
  ('9775d834-2aab-4857-b7e2-a6ee23dcb5db', '7be9dec5-9bd6-48ec-bf2c-a69d83925b94', 3, 2, 'tbsp', 'Vinegar', 'Aceto', '醋'),
  ('978bfda6-efd6-495b-912a-036337b39f6f', '83034d7b-ed09-467a-9cff-07fb056be198', 6, 8, '克', 'Sesame oil', NULL, '芝麻油'),
  ('98eb30ca-f78c-48d7-839e-1d3dd80ec632', '2cd87c6d-a521-4edf-8b5d-a49937b1a486', 0, 500, 'g', 'Chicken thighs', 'Cosce di pollo', '鸡腿肉'),
  ('9a8d6092-0c02-4a72-aab7-6b04d6e28bd7', '10a4ac78-9fbd-44be-b090-fea864147004', 3, 100, 'ml', 'Dashi or water', 'Dashi o acqua', '高汤或水'),
  ('9aa1eca7-6bc7-48c6-8b67-5ebd78fe52eb', 'a0558b17-47a0-442d-973e-a199cd4d5a53', 5, NULL, NULL, 'Green onions', 'Cipollotti, tritati', '葱花'),
  ('9ad3f0a0-a0ce-410e-9f15-ed6c4774fddd', '3e5c3e83-6295-4632-8e3d-4794a0878f52', 3, 1, 'tsp', 'Salt', 'Sale', '盐'),
  ('9b554fb6-fbaa-4029-8daa-a64e829fea6e', '3c267030-67ce-43e5-9281-9db7efe42c47', 5, 1, 'tbsp', 'Honey', 'Miele', '蜂蜜'),
  ('9c01d400-37b5-4905-9855-9c9b0d63b0c2', 'fb9b53d7-c01c-4001-baec-baefff0191bd', 6, NULL, NULL, 'Cheese, optional', 'Formaggio, facoltativo', '芝士'),
  ('9eaa5874-b5fe-4457-b321-d490acb45e6c', '25df804f-1f25-4a9a-8331-345102892d14', 4, 1, NULL, 'Onion', 'Cipolla', '洋葱'),
  ('9f80669c-084d-4f86-9d35-8acd33648dcb', '8583796f-02cb-4279-bb46-8de8ad08f24f', 8, 3, 'large', 'Tomatoes', 'Pomodori', '西红柿'),
  ('a07e0eff-b94c-4fbc-b91a-e73107c717ae', '8aab987f-e74f-4257-b444-88840cfc08e7', 6, 0.5, 'tsp', 'Meat tenderiser powder', 'Ammorbidente per carne in polvere', '嫩肉粉'),
  ('a0ce4f9b-c8b7-4947-8f66-a02741dd3aa9', '0ee0dfd9-5018-4a6e-b072-b27ac82fc5e4', 6, 1, 'tsp', 'Sesame oil', 'Olio di sesamo', '香油'),
  ('a2a64083-207b-47b4-88a6-d5ece6d0dee3', '2070432b-ef6a-49cf-8f38-0126c3f913e8', 5, NULL, NULL, 'Cooked rice', 'Riso cotto', '米饭'),
  ('a31079c6-9b19-4f97-8f7d-ee561ce489c2', '3c267030-67ce-43e5-9281-9db7efe42c47', 4, 1, 'tbsp', 'Dark soy sauce', 'Salsa di soia scura', '老抽'),
  ('a3f336b8-470a-4b84-879c-138df54a74f5', 'f1718b64-015b-4014-b817-d9b7afa700cd', 7, 20, 'g', 'Melted butter', 'Burro fuso', '融化黄油'),
  ('a5dc2617-55e2-4f59-bafc-9e227f970c86', '2070432b-ef6a-49cf-8f38-0126c3f913e8', 2, 1, NULL, 'Onion', 'Cipolla', '洋葱'),
  ('a7682979-4c7b-4cab-bf11-8e8f24c6a6ae', 'e0773218-924c-43ae-9744-6c4711d2a305', 0, 1, 'cup', 'sushi rice', NULL, NULL),
  ('a7718183-7f8e-48f3-9cc1-f67a6b573243', 'abeed08e-0f0f-4985-8e96-1fb99e8980f6', 1, 4, 'clove', 'garlic', 'aglio', '大蒜'),
  ('a88b1e11-8915-484a-9698-9060d2dbe417', 'f7bd4c0d-064a-4b1e-9665-ed22c8acf58e', 4, 40, 'g', 'Parmesan cheese', 'Parmigiano', '帕玛森芝士'),
  ('a8c251ca-457b-422c-afe1-397e1c278c4c', 'a5a56f0a-622e-402c-9534-0f8459ecb316', 4, 1, 'tsp', 'Fish sauce', 'Salsa di pesce', '鱼露'),
  ('aad30e42-db75-46ba-b4f7-9d0f2a559dbc', '7be9dec5-9bd6-48ec-bf2c-a69d83925b94', 1, 3, NULL, 'Dried red chilies', 'Peperoncini rossi secchi', '干红辣椒'),
  ('ad56d537-3c13-4958-ac2b-2f80d1026f61', 'a401c3b7-4910-4e0f-8a93-91981ddbf17b', 2, 1, NULL, 'salad leaves', NULL, NULL),
  ('ade7e8bd-2b04-4dbe-85f7-94200b07002d', 'e0773218-924c-43ae-9744-6c4711d2a305', 2, 1, NULL, 'mango', NULL, NULL),
  ('b0b78215-1b79-46d9-acbb-30a7a733346f', 'afc9e9f8-7f34-4279-824d-72c4de3dd3ae', 5, 1, 'tbsp', 'Cooking wine', 'Vino da cucina', '料酒'),
  ('b0ec5c4e-863f-479a-950b-d95c14e1e5fe', '80559425-37f4-407c-8bc8-3dbe089dfbb4', 0, 6, NULL, 'Eggs', 'Uova', '鸡蛋'),
  ('b2e4f3bb-e156-441d-a258-898becdc1db4', '3c267030-67ce-43e5-9281-9db7efe42c47', 0, 400, 'g', 'Pork belly', 'Pancetta di maiale', '五花肉'),
  ('b35c9d0c-9d72-4f28-93d3-4a5575612d7f', 'f580aaf8-d659-4fe2-9f33-134c8bcc936c', 1, 160, 'ml', 'Warm water', 'Acqua tiepida', '温水'),
  ('b4bcc0df-e940-4933-acf8-f8aea1ebe40e', '66d3d127-0a89-468d-a7c8-7a24a797a428', 0, 2, NULL, 'Bread slices', 'Fette di pane', '面包片'),
  ('b56bfbcd-d707-4ba4-976b-d3b85756a9df', 'f3fb1c2f-77f2-4a26-89e0-b58386f8541b', 4, 2, 'tbsp', 'Sesame paste', 'Pasta di sesamo', '麻酱'),
  ('b5a00bd1-1ad3-489e-bd18-da39162d6d23', 'd2b65202-4448-42f8-a753-971848907ee7', 3, 1.5, 'tbsp', 'Curry powder', 'Curry in polvere', '咖喱粉'),
  ('b6a677c4-dfdd-44de-8793-7b25e8eb2435', 'f1718b64-015b-4014-b817-d9b7afa700cd', 5, 1, 'tsp', 'Vanilla extract', 'Estratto di vaniglia', '香草精'),
  ('b7937aca-ffaf-45d1-bac7-9b7ff76017ff', 'f11dbcc6-afbb-4347-94e6-abfe76a525d6', 2, NULL, NULL, 'Sauce: onion & garlic, doubanjiang, soybean paste, sweet bean sauce, ketchup, water, cornstarch', 'Salsa: cipolla e aglio, doubanjiang, pasta di soia gialla, salsa di fagioli dolce, ketchup, acqua, amido di mais', '酱料：洋葱蒜末、豆瓣酱、黄豆酱、甜面酱、番茄沙司、水、淀粉'),
  ('b9346890-1048-41b7-8286-1f284da7b8aa', '2cd87c6d-a521-4edf-8b5d-a49937b1a486', 3, 1, 'tsp', 'Sichuan peppercorns', 'Pepe di Sichuan', '花椒'),
  ('b98b3d3d-3f74-4a7e-a71d-fda93a209b5c', '0ee0dfd9-5018-4a6e-b072-b27ac82fc5e4', 2, 200, 'g', 'Napa cabbage', 'Cavolo cinese', '大白菜'),
  ('bb009320-4285-4789-b7d8-fcd8aadb55e3', 'f7bd4c0d-064a-4b1e-9665-ed22c8acf58e', 2, 700, 'ml', 'Vegetable broth', 'Brodo vegetale', '蔬菜高汤'),
  ('bb21ce88-4adc-4f57-9f5d-d597f6428051', 'f580aaf8-d659-4fe2-9f33-134c8bcc936c', 8, NULL, NULL, 'Salt and pepper, to taste', 'Sale e pepe, q.b.', '盐和胡椒 – 适量'),
  ('bcf95cea-0ac8-4291-8c11-685555daa8df', '0ee0dfd9-5018-4a6e-b072-b27ac82fc5e4', 9, 1, NULL, 'egg', 'uovo', '鸡蛋'),
  ('be91cda8-9646-4378-8db4-164206bdca0e', 'a0558b17-47a0-442d-973e-a199cd4d5a53', 4, NULL, NULL, 'Pickled radish', 'Ravanello sottaceto, a cubetti', '榨菜/腌萝卜 – 切丁'),
  ('bebcb2fb-a714-4299-9406-26393030b016', '713d28b7-eb61-49c7-ad12-b5102fdc1c0a', 1, 2, 'slices', 'Sliced cheese', 'Formaggio a fette', '芝士片'),
  ('bfa8aec0-af38-4101-a464-70c8be1f78d1', 'a4bf6877-c7e4-40f3-9bab-0af726562335', 2, 3, 'stalk', 'scallions', 'cipollotto', '葱'),
  ('bfd99b02-99bf-48e5-8745-f2f7a2cf0483', '83034d7b-ed09-467a-9cff-07fb056be198', 2, 0.5, '条', 'Cucumber', NULL, '黄瓜'),
  ('bfda5929-b947-4e09-8ddf-664854406c80', '25df804f-1f25-4a9a-8331-345102892d14', 0, 2, NULL, 'Chicken or pork cutlet', 'Cotoletta di pollo o maiale', '鸡排或猪排'),
  ('c084e251-4b19-44b9-8540-5d04fa1b4f1d', '5014518e-4871-4313-a7cf-e689ef25c5d8', 4, NULL, NULL, 'Salt and pepper, to taste', 'Sale e pepe, q.b.', '盐和胡椒 – 适量'),
  ('c2c643c5-54fc-4604-b941-38509e8f6fd9', '713d28b7-eb61-49c7-ad12-b5102fdc1c0a', 2, 3, NULL, 'Sliced deli meat (ham or turkey)', 'Affettati (prosciutto o tacchino)', '火腿或火鸡肉片'),
  ('c3ce66d9-dea3-4f5e-9a27-210d0948bfee', '7be9dec5-9bd6-48ec-bf2c-a69d83925b94', 4, 1, 'tbsp', 'Light soy sauce', 'Salsa di soia chiara', '生抽'),
  ('c4460539-b704-4d29-bb7d-70391d8cc75a', 'd0051fdc-c510-4cb6-8b48-0484f54ace7f', 4, 120, 'ml', 'Cold water', 'Acqua fredda', '凉水'),
  ('c52c2db3-6005-4505-9b4e-17948d26d6e1', '36e9f24c-e9af-4b1d-91d4-23f2ddf65b26', 2, 1, NULL, 'Carrot', 'Carota', '胡萝卜'),
  ('c709071a-5267-4f61-a0ea-07b9a5b52127', '83034d7b-ed09-467a-9cff-07fb056be198', 3, 300, '克', 'Spinach', NULL, '菠菜'),
  ('c7e55cb3-a47c-42af-a19e-a582d346561c', '50cd1469-2bff-4126-ae2b-f542cb2bc9d1', 4, NULL, NULL, 'Chili', 'Peperoncino', '辣椒'),
  ('c8adafcc-65c9-4f59-b8ea-8e843b14ee4a', 'bcd8ce3e-ca1f-467f-953e-b8d22be8c0a2', 2, NULL, NULL, 'Tofu', 'Tofu', '豆腐'),
  ('c9186182-79b8-4ca2-9aec-4138af6b1289', 'f580aaf8-d659-4fe2-9f33-134c8bcc936c', 7, 1, 'tsp', 'Sesame oil', 'Olio di sesamo', '香油'),
  ('ca6ed810-7d5f-46aa-9394-12dfd8355026', 'd0051fdc-c510-4cb6-8b48-0484f54ace7f', 5, 1, NULL, 'egg', 'uovo', '鸡蛋'),
  ('cb5faf5a-53fb-438c-9bf5-5aed99df6247', '649a849b-7f30-4fd0-b3a0-8f342d787258', 2, 100, 'g', 'Shrimp', 'Gamberi', '虾仁'),
  ('cd1fa5dd-dc5e-4a3c-a72a-da08f265939b', '362dfadc-d169-4e97-ac18-bc1d4b56f829', 6, 0.5, 'tsp', 'Sugar', 'Zucchero', '糖'),
  ('cd68a1a6-6240-4b68-a20c-96a6d4efc18b', '73ffd515-6f58-400d-9f93-cc85d5e95e09', 6, NULL, NULL, 'Lemon zest', 'Scorza di limone', '柠檬皮屑'),
  ('cf155302-3fbb-4e4d-a00e-dbc244056e45', '3e5c3e83-6295-4632-8e3d-4794a0878f52', 0, 300, 'g', 'Flour', 'Farina', '面粉'),
  ('d121daf1-62d0-406b-9a17-eebadea05444', 'c4a634f8-1a7f-4c88-a7ae-5257bd48ee8f', 0, 250, 'g', 'Pasta', 'Pasta', '意面'),
  ('d1f493aa-265a-4108-9a08-10b53c22724b', '50cd1469-2bff-4126-ae2b-f542cb2bc9d1', 5, 1, NULL, 'Egg white', 'Albume d''uovo', '蛋清'),
  ('d243b46b-35d1-4ed5-b94d-2bcd99f70e92', '0a8fde52-3547-43d1-a53c-3dbd74608b2f', 0, 8, NULL, 'Lasagna sheets', 'Sfoglie per lasagna', '千层面皮'),
  ('d2d6b796-e425-44d4-ab64-e23ed8418f94', 'a401c3b7-4910-4e0f-8a93-91981ddbf17b', 0, 1, NULL, 'cucumber', NULL, NULL),
  ('d2f0aa05-d66b-4770-adcb-5eec417bd51c', '713d28b7-eb61-49c7-ad12-b5102fdc1c0a', 0, 2, NULL, 'Bread slices', 'Fette di pane', '面包片'),
  ('d387908c-5c71-4782-b5cc-715520d10683', 'd0051fdc-c510-4cb6-8b48-0484f54ace7f', 1, 100, 'g', 'Seafood mix', 'Misto di mare', '海鲜什锦'),
  ('d5572219-6448-4968-bbd1-325c0fda9474', 'ccd830f3-bcd7-44f9-9216-698daf252e7f', 1, 150, 'g', 'Beef strips', 'Manzo a listarelle', '牛肉丝'),
  ('d587cf8f-8b67-474e-85c9-0a788fd8dff9', '0a8fde52-3547-43d1-a53c-3dbd74608b2f', 3, 400, 'g', 'Marinara sauce', 'Salsa marinara', '番茄意面酱'),
  ('d58bd27a-f405-4bfb-b77c-eceb972c724c', '50cd1469-2bff-4126-ae2b-f542cb2bc9d1', 6, 1, 'tbsp', 'Cornstarch', 'Amido di mais', '淀粉'),
  ('d60ca9cc-ae39-4386-81f9-9125c095562a', '2cd87c6d-a521-4edf-8b5d-a49937b1a486', 9, NULL, NULL, 'Spring onion', 'Cipollotto', '葱'),
  ('d68da716-a4e1-4045-9a8a-60ef5656e70a', 'bcd8ce3e-ca1f-467f-953e-b8d22be8c0a2', 3, NULL, NULL, 'Mushrooms', 'Funghi', '蘑菇'),
  ('d7052b64-b97c-4ab8-995c-2a71245c42e3', '23ec6c3a-2e44-47b7-86ea-c2368017ef87', 3, 1, 'tbsp', 'Lemon juice', 'Succo di limone', '柠檬汁'),
  ('d7479316-518f-4773-b558-0b9bcff7ec72', '3e5c3e83-6295-4632-8e3d-4794a0878f52', 2, 90, 'ml', 'Cold water', 'Acqua fredda', '凉水'),
  ('d79c755d-bcf0-4ceb-8e5a-703e14c33a21', '8d4f8b79-51a8-4444-a292-419bdfe4ee52', 9, 2, NULL, 'spice cubes', 'cubetti di spezie', '2块香料块'),
  ('d7bc0217-7e38-4620-bce2-7d0cb77f2da0', '2cd87c6d-a521-4edf-8b5d-a49937b1a486', 7, 1, 'tsp', 'Dark soy sauce', 'Salsa di soia scura', '老抽'),
  ('d9d263da-424c-4ec9-ba98-b6a6ee762dda', 'f3fb1c2f-77f2-4a26-89e0-b58386f8541b', 5, NULL, NULL, 'Salt and chicken bouillon – to taste', 'Sale e dado di pollo – q.b.', '盐和鸡精 – 适量'),
  ('da533cbe-35d1-48f7-a592-b3ad0e9dd060', '7be9dec5-9bd6-48ec-bf2c-a69d83925b94', 5, 0.5, 'tsp', 'Sugar', 'Zucchero', '糖'),
  ('da917029-9a19-42a1-b619-24760c582096', 'afc9e9f8-7f34-4279-824d-72c4de3dd3ae', 7, 200, 'ml', 'Water', 'Acqua', '水'),
  ('db57947f-3354-44ca-b050-8423f318ade8', '36e9f24c-e9af-4b1d-91d4-23f2ddf65b26', 6, 2, 'tbsp', 'Olive oil', 'Olio extravergine d''oliva', '橄榄油'),
  ('dba1cab2-f89e-4c4e-8911-7608388e8cd9', 'f7bd4c0d-064a-4b1e-9665-ed22c8acf58e', 0, 200, 'g', 'Arborio rice', 'Riso Arborio', '阿博里奥米'),
  ('dbb8e678-9070-4c6a-bca4-620712944cab', '25df804f-1f25-4a9a-8331-345102892d14', 2, 1, NULL, 'Potato', 'Patata', '土豆'),
  ('dbd19ca9-a693-4161-b0ea-a41e6a4fbfb0', '36e9f24c-e9af-4b1d-91d4-23f2ddf65b26', 7, NULL, NULL, 'Salt and black pepper, to taste', 'Sale e pepe nero, q.b.', '盐和黑胡椒 – 适量'),
  ('dc303059-08cd-49ea-8785-8fb5dce71b8c', 'c4cba2ab-0745-49be-8d33-1a40e8f12733', 5, 1, 'tsp', 'Black vinegar', 'Aceto nero cinese', '黑醋'),
  ('dc4edf34-83d1-4c2a-899d-f42bb6e4472e', 'd26b302e-7d65-4ff3-a460-226d43e38e38', 4, 1, NULL, 'sweet corn', NULL, NULL),
  ('dc5e9f0e-6662-4802-af63-ac294b08c6f0', '8aab987f-e74f-4257-b444-88840cfc08e7', 5, 0.5, 'tsp', 'Salt', 'Sale', '盐'),
  ('dc60b8e5-0c66-47dd-adff-811cd8042a9f', 'abeed08e-0f0f-4985-8e96-1fb99e8980f6', 0, 200, 'g', 'linguine', 'linguine', '扁面'),
  ('dcaf47d9-c328-49d9-9e55-84f2ef1c89e0', '8d4f8b79-51a8-4444-a292-419bdfe4ee52', 8, 1, 'tbsp', 'Vinegar', 'Aceto', '醋'),
  ('dcc14761-b7e4-4bac-b0b9-2957d9197a66', '8aab987f-e74f-4257-b444-88840cfc08e7', 7, 2, 'tbsp', 'Vegetable oil', 'Olio vegetale', '食用油'),
  ('de565f08-922c-4441-911f-f4bb9525f8d2', '8d4f8b79-51a8-4444-a292-419bdfe4ee52', 7, 1, 'tbsp', 'Sesame paste', 'Pasta di sesamo', '芝麻酱'),
  ('e0ed5ead-3c6b-4ebf-b7b2-d47853694013', 'f1718b64-015b-4014-b817-d9b7afa700cd', 4, 150, 'ml', 'Whole milk', 'Latte intero', '全脂牛奶'),
  ('e102f6bc-1981-4ed0-8a16-e09d65bb05b9', '51b28ac8-1825-4c1d-8b52-59d133482327', 2, 6, NULL, 'Sage leaves', 'Foglie di salvia', '鼠尾草叶'),
  ('e15094c7-2a8e-4f49-9f3d-1f326497548a', '362dfadc-d169-4e97-ac18-bc1d4b56f829', 7, NULL, NULL, 'Spring onion, for garnish', 'Cipollotto, per guarnire', '葱花，装饰用'),
  ('e1aef1a3-d37a-4a0b-b525-f7764529758e', 'bcd8ce3e-ca1f-467f-953e-b8d22be8c0a2', 0, NULL, NULL, 'Hot pot broth base (spicy or clear)', 'Base di brodo per hot pot (piccante o in bianco)', '火锅锅底'),
  ('e1c1562c-6cdd-4464-928a-74151c41e36d', '73ffd515-6f58-400d-9f93-cc85d5e95e09', 2, 2, 'cloves', 'Garlic', 'Aglio', '大蒜'),
  ('e2765a97-ae72-4d3f-bde5-f4dfdc15a581', '2cd87c6d-a521-4edf-8b5d-a49937b1a486', 8, 0.5, 'tsp', 'Sugar', 'Zucchero', '糖'),
  ('e3bd7318-3ba6-4ac5-b341-55c450eb7546', 'f11dbcc6-afbb-4347-94e6-abfe76a525d6', 1, NULL, NULL, 'Roux: five-spice powder, cumin powder, hot oil, flour', 'Roux: cinque spezie, cumino in polvere, olio caldo, farina', '油酥：五香粉、孜然粉、热油、面粉'),
  ('e3dfa050-79d3-42fa-8566-50b52811220c', '80559425-37f4-407c-8bc8-3dbe089dfbb4', 1, 200, 'g', 'Mixed vegetables (bell pepper, spinach, zucchini)', 'Verdure miste (peperone, spinaci, zucchine)', '混合蔬菜'),
  ('e4469058-c2b0-4b5a-b608-6eff97b5164c', '362dfadc-d169-4e97-ac18-bc1d4b56f829', 0, 200, 'g', 'Noodles', 'Noodles', '面条'),
  ('e4b2148b-a95a-44d3-abb6-2acb0f22d4c4', '891ff05c-cde3-46cd-93d0-39fb1f33e6d7', 0, NULL, NULL, 'Dry mix: 219g flour, 6g baking soda, 4.8g baking powder, 2.84g salt', 'Ingredienti secchi: 219g farina, 6g bicarbonato, 4,8g lievito in polvere, 2,84g sale', '干性材料：面粉219g，小苏打6g，泡打粉4.8g，盐2.84g'),
  ('e4ca4312-3c89-47fd-8105-801961121bb7', '25df804f-1f25-4a9a-8331-345102892d14', 5, NULL, NULL, 'Cooked rice', 'Riso cotto', '米饭'),
  ('e556cb13-7db4-4060-86dd-7d0c154e4f0c', '8d4f8b79-51a8-4444-a292-419bdfe4ee52', 3, 2, 'tbsp', 'Soy sauce', 'Salsa di soia', '酱油'),
  ('e5d8e227-aff9-44e1-8cf1-6fe48fb90ab6', 'c4cba2ab-0745-49be-8d33-1a40e8f12733', 6, 0.5, 'tsp', 'Five-spice powder', 'Cinque spezie in polvere', '五香粉'),
  ('e78fed01-d56d-43e3-b5b7-903a244641c5', 'f580aaf8-d659-4fe2-9f33-134c8bcc936c', 0, 300, 'g', 'Flour', 'Farina', '面粉'),
  ('e837fd6e-3f7c-40c3-81bd-12a4d5f58a37', '713d28b7-eb61-49c7-ad12-b5102fdc1c0a', 5, NULL, NULL, 'Mustard or mayonnaise', 'Senape o maionese', '芥末或蛋黄酱'),
  ('e8992848-3243-4c9c-9e69-db19e4899001', 'd26b302e-7d65-4ff3-a460-226d43e38e38', 7, 1, NULL, 'mozzarella', NULL, NULL),
  ('e9e8f21e-8316-4673-93f4-16db830c43c4', '10a4ac78-9fbd-44be-b090-fea864147004', 4, NULL, NULL, 'Spring onion', 'Cipollotto, tritato', '葱花'),
  ('ea6f22ba-0fd2-41d7-8baf-392a43954fc7', '8d4f8b79-51a8-4444-a292-419bdfe4ee52', 6, 1, 'tbsp', 'Chili oil', 'Olio piccante', '辣椒油'),
  ('ec0f6438-54c4-46b8-8635-e782cefb30a9', '8aab987f-e74f-4257-b444-88840cfc08e7', 0, 250, 'g', 'Pork loin', 'Lonza di maiale', '猪里脊'),
  ('ecffa12d-5815-4d34-93c2-abd2989d5108', 'f1718b64-015b-4014-b817-d9b7afa700cd', 2, 1, 'tbsp', 'Sugar', 'Zucchero', '糖'),
  ('f1577f72-7155-4b3e-aeba-e4f3a7c6090f', '66d3d127-0a89-468d-a7c8-7a24a797a428', 4, NULL, NULL, 'Mayonnaise', NULL, '蛋黄酱'),
  ('f1d59abb-7f50-41e9-98c4-32d37cb92201', 'c4a634f8-1a7f-4c88-a7ae-5257bd48ee8f', 2, 30, 'g', 'Butter', 'Burro', '黄油'),
  ('f21586a2-7e69-4bad-8330-8a7be7c70ca2', '66d3d127-0a89-468d-a7c8-7a24a797a428', 1, 60, 'g', 'Smoked salmon', 'Salmone affumicato', '金枪鱼'),
  ('f3a3e787-d427-41a7-8458-47db0d34973d', 'c4a634f8-1a7f-4c88-a7ae-5257bd48ee8f', 5, NULL, NULL, 'Salt and pepper, to taste', 'Sale e pepe, q.b.', '盐和胡椒 – 适量'),
  ('f46b3878-2733-450a-9aa5-fbe03be4ec2f', 'd2b65202-4448-42f8-a753-971848907ee7', 0, 250, 'g', 'Beef mince', 'Manzo macinato', '牛肉末'),
  ('f4903bba-fa1d-48fd-90c1-856d09d1338f', '80559425-37f4-407c-8bc8-3dbe089dfbb4', 2, 0.5, NULL, 'Onion', 'Cipolla', '洋葱 – 半个，切丁'),
  ('f5b4a9d8-3aca-444b-9eb6-21f5bb2f8d1f', 'a4bf6877-c7e4-40f3-9bab-0af726562335', 0, 400, 'g', 'silken tofu', 'tofu vellutato', '嫩豆腐'),
  ('f6a44e3a-7ea4-457b-98b9-7f4e76602aeb', '36e9f24c-e9af-4b1d-91d4-23f2ddf65b26', 4, 400, 'g', 'Canned crushed tomatoes', 'Pomodori pelati/passata', '番茄罐头'),
  ('f772e778-35fd-48b9-8f13-76e1a4223768', 'a5a56f0a-622e-402c-9534-0f8459ecb316', 2, 1, 'tbsp', 'Minced garlic and chili', 'Aglio e peperoncino tritati', '蒜末和辣椒末'),
  ('f905b65b-033d-4d44-b716-2158269dcf37', '8583796f-02cb-4279-bb46-8de8ad08f24f', 2, 1, 'tsp', 'Salt', 'Sale', '盐'),
  ('f9bda559-10ce-4ee6-822c-a90b581f33fd', 'd2b65202-4448-42f8-a753-971848907ee7', 7, NULL, NULL, 'Cooked rice, to serve', 'Riso cotto, per servire', '米饭'),
  ('fa247687-f333-46c0-95c8-2c82807c22b9', '3c267030-67ce-43e5-9281-9db7efe42c47', 6, 1, 'tsp', 'Salt', 'Sale', '盐'),
  ('fb361a06-45c1-4326-a5a2-84e9a3d81ed8', 'f580aaf8-d659-4fe2-9f33-134c8bcc936c', 6, 1, 'tbsp', 'Light soy sauce', 'Salsa di soia chiara', '生抽'),
  ('fbd0c039-8772-4eec-9a27-dd9674128aab', '51b28ac8-1825-4c1d-8b52-59d133482327', 1, 30, 'g', 'Butter', 'Burro', '黄油'),
  ('fbe6497e-f82f-4ad3-b0ac-7b85dae15e45', '8aab987f-e74f-4257-b444-88840cfc08e7', 2, 1, 'tbsp', 'Light soy sauce', 'Salsa di soia chiara', '生抽'),
  ('fd604294-744e-4717-9d81-c87584dead93', '2070432b-ef6a-49cf-8f38-0126c3f913e8', 1, 2, NULL, 'Tomatoes', 'Pomodori', '西红柿'),
  ('fe5307da-868c-47a5-91f9-b9bd50f43b28', '0ee0dfd9-5018-4a6e-b072-b27ac82fc5e4', 5, 1, 'tbsp', 'Light soy sauce', 'Salsa di soia chiara', '生抽'),
  ('ff6eaef4-9db9-46c5-a020-aa73024cc6dc', 'a0558b17-47a0-442d-973e-a199cd4d5a53', 6, 2, NULL, 'spice cubes', 'cubetti di spezie', '2块香料块'),
  ('ff873768-04f6-4d69-9d86-91da289576e4', '73ffd515-6f58-400d-9f93-cc85d5e95e09', 3, 2, 'tbsp', 'Olive oil', 'Olio d''oliva', '橄榄油'),
  ('fffc21bd-1325-4198-b801-d1350a0f00e2', '891ff05c-cde3-46cd-93d0-39fb1f33e6d7', 1, NULL, NULL, 'Wet mix: 85g butter (softened), 30g sugar, 2 eggs, 2 tbsp lemon juice/vinegar, 1 cup mashed banana, 1 tbsp vanilla', 'Ingredienti umidi: 85g burro ammorbidito, 30g zucchero, 2 uova, 2 cucchiai succo di limone/aceto, 1 tazza banana schiacciata, 1 cucchiaio vaniglia', '湿性材料：软化黄油85g，糖30g，鸡蛋2个，柠檬汁/醋2汤匙，香蕉泥1杯，香草精1汤匙')
ON CONFLICT DO NOTHING;

