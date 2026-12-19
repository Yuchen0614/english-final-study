# -*- coding: utf-8 -*-
"""題庫：q(cat, unit, sentence, options, ans_index, explanation, star=False)
cat: vocab / phrase / grammar / wordform / reading
sentence 裡的 ___ 會畫成空格。
"""

QUIZ = []

def q(cat, unit, sent, opts, ans, exp, star=False):
    assert len(opts) == 4, sent
    assert 0 <= ans < 4, sent
    QUIZ.append({
        "cat": cat, "unit": unit, "q": sent, "o": opts, "a": ans,
        "e": exp, "star": star,
    })

# ================================================================
# ★ 老師 12/19 洩題 16 組選項（68 題）
# ================================================================

# --- 組 1：turn down / fit in / call off / grow up ---
q("phrase", "7", "When my family moved to Taichung, it took me a few months to ___ at my new school.",
  ["turn down", "fit in", "call off", "grow up"], 1,
  "fit in = 融入、和別人合得來（fit in at school / with people）。grow up 是「長大」，主詞是人，後面不接 at my new school 這種「融入」語意。", True)
q("phrase", "7", "The outdoor concert was ___ because of the heavy rain.",
  ["turned down", "fitted in", "called off", "grown up"], 2,
  "call off = cancel 取消，常被動：was called off。turn down 是「拒絕（提議、工作）」或「把音量調低」。", True)
q("phrase", "7", "My grandfather ___ in a small fishing village before he became a teacher.",
  ["turned down", "fit in", "called off", "grew up"], 3,
  "grow up in + 地方 = 在某地長大。", True)
q("phrase", "7", "She ___ the job offer because the company offered too little money.",
  ["turned down", "fit in", "called off", "grew up"], 0,
  "turn down an offer / a job = 拒絕（提議、工作）。另一個意思是「把音量調低」：turn it down。", True)

# --- 組 2：absorptions / Emissions / Consumptions / Reduction ---
q("wordform", "8", "Factories release large amounts of carbon ___ into the air every day.",
  ["absorptions", "emissions", "consumptions", "reduction"], 1,
  "emission 排放（氣體、污染物），常複數 emissions；carbon emissions = 碳排放。", True)
q("wordform", "8", "The ___ of plastic bags dropped sharply after the city banned them.",
  ["absorption", "emission", "consumption", "reduction"], 2,
  "consumption 消耗量；the consumption of plastic bags = 塑膠袋的使用量。", True)
q("wordform", "8", "The city has set a target for a 30% ___ in greenhouse gases by 2030.",
  ["absorptions", "emissions", "consumptions", "reduction"], 3,
  "a reduction in + 名詞 = 在…的減少；30% reduction in greenhouse gases。", True)
q("wordform", "8", "Plants need water for the ___ of nutrients from the soil.",
  ["absorption", "emission", "consumption", "reduction"], 0,
  "absorption 吸收（不可數）；absorb (v.) → absorption (n.)。老師清單寫 absorptions，應是筆誤，這個字不可數。", True)

# --- 必考片語：cut down on ---
q("phrase", "8", "The doctor told him to cut down ___ sugar and take more exercise.",
  ["of", "on", "for", "with"], 1,
  "cut down on + 名詞 = 減少攝取或使用。老師筆記上的「cut down of」是筆誤，正確介系詞是 on（也可說 cut back on）。", True)
q("phrase", "8", "If you want to save money, you should cut down ___ eating out.",
  ["of", "on", "for", "to"], 1,
  "cut down on + V-ing = 減少做某事。", True)
q("phrase", "8", "They had to cut ___ the old tree because it was dangerous.",
  ["down", "on", "off", "out"], 0,
  "cut down 單獨用 = 砍倒（樹）；cut down on 才是「減少」。", True)

# --- 組 3：Collect / Organize / Decorate / Demolish ---
q("vocab", "7", "The city plans to ___ the old factory and build a park there.",
  ["Collect", "Organize", "Decorate", "Demolish"], 3,
  "demolish = 拆除（建築）。", True)
q("vocab", "7", "The school asked students to ___ plastic waste on the beach.",
  ["collect", "organize", "decorate", "demolish"], 0,
  "collect = 收集（垃圾、資料）。", True)
q("vocab", "7", "Volunteers ___ the community center with paintings made by local students.",
  ["collected", "organized", "decorated", "demolished"], 2,
  "decorate … with … = 用…裝飾…。", True)
q("vocab", "7", "Our teacher told us to ___ our notes by topic before the exam.",
  ["collect", "organize", "decorate", "demolish"], 1,
  "organize = 整理、組織（按主題整理筆記）。", True)

# --- 組 4：Permit / Profit / Impact / Access ---
q("vocab", "7", "The new hotel has had a big ___ on the local economy.",
  ["permit", "profit", "impact", "access"], 2,
  "have an impact on … = 對…有影響。", True)
q("vocab", "7", "Students have free ___ to all the online databases in the library.",
  ["permit", "profit", "impact", "access"], 3,
  "have access to … = 有使用…的權利／可取得…。", True)
q("vocab", "7", "You need a ___ from the city government before you can build a fence here.",
  ["permit", "profit", "impact", "access"], 0,
  "permit (n.) = 許可證；permit (v.) = 允許。", True)
q("vocab", "7", "The company made a ___ of more than one million dollars this year.",
  ["permit", "profit", "impact", "access"], 1,
  "make a profit = 賺錢、獲利。", True)

# --- 組 5：Sustainable / Accessible / Temporary / Predictable ---
q("vocab", "8", "The new library entrance is fully ___ to people in wheelchairs.",
  ["sustainable", "accessible", "temporary", "predictable"], 1,
  "accessible = 可到達的、無障礙的；be accessible to …。", True)
q("vocab", "8", "We need a ___ solution—one that will still work 20 years from now.",
  ["sustainable", "accessible", "temporary", "predictable"], 0,
  "sustainable = 永續的、可持續的（能長久維持）。", True)
q("vocab", "8", "The shuttle bus is only a ___ service; the new station opens next year.",
  ["sustainable", "accessible", "temporary", "predictable"], 2,
  "temporary = 暫時的、臨時的（反義 permanent）。", True)
q("vocab", "8", "The ending of the movie was so ___ that I guessed it in five minutes.",
  ["sustainable", "accessible", "temporary", "predictable"], 3,
  "predictable = 可預測的、好猜的；predict (v.) → prediction (n.)。", True)

# --- 組 6：Complaint / Signature / Destination / Replacement ---
q("vocab", "8", "Please put your ___ at the bottom of the form.",
  ["complaint", "signature", "destination", "replacement"], 1,
  "signature = 親筆簽名；sign (v.) 是簽名。", True)
q("vocab", "8", "The hotel room was dirty, so we wrote a letter of ___ to the manager.",
  ["complaint", "signature", "destination", "replacement"], 0,
  "a letter of complaint = 投訴信；complain (v.) → complaint (n.)。", True)
q("vocab", "8", "Taroko Gorge is a popular tourist ___ in Taiwan.",
  ["complaint", "signature", "destination", "replacement"], 2,
  "tourist destination = 旅遊目的地。", True)
q("vocab", "8", "The store gave me a free ___ for the cup that arrived broken.",
  ["complaint", "signature", "destination", "replacement"], 3,
  "replacement = 替代品、更換；replace (v.)。", True)

# --- 組 7：Lead to / Turn off / Fill out / Pick up ---
q("phrase", "7", "Please ___ the lights when you leave the classroom.",
  ["lead to", "turn off", "fill out", "pick up"], 1,
  "turn off = 關掉（電燈、電視）。", True)
