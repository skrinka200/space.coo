/* SPACE.CO – hlavní logika a UI */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const sfx = kind => { if (window.SPACECO_SFX) window.SPACECO_SFX.play(kind); };
// Lightweight Czech-to-English UI text pass for the game screens.
const ENGLISH_UI = [
  ['Auto těžba','Auto mining'],['Zrušit filtr','Clear filter'],['Vojenské výpravy','Military expeditions'],['Vyber protivníka','Choose an opponent'],['Probíhající bitvy','Ongoing battles'],['Vzácné tokeny','Rare tokens'],['Všechny role','All roles'],['v nákladovém prostoru','in cargo hold'],['V hangáru','In hangar'],['Požadované věci','Required items'],['Chybí materiál nebo peníze','Missing materials or credits'],['Není dost místa','Not enough space'],['Zatím nemáš žádné','You do not have any yet'],['V této kategorii zatím nic není.','Nothing in this category yet.'],['Přidat do oblíbených','Add to favorites'],['Odebrat z oblíbených','Remove from favorites'],['Zatím nemáš žádné oblíbené položky. Označ je hvězdičkou.','No favorites yet. Tap the star to add one.'],
  ['Nastavení','Settings'],['ZVUK, POSTUP A TAJNÉ KÓDY','SOUND, PROGRESS & SECRET CODES'],['Tajné kódy','Secret codes'],['Kódy','Codes'],['Zvukové efekty','Sound effects'],['Zapnuto','On'],['Vypnuto','Off'],['Smazat postup','Delete progress'],['Zpět','Back'],['Zavřít','Close'],['Potvrdit','Confirm'],['Zrušit','Cancel'],['Uložit','Save'],['Uložit hru','Save game'],['Načíst','Load'],['Nový save','New save'],['Pozice','Slot'],['Volný slot','Empty slot'],['Opravdu smazat','Delete for sure'],
  ['Flotila','Fleet'],['FLOTILA','FLEET'],['Bitvy','Battles'],['BITVY','BATTLES'],['Zakázky','Contracts'],['ZAKÁZKY','CONTRACTS'],['Těžba','Mining'],['TĚŽBA','MINING'],['Dílna','Workshop'],['DÍLNA','WORKSHOP'],['Obchod','Shop'],['OBCHOD','SHOP'],['Sklad','Inventory'],['SKLAD','INVENTORY'],['Mapa','Map'],['Lodě','Ships'],['Loď','Ship'],['Mateřská loď','Mothership'],['Mateřská','Mothership'],['Nákladní','Cargo'],['Obranné','Defense'],['Těžební','Mining'],['Doprovod','Escort'],['V bitvě','In battle'],['Na cestě','En route'],['Návrat domů','Returning home'],['Návrat za','Return in'],['Let k cíli','Outbound'],['Probíhá boj','Combat in progress'],['Boj','Combat'],['Výprava','Expedition'],['Vítězství','Victory'],['Ústup','Retreat'],['Vyber','Choose'],['Vybrat','Select'],['Potřebné','Required'],['Požadované','Required'],['materiály','materials'],['materiálu','materials'],['materiál','material'],['itemy','items'],['předměty','items'],['Ruda','Ore'],['ruda','ore'],['výrobek','crafted item'],['Vše','All'],['Oblíbené','Favorites'],['Hodnota','Value'],['Hmotnost','Weight'],['Cena','Price'],['Odměna','Reward'],['Nebezpečí','Danger'],['Vzdálenost','Distance'],['Trup','Hull'],['Útok','Attack'],['Pancíř','Armor'],['Štít','Shield'],['Rychlost','Speed'],['Náklad','Cargo'],['Přeprava','Cargo capacity'],['Laser','Laser'],['Opravit','Repair'],['Vylepšit','Upgrade'],['Vylepšení','Upgrades'],['Technologie','Technology'],['Vyrobit','Craft'],['Výroba','Crafting'],['Počet','Amount'],['Koupit','Buy'],['Prodat','Sell'],['Vybavit','Equip'],['Vybaveno','Equipped'],['Vybavení','Equipment'],['Otevřít','Open'],['Všechny','All'],['Spustit','Start'],['Zastavit','Stop'],['Přijmout','Accept'],['Odmítnout','Decline'],['Doručit','Deliver'],['Zrušit','Cancel'],['Planeta','Planet'],['Zásoby','Supplies'],['Statistiky','Statistics'],['Doručeno zakázek','Contracts delivered'],['Vyděláno z objednávek','Earned from orders'],['Sestřelených nepřátel','Enemies defeated'],['Vytěženo jednotek','Units mined'],['Cena kolísá','Prices fluctuate'],['Dolary','Credits'],
  ['Kámen','Stone'],['Uhlí','Coal'],['Led','Ice'],['Železo','Iron'],['Měď','Copper'],['Hliník','Aluminum'],['Křemík','Silicon'],['Titan','Titanium'],['Obsidián','Obsidian'],['Zlato','Gold'],['Platina','Platinum'],['Diamant','Diamond'],['Uran','Uranium'],['Hélium-3','Helium-3'],['Kobalt','Cobalt'],['Nikl','Nickel'],['Wolfram','Tungsten'],['Grafit','Graphite'],['Kryonit','Cryonite'],['Voda','Water'],['Jídlo','Food'],['Palivo','Fuel'],['Ocel','Steel'],['Kabel','Cable'],['Čip','Chip'],['Lékárnička','Medkit'],['Baterka','Battery'],['Nářadí','Tools'],['Šperk','Jewel'],['Nepřítel','Enemy'],['Vzdálený zadavatel','Remote client'],['NEBEZPEČNÝ KONTRAKT','DANGEROUS CONTRACT'],['AUTO TĚŽBA','AUTO MINING'],['V HANGÁRU','IN HANGAR'],['NA CESTĚ','EN ROUTE'],['DORUČENO','DELIVERED'],['CHYBÍ','MISSING'],['HOTOVO','DONE'],['ZRUŠIT FILTR','CLEAR FILTER'],['VYBER RUDU','CHOOSE AN ORE'],['Peníze','Credits'],['peněz','credits'],['tokenů','tokens'],['token','token'],['min','min'],['ks','units'],
  ['Tajný kód','Secret code'],['Zadej kód','Enter a code'],['Redeem','Redeem'],['Chybí','Missing'],['Nemáš','You do not have'],['Získáš','You get'],['Získáno','Received'],['Přivezeno','Delivered'],['Prodáno za','Sold for'],['Koupeno','Purchased'],['vylepšeno na úroveň','upgraded to level'],['začala sama těžit','started auto-mining'],['Loď těží sama','Ship is mining automatically'],['Vyber rudu, kterou bude loď těžit sama.','Choose the ore for this ship to mine automatically.'],['Hra se ukládá automaticky','Game saves automatically'],['CENY KOLÍSAJÍ. PRODEJ ZBOŽÍ V SEKCI SKLAD.','PRICES FLUCTUATE. SELL ITEMS IN INVENTORY.'],['TECHNOLOGIE PLATÍ PRO CELOU FLOTILU. Každou lze vylepšit','TECHNOLOGY APPLIES TO THE ENTIRE FLEET. Each upgrade can be purchased'],['VZÁCNÉ TOKENY','RARE TOKENS'],['Získáš je za','Earn them from'],['RIZIKOVÉ ZAKÁZKY','HIGH-RISK CONTRACTS']
].concat([
  ['Uložené hry','Saved Games'],['VYBER POZICI NEBO ZAČNI NOVOU HRU','CHOOSE A SLOT OR START A NEW GAME'],['uloženo','saved'],['uložených pozic','saved slots'],['uloženou pozici','save slot'],['uložené hry','saved games'],['uložených her','saved games'],['Nová hra','New Game'],['začni novou hru','start a new game'],['Opravdu smazat tuto uloženou pozici?','Delete this save slot?'],['Zatím nemáš žádnou uloženou hru. Vytvoř si pozici a tvůj postup se bude ukládat automaticky.','No saved games yet. Create a slot and your progress will save automatically.'],['Zavři kartu nebo okno pro ukončení hry.','Close this tab or window to exit the game.'],['Můžeš mít nejvýše','You can have up to'],[' uložených her.',' saved games.'],
  ['Na sloučení potřebuješ tři stejné lodě v hangáru.','You need three matching ships in the hangar to merge.'],['POTVRĎ SLOUČENÍ','CONFIRM MERGE'],['Nejlepší vylepšení a moduly zůstanou na nové lodi. Ostatní moduly se vrátí do skladu. Poškození lodí se přenese jako průměr.','The best upgrades and modules stay on the new ship. Other modules return to inventory. Ship damage is averaged.'],['Sloučit 3 lodě','Merge 3 ships'],['Sloučeno: 3 lodě','Merged: 3 ships'],['Získána bedna','Chest received'],['Získána bedna','Chest received'],['Nemáš tolik beden.','You do not have that many chests.'],['Otevřeno','Opened'],['získáno','received'],['Pokračovat','Continue'],
  ['Pirát kontraktových tras','Contract Route Pirate'],['Pirátská průzkumná letka','Pirate Scout Squadron'],['Slabě chráněné lodě, vhodné na první výpravu.','Lightly guarded ships, suitable for a first expedition.'],['Korsárský konvoj','Corsair Convoy'],['Ozbrojený doprovod a několik nákladních lodí.','Armed escorts and several cargo ships.'],['Pašerácká flotila','Smuggler Fleet'],['Rychlé lodě a silnější obrana než u běžných pirátů.','Fast ships with stronger defenses than ordinary pirates.'],['Pirátská armáda','Pirate Armada'],['Velká flotila s těžkým pancířem. Připrav hodně munice.','A large fleet with heavy armor. Bring plenty of ammo.'],['Rudá eskadra','Red Squadron'],['Elitní stíhači, rychlá palba a mnoho kořisti.','Elite fighters, rapid fire, and plenty of loot.'],['Vlajková loď Dreadnought','Dreadnought Flagship'],['Nejtěžší cíl v sektoru. Počítej s dlouhou cestou i bojem.','The toughest target in the sector. Expect a long journey and battle.'],
  ['Vyber nejdřív alespoň jednu dostupnou loď.','Choose at least one available ship first.'],['Nemáš tolik munice ve skladu.','You do not have enough ammo in inventory.'],['Nákladní lodě uvezou jen','Cargo ships can carry only'],['kg munice.','kg of ammo.'],['Vybrané bojové lodě potřebují odpovídající munici.','The selected combat ships need the corresponding ammo.'],['Vojenská výprava vyrazila proti','The battle expedition has launched against'],['Flotila letí k cíli','Fleet en route to target'],['cesta','travel time'],['vítězství v bitvě','battle victory'],['Vítězství nad','Victory over'],['ukořistěno','captured'],['lodí.','ships.'],['prohrála; flotila ustupuje s poškozenými trupy.','lost; the fleet is retreating with damaged hulls.'],['probíhá bitva.','battle in progress.'],['munice doplněna do skladu.','ammo returned to inventory.'],['Vzdálené těžařské konsorcium','Remote Mining Consortium'],['Nouzová kolonie','Emergency Colony'],['Kapitán Rhea','Captain Rhea'],['Svaz pohraničních stanic','Frontier Station Union'],['DORUČENÍ','DELIVERY'],['Nemáš dost:','Not enough:'],['Loď to neunese','Ship cannot carry this'],['Loď je příliš poškozená – oprav ji','Ship is too damaged—repair it first'],['Nemáš na palivo','Not enough credits for fuel'],['obrannou lodí/loďmi','escort ship(s)'],['Loď vyslána k','Ship dispatched to'],['Souboj vyhrán:','Skirmish won:'],['prohrála souboj','lost a skirmish'],['napadena! Náklad ztracen','attacked! Cargo lost'],['nebezpečný kontrakt','dangerous contract'],['zakázka','contract'],['doručeno','delivered'],['cestou zpět porazila:','defeated on the return trip:'],['byla cestou zpět těžce poškozena','was heavily damaged on the return trip'],['je zpět v hangáru','is back in the hangar'],['vyložila','unloaded'],['vyloženo','unloaded'],
  ['TŘÍDA','CLASS'],['Otočný 3D model lodi','Rotatable 3D ship model'],['TAŽENÍM OTÁČEJ LODÍ','DRAG TO ROTATE THE SHIP'],['TRUP','HULL'],['Vytěž (na 1 ks):','Mine (per unit):'],['PRÁZDNÝ SLOT · KLIKNI A VYBER','EMPTY SLOT · TAP TO SELECT'],['Nemáš vyrobené moduly tohoto typu. Vyrob je v Dílně.','You have no modules of this type. Craft them in the Workshop.'],['Oranžová','Orange'],['Azurová','Cyan'],['Modrá','Blue'],['Fialová','Purple'],['Růžová','Pink'],['Zelená','Green'],['Žlutá','Yellow'],['Bílá','White'],['Oranžová (výchozí)','Orange (default)'],['Červená','Red'],['Barva rozhraní','Interface color'],['Výchozí je oranžová. Vyber si jednu z přednastavených barev. Přebarví se i ikona v hře.','The default is orange. Choose a preset color. The in-game icon will change too.'],['Poslední novinky a změny ve hře.','Latest game updates and changes.'],['Přehled','Overview'],['MAPA · UDÁLOSTI · OPRAVY · ČINNOST LODÍ','MAP · EVENTS · REPAIRS · SHIP ACTIVITY'],['Jak začít','Getting Started'],['VZDÁLENOST','DISTANCE'],['POPTÁVKA:','WANTED:'],['Zakázky pro tuto planetu','Contracts for this planet'],['Na cestě','En route'],['Těží','Mining'],['Žádné záznamy.','No records yet.'],['Lodě · stav a opravy','Ships · status and repairs'],['SEŘAZENÉ PODLE ROLE','GROUPED BY ROLE'],['Nákladní lodě','Cargo Ships'],['Obranné lodě','Defense Ships'],['Těžební lodě','Mining Ships'],['Mateřské lodě','Motherships'],['Připravená k vyslání','Ready to dispatch'],['OBRANNÝ DOPROVOD','DEFENSE ESCORT'],['Chrání loď','Protecting ship'],['návrat','returning'],['Doprovází konvoj','Escorting convoy'],['Zpět za','Back in'],['Dorazí za','Arrives in'],['NA ZAKÁZCE','ON CONTRACT'],['Vrací se','Returning'],['Letí do cíle','Flying to target'],['VOZÍ NÁKLAD','CARRYING CARGO'],['AUTOMATICKÁ TĚŽBA','AUTO MINING'],['celkem vytěženo','total mined'],['V BITVĚ','IN BATTLE'],['VOJENSKÁ VÝPRAVA','BATTLE EXPEDITION'],['vrací se','returning'],['letí k cíli','en route to target'],['na zakázce','on contract'],['automaticky těží','auto-mining'],['Poslední události','Recent Events'],
  ['VYBER CÍL · SESTAV FLOTILU · NALOŽ MUNICI','CHOOSE A TARGET · BUILD YOUR FLEET · LOAD AMMO'],['Flotila se vrací','Fleet returning'],['Bitva právě probíhá','Battle in progress'],['Možná kořist','Possible Loot'],['Každá nepřátelská loď má vlastní šanci na ukořistění. Získané lodě budou těžce poškozené.','Each enemy ship has its own capture chance. Captured ships will be heavily damaged.'],['Vyber lodě do výpravy','Choose ships for the expedition'],['Obranné lodě spotřebují kanónovou munici, těžební spotřebují vrtákovou náplň. Nákladní lodě převážejí munici; její váha se započítá do jejich celkové kapacity.','Defense ships use cannon ammo, mining ships use drill charges. Cargo ships carry ammo, and its weight counts toward their total capacity.'],['Obranná','Defense'],['Těžební','Mining'],['Nákladní · munice','Cargo · ammo'],['Už je na vojenské výpravě','Already on a battle expedition'],['Na cestě nebo v doprovodu','En route or escorting'],['Zrovna automaticky těží','Currently auto-mining'],['Trup je příliš poškozený','Hull is too damaged'],['PŘEVOZ','CARGO'],['kapacita','capacity'],['KANÓNY','CANNONS'],['útok','attack'],['pancíř','armor'],['VRTÁKY','DRILLS'],['síla','power'],['Munice a převoz','Ammo and Transport'],['Kanónová munice','Cannon Ammo'],['Pro obranné lodě','For defense ships'],['ve skladu','in inventory'],['vybráno','selected'],['Vrtáková náplň','Drill Charges'],['Pro těžební lodě','For mining ships'],['Nepřítel může poškodit každou vyslanou loď. Vítězné kořistní lodě se objeví ve flotile s nízkým stavem trupu; opravíš je ve Flotile.','Enemies can damage every dispatched ship. Captured ships after a victory join your fleet with low hull; repair them in the Fleet screen.'],
  ['Objednávky','Orders'],['BĚŽNÉ OBJEDNÁVKY · NEBEZPEČNÉ KONTRAKTY','STANDARD ORDERS · DANGEROUS CONTRACTS'],['Pro tuto planetu teď nejsou žádné zakázky.<br>Nové přibývají průběžně.','No contracts for this planet right now.<br>New ones appear over time.'],['vyprší','expires in'],['Chybí zboží','Missing items'],['Potřebné množství už máš','You already have the required amount'],['Chybí suroviny na výrobu','Missing crafting materials'],['Máš','You have'],['90 % šance na přepadení při každém letu. Čekají tě silnější piráti; obranný doprovod důrazně doporučujeme.','90% chance of an ambush on every trip. Stronger pirates await; a defense escort is strongly recommended.'],['Nemáš volnou nákladní loď.','No available cargo ship.'],['Obranný doprovod (nepovinný) · šance se přepočítá podle výběru','Defense escort (optional) · success chance updates with your selection'],['DORUČENÍ','DELIVERY'],['Trup pod 30 % – nejdřív oprav.','Hull below 30%—repair it first.'],['VOLNÝ LET · JOYSTICK + LASER','FREE FLIGHT · JOYSTICK + LASER'],['Nemáš žádnou volnou těžební loď.','No available mining ships.'],['VOZÍ NÁKLAD NA ZÁKLADNU','HAULING CARGO TO BASE'],['TĚŽÍ','MINING'],['zpět za','back in'],['v nákladu','in cargo'],['Vyletět','Launch'],['AUTO TĚŽBA: loď těží vybranou rudu sama, plný náklad sama odveze na základnu a pokračuje – i když je hra zavřená (max. 12 h). Jen těžební lodě.','AUTO MINING: the ship mines the selected ore, hauls a full load to base, and continues—even while the game is closed (up to 12 hours). Mining ships only.'],
  ['LODĚ · SLOTY · MODULY · SLUČOVÁNÍ','SHIPS · SLOTS · MODULES · MERGING'],['Tři stejné lodě → jedna loď o Mk výš','Three matching ships → one ship one Mk higher'],['Sloučení vyžaduje tři stejné lodě stejné role a Mk v hangáru. Nejlepší vylepšení a moduly zůstanou na nové lodi, ostatní moduly se vrátí do skladu. Lodě na cestě, při těžbě nebo v bitvě nelze použít.','Merging requires three matching ships of the same role and Mk in the hangar. The best upgrades and modules stay on the new ship; other modules return to inventory. Ships en route, mining, or in battle cannot be used.'],['Máš','You have'],['připraveno v hangáru','ready in hangar'],['Sloučit 3 lodě na Mk','Merge 3 ships into Mk'],['Potřebuješ 3 dostupné lodě','You need 3 available ships'],['Nemáš lodě, které lze sloučit. Sloučení je dostupné pro tři stejné lodě Mk1–Mk14.','No ships available to merge. Merge requires three matching ships from Mk1 to Mk14.'],['MATEŘSKÁ · VŠECHNY ROLE','MOTHERSHIP · ALL ROLES'],['Jedna loď pro přepravu na zakázky, obranný doprovod i těžbu. Každý úkol ji dočasně přepne do příslušné role.','One ship for contract deliveries, defense escort, and mining. It temporarily switches to the required role for each mission.'],['PŘEPRAVA','CARGO'],['OBRANA','DEFENSE'],['TĚŽBA','MINING'],['VÝKUPNÍ CENA','SELL PRICE'],['Mateřské lodě ·','Motherships ·'],['Zatím nemáš mateřskou loď.','You do not own a mothership yet.'],['Zatím nemáš žádné oblíbené recepty. Označ je hvězdičkou.','No favorite recipes yet. Tap the star to add one.'],['V této kategorii nic není.','Nothing in this category.'],['Vyrob moduly a nasaď je na lodi ve Flotile v sekci Lodě. Každý typ má 10 úrovní.','Craft modules and equip them on ships in the Fleet screen. Each module type has 10 levels.'],['Zvyšuje štít a odolnost','Increases shield and armor'],['Zvyšuje nákladní prostor','Increases cargo capacity'],['Zvyšuje útok a těžební výkon','Increases attack and mining power'],['MÁŠ','OWNED'],['Startovní','Starter'],['Loď je na cestě – upgrade po návratu.','Ship is en route—upgrade it when it returns.'],['máš','you have'],['Bedny · otevřeš je ve Skladu','Chests · open them in Inventory'],['SPACE.CO · hra se ukládá automaticky v telefonu','SPACE.CO · game saves automatically on this device'],['Tuhle mateřskou loď už máš','You already own this mothership'],['Přidána loď','Ship added'],['Loď opravena','Ship repaired'],['Nemáš dost prostředků','Not enough credits'],['Koupena loď','Ship purchased'],['Loď je na cestě','Ship is en route'],['Modul odebrán','Module removed'],['Prodáno za','Sold for'],['Nemáš dost tokenů','Not enough tokens'],['Loď zastavena, vyloženo','Ship stopped, unloaded'],['Přivezeno:','Delivered:'],['Těžba:','Mining:'],['Prodána loď','Ship sold'],['ostatní','other'],['Bedny · přidat do inventáře','Chests · add to inventory'],['Kreativní menu','Creative Menu'],['KLIKNI NA PŘEDMĚT PRO PŘIDÁNÍ','TAP AN ITEM TO ADD IT'],['Množství předmětů','Item quantity'],['Nejprve vyber nebo vytvoř uloženou hru.','Choose or create a save slot first.'],['Tento kód neznám.','Unknown code.'],['Vypnout zvukové efekty','Turn sound effects off'],['Zapnout zvukové efekty','Turn sound effects on'],['Táhni vlevo = pohyb · drž TĚŽIT u asteroidu','Drag left to move · hold MINE near an asteroid'],['NÁKLADNÍ PROSTOR PLNÝ','CARGO HOLD FULL'],['NALEZEN VZÁCNÝ TOKEN','RARE TOKEN FOUND'],['OBŘÍ ASTEROID ZNIČEN','GIANT ASTEROID DESTROYED'],['OBŘÍ ASTEROID NA RADARU','GIANT ASTEROID ON RADAR'],['METEORICKÝ ROJ! BOHATÉ ASTEROIDY V DOSAHU','METEOR SHOWER! RICH ASTEROIDS NEARBY'],['OBŘÍ','GIANT'],['BOHATÝ','RICH'],['NÁVRAT','RETURN'],['TĚŽIT','MINE'],
  ['výrobek','crafted item'],['materiál','material'],['vzácné','rare'],['Kámen','Stone'],['Uhlí','Coal'],['Led','Ice'],['Železo','Iron'],['Měď','Copper'],['Hliník','Aluminum'],['Křemík','Silicon'],['Titan','Titanium'],['Lithium','Lithium'],['Obsidián','Obsidian'],['Zlato','Gold'],['Platina','Platinum'],['Diamant','Diamond'],['Uran','Uranium'],['Hélium-3','Helium-3'],['Ropadium','Ropadium'],['Kobalt','Cobalt'],['Nikl','Nickel'],['Wolfram','Tungsten'],['Grafit','Graphite'],['Kryonit','Cryonite'],['Xenon','Xenon'],['Iridium','Iridium'],['Osmium','Osmium'],['Voda','Water'],['Jídlo','Food'],['Palivo','Fuel'],['Železný plát','Iron Plate'],['Ocel','Steel'],['Kabel','Cable'],['Čip','Chip'],['Lehká slitina','Light Alloy'],['Lékárnička','Medkit'],['Baterka','Battery'],['Nářadí','Tools'],['Solární panel','Solar Panel'],['Li-baterie','Li-Ion Battery'],['Šperk','Jewel'],['Uranový článek','Uranium Cell'],['Procesor','Processor'],['Polymer','Polymer'],['Kosmické sklo','Space Glass'],['Kompozitní plát','Composite Plate'],['Chladicí směs','Coolant'],['Kyslíková náplň','Oxygen Canister'],['Obvodová deska','Circuit Board'],['Nanovlákno','Nanofiber'],['Kondenzátor','Capacitor'],['Servomotor','Servo Motor'],['Izotopový článek','Isotope Cell'],['Iridiový vodič','Iridium Wire'],['Vrták','Drill'],['Generátor','Generator'],['Těžební laser','Mining Laser'],['Fúzní reaktor','Fusion Reactor'],['Štítový generátor','Shield Generator'],['Warp cívka','Warp Coil'],['Kvantové jádro','Quantum Core'],['Náboj do kanónu','Cannon Round'],['Vrtáková náplň','Drill Charge'],['Hliníkový plech','Aluminum Sheet'],['Měděný drát','Copper Wire'],['Optická čočka','Optical Lens'],['Paměťový modul','Memory Module'],['Anténa','Antenna'],['Reproduktorový měnič','Speaker Driver'],['Myš','Mouse'],['Klávesnice','Keyboard'],['Podložka pod myš','Mouse Pad'],['Sluchátka','Headphones'],['Počítač','Computer'],['Chytré hodinky','Smartwatch'],['Herní konzole','Game Console'],['Fotoaparát','Camera'],['Nabíječka','Charger'],['Nákladní prostor','Cargo Hold'],['Zbraň','Weapon'],['${prefix} úroveň ${level}','${prefix} level ${level}'],['Kvantové jádro ×1','Quantum Core ×1'],['Potřeba na upgrade úrovně 5.','Required for the level 5 upgrade.'],['Nejsilnější a nejlehčí ruda.','The strongest and lightest ore.'],['Svazek čistých diamantů.','A bundle of pure diamonds.'],['Fúzní reaktor ×1','Fusion Reactor ×1'],['Hotový stroj, bez craftění.','A finished machine; no crafting needed.'],['Hélium-3 ×4','Helium-3 ×4'],['Palivo pro warp cívky.','Fuel for warp coils.'],['Radioaktivní svazek.','A radioactive bundle.'],['Warp cívka ×1','Warp Coil ×1'],['Hotový stroj nejvyšší třídy.','A top-tier finished machine.'],['Peníze a pár surovin.','Credits and a few materials.'],['Víc peněz, itemy, občas tokeny.','More credits, items, and occasional tokens.'],['Dobré itemy, tokeny, malá šance na loď.','Good items, tokens, and a small chance for a ship.'],['Cenné itemy a tokeny, šance na loď Mk3–6.','Valuable items and tokens, with a chance for an Mk3–6 ship.'],['Velká odměna, třetina bedny skrývá loď Mk5–8.','Big rewards; one in three chests contains an Mk5–8 ship.'],['Vzácné itemy a tokeny, loď Mk8–12 často.','Rare items and tokens; often an Mk8–12 ship.'],['Největší odměna, téměř jistě loď Mk12–15.','The biggest rewards, almost certainly an Mk12–15 ship.'],['Kurýr','Courier'],['Nosič','Carrier'],['Strážce','Guardian'],['Titán','Titan'],['Fénix','Phoenix'],['Nekonečno','Infinity'],['Nákladní','Cargo'],['Obranná','Defense'],['Těžební','Mining'],['Mateřská','Mothership'],['rychlost','speed'],['palivo','fuel'],['úroveň','level'],['nosnost','cargo capacity'],['trup','hull'],['odolnost','armor'],['Zbraně','Weapons'],['útok','attack'],['Obchodní síť','Trade Network'],['odměna ze zakázek','contract reward'],['Synchronizované motory','Synchronized Engines'],['rychlost všech lodí','all ship speed'],['Dvojitý sběr','Double Yield'],['šance vytěžit 2 kusy místo 1','chance to mine 2 units instead of 1'],['Šrotový dron','Scrap Drone'],['Vesmírný pirát','Space Pirate'],['Nájezdník','Raider'],['Válečná loď Tharnů','Tharn Warship'],['Člověk','Human'],['Zorgové','Zorg'],['NOVÁ PRAHA','NEW PRAGUE'],['Vorlaxané','Vorlaxans'],['Kryosané','Kryosans'],['Tharnové','Tharns'],['Braxové','Brax'],['Nyxové','Nyx'],['Vegané','Vegans'],['Urlumové','Urlum'],['Stínové','Shadows'],['Oranžová','Orange'],['Azurová','Cyan'],['Modrá','Blue'],['Fialová','Purple'],['Růžová','Pink'],['Zelená','Green'],['Žlutá','Yellow'],['Bílá','White'],['Červená','Red'],['Člověk','Human'],['MIMOZEMŠŤANÉ','ALIENS'],[' · uloženo',' · saved'],[' · ${n} lodí',' · ${n} ships']
]).concat([
  ['SFX zapnuto','SFX on'],['SFX vypnuto','SFX off'],['Zapni nebo vypni herní zvuky. Volba se uloží.','Turn game sound effects on or off. Your choice is saved.'],['Hudba zapnuta','Music on'],['Hudba vypnuta','Music off'],['Klidná ambientní hudba na pozadí. Volba se uloží.','Relaxing ambient background music. Your choice is saved.'],['HLASITOST','VOLUME'],['Vzhled hry','Game Appearance'],['Vyber tmavý nebo světlý režim. Volba zůstane uložená i po zavření hry.','Choose dark or light mode. Your choice is saved when you close the game.'],['Tmavý','Dark'],['Světlý','Light'],['Ikona hry','Game icon'],['NOVINKY','LATEST UPDATES'],['Bez 3D tiskárny, jen přednastavené barvy','No 3D printer, preset colors only'],['3D tisk byl odebrán, v dílně zůstává craft a moduly. Barvu rozhraní vybíráš jen z přednastavených barev.','3D printing has been removed; crafting and modules remain in the Workshop. Choose the interface color from the presets.'],['Mapa a flotila v jedné záložce','Map and Fleet in one tab'],['Záložka Flotila má mapu, detail planety, poslední události a u každé lodi její činnost, stav trupu a tlačítko opravy.','The Fleet tab includes the map, planet details, recent events, and each ship’s activity, hull status, and repair button.'],['Elektronika a nové materiály','Electronics and New Materials'],['Nové materiály: plast, guma, hliníkový plech, měděný drát, magnet, LED, čočka, paměť, displej, anténa a měnič. Nová elektronika: mobil, tablet, notebook, počítač, monitor, klávesnice, myš, podložka, gamepad, sluchátka, webkamera, mikrofon, hodinky, router, reproduktor, televize, konzole, VR headset, dron, fotoaparát, powerbanka, flash disk, SSD a nabíječka. Vyrábí se v dílně a objednávají si je planety.','New materials include plastic, rubber, aluminum sheets, copper wire, magnets, LEDs, lenses, memory, displays, antennas, and speaker drivers. New electronics include phones, tablets, laptops, computers, monitors, keyboards, mice, mouse pads, gamepads, headphones, webcams, microphones, watches, routers, speakers, TVs, consoles, VR headsets, drones, cameras, power banks, flash drives, SSDs, and chargers. Craft them in the Workshop; planets can order them.'],['Sloty na moduly','Module Slots'],['Moduly se vybírají jako sloty v Minecraftu: klikni na čtvercový slot a v nabídce vyber obrázek modulu (štít, zbraň nebo nákladní prostor podle role lodi). Nasazený modul poznáš podle ✔, odebereš ho tlačítkem dole.','Choose modules from slots: tap a square slot and select a module image (shield, weapon, or cargo hold, depending on the ship role). The ✔ marks an equipped module; use the button below to remove it.'],['Hudba a zvuky načítání','Music and Loading Sounds'],['Ambientní hudba na pozadí (v nastavení ji vypneš a upravíš hlasitost). Načítání má zvuky terminálu a glitche. Zvuk se spustí až po prvním doteku, jinak ho prohlížeč zablokuje.','Ambient background music can be muted and adjusted in Settings. Loading includes terminal and glitch sounds. Audio starts after your first tap because browsers block autoplay.'],['Bohaté a obří asteroidy, meteorický roj','Rich Asteroids, Giant Asteroids, and Meteor Showers'],['Zlaté bohaté asteroidy dávají dvojnásobek rudy. Obří asteroid dává tokeny a po zničení se po čase objeví nový. Meteorický roj občas přivede několik bohatých asteroidů k lodi.','Golden rich asteroids yield double ore. Giant asteroids drop tokens and respawn after being destroyed. Meteor showers sometimes bring several rich asteroids near your ship.'],['Výchozí je oranžová. Vyber si jednu z přednastavených barev. Přebarví se i ikona v hře.','Orange is the default. Choose a preset color; the in-game icon changes too.'],['Poslední novinky a změny ve hře.','Latest game updates and changes.'],['Barva rozhraní','Interface Color'],['Changelog','Changelog'],['Nastavení','Settings'],['Odejít','Exit'],['Hrát','Play'],['VÝPRAVA ZAČÍNÁ','YOUR JOURNEY BEGINS'],['LOĎ','SHIP'],['Úspěch','Success'],['Chyba','Error'],['Opravdu smazat všechny uložené pozice?','Delete all saved games?'],['Loď je na vojenské výpravě','Ship is on a battle expedition'],['Loď doprovází konvoj – nelze prodat','Ship is escorting a convoy and cannot be sold'],['Loď je na cestě – nelze prodat','Ship is en route and cannot be sold'],['Loď těží sama – nejdřív ji zastav','Ship is auto-mining—stop it first'],['Nemůžeš prodat poslední loď této role','You cannot sell the last ship of this role'],['Ship je na vojenské výpravě','Ship is on a battle expedition'],['Ship is mining automatically – nejdřív ji zastav','Ship is auto-mining—stop it first'],['Nemůžeš Sell poslední Ship této role','You cannot sell the last ship of this role'],['souboj na zpáteční cestě','skirmish on the return trip'],['Expedition se vrátila','Expedition returned'],['Fleet se vrátila','Fleet returned'],['se','with'],['lodí','ships'],['Další fáze za','Next phase in'],['kořisti','loot'],['Oblíbená položka','Favorite item'],['Moduly lodí','Ship Modules'],['občas při těžbě ropadia','occasionally from mining Ropadium'],['Prodáno:','Sold:'],['ostatní uložené Slot','other saved slots'],['Nepřátelský cíl','Enemy target'],['Zpět','Back'],['Menu','Menu'],['Návrat','Return'],['Odstranit','Delete'],['Přejmenovat','Rename'],['Vytvořit','Create'],['Pokračovat','Continue'],['Ne','No'],['Ano','Yes'],['Zapnuto','On'],['Vypnuto','Off'],['vytěženo','mined'],['poškozená','damaged'],['poškozené','damaged'],['ztracen','lost'],['porazila','defeated'],['vrátila','returned'],['vrací','returning'],['nejdřív','first'],['dostupnou','available'],['dostupné','available'],['dostupných','available'],['nepřátelský','enemy'],['vlastní','own'],['vylepšené','upgraded'],['přednastavené','preset'],['uloží','saves'],['pohyb','movement'],['asteroidu','asteroid'],['zakázky','contracts'],['zakázku','contract'],['zakázce','contract'],['zakázkách','contracts'],['výpravu','expedition'],['výpravy','expeditions'],['nebezpečný','dangerous'],['nebezpečné','dangerous'],['nebezpečí','danger'],['poškozením','damage'],['poškozením','damage'],['kapacita','capacity'],['odolnost','armor'],['suroviny','materials'],['surovin','materials'],['surovinu','material'],['objednávky','orders'],['objednávku','order'],['objednávek','orders'],['poškozených','damaged'],['poškozenou','damaged'],['rychlost','speed'],['síla','power'],['trupem','hull'],['doporučujeme','recommended'],['doporučujeme.','recommended.'],['nepovinný','optional'],['každém','each'],['každou','each'],['každé','each'],['každý','each'],['nějaké','some'],['několik','several'],['nejvyšší','highest'],['nejtěžší','toughest'],['větší','larger'],['malá','small'],['velká','large'],['silnější','stronger'],['slabě','lightly'],['použít','use'],['klikni','tap'],['kliknout','tap'],['vyber','choose'],['vybrané','selected'],['poškozených','damaged'],['získané','captured'],['přijmi','accept'],['přijmout','accept'],['převez','deliver'],['Vzhled lodi','Ship Appearance'],['ULOŽÍ SE AUTOMATICKY','SAVES AUTOMATICALLY'],['BARVA','COLOR'],['VYBER MODUL','CHOOSE A MODULE'],['Odebrat modul','Remove Module'],['ship','ship']
]).concat([['loděmi','ships'],['elektronika','electronics'],['modul','module'],['bedna','chest'],['munice','ammo'],['stroj','machine'],['Skokan','Jumper'],['Komodor','Commodore'],['Kvazar','Quasar'],['Monolit','Monolith'],['Quorijci','Quorians'],['Lumijci','Lumians'],['Sylfidi','Sylphs'],['Horizontci','Horizontians'],['Flotila se vrátila','The fleet returned'],['Expedition se vrátila','The expedition returned'],['Opravdu smazat všechny uložené pozice?','Delete all saved games?'],['Loď je na vojenské výpravě','Ship is on a battle expedition'],['Loď těží sama – nejdřív ji zastav','Ship is auto-mining—stop it first'],['Nemůžeš prodat poslední loď této role','You cannot sell the last ship of this role'],['občas při těžbě ropadia','occasionally from mining Ropadium'],['RARE TOKENS ◈ – EARN THEM FROM HIGH-RISK CONTRACTS A OBČAS PŘI TĚŽBĚ ROPADIA.','RARE TOKENS ◈ – EARN THEM FROM HIGH-RISK CONTRACTS AND SOMETIMES BY MINING ROPADIUM.'],['souboj na zpáteční cestě','skirmish on the return trip'],['% kořisti','% loot chance'],['Oblíbená položka','Favorite item'],['Moduly lodí','Ship Modules'],['sklad','inventory'],['skladu','inventory'],['Mimozemšťané','Aliens'],['předmětu','item'],['předmětů','items'],['základnu','base'],['Základna','Base'],['Tmavý','Dark'],['Světlý','Light'],['DORUČENÍ ','DELIVERY '],['Další fáze za','Next phase in'],['zkušenosti','experience']]).concat([['loděmi','ships'],['elektronika','electronics'],['modul','module'],['bedna','chest'],['munice','ammo'],['stroj','machine'],['Skokan','Jumper'],['Komodor','Commodore'],['Kvazar','Quasar'],['Monolit','Monolith'],['Quorijci','Quorians'],['Lumijci','Lumians'],['Sylfidi','Sylphs'],['Horizontci','Horizontians'],['Flotila se vrátila','The fleet returned'],['Expedition se vrátila','The expedition returned'],['Opravdu smazat všechny uložené pozice?','Delete all saved games?'],['Loď je na vojenské výpravě','Ship is on a battle expedition'],['Loď těží sama – nejdřív ji zastav','Ship is auto-mining—stop it first'],['Nemůžeš prodat poslední loď této role','You cannot sell the last ship of this role'],['občas při těžbě ropadia','occasionally from mining Ropadium'],['RARE TOKENS ◈ – EARN THEM FROM HIGH-RISK CONTRACTS A OBČAS PŘI TĚŽBĚ ROPADIA.','RARE TOKENS ◈ – EARN THEM FROM HIGH-RISK CONTRACTS AND SOMETIMES BY MINING ROPADIUM.'],['souboj na zpáteční cestě','skirmish on the return trip'],['% kořisti','% loot chance'],['Oblíbená položka','Favorite item'],['Moduly lodí','Ship Modules'],['sklad','inventory'],['skladu','inventory'],['Mimozemšťané','Aliens'],['předmětu','item'],['předmětů','items'],['základnu','base'],['Základna','Base'],['Tmavý','Dark'],['Světlý','Light'],['DORUČENÍ ','DELIVERY '],['Další fáze za','Next phase in'],['zkušenosti','experience'],['space is saved','space is saved']]).sort((a,b)=>b[0].length-a[0].length);
const ENGLISH_PATTERNS=ENGLISH_UI.map(([cs,en])=>{const escaped=cs.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');return [new RegExp('(?<![\\p{L}\\p{N}])'+escaped+'(?![\\p{L}\\p{N}])','giu'),en];});
function translateUiText(text){let out=text;for(const [pattern,en] of ENGLISH_PATTERNS){pattern.lastIndex=0;out=out.replace(pattern,match=>match===match.toUpperCase()?en.toUpperCase():match[0]===match[0].toUpperCase()?en[0].toUpperCase()+en.slice(1):en);}return out;}
function translateUiTree(root){if(!root)return;const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while((n=walker.nextNode())){if(n.parentElement&&!['SCRIPT','STYLE'].includes(n.parentElement.tagName)){const translated=translateUiText(n.nodeValue);if(translated!==n.nodeValue)n.nodeValue=translated;}}if(root.querySelectorAll){const attrs='[title],[aria-label],[placeholder]',elements=[...(root.matches?.(attrs)?[root]:[]),...root.querySelectorAll(attrs)];elements.forEach(el=>{for(const a of ['title','aria-label','placeholder'])if(el.hasAttribute(a)){const value=el.getAttribute(a),translated=translateUiText(value);if(translated!==value)el.setAttribute(a,translated);}});}}
translateUiTree(document.body);new MutationObserver(records=>records.forEach(r=>{r.addedNodes.forEach(n=>{if(n.nodeType===Node.TEXT_NODE){const translated=translateUiText(n.nodeValue);if(translated!==n.nodeValue)n.nodeValue=translated;}else if(n.nodeType===Node.ELEMENT_NODE)translateUiTree(n);});if(r.type==='characterData'&&r.target.nodeType===Node.TEXT_NODE){const translated=translateUiText(r.target.nodeValue);if(translated!==r.target.nodeValue)r.target.nodeValue=translated;}})).observe(document.body,{subtree:true,childList:true,characterData:true});
const SAVE = 'spaceco_v1', SAVES = 'spaceco_saves_v1', MAX_SAVES = 8;
const ONE_TIME_CODE_WORDS=['NOVA','ORBIT','LUNA','MARS','COMET','NEBULA','PULSAR','COSMO','ASTRO','QUASAR','VEGA','KEPLER','TITAN','ZENITH','AURORA','GALAXY','ROCKET','METEOR','HELIOS','ECHO','VORTEX','SOLAR','DRACO','LYRA','CYGNUS','APOLLO','RANGER','FALCON','VECTOR','QUARK','PROTON','SIRIUS','NEXUS','POLARIS','ECLIPSE','ASTRAL','COSMIC','THRUST','GRAVITY','CRATER'];
function createOneTimeCodes(){
  let seed=0x5acec0de;const next=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;};
  const chars='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',seen=new Set(),codes=[];
  while(codes.length<100){const word=ONE_TIME_CODE_WORDS[next()%ONE_TIME_CODE_WORDS.length],max=Math.min(4,10-word.length),length=2+(next()%(max-1));let suffix='';
    for(let i=0;i<length;i++)suffix+=chars[next()%chars.length];const code=word+suffix;if(!seen.has(code)){seen.add(code);codes.push(code);}}
  return codes;
}
const ONE_TIME_CODES=createOneTimeCodes();
const ONE_TIME_MATERIALS=['stone','coal','ice','iron','copper','aluminum','silicon','titanium','lithium','obsidian','gold','platinum','diamond','uranium','helium3','ropadium','water','food','fuel','iron_plate','steel','cable','chip','alloy','medkit','battery','tool','solar','li_battery','jewel','fuel_rod','cpu','drill','generator','mlaser','hydro','reactor','shield','robot','warp'];
const ONE_TIME_REWARDS=Object.fromEntries(ONE_TIME_CODES.map((code,i)=>[code.toLowerCase(),{
  money:100+i*50,item:ONE_TIME_MATERIALS[i%ONE_TIME_MATERIALS.length],qty:1+(i%8)
}]));
let activeSaveId = null;
const rnd = (a, b) => a + Math.random() * (b - a);
const ri = (a, b) => Math.floor(rnd(a, b + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const short = n => {
  n = Math.round(n * 10) / 10; const neg = n < 0 ? '-' : ''; n = Math.abs(n);
  if (n < 1000) return neg + (Number.isInteger(n) ? n : n.toFixed(1));
  const u = ['K', 'M', 'B', 'T']; let i = -1, v = n;
  while (v >= 1000 && i < 3) { v /= 1000; i++; }
  const d = v < 10 ? 100 : v < 100 ? 10 : 1;
  return neg + String(Math.floor(v * d) / d) + u[i];
};
const money = n => '$' + short(Math.round(n));
const kg = n => short(n) + ' kg';
const mmss = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
  return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };

/* ---------------- stav ---------------- */
let S, ui = {screen: 'map', fleetPage: 'overview', shop: 'ships', work: 'craft', sel: null, fleet: null, filter: null, shipRole:'cargo', inventoryFilter:'all', ready: false,
  battleTarget:'scouts',battleShips:[],battleRoles:{},battleAmmoCannon:0,battleAmmoDrill:0};
let ship3dFrame=0,ship3dId=null,ship3dRole=null,ship3dYaw=-.65,ship3dPitch=.35,ship3dPointer=null;
let menuIdleTimer=null,menuStarFrame=0,menuStars=[],menuStarW=0,menuStarH=0,menuStarTime=0;

function hideMainMenu(){
  const menu=$('#mainMenu');if(menu)menu.hidden=true;
  document.body.classList.remove('menu-idle');clearTimeout(menuIdleTimer);menuIdleTimer=null;
}
function resetMainMenuIdle(){
  if($('#mainMenu')?.hidden)return;
  document.body.classList.remove('menu-idle');clearTimeout(menuIdleTimer);
  menuIdleTimer=setTimeout(()=>document.body.classList.add('menu-idle'),10000);
}
function drawMenuStars(now){
  if($('#mainMenu')?.hidden){menuStarFrame=0;menuStarTime=0;return;}
  const canvas=$('#menuStars');if(!canvas){menuStarFrame=0;return;}
  const width=canvas.clientWidth,height=canvas.clientHeight,dpr=Math.min(devicePixelRatio||1,2);
  if(!width||!height){menuStarFrame=requestAnimationFrame(drawMenuStars);return;}
  const count=Math.min(170,Math.max(55,Math.floor(width*height/9500)));
  if(width!==menuStarW||height!==menuStarH){
    menuStarW=width;menuStarH=height;canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
    menuStars=Array.from({length:count},()=>({x:Math.random()*width,y:Math.random()*height,size:.45+Math.random()*1.35,
      speed:.45+Math.random()*2.2,drift:-.35+Math.random()*.7,tail:3+Math.random()*11,phase:Math.random()*6.28,twinkle:.5+Math.random()*1.5}));
  }
  const ctx=canvas.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle='#030509';ctx.fillRect(0,0,width,height);
  const dt=menuStarTime?Math.min(3,(now-menuStarTime)/16.67):1;menuStarTime=now;
  for(const s of menuStars){
    s.y+=s.speed*dt;s.x+=s.drift*dt;
    if(s.y>height+s.tail||s.x<-5||s.x>width+5){s.y=-s.tail;s.x=Math.random()*width;}
    const alpha=.42+.48*(.5+.5*Math.sin(now*.001*s.twinkle+s.phase));
    ctx.strokeStyle=`rgba(255,255,255,${alpha*.56})`;ctx.lineWidth=s.size*.75;ctx.beginPath();ctx.moveTo(s.x,s.y);ctx.lineTo(s.x-s.drift*2,s.y-s.tail);ctx.stroke();
    ctx.fillStyle=`rgba(255,255,255,${alpha})`;ctx.fillRect(s.x-s.size/2,s.y-s.size/2,s.size,s.size);
  }
  menuStarFrame=requestAnimationFrame(drawMenuStars);
}
function showMainMenu(){
  if(S&&activeSaveId)save();S=null;activeSaveId=null;ui.screen='main';
  $('#nav').style.display='none';$('#gearButton').hidden=true;$('#view').innerHTML='';
  $('#mainMenu').hidden=false;resetMainMenuIdle();menuStarTime=0;
  if(!menuStarFrame)menuStarFrame=requestAnimationFrame(drawMenuStars);
}
function openMainSettings(){
  hideMainMenu();ui.screen='settings';$('#nav').style.display='none';$('#gearButton').hidden=true;render();$('#view').scrollTop=0;
}
function exitGame(){
  try{window.close();}catch(e){}
  setTimeout(()=>{if(!document.hidden){showMainMenu();toast('Zavři kartu nebo okno pro ukončení hry.','bad');}},300);
}

function newShip(mk, id, role='cargo') {
  const s = {id, mk, role, hp: 0, shieldHp: 0, modules:{shield:null,cargo:null,weapon:null}, up: {eng: 0, cargo: 0, armor: 0, weap: 0}, appearance:{color:'#ff5a00',lights:true,ornament:'none'}, m: null};
  s.hp = stats(s).hullMax; s.shieldHp=stats(s).shieldMax; return s;
}

/* Progrese hráče */
const MAX_PLAYER_LEVEL = 999;
// Požadovaný level pro nákup jednotlivých tříd lodí (Mk).
const SHIP_REQUIRED_LEVEL = {1:1,2:2,3:5,4:9,5:14,6:20,7:28,8:38,9:50,10:65,11:85,12:110,13:140,14:175,15:220,16:300,17:400};
function shipRequiredLevel(mk) { return SHIP_REQUIRED_LEVEL[mk] ?? Math.min(999, 400 + (mk - 17) * 100); }
function itemLevel(id) {
  const item = ITEMS[id];
  if (!item) return 1;
  return Math.min(80, [1,1,3,6,10,16,24,35,50,70][Math.max(1,Math.min(10,item.r||1))-1]);
}
function xpNeeded(level) { return Math.floor(100 + level * 35 + level * level * 2); }
function addXP(amount, source='') {
  if (!S) return;
  S.level = Math.max(1, Math.min(MAX_PLAYER_LEVEL, Number(S.level) || 1));
  S.xp = Math.max(0, Number(S.xp) || 0);
  if (S.level >= MAX_PLAYER_LEVEL) { S.xp = 0; return; }
  S.xp += Math.max(0, Math.floor(amount));
  let gained = 0;
  while (S.level < MAX_PLAYER_LEVEL && S.xp >= xpNeeded(S.level)) {
    S.xp -= xpNeeded(S.level); S.level++; gained++;
  }
  if (S.level >= MAX_PLAYER_LEVEL) S.xp = 0;
  if (gained) {
    if (S.level >= 2 && !S.level2ShipGranted) {
      S.level2ShipGranted = true;
      const bonusShip = newShip(2, S.nid++, 'defense');
      S.ships.push(bonusShip);
      toast('LEVEL 2! Získal jsi druhou bojovou loď MK2.', 'ok');
    } else toast(`NOVÝ LEVEL ${S.level}! Odemčena nová výbava.`, 'ok');
  }
  save();
}
function levelProgressHtml() {
  const level = Math.max(1, S.level || 1), need = xpNeeded(level), xp = level >= MAX_PLAYER_LEVEL ? need : (S.xp || 0);
  return `<div class="card" style="margin:10px 0"><div class="row sp"><b>LEVEL ${level} / ${MAX_PLAYER_LEVEL}</b><span class="sub">${level>=MAX_PLAYER_LEVEL?'MAX LEVEL':`${short(xp)} / ${short(need)} XP`}</span></div><div class="bar" style="margin-top:8px"><i style="width:${level>=MAX_PLAYER_LEVEL?100:Math.min(100,xp/need*100)}%"></i></div><div class="sub" style="margin-top:6px">XP získáš za dokončené zakázky, vyhrané bitvy a otevřené bedny. Levely odemykají recepty.</div></div>`;
}

function newState() {
  const s = {v: 1, level: 1, xp: 0, money: 1000, tokens: 5, inv: {iron: 40, stone: 30, food: 6}, favorites:[], production:[], ships: [], orders: [], usedCodes:[], nid: 4,
    tech: {contracts: 0, fleetSpeed: 0, doubleOre: 0}, battles:[], log: [], tip: true, stats: {delivered: 0, earned: 0, kills: 0, mined: 0,battles:0}};
  s.ships.push(newShip(1,1,'cargo'),newShip(1,2,'defense'),newShip(1,3,'mining'));
  return s;
}
function load() {
  try { const t = localStorage.getItem(SAVE); if (t) { const o = JSON.parse(t); if (o && o.v === 1) return o; } } catch (e) {}
  return null;
}
function readSaveSlots() {
  try {
    const raw = localStorage.getItem(SAVES);
    if (raw !== null) {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter(x => x && x.id && x.state && x.state.v === 1).slice(0, MAX_SAVES) : [];
    }
  } catch (e) { return []; }
  const legacy = load();
  if (!legacy) return [];
  const migrated = [{id: 'legacy', name: 'Pozice 1', created: Date.now(), updated: Date.now(), state: legacy}];
  try { localStorage.setItem(SAVES, JSON.stringify(migrated)); } catch (e) {}
  return migrated;
}
function writeSaveSlots(slots) { try { localStorage.setItem(SAVES, JSON.stringify(slots.slice(0, MAX_SAVES))); } catch (e) {} }
function save() {
  if (!S || !activeSaveId) return;
  try {
    const slots = readSaveSlots(), slot = slots.find(x => x.id === activeSaveId);
    if (slot) { slot.state = S; slot.updated = Date.now(); writeSaveSlots(slots); }
    localStorage.setItem(SAVE, JSON.stringify(S));
  } catch (e) {}
}
function showSaveSlots() {
  if (S && activeSaveId) save();
  hideMainMenu();
  S = null; activeSaveId = null;
  $('#nav').style.display = 'none';
  $('#gearButton').hidden = true;
  const slots = readSaveSlots();
  let html = `<div class="hd"><div><h1>Uložené hry</h1><div class="sub">VYBER POZICI NEBO ZAČNI NOVOU HRU · MAX ${MAX_SAVES}</div></div><button class="btn sm ghost" data-act="mainMenu">← MENU</button></div>`;
  if (slots.length) {
    html += slots.map((slot, i) => `<div class="card save-slot"><div class="row sp"><div><h2>${slot.name || 'Pozice ' + (i + 1)}</h2><div class="sub">${money(slot.state.money || 0)} · ${slot.state.ships.length} lodí · uloženo ${new Date(slot.updated || slot.created || Date.now()).toLocaleString('en-US')}</div></div><div class="btns"><button class="btn or sm" data-save-action="load" data-id="${slot.id}">Načíst</button><button class="btn ghost sm" data-save-action="delete" data-id="${slot.id}">Smazat</button></div></div></div>`).join('');
  } else {
    html += `<div class="card save-empty">Zatím nemáš žádnou uloženou hru. Vytvoř si pozici a tvůj postup se bude ukládat automaticky.</div>`;
  }
  html += `<div class="card save-new"><button class="btn or" data-save-action="new" ${slots.length >= MAX_SAVES ? 'disabled' : ''}>＋ Nová hra</button><p>${slots.length}/${MAX_SAVES} uložených pozic</p></div>`;
  $('#view').innerHTML = html;
}
function normalizeState() {
  if(Array.isArray(S.printers)){for(const pr of S.printers)if(pr&&pr.job&&ITEMS[pr.job.item])invAdd(pr.job.item,pr.job.qty);}
  delete S.printers; delete S.pspd;
  S.battles=Array.isArray(S.battles)?S.battles:[];
  S.favorites=Array.isArray(S.favorites)?S.favorites.filter(id=>ITEMS[id]):[];
  S.production=Array.isArray(S.production)?[...new Set(S.production.filter(id=>RECIPES[id]&&!MODULES[id]))]:[];
  S.usedCodes=Array.isArray(S.usedCodes)?S.usedCodes:[];
  const mig = o => { if (o && !o.items) { o.items = [{item: o.item, qty: o.qty}]; delete o.item; delete o.qty; } };
  S.orders.forEach(mig); S.ships.forEach(sh => {
    mig(sh.m); sh.role=sh.role||'cargo'; sh.modules=Object.assign({shield:null,cargo:null,weapon:null},sh.modules);
    sh.shieldHp=Number.isFinite(sh.shieldHp)?sh.shieldHp:0; sh.up=Object.assign({eng:0,cargo:0,armor:0,weap:0},sh.up);
    sh.appearance=Object.assign({color:'#ff5a00',lights:true,ornament:'none'},sh.appearance);
    if(!SHIP_PAINTS.some(x=>x[0]===sh.appearance.color))sh.appearance.color='#ff5a00';
    if(!['none','stripe','halo','antenna'].includes(sh.appearance.ornament))sh.appearance.ornament='none';
  });
  const motherShips=new Map();
  S.ships=S.ships.filter(sh=>{
    if(!isCapital(sh)) return true;
    const kept=motherShips.get(sh.mk);
    if(!kept){motherShips.set(sh.mk,sh);sh.role='cargo';return true;}
    for(const slot of ['shield','cargo','weapon']){
      const mod=sh.modules[slot]; if(!mod) continue;
      if(!kept.modules[slot]) kept.modules[slot]=mod; else invAdd(mod,1);
    }
    for(const k of Object.keys(kept.up)) kept.up[k]=Math.max(kept.up[k]||0,sh.up[k]||0);
    if(!kept.m&&sh.m) kept.m=sh.m; if(!kept.auto&&sh.auto) kept.auto=sh.auto;
    kept.hp=Math.max(kept.hp||0,sh.hp||0); kept.shieldHp=Math.max(kept.shieldHp||0,sh.shieldHp||0);
    return false;
  });
  for (const role of ['cargo','defense','mining']) if (!S.ships.some(sh=>sh.role===role||isCapital(sh))) S.ships.push(newShip(1,S.nid++,role));
  S.ships.forEach(sh=>{ sh.shieldHp=Math.min(sh.shieldHp,stats(sh).shieldMax); if(sh.shieldHp===0 && stats(sh).shieldMax>0) sh.shieldHp=stats(sh).shieldMax; });
  S.battles.forEach(b=>{for(const entry of b.ships||[]){const sh=S.ships.find(x=>x.id===entry.id);if(sh)sh.battleId=b.id;}});
  S.stats = Object.assign({delivered: 0, earned: 0, kills: 0, mined: 0,battles:0}, S.stats);
  S.level = Math.max(1, Math.min(MAX_PLAYER_LEVEL, Number(S.level) || 1)); S.xp = Math.max(0, Number(S.xp) || 0);
  S.tech = Object.assign({contracts: 0, fleetSpeed: 0, doubleOre: 0}, S.tech);
  S.ships.forEach(sh => { const a = sh.auto; if (a && (sh.role !== 'mining'&&!isCapital(sh) || !autoRock(a.ore))) sh.auto = null; else if (a) { a.t = Number.isFinite(a.t) ? a.t : Date.now(); a.carry = Number(a.carry) || 0; a.tripEnd = Number(a.tripEnd) || 0; } });
}
function startSave(slot) {
  hideMainMenu();
  activeSaveId = slot.id; S = slot.state; normalizeState();
  ui.screen = 'map'; ui.sel = null; ui.fleet = null;
  $('#nav').style.display = ''; $('#gearButton').hidden = false;
  tickShips(); tickAuto(); tickOrders(); render(); save();
}
function createSave() {
  const slots = readSaveSlots();
  if (slots.length >= MAX_SAVES) { toast('Můžeš mít nejvýše ' + MAX_SAVES + ' uložených her.', 'bad'); return; }
  const now = Date.now(), slot = {id: now.toString(36) + Math.random().toString(36).slice(2, 7), name: 'Pozice ' + (slots.length + 1), created: now, updated: now, state: newState()};
  slots.push(slot); writeSaveSlots(slots); startSave(slot);
}
function deleteSave(id) {
  if (!confirm('Opravdu smazat tuto uloženou pozici?')) return;
  writeSaveSlots(readSaveSlots().filter(x => x.id !== id)); showSaveSlots();
}

/* ---------------- pomocné herní funkce ---------------- */
function stats(s, role=s.role) {
  const b = shipConfig(s, role), u = s.up, mod=slot=>MODULES[s.modules?.[slot]]?.level||0, shield=mod('shield'), cargo=mod('cargo'), weapon=mod('weapon');
  return {mk: s.mk, name: b.n, capital:b.capital||null, appearance:s.appearance||{color:'#ff5a00',lights:true,ornament:'none'}, shieldMod:shield, cargoMod:cargo, spd: b.spd * (1 + .12 * u.eng) * (1 + .06 * (S?.tech?.fleetSpeed || 0)), fuel: b.fuel * (1 - .07 * u.eng),
    cap: Math.round(b.cap * (1 + .15 * u.cargo) * (1 + cargo*.18)), hullMax: Math.round(b.hull * (1 + .12 * u.armor)),
    shieldMax:shield*35, arm: b.arm + 2 * u.armor + shield*7, atk: b.atk * (1 + .15 * u.weap) * (1 + weapon*.13), mine: (1 + (b.mk - 1) * .4)*(1+weapon*.05), doubleOre: Math.min(.4, .08 * (S?.tech?.doubleOre || 0)), weaponMod: weapon};
}
// prodej lodí: 50 % ceny × stav trupu (60–100 %), polovina tokenů zpět
function shipSellValue(s) { const c = shipConfig(s), st = stats(s); return {money: Math.round(c.price * .5 * (.6 + .4 * Math.max(0, Math.min(1, s.hp / st.hullMax)))), tok: Math.floor(c.tok * .5)}; }
function shipSellBlock(s) {
  if (s.battleId) return 'Loď je na vojenské výpravě';
  if (s.m) return s.m.escortOf ? 'Loď doprovází konvoj – nelze prodat' : 'Loď je na cestě – nelze prodat';
  if (s.auto) return 'Loď těží sama – nejdřív ji zastav';
  if (S.ships.filter(x => x.role === s.role).length <= 1) return 'Nemůžeš prodat poslední loď této role';
  return '';
}
function shipConfig(s, role=s.role) { const universal=SHIPS.some(b=>b.mk===s.mk&&b.capital); return SHIPS.find(b=>b.mk===s.mk && b.role===(universal?role:(s.role||'cargo'))) || SHIPS.find(b=>b.mk===s.mk && b.role==='cargo') || SHIPS[0]; }
const isCapital = s => SHIPS.some(b=>b.mk===s.mk&&b.capital);
function mergeReadyShips(mk,role){return S.ships.filter(s=>s.mk===mk&&s.role===role&&!isCapital(s)&&!s.m&&!s.auto&&!s.battleId).sort((a,b)=>a.id-b.id);}
function mergePrompt(mk,role){
  if(mk<1||mk>=15||!['cargo','defense','mining'].includes(role))return;
  const ready=mergeReadyShips(mk,role);if(ready.length<3)return toast('Na sloučení potřebuješ tři stejné lodě v hangáru.','bad');
  const from=shipConfig({mk,role}),to=shipConfig({mk:mk+1,role});
  openModal(`<div class="row sp"><div><h1>Mergeship</h1><div class="sub">POTVRĎ SLOUČENÍ</div></div><button class="btn sm ghost" data-act="close">✕</button></div><div class="card merge-preview"><div class="merge-ship">${shipIc({mk,role},1)}<b>3 × Mk${mk} ${from.roleName}</b></div><div class="merge-arrow">↓</div><div class="merge-ship"><span class="ic art ship">${SPACECO_ART.shipArt(mk+1,SPACECO_THEME.accent,role)}</span><b>1 × Mk${mk+1} ${to.roleName}</b></div></div><div class="sub merge-note">Nejlepší vylepšení a moduly zůstanou na nové lodi. Ostatní moduly se vrátí do skladu. Poškození lodí se přenese jako průměr.</div><button class="btn or merge-confirm" data-act="mergeConfirm" data-mk="${mk}" data-role="${role}">Sloučit 3 lodě</button>`);
}
function mergeShips(mk,role){
  const ready=mergeReadyShips(mk,role);if(mk<1||mk>=15||ready.length<3)return toast('Na sloučení potřebuješ tři stejné lodě v hangáru.','bad');
  const consumed=ready.slice(0,3),target=consumed[0],slotNames=shipConfig(target).slots,modules={shield:null,cargo:null,weapon:null};
  for(const slot of slotNames){const installed=consumed.map(s=>s.modules?.[slot]).filter(Boolean);modules[slot]=installed.sort((a,b)=>(MODULES[b]?.level||0)-(MODULES[a]?.level||0))[0]||null;}
  const keepCounts=new Map();for(const id of Object.values(modules))if(id)keepCounts.set(id,(keepCounts.get(id)||0)+1);
  for(const s of consumed)for(const id of Object.values(s.modules||{}))if(id){const left=keepCounts.get(id)||0;if(left)keepCounts.set(id,left-1);else invAdd(id,1);}
  const hullRatio=consumed.reduce((n,s)=>n+clamp(s.hp/Math.max(1,stats(s).hullMax),0,1),0)/3;
  const shieldRatio=consumed.reduce((n,s)=>{const max=stats(s).shieldMax;return n+(max?clamp((s.shieldHp||0)/max,0,1):1);},0)/3;
  target.mk=mk+1;target.modules=modules;target.up=Object.assign({},target.up);
  for(const key of Object.keys(target.up))target.up[key]=Math.max(...consumed.map(s=>s.up?.[key]||0));
  const next=stats(target);target.hp=Math.round(next.hullMax*hullRatio);target.shieldHp=Math.round(next.shieldMax*shieldRatio);
  const used=new Set(consumed.map(s=>s.id));S.ships=S.ships.filter(s=>!used.has(s.id));S.ships.push(target);
  ui.fleet=target.id;save();sfx('upgrade');closeModal();render();toast(`Sloučeno: 3 lodě Mk${mk} → 1 loď Mk${mk+1}`,'ok');
}
const contractReward = o => Math.round(o.reward * (1 + .10 * (S?.tech?.contracts || 0)));
const shipName = s => isCapital(s) ? `${shipConfig(s).n.toUpperCase()} #${s.id}` : `Mk${s.mk} ${shipConfig(s).n.toUpperCase()} #${s.id}`;
const inv = id => S.inv[id] || 0;
function invAdd(id, n) { S.inv[id] = inv(id) + n; if (S.inv[id] <= 0) delete S.inv[id]; }
function hasAll(need, mul = 1) { return Object.keys(need).every(k => inv(k) >= need[k] * mul); }
function takeAll(need, mul = 1) { for (const k in need) invAdd(k, -need[k] * mul); }
const weightOf = (id, n) => ITEMS[id].w * n;
const itemsWeight = its => its.reduce((a, x) => a + weightOf(x.item, x.qty), 0);
const itemsHave = its => its.every(x => inv(x.item) >= x.qty);
const itemsText = its => its.map(x => `${x.qty}× ${ITEMS[x.item].n}`).join(', ');
function log(t) { S.log.unshift({t: Date.now(), x: t}); if (S.log.length > 30) S.log.length = 30; }
const CHEST_RARITIES=[
  {id:'chest_common',name:'Common',money:[350,1000],tokens:[0,0],tokenChance:0,items:1,itemQty:[3,7],itemR:[1,3],shipChance:0,shipMk:[1,2]},
  {id:'chest_uncommon',name:'Uncommon',money:[1000,3000],tokens:[1,2],tokenChance:.18,items:1,itemQty:[3,7],itemR:[1,4],shipChance:.02,shipMk:[1,3]},
  {id:'chest_rare',name:'Rare',money:[3000,9000],tokens:[1,4],tokenChance:.55,items:2,itemQty:[2,6],itemR:[2,5],shipChance:.08,shipMk:[2,4]},
  {id:'chest_superrare',name:'Super Rare',money:[9000,26000],tokens:[2,7],tokenChance:.8,items:2,itemQty:[2,5],itemR:[3,6],shipChance:.18,shipMk:[3,6]},
  {id:'chest_epic',name:'Epic',money:[26000,75000],tokens:[5,16],tokenChance:1,items:3,itemQty:[1,5],itemR:[4,7],shipChance:.34,shipMk:[5,8]},
  {id:'chest_mythic',name:'Mythic',money:[75000,220000],tokens:[15,40],tokenChance:1,items:3,itemQty:[1,4],itemR:[5,8],shipChance:.62,shipMk:[8,12]},
  {id:'chest_legendary',name:'Legendary',money:[220000,650000],tokens:[40,100],tokenChance:1,items:4,itemQty:[1,3],itemR:[6,9],shipChance:.9,shipMk:[12,15]}
];
function rollChest(source,rank=0,chance=.15){
  if(Math.random()>=chance)return null;rank=clamp(Math.floor(rank),0,7);
  const weights=[Math.max(8,48-rank*6),Math.max(8,24-rank*2),14+rank*2,7+rank*1.5,3+rank,1+rank*.5,.2+rank*.2],total=weights.reduce((a,b)=>a+b,0);let r=Math.random()*total,index=0;
  for(;index<weights.length-1;index++){r-=weights[index];if(r<0)break;}
  const chest=CHEST_RARITIES[index];invAdd(chest.id,1);log(`Získána bedna <b>${chest.name}</b> · ${source}.`);toast(`Získána bedna ${chest.name}!`,'ok');return chest.id;
}
function openChest(id,amount=1){
  const chest=CHEST_RARITIES.find(x=>x.id===id),count=amount==='all'?inv(id):Math.max(1,Math.floor(+amount||1));if(!chest||inv(id)<count)return toast('Nemáš tolik beden.','bad');
  invAdd(id,-count);let cash=0,tokens=0;const itemTotals={},shipGroups=new Map();
  const pool=Object.keys(ITEMS).filter(k=>ITEMS[k].t!=='bedna'&&ITEMS[k].v>0&&ITEMS[k].r>=chest.itemR[0]&&ITEMS[k].r<=chest.itemR[1]),fallback=Object.keys(ITEMS).filter(k=>ITEMS[k].t!=='bedna'&&ITEMS[k].v>0);
  for(let opened=0;opened<count;opened++){
    cash+=ri(...chest.money);if(Math.random()<chest.tokenChance)tokens+=ri(...chest.tokens);
    for(let i=0;i<chest.items;i++){const item=pick(pool.length?pool:fallback),qty=ri(...chest.itemQty);invAdd(item,qty);itemTotals[item]=(itemTotals[item]||0)+qty;}
    if(Math.random()<chest.shipChance){const mk=ri(...chest.shipMk),role=pick(['cargo','defense','mining']),ship=newShip(mk,S.nid++,role),key=`${mk}:${role}`;S.ships.push(ship);const group=shipGroups.get(key)||{mk,role,count:0,ship};group.count++;shipGroups.set(key,group);}
  }
  S.money+=cash;S.tokens+=tokens;addXP(count*(15 + chest.itemR[1]*5), 'bedna');
  const rows=[`<div class="chest-reward-row"><span class="chest-cash">$</span><b>+${money(cash)}</b></div>`,...(tokens?[`<div class="chest-reward-row"><span class="chest-token">◈</span><b>+${tokens} tokenů</b></div>`]:[]),...Object.entries(itemTotals).map(([item,qty])=>`<div class="chest-reward-row">${icon(item,true)}<b>+${qty}× ${ITEMS[item].n}</b></div>`),...[...shipGroups.values()].map(g=>`<div class="chest-reward-row">${shipIc(g.ship,true)}<b>${g.count}× ${shipName(g.ship).replace(/ #\d+$/,'')}</b></div>`)].join('');
  log(`Otevřeno ${count}× bedna <b>${chest.name}</b>: +${money(cash)}${tokens?`, +${tokens} tokenů`:''}${shipGroups.size?`, získáno ${[...shipGroups.values()].reduce((n,g)=>n+g.count,0)} lodí`:''}.`);
  save();sfx('complete');render();
  openModal(`<div class="row sp"><div><h1>${count}× Bedna ${chest.name}</h1><div class="sub">OBSAH ODHALEN</div></div><button class="btn sm ghost" data-act="close">✕</button></div><div class="chest-rewards">${rows}</div><button class="btn or chest-close" data-act="close">Pokračovat</button>`);
}

const travelMs = (p, st) => p.r * 18 / st.spd * 1000;
const fuelCost = (p, st) => Math.round(p.r * 2 * 14 * st.fuel);
const pEnc = p => Math.min(.8, p.d * .14);
const orderEncChance = o => o.hazardous ? .9 : pEnc(PLANETS[o.p]);
function enemyFor(d) {
  const tier = clamp(d - 1 + (Math.random() < .35 ? 1 : 0), 0, 4), e = ENEMIES[tier], k = rnd(.85, 1.2);
  return {tier, n: e.n, hp: e.hp * k, atk: e.atk * k, bounty: Math.round(e.bounty * k)};
}
function contractEnemyFor(d) {
  const e=enemyFor(d); return {...e,n:'Pirát kontraktových tras',hp:e.hp*2.4,atk:e.atk*1.7,bounty:Math.round(e.bounty*1.8)};
}
function simCombat(st, hp, en, shieldHp=0) {
  let e = en.hp, h = hp, sh=shieldHp, r = 0;
  while (e > 0 && h > 0 && r < 80) {
    e -= st.atk * rnd(.85, 1.15); if (e <= 0) break;
    let hit=Math.max(1, en.atk * rnd(.85, 1.15) - st.arm * .6); const absorbed=Math.min(sh,hit); sh-=absorbed; hit-=absorbed; h-=hit; r++;
  }
  return {win: e <= 0, hpLeft: Math.max(0, h),shieldLeft:Math.max(0,sh)};
}
function winChance(st, hp, d, shield=0, enemyFactory=enemyFor) {
  /* stejné vstupy = stejný výsledek: pevný seed + hodně simulací, aby šance neskákala */
  let w = 0; const n = 600, orig = Math.random; let seed = 123456789;
  Math.random = () => { seed ^= seed << 13; seed >>>= 0; seed ^= seed >>> 17; seed ^= seed << 5; seed >>>= 0; return seed / 4294967296; };
  try { for (let i = 0; i < n; i++) if (simCombat(st, hp, enemyFactory(d),shield).win) w++; }
  finally { Math.random = orig; }
  return w / n;
}
const BATTLE_TARGETS=[
  {id:'scouts',n:'Pirátská průzkumná letka',d:'Slabě chráněné lodě, vhodné na první výpravu.',dist:2.1,angle:28,hp:210,atk:28,arm:3,reward:1800,capture:.82,ships:[{mk:2,role:'defense',qty:2},{mk:1,role:'cargo',qty:1}]},
  {id:'corsairs',n:'Korsárský konvoj',d:'Ozbrojený doprovod a několik nákladních lodí.',dist:3.9,angle:91,hp:850,atk:92,arm:14,reward:9500,capture:.64,ships:[{mk:4,role:'defense',qty:2},{mk:3,role:'mining',qty:1},{mk:3,role:'cargo',qty:2}]},
  {id:'smugglers',n:'Pašerácká flotila',d:'Rychlé lodě a silnější obrana než u běžných pirátů.',dist:5.7,angle:153,hp:1500,atk:142,arm:22,reward:18500,capture:.57,ships:[{mk:6,role:'defense',qty:2},{mk:5,role:'mining',qty:2},{mk:4,role:'cargo',qty:1}]},
  {id:'armada',n:'Pirátská armáda',d:'Velká flotila s těžkým pancířem. Připrav hodně munice.',dist:7.5,angle:214,hp:3100,atk:260,arm:38,reward:36000,capture:.46,ships:[{mk:8,role:'defense',qty:2},{mk:6,role:'mining',qty:2},{mk:6,role:'cargo',qty:2}]},
  {id:'crimson',n:'Rudá eskadra',d:'Elitní stíhači, rychlá palba a mnoho kořisti.',dist:9.4,angle:278,hp:4700,atk:350,arm:55,reward:64000,capture:.38,ships:[{mk:10,role:'defense',qty:3},{mk:8,role:'mining',qty:2},{mk:7,role:'cargo',qty:2}]},
  {id:'dreadnought',n:'Vlajková loď Dreadnought',d:'Nejtěžší cíl v sektoru. Počítej s dlouhou cestou i bojem.',dist:11.5,angle:337,hp:7200,atk:520,arm:82,reward:115000,capture:.3,ships:[{mk:12,role:'defense',qty:2},{mk:11,role:'mining',qty:2},{mk:10,role:'cargo',qty:3}]}
];
function battleRole(s){return isCapital(s)?(ui.battleRoles[s.id]||'defense'):s.role;}
function battleAvailable(s){return !s.m&&!s.auto&&!s.battleId&&s.hp>1;}
function selectedBattleFleet(){return S.ships.filter(s=>ui.battleShips.includes(s.id)&&battleAvailable(s)).map(s=>({s,role:battleRole(s),st:stats(s,battleRole(s))}));}
function startBattle(){
  const enemy=BATTLE_TARGETS.find(e=>e.id===ui.battleTarget);if(!enemy)return;
  const fleet=selectedBattleFleet(),ammoCannon=ui.battleAmmoCannon,ammoDrill=ui.battleAmmoDrill;
  if(!fleet.length)return toast('Vyber nejdřív alespoň jednu dostupnou loď.','bad');
  if(ammoCannon>inv('ammo_cannon')||ammoDrill>inv('ammo_drill'))return toast('Nemáš tolik munice ve skladu.','bad');
  const carriers=fleet.filter(x=>x.role==='cargo'),fighters=fleet.filter(x=>x.role==='defense'||x.role==='mining');
  const capacity=carriers.reduce((n,x)=>n+x.st.cap,0),load=ammoCannon*ITEMS.ammo_cannon.w+ammoDrill*ITEMS.ammo_drill.w;
  if(load>capacity)return toast(`Nákladní lodě uvezou jen ${short(capacity)} kg munice.`,'bad');
  if(!fighters.some(x=>x.role==='defense'&&ammoCannon>0||x.role==='mining'&&ammoDrill>0))return toast('Vybrané bojové lodě potřebují odpovídající munici.','bad');
  invAdd('ammo_cannon',-ammoCannon);invAdd('ammo_drill',-ammoDrill);
  const speed=fleet.reduce((n,x)=>n+x.st.spd,0)/fleet.length,travel=clamp(enemy.dist*6000/Math.max(.5,speed),25000,110000),combat=clamp(enemy.hp/32*1000,18000,70000),now=Date.now();
  const id='battle-'+now.toString(36)+'-'+Math.random().toString(36).slice(2,6);
  const battle={id,target:enemy.id,phase:'outbound',t0:now,arrival:now+travel,combatEnd:now+travel+combat,returnEnd:now+travel*2+combat,travel,
    ships:fleet.map(x=>({id:x.s.id,role:x.role})),ammoCannon,ammoDrill};
  S.battles.push(battle);for(const x of fleet)x.s.battleId=id;
  ui.battleAmmoCannon=0;ui.battleAmmoDrill=0;ui.battleShips=[];
  log(`Vojenská výprava vyrazila proti <b>${enemy.n}</b> se ${fleet.length} loděmi.`);
  save();sfx('dispatch');render();toast(`Flotila letí k cíli · cesta ${mmss(travel)}`,'ok');
}

function resolveBattle(battle,now=Date.now()){
  const enemy=BATTLE_TARGETS.find(x=>x.id===battle.target);if(!enemy)return;
  const fleet=(battle.ships||[]).map(entry=>{const s=S.ships.find(x=>x.id===entry.id);return s?{s,role:entry.role,st:stats(s,entry.role),hp:s.hp,shield:s.shieldHp||0}:null;}).filter(Boolean);
  let eHp=enemy.hp,rounds=0,c=battle.ammoCannon,d=battle.ammoDrill;
  while(eHp>0&&rounds<200&&fleet.some(x=>x.role==='defense'&&c>0||x.role==='mining'&&d>0)){
    rounds++;
    for(const x of fleet){if(eHp<=0)break;
      if(x.role==='defense'&&c>0){c--;eHp-=Math.max(2,x.st.atk*1.35*rnd(.86,1.14)-enemy.arm*.28);}
      else if(x.role==='mining'&&d>0){d--;eHp-=Math.max(2,(x.st.mine*2.7+x.st.atk*.48)*rnd(.84,1.16)-enemy.arm*.2);}
    }
    if(eHp>0){const share=enemy.atk*rnd(.84,1.16)/Math.max(1,fleet.length);
      for(const x of fleet){let hit=Math.max(1,share-x.st.arm*.32),blocked=Math.min(x.shield,hit);x.shield-=blocked;hit-=blocked;x.hp=Math.max(1,x.hp-hit);}}
  }
  const won=eHp<=0,captured=[],escaped=[];
  for(const x of fleet){x.s.hp=Math.max(1,Math.floor(x.hp));x.s.shieldHp=Math.max(0,Math.floor(x.shield));}
  if(won){S.stats.kills++;S.money+=enemy.reward;addXP(100 + BATTLE_TARGETS.indexOf(enemy)*45, 'bitva');
    for(const group of enemy.ships)for(let i=0;i<group.qty;i++){
      if(Math.random()<enemy.capture){const s=newShip(group.mk,S.nid++,group.role),st=stats(s);s.hp=Math.max(1,Math.floor(st.hullMax*rnd(.12,.38)));s.shieldHp=0;s.battleId=battle.id;S.ships.push(s);battle.ships.push({id:s.id,role:group.role});captured.push(shipName(s));}
      else escaped.push(shipConfig({mk:group.mk,role:group.role}).n);
    }
    battle.chest=rollChest('vítězství v bitvě',BATTLE_TARGETS.indexOf(enemy)+1,.3+BATTLE_TARGETS.indexOf(enemy)*.075)||null;
    sfx('combatWin');log(`Vítězství nad <b>${enemy.n}</b>: +${money(enemy.reward)}, ukořistěno ${captured.length} lodí.`);
  }else{addXP(25 + BATTLE_TARGETS.indexOf(enemy)*12, 'prohra v bitvě');sfx('combatFail');log(`Výprava proti <b>${enemy.n}</b> prohrála; flotila ustupuje s poškozenými trupy.`);}
  battle.phase='returning';battle.returnStarted=now;battle.returnEnd=now+battle.travel;
  battle.result={won,rounds,usedCannon:battle.ammoCannon-c,usedDrill:battle.ammoDrill-d,remainingCannon:c,remainingDrill:d,captured,escaped,reward:won?enemy.reward:0};
}
function tickBattles(now=Date.now()){
  if(!Array.isArray(S.battles)||!S.battles.length)return false;let changed=false;
  for(const b of [...S.battles]){
    if(b.phase==='outbound'&&now>=b.arrival){b.phase='combat';changed=true;log(`Výprava dorazila k ${BATTLE_TARGETS.find(x=>x.id===b.target)?.n||'nepřátelskému bodu'}; probíhá bitva.`);sfx('combatStart');}
    if(b.phase==='combat'&&now>=b.combatEnd){resolveBattle(b,now);changed=true;}
    if(b.phase==='returning'&&now>=b.returnEnd){
      invAdd('ammo_cannon',b.result?.remainingCannon||0);invAdd('ammo_drill',b.result?.remainingDrill||0);
      for(const entry of b.ships||[]){const s=S.ships.find(x=>x.id===entry.id);if(s&&s.battleId===b.id)delete s.battleId;}
      const enemy=BATTLE_TARGETS.find(x=>x.id===b.target);S.stats.battles=(S.stats.battles||0)+1;
      log(`Výprava se vrátila z <b>${enemy?.n||'bitvy'}</b>; munice doplněna do skladu.`);toast(`Flotila se vrátila${b.result?.won?' s vítězstvím':''}.`,'ok');
      S.battles=S.battles.filter(x=>x.id!==b.id);changed=true;
    }
  }
  return changed;
}

/* trh */
function noise(id, slot) {
  let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) | 0;
  h = Math.imul(h ^ slot, 2654435761); h ^= h >>> 15; h = Math.imul(h, 2246822519); h ^= h >>> 13;
  return ((h >>> 0) % 1000) / 1000;
}
function mktMul(id) {
  const T = 90000, t = Date.now() / T, s = Math.floor(t), f = t - s;
  const a = noise(id, s), b = noise(id, s + 1), x = a + (b - a) * (f * f * (3 - 2 * f));
  return .8 + .4 * x;
}
const buyPrice = id => Math.max(1, Math.round(ITEMS[id].v * mktMul(id) * 1.2));
const sellPrice = id => Math.max(1, Math.round(ITEMS[id].v * mktMul(id) * .6));


/* upgrady */
const upMats = (kind, lvl) => Object.assign({}, UPG[kind].mats[lvl - 1], lvl === 5 ? {qcore: 1} : {});
const upMoney = (s, lvl) => Math.round(300 * lvl * lvl * (1 + s.mk * .6));

/* zakázky */
function genHazardContract() {
  const p=pick(PLANETS.filter(x=>x.d===5));
  const packs=[
    [{item:'iron',qty:100},{item:'gold',qty:50}],
    [{item:'titanium',qty:80},{item:'battery',qty:45}],
    [{item:'obsidian',qty:70},{item:'cable',qty:100}]
  ];
  const items=pick(packs).map(x=>({...x}));
  const value=items.reduce((sum,x)=>sum+x.qty*ITEMS[x.item].v,0);
  return {id:S.nid++,p:p.id,items,reward:Math.round(value*(2.5+rnd(0,.7))/5)*5,tok:ri(2,5),
    exp:Date.now()+rnd(45,75)*60000,hazardous:true,client:pick(['Vzdálené těžařské konsorcium','Nouzová kolonie','Kapitán Rhea','Svaz pohraničních stanic'])};
}
function genOrder(easy, forceItem=null) {
  if(!easy&&!forceItem&&Math.random()<.12)return genHazardContract();
  let p, lines = [];
  if (easy) { p = PLANETS[0]; lines = [{item: pick(['iron', 'stone']), qty: ri(12, 24)}]; }
  else {
    const w = PLANETS.map(x => 1 / (1 + x.r * .18)), tot = w.reduce((a, b) => a + b, 0);
    let r = Math.random() * tot, i = 0; while ((r -= w[i]) > 0 && i < w.length - 1) i++;
    p = PLANETS[i];
    const focused = forceItem&&RECIPES[forceItem]&&!MODULES[forceItem]?[forceItem]:[...new Set((S.production||[]).filter(id=>RECIPES[id]&&!MODULES[id]))];
    const countRoll=Math.random(), count=Math.min(3,1+(countRoll<.5?0:countRoll<.82?1:2));
    const useFocus=focused.length>0&&(!!forceItem||Math.random()<.72);
    const chooseQty=(id,multiple)=>{const q=QTY[id]||[1,Math.max(2,Math.floor(12/(ITEMS[id]?.r||1)))];let qty=ri(q[0],q[1]);if(multiple)qty=Math.max(q[0],Math.round(qty*.65));return qty;};
    let pool=p.wants.filter(id=>ITEMS[id]&&!MODULES[id]&&itemLevel(id)<=S.level);
    if(useFocus){const it=pick(focused);lines.push({item:it,qty:chooseQty(it,count>1)});pool=pool.filter(id=>id!==it&&!focused.includes(id));}
    else {
      const otherPool=Object.keys(QTY).filter(id=>ITEMS[id]&&!MODULES[id]&&!focused.includes(id)&&itemLevel(id)<=S.level);
      if(otherPool.length){const it=pick(otherPool);lines.push({item:it,qty:chooseQty(it,count>1)});pool=pool.filter(id=>id!==it&&!focused.includes(id));}
    }
    while(lines.length<count&&pool.length){const i=Math.floor(Math.random()*pool.length),it=pool.splice(i,1)[0];lines.push({item:it,qty:chooseQty(it,count>1)});}
    while(lines.length<count){const otherPool=Object.keys(QTY).filter(id=>ITEMS[id]&&!MODULES[id]&&!focused.includes(id)&&!lines.some(x=>x.item===id)&&itemLevel(id)<=S.level);if(!otherPool.length)break;const it=pick(otherPool);lines.push({item:it,qty:chooseQty(it,count>1)});}
  }
  const mult = 1.4 + rnd(0, .55) + p.d * .07 + (lines.length - 1) * .06;
  const reward = Math.round(lines.reduce((a, l) => a + l.qty * ITEMS[l.item].v, 0) * mult / 5) * 5;
  let tok = 0;
  if (p.d >= 3 && Math.random() < .3) tok = 1;
  if (p.d >= 4 && Math.random() < .2) tok = 2;
  if (Math.random() < .04) tok = Math.max(tok, 1);
  return {id: S.nid++, p: p.id, items: lines, reward, tok, exp: Date.now() + rnd(7, 16) * 60000, hazardous:false};
}
function tickOrders() {
  const now = Date.now(); let ch = false;
  const n0 = S.orders.length;
  S.orders = S.orders.filter(o => o.exp > now);
  if (S.orders.length !== n0) ch = true;
  while (S.orders.length < 20) { S.orders.push(genOrder(S.stats.delivered === 0 && S.orders.length < 2)); ch = true; }
  return ch;
}

/* mise */
function deliveryChance(o, s, escorts) {
  const p = PLANETS[o.p], st = stats(s, 'cargo'), encounter = orderEncChance(o), factory = o.hazardous ? contractEnemyFor : enemyFor;
  if (encounter <= 0) return 1;
  const power = escorts.reduce((a, x) => a + stats(x, 'defense').atk * .75, 0), arm = escorts.reduce((a, x) => a + stats(x, 'defense').arm * .35, 0);
  return 1 - encounter * (1 - winChance({...st, atk: st.atk + power, arm: st.arm + arm}, s.hp + escorts.reduce((a, x) => a + x.hp, 0), p.d, (s.shieldHp || 0) + escorts.reduce((a, x) => a + (x.shieldHp || 0), 0), factory));
}
const chanceCls = c => c > .85 ? 'ok' : c > .55 ? 'or' : 'bad';
function refreshChances() {
  const list = document.querySelector('#modal .escort-list'); if (!list) return;
  const o = S.orders.find(x => x.id === +list.dataset.o); if (!o) return;
  const ids = $$('#modal [data-escort]:checked').map(x => +x.value);
  document.querySelectorAll('#modal [data-chance]').forEach(el => {
    const s = S.ships.find(x => x.id === +el.dataset.chance); if (!s) return;
    const esc = ids.map(id => S.ships.find(x => x.id === id)).filter(x => x && x.id !== s.id);
    const c = deliveryChance(o, s, esc);
    el.className = chanceCls(c); el.textContent = 'DORUČENÍ ' + Math.round(c * 100) + ' %';
  });
}
function dispatch(oid, sid, escortIds=[]) {
  const o = S.orders.find(x => x.id === oid), s = S.ships.find(x => x.id === sid);
  if (!o || !s || s.m || s.battleId || (s.role!=='cargo'&&!isCapital(s))) return;
  const escorts=escortIds.map(id=>S.ships.find(x=>x.id===id)).filter(x=>x&&x.id!==s.id&&(x.role==='defense'||isCapital(x))&&!x.m&&!x.battleId);
  const p = PLANETS[o.p], st = stats(s,'cargo');
  const miss = o.items.find(x => inv(x.item) < x.qty);
  if (miss) return toast('Nemáš dost: ' + ITEMS[miss.item].n, 'bad');
  if (itemsWeight(o.items) > st.cap) return toast('Loď to neunese', 'bad');
  if (s.hp < st.hullMax * .3) return toast('Loď je příliš poškozená – oprav ji', 'bad');
  const fuel = fuelCost(p, st);
  if (S.money < fuel) return toast('Nemáš na palivo ' + money(fuel), 'bad');
  sfx('dispatch'); S.money -= fuel; o.items.forEach(x => invAdd(x.item, -x.qty));
  const t = travelMs(p, st), now = Date.now();
  s.m = {p: o.p, role:'cargo', items: o.items, reward: contractReward(o), tok: o.tok, t0: now, tOut: now + t, tBack: now + t * 2, fuel, escortIds:escorts.map(x=>x.id),
    encOut: Math.random() < (o.hazardous ? 0.9 : pEnc(p)) ? (o.hazardous?contractEnemyFor(p.d):enemyFor(p.d)) : null,
    encBack: Math.random() < (o.hazardous ? 0.9 : pEnc(p)) ? (o.hazardous?contractEnemyFor(p.d):enemyFor(p.d)) : null, hazardous:!!o.hazardous, outDone: false};
  escorts.forEach(x=>{x.m={escortOf:s.id,role:'defense'};});
  S.orders = S.orders.filter(x => x.id !== oid);
  log(`<b>${shipName(s)}</b> vyrazila k ${p.n} (${itemsText(o.items)})${escorts.length?' s '+escorts.length+' obrannou lodí/loďmi':''}`);
  closeModal(); toast('Loď vyslána k ' + p.n+(escorts.length?' s doprovodem':''), 'ok'); render();
}
function convoyCombat(cargo,m,st,enemy) {
  const escorts=(m.escortIds||[]).map(id=>S.ships.find(x=>x.id===id)).filter(Boolean);
  const es=escorts.map(x=>stats(x,'defense'));
  const total={atk:st.atk+es.reduce((a,x)=>a+x.atk*.75,0),arm:st.arm+es.reduce((a,x)=>a+x.arm*.35,0)};
  let hp=cargo.hp+escorts.reduce((a,x)=>a+x.hp,0), shield=(cargo.shieldHp||0)+escorts.reduce((a,x)=>a+(x.shieldHp||0),0);
  const r=simCombat(total,hp,enemy,shield), maxHp=st.hullMax+escorts.reduce((a,x,i)=>a+es[i].hullMax,0), maxShield=st.shieldMax+escorts.reduce((a,x,i)=>a+es[i].shieldMax,0);
  const hullLeft=Math.max(0,r.hpLeft), shieldLeft=Math.max(0,r.shieldLeft);
  // Damage first depletes escort ships, leaving the cargo ship protected.
  let left=hullLeft;
  for(let i=escorts.length-1;i>=0;i--){const x=escorts[i],cap=es[i].hullMax;x.hp=Math.min(cap,left);left-=x.hp;}
  cargo.hp=Math.min(st.hullMax,left);
  let sh=shieldLeft; for(let i=escorts.length-1;i>=0;i--){const x=escorts[i],cap=es[i].shieldMax;x.shieldHp=Math.min(cap,sh);sh-=x.shieldHp;}
  cargo.shieldHp=Math.min(st.shieldMax,sh);
  return {...r,hpLeft:cargo.hp,shieldLeft:cargo.shieldHp,crewDown:hullLeft<maxHp*.3};
}
function tickShips() {
  const now = Date.now(); let ch = false;
  for (const s of S.ships) {
    const m = s.m; if (!m || m.escortOf) continue; const st = stats(s,m.role||s.role), p = PLANETS[m.p];
    if (!m.outDone && now >= m.tOut) {
      m.outDone = true; ch = true; let lost = false;
      if (m.encOut) {
        const r = convoyCombat(s,m,st,m.encOut);
        if (r.win) { sfx('combatWin'); s.hp = Math.max(1, Math.round(r.hpLeft)); S.money += m.encOut.bounty; S.stats.kills++;
          rollChest('souboj na trase',m.encOut.tier||0,.08+(m.encOut.tier||0)*.025);log(`<b>${shipName(s)}</b> porazila: ${m.encOut.n} (+${money(m.encOut.bounty)})`); toast(`Souboj vyhrán: ${m.encOut.n} +${money(m.encOut.bounty)}`, 'ok'); }
        else { sfx('combatFail'); s.hp = Math.max(1, Math.ceil(st.hullMax * .1)); lost = true;
          log(`<b>${shipName(s)}</b> prohrála souboj (${m.encOut.n}) – náklad ztracen`); toast(`${shipName(s)}: napadena! Náklad ztracen`, 'bad'); }
      }
      if (!lost) {
        sfx('delivery');
        S.money += m.reward; S.tokens += m.tok; S.stats.delivered++; S.stats.earned += m.reward; addXP(35 + Math.round(m.reward/250), 'zakázka');
        rollChest(m.hazardous?'nebezpečný kontrakt':'zakázka',Math.min(7,PLANETS[m.p].d+(m.hazardous?2:0)),m.hazardous ? .32 : .16);
        log(`<b>${p.n}</b>: doručeno ${itemsText(m.items)} → +${money(m.reward)}${m.tok ? ' +' + m.tok + '◈' : ''}`);
        toast(`${p.n}: +${money(m.reward)}${m.tok ? ' +' + m.tok + ' ◈' : ''}`, 'ok');
      }
    }
    if (m.outDone && now >= m.tBack) {
      ch = true;
      if (m.encBack) {
        const r = convoyCombat(s,m,st,m.encBack);
        if (r.win) { s.hp = Math.max(1, Math.round(r.hpLeft)); S.money += m.encBack.bounty; S.stats.kills++;rollChest('souboj na zpáteční cestě',m.encBack.tier||0,.08+(m.encBack.tier||0)*.025);
          log(`<b>${shipName(s)}</b> cestou zpět porazila: ${m.encBack.n} (+${money(m.encBack.bounty)})`); }
        else { s.hp = Math.max(1, Math.ceil(st.hullMax * .1)); log(`<b>${shipName(s)}</b> byla cestou zpět těžce poškozena`); }
      }
      s.shieldHp=stats(s,m.role||s.role).shieldMax;
      for(const id of m.escortIds||[]){const e=S.ships.find(x=>x.id===id);if(e){e.m=null;e.shieldHp=stats(e).shieldMax;}}
      s.m = null; sfx('return'); toast(shipName(s) + ' je zpět v hangáru');
    }
  }
  return ch;
}
/* automatická těžba těžebních lodí */
const AUTO_EFF = .08, AUTO_OFFLINE_MAX = 12 * 3600 * 1000; // výkon oproti ručnímu laseru; max. započtený čas offline
const autoRock = id => ROCKS.find(r => r.id === id);
const autoRate = (st, id) => { const r = autoRock(id); return 60 * 22 * st.mine * r.k / (3 * r.hard) * AUTO_EFF * (1 + (st.doubleOre || 0)); }; // ks / min
const autoTripMs = st => 15000 / st.spd;
const autoCapUnits = (st, id) => Math.max(1, Math.floor(st.cap / ITEMS[id].w));
function updateAuto(s, now) {
  const a = s.auto; if (!a) return 0;
  const st = stats(s,'mining'), rate = autoRate(st, a.ore) / 60000, capU = autoCapUnits(st, a.ore), trip = autoTripMs(st);
  let t = Math.max(a.t, now - AUTO_OFFLINE_MAX), got = 0, guard = 0;
  while (t < now && guard++ < 4000) {
    if (a.tripEnd) { if (now >= a.tripEnd) { t = Math.max(t, a.tripEnd); a.tripEnd = 0; } else break; }
    else {
      const tFill = (capU - a.carry) / rate;
      if (t + tFill <= now) { t += tFill; invAdd(a.ore, capU); S.stats.mined += capU; got += capU; addXP(Math.max(1, Math.floor(capU / 8)), 'automatická těžba'); a.carry = 0; a.tripEnd = t + trip; }
      else { a.carry += rate * (now - t); t = now; }
    }
  }
  a.t = now; a.total = (a.total || 0) + got;
  return got;
}
function tickAuto() {
  const now = Date.now(); let ch = false;
  for (const s of S.ships) if (s.auto) {
    const n = updateAuto(s, now);
    if (n > 0) { ch = true; const nm = ITEMS[s.auto.ore].n; log(`<b>${shipName(s)}</b> vyložila ${n}× ${nm}`); toast(`${shipName(s)}: vyloženo ${n}× ${nm}`, 'ok'); sfx('collect'); }
  }
  return ch;
}
/* ---------------- UI základy ---------------- */
const icon = (id, sm) => { const it = ITEMS[id]; return `<div class="ic art${sm ? ' sm' : ''}" style="color:${it.c};border-color:${it.c}" title="${it.n}">${SPACECO_ART.itemArt(id, it)}</div>`; };
const shipIc = (s, sm) => `<span class="ic art ship${sm ? ' sm' : ''}" style="color:${s.appearance?.color || '#ff5a00'}">${SPACECO_ART.shipArt(s.mk, s.appearance?.color || SPACECO_THEME.accent, s.role)}</span>`;
const dng = d => `<span class="dng">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= d ? 'on' : ''}"></i>`).join('')}</span>`;
function toast(t, cls) {
  const e = document.createElement('div'); e.className = 'toast ' + (cls || ''); e.textContent = t;
  $('#toasts').appendChild(e); setTimeout(() => e.remove(), 3200);
  while ($('#toasts').children.length > 3) $('#toasts').firstChild.remove();
}
function openModal(html) { const m = $('#modal'); m.innerHTML = `<div class="sheet">${html}</div>`; m.hidden = false; }
function closeModal() { if(ship3dFrame)cancelAnimationFrame(ship3dFrame);ship3dFrame=0;ship3dId=null;ship3dPointer=null;$('#modal').hidden = true; $('#modal').innerHTML = ''; }
function ship3dFaces(s,role){
  const mk=s.mk,capital=isCapital(s),L=capital?4.5+mk*.12:2.1+mk*.14,W=capital?1.3+mk*.07:1+mk*.075,H=.24+Math.min(mk,15)*.018,faces=[];
  const ac=s.appearance?.color||SPACECO_THEME.accent,bright=(hex,f)=>{const n=parseInt(hex.slice(1),16),r=Math.min(255,Math.round(((n>>16)&255)*f)),g=Math.min(255,Math.round(((n>>8)&255)*f)),b=Math.min(255,Math.round((n&255)*f));return `rgb(${r},${g},${b})`;};
  const add=(p,c)=>faces.push({p,c});
  const box=(x,y,z,dx,dy,dz,c)=>{const x0=x-dx/2,x1=x+dx/2,y0=y-dy/2,y1=y+dy/2,z0=z-dz/2,z1=z+dz/2;add([[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],bright(c,1.22));add([[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],[x1,y0,z0]],bright(c,.53));add([[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]],bright(c,.76));add([[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1]],bright(c,1.05));add([[x1,y1,z0],[x0,y1,z0],[x0,y1,z1],[x1,y1,z1]],bright(c,.88));add([[x0,y1,z0],[x0,y0,z0],[x0,y0,z1],[x0,y1,z1]],bright(c,.62));};
  const top=[[L,0,0],[L*.25,-W*.4,H*.35],[-L*.64,-W*.33,H*.24],[-L*.78,0,0],[-L*.64,W*.33,H*.24],[L*.25,W*.4,H*.35]];
  add([top[0],top[1],[L*.18,0,H],top[5]],bright(ac,1.25));add([[L*.18,0,H],top[1],top[2],top[3]],bright(ac,.92));add([[L*.18,0,H],top[3],top[4],top[5]],bright(ac,1.05));
  add([top[0],top[5],top[4],[-L*.78,0,0],top[2],top[1]],bright(ac,.68));
  const span=W*(role==='defense'?1.5:role==='mining'?1.24:1.04)*(1+Math.min(mk,12)*.018),wingCol=bright(ac,.76);
  for(const side of [-1,1]){const inner=[L*.15,side*W*.34,H*.02],tip=[-L*.03,side*span,H*.02],rear=[-L*.72,side*span*.78,H*.015],base=[-L*.46,side*W*.28,H*.02];add([inner,tip,rear,base],wingCol);add([[inner[0],inner[1],-H*.06],[base[0],base[1],-H*.06],[rear[0],rear[1],-H*.05],[tip[0],tip[1],-H*.05]],bright(ac,.48));}
  box(-L*.79,-W*.22,-.02,L*.24,W*.22,H*.66,'#424b59');box(-L*.79,W*.22,-.02,L*.24,W*.22,H*.66,'#424b59');
  box(L*.26,0,H*.48,L*.34,W*.26,H*.32,bright(ac,1.32));
  if(role==='cargo'){
    const pods=Math.min(5,1+Math.floor(mk/3));for(let i=0;i<pods;i++){const x=-L*.45+i*(L*.14),y=(i%2?-.58:.58)*W;box(x,y,-.02,L*.17,W*.2,H*.48,'#c98b3e');}
  }else if(role==='defense'){
    const guns=Math.min(5,1+Math.floor(mk/3));for(let i=0;i<guns;i++){const x=L*.18-i*L*.22,y=(i%2?-.26:.26)*W;box(x,y,H*.68,L*.14,W*.16,H*.35,'#9aa4b4');box(x+L*.13,y,H*.74,L*.24,W*.055,H*.08,'#d7e5f4');}
  }else{
    const drills=Math.min(3,1+Math.floor(mk/5));for(let i=0;i<drills;i++){const y=(i-(drills-1)/2)*W*.28;box(L*.52,y,0,L*.18,W*.13,H*.25,'#d47a35');add([[L*.61,y-W*.065,-H*.12],[L*.61,y+W*.065,-H*.12],[L*.94,y,0]],'#ffb55e');add([[L*.61,y-W*.065,H*.12],[L*.94,y,0],[L*.61,y+W*.065,H*.12]],'#ffd29a');}
  }
  if(capital){for(const side of [-1,1]){box(-L*.38,side*W*.66,0,L*.62,W*.38,H*.42,'#424d5d');box(-L*.66,side*W*.88,-H*.12,L*.34,W*.28,H*.62,bright(ac,.78));}}
  return faces;
}
function openShip3d(id,role){
  if(ship3dFrame)cancelAnimationFrame(ship3dFrame);ship3dFrame=0;
  const s=S.ships.find(x=>x.id===+id);if(!s)return;ship3dId=s.id;ship3dRole=role||(s.role||'cargo');ship3dYaw=-.65;ship3dPitch=.35;
  const capital=isCapital(s),r=ship3dRole,st=stats(s,r),c=shipConfig(s,r),roles=[['cargo','Nákladní'],['defense','Obranná'],['mining','Těžební']];
  openModal(`<div class="row sp"><div><h1>3D pohled</h1><div class="sub">${shipName(s)} · ${c.roleName.toUpperCase()} · TŘÍDA MK${s.mk}</div></div><button class="btn sm ghost" data-act="close">✕</button></div>${capital?`<div class="ship3d-roles">${roles.map(([k,n])=>`<button class="chip ${r===k?'on':''}" data-act="ship3dRole" data-role="${k}">${n}</button>`).join('')}</div>`:''}<div class="ship3d-frame"><canvas id="ship3dCanvas" aria-label="Otočný 3D model lodi"></canvas><div class="ship3d-hint">TAŽENÍM OTÁČEJ LODÍ</div></div><div class="ship3d-stats"><span>${c.roleName}</span><span>MK ${s.mk}</span><span>TRUP ${Math.round(s.hp)}/${st.hullMax}</span><span>ÚTOK ${st.atk.toFixed(1)}</span></div>`);
  const cv=$('#ship3dCanvas'),ctx=cv.getContext('2d'),faces=ship3dFaces(s,r);let lastW=0,lastH=0;
  const draw=now=>{if($('#modal').hidden||!cv.isConnected){ship3dFrame=0;return;}const w=cv.clientWidth,h=cv.clientHeight,dpr=Math.min(devicePixelRatio||1,2);if(!w||!h){ship3dFrame=requestAnimationFrame(draw);return;}if(w!==lastW||h!==lastH||cv.width!==Math.round(w*dpr)||cv.height!==Math.round(h*dpr)){lastW=w;lastH=h;cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);}ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);const bg=ctx.createRadialGradient(w*.5,h*.45,1,w*.5,h*.5,Math.max(w,h)*.7);bg.addColorStop(0,'rgba(49,62,76,.55)');bg.addColorStop(1,'rgba(5,8,13,.08)');ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);for(let i=0;i<42;i++){const x=(i*83%997)/997*w,y=(i*191%991)/991*h;ctx.fillStyle='rgba(210,225,240,.3)';ctx.fillRect(x,y,1,1);}const yaw=ship3dYaw+now*.00012,cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(ship3dPitch),sp=Math.sin(ship3dPitch),scale=Math.min(w/(Lof(s)*2.6),h/(Wof(s)*3.1));
    const project=p=>{const x=p[0]*cy-p[1]*sy,y=p[0]*sy+p[1]*cy,z=p[2],yy=y*cp-z*sp,zz=y*sp+z*cp;return {x:w*.5+x*scale,y:h*.53+yy*scale-zz*scale,z:zz};};
    const ordered=faces.map(f=>({c:f.c,p:f.p.map(project)})).sort((a,b)=>a.p.reduce((n,p)=>n+p.z,0)-b.p.reduce((n,p)=>n+p.z,0));for(const f of ordered){ctx.beginPath();ctx.moveTo(f.p[0].x,f.p[0].y);for(let i=1;i<f.p.length;i++)ctx.lineTo(f.p[i].x,f.p[i].y);ctx.closePath();ctx.fillStyle=f.c;ctx.fill();ctx.strokeStyle='rgba(225,237,250,.34)';ctx.lineWidth=.8;ctx.stroke();}ship3dFrame=requestAnimationFrame(draw);};
  const Lof=x=>isCapital(x)?4.5+x.mk*.12:2.1+x.mk*.14,Wof=x=>isCapital(x)?1.3+x.mk*.07:1+x.mk*.075;
  cv.addEventListener('pointerdown',e=>{ship3dPointer={x:e.clientX,y:e.clientY};cv.setPointerCapture(e.pointerId);});cv.addEventListener('pointermove',e=>{if(!ship3dPointer)return;const dx=e.clientX-ship3dPointer.x,dy=e.clientY-ship3dPointer.y;ship3dPointer={x:e.clientX,y:e.clientY};ship3dYaw+=dx*.012;ship3dPitch=clamp(ship3dPitch+dy*.01,-1.15,1.15);});cv.addEventListener('pointerup',()=>ship3dPointer=null);cv.addEventListener('pointercancel',()=>ship3dPointer=null);
  ship3dFrame=requestAnimationFrame(draw);
}
/* rozpad receptu až na základní suroviny (to, co se dá vytěžit) */
function rawBreakdown(id) {
  const raw = {}, add = (item, q, depth) => {
    const r = RECIPES[item];
    if (r && depth < 12) { for (const k in r.in) add(k, r.in[k] * q / r.out, depth + 1); } else raw[item] = (raw[item] || 0) + q;
  };
  const r0 = RECIPES[id]; if (!r0) return null;
  for (const k in r0.in) add(k, r0.in[k] / r0.out, 1);
  const out = Object.entries(raw).map(([k, q]) => [k, Math.max(1, Math.ceil(q - 1e-9))]);
  return out.sort((a, b) => b[1] - a[1]);
}
function rawHtml(id) {
  const r = RECIPES[id]; if (!r || !Object.keys(r.in).some(k => RECIPES[k])) return '';
  const minable = k => ROCKS.some(x => x.id === k);
  return `<div class="rawmats"><span class="mut">⛏ Vytěž (na 1 ks):</span> ${rawBreakdown(id).map(([k, q]) => `<span class="rawchip" style="color:${ITEMS[k].c}">${ITEMS[k].n} ×${short(q)}${minable(k) ? '' : ' ◈'}</span>`).join('')}</div>`;
}
function needHtml(need, mul = 1) {
  return `<div class="need">${Object.keys(need).map(k => { const n = need[k] * mul, ok = inv(k) >= n;
    return `<span class="${ok ? 'ok' : 'bad'}">${ITEMS[k].n} ${short(inv(k))}/${short(n)}</span>`; }).join('')}</div>`;
}
const SLOT_TITLE={shield:'Štít',cargo:'Nákladní prostor',weapon:'Zbraň'}, SLOT_GLYPH={shield:'▣',cargo:'▤',weapon:'✦'};
function moduleSlotHtml(s,slot) {
  const installed=s.modules?.[slot];
  return `<div class="module-slot slotline"><button class="slotbox ${installed?'full':''}" data-act="slotOpen" data-id="${s.id}" data-slot="${slot}" title="${SLOT_TITLE[slot]}"${installed?` style="border-color:${ITEMS[installed].c}"`:''}>
      ${installed?icon(installed):`<span class="slotghost">${SLOT_GLYPH[slot]}</span>`}</button>
    <div class="grow"><div class="module-slot-title"><b>${SLOT_TITLE[slot]}</b></div><div class="module-current" style="margin-left:0">${installed?ITEMS[installed].n:'PRÁZDNÝ SLOT · KLIKNI A VYBER'}</div></div></div>`;
}
function slotPickerHtml(s,slot) {
  const installed=s.modules?.[slot], ids=Object.keys(MODULES).filter(id=>MODULES[id].slot===slot && (inv(id)>0 || id===installed)).sort((x,y)=>MODULES[x].level-MODULES[y].level);
  return `<div class="row sp"><div><h1>${SLOT_TITLE[slot]}</h1><div class="sub">${shipName(s)} · VYBER MODUL</div></div><button class="btn sm ghost" data-act="close">✕</button></div>
    <div class="slotgrid">${ids.map(id=>`<button class="slotitem ${id===installed?'on':''}" data-act="moduleEquip" data-id="${s.id}" data-slot="${slot}" data-module="${id}" title="${ITEMS[id].n}">${icon(id)}<span class="slotcnt">${id===installed?'✔':'×'+short(inv(id))}</span></button>`).join('')}</div>
    ${ids.length?'':'<div class="empty" style="margin-top:10px">Nemáš vyrobené moduly tohoto typu. Vyrob je v Dílně.</div>'}
    ${installed?`<button class="btn ghost" style="width:100%;margin-top:10px" data-act="moduleEquip" data-id="${s.id}" data-slot="${slot}" data-module="">Odebrat modul</button>`:''}`;
}
const SHIP_PAINTS=[['#ff5a00','Oranžová'],['#22d3ee','Azurová'],['#4d8dff','Modrá'],['#a45cff','Fialová'],['#ff4fa3','Růžová'],['#7dff8a','Zelená'],['#ffd400','Žlutá'],['#ffffff','Bílá']];
function appearanceHtml(s){const a=s.appearance||{color:'#ff5a00',lights:true,ornament:'none'};
  return `<div class="ship-appearance"><div class="module-slot-title"><b>Vzhled lodi</b><span class="module-current">ULOŽÍ SE AUTOMATICKY</span></div>
    <div class="appearance-line"><span class="mut">BARVA</span><div class="ship-paints">${SHIP_PAINTS.map(([c,n])=>`<button class="swatch ${a.color===c?'on':''}" style="background:${c}" title="${n}" aria-label="${n}" data-act="shipStyle" data-id="${s.id}" data-key="color" data-value="${c}"></button>`).join('')}</div></div></div>`;
}

/* ---------------- obrazovky ---------------- */
const SCREENS = {};

const ACCENTS = [['#ff5a00', 'Oranžová (výchozí)'], ['#ff3d3d', 'Červená'], ['#ffd400', 'Žlutá'], ['#7dff8a', 'Zelená'], ['#22d3ee', 'Azurová'], ['#4d8dff', 'Modrá'], ['#a45cff', 'Fialová'], ['#ff4fa3', 'Růžová'], ['#ffffff', 'Bílá']];
if (!ACCENTS.some(a => a[0] === SPACECO_THEME.accent)) SPACECO_THEME.set('#ff5a00');
SCREENS.settings = v => {
  const soundOn = window.SPACECO_SFX ? window.SPACECO_SFX.enabled : true;
  v.innerHTML = `<div class="hd"><div><h1>Nastavení</h1><div class="sub">ZVUK, POSTUP A TAJNÉ KÓDY</div></div>${S?'':'<button class="btn sm ghost" data-act="mainMenu">← MENU</button>'}</div>
    <div class="card settings-card"><div class="row sp"><div><h2>Zvukové efekty</h2><p>Zapni nebo vypni herní zvuky. Volba se uloží.</p></div>
    <button class="btn ${soundOn ? 'or' : 'ghost'}" data-act="sfxToggle">${soundOn ? 'SFX zapnuto' : 'SFX vypnuto'}</button></div></div>
    <div class="card settings-card"><div class="row sp"><div><h2>Hudba</h2><p>Klidná ambientní hudba na pozadí. Volba se uloží.</p></div>
    <button class="btn ${window.SPACECO_MUSIC && SPACECO_MUSIC.on ? 'or' : 'ghost'}" data-act="musicToggle">${window.SPACECO_MUSIC && SPACECO_MUSIC.on ? 'Hudba zapnuta' : 'Hudba vypnuta'}</button></div>
    <div class="row" style="margin-top:10px;gap:10px"><span class="mut" style="font-size:11px">HLASITOST</span><input type="range" id="musicVol" min="0" max="100" value="${Math.round((window.SPACECO_MUSIC ? SPACECO_MUSIC.vol : .5) * 100)}" style="flex:1;accent-color:var(--or)"></div></div>
    <div class="card settings-card"><h2>Vzhled hry</h2><p>Vyber tmavý nebo světlý režim. Volba zůstane uložená i po zavření hry.</p>
    <div class="theme-options"><button class="btn ${SPACECO_THEME.mode==='dark'?'or':'ghost'}" data-act="themeMode" data-mode="dark" aria-pressed="${SPACECO_THEME.mode==='dark'}">☾ Tmavý</button>
    <button class="btn ${SPACECO_THEME.mode==='light'?'or':'ghost'}" data-act="themeMode" data-mode="light" aria-pressed="${SPACECO_THEME.mode==='light'}">☀ Světlý</button></div></div>
    <div class="card settings-card"><div class="row sp"><div><h2>Barva rozhraní</h2><p>Výchozí je oranžová. Vyber si jednu z přednastavených barev. Přebarví se i ikona v hře.</p></div><img class="gameicon" src="${SPACECO_ART.lastIcon || './icon-192.png'}" alt="Ikona hry" width="56" height="56" style="flex:none;border:1px solid var(--line)"></div>
    <div class="swatches">${ACCENTS.map(([c, n]) => `<button class="swatch ${SPACECO_THEME.accent === c ? 'on' : ''}" style="background:${c}" title="${n}" aria-label="${n}" data-act="accent" data-c="${c}"></button>`).join('')}</div></div>
    <div class="card settings-card changelog-card"><div class="row sp"><div><h2>Changelog</h2><p>Poslední novinky a změny ve hře.</p></div><span class="tag">NOVINKY</span></div>
    <div class="changelog-list">
      <div class="changelog-entry"><span class="changelog-label">DÍLNA</span><div><b>Bez 3D tiskárny, jen přednastavené barvy</b><p>3D tisk byl odebrán, v dílně zůstává craft a moduly. Barvu rozhraní vybíráš jen z přednastavených barev.</p></div></div>
      <div class="changelog-entry"><span class="changelog-label">FLOTILA</span><div><b>Mapa a flotila v jedné záložce</b><p>Záložka Flotila má mapu, detail planety, poslední události a u každé lodi její činnost, stav trupu a tlačítko opravy.</p></div></div>
      <div class="changelog-entry"><span class="changelog-label">PŘEDMĚTY</span><div><b>Elektronika a nové materiály</b><p>Nové materiály: plast, guma, hliníkový plech, měděný drát, magnet, LED, čočka, paměť, displej, anténa a měnič. Nová elektronika: mobil, tablet, notebook, počítač, monitor, klávesnice, myš, podložka, gamepad, sluchátka, webkamera, mikrofon, hodinky, router, reproduktor, televize, konzole, VR headset, dron, fotoaparát, powerbanka, flash disk, SSD a nabíječka. Vyrábí se v dílně a objednávají si je planety.</p></div></div>
      <div class="changelog-entry"><span class="changelog-label">LODĚ</span><div><b>Sloty na moduly</b><p>Moduly se vybírají jako sloty v Minecraftu: klikni na čtvercový slot a v nabídce vyber obrázek modulu (štít, zbraň nebo nákladní prostor podle role lodi). Nasazený modul poznáš podle ✔, odebereš ho tlačítkem dole.</p></div></div>
      <div class="changelog-entry"><span class="changelog-label">ZVUK</span><div><b>Hudba a zvuky načítání</b><p>Ambientní hudba na pozadí (v nastavení ji vypneš a upravíš hlasitost). Načítání má zvuky terminálu a glitche. Zvuk se spustí až po prvním doteku, jinak ho prohlížeč zablokuje.</p></div></div>
      <div class="changelog-entry"><span class="changelog-label">TĚŽBA</span><div><b>Bohaté a obří asteroidy, meteorický roj</b><p>Zlaté bohaté asteroidy dávají dvojnásobek rudy. Obří asteroid dává tokeny a po zničení se po čase objeví nový. Meteorický roj občas přivede několik bohatých asteroidů k lodi.</p></div></div>
      <div class="changelog-entry"><span class="changelog-label">STYL</span><div><b>Glitch při načítání</b><p>Na načítací obrazovce problikávají systémové texty a logo se krátce rozsype. Jinde ve hře se glitch nezobrazuje.</p></div></div>
      <div class="changelog-entry"><span class="changelog-label">IKONA</span><div><b>Ikona hry mění barvu</b><p>Ikona hry na úvodní obrazovce a v nastavení má barvu podle nastavení rozhraní. Ikona na ploše telefonu zůstává čistá, původní.</p></div></div>
      <div class="changelog-entry"><span class="changelog-label">OBRÁZKY</span><div><b>Obrázky předmětů a lodí</b><p>Suroviny, výrobky, stroje, moduly i lodě mají vlastní obrázek. Loď se vzhledem mění podle Mk. Obrázky jsou i v kreativním menu.</p></div></div>
      <div class="changelog-entry"><span class="changelog-label">ROZHRANÍ</span><div><b>Zkrácená čísla</b><p>Peníze, suroviny a hmotnosti se zobrazují zkráceně: 1 000 jako 1K, 1 000 000 jako 1M.</p></div></div>
      <div class="changelog-entry"><span class="changelog-label">ZAKÁZKY</span><div><b>Šance doručení podle doprovodu</b><p>Bez vybraného obranného doprovodu se ukazuje šance jen se samotnou nákladní lodí. Po zaškrtnutí obranných lodí se procenta hned přepočítají.</p></div></div>
      <div class="changelog-entry"><span class="changelog-label">SUROVINY</span><div><b>Nové minerály a výrobky</b><p>Přibyly nové těžitelné suroviny a recepty do dílny. Některé využiješ také na moduly a zakázky.</p></div></div>
      <div class="changelog-entry"><span class="changelog-label">VZHLED</span><div><b>Tmavý a světlý režim</b><p>Vzhled si můžeš přepnout v nastavení. Volba se ukládá.</p></div></div>
      <div class="changelog-entry"><span class="changelog-label">BONUSY</span><div><b>Jednorázové odměny</b><p>Nové bonusy přidávají rozdílné částky peněz a suroviny.</p></div></div>
      <div class="changelog-entry"><span class="changelog-label">KONTRAKTY</span><div><b>Nebezpečné zakázky</b><p>Velké dodávky na vzdálené planety mohou přilákat silnější piráty. Obranný doprovod se hodí.</p></div></div>
      <div class="changelog-entry"><span class="changelog-label">FLOTILA</span><div><b>Nákladní, obranné a těžební lodě</b><p>Vyráběj deset úrovní štítů, nákladních prostorů a zbraní a vybavuj jimi lodě.</p></div></div>
      <div class="changelog-entry"><span class="changelog-label">ULOŽENÍ</span><div><b>Až osm pozic</b><p>Vytvoř si více uložených her a mezi nimi přepínej v nastavení.</p></div></div>
    </div></div>
    <div class="card settings-card"><div class="row sp"><div><h2>Uložené pozice</h2><p>Vytvoř a načti až osm různých herních pozic.</p></div>
    <button class="btn ghost" data-act="saveMenu">Zobrazit pozice</button></div></div>
    <div class="card settings-card"><div class="row sp"><div><h2>Smazat postup</h2><p>Smaže všechny uložené pozice. Tuto akci nelze vrátit.</p></div>
    <button class="btn ghost" data-act="reset">Smazat postup</button></div></div>
    <div class="card settings-card"><h2>Tajný kód</h2><p>Zadej tajný kód.</p>
    <div class="code-entry"><input id="secretCode" type="text" maxlength="64" placeholder="Zadej tajný kód" autocomplete="off" autocapitalize="off" spellcheck="false">
    <button class="btn or" data-act="redeemCode">Použít</button></div>