q("phrase", "7", "You need to ___ this form before you can see the doctor.",
  ["lead to", "turn off", "fill out", "pick up"], 2,
  "fill out a form = 填寫表格。", True)
q("phrase", "7", "The program helped teenagers ___ new skills such as public speaking.",
  ["lead to", "turn off", "fill out", "pick up"], 3,
  "pick up (skills) = 學會、獲得（技能）。", True)
q("phrase", "7", "Too much stress can ___ serious health problems.",
  ["lead to", "turn off", "fill out", "pick up"], 0,
  "lead to = 導致、帶來（結果）。", True)

# --- 組 8：Investigate / Contribute / Advertise / Postpone ---
q("vocab", "7", "The police are going to ___ the cause of the fire.",
  ["investigate", "contribute", "advertise", "postpone"], 0,
  "investigate = 調查（案件、原因）。", True)
q("vocab", "7", "Because of the typhoon, the school decided to ___ the sports day until next month.",
  ["investigate", "contribute", "advertise", "postpone"], 3,
  "postpone = 延期、延後（= put off）。", True)
q("vocab", "7", "Every student can ___ to the school garden by bringing seeds or plants.",
  ["investigate", "contribute", "advertise", "postpone"], 1,
  "contribute to … = 為…做出貢獻／捐贈。", True)
q("vocab", "7", "The company spent millions of dollars to ___ its new phone on TV.",
  ["investigate", "contribute", "advertise", "postpone"], 2,
  "advertise = 登廣告、宣傳。", True)

# --- 組 9：Pick up / Call off / Check out / Bring about ---
q("phrase", "7", "The meeting was ___ because the manager was sick.",
  ["picked up", "called off", "checked out", "brought about"], 1,
  "call off = cancel 取消（被動 was called off）。", True)
q("phrase", "7", "The new policy has ___ big changes in the way people shop.",
  ["picked up", "called off", "checked out", "brought about"], 3,
  "bring about change = 帶來、促成改變。", True)
q("phrase", "7", "Let's ___ that new café near the station this weekend.",
  ["pick up", "call off", "check out", "bring about"], 2,
  "check out = 去看看、查看（口語）。", True)
q("phrase", "7", "I have to ___ my sister at the airport at 6 p.m.",
  ["pick up", "call off", "check out", "bring about"], 0,
  "pick up = 接送（某人）；也可指「撿起」或「學會」。", True)

# --- 組 10：notify / Resolve / Consume / Expand ---
q("vocab", "8", "Please ___ the office immediately if your phone number changes.",
  ["notify", "resolve", "consume", "expand"], 0,
  "notify = 通知（= inform）；notification (n.)。", True)
q("vocab", "8", "The two sides finally ___ their disagreement after a long talk.",
  ["notified", "resolved", "consumed", "expanded"], 1,
  "resolve a disagreement = 解決歧見；resolution (n.)。", True)
q("vocab", "8", "Old refrigerators ___ a lot more electricity than new ones.",
  ["notify", "resolve", "consume", "expand"], 2,
  "consume = 消耗（電力、資源）；consumption (n.)。", True)
q("vocab", "8", "The company plans to ___ its business into Southeast Asia next year.",
  ["notify", "resolve", "consume", "expand"], 3,
  "expand = 擴張、擴大；expansion (n.)。", True)

# --- 組 11：代名詞位置 ---
q("grammar", "7", "The music is too loud. Could you turn ___?",
  ["down them", "down it", "them down", "it down"], 3,
  "可分離片語動詞遇到代名詞，代名詞一定要放中間：turn it down。turn down it、down it 都是錯的。", True)
q("grammar", "7", "These two fans are noisy. Please turn ___.",
  ["down them", "down it", "them down", "it down"], 2,
  "複數用 them，放中間：turn them down。（down them ✗）", True)
q("grammar", "7", "I can't hear you—the radio is too loud. Can you turn ___?",
  ["down it", "it down", "down them", "them down"], 1,
  "turn it down = 把音量調低。代名詞 it 放在 turn 和 down 中間。", True)

# --- 組 12：Will ease / Eases / Worsening / Will worsen ---
q("grammar", "8", "Experts say the new metro line ___ traffic problems in the city.",
  ["will ease", "eases", "worsening", "will worsen"], 0,
  "預測未來用 will + 原形；ease 是動詞「緩解、減輕」。", True)
q("grammar", "8", "If the city builds more bike lanes, traffic jams ___.",
  ["will ease", "eases", "worsening", "will worsen"], 0,
  "第一條件句：if 子句用現在式 builds，主要子句用 will + 原形。", True)
q("grammar", "8", "Air quality ___ if factories keep burning coal.",
  ["will ease", "eases", "worsening", "will worsen"], 3,
  "worsen = 惡化；if 子句 keep 是現在式，主要子句用 will worsen。", True)
q("grammar", "8", "The problem is ___ every day, so the government must act now.",
  ["will ease", "eases", "worsening", "will worsen"], 2,
  "is + V-ing 現在進行式：is worsening（正在惡化）。", True)
q("grammar", "8", "This new medicine ___ the pain quickly.",
  ["will ease", "eases", "worsening", "will worsen"], 1,
  "描述一般事實，主詞第三人稱單數 → eases。", True)

# --- 組 13：hang up on / hang out with / hang back from / hang on to ---
q("phrase", "7", "On weekends, I like to ___ my friends at the mall.",
  ["hang up on", "hang out with", "hang back from", "hang on to"], 1,
  "hang out with = 和…出去玩、閒逛。", True)
q("phrase", "7", "It's rude to ___ someone just because you are angry.",
  ["hang up on", "hang out with", "hang back from", "hang on to"], 0,
  "hang up on someone = 掛斷某人的電話（不禮貌）。", True)
q("phrase", "7", "Don't throw those old photos away—___ them; you might want them someday.",
  ["hang up on", "hang out with", "hang back from", "hang on to"], 3,
  "hang on to = 保留、留住；也可指「抓緊」。", True)
q("phrase", "7", "She tends to ___ new activities because she is shy.",
  ["hang up on", "hang out with", "hang back from", "hang on to"], 2,
  "hang back from = 退縮、猶豫不參與。", True)

# --- 組 14：unless / so / although / since ---
q("grammar", "8", "___ you finish your homework, you can't go out to play.",
  ["Unless", "So", "Although", "Since"], 0,
  "Unless = if … not（除非）。", True)
q("grammar", "8", "___ it was raining heavily, we still decided to go hiking.",
  ["Unless", "So", "Although", "Since"], 2,
  "Although = 雖然（讓步），後面不能再加 but。", True)
q("grammar", "8", "It was getting late, ___ we decided to take a taxi home.",
  ["unless", "so", "although", "since"], 1,
  "so = 所以（表示結果），前面常用逗號。", True)
q("grammar", "8", "___ you're already here, why don't you stay for dinner?",
  ["Unless", "So", "Although", "Since"], 3,
  "Since = 既然（＝because）；也可表示「自從」。", True)
q("grammar", "8", "You will miss the bus ___ you leave right now.",
  ["unless", "so", "although", "since"], 0,
  "unless = 除非；unless you leave right now = 除非你現在出發。", True)

# --- 組 15：At / On / For / In ---
q("grammar", "7", "The final exam is ___ Monday morning.",
  ["At", "On", "For", "In"], 1,
  "on + 特定某一天（或某天的上午/下午/晚上）：on Monday morning。", True)
q("grammar", "7", "Let's meet ___ 5:30 in front of the library.",
  ["At", "On", "For", "In"], 0,
  "at + 時刻：at 5:30。", True)
q("grammar", "8", "___ example, the Baywalk is one of Manila's must-see attractions.",
  ["At", "On", "For", "In"], 2,
  "For example = 例如（固定片語）。", True)
q("grammar", "8", "The world's population will reach 10 billion ___ about 20 years.",
  ["at", "on", "for", "in"], 3,
  "in + 一段時間 = …之後：in about 20 years（大約 20 年後）。", True)

# --- 組 16：Launches / Launching / Will cancel / Cancels ---
q("grammar", "8", "If the city ___ a bike-share program, traffic will improve.",
  ["launches", "launching", "will cancel", "cancels"], 0,
  "if 子句用現在簡單式，主詞 the city 第三人稱單數 → launches。", True)
q("grammar", "8", "If it rains tomorrow, the school ___ the outdoor concert.",
  ["launches", "launching", "will cancel", "cancels"], 2,
  "主要子句用 will + 原形 → will cancel。", True)
q("grammar", "8", "If the company ___ the plan, many workers will lose their jobs.",
  ["launches", "launching", "will cancel", "cancels"], 3,
  "if 子句用現在式，主詞 the company 第三人稱單數 → cancels。", True)
q("grammar", "8", "___ a new recycling program will cost the city a lot of money.",
  ["Launches", "Launching", "Will cancel", "Cancels"], 1,
  "動名詞當主詞：Launching a new program …（單數動詞 will cost）。", True)

# ================================================================
# Unit 7 單字（非星號）
# ================================================================
q("vocab", "7", "A ___ is a crowded, poor area of a city.", ["suburb", "slum", "avenue", "gallery"], 1, "slum 貧民窟（7C 定義句）。")
q("vocab", "7", "The ___ of a city is the number of people who live there.", ["campaign", "population", "poverty", "eviction"], 1, "population 人口。")
q("vocab", "7", "The city started a ___ to encourage people to recycle.", ["campaign", "eviction", "population", "suburb"], 0, "campaign（宣傳）活動。")
q("vocab", "7", "When you ___ a building, you flatten or destroy it.", ["decorate", "demolish", "design", "display"], 1, "demolish 拆除。")
q("vocab", "7", "An ___ is the process of forcing someone to leave a house or piece of land.", ["eviction", "election", "emission", "edition"], 0, "eviction 驅逐、迫遷。")
q("vocab", "7", "An ___ plan needs a lot of work to be carried out successfully.", ["evident", "ambitious", "temporary", "accessible"], 1, "ambitious 雄心勃勃的（需要很多努力）。")
q("vocab", "7", "Manila is an interesting, ___ place with Spanish, American, and Asian influences.", ["multicultural", "single-minded", "industrial", "temporary"], 0, "multicultural 多元文化的。")
q("vocab", "7", "The night market is ___; there are people and food stalls everywhere.", ["serene", "bustling", "empty", "soft-spoken"], 1, "bustling 熙熙攘攘、熱鬧。")
q("vocab", "7", "The park is quiet and ___ in the early morning.", ["lively", "serene", "bustling", "stressful"], 1, "serene 寧靜的（反義 bustling / lively）。")
q("vocab", "7", "They live in a quiet ___ area on the edge of the city, where there are mostly houses.", ["industrial", "residential", "commercial", "agricultural"], 1, "residential area 住宅區。")
q("vocab", "7", "The old ___ park is now full of factories and warehouses.", ["residential", "industrial", "cultural", "temporary"], 1, "industrial park 工業區。")
q("vocab", "7", "The wide ___ leads directly to the city hall.", ["avenue", "suburb", "gallery", "slum"], 0, "avenue 大道。")
q("vocab", "7", "The city is famous for its art ___ and museums.", ["galleries", "suburbs", "campaigns", "evictions"], 0, "gallery 畫廊（複數 galleries）。")
q("vocab", "7", "The Baywalk is one of the city's must-see ___.", ["attractions", "evictions", "ingredients", "respondents"], 0, "attraction 景點；must-see attraction 必看景點。")
q("vocab", "7", "More and more young families are moving to the ___ to find bigger homes.", ["suburbs", "slum", "downtown", "avenue"], 0, "suburb 郊區（常複數 suburbs）。")
q("vocab", "7", "The city came up with a plan to reduce ___.", ["poverty", "profit", "signature", "destination"], 0, "poverty 貧窮。")
q("vocab", "7", "Meu Rio wanted to ___ citizens to deal with problems in their city.", ["empower", "demolish", "postpone", "advertise"], 0, "empower 賦予能力、使有能力。")
q("vocab", "7", "Alessandra Orofino is an urban ___ from Rio de Janeiro.", ["activist", "accountant", "architect", "athlete"], 0, "activist 行動主義者；urban activist 都市行動主義者。")
q("vocab", "7", "The program was designed to ___ these future leaders.", ["inspire", "consume", "postpone", "advertise"], 0, "inspire 啟發、激勵。")
q("vocab", "7", "Before the program, Shaniyah was very quiet and ___.", ["soft-spoken", "talkative", "ambitious", "predictable"], 0, "soft-spoken 說話輕聲細語的（課文用語）。")
q("vocab", "7", "The program ___ Richard's eyes to environmental and social problems.", ["opened", "closed", "turned", "filled"], 0, "open one's eyes to … = 讓某人看清、意識到…。")
q("vocab", "7", "For Shaniyah, the program was a fun and ___ experience.", ["rewarding", "stressful", "temporary", "predictable"], 0, "rewarding 有回報的、值得的。")
q("vocab", "7", "The growth of the teens ___ the growth of the seeds in the pots.", ["mirrored", "demolished", "postponed", "consumed"], 0, "mirror (v.) = 反映、像鏡子一樣對應（閱讀題考 mirroring ≈ matching）。")
q("vocab", "7", "Some of the herbs the teens planted ___ to week 10.", ["survived", "postponed", "consumed", "advertised"], 0, "survive 存活、撐過。")
q("vocab", "7", "One ___ of the app lets drivers reserve parking spots.", ["feature", "feedback", "footprint", "fridge"], 0, "feature 功能、特色。")
q("vocab", "7", "The team received ___ that the app's maps have too many bright colors.", ["feedback", "feature", "forecast", "footprint"], 0, "feedback 意見回饋（不可數）。")
q("vocab", "7", "The new version creates ___ routes for each driver.", ["personalized", "populated", "polluted", "predicted"], 0, "personalized 個人化的。")
q("vocab", "7", "Driving in heavy traffic can be very ___.", ["stressful", "serene", "vibrant", "temporary"], 0, "stressful 有壓力的。")
q("vocab", "7", "The Baywalk, with its ___ sunset views, is a popular spot.", ["iconic", "industrial", "temporary", "predictable"], 0, "iconic 標誌性的、代表性的。")
q("vocab", "7", "Manila has a ___ food scene with street markets and restaurants.", ["bustling", "serene", "temporary", "soft-spoken"], 0, "bustling food scene 熱鬧的美食圈。")
q("vocab", "7", "You can ___ a parking spot through the app before you arrive.", ["reserve", "consume", "demolish", "postpone"], 0, "reserve 預約、保留。")
q("vocab", "7", "The app helps drivers avoid traffic ___.", ["jams", "lights", "signs", "lanes"], 0, "traffic jam 交通壅塞（可數）。")
q("vocab", "7", "The city is a great place for ___ because there are so many museums and old streets.", ["sightseeing", "parking", "farming", "advertising"], 0, "sightseeing 觀光。")