</div>`;
};

const fleetTabs = () => `<div class="tabs ship-pages">${[['overview','Přehled'],['ships','Lodě'],['merge','Mergeship']].map(([k,n])=>`<button class="${(ui.fleetPage||'overview')===k?'on':''}" data-act="tab" data-k="fleetPage" data-v="${k}">${n}</button>`).join('')}</div>`;
SCREENS.map = v => {
  if ((ui.fleetPage||'overview') !== 'overview') return SCREENS.ships(v);
  const p = ui.sel != null ? PLANETS[ui.sel] : null;
  let h = `<div class="hd"><div><h1>Flotila</h1><div class="sub">MAPA · UDÁLOSTI · OPRAVY · ČINNOST LODÍ</div></div><span class="tag">${S.ships.length} LODÍ</span></div>${fleetTabs()}`;
  if (S.tip) h += `<div class="card"><div class="row sp"><h2>Jak začít</h2><button class="btn sm ghost" data-act="tipOff">OK</button></div>
    <div class="log" style="margin-top:6px"><div>1 · <b>TĚŽBA</b> – vyleť, joystickem lítej a laserem těž rudy.</div>
    <div>2 · <b>ZAKÁZKY</b> – přijmi objednávku od NPC a vyšli loď s nákladem.</div>
    <div>3 · <b>DÍLNA</b> – craftuj věci a moduly pro lodě.</div>
    <div>4 · <b>OBCHOD</b> – kupuj lepší lodě Mk1–Mk10 a upgrady.</div></div></div>`;
  h += `<div id="mapwrap"><canvas id="mapc"></canvas><i class="cross" style="left:6px;top:6px"></i><i class="cross" style="right:6px;top:6px"></i><i class="cross" style="left:6px;bottom:6px"></i><i class="cross" style="right:6px;bottom:6px"></i></div>`;
  if (p) {
    const nOrd = S.orders.filter(o => o.p === p.id).length, best = S.ships.map(stats).sort((a, b) => b.spd - a.spd)[0];
    h += `<div class="card sel" style="margin-top:10px"><div class="row sp"><div><h2>${p.n}</h2><div class="sub">${p.sp.toUpperCase()}${p.sp === 'Člověk' ? '' : ' · MIMOZEMŠŤANÉ'}</div></div>
      <div style="text-align:right"><div class="mut" style="font-size:9px;letter-spacing:.12em">NEBEZPEČÍ</div>${dng(p.d)}</div></div>
      <div class="row sp" style="margin-top:8px;font-size:11px"><span class="mut">VZDÁLENOST <b style="color:var(--fg)">${p.r.toFixed(1)} AU</b></span><span class="mut">LET <b style="color:var(--fg)">${mmss(travelMs(p, best))}</b></span><span class="mut">ZAKÁZKY <b class="or">${nOrd}</b></span></div>
      <div class="mut" style="font-size:10px;margin-top:6px">POPTÁVKA: ${p.wants.map(w => ITEMS[w].n).join(', ')}</div>
      <div class="btns" style="margin-top:8px"><button class="btn or sm" data-act="filterPlanet" data-id="${p.id}">Zakázky pro tuto planetu</button></div></div>`;
  } else h += `<div class="sub" style="margin:8px 0 0;text-align:center">DOTKNI SE PLANETY PRO DETAIL</div>`;
  const now = Date.now(); for (const s of S.ships) if (s.auto) updateAuto(s, now);
  const escorts = S.ships.filter(s => s.m?.escortOf).length, missions = S.ships.filter(s => s.m && !s.m.escortOf).length;
  const miners = S.ships.filter(s => s.auto).length, idle = S.ships.filter(s => !s.m && !s.auto && !s.battleId).length;
  h += `<div class="fleet-legend"><span><i class="fleet-dot route"></i>Na cestě</span><span><i class="fleet-dot mining"></i>Těží</span><span><i class="fleet-dot idle"></i>V hangáru</span><span><i class="fleet-dot battle-dot"></i>Bitva</span></div>`;
  if(S.battles?.length) h+=`<div class="sec">Vojenské výpravy · ${S.battles.length}</div>${S.battles.map(b=>{const target=BATTLE_TARGETS.find(x=>x.id===b.target),end=b.phase==='outbound'?b.arrival:b.phase==='combat'?b.combatEnd:b.returnEnd,start=b.phase==='outbound'?b.t0:b.phase==='combat'?b.arrival:b.returnStarted||b.combatEnd,label=b.phase==='outbound'?'Let k cíli':b.phase==='combat'?'Probíhá boj':'Návrat domů',n=(b.ships||[]).length;return `<div class="card battle-active"><div class="row sp"><div><b>${target?.n||'Nepřátelský cíl'}</b><div class="sub">${label} · ${n} lodí</div></div><span class="tag r">${b.phase==='combat'?'BOJ':'VÝPRAVA'}</span></div><div class="bar"><i data-pr="${start},${end}"></i></div><div class="mut fleet-timer">${b.phase==='combat'?'Konec boje za':'Další fáze za'} <span class="mono" data-cd="${end}"></span></div>${b.result?`<div class="sub battle-result">${b.result.won?'Vítězství':'Ústup'} · ukořistěno ${b.result.captured?.length||0} lodí · návrat za <span class="mono" data-cd="${b.returnEnd}"></span></div>`:''}</div>`}).join('')}`;
  h += `<div class="fleet-counts"><div class="card"><b>${missions}</b><span>na zakázce</span></div><div class="card"><b>${escorts}</b><span>v doprovodu</span></div><div class="card"><b>${miners}</b><span>automaticky těží</span></div><div class="card"><b>${idle}</b><span>v hangáru</span></div></div>
    <div class="sec">Poslední události</div><div class="log">${S.log.slice(0, 6).map(l => `<div>${l.x}</div>`).join('') || '<div class="mut">Žádné záznamy.</div>'}</div>
    <div class="row sp fleet-title"><div class="sec">Lodě · stav a opravy · ${S.ships.length}</div><span class="tag">SEŘAZENÉ PODLE ROLE</span></div>`;
  const fleetGroups=[['cargo','Nákladní lodě',S.ships.filter(s=>!isCapital(s)&&s.role==='cargo')],['defense','Obranné lodě',S.ships.filter(s=>!isCapital(s)&&s.role==='defense')],['mining','Těžební lodě',S.ships.filter(s=>!isCapital(s)&&s.role==='mining')],['mother','Mateřské lodě',S.ships.filter(isCapital)]];
  const fleetFilters=[['all','Vše'],...fleetGroups.map(([k,n])=>[k,n])];
  h+=`<div class="fleet-filters">${fleetFilters.map(([k,n])=>`<button class="chip ${(ui.fleetFilter||'all')===k?'on':''}" data-act="fleetFilter" data-v="${k}">${n}${k==='all'?` · ${S.ships.length}`:` · ${fleetGroups.find(g=>g[0]===k)[2].length}`}</button>`).join('')}</div>`;
  for(const [role,label,list] of fleetGroups.filter(([k])=>(ui.fleetFilter||'all')==='all'||ui.fleetFilter===k)){
  h+=`<div class="sec fleet-group-title">${label} · ${list.length}</div>`;
  for (const s of list.slice().sort((a,b)=>a.mk-b.mk||a.id-b.id)) {
    let tag='V HANGÁRU',detail='Připravená k vyslání',progress='';
    if(s.m?.escortOf){const leader=S.ships.find(x=>x.id===s.m.escortOf),m=leader?.m;
      tag='OBRANNÝ DOPROVOD';detail=leader?`Chrání loď ${shipName(leader)}${m?` · ${PLANETS[m.p].n} · ${m.outDone?'návrat':'let tam'}`:''}`:'Doprovází konvoj';
      if(m)progress=`<div class="bar"><i data-pr="${m.outDone?m.tOut:m.t0},${m.outDone?m.tBack:m.tOut}"></i></div><div class="mut fleet-timer">${m.outDone?'Zpět za':'Dorazí za'} <span class="mono" data-cd="${m.outDone?m.tBack:m.tOut}"></span></div>`;
    }else if(s.m){const m=s.m,p=PLANETS[m.p];tag='NA ZAKÁZCE';detail=`${m.outDone?'Vrací se':'Letí do cíle'} · ${p.n} · náklad ${itemsText(m.items)}`;
      progress=`<div class="bar ${m.outDone?'w':''}"><i data-pr="${m.outDone?m.tOut:m.t0},${m.outDone?m.tBack:m.tOut}"></i></div><div class="mut fleet-timer">${m.outDone?'Zpět za':'Dorazí za'} <span class="mono" data-cd="${m.outDone?m.tBack:m.tOut}"></span></div>`;
    }else if(s.auto){const a=s.auto;tag=a.tripEnd?'VOZÍ NÁKLAD':'AUTOMATICKÁ TĚŽBA';detail=`${ITEMS[a.ore].n} · ${Math.floor(a.carry)} ks v nákladovém prostoru · celkem vytěženo ${a.total||0} ks`;if(a.tripEnd)progress=`<div class="bar w"><i style="width:${Math.max(0,Math.min(100,(1-(a.tripEnd-now)/autoTripMs(stats(s,'mining')))*100))}%"></i></div><div class="mut fleet-timer">Návrat za <span class="mono" data-cd="${a.tripEnd}"></span></div>`;
    }else if(s.battleId){const b=S.battles?.find(x=>x.id===s.battleId),target=BATTLE_TARGETS.find(x=>x.id===b?.target);tag=b?.phase==='combat'?'V BITVĚ':'VOJENSKÁ VÝPRAVA';detail=`${target?.n||'Nepřátelský cíl'} · ${b?.phase==='returning'?'vrací se':b?.phase==='combat'?'bojuje':'letí k cíli'}`;
    }
    const cls=s.battleId?'battle-dot':s.m?'route':s.auto?'mining':'idle',color=s.appearance?.color||'#ff5a00';
    const stt=stats(s),hpPct=s.hp/stt.hullMax*100,dmg=stt.hullMax-s.hp;
    h+=`<div class="card fleet-ship"><div class="row sp"><div class="grow"><div class="big shipbig">${shipIc(s,1)}<span>${shipName(s)}</span></div><div class="sub">${detail}</div></div><span class="tag ${cls}" style="--ship-color:${color}">${tag}</span></div>${progress}
      <div class="row sp" style="margin-top:6px;font-size:10px;gap:8px"><span class="mut">TRUP</span><div class="bar grow"><i style="width:${hpPct}%;background:${hpPct < 35 ? 'var(--bad)' : 'var(--fg)'}"></i></div><span class="mono">${Math.round(s.hp)}/${stt.hullMax}</span>${dmg > 0 && !s.m && !s.battleId ? `<button class="btn sm or" data-act="repair" data-id="${s.id}">Opravit ${money(Math.ceil(dmg * 1.5))}</button>` : ''}</div></div>`;
  }}
  v.innerHTML = h;
};

SCREENS.battle = v => {
  const enemy=BATTLE_TARGETS.find(x=>x.id===ui.battleTarget)||BATTLE_TARGETS[0];
  const ammoButtons=(kind,current)=>{const id=kind==='cannon'?'ammo_cannon':'ammo_drill',stock=inv(id),presets=[0,5,10,25,50,100];
    return `<div class="ammo-presets">${presets.map(n=>`<button class="btn sm ammo-preset ${current===n?'or':'ghost'}" data-act="battleAmmoSet" data-kind="${kind}" data-qty="${n}" ${n>stock?'disabled':''}>${n}</button>`).join('')}<button class="btn sm ammo-preset ${current===stock&&stock>0?'or':'ghost'}" data-act="battleAmmoSet" data-kind="${kind}" data-qty="all" ${stock?'':'disabled'}>Vše · ${short(stock)}</button></div>`;
  };
  let h=`<div class="hd"><div><h1>Bitvy</h1><div class="sub">VYBER CÍL · SESTAV FLOTILU · NALOŽ MUNICI</div></div><span class="tag r">NEBEZPEČNÁ ZÓNA</span></div>
    ${S.battles?.length?`<div class="sec">Probíhající bitvy</div>${S.battles.map(b=>{const target=BATTLE_TARGETS.find(x=>x.id===b.target),end=b.phase==='outbound'?b.arrival:b.phase==='combat'?b.combatEnd:b.returnEnd,start=b.phase==='outbound'?b.t0:b.phase==='combat'?b.arrival:b.returnStarted||b.combatEnd;return `<div class="card battle-active"><div class="row sp"><div><b>${target?.n||'Nepřátelský cíl'}</b><div class="sub">${b.phase==='outbound'?'Flotila letí k cíli':b.phase==='combat'?'Bitva právě probíhá':'Flotila se vrací'}</div></div><span class="tag r">${b.phase==='combat'?'BOJ':'VÝPRAVA'}</span></div><div class="bar"><i data-pr="${start},${end}"></i></div><div class="mut fleet-timer">Další fáze za <span class="mono" data-cd="${end}"></span></div></div>`}).join('')}`:''}<div class="sec">Vyber protivníka</div><div class="battle-targets">${BATTLE_TARGETS.map(x=>`<button class="card battle-target ${x.id===enemy.id?'selected':''}" data-act="battleTarget" data-id="${x.id}"><div class="row sp"><b>${x.n}</b><span class="tag">${Math.round(x.capture*100)} % kořisti</span></div><div class="sub">${x.d}</div><div class="battle-enemy-stats">VZDÁLENOST ${x.dist.toFixed(1)} AU · TRUP ${short(x.hp)} · ÚTOK ${x.atk} · PANCÍŘ ${x.arm}</div></button>`).join('')}</div>
    <div class="card battle-loot"><div class="row sp"><div><div class="big">Možná kořist</div><div class="sub">Každá nepřátelská loď má vlastní šanci na ukořistění. Získané lodě budou těžce poškozené.</div></div><span class="tag">${Math.round(enemy.capture*100)} %</span></div><div class="battle-enemy-ships">${enemy.ships.map(x=>`<span>${x.qty}× ${shipConfig({mk:x.mk,role:x.role}).n}</span>`).join('')}</div><div class="sub">Odměna za vítězství: ${money(enemy.reward)}</div></div>
    <div class="sec">Vyber lodě do výpravy</div><div class="sub">Obranné lodě spotřebují kanónovou munici, těžební spotřebují vrtákovou náplň. Nákladní lodě převážejí munici; její váha se započítá do jejich celkové kapacity.</div>`;
  const fleet=S.ships;
  for(const s of fleet){const available=battleAvailable(s),role=battleRole(s),st=stats(s,role),selected=ui.battleShips.includes(s.id);
    const rolePicker=isCapital(s)?`<select class="battle-role" data-battle-role="${s.id}" ${available?'':'disabled'}><option value="defense" ${role==='defense'?'selected':''}>Obranná</option><option value="mining" ${role==='mining'?'selected':''}>Těžební</option><option value="cargo" ${role==='cargo'?'selected':''}>Nákladní · munice</option></select>`:`<span class="tag">${shipConfig(s).roleName}</span>`;
    h+=`<div class="card battle-ship ${available?'':'dim'}"><div class="row sp"><label class="battle-ship-select"><input type="checkbox" data-act="battleShip" data-id="${s.id}" ${selected?'checked':''} ${available?'':'disabled'}><span class="shipbig">${shipIc(s,1)}<b>${shipName(s)}</b></span></label>${rolePicker}</div>
      <div class="sub" style="margin-top:5px">${!available?(s.battleId?'Už je na vojenské výpravě':s.m?'Na cestě nebo v doprovodu':s.auto?'Zrovna automaticky těží':'Trup je příliš poškozený'):role==='cargo'?`PŘEVOZ · kapacita ${short(st.cap)} kg · trup ${Math.round(s.hp)}/${st.hullMax}`:role==='defense'?`KANÓNY · útok ${short(st.atk)} · pancíř ${short(st.arm)} · trup ${Math.round(s.hp)}/${st.hullMax}`:`VRTÁKY · síla ${short(st.mine)} · pancíř ${short(st.arm)} · trup ${Math.round(s.hp)}/${st.hullMax}`}</div></div>`;
  }
  const chosen=selectedBattleFleet(),carryCap=chosen.filter(x=>x.role==='cargo').reduce((n,x)=>n+x.st.cap,0);
  h+=`<div class="sec">Munice a převoz</div><div class="card ammo-card"><div class="big">${icon('ammo_cannon')} Kanónová munice</div><div class="sub">Pro obranné lodě · ve skladu ${short(inv('ammo_cannon'))} · vybráno ${short(ui.battleAmmoCannon)}</div>${ammoButtons('cannon',ui.battleAmmoCannon)}
      <div class="big" style="margin-top:14px">${icon('ammo_drill')} Vrtáková náplň</div><div class="sub">Pro těžební lodě · ve skladu ${short(inv('ammo_drill'))} · vybráno ${short(ui.battleAmmoDrill)}</div>${ammoButtons('drill',ui.battleAmmoDrill)}
      <div class="battle-capacity">Vybraný nákladní prostor: <b>${short(carryCap)} kg</b> · zvolená munice: <b>${short(ui.battleAmmoCannon*ITEMS.ammo_cannon.w+ui.battleAmmoDrill*ITEMS.ammo_drill.w)} kg</b></div></div>
    <button class="btn or battle-launch" data-act="battleStart">⚔ Zahájit bitvu proti ${enemy.n}</button>
    <div class="sub battle-warning">Nepřítel může poškodit každou vyslanou loď. Vítězné kořistní lodě se objeví ve flotile s nízkým stavem trupu; opravíš je ve Flotile.</div>`;
  v.innerHTML=h;
};

SCREENS.orders = v => {
  const now = Date.now();
  let list = S.orders.slice();
  if (ui.filter != null) list = list.filter(o => o.p === ui.filter);
  const can = o => itemsHave(o.items);
  list.sort((a, b) => (can(b) - can(a)) || (PLANETS[a.p].r - PLANETS[b.p].r));
  let h = `<div class="hd"><div><h1>Objednávky</h1><div class="sub">BĚŽNÉ OBJEDNÁVKY · NEBEZPEČNÉ KONTRAKTY</div></div><span class="tag">${S.orders.length}</span></div>`;
  if (ui.filter != null) h += `<div class="row" style="margin-bottom:10px"><span class="tag w">PLANETA: ${PLANETS[ui.filter].n}</span><button class="btn sm ghost" data-act="filterPlanet" data-id="">Zrušit filtr ✕</button></div>`;
  if (!list.length) h += `<div class="empty">Pro tuto planetu teď nejsou žádné zakázky.<br>Nové přibývají průběžně.</div>`;
  for (const o of list) {
    const p = PLANETS[o.p], ok = can(o), w = itemsWeight(o.items);
    h += `<div class="card ${ok ? '' : 'dim'}">${o.hazardous?`<div class="row sp" style="margin-bottom:8px"><span class="tag r">NEBEZPEČNÝ KONTRAKT</span><span class="mut" style="font-size:9px">${o.client||'Vzdálený zadavatel'}</span></div>`:''}<div class="row sp" style="align-items:flex-start"><div class="grow">${o.items.map(x => orderItemHtml(x, o.id)).join('')}</div>
      <div class="big or" style="text-align:right;padding-left:8px">${money(contractReward(o))}${o.tok ? `<div style="font-size:12px">+${o.tok}◈</div>` : ''}</div></div>
      <div class="row sp" style="font-size:10px;margin-top:2px"><span class="mut">${p.n} · ${p.sp.toUpperCase()}</span>${dng(p.d)}</div>
      <div class="row sp" style="margin-top:8px"><div style="font-size:10px"><span class="mut">${o.items.length > 1 ? o.items.length + ' DRUHY · ' : ''}${kg(w)} · vyprší </span><span class="mono" data-cd="${o.exp}"></span></div>
      <button class="btn sm ${ok ? 'or' : 'off'}" data-act="orderGo" data-id="${o.id}">${ok ? 'Přijmout' : 'Chybí zboží'}</button></div></div>`;
  }
  v.innerHTML = h;
};

function craftOrderItem(oid, itemId, batches) {
  if (itemLevel(itemId)>S.level) return toast(`Odemkneš na levelu ${itemLevel(itemId)}.`, 'bad');
  const order = S.orders.find(x => x.id === oid), recipe = RECIPES[itemId];
  if (!order || !recipe || !Number.isInteger(batches) || batches < 1 || !hasAll(recipe.in, batches)) return;
  takeAll(recipe.in, batches);
  invAdd(itemId, recipe.out * batches);
  addXP(Math.max(2, Math.floor(recipe.out * batches * (1 + (ITEMS[itemId].r || 1) * 0.35))), 'craftění');
  save(); sfx('craft');
  toast(`Vyrobeno ${recipe.out * batches}× ${ITEMS[itemId].n}`, 'ok');
  render(); orderModal(oid);
}
function orderItemHtml(x, oid) {
  const have = inv(x.item), missing = Math.max(0, x.qty - have), recipe = RECIPES[x.item];
  let craftButton = '';
  if (!recipe) {
    craftButton = '<button class="btn sm off" type="button" disabled title="Tuto surovinu nelze vyrobit">Vyrobit</button>';
  } else if (missing <= 0) {
    craftButton = '<button class="btn sm off" type="button" disabled title="Potřebné množství už máš">Vyrobit</button>';
  } else {
    const batches = Math.ceil(missing / recipe.out);
    if (hasAll(recipe.in, batches)) craftButton = `<button class="btn sm or" data-act="craftOrderItem" data-o="${oid}" data-id="${x.item}" data-n="${batches}">Vyrobit ${recipe.out * batches}×</button>`;
    else craftButton = '<button class="btn sm off" type="button" disabled title="Chybí suroviny na výrobu">Vyrobit</button>';
  }
  return `<div class="order-item">${icon(x.item, true)}<div class="grow"><div>${short(x.qty)}× ${ITEMS[x.item].n.toUpperCase()}</div><div class="sub">Máš ${short(have)} / ${short(x.qty)}</div></div>${craftButton}</div>`;
}
function orderModal(oid) {
  const o = S.orders.find(x => x.id === oid); if (!o) return;
  const p = PLANETS[o.p], w = itemsWeight(o.items);
  let h = `<div class="row sp"><h1>Vyber loď</h1><button class="btn sm ghost" data-act="close">✕</button></div>
    <div class="card">${o.hazardous?`<div class="tag r" style="margin-bottom:7px">NEBEZPEČNÝ KONTRAKT</div><div class="bad" style="font-size:10px;line-height:1.6;margin-bottom:8px">90 % šance na přepadení při každém letu. Čekají tě silnější piráti; obranný doprovod důrazně doporučujeme.</div>`:''}<div class="big">→ ${p.n}</div>${o.items.map(x => orderItemHtml(x, o.id)).join("")}<div class="sub">${kg(w)} · odměna ${money(contractReward(o))}${o.tok?` · +${o.tok} tokenů`:''} · nebezpečí ${dng(p.d)}</div></div>`;
  const idle = S.ships.filter(s => (s.role==='cargo'||isCapital(s))&&!s.m);
  const escortShips=S.ships.filter(s=>(s.role==='defense'||isCapital(s))&&!s.m);
  if (!idle.length) h += `<div class="empty">Nemáš volnou nákladní loď.</div>`;
  if(escortShips.length) h+=`<div class="sec">Obranný doprovod (nepovinný) · šance se přepočítá podle výběru</div><div class="card escort-list" data-o="${o.id}">${escortShips.map(x=>`<label><input type="checkbox" data-escort value="${x.id}"> ${shipName(x)} · útok ${stats(x,'defense').atk.toFixed(0)} · štít ${Math.round(x.shieldHp||0)}/${stats(x,'defense').shieldMax}</label>`).join('')}</div>`;
  for (const s of idle) {
    const st = stats(s,'cargo'), t = travelMs(p, st) * 2, fuel = fuelCost(p, st);
    const fits = w <= st.cap, hpOk = s.hp >= st.hullMax * .3, fOk = S.money >= fuel;
    const chance = deliveryChance(o, s, []), col = chanceCls(chance);
    const good = fits && hpOk && fOk;
    h += `<div class="card ${good ? '' : 'dim'}"><div class="row sp"><div class="big shipbig">${shipIc(s,1)}<span>${shipName(s)}</span></div><button class="btn sm ${good ? 'or' : 'off'}" data-act="dispatch" data-o="${o.id}" data-s="${s.id}">Vyslat</button></div>
      <div class="row sp" style="margin-top:6px;font-size:10px;flex-wrap:wrap"><span class="${fits ? 'mut' : 'bad'}">NOSNOST ${short(st.cap)} kg</span><span class="mut">OKRUH <b style="color:var(--fg)">${mmss(t)}</b></span><span class="${fOk ? 'mut' : 'bad'}">PALIVO ${money(fuel)}</span>
      <span class="${col}" data-chance="${s.id}">DORUČENÍ ${Math.round(chance * 100)} %</span></div>${!hpOk ? '<div class="bad" style="font-size:10px;margin-top:4px">Trup pod 30 % – nejdřív oprav.</div>' : ''}</div>`;
  }
  openModal(h);
}

SCREENS.mine = v => {
  let h = `<div class="hd"><div><h1>Těžba</h1><div class="sub">VOLNÝ LET · JOYSTICK + LASER</div></div><span class="tag">RUDY</span></div>
    <div class="card dim"><div class="log"><div><b>Levý palec</b> – joystick, loď se řídí táhnutím.</div><div><b>TĚŽIT</b> – drž u asteroidu (laser míří na nejbližší).</div>
    <div>Rudy: ${Object.keys(ITEMS).filter(k => ITEMS[k].t === 'ruda').map(k => `<span style="color:${ITEMS[k].c}">${ITEMS[k].n}</span>`).join(' · ')}</div>
    <div>Platina, diamant, uran, hélium-3 a hlavně <b>ropadium</b> jsou vzácné – hledej je na radaru. Ropadium má šanci dát token ◈.</div></div></div><div class="sec">Vyber loď</div>`;
  const miners = S.ships.filter(s => (s.role === 'mining'||isCapital(s)) && !s.m);
  if (!miners.length) h += `<div class="empty">Nemáš žádnou volnou těžební loď.</div>`;
  const now = Date.now();
  for (const s of miners) {
    const st = stats(s,'mining');
    if (s.auto) {
      updateAuto(s, now);
      const a = s.auto, it = ITEMS[a.ore], capU = autoCapUnits(st, a.ore), rate = autoRate(st, a.ore), trip = a.tripEnd > 0;
      h += `<div class="card sel"><div class="row">${icon(a.ore)}<div class="grow"><div class="row sp"><div class="big shipbig">${shipIc(s,1)}<span>${shipName(s)}</span></div><span class="tag">AUTO</span></div>
        <div class="sub">${trip ? 'VOZÍ NÁKLAD NA ZÁKLADNU' : 'TĚŽÍ'} · ${it.n.toUpperCase()} · ${rate.toFixed(1)} ks/min</div></div></div>
        <div class="bar" style="margin:8px 0"><i style="width:${trip ? 100 : Math.min(100, a.carry / capU * 100)}%${trip ? ';background:var(--highlight)' : ''}"></i></div>
        <div class="row sp"><span class="mut" style="font-size:10px">${trip ? 'zpět za ' : 'v nákladu '}${trip ? `<span class="mono" data-cd="${a.tripEnd}"></span>` : `${Math.floor(a.carry)} / ${capU} ks`} · celkem vytěženo ${a.total || 0} ks</span>
        <button class="btn sm ghost" data-act="autoStop" data-id="${s.id}">Zastavit</button></div></div>`;
    } else {
      h += `<div class="card"><div class="row sp"><div><div class="big shipbig">${shipIc(s,1)}<span>${shipName(s)}</span></div><div class="sub">NOSNOST ${short(st.cap)} kg · RYCHLOST ×${st.spd.toFixed(2)} · LASER ×${st.mine.toFixed(1)}</div></div></div>
        <div class="btns" style="margin-top:8px"><button class="btn or" data-act="mineGo" data-id="${s.id}">Vyletět ▸</button><button class="btn" data-act="autoOpen" data-id="${s.id}">Auto těžba</button></div></div>`;
    }
  }
  h += `<div class="sub" style="margin-top:6px">AUTO TĚŽBA: loď těží vybranou rudu sama, plný náklad sama odveze na základnu a pokračuje – i když je hra zavřená (max. 12 h). Jen těžební lodě.</div>`;
  v.innerHTML = h;
};

const foldBtn = s => { const c = !(ui.shipOpen && ui.shipOpen[s.id]); return `<button class="shipfold" data-act="shipFold" data-id="${s.id}" aria-expanded="${!c}" aria-label="${c ? 'Rozbalit' : 'Sbalit'} loď">${c ? '▸' : '▾'}</button>`; };
const foldCls = s => ui.shipOpen && ui.shipOpen[s.id] ? '' : ' collapsed';
SCREENS.ships = v => {
  const labels={cargo:'Nákladní lodě',defense:'Obranné lodě',mining:'Těžební lodě'};
  let h=`<div class="hd"><div><h1>Flotila</h1><div class="sub">LODĚ · SLOTY · MODULY · SLUČOVÁNÍ</div></div><span class="tag">${S.ships.length} LODÍ</span></div>${fleetTabs()}`;
  if(ui.fleetPage==='merge'){
    h+=`<div class="card merge-info"><div class="big">Tři stejné lodě → jedna loď o Mk výš</div><div class="sub">Sloučení vyžaduje tři stejné lodě stejné role a Mk v hangáru. Nejlepší vylepšení a moduly zůstanou na nové lodi, ostatní moduly se vrátí do skladu. Lodě na cestě, při těžbě nebo v bitvě nelze použít.</div></div>`;
    let any=false;
    for(const role of ['cargo','defense','mining']){
      const mks=[...new Set(S.ships.filter(s=>s.role===role&&!isCapital(s)&&s.mk<15).map(s=>s.mk))].sort((a,b)=>a-b);
      if(!mks.length)continue;any=true;h+=`<div class="sec">${labels[role]}</div>`;
      for(const mk of mks){const owned=S.ships.filter(s=>s.mk===mk&&s.role===role&&!isCapital(s)),ready=mergeReadyShips(mk,role).length,target=shipConfig({mk:mk+1,role});
        h+=`<div class="card merge-row"><div class="row sp"><div><div class="big">3 × Mk${mk} ${shipConfig({mk,role}).roleName}</div><div class="sub">Máš ${owned.length} · připraveno v hangáru ${ready}/3</div></div><span class="merge-arrow">→</span><div class="merge-target"><b>Mk${mk+1}</b><div class="sub">${target.roleName}</div></div></div><button class="btn ${ready>=3?'or':'ghost'} merge-open" data-act="mergePrompt" data-mk="${mk}" data-role="${role}" ${ready>=3?'':'disabled'}>${ready>=3?`Sloučit 3 lodě na Mk${mk+1}`:'Potřebuješ 3 dostupné lodě'}</button></div>`;
      }
    }
    if(!any)h+=`<div class="empty">Nemáš lodě, které lze sloučit. Sloučení je dostupné pro tři stejné lodě Mk1–Mk14.</div>`;
    v.innerHTML=h;return;
  }
  for(const role of ['cargo','defense','mining']){
    const list=S.ships.filter(s=>s.role===role&&!isCapital(s));h+=`<div class="sec">${labels[role]} · ${list.length}</div>`;
    for(const s of list){const st=stats(s),slots=shipConfig(s).slots;
      h+=`<div class="card${foldCls(s)}"><div class="row sp"><div><div class="big shipbig">${foldBtn(s)}${shipIc(s,1)}<span>${shipName(s)}</span></div><div class="sub">${s.m?(s.m.escortOf?'DOPROVOD':'NA CESTĚ'):s.auto?'AUTO TĚŽBA':'V HANGÁRU'} · TRUP ${Math.round(s.hp)}/${st.hullMax} · RYCHLOST ×${st.spd.toFixed(2)}</div></div><span class="tag">${isCapital(s)?'MATEŘSKÁ · VŠECHNY ROLE':shipConfig(s).roleName}</span></div>
        <div class="ship-body">${isCapital(s)?'<div class="sub" style="margin-top:5px">Jedna loď pro přepravu na zakázky, obranný doprovod i těžbu. Každý úkol ji dočasně přepne do příslušné role.</div>':''}
        <div class="sub" style="margin-top:6px">${isCapital(s)?`PŘEPRAVA ${short(stats(s,'cargo').cap)} kg · OBRANA ÚTOK ${stats(s,'defense').atk.toFixed(0)} · TĚŽBA ${short(stats(s,'mining').cap)} kg · LASER ×${stats(s,'mining').mine.toFixed(1)} · ŠTÍT ${Math.round(s.shieldHp||0)}/${stats(s,'defense').shieldMax}`:role==='cargo'?`NÁKLAD ${short(st.cap)} kg · ŠTÍT ${Math.round(s.shieldHp||0)}/${st.shieldMax}`:role==='defense'?`ÚTOK ${st.atk.toFixed(0)} · ŠTÍT ${Math.round(s.shieldHp||0)}/${st.shieldMax}`:`NÁKLAD ${short(st.cap)} kg · LASER ×${st.mine.toFixed(1)}`}</div>
        <button class="btn sm ghost ship3d-open" data-act="ship3d" data-id="${s.id}">▱ 3D pohled</button>
        ${slots.map(slot=>moduleSlotHtml(s,slot)).join('')}
        ${appearanceHtml(s)}
        <div class="row sp" style="margin-top:8px"><span class="mut" style="font-size:10px">VÝKUPNÍ CENA</span><button class="btn sm ghost" data-act="sellShip" data-id="${s.id}">Prodat · ${money(shipSellValue(s).money)}${shipSellValue(s).tok ? ' + ' + shipSellValue(s).tok + ' ◈' : ''}</button></div></div></div>`;
    }
  }
  const mothers=S.ships.filter(isCapital);
  h+=`<div class="sec">Mateřské lodě · ${mothers.length}</div>`;
  if(!mothers.length) h+=`<div class="empty">Zatím nemáš mateřskou loď.</div>`;
  for(const s of mothers){const st=stats(s),slots=shipConfig(s).slots;
    h+=`<div class="card capital-card${foldCls(s)}"><div class="row sp"><div><div class="big shipbig">${foldBtn(s)}${shipIc(s,1)}<span>${shipName(s)}</span></div><div class="sub">${s.m?(s.m.escortOf?'OBRANNÝ DOPROVOD':'NA ZAKÁZCE'):s.auto?'AUTO TĚŽBA':'V HANGÁRU'} · TRUP ${Math.round(s.hp)}/${st.hullMax}</div></div><span class="tag">MATEŘSKÁ LOĎ</span></div>
      <div class="ship-body"><div class="sub" style="margin-top:7px">Jedna loď pro zakázky, obranný doprovod i ruční a automatickou těžbu.</div>
      <div class="sub" style="margin-top:6px">PŘEPRAVA ${short(stats(s,'cargo').cap)} kg · OBRANA ÚTOK ${stats(s,'defense').atk.toFixed(0)} · TĚŽBA ${short(stats(s,'mining').cap)} kg · LASER ×${stats(s,'mining').mine.toFixed(1)} · ŠTÍT ${Math.round(s.shieldHp||0)}/${stats(s,'defense').shieldMax}</div>
      <button class="btn sm ghost ship3d-open" data-act="ship3d" data-id="${s.id}">▱ 3D pohled</button>
      ${slots.map(slot=>moduleSlotHtml(s,slot)).join('')}
      ${appearanceHtml(s)}
      <div class="row sp" style="margin-top:8px"><span class="mut" style="font-size:10px">VÝKUPNÍ CENA</span><button class="btn sm ghost" data-act="sellShip" data-id="${s.id}">Prodat · ${money(shipSellValue(s).money)}${shipSellValue(s).tok ? ' + ' + shipSellValue(s).tok + ' ◈' : ''}</button></div></div></div>`;
  }
  v.innerHTML=h;
};

SCREENS.fleet = SCREENS.map;

function catChips(ids) {
  const types = [...new Set(ids.map(id => ITEMS[id].t))];
  const nf = ids.filter(id => (S.favorites || []).includes(id)).length;
  return `<div class="catchips"><button class="chip ${!ui.wcat ? 'on' : ''}" data-act="wcat" data-v="">Vše</button><button class="chip ${ui.wcat === 'favorites' ? 'on' : ''}" data-act="wcat" data-v="favorites">★ Oblíbené · ${nf}</button>${types.map(t => `<button class="chip ${ui.wcat === t ? 'on' : ''}" data-act="wcat" data-v="${t}">${t}</button>`).join('')}</div>`;
}
const favStar = (id, fav) => `<button class="item-fav ${fav ? 'on' : ''}" data-act="favoriteItem" data-id="${id}" aria-label="${fav ? 'Odebrat z oblíbených' : 'Přidat do oblíbených'}" title="${fav ? 'Oblíbená položka' : 'Přidat do oblíbených'}">★</button>`;
SCREENS.work = v => {
  let h = `<div class="hd"><div><h1>Dílna</h1><div class="sub">CRAFT · MODULY</div></div></div>
    <div class="tabs"><button class="${ui.work === 'craft' ? 'on' : ''}" data-act="tab" data-k="work" data-v="craft">Craft</button><button class="${ui.work === 'modules' ? 'on' : ''}" data-act="tab" data-k="work" data-v="modules">Moduly lodí</button></div>`;
  if (ui.work === 'craft') {
    const ids = Object.keys(RECIPES).filter(id => !MODULES[id]);
    const production=new Set(S.production||[]);
    h+=`<div class="card production-focus"><div class="row sp"><div><h2>Order demand</h2><div class="sub">Choose crafted items to feature. About 72% of new orders will include one; the rest request other goods.</div></div><span class="tag">${production.size} selected</span></div>${production.size?`<div class="production-list">${[...production].map(id=>`<span class="chip on">${ITEMS[id].n}</span>`).join('')}</div>`:'<div class="sub">No focus items yet. Tap “Add to orders” on any craftable item below.</div>'}</div>`;
    h += catChips(ids);
    const favs = new Set(S.favorites || []);
    const tile = id => {
      const r = RECIPES[id], it = ITEMS[id], requiredLevel = itemLevel(id), locked = requiredLevel > S.level, can = hasAll(r.in), max = Math.min(...Object.keys(r.in).map(k => Math.floor(inv(k) / r.in[k]))), fav = favs.has(id);
      if (locked) return `<div class="card wtile dim level-locked">${favStar(id, fav)}<div class="row">${icon(id, 1)}<div class="grow"><div class="big">${it.n.toUpperCase()}</div><div class="sub">×${r.out} · ${money(it.v)} · máš ${short(inv(id))}</div></div><span class="tag level-lock-tag">🔒 LEVEL ${requiredLevel}</span></div><div class="sub level-lock-note">Tento recept se odemkne na levelu ${requiredLevel}. Do té doby ho nelze vyrobit ani přidat do zakázek.</div></div>`;
      return `<div class="card wtile ${can ? '' : 'dim'}">${favStar(id, fav)}<div class="row">${icon(id, 1)}<div class="grow"><div class="big">${it.n.toUpperCase()}</div>
        <div class="sub">×${r.out} · ${money(it.v)} · máš ${short(inv(id))}</div></div><span class="tag">LEVEL ${requiredLevel}+</span></div>
        ${needHtml(r.in)}${rawHtml(id)}<div class="btns" style="margin-top:6px"><button class="btn sm ${can ? 'or' : 'off'}" data-act="craft" data-id="${id}" data-n="1">×1</button>
        <button class="btn sm ${max >= 2 ? '' : 'off'}" data-act="craft" data-id="${id}" data-n="${Math.max(1, max)}">MAX ${max > 0 ? max : ''}</button><button class="btn sm ${production.has(id)?'or':'ghost'} production-toggle" data-act="productionToggle" data-id="${id}">${production.has(id)?'In order rotation ✓':'Add to orders'}</button></div></div>`;
    };
    const shown = ids.filter(id => !ui.wcat || (ui.wcat === 'favorites' ? favs.has(id) : ITEMS[id].t === ui.wcat));
    const favShown = shown.filter(id => favs.has(id)).sort((x, y) => S.favorites.indexOf(x) - S.favorites.indexOf(y)), regular = shown.filter(id => !favs.has(id));
    h += '<div class="wgrid">';
    if (favShown.length) h += `<div class="sec" style="grid-column:1/-1">★ Oblíbené</div>${favShown.map(tile).join('')}`;
    let lastT = ''; for (const id of regular) { const t = ITEMS[id].t; if (t !== lastT) { lastT = t; h += `<div class="sec">${t}</div>`; } h += tile(id); }
    if (!shown.length) h += `<div class="empty" style="grid-column:1/-1">${ui.wcat === 'favorites' ? 'Zatím nemáš žádné oblíbené recepty. Označ je hvězdičkou.' : 'V této kategorii nic není.'}</div>`;
    h += '</div>';
  } else if(ui.work==='modules') {
    h+=`<div class="sub" style="margin-bottom:10px">Vyrob moduly a nasaď je na lodi ve Flotile v sekci Lodě. Každý typ má 10 úrovní.</div>`;
    const mf=S.favorites||[];
    for(const id of Object.keys(MODULES).sort((x,y)=>mf.includes(y)-mf.includes(x))){const r=RECIPES[id],it=ITEMS[id],can=hasAll(r.in),requiredLevel=itemLevel(id),locked=requiredLevel>S.level;const kind=MODULES[id].slot;
      h+=`<div class="card wtile ${can&&!locked?'':'dim'}">${favStar(id,mf.includes(id))}<div class="row">${icon(id)}<div class="grow"><div class="big">${it.n.toUpperCase()}</div><div class="sub">${{shield:'Zvyšuje štít a odolnost',cargo:'Zvyšuje nákladní prostor',weapon:'Zvyšuje útok a těžební výkon'}[kind]} · máš ${inv(id)}</div></div><span class="tag">${locked?`🔒 LEVEL ${requiredLevel}`:`LEVEL ${requiredLevel}+`}</span></div>
      ${locked?`<div class="sub level-lock-note">Odemkne se na levelu ${requiredLevel}.</div>`:`${rawHtml(id)}<div class="row sp" style="margin-top:8px">${needHtml(r.in)}<button class="btn sm ${can?'or':'off'}" data-act="craft" data-id="${id}" data-n="1">Vyrobit</button></div>`}</div>`;
    }
  }
  v.innerHTML = h;
};

SCREENS.shop = v => {
  let h = `<div class="hd"><div><h1>Obchod</h1><div class="sub">LODĚ · UPGRADY · TRH · TOKENY</div></div></div>
    <div class="tabs">${[['ships', 'Lodě'], ['upg', 'Upgrady'], ['mkt', 'Trh'], ['tok', 'Tokeny'], ['tech', 'Technologie']].map(([k, n]) => `<button class="${ui.shop === k ? 'on' : ''}" data-act="tab" data-k="shop" data-v="${k}">${n}</button>`).join('')}</div>`;
  if (ui.shop === 'ships') {
    h+=`<div class="tabs">${[['cargo','Nákladní'],['defense','Obranné'],['mining','Těžební'],['mothership','Mateřské lodě']].map(([r,n])=>`<button class="${ui.shipRole===r?'on':''}" data-act="tab" data-k="shipRole" data-v="${r}">${n}</button>`).join('')}</div>`;
    for (const b of SHIPS.filter(x=>x.capital?ui.shipRole==='mothership'&&x.role==='cargo':x.role===ui.shipRole)) {
      const own = b.capital ? S.ships.filter(s=>s.mk===b.mk).length : S.ships.filter(s => s.mk === b.mk&&s.role===b.role).length, requiredLevel = shipRequiredLevel(b.mk), locked = S.level < requiredLevel, can = !locked && S.money >= b.price && S.tokens >= b.tok&&!(b.capital&&own);
      h += `<div class="card ${can || b.price === 0 && !locked ? '' : 'dim'}"><div class="row"><div class="ic art ship big46"><span style="position:absolute;top:1px;left:3px;font-size:9px;font-weight:800">Mk${b.mk}</span>${SPACECO_ART.shipArt(b.mk, SPACECO_THEME.accent, b.capital ? 'cargo' : b.role)}</div>
        <div class="grow"><div class="row sp"><div class="big">${b.n.toUpperCase()}</div>${own ? `<span class="tag w">MÁŠ ${own}×</span>` : ''}</div>
        <div class="sub" style="line-height:1.6">RYCHLOST ×${b.spd.toFixed(2)} · NOSNOST ${short(b.cap)} kg<br>TRUP ${b.hull} · ODOLNOST ${b.arm} · ÚTOK ${b.atk} · PALIVO ×${b.fuel.toFixed(2)}</div></div></div>
      <div class="row sp" style="margin-top:8px"><b class="big">${b.price ? money(b.price) : 'ZDARMA'}${b.tok ? ` <span class="or">+ ${b.tok}◈</span>` : ''}</b>
        <span class="tag ${locked?'r':'w'}">${locked ? `🔒 LEVEL ${requiredLevel}` : `LEVEL ${requiredLevel}+`}</span>
        <button class="btn sm ${locked || b.price === 0 || !can ? 'off' : 'or'}" data-act="buyShip" data-mk="${b.mk}" data-role="${b.capital?'cargo':b.role}" ${locked || b.price === 0 || !can ? 'disabled' : ''}>${locked ? `Od ${requiredLevel}. levelu` : b.price === 0 ? 'Startovní' : b.capital&&own ? 'Zakoupeno' : 'Koupit'}</button></div></div>`;
    }
  } else if (ui.shop === 'upg') {
    if (ui.fleet == null || !S.ships.find(s => s.id === ui.fleet)) ui.fleet = S.ships[0].id;
    const s = S.ships.find(x => x.id === ui.fleet), st = stats(s);
    h += `<div class="btns" style="margin-bottom:10px">${S.ships.map(x => `<button class="btn sm ${x.id === ui.fleet ? '' : 'ghost'}" data-act="fleet" data-id="${x.id}">${shipName(x)}</button>`).join('')}</div>
      <div class="card sel"><div class="big shipbig">${shipIc(s,1)}<span>${shipName(s)}</span></div><div class="sub" style="line-height:1.6">RYCHLOST ×${st.spd.toFixed(2)} · NOSNOST ${short(st.cap)} kg · PALIVO ×${st.fuel.toFixed(2)}<br>TRUP ${st.hullMax} · ODOLNOST ${st.arm} · ÚTOK ${st.atk.toFixed(0)}</div>
      ${s.m ? '<div class="or" style="font-size:10px;margin-top:6px">Loď je na cestě – upgrade po návratu.</div>' : ''}</div>`;
    for (const k of Object.keys(UPG)) {
      const u = UPG[k], lvl = s.up[k], max = lvl >= UPG_MAX;
      let body = '';
      if (!max) { const need = upMats(k, lvl + 1), cost = upMoney(s, lvl + 1), ok = hasAll(need) && S.money >= cost && !s.m;
        body = `<div class="row sp" style="margin-top:8px">${needHtml(need)}<button class="btn sm ${ok ? 'or' : 'off'}" data-act="upgrade" data-k="${k}">${money(cost)}</button></div>`; }
      h += `<div class="card dim"><div class="row sp"><div><h2>${u.n}</h2><div class="sub">${u.d}</div></div><div class="big ${max ? 'or' : ''}">${max ? 'MAX' : lvl + '/' + UPG_MAX}</div></div>
        <div class="bar" style="margin-top:8px"><i style="width:${lvl / UPG_MAX * 100}%"></i></div>${body}</div>`;
    }
  } else if (ui.shop === 'tech') {
    h += `<div class="sub" style="margin-bottom:10px">TECHNOLOGIE PLATÍ PRO CELOU FLOTILU. Každou lze vylepšit ${TECH_MAX}×.</div>`;
    for (const k of Object.keys(TECH)) {
      const t = TECH[k], lvl = S.tech[k] || 0, max = lvl >= TECH_MAX;
      let body = '';
      if (!max) {
        const cost = t.cost[lvl], mats = t.mats[lvl], can = S.money >= cost && hasAll(mats);
        body = `<div class="row sp" style="margin-top:8px;align-items:flex-start">${needHtml(mats)}<button class="btn sm ${can ? 'or' : 'off'}" data-act="techUpgrade" data-k="${k}">${money(cost)}</button></div>`;
      }
      h += `<div class="card dim"><div class="row sp"><div><h2>${t.n}</h2><div class="sub">${t.d}</div></div><div class="big ${max ? 'or' : ''}">${max ? 'MAX' : lvl + '/' + TECH_MAX}</div></div><div class="bar" style="margin-top:8px"><i style="width:${lvl / TECH_MAX * 100}%"></i></div>${body}</div>`;
    }  } else if (ui.shop === 'mkt') {
    h += `<div class="sub" style="margin-bottom:10px">CENY KOLÍSAJÍ. PRODEJ ZBOŽÍ V SEKCI SKLAD.</div>`;
    for (const id of MARKET) {
      const it = ITEMS[id], mul = mktMul(id), bp = buyPrice(id);
      h += `<div class="card"><div class="row">${icon(id)}<div class="grow"><div class="row sp"><div class="big">${it.n.toUpperCase()}</div><div class="big">${money(bp)}</div></div>
        <div class="row sp" style="font-size:10px;margin-top:3px"><span class="mut">máš ${short(inv(id))} · ${it.w} kg/ks</span><span class="${mul > 1 ? 'bad' : 'ok'}">${mul > 1 ? '▲' : '▼'} ${Math.round((mul - 1) * 100)} %</span></div></div></div>
        <div class="btns" style="margin-top:8px">${[1, 10, 50].map(n => `<button class="btn sm ${S.money >= bp * n ? '' : 'off'}" data-act="buy" data-id="${id}" data-n="${n}">+${n}</button>`).join('')}</div></div>`;
    }
  } else {
    h += `<div class="sub" style="margin-bottom:10px">VZÁCNÉ TOKENY ◈ – ZÍSKÁŠ JE ZA RIZIKOVÉ ZAKÁZKY A OBČAS PŘI TĚŽBĚ ROPADIA.</div>`;
    for (const t of TOKEN_SHOP.filter(x => !x.chest)) {
      const cost = t.cost, can = S.tokens >= cost;
      h += `<div class="card"><div class="row sp"><div class="grow"><div class="big">${t.n.toUpperCase()}</div><div class="sub">${t.d}</div></div>
        <button class="btn sm ${can ? 'or' : 'off'}" data-act="tokBuy" data-id="${t.id}">${cost + ' ◈'}</button></div></div>`;
    }
    h += `<div class="sec">Bedny · otevřeš je ve Skladu</div>`;
    for (const t of TOKEN_SHOP.filter(x => x.chest)) {
      const cid = Object.keys(t.give)[0], col = ITEMS[cid].c, cost = t.cost;
      h += `<div class="card" style="border-color:${col}"><div class="row sp"><div class="row grow">${icon(cid)}<div class="grow"><div class="big" style="color:${col}">${t.n.toUpperCase()}</div><div class="sub">${t.d} · máš ${short(inv(cid))}</div></div></div>
        <div class="btns" style="margin:0"><button class="btn sm ${S.tokens >= cost ? 'or' : 'off'}" data-act="tokBuy" data-id="${t.id}" data-n="1">${cost} ◈</button><button class="btn sm ${S.tokens >= cost * 5 ? '' : 'off'}" data-act="tokBuy" data-id="${t.id}" data-n="5">×5 · ${cost * 5} ◈</button></div></div></div>`;
    }
  }
  v.innerHTML = h;
};

SCREENS.inv = v => {
  const ids = Object.keys(ITEMS), favorites=new Set(S.favorites||[]), types=[...new Set(ids.map(k=>ITEMS[k].t))]; let val = 0, wt = 0;
  for (const k of ids) { val += inv(k) * ITEMS[k].v; wt += inv(k) * ITEMS[k].w; }
  const filter=ui.inventoryFilter||'all', shown=ids.filter(k=>filter==='all'||(filter==='favorites'?favorites.has(k):ITEMS[k].t===filter));
  let h = `<div class="hd"><div><h1>Sklad</h1><div class="sub">HODNOTA ${money(val)} · ${kg(wt)}</div></div><span class="tag">${ids.filter(k => inv(k)).length}/${ids.length}</span></div>`;
  const invFilters=[['all','Vše'],['favorites','★ Oblíbené'],...types.map(t=>[t,t])];
  h+=`<div class="inventory-filters">${invFilters.map(([k,n])=>{const count=k==='all'?ids.length:k==='favorites'?ids.filter(id=>favorites.has(id)).length:ids.filter(id=>ITEMS[id].t===k).length;return `<button class="chip ${filter===k?'on':''}" data-act="inventoryFilter" data-v="${k}">${n} · ${count}</button>`}).join('')}</div>`;
  const card=k=>{const it=ITEMS[k],n=inv(k),fav=favorites.has(k);return `<div class="cell inventory-cell ${n?'':'zero'} ${it.t==='bedna'?'chest-item':''}" ${it.t==='bedna'?`style="--chest-color:${it.c}"`:''}><button class="item-fav ${fav?'on':''}" data-act="favoriteItem" data-id="${k}" aria-label="${fav?'Odebrat z oblíbených':'Přidat do oblíbených'}" title="${fav?'Oblíbená položka':'Přidat do oblíbených'}">★</button><div class="row">${icon(k,true)}<div class="grow"><div class="nm">${it.n.toUpperCase()}</div><div class="mut" style="font-size:9px">${it.t} · ${it.w} kg</div></div></div>
      <div class="row sp"><div class="ct">${short(n)}</div><div class="mut" style="font-size:10px">${it.v?money(sellPrice(k))+'/ks':'—'}</div></div>
      ${it.t==='bedna'?(n?`<div class="chest-open-options">${[1,3,5].map(q=>`<button class="btn sm ${n>=q?'or':'ghost'}" data-act="openChest" data-id="${k}" data-n="${q}" ${n>=q?'':'disabled'}>${q}×</button>`).join('')}<button class="btn sm or" data-act="openChest" data-id="${k}" data-n="all">Vše</button></div>`:''):(n&&it.v?`<div class="btns"><button class="btn sm ghost" data-act="sell" data-id="${k}" data-n="1">Prodat 1</button><button class="btn sm ghost" data-act="sell" data-id="${k}" data-n="${n}">Vše</button></div>`:'')}</div>`};
  const itemOrder=(a,b)=>(ITEMS[a].r||0)-(ITEMS[b].r||0)||(ITEMS[a].v||0)-(ITEMS[b].v||0)||a.localeCompare(b);
  const favShown=shown.filter(k=>favorites.has(k)).sort(itemOrder),regular=shown.filter(k=>!favorites.has(k));
  h+='<div class="grid">';
  if(favShown.length)h+=`<div class="sec inventory-section" style="grid-column:1/-1">★ Oblíbené</div>${favShown.map(card).join('')}`;
  for(const type of types){const group=regular.filter(k=>ITEMS[k].t===type).sort(itemOrder);if(group.length)h+=`<div class="sec inventory-section" style="grid-column:1/-1">${type}</div>${group.map(card).join('')}`;}
  if(!shown.length)h+=`<div class="empty inventory-empty">${filter==='favorites'?'Zatím nemáš žádné oblíbené položky. Označ je hvězdičkou.':'V této kategorii zatím nic není.'}</div>`;
  h += `</div><div class="sec">Statistiky</div><div class="log"><div>Doručeno zakázek: <b>${S.stats.delivered}</b></div><div>Vyděláno z objednávek: <b>${money(S.stats.earned)}</b></div><div>Sestřelených nepřátel: <b>${S.stats.kills}</b></div><div>Vytěženo jednotek: <b>${S.stats.mined}</b></div></div>
    <div class="btns" style="margin-top:14px"><button class="btn sm ghost" data-act="reset">Smazat postup</button></div>
    <div class="sub" style="margin-top:10px">SPACE.CO · hra se ukládá automaticky v telefonu</div>`;
  v.innerHTML = h;
};

/* ---------------- akce ---------------- */
const ACT = {
  nav: d => { if (d.s === 'ships' || d.s === 'fleet') { d = {s: 'map'}; if (!ui.fleetPage) ui.fleetPage = 'ships'; } ui.screen = d.s; render(); $('#view').scrollTop = 0; },
  mainMenu: () => showMainMenu(),
  tab: d => { ui[d.k] = d.v; render(); },
  fleet: d => { ui.fleet = +d.id; render(); },
  shipFold: d => { ui.shipOpen = ui.shipOpen || {}; ui.shipOpen[d.id] = !ui.shipOpen[d.id]; render(); },
  mergePrompt: d => mergePrompt(+d.mk,d.role),
  mergeConfirm: d => mergeShips(+d.mk,d.role),
  ship3d: d => openShip3d(+d.id),
  ship3dRole: d => {if(ship3dId!=null)openShip3d(ship3dId,d.role);},
  fleetFilter: d => { ui.fleetFilter=d.v||'all'; render(); },
  close: () => closeModal(),
  creativeQty: d => { creativeQty = +d.n; document.querySelectorAll('[data-act=creativeQty]').forEach(b => b.className = 'btn sm ' + (+b.dataset.n === creativeQty ? 'or' : 'ghost')); },
  creativeMoney: d => { if (!S) return; S.money += +d.n; save(); sfx('sale'); render(); toast('+' + money(+d.n), 'ok'); },
  creativeTokens: d => { if (!S) return; S.tokens += +d.n; save(); sfx('sale'); render(); toast('+' + d.n + ' ◈', 'ok'); },
  creativeShip: d => { if (!S) return; const b = SHIPS.find(x => x.mk === +d.mk && x.role === d.role); if (!b) return;
    if (b.capital && S.ships.some(s => s.mk === b.mk)) return toast('Tuhle mateřskou loď už máš', 'bad');
    S.ships.push(newShip(b.mk, S.nid++, d.role)); save(); sfx('purchase'); render(); toast('Přidána loď ' + shipName(S.ships[S.ships.length - 1]), 'ok'); },
  creativeGive: d => { if (!S || !ITEMS[d.id]) return; invAdd(d.id, creativeQty); save(); sfx('ui'); const el = document.querySelector(`[data-have="${d.id}"]`); if (el) el.textContent = short(inv(d.id)); render(); },
  tipOff: () => { S.tip = false; render(); },
  filterPlanet: d => { ui.filter = d.id === '' ? null : +d.id; ui.screen = 'orders'; render(); $('#view').scrollTop = 0; },
  battleTarget: d => { if(BATTLE_TARGETS.some(x=>x.id===d.id)){ui.battleTarget=d.id;render();} },
  battleShip: d => {const id=+d.id;if(ui.battleShips.includes(id))ui.battleShips=ui.battleShips.filter(x=>x!==id);else if(S.ships.some(s=>s.id===id&&battleAvailable(s)))ui.battleShips.push(id);render();},
  battleAmmoSet: d => {const id=d.kind==='cannon'?'ammo_cannon':d.kind==='drill'?'ammo_drill':null;if(!id)return;const qty=d.qty==='all'?inv(id):Math.max(0,Math.floor(+d.qty||0));if(qty>inv(id))return; if(d.kind==='cannon')ui.battleAmmoCannon=qty;else ui.battleAmmoDrill=qty;render();},
  battleStart: () => startBattle(),
  orderGo: d => orderModal(+d.id),
  dispatch: d => dispatch(+d.o, +d.s, $$('#modal [data-escort]:checked').map(x=>+x.value)),
  wcat: d => { ui.wcat = d.v || null; render(); },
  productionToggle: d => {const id=d.id;if(!RECIPES[id]||MODULES[id])return;if(itemLevel(id)>S.level)return toast(`Recept se odemkne na levelu ${itemLevel(id)}.`,'bad');S.production=Array.isArray(S.production)?S.production:[];if(S.production.includes(id))S.production=S.production.filter(x=>x!==id);else{S.production.push(id);S.orders.push(genOrder(false,id));}save();render();},
  inventoryFilter: d => { ui.inventoryFilter=d.v||'all'; render(); },
  favoriteItem: d => { const id=d.id;if(!ITEMS[id])return;S.favorites=S.favorites||[];if(S.favorites.includes(id))S.favorites=S.favorites.filter(x=>x!==id);else S.favorites.push(id);save();render(); },
  openChest: d => openChest(d.id,d.n||1),
  craftOrderItem: d => craftOrderItem(+d.o, d.id, +d.n),
  repair: d => { const s = S.ships.find(x => x.id === +d.id); if(!s||s.battleId)return; const st = stats(s), c = Math.ceil((st.hullMax - s.hp) * 1.5);
    if (S.money < c) return toast('Nemáš ' + money(c), 'bad'); S.money -= c; s.hp = st.hullMax; sfx('repair'); toast('Loď opravena', 'ok'); render(); },
  craft: d => { const r = RECIPES[d.id], n = +d.n; if (!r) return; if(itemLevel(d.id)>S.level)return toast(`Recept se odemkne na levelu ${itemLevel(d.id)}.`,'bad'); if (!hasAll(r.in, n)) return; takeAll(r.in, n); invAdd(d.id, r.out * n); addXP(Math.max(2, Math.floor(r.out * n * (1 + (ITEMS[d.id].r || 1) * 0.35))), 'craftění'); sfx('craft'); toast(`Vyrobeno ${r.out * n}× ${ITEMS[d.id].n}`, 'ok'); render(); },
  buyShip: d => { const b = SHIPS.find(x=>x.mk===+d.mk&&x.role===d.role); if (!b||!b.price) return; const requiredLevel=shipRequiredLevel(b.mk); if (S.level < requiredLevel) return toast(`Tuhle loď odemkneš až na levelu ${requiredLevel}.`, 'bad'); if (b.capital&&S.ships.some(s=>s.mk===b.mk)) return toast('Tuhle mateřskou loď už máš', 'bad'); if (S.money < b.price || S.tokens < b.tok) return toast('Nemáš dost prostředků', 'bad');
    S.money -= b.price; S.tokens -= b.tok; S.ships.push(newShip(b.mk, S.nid++,b.role)); sfx('purchase'); toast(`Koupena loď Mk${b.mk} ${b.n}`, 'ok'); log(`Koupena loď <b>Mk${b.mk} ${b.n}</b>`); render(); },
  slotOpen: d => { const s = S.ships.find(x => x.id === +d.id); if (!s || s.m) return toast('Loď je na cestě', 'bad'); sfx('ui'); openModal(slotPickerHtml(s, d.slot)); },
  moduleEquip: d => {const s=S.ships.find(x=>x.id===+d.id),slot=d.slot,id=d.module||null;if(!s||s.m||!shipConfig(s).slots.includes(slot))return;
    if(id&&(!MODULES[id]||MODULES[id].slot!==slot||inv(id)<1))return toast('Modul nelze nasadit','bad');const old=s.modules[slot];if(old===id)return;
    if(id)invAdd(id,-1);if(old)invAdd(old,1);s.modules[slot]=id;
    if(slot==='shield'){const before=stats(s).shieldMax;s.shieldHp=Math.min(before,(s.shieldHp||0)+(before-(MODULES[old]?.level||0)*35));}
    save();sfx('upgrade');toast(id?'Modul nasazen':'Modul odebrán','ok');closeModal();render();},
  shipStyle: d => {const s=S.ships.find(x=>x.id===+d.id),key=d.key,value=d.value;if(!s||!['color','lights','ornament'].includes(key))return;
    s.appearance=Object.assign({color:'#ff5a00',lights:true,ornament:'none'},s.appearance);
    if(key==='color'&&SHIP_PAINTS.some(x=>x[0]===value))s.appearance.color=value;
    else if(key==='lights')s.appearance.lights=value==='true';
    else if(key==='ornament'&&['none','stripe','halo','antenna'].includes(value))s.appearance.ornament=value;
    save();render();},
  upgrade: d => { const s = S.ships.find(x => x.id === ui.fleet); if (!s || s.m) return; const k = d.k, lvl = s.up[k]; if (lvl >= UPG_MAX) return;
    const need = upMats(k, lvl + 1), c = upMoney(s, lvl + 1); if (!hasAll(need) || S.money < c) return toast('Chybí materiál nebo peníze', 'bad');
    const before = stats(s).hullMax; takeAll(need); S.money -= c; s.up[k]++; sfx('upgrade'); s.hp += stats(s).hullMax - before; toast(UPG[k].n + ' → úroveň ' + s.up[k], 'ok'); render(); },
  techUpgrade: d => {
    const t = TECH[d.k], lvl = S.tech[d.k] || 0;
    if (!t || lvl >= TECH_MAX) return;
    const cost = t.cost[lvl], mats = t.mats[lvl];
    if (S.money < cost || !hasAll(mats)) return toast('Chybí materiál nebo peníze', 'bad');
    takeAll(mats); S.money -= cost; S.tech[d.k] = lvl + 1;
    save(); sfx('upgrade'); toast(t.n + ' vylepšeno na úroveň ' + (lvl + 1), 'ok'); render();
  },  buy: d => { const n = +d.n, c = buyPrice(d.id) * n; if (S.money < c) return toast('Nemáš ' + money(c), 'bad'); S.money -= c; invAdd(d.id, n); sfx('purchase'); render(); },
  sell: d => { const n = Math.min(+d.n, inv(d.id)); if (!n) return; const g = sellPrice(d.id) * n; S.money += g; invAdd(d.id, -n); addXP(Math.max(1, Math.min(40, Math.floor(Math.log2(g + 1) * 2))), 'prodej surovin'); sfx('sale'); toast(`Prodáno za ${money(g)}`, 'ok'); render(); },
  tokBuy: d => { const t = TOKEN_SHOP.find(x => x.id === d.id), n = Math.max(1, +d.n || 1), c = t.cost * n;
    if (S.tokens < c) return toast('Nemáš dost tokenů ◈', 'bad');
    S.tokens -= c; sfx('purchase'); for (const k in t.give) invAdd(k, t.give[k] * n); toast('Koupeno: ' + (n > 1 ? n + '× ' : '') + t.n, 'ok'); save(); render(); },
  autoOpen: d => { const s = S.ships.find(x => x.id === +d.id); if (!s || s.m || s.auto || (s.role !== 'mining'&&!isCapital(s))) return; const st = stats(s,'mining');
    openModal(`<div class="row sp"><h1>Auto těžba</h1><button class="btn sm ghost" data-act="close">✕</button></div><div class="sub" style="margin-bottom:10px">${shipName(s)} · vyber rudu, kterou bude loď těžit sama.</div>` +
      [...ROCKS].sort((a,b)=>(ITEMS[a.id].r||0)-(ITEMS[b.id].r||0)||(ITEMS[a.id].v||0)-(ITEMS[b.id].v||0)).map(r => { const rt = autoRate(st, r.id); return `<div class="card"><div class="row sp"><div class="row grow">${icon(r.id)}<div><div class="big">${ITEMS[r.id].n.toUpperCase()}</div><div class="sub">${rt.toFixed(1)} ks/min · ~${money(rt * ITEMS[r.id].v)}/min</div></div></div>
        <button class="btn sm or" data-act="autoStart" data-id="${s.id}" data-ore="${r.id}">Spustit</button></div></div>`; }).join('')); },
  autoStart: d => { const s = S.ships.find(x => x.id === +d.id); if (!s || s.m || s.auto || (s.role !== 'mining'&&!isCapital(s)) || !autoRock(d.ore)) return;
    s.auto = {ore: d.ore, t: Date.now(), carry: 0, tripEnd: 0, total: 0}; sfx('dispatch'); log(`<b>${shipName(s)}</b> začala sama těžit: ${ITEMS[d.ore].n}`);
    closeModal(); toast('Loď těží sama', 'ok'); render(); },
  autoStop: d => { const s = S.ships.find(x => x.id === +d.id); if (!s || !s.auto) return; updateAuto(s, Date.now());
    const a = s.auto, n = Math.floor(a.carry); if (n > 0) { invAdd(a.ore, n); S.stats.mined += n; addXP(Math.max(1, Math.floor(n / 8)), 'automatická těžba'); } s.auto = null;
    toast(n > 0 ? `Loď zastavena, vyloženo ${n}× ${ITEMS[a.ore].n}` : 'Loď zastavena', 'ok'); render(); },
  mineGo: d => { const s = S.ships.find(x => x.id === +d.id); if (!s || s.m || s.auto || (s.role!=='mining'&&!isCapital(s))) return;
    Mining.start(stats(s,'mining'), shipName(s), (haul, tok) => {
      let n = 0, parts = [];
      for (const k in haul) { invAdd(k, haul[k]); n += haul[k]; parts.push(haul[k] + '× ' + ITEMS[k].n); }
      S.tokens += tok; S.stats.mined += n; if (n > 0) addXP(Math.max(2, Math.floor(n / 5)), 'těžení');
      if (n || tok) { toast('Přivezeno: ' + (parts.join(', ') || '') + (tok ? ' +' + tok + ' ◈' : ''), 'ok'); log('Těžba: <b>' + (parts.join(', ') || '—') + '</b>'); }
      render(); }); },
  sellShip: d => { const s = S.ships.find(x => x.id === +d.id); if (!s) return; const why = shipSellBlock(s); if (why) return toast(why, 'bad');
    const v = shipSellValue(s), mods = Object.values(s.modules || {}).filter(Boolean);
    mods.forEach(id => invAdd(id, 1)); S.ships = S.ships.filter(x => x !== s); if (ui.fleet === s.id) ui.fleet = null;
    S.money += v.money; S.tokens += v.tok; sfx('sale'); log(`Prodána loď <b>${shipName(s)}</b> za ${money(v.money)}`); toast(`Prodáno: ${shipName(s)} · +${money(v.money)}${v.tok ? ' +' + v.tok + ' ◈' : ''}`, 'ok'); render(); },
  accent: d => { SPACECO_THEME.set(d.c); sfx('ui'); render(); },
  themeMode: d => { SPACECO_THEME.setMode(d.mode); sfx('ui'); render(); },
  musicToggle: () => { if (window.SPACECO_MUSIC) SPACECO_MUSIC.toggle(); render(); },
  sfxToggle: () => { if (window.SPACECO_SFX) window.SPACECO_SFX.toggle(); render(); },
  redeemCode: () => redeemSecretCode(),
  saveMenu: () => showSaveSlots(),
  reset: () => { if (confirm('Opravdu smazat všechny uložené pozice?')) { try { localStorage.removeItem(SAVE); localStorage.removeItem(SAVES); } catch (e) {} S = null; activeSaveId = null; showSaveSlots(); } }
};
let creativeQty = 1;
function showCreative() {
  const types = {}; for (const id of Object.keys(ITEMS)) (types[ITEMS[id].t || 'ostatní'] = types[ITEMS[id].t || 'ostatní'] || []).push(id);
  const chestIds=Object.keys(ITEMS).filter(id=>ITEMS[id].t==='bedna');
  const chestSec=`<div class="sec">Bedny · přidat do inventáře</div><div class="grid">${chestIds.map(id=>{const it=ITEMS[id];return `<button class="cell" data-act="creativeGive" data-id="${id}" style="text-align:left"><div class="row">${icon(id,1)}<div class="nm grow">${it.n}</div></div><div class="mut" style="font-size:10px">máš <b data-have="${id}">${short(inv(id))}</b></div></button>`;}).join('')}</div>`;
  const sec = Object.entries(types).filter(([t])=>t!=='bedna').map(([t, ids]) => `<div class="sec">${t}</div><div class="grid">${ids.map(id => { const it = ITEMS[id];
    return `<button class="cell" data-act="creativeGive" data-id="${id}" style="text-align:left"><div class="row">${icon(id, 1)}<div class="nm grow">${it.n}</div></div><div class="mut" style="font-size:10px">máš <b data-have="${id}">${short(inv(id))}</b></div></button>`; }).join('')}</div>`).join('');
  const shipBtn = b => `<button class="cell" data-act="creativeShip" data-mk="${b.mk}" data-role="${b.capital ? 'cargo' : b.role}" style="text-align:left"><div class="row"><div class="ic art ship sm">${SPACECO_ART.shipArt(b.mk, SPACECO_THEME.accent, b.capital ? 'cargo' : b.role)}</div><div class="nm grow">${b.n}</div></div></button>`;
  const shipSec = [['cargo', 'Nákladní lodě'], ['defense', 'Obranné lodě'], ['mining', 'Těžební lodě'], ['capital', 'Mateřské lodě']].map(([r, t]) =>
    `<div class="sec">${t}</div><div class="grid">${SHIPS.filter(b => r === 'capital' ? b.capital && b.role === 'cargo' : !b.capital && b.role === r).map(shipBtn).join('')}</div>`).join('');
  openModal(`<div class="row sp"><div><h1>Kreativní menu</h1><div class="sub">KLIKNI NA PŘEDMĚT PRO PŘIDÁNÍ</div></div><button class="btn sm ghost" data-act="close">✕</button></div>
    <div class="sec">Peníze</div><div class="btns">${[1000, 10000, 100000, 1000000].map(n => `<button class="btn sm or" data-act="creativeMoney" data-n="${n}">+${money(n)}</button>`).join('')}</div>
    <div class="sec">Tokeny</div><div class="btns">${[1, 10, 100, 1000].map(n => `<button class="btn sm or" data-act="creativeTokens" data-n="${n}">+${n}◈</button>`).join('')}</div>
    ${chestSec}${shipSec}<div class="sec">Množství předmětů</div><div class="btns" style="margin:10px 0 0">${[1, 10, 100, 1000].map(n => `<button class="btn sm ${creativeQty === n ? 'or' : 'ghost'}" data-act="creativeQty" data-n="${n}">×${n}</button>`).join('')}</div>${sec}`);
}
function redeemSecretCode() {
  const input = $('#secretCode');
  if (!input) return;
  if (!S) return toast('Nejprve vyber nebo vytvoř uloženou hru.', 'bad');
  const code = input.value.trim().toLowerCase();
  input.value = '';
  if (code === '123(creative)123') return showCreative();
  toast('Tento kód neznám.', 'bad');
}
document.addEventListener('click', e => {
  const menuButton=e.target.closest('[data-main-action]');
  if(menuButton){
    if(menuButton.dataset.mainAction==='play')showSaveSlots();
    else if(menuButton.dataset.mainAction==='settings')openMainSettings();
    else if(menuButton.dataset.mainAction==='exit')exitGame();
    return;
  }
  const sb = e.target.closest('[data-save-action]');
  if (sb) {
    if (sb.dataset.saveAction === 'new') createSave();
    else if (sb.dataset.saveAction === 'load') { const slot = readSaveSlots().find(x => x.id === sb.dataset.id); if (slot) startSave(slot); }
    else if (sb.dataset.saveAction === 'delete') deleteSave(sb.dataset.id);
    return;
  }
  const b = e.target.closest('[data-act]');
  if (b && ACT[b.dataset.act]) { ACT[b.dataset.act](b.dataset, b); return; }
  if (e.target.id === 'modal') closeModal();
});

/* ---------------- vykreslení ---------------- */
function render() {
  if (!S && ui.screen !== 'settings') return;
  const v = $('#view'), st = v.scrollTop;
  SCREENS[ui.screen](v); v.scrollTop = st;
  $$('#nav button').forEach(b => b.classList.toggle('on', b.dataset.s === ui.screen));
  if(S)hud(); updateTimers();
}
function hud() {
  $('#hMoney').textContent = money(S.money); $('#hTok').textContent = '◈ ' + S.tokens;
  const level=Math.max(1,Math.min(MAX_PLAYER_LEVEL,Number(S.level)||1)),need=xpNeeded(level),xp=level>=MAX_PLAYER_LEVEL?need:(Number(S.xp)||0);
  $('#hLevel').textContent=level;$('#hXpText').textContent=level>=MAX_PLAYER_LEVEL?'MAX XP':`${short(xp)} / ${short(need)} XP`;$('#hXpBar').style.width=(level>=MAX_PLAYER_LEVEL?100:Math.min(100,xp/need*100))+'%';
  const nOrd = S.orders.filter(o => itemsHave(o.items)).length, e1 = $('#bOrd'); e1.textContent = nOrd; e1.style.display = nOrd ? 'block' : 'none';
}
function updateTimers() {
  const now = Date.now();
  $$('[data-cd]').forEach(e => e.textContent = mmss(+e.dataset.cd - now));
  $$('[data-pr]').forEach(e => { const [a, b] = e.dataset.pr.split(',').map(Number); e.style.width = clamp((now - a) / (b - a) * 100, 0, 100) + '%'; });
}

/* mapa sluneční soustavy */
function drawMap(t) {
  requestAnimationFrame(drawMap);
  const cv = $('#mapc'); if (!cv || !['map','fleet'].includes(ui.screen)) return;
  const dpr = Math.min(devicePixelRatio || 1, 2), w = cv.clientWidth, h = cv.clientHeight;
  if (!w) return;
  if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h);
  const cx = w / 2, cy = h / 2, R = w / 2 - 14, maxR = 12.4;
  const pos = (r, a) => { const d = Math.sqrt(r / maxR) * R, ang = a * Math.PI / 180; return [cx + Math.cos(ang) * d, cy + Math.sin(ang) * d]; };
  c.lineWidth = 1;
  for (const p of PLANETS) { c.strokeStyle = 'rgba(255,255,255,.07)'; c.beginPath(); c.arc(cx, cy, Math.sqrt(p.r / maxR) * R, 0, 6.283); c.stroke(); }
  // slunce / základna
  const g = c.createRadialGradient(cx, cy, 2, cx, cy, 30); g.addColorStop(0, SPACECO_THEME.rgba(.9)); g.addColorStop(1, 'rgba(255,90,0,0)');
  c.fillStyle = g; c.beginPath(); c.arc(cx, cy, 30, 0, 6.283); c.fill();
  c.fillStyle = SPACECO_THEME.accent; c.beginPath(); c.arc(cx, cy, 8 + Math.sin(t / 500), 0, 6.283); c.fill();
  c.fillStyle = SPACECO_THEME.mode==='light'?'#f4f2ee':'#fff'; c.font = 'bold 8px ui-monospace,monospace'; c.fillText('HQ', cx - 6, cy + 20);
  const now = Date.now();
  // Nepřátelské základny a živé vojenské výpravy
  for(const enemy of BATTLE_TARGETS){const [ex,ey]=pos(enemy.dist,enemy.angle);c.strokeStyle='rgba(255,77,67,.4)';c.lineWidth=1;c.beginPath();c.arc(ex,ey,7,0,6.283);c.stroke();c.fillStyle='#ff594f';c.fillRect(ex-3,ey-3,6,6);c.fillStyle=SPACECO_THEME.mode==='light'?'#49302d':'#ffd4ce';c.font='bold 7px ui-monospace,monospace';c.fillText(enemy.id.toUpperCase(),ex+8,ey+3);}
  for(const b of S.battles||[]){const enemy=BATTLE_TARGETS.find(x=>x.id===b.target);if(!enemy)continue;const [tx,ty]=pos(enemy.dist,enemy.angle);c.strokeStyle='rgba(255,90,65,.72)';c.lineWidth=1.5;c.setLineDash([4,3]);c.beginPath();c.moveTo(cx,cy);c.lineTo(tx,ty);c.stroke();c.setLineDash([]);let f=b.phase==='outbound'?(now-b.t0)/(b.arrival-b.t0):b.phase==='combat'?1:1-(now-(b.returnStarted||b.combatEnd))/(b.returnEnd-(b.returnStarted||b.combatEnd));f=clamp(f,0,1);const [sx,sy]=pos(enemy.dist*f,enemy.angle),pulse=b.phase==='combat'?7+Math.sin(t/90)*2:5;c.fillStyle=b.phase==='combat'?'#ff3d31':'#ffb04a';c.beginPath();c.arc(sx,sy,pulse,0,6.283);c.fill();c.strokeStyle='rgba(255,255,255,.9)';c.beginPath();c.arc(sx,sy,pulse+3,0,6.283);c.stroke();}
  // lodě na zakázkách, jejich doprovod a automatické těžařské lodě
  const shipPositions=new Map();
  for (const s of S.ships) if (s.m && !s.m.escortOf) {
    const m = s.m, p = PLANETS[m.p]; let f = !m.outDone ? (now - m.t0) / (m.tOut - m.t0) : 1 - (now - m.tOut) / (m.tBack - m.tOut); f = clamp(f, 0, 1);
    const [px, py] = pos(p.r, p.a), [fx, fy] = pos(p.r * f, p.a);
    shipPositions.set(s.id,[fx,fy]);
    c.strokeStyle = SPACECO_THEME.rgba(.55); c.setLineDash([3, 4]); c.beginPath(); c.moveTo(cx, cy); c.lineTo(px, py); c.stroke(); c.setLineDash([]);
    c.fillStyle = s.appearance?.color||SPACECO_THEME.accent; c.fillRect(fx - 3.5, fy - 3.5, 7, 7); c.strokeStyle = SPACECO_THEME.accent; c.strokeRect(fx - 5.5, fy - 5.5, 11, 11);
  }
  for(const s of S.ships) if(s.m?.escortOf){const [x,y]=shipPositions.get(s.m.escortOf)||[cx,cy];const shift=(s.id%3-1)*8;c.fillStyle=s.appearance?.color||'#ff5a00';c.beginPath();c.arc(x+shift,y+8,2.7,0,6.283);c.fill();}
  for(const s of S.ships) if(s.auto){const a=(s.id*2.399)%6.283,r=24+(s.id%4)*5,fx=cx+Math.cos(a)*r,fy=cy+Math.sin(a)*r;c.fillStyle=s.appearance?.color||'#ff5a00';c.beginPath();c.arc(fx,fy,3,0,6.283);c.fill();c.strokeStyle=s.appearance?.color||'#ff5a00';c.beginPath();c.arc(fx,fy,5.5,0,6.283);c.stroke();}
  // planety
  for (const p of PLANETS) {
    const [x, y] = pos(p.r, p.a), sel = ui.sel === p.id, rad = 4.2 + (p.sp === 'Člověk' ? 0 : 1);
    if (sel) { c.strokeStyle = SPACECO_THEME.accent; c.lineWidth = 1.5; c.strokeRect(x - 11, y - 11, 22, 22); c.lineWidth = 1; }
    c.fillStyle = p.c; c.beginPath(); c.arc(x, y, rad, 0, 6.283); c.fill();
    if (p.sp === 'Člověk') { c.strokeStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.arc(x, y, rad + 2.5, 0, 6.283); c.stroke(); }
    if (S.orders.some(o => o.p === p.id)) { c.fillStyle = SPACECO_THEME.accent; c.fillRect(x + 5, y - 8, 4, 4); }
    if (sel) { c.fillStyle = SPACECO_THEME.mode==='light'?'#f4f2ee':'#fff'; c.font = 'bold 9px ui-monospace,monospace'; const tx = x > w * .6 ? x - 14 - c.measureText(p.n).width : x + 14; c.fillText(p.n, tx, y + 3); }
  }
}
document.addEventListener('click', e => {
  if (e.target.id !== 'mapc') return;
  const cv = e.target, rc = cv.getBoundingClientRect(), mx = e.clientX - rc.left, my = e.clientY - rc.top, w = rc.width, cx = w / 2, cy = rc.height / 2, R = w / 2 - 14;
  let best = null, bd = 22;
  for (const p of PLANETS) { const d = Math.sqrt(p.r / 12.4) * R, a = p.a * Math.PI / 180, x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d, dd = Math.hypot(x - mx, y - my);
    if (dd < bd) { bd = dd; best = p; } }
  if (best) { ui.sel = best.id; render(); }
});

/* ---------------- hlavní smyčka ---------------- */
function tick() {
  if (!S) return;
  const a0 = tickAuto(), a = tickShips() || (a0 && ui.screen === 'mine'), c = tickOrders(), battleChanged=tickBattles();
  if (ui.screen === 'mine' && !Mining.running && $('#modal').hidden && (ui.dtick = (ui.dtick || 0) + 1) % 4 === 0) render();
  if (a || battleChanged || (c && ui.screen === 'orders' && $('#modal').hidden)) { if ($('#modal').hidden || a || battleChanged) render(); }
  else { hud(); updateTimers(); }
}

function boot() {
  const np = (typeof PLANETS !== 'undefined' ? PLANETS.length : 22), ni = (typeof ITEMS !== 'undefined' ? Object.keys(ITEMS).length : 90);
  const lines = ['SPACE.CO TERMINAL v1.0', 'BIOS CHECK ................. OK', 'MOUNTING CARGO BAY ......... OK', 'ESTABLISHING UPLINK ........ OK',
    'HANDSHAKE WITH RELAY-7 ..... OK', 'DECRYPTING STAR CHARTS ..... OK', 'LOADING FLEET REGISTRY ..... OK', 'SYNCING ' + np + ' PLANETARY NODES . OK',
    'INDEXING ' + ni + ' MATERIALS ..... OK', 'WARMING UP FUSION CORE ..... OK', 'CHARGING SHIELD CAPACITORS . OK', 'CALIBRATING MINING LASERS .. OK',
    'FUELING TRANSPORT SHIPS .... OK', 'CHECKING HULL INTEGRITY ..... OK', 'SCANNING ASTEROID BELTS ..... OK',
    'PRICING MARKET ORDERS ...... OK', 'CONTACTING ALIEN CLIENTS ... OK', 'TRANSLATING ALIEN DIALECTS . OK', 'LOADING CONTRACT BOARD ...... OK',
    'ARMING DEFENSE TURRETS ..... OK', 'ENEMY SIGNATURES DETECTED .. WARN', 'PIRATE ACTIVITY IN SECTOR 4 . WARN', 'ROUTING ESCORT PROTOCOLS .... OK',
    'RESTORING SAVE SLOTS ....... OK', 'APPLYING INTERFACE THEME ... OK', 'STARTING CLOCK ............. OK', 'ALL SYSTEMS NOMINAL', 'READY.'];
  const el = $('#bootlog'), f = $('#bootfill'); let i = 0; const shown = [];
  const iv = setInterval(() => { if(lines[i].includes('WARN'))sfx('blocked');else if(i%3===0)sfx('tick'); shown.push(lines[i++]); if (shown.length > 30) shown.shift(); el.textContent = shown.join('\n') + '\n'; f.style.width = (i / lines.length * 100) + '%';
    if (i >= lines.length) { clearInterval(iv); setTimeout(() => { $('#boot').classList.add('out'); setTimeout(() => { $('#boot').remove(); resetMainMenuIdle(); }, 300); }, 150); } }, 55);
}


// glitchující terminálové texty jen na načítací obrazovce
function startGlitch() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const host = document.getElementById('boot'); if (!host) return;
  const box = document.createElement('div'); box.id = 'glitch'; box.setAttribute('aria-hidden', 'true'); host.appendChild(box);
  const R = n => Math.floor(Math.random() * n), pickOne = a => a[R(a.length)];
  const hex = n => Array.from({length: n}, () => R(16).toString(16)).join('').toUpperCase();
  const pool = [
    () => 'SIGNAL LOST ... RETRY', () => 'UPLINK 0x' + hex(4) + ' DROPPED', () => 'ERR_' + hex(3) + ': PACKET CORRUPT', () => 'RELAY-' + (1 + R(9)) + ' >> NO CARRIER',
    () => 'SCANNING SECTOR ' + (1 + R(22)), () => 'ENEMY SIGNATURE ?? ' + hex(2), () => 'CARGO HASH ' + hex(8), () => 'FLEET REGISTRY SYNC ' + (60 + R(40)) + '%',
    () => 'SHIELD CAP ' + (20 + R(80)) + '% // OK', () => 'WARP COIL TEMP ' + (300 + R(400)) + 'K', () => 'MEM 0x' + hex(6) + ' ' + hex(8), () => 'PIRATES NEAR NODE ' + (1 + R(22)),
    () => 'TRANSLATING ALIEN DIALECT ...', () => 'AUTOPILOT: STANDBY', () => 'DECRYPT ' + hex(12), () => 'SPACE.CO // v1.0 // ' + hex(4),
    () => 'ORBIT DRIFT +' + (R(90) / 10).toFixed(1) + '°', () => 'FUEL LINE PRESSURE ' + (80 + R(40)), () => 'NOISE ' + '▒▓█░'.repeat(2 + R(4)).slice(0, 4 + R(8))
  ];
  const chars = '█▓▒░#$%&@01<>/\\|=+*';
  const scramble = (el, text) => { let i = 0; const iv = setInterval(() => { i++; el.textContent = text.slice(0, Math.floor(i * text.length / 8)) + Array.from({length: Math.max(0, text.length - Math.floor(i * text.length / 8))}, () => chars[R(chars.length)]).join('').slice(0, 6);
    if (i >= 8) { clearInterval(iv); el.textContent = text; } }, 45); };
  function spawn() {
    if (!document.getElementById('boot')) return;
    {
      const n = 1 + R(2);
      for (let k = 0; k < n; k++) {
        const el = document.createElement('div'), t = pickOne(pool)();
        el.className = 'gl' + (R(6) === 0 ? ' big' : '') + (R(3) === 0 ? ' dim' : '');
        el.style.left = (3 + R(55)) + '%'; el.style.top = (8 + R(82)) + '%'; el.style.setProperty('--d', (1.1 + Math.random() * 1.4).toFixed(2) + 's');
        box.appendChild(el); scramble(el, t); if (k === 0) sfx('glitch'); setTimeout(() => el.remove(), 2700);
      }
      if (R(5) === 0) { const sl = document.createElement('div'); sl.className = 'scanline-glitch'; sl.style.top = R(100) + '%'; box.appendChild(sl); setTimeout(() => sl.remove(), 600); }
      if (R(2) === 0) { const b = document.querySelector('#boot .bootname') || document.querySelector('#boot .bootlogo'); if (b) { b.classList.remove('glitching'); void b.offsetWidth; b.classList.add('glitching'); setTimeout(() => b.classList.remove('glitching'), 400); } }
    }
    setTimeout(spawn, 150 + R(350));
  }
  setTimeout(spawn, 250);
}

document.addEventListener('input', e => { if (e.target.id === 'musicVol' && window.SPACECO_MUSIC) SPACECO_MUSIC.setVol(e.target.value / 100); if(e.target.id==='battleAmmoCannon')ui.battleAmmoCannon=Math.max(0,Math.floor(+e.target.value||0));if(e.target.id==='battleAmmoDrill')ui.battleAmmoDrill=Math.max(0,Math.floor(+e.target.value||0)); });
document.addEventListener('change', e => { if (e.target.matches && e.target.matches('[data-escort]')) refreshChances(); if(e.target.matches&&e.target.matches('[data-battle-role]')){ui.battleRoles[e.target.dataset.battleRole]=e.target.value;render();} });
function init() {
  readSaveSlots();
  showMainMenu();
  boot();
  startGlitch();
  ['pointermove','pointerdown','keydown','touchstart'].forEach(type=>document.addEventListener(type,resetMainMenuIdle,{passive:true}));
  setInterval(tick, 500); setInterval(save, 4000);
  addEventListener('pagehide', save);
  document.addEventListener('visibilitychange', () => { if (document.hidden) save(); else tick(); });
  requestAnimationFrame(drawMap);
  window.SPACECO = {get state() { return S; }, render, ui};
}
document.addEventListener('DOMContentLoaded', init);
})();