# ================================================================
# Unit 7 片語（非星號）
# ================================================================
q("phrase", "7", "I think I'd ___ well in Singapore.", ["fit in", "grow up", "look for", "get around"], 0, "fit in well = 很能融入。")
q("phrase", "7", "What do you ___ in a hotel when you travel?", ["look after", "look for", "look forward to", "look up"], 1, "look for 尋找（你找飯店時在意什麼）。")
q("phrase", "7", "It's easy to ___ the city by public transportation.", ["get around", "get along", "get over", "get up"], 0, "get around 四處走動。")
q("phrase", "7", "She ___ well with her neighbors.", ["gets along", "gets around", "gets over", "gets out"], 0, "get along with 和…相處融洽。")
q("phrase", "7", "A fun place to ___ your friends is the riverside park.", ["hang out with", "hang up on", "hang back from", "hang on to"], 0, "hang out with 和…出去玩。")
q("phrase", "7", "I'm really ___ my trip to Japan next month.", ["looking for", "looking forward to", "looking after", "looking up"], 1, "look forward to 期待；to 是介系詞，後面接名詞或 V-ing。")
q("phrase", "7", "We ___ in Dubai on the way to Tokyo.", ["stopped over", "grew up", "hung out", "ended up"], 0, "stop over 中途停留。")
q("phrase", "7", "The city ___ a plan to reduce poverty.", ["came up with", "came down with", "came out of", "came along"], 0, "come up with 想出（計畫、主意）。")
q("phrase", "7", "Kick ___ your visit at one of the city's four main beaches.", ["off", "on", "up", "out"], 0, "kick off 開始（活動）；kick off your visit = 從…開始你的旅程。")
q("phrase", "7", "We eat ___ at least twice a week.", ["out", "in", "up", "over"], 0, "eat out 外食。")
q("phrase", "7", "You can ___ around the Old Town district for hours.", ["wander", "turn", "look", "take"], 0, "wander around 漫步、閒晃。")
q("phrase", "7", "We decided to head ___ the beach before sunset.", ["for", "of", "on", "with"], 0, "head for 前往（head for the beach）。")
q("phrase", "7", "We ___ by an art show at a gallery on our way home.", ["dropped", "filled", "cleaned", "turned"], 0, "drop by 順道拜訪。")
q("phrase", "7", "Whatever you ___ doing, you will have a memorable time.", ["end up", "turn down", "call off", "check out"], 0, "end up + V-ing = 最後結果是…。")
q("phrase", "7", "He ___ old clothes to charity every winter.", ["gives away", "gives up", "gives in", "gives out"], 0, "give away 捐出、送人。")
q("phrase", "7", "The program helped teens ___ skills that would lead to personal growth.", ["pick up", "turn down", "call off", "give away"], 0, "pick up skills = 學會技能。")
q("phrase", "7", "Victoria learned that ___ about change—like growing plants—takes time and effort.", ["bringing", "turning", "calling", "looking"], 0, "bring about change = 促成改變；介系詞後接 V-ing。")
q("phrase", "7", "'Call' means telephone, but 'call ___' means cancel.", ["off", "on", "up", "out"], 0, "call off = cancel 取消（7D TIP 的例子）。")
q("phrase", "7", "We ___ the forms and handed them to the clerk.", ["filled out", "turned down", "called off", "gave away"], 0, "fill out 填寫（表格）。")
q("phrase", "7", "These clothes are too small; why don't you ___?", ["try on them", "try them on", "try them up", "try it on"], 1, "try on 試穿；代名詞放中間 → try them on。")
q("phrase", "7", "Can you ___? I want to sleep.", ["turn off it", "turn it off", "turn it down", "turn down it"], 1, "turn it off = 把它關掉；代名詞放中間。")
q("phrase", "7", "The new policy ___ big changes in education.", ["brought about", "picked up", "called off", "checked out"], 0, "bring about 帶來、促成（brought 是過去式）。")
q("phrase", "7", "The trip was ___ at the last minute because of the storm.", ["called off", "picked up", "checked out", "brought about"], 0, "call off = cancel；被動 was called off。")

# ================================================================
# Unit 8 單字（非星號）
# ================================================================
q("vocab", "8", "Milk, cheese, and yogurt belong to the ___ group.", ["dairy", "grain", "vegetable", "protein"], 0, "dairy 乳製品。")
q("vocab", "8", "Rice, wheat, and corn are examples of ___.", ["grains", "dairy", "condiments", "perishables"], 0, "grain 穀物。")
q("vocab", "8", "Lemons taste ___.", ["sour", "salty", "bitter", "spicy"], 0, "sour 酸的。")
q("vocab", "8", "Black coffee without sugar tastes ___.", ["bitter", "sour", "salty", "sweet"], 0, "bitter 苦的。")
q("vocab", "8", "A ___ diet includes a variety of foods in the right amounts.", ["balanced", "temporary", "predictable", "ambitious"], 0, "balanced diet 均衡飲食。")
q("vocab", "8", "A ___ diet does not include any meat or fish.", ["vegetarian", "low-calorie", "low-carbohydrate", "balanced"], 0, "vegetarian 素食的。")
q("vocab", "8", "___ the fish in the oven for 20 minutes.", ["Bake", "Boil", "Steam", "Fry"], 0, "bake = 烤箱烘烤（in the oven）。")
q("vocab", "8", "___ the water in a pot before you add the noodles.", ["Boil", "Bake", "Fry", "Steam"], 0, "boil = 水煮、煮沸。")
q("vocab", "8", "Deep-___ food contains a lot of oil.", ["fried", "boiled", "steamed", "baked"], 0, "fry → fried；deep-fried 油炸的。")
q("vocab", "8", "A ___ is a set of questions asked to find out people's opinions.", ["survey", "signature", "complaint", "feature"], 0, "survey 調查。")
q("vocab", "8", "The plant-based burger has no ___, but the beef burger has 60 mg.", ["cholesterol", "sodium", "protein", "carbohydrate"], 0, "cholesterol 膽固醇（牛肉 60 mg，植物漢堡 0）。")
q("vocab", "8", "The plant-based burger has much more ___ than the beef burger: 370 mg vs. 70 mg.", ["sodium", "protein", "cholesterol", "calcium"], 0, "sodium 鈉（植物漢堡 370 mg、牛肉 70 mg）。")
q("vocab", "8", "The beef burger has 23 g of ___, while the plant-based burger has 19 g.", ["protein", "sodium", "carbohydrate", "fat"], 0, "protein 蛋白質。")
q("vocab", "8", "The plant-based burger has 9 g of total ___.", ["carbohydrate", "protein", "cholesterol", "sodium"], 0, "carbohydrate 碳水化合物（植物漢堡 9 g、牛肉 0 g）。")
q("vocab", "8", "Experts predict that sales of plant-based foods will ___ in the future.", ["increase", "decrease", "postpone", "demolish"], 0, "increase 增加。")
q("vocab", "8", "Yields of crops like corn and rice will ___ in the future.", ["decrease", "increase", "expand", "advertise"], 0, "decrease 減少。")
q("vocab", "8", "The global ___ for food will probably be higher in the future.", ["demand", "profit", "signature", "complaint"], 0, "demand 需求。")
q("vocab", "8", "Some crops will ___ grow better in a warmer world.", ["definitely", "probable", "definite", "definitely not"], 0, "definitely 一定；will + definitely + 原形。")
q("vocab", "8", "My cousin will open an ___ food store if he raises enough money.", ["organic", "temporary", "predictable", "ambitious"], 0, "organic 有機的。")
q("vocab", "8", "If you buy ___ produced food, you will help the local economy.", ["locally", "local", "localize", "location"], 0, "locally produced 當地生產的（副詞修飾 produced）。")
q("vocab", "8", "If you don't like the food in your meal plan, you probably won't ___ it.", ["stick to", "hang up on", "call off", "turn down"], 0, "stick to 堅持（計畫）。")
q("vocab", "8", "Someone who is ___ is very unhappy.", ["miserable", "ambitious", "vibrant", "serene"], 0, "miserable 痛苦的、很不快樂的。")
q("vocab", "8", "If fruit begins to ___, it goes bad.", ["rot", "boil", "bake", "ease"], 0, "rot 腐爛。")
q("vocab", "8", "When you ___ something, you suggest it should be done.", ["recommend", "demolish", "consume", "postpone"], 0, "recommend 建議、推薦。")
q("vocab", "8", "Fruits, vegetables, and eggs are examples of ___.", ["perishables", "condiments", "grains", "minerals"], 0, "perishables 易腐壞食品（會壞的）。")
q("vocab", "8", "Salt, jam, and ketchup are examples of ___.", ["condiments", "perishables", "dairy", "insects"], 0, "condiments 調味料（不容易壞，放冰箱門）。")
q("vocab", "8", "Zhao suggests moving the ___ to the middle shelf so you can see them.", ["perishables", "condiments", "shelves", "drawers"], 0, "易腐壞食物要放在看得見的中間層。")
q("vocab", "8", "The ___ is that we need to change how we think about climate solutions.", ["bottom line", "carbon footprint", "call to action", "greenhouse gas"], 0, "the bottom line = 重點、關鍵。")
q("vocab", "8", "Jiaying Zhao is a ___ scientist who studies human behavior.", ["behavioral", "behavior", "behave", "behaving"], 0, "behavioral scientist 行為科學家。")
q("vocab", "8", "Insects are high in protein and healthy fats and low in ___.", ["carbohydrates", "minerals", "calcium", "iron"], 0, "low in carbohydrates 低碳水化合物。")
q("vocab", "8", "Insects are full of essential ___, such as iron, zinc, and calcium.", ["minerals", "carbohydrates", "calories", "condiments"], 0, "minerals 礦物質。")
q("vocab", "8", "Farmers can raise insects on ___ waste, like vegetable peelings.", ["organic", "temporary", "frozen", "formal"], 0, "organic waste 有機廢棄物。")
q("vocab", "8", "Insect farms release fewer ___ gases than animal farms.", ["greenhouse", "poison", "solar", "natural"], 0, "greenhouse gas 溫室氣體。")
q("vocab", "8", "Insects may become a common ___ in food we already enjoy.", ["ingredient", "customer", "replacement", "signature"], 0, "ingredient 原料、成分。")
q("vocab", "8", "People's ___ toward eating insects are changing.", ["attitudes", "signatures", "complaints", "destinations"], 0, "attitude 態度（toward …）。")
q("vocab", "8", "One report found that 42 percent of British ___ are willing to try insects.", ["consumers", "vegetarians", "researchers", "producers"], 0, "consumer 消費者。")
q("vocab", "8", "The future of food may ___ insects.", ["depend on", "look for", "hang out with", "turn off"], 0, "depend on 依賴、取決於。")
q("vocab", "8", "Using ___ light bulbs is an easy way to save electricity.", ["energy-saving", "energy-wasting", "carbon-heavy", "single-use"], 0, "energy-saving light bulb 省電燈泡。")
q("vocab", "8", "Some families have ___ panels on their roofs to produce electricity.", ["solar", "plastic", "paper", "metal"], 0, "solar panel 太陽能板。")
q("vocab", "8", "Take ___ shopping bags instead of plastic ones.", ["reusable", "temporary", "predictable", "disposable"], 0, "reusable 可重複使用的。")
q("vocab", "8", "Let's ___ turns asking the questions.", ["take", "make", "do", "give"], 0, "take turns + V-ing = 輪流做某事。")
q("vocab", "8", "The manager asked us to write a ___ email, not a casual message.", ["formal", "temporary", "spicy", "miserable"], 0, "formal 正式的。")
q("vocab", "8", "Please include an appropriate ___ at the end of the email.", ["sign-off", "complaint", "signature", "destination"], 0, "sign-off = 信件結語（Sincerely yours 等）。注意不是 signature 親筆簽名。")
q("vocab", "8", "In a formal email, you should begin with '___ Mr. Chen,'", ["Dear", "Hi", "Hey", "Yo"], 0, "正式郵件以 Dear + 姓 開頭。")
q("vocab", "8", "I would like to ___ a way for our school to lower its carbon footprint.", ["propose", "consume", "demolish", "postpone"], 0, "propose 提議。")

# ================================================================
# Unit 8 片語 / 話語標記（非星號）
# ================================================================
q("phrase", "8", "If everyone stops smoking, tobacco industry workers will lose their jobs. 'That's true—but people might live longer.' The word 'but' shows ___.",
  ["a contrast", "a reason", "a result", "an example"], 0, "but 表對比；so 表結果；because / since 表原因。")
q("phrase", "8", "The new rules will ___ a big impact on small businesses.", ["have", "make", "do", "take"], 0, "have an impact on …（固定搭配）。")
q("phrase", "8", "Whether we go hiking depends ___ the weather.", ["on", "to", "of", "with"], 0, "depend on 取決於。")
q("phrase", "8", "Please notify the office ___ advance if you cannot attend.", ["in", "on", "at", "for"], 0, "in advance 事先、預先。")
q("phrase", "8", "The city built more bike lanes ___ traffic jams.", ["to ease", "to worsening", "ease", "easing"], 0, "to ease = 為了緩解（不定詞表目的）；worsen 是惡化，語意相反。")

# ================================================================
# 文法（非星號）
# ================================================================
q("grammar", "7", "Which sentence is CORRECT?", ["She turned down it.", "She turned it down.", "She turned down the offer it.", "She turned down."], 1, "代名詞要放中間：turn it down。")
q("grammar", "7", "Which sentence is NOT correct?", ["Please pick it up.", "Please pick up the trash.", "Please pick the trash up.", "Please pick up it."], 3, "代名詞放中間 → pick it up；pick up it 是錯的。")
q("grammar", "7", "Which sentence is CORRECT?", ["I'm looking forward to see you.", "I'm looking forward to seeing you.", "I'm looking forward seeing you.", "I'm looking forward to saw you."], 1, "look forward to 的 to 是介系詞，後面接 V-ing。")
q("grammar", "7", "Non-separable phrasal verbs like 'look forward to' can contain ___.", ["only two words", "more than two words", "only one word", "no verb"], 1, "非可分離片語動詞可有兩個助詞（look forward to、get along with、hang out with）。")
q("grammar", "7", "The first word in a phrasal verb is always a ___.", ["noun", "verb", "preposition", "adjective"], 1, "片語動詞的第一個字一定是動詞。")
q("grammar", "7", "In 'I grew up in this neighborhood', the phrase 'in this neighborhood' ___.", ["comes between grow and up", "follows the whole phrasal verb", "comes before the verb", "replaces the particle"], 1, "非可分離片語動詞的受詞放在整個片語後面。")
q("grammar", "7", "Which is CORRECT?", ["They need to clean up it.", "They need to clean it up.", "They need to clean up the city it.", "They need it clean up."], 1, "clean it up（代名詞放中間）。")
q("grammar", "7", "If you don't know the word, ___ in a dictionary.", ["look it up", "look up it", "look up them", "look it out"], 0, "look it up = 查它（代名詞放中間）。")
q("grammar", "7", "Which is CORRECT?", ["She gave away them.", "She gave them away.", "She gave away it.", "She gave them off."], 1, "give away：代名詞放中間 → gave them away。")
q("grammar", "8", "'Will plant-based foods be cheaper?' 'Yes, they ___.'", ["will", "do", "are", "won't"], 0, "will 開頭的問句，短答 Yes, 主詞 + will.")
q("grammar", "8", "Where should 'probably' go? 'Other crops will ___ under threat.'", ["probably be", "be probably", "probably are", "probably"], 0, "肯定句：will + probably + 原形 → will probably be。")
q("grammar", "8", "Which is CORRECT?", ["They probably won't do so well.", "They won't probably do so well.", "They won't do probably so well.", "They don't probably do so well."], 0, "否定句：probably 放在 won't 前面 → probably won't。")
q("grammar", "8", "Which is CORRECT?", ["will definitely grow", "will definitely growing", "will definitely grew", "will definitely to grow"], 0, "will 後面接原形；肯定句 definitely 放在 will 後。")
q("grammar", "8", "They will probably ___ by up to 2 percent.", ["declining", "decline", "declined", "declines"], 1, "will 後面接原形動詞。")
q("grammar", "8", "If you ___ a plant-based diet, you may reduce your risk of heart disease.", ["follow", "will follow", "following", "followed"], 0, "if 子句用現在簡單式，不用 will。")
q("grammar", "8", "If I ___ lose weight soon, I might try a low-carbohydrate diet.", ["don't", "won't", "am not", "not"], 0, "if 子句否定用 don't + 原形。")
q("grammar", "8", "My cousin will open an organic food store if he ___ enough money.", ["raises", "will raise", "raise", "raising"], 0, "if 子句主詞 he 第三人稱單數 → raises。")
q("grammar", "8", "If you don't like the food in your meal plan, you probably ___ stick to it.", ["won't", "don't", "aren't", "will"], 0, "主要子句用 won't + 原形。")
q("grammar", "8", "We won't need to eat animals if scientists ___ meat in labs.", ["grow", "will grow", "growing", "grows"], 0, "if 子句主詞 scientists 是複數 → grow。")
q("grammar", "8", "If everyone ___ smoking, tobacco workers will lose their jobs.", ["stops", "stop", "will stop", "stopping"], 0, "if 子句主詞 everyone 視為單數 → stops。")
q("grammar", "8", "If we don't stop wasting so much water, there ___ enough in the future.", ["might not be", "might not being", "don't might be", "will be not"], 0, "might not + 原形 be；may / might 代替 will。")
q("grammar", "8", "When the world's population ___ 10 billion people, food demand will double.", ["reaches", "will reach", "reach", "reaching"], 0, "時間副詞子句（when）用現在式，不用 will。")
q("grammar", "8", "I'll call you as soon as I ___ at the airport.", ["arrive", "will arrive", "arrived", "arriving"], 0, "as soon as 子句用現在式表未來。")
q("grammar", "8", "___ it rains tomorrow, the game will be canceled.", ["If", "Unless", "Although", "So"], 0, "If 如果（表條件）；unless 是「除非」，語意不合。")
q("grammar", "8", "You can't pass the exam ___ you study harder.", ["unless", "if", "although", "so"], 0, "unless = if … not（除非你更用功）。")
q("grammar", "8", "___ she was tired, she finished her homework.", ["Although", "Unless", "Because", "So"], 0, "Although 雖然（讓步）。")
q("grammar", "8", "He was late, ___ he took a taxi.", ["so", "although", "unless", "since"], 0, "so 所以（結果）。")
q("grammar", "8", "'Since 2020, the company has expanded rapidly.' Here 'since' means ___.", ["from a time in the past", "because", "although", "if not"], 0, "since + 過去時間點，搭配現在完成式 = 自從。")
q("grammar", "8", "The exam is ___ Monday morning.", ["on", "at", "in", "for"], 0, "on + 特定某天（某天的上午）。")
q("grammar", "8", "We arrived ___ the airport at 6 a.m.", ["at", "on", "in", "for"], 0, "arrive at + 小地方（機場、車站）；arrive in + 城市/國家。")
q("grammar", "8", "___ example, insects are high in protein.", ["For", "On", "At", "In"], 0, "For example 例如。")
q("grammar", "8", "___ the future, more people will eat insects.", ["In", "On", "At", "For"], 0, "in the future 在未來。")
q("grammar", "8", "She is good ___ math.", ["at", "on", "in", "for"], 0, "be good at 擅長。")
q("grammar", "8", "Students have free access ___ the library database.", ["to", "for", "on", "at"], 0, "access to …。")
q("grammar", "8", "Stress can lead ___ health problems.", ["to", "for", "on", "in"], 0, "lead to 導致。")
q("grammar", "8", "Everyone can contribute ___ the project.", ["to", "for", "on", "with"], 0, "contribute to 為…貢獻。")
q("grammar", "8", "She complained ___ the noise from the construction site.", ["about", "on", "of", "at"], 0, "complain about 抱怨…。")
q("grammar", "8", "I'm interested ___ learning Japanese.", ["in", "on", "at", "for"], 0, "be interested in + V-ing。")
q("grammar", "8", "The city is famous ___ its night markets.", ["for", "of", "with", "in"], 0, "be famous for 以…聞名。")
q("grammar", "8", "___ you're already here, why not stay for a cup of tea?", ["Since", "Unless", "Although", "So"], 0, "Since 既然（＝because）。")

# ================================================================
# 字族（word forms）
# ================================================================
q("wordform", "8", "The world's population is growing, so we need to find new ways of food ___.", ["produce", "production", "productive", "producer"], 1, "food production 糧食生產（名詞）。")
q("wordform", "8", "Insects are high in protein and ___ fats.", ["health", "healthy", "healthily", "unhealthy"], 1, "healthy fats 健康脂肪（形容詞）。")
q("wordform", "8", "Deep-fried crickets are surprisingly ___—they taste like roasted nuts.", ["taste", "tasty", "tasteless", "tasting"], 1, "tasty 好吃的（形容詞）。")
q("wordform", "8", "The ___ of meat with insects may happen sooner than we think.", ["replace", "replacement", "replaceable", "replacing"], 1, "the replacement of A with B（名詞）。")
q("wordform", "8", "Whether insects become a common ingredient may be ___ on how people feel about them.", ["depend", "dependent", "dependence", "dependable"], 1, "be dependent on 依賴於…（形容詞）。")
q("wordform", "8", "Her research aims to find ___ to environmental challenges.", ["solve", "solution", "solid", "solute"], 1, "solution to a problem（名詞）。")
q("wordform", "8", "Factories ___ large amounts of carbon dioxide.", ["emit", "emission", "emissive", "emitter"], 0, "emit（動詞）排放。")
q("wordform", "8", "Cutting carbon ___ is necessary to slow climate change.", ["emit", "emissions", "emitting", "emitter"], 1, "carbon emissions（名詞複數）。")
q("wordform", "8", "Plants need water for the ___ of nutrients.", ["absorb", "absorption", "absorbent", "absorbing"], 1, "absorption（名詞）吸收。")
q("wordform", "8", "The ___ of plastic bags fell after the ban.", ["consume", "consumption", "consumer", "consuming"], 1, "consumption（名詞）消耗量。")
q("wordform", "8", "The city has set a target for a 30% ___ in waste.", ["reduce", "reduction", "reducing", "reduced"], 1, "a 30% reduction in waste（名詞）。")
q("wordform", "8", "We need a ___ solution that will last for years.", ["sustain", "sustainable", "sustainability", "sustained"], 1, "sustainable（形容詞）永續的。")
q("wordform", "8", "The new library is fully ___ to wheelchair users.", ["access", "accessible", "accessibility", "accessing"], 1, "accessible（形容詞）可到達的。")
q("wordform", "8", "The two sides finally reached a ___ to their disagreement.", ["resolve", "resolution", "resolute", "resolving"], 1, "resolution（名詞）決議、解決。")
q("wordform", "8", "The ___ of the new policy will take several months.", ["expand", "expansion", "expansive", "expanding"], 1, "expansion（名詞）擴張。")
q("wordform", "8", "More than 40 percent of British ___ are willing to try insects.", ["consume", "consumers", "consumption", "consuming"], 1, "consumers（名詞）消費者。")
q("wordform", "8", "Her talk ended with a call to ___.", ["act", "action", "active", "actively"], 1, "a call to action 行動呼籲（名詞）。")
q("wordform", "8", "The festival was a ___ experience for everyone.", ["reward", "rewarding", "rewardingly", "rewarded"], 1, "rewarding（形容詞）值得的。")
q("wordform", "8", "The city launched a clean-up ___ to make the streets safer.", ["campaign", "camping", "camp", "camper"], 0, "campaign（名詞）宣傳活動；注意不要跟 camp 露營搞混。")
q("wordform", "8", "The company's main goal is to make a ___.", ["profit", "profitable", "profitably", "profiting"], 0, "make a profit（名詞）獲利。")

# ================================================================
# 課文理解（reading）
# ================================================================
q("reading", "7", "What was the aim of the Planting Seeds program?", ["to teach teens how to farm for money", "to help teens realize they have the power to create change", "to give money to high schools for gardens", "to help teens start a blog about their city"], 1, "課文 A 段：The aim of the program was to inspire these future leaders and help them realize that they have the power to create change in their community.")
q("reading", "7", "Which of these is NOT mentioned as something the teens learned in the Planting Seeds program?", ["being a leader", "teamwork skills", "how to start a blog", "different leadership styles"], 2, "課文提到 leadership styles、teamwork 和環境組織；沒有部落格。")
q("reading", "7", "In paragraph C, the word 'mirroring' can be replaced by ___.", ["resulting in", "matching", "studying", "changing"], 1, "mirror = 像鏡子一樣相互映照 → matching。")
q("reading", "7", "What does 'some' in paragraph F refer to?", ["the herbs", "the teens", "the lessons", "the pots"], 0, "原句：some (of the herbs) the teens planted didn't make it to week 10.")
q("reading", "7", "What did Shaniyah learn from the program?", ["She became more confident in speaking up.", "She started a recycling business.", "She learned to grow vegetables for money.", "She became a teacher."], 0, "課文 D 段：more open, more talkative, learned to speak her mind。")
q("reading", "7", "What did Richard say about the adults in the program?", ["They were very strict.", "They were kind and caring.", "They were too busy to help.", "They did not listen to him."], 1, "課文 E 段：They're kind, they're caring … you can really tell that they care when they're talking to you.")
q("reading", "7", "What did Victoria learn from the experience?", ["Change doesn't always happen easily.", "Insects are tasty.", "Never trust adults.", "Blogging is fun."], 0, "課文 F 段：bringing about change takes time and effort。")
q("reading", "7", "The article says everyone has 'room to grow'. What does this mean?", ["People need bigger houses.", "People always have the chance to improve.", "People should plant more herbs.", "People want more money."], 1, "room to grow = 成長的空間。")
q("reading", "8", "According to the article, why are insects good for the environment?", ["They need a lot of water.", "They release fewer greenhouse gases than animal farms.", "They need large farms with cows.", "They need expensive machines."], 1, "第 2 段：insect farms are small and inexpensive, don't need a lot of water, and release fewer greenhouse gases。")
q("reading", "8", "What did the report about British consumers find?", ["42% are willing to try insects.", "42% eat insects every day.", "50% are vegetarian.", "42% are insect farmers."], 0, "第 3 段：One report found that 42 percent of British consumers are willing to try insects.")
q("reading", "8", "According to the article, insects may become a common ingredient in ___.", ["food people already enjoy", "imported food only", "medicine", "animal feed"], 0, "第 3 段：insects may become a common ingredient in food we already enjoy, such as potato chips and protein bars。")
q("reading", "8", "Which is the best title for paragraph 2 of the insect article?", ["Is Eating Insects New?", "What's So Great About Eating Insects?", "Is Eating Insects the Future of Food?", "How to Cook Insects at Home"], 1, "第 2 段講營養和環境好處。")
q("reading", "8", "Which is the best title for paragraph 1 of the insect article?", ["Is Eating Insects New?", "What's So Great About Eating Insects?", "Is Eating Insects the Future of Food?", "Why Insects Are Dangerous"], 0, "第 1 段說 eating insects is not a new thing，並舉歷史例子。")
q("reading", "8", "8B infographic: The beef burger and the plant-based burger have the same amount of ___.", ["calories", "fat", "sodium", "protein"], 1, "兩者都是 14 g 脂肪；熱量是 220 vs 250（不同）。這是課本圈錯的陷阱題！")
q("reading", "8", "8B infographic: The plant-based burger has much more ___ than the beef burger.", ["protein", "sodium", "cholesterol", "total fat"], 1, "植物漢堡 370 mg 鈉，牛肉 70 mg。膽固醇反而是牛肉（60 mg）比較多。")
q("reading", "8", "8B infographic: By 2030, sales of plant-based foods are projected to be more than ___ times the 2020 figure.", ["two", "three", "four", "five"], 3, "$162 billion ÷ $29.4 billion ≈ 5.5 倍 → more than five times。")
q("reading", "8", "8B infographic: What is the main reason people are eating less meat?", ["environment", "health", "food safety", "animal welfare"], 1, "Health 70%（最高），Environment 49%，Food Safety 43%，Animal Welfare 41%。")
q("reading", "7", "7B infographic: Two of the eight cities are located in ___.", ["the United States", "the United Arab Emirates", "the United Kingdom", "Japan"], 1, "Dubai 和 Abu Dhabi 都在阿拉伯聯合大公國；美國只有紐約一個。")
q("reading", "7", "7B infographic: Compared to Berlin, Tokyo is ranked as a ___ attractive city to work in.", ["more", "less", "equally", "not"], 1, "Berlin 13%，Tokyo 11% → Tokyo 是 less attractive。")
q("reading", "7", "7B infographic: Which city had the biggest improvement in ranking from 2018?",  ["New York City", "Abu Dhabi", "Singapore", "Tokyo"], 1, "Abu Dhabi +9 是全場最大進步（Amsterdam +3、Singapore +8）；New York 其實是 -6（退步最多）。")
q("reading", "7", "7B infographic: Which city is at the top of the list?", ["London", "Amsterdam", "Dubai", "Berlin"], 0, "London 18%，Amsterdam 15%，Dubai 14%，Berlin 13%。")
q("reading", "8", "8E: Which of these is NOT mentioned as a way to lower your carbon footprint?", ["taking shorter showers", "using energy-saving light bulbs", "buying more fast fashion", "eating less meat"], 2, "課本說 Don't buy fast fashion（時尚業約佔全球 CO₂ 排放 8–10%）。")
q("reading", "8", "8F: In a formal email proposing a change, what should come first?", ["your signature", "Dear Mr. Chen,", "I've noticed that…", "Sincerely yours,"], 1, "七步驟第一步：Begin with Dear…。")
q("reading", "8", "8C: 'Out of sight, out of mind' means we forget things because ___.", ["we can't see them", "they are too expensive", "they are unhealthy", "we don't like them"], 0, "眼不見為淨；抽屜裡的東西看不到就忘了。")
q("reading", "8", "8C: 'First in, first out' means the first items you put in are the first items you ___.", ["eat out", "remove", "buy", "cook"], 1, "先進先出：先放進去的先拿出來吃。")
q("reading", "8", "8C: Zhao's talk ends with a ___.", ["call to action", "complaint", "survey", "prediction"], 0, "演講以行動呼籲結尾：I encourage you to…。")

# ================================================================
# 額外：老師字彙再練（避免只靠同一句）
# ================================================================
q("vocab", "both", "The company wants to ___ its app with new features such as voice control.", ["upgrade", "demolish", "postpone", "complain"], 0, "upgrade 升級（7E）。")
q("vocab", "both", "After the festival, volunteers helped ___ the trash left in the park.", ["collect", "advertise", "postpone", "resolve"], 0, "collect 收集、收取（老師名單）。")
q("vocab", "both", "You need a ___ from the city government to open a food stall on this street.", ["permit", "profit", "impact", "access"], 0, "permit (n.) 許可證；permit (v.) 允許。")
q("vocab", "both", "The new stadium will be ___ to everyone, with ramps and elevators.", ["accessible", "temporary", "predictable", "miserable"], 0, "accessible 無障礙的、可到達的。")
q("vocab", "both", "We should ___ the problem before it gets worse.", ["resolve", "advertise", "consume", "expand"], 0, "resolve 解決（問題、爭議）。")
q("vocab", "both", "The city will ___ the old bridge next month to build a wider one.", ["demolish", "decorate", "organize", "collect"], 0, "demolish 拆除（建築、橋）。")
q("vocab", "both", "Please ___ us at least two days before the event if you cannot come.", ["notify", "postpone", "advertise", "consume"], 0, "notify 通知。")
q("vocab", "both", "The new shopping mall will ___ its food court to include more local restaurants.", ["expand", "postpone", "notify", "resolve"], 0, "expand 擴張、擴大（範圍）。")
q("vocab", "both", "Reading before bed can ___ stress and help you sleep better.", ["ease", "worsen", "consume", "demolish"], 0, "ease 緩解、減輕（stress / pain / traffic）。")
q("vocab", "both", "If the drought continues, the food shortage will ___.", ["worsen", "ease", "resolve", "expand"], 0, "worsen 惡化（反義 ease）。")
q("vocab", "both", "That restaurant is so ___—the service is slow every single time.", ["predictable", "accessible", "sustainable", "ambitious"], 0, "predictable（此處帶貶義：一如預期地糟）。")
q("vocab", "both", "The school will ___ the sports day if the typhoon gets closer.", ["postpone", "collect", "demolish", "decorate"], 0, "postpone 延期。")
q("vocab", "both", "He ___ a lot of time and money on his old car.", ["consumes", "notifies", "resolves", "advertises"], 0, "consume time/money/resources = 消耗。")
q("vocab", "both", "The local government decided to ___ the old building and build a playground.", ["demolish", "decorate", "organize", "advertise"], 0, "demolish 拆除。")
q("vocab", "both", "She is a reliable worker—she is very ___.", ["dependable", "dependent", "dependence", "depending"], 0, "dependable 可靠的（形容詞）。")
q("vocab", "both", "The city has become a popular tourist ___ thanks to its beautiful old town.", ["destination", "signature", "complaint", "replacement"], 0, "destination 目的地。")
q("vocab", "both", "I don't want to ___ your time, so I'll keep this short.", ["consume", "expand", "resolve", "notify"], 0, "consume time = 佔用時間。")
q("vocab", "both", "The new rules will have a big ___ on how much water people use.", ["impact", "profit", "permit", "access"], 0, "have a big impact on = 對…有很大的影響（impact 當名詞）。")

# ================================================================
# Career Skills 3：Critical Thinking（課本 109–112 頁）
# ================================================================
q("vocab", "7", "Which of these is NOT an aspect of critical thinking?", ["analyzing information", "asking questions", "memorizing facts", "evaluating ideas"], 2, "課本影片把 memorizing facts、reacting based on emotions、learning how to multitask 列為「不是」批判性思考。")
q("vocab", "7", "The Socratic Method involves asking questions like ___.", ["'Why?' and 'What if?'", "'Who?' and 'When?'", "'Yes' or 'no?'", "'How much?' and 'How many?'"], 0, "蘇格拉底法用「Why?」「What if?」引導思考。")
q("vocab", "7", "Asking 'what' questions helps you ___ information on the issue and decide what is relevant.", ["gather", "postpone", "memorize", "advertise"], 0, "第一步 Ask 'what' questions：to gather information on the issue。")
q("vocab", "7", "Asking 'why' and 'how' questions helps you connect with the topic on a deeper, more ___ level.", ["personal", "temporary", "industrial", "formal"], 0, "第二步：on a deeper, more personal level。")
q("vocab", "7", "When you explore solutions, you should ___.", ["break the problem into smaller parts", "ignore other people's viewpoints", "choose the first idea you hear", "memorize all the facts"], 0, "第三步：break the problem down into smaller parts; consider different viewpoints。")
q("vocab", "7", "An ___ decision is based on logic, evidence, and a deeper understanding of the situation.", ["informed", "emotional", "ambitious", "temporary"], 0, "informed decision 明智的、有根據的決定。")
q("vocab", "7", "One ___ of the idea is that it costs a lot of money.", ["upside", "downside", "benefit", "advantage"], 1, "缺點：One downside is …（也可說 One disadvantage is …）。")
q("vocab", "7", "One ___ is that the space will bring people together.", ["upside", "drawback", "downside", "shortage"], 0, "優點：One upside / advantage / benefit is …。")
q("vocab", "7", "The main ___ to this idea is the high cost.", ["drawback", "upside", "benefit", "advantage"], 0, "The main drawback to this is …（drawback to + N）。")
q("vocab", "7", "Another argument ___ the plan is the noise it will create.", ["against", "in favor of", "for", "on"], 0, "argument against … 反對…的理由；argument in favor of … 支持…的理由。")
q("vocab", "7", "Another argument ___ of the idea is that it is cheap.", ["in favor", "against", "on", "to"], 0, "in favor of 贊成、支持。")
q("vocab", "7", "Imagine your city has a ___ of doctors. What questions would you ask?", ["shortage", "signature", "profit", "permit"], 0, "shortage 短缺；a shortage of doctors 醫生短缺。")
q("vocab", "7", "Which of these is the FIRST step of the critical thinking model in the lesson?", ["Ask 'what' questions", "Make an informed decision", "Explore solutions", "Ask 'why' and 'how' questions"], 0, "順序：what → why/how → explore solutions → make an informed decision。")
q("vocab", "7", "When you evaluate each person's idea in a group, you discuss the ___.", ["pros and cons", "signatures", "destinations", "emissions"], 0, "pros and cons 優缺點、利弊。")
q("vocab", "7", "The unit footer lists problem-solving and ___ as key skills for this lesson.", ["resilience", "resistance", "reservation", "replacement"], 0, "resilience 韌性、復原力（課本頁尾）。")
q("vocab", "7", "Critical thinkers ___ their opinions with evidence.", ["justify", "postpone", "consume", "demolish"], 0, "justify (v.) 為…提供理由；justify your opinion with evidence。")
