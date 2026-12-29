import type { Locale } from "./i18n";

export type FaqEntry = { q: string; a: string };

export type FaqContent = {
  title: string;
  intro: string;
  entries: FaqEntry[];
  contact: {
    heading: string;
    body: string;
    emailLabel: string;
  };
};

const en: FaqContent = {
  title: "Frequently Asked Questions",
  intro:
    "A short list of the things people ask most often — how blocking actually behaves, why certain taps are required, and how your data is handled.",
  entries: [
    {
      q: "Why does blocking sometimes take a few seconds?",
      a: "When you turn a rule on, TimeBack registers the block with iOS right away. The block screen you see on a blocked app, though, is drawn by iOS itself — and iOS can take a few seconds (occasionally longer) to refresh it, especially right after several quick changes. If the block screen hasn't appeared yet, the block is still already in place. Give it a moment; toggling the rule repeatedly can actually make iOS take longer.",
    },
    {
      q: "Why do I need to tap Continue after a break ends?",
      a: "When a break ends, the app locks again, and TimeBack waits for you to tap Continue instead of unlocking silently in the background. Part of this is a platform rule — the screen that shows the lock isn't allowed to complete an unlock on its own. And part of it is intentional: that one small tap is a moment to decide whether you really want to go back in.",
    },
    {
      q: "What is the difference between Daily Limits and Schedules?",
      a: "A Daily Limit is a time budget: an app stays available until you've used up the minutes you allowed for today, then it locks. A Schedule is a time window: the apps it covers are locked during the hours you set (for example 22:00–08:00), no matter how little you've used them. They work independently, and one app can be covered by both.",
    },
    {
      q: "What should I check if a rule does not work?",
      a: "1) Open TimeBack once — rules re-sync with the system every time the app comes to the foreground. 2) Make sure Screen Time permission is still granted (iOS Settings → Screen Time). 3) Open the rule and confirm it is enabled and still has apps selected. 4) For Schedules, double-check the time window and the repeat days. 5) Still stuck? Email us from Settings → Support — the message comes pre-filled with your app version, so we can help faster.",
    },
    {
      q: "Does TimeBack upload my app usage?",
      a: "No. Your usage data stays on your device. TimeBack has no accounts and no analytics. Apple's Screen Time framework is also built so that TimeBack itself only works with anonymous app references — not a readable list of what you use.",
    },
    {
      q: "Why does TimeBack need Screen Time permission?",
      a: "Screen Time permission (Apple's Family Controls) is the only mechanism iOS offers that lets one app limit another. Everything TimeBack does — block screens, minute counting, schedules — is built on it. Without the permission nothing can be blocked, and if it is revoked later, all rules stop until it is granted again.",
    },
    {
      q: "Why can't I delete any app after turning on Prevent App Deletion?",
      a: "That is how the iOS switch works: Apple's Screen Time framework offers a single device-wide \"deleting apps\" restriction, not a per-app one. When you turn on Prevent App Deletion, iOS stops every app on the device from being deleted — TimeBack included, which is the point — and there is no way for TimeBack to protect only itself. The confirmation dialog says so before anything is applied, and you can turn the switch off at any time (if you have set a Guardian Passcode, turning it off asks for that passcode first).",
    },
    {
      q: "Why does a Daily Limit sometimes lock a few minutes early?",
      a: "TimeBack asks iOS to fire the limit at exactly the minutes you set. However, iOS keeps two separate internal counters for app usage: the one that fires limit events, and the one behind the usage figure you see on the dashboard (which matches the system Screen Time app). In our measurements the two can disagree by several minutes on the same day, with the event counter running ahead — so the lock can appear while the dashboard still shows a few minutes remaining. This happens inside iOS and affects Apple's own Screen Time limits too; TimeBack cannot read the dashboard figure at enforcement time to correct it.\n\nIf a lock feels early, open TimeBack and use Unlock Once on the rule's card (or toggle the rule off) — you stay in control. The block screen itself stays firm: its OK button closes the app without lifting the lock, so a reflexive tap can't undo your limit. Everything resets at midnight.",
    },
    {
      q: "Why can't I set a blocking period shorter than 15 minutes?",
      a: "That's an iOS limit rather than a TimeBack choice: the system refuses to monitor a blocking window under 15 minutes and rejects the schedule outright. TimeBack used to let you save one anyway — it would then sit in your list looking enabled while never blocking anything. Now the Save button stays off until the window is long enough, and tells you why.\n\nOne detail worth knowing: a window that crosses midnight counts as two separate periods — the part before midnight and the part after — and each one needs its own 15 minutes. So 23:50–08:00 won't save (barely ten minutes fall before midnight), while 23:00–08:00 is fine.\n\nIf what you want is a short, one-off block, use Block Now on the rule's card instead: it locks immediately and stays locked until you lift it, with no minimum length.",
    },
    {
      q: "Why do some websites show no usage numbers on a website rule?",
      a: "The usage figure on a rule's card comes from Apple's Screen Time data, and websites are included — even browsing on other devices signed in to the same Apple Account with cross-device sharing turned on (say, Safari on your Mac). The vast majority of websites show up as expected.\n\nIn our testing, though, a few websites are persistently attributed by the system to a corresponding app instead, and stop producing website-level data on any device. The confirmed example is youtube.com: its browsing time is counted as YouTube app usage — even after removing the YouTube web app on the Mac and uninstalling the YouTube app on the iPhone. This happens inside Apple's data attribution layer, and TimeBack cannot read data that never appears.\n\nWhat matters: blocking is not affected. Time spent on such websites still counts toward the rule's limit, and the lock still lands on time — only the card's usage number can't show that share. If a website rule locks while showing a tiny number, this is usually why (or the usage happened on another device).",
    },
    {
      q: "What happens if I change the device's date or time?",
      a: "Screen Time — the iOS system TimeBack is built on — keeps its books by the device clock, and so does TimeBack. Jumping the clock forward or back (to test something, or with automatic time turned off) confuses those books for the rest of the day. What you might see:\n• A Daily Limit or a forced break that doesn't trigger even during real use — after a clock change, iOS's own usage counting can stall for the rest of the day\n• A \"new day\" reset landing at the wrong moment\n• The Sunday Weekly Review not arriving (a week that looks empty is skipped on purpose)\n\nTimeBack also protects itself here: right after a clock change, iOS tends to deliver a burst of stale usage events all at once, and TimeBack deliberately ignores fires that are impossible on the wall clock, then re-arms a few minutes later. The cost is bounded to one delayed cycle at most — but on a day of repeated clock changes, the protection errs on the side of caution.\n\nThe fix is patience, not buttons: turn automatic date & time back on, let the device pass one natural midnight, and everything re-syncs on its own. No data is lost and your rules stay in place. Normal travel across time zones with automatic time on is fine — this is about manual jumps.",
    },
    {
      q: "I forgot my TimeBack passcode / I'm locked out. What now?",
      a: "Which way out you have depends on what you turned on.\n\nIf the Face ID lock is on, you are not stuck: at the lock screen, use Face ID — and if it doesn't recognise you (or the camera is covered, or you have failed it a few times), the system offers your device passcode instead. That is iOS's own fallback, not ours, and it always works if you know how to unlock the phone itself. If you also set a TimeBack passcode, the lock screen has a Use TimeBack Passcode button as a second way in.\n\nIf you have entered a wrong passcode several times, TimeBack pauses the keypad for a while — one minute after the fifth wrong entry, then five, then fifteen, then an hour at most. Nothing is lost and nothing needs to be reset: the countdown on screen runs down on its own, and entering the right passcode clears the counter completely. There is no hidden penalty for waiting it out, and no way to make it go faster.\n\nIf you have forgotten the TimeBack passcode itself and the Face ID lock is off, there is no back door — by design. TimeBack has no account and no server, so there is nobody who could verify who you are and let you back in; anything that could reset your passcode from this device could be used by whoever is holding your phone, which would defeat the point of setting one. The remedy is the same one that applies to a forgotten Guardian Passcode — which gates Unlock Once, deleting or turning off a rule/schedule/zone, turning Prevent App Deletion off, and changing or removing the Guardian Passcode itself: delete TimeBack and install it again. That clears your passcodes along with your rules and history — a real cost, which is why it's the last resort rather than a button in Settings.",
    },
    {
      q: "I turned Auto-resume off. Why is there no notification when the break ends?",
      a: "With Auto-resume off, a break doesn't end on its own — the app stays locked until you unlock it yourself. The only \"break ended\" notification TimeBack has tells you the app is available again, which wouldn't be true here, so TimeBack doesn't send it.\n\nTo see when the break is over, open the blocked app: the time shown on the block screen is when the break ends. With Auto-resume off, the app does not unlock at that time by itself — once the time has passed, tap the button on the block screen (OK unless you've changed it) and the app opens. If the rule's daily limit has also been used up, the app stays locked: the limit comes first.\n\nIf you'd rather be unlocked automatically and get a notification, turn Auto-resume back on in the rule's break settings. Either way, break mode keeps working after you unlock: use the app for your set amount of time again and the next break starts.\n\nIf you turn Auto-resume on in the middle of a break, the change applies from the next break. The break already running still won't send a notification; once its time has passed, open TimeBack or tap the button on the block screen and the app unlocks.",
    },
    {
      q: "How do I delete a rule, schedule or zone?",
      a: "Rules, schedules and zones are all deleted the same way.\n\nOn iPhone, swipe the card up. On the Rules, Schedules or Zones tab, press and hold the card you want to remove and drag it straight up. When Release to Delete appears, let go and it's gone. If your finger drifts sideways, the swipe moves to the next card instead, so keep it vertical.\n\nIf you've set a Passcode or a Guardian Passcode (Settings → Passcodes), TimeBack asks for it before deleting.\n\nOn iPad, swipe the row in the list to the left, or touch and hold it, then tap Delete.",
    },
    {
      q: "Why does the block screen sometimes show an old page when the app locks again?",
      a: "After you tap Use 15 min and stay inside the app for the whole time, the app locks again when the time is up. The block screen you see at that moment can be the same one from 15 minutes ago: same button, same unlock time.\n\nThis comes from iOS. While you stay in the app, iOS keeps the last block screen and shows it again instead of asking TimeBack for a new one. TimeBack has no way to tell iOS to redraw it.\n\nTapping Use 15 min on that old page won't unlock the app again. That button only works once per Unlock Once. Instead, the page refreshes on the spot and shows the current state, including the correct unlock time.\n\nYou can also get the current page by leaving the app and opening it again.",
    },
  ],
  contact: {
    heading: "Didn't find your answer?",
    body: "Email us — we read every message.",
    emailLabel: "Email:",
  },
};

const zhHans: FaqContent = {
  title: "常见问题",
  intro:
    "把大家最常问的几件事集中放在这里：屏蔽到底是怎么生效的，为什么有些地方要多按一下，以及你的数据是怎么被处理的。",
  entries: [
    {
      q: "为什么有时屏蔽会延迟几秒？",
      a: "当你打开一条规则时，TimeBack 会立刻把屏蔽登记给 iOS。但你在被屏蔽 App 上看到的那层拦截页面是 iOS 自己绘制的——它有时需要几秒（偶尔更久）才刷新出来，尤其是在连续快速改动之后。拦截页面还没出现，不代表屏蔽没有生效；稍等片刻就好，反复开关反而可能让 iOS 刷新得更慢。",
    },
    {
      q: "休息结束后，为什么还要点一下「继续使用」？",
      a: "休息结束时 App 会重新锁上，TimeBack 会等你点一下「继续使用」，而不是在后台悄悄解锁。这一半是平台规则——负责显示锁定页的组件，不被允许自行完成解锁；另一半是有意为之：多这一下，正好给你一个想清楚「要不要继续」的瞬间。",
    },
    {
      q: "时间表和每日限额有什么区别？",
      a: "每日限额是用量预算：在你今天允许的分钟数用完之前，App 一直可用，用完后锁定。时间表是时间窗口：在你设定的时间段内（比如 22:00–08:00），它覆盖的 App 一律锁定，和用了多久无关。两者各自独立生效，同一个 App 可以同时被两种规则覆盖。",
    },
    {
      q: "规则没生效时，我该怎么检查？",
      a: "1）先把 TimeBack 打开一次——每次回到前台，规则都会和系统重新核对一遍。2）确认屏幕使用时间权限还在（iOS 设置 → 屏幕使用时间）。3）打开这条规则，确认它处于开启状态、选中的 App 还在。4）时间表规则再核对一下时间段和重复日。5）还不行？从 设置 → 支持 给我们发邮件——邮件会自动带上你的版本号，我们能更快帮你定位。",
    },
    {
      q: "TimeBack 会上传我的使用记录吗？",
      a: "不会。你的使用数据只留在你的设备上。TimeBack 没有账号体系，也没有任何数据统计上报。Apple 的屏幕使用时间框架在设计上也让 TimeBack 自己只能拿到匿名化的 App 引用——而不是一份可读的使用清单。",
    },
    {
      q: "为什么 TimeBack 需要屏幕使用时间权限？",
      a: "屏幕使用时间权限（Apple 的 Family Controls）是 iOS 上唯一允许一个 App 去限制另一个 App 的机制。TimeBack 的拦截页面、计时、时间表都建立在它之上。没有这个权限就无法屏蔽任何东西；如果之后撤销，所有规则也会停摆，直到重新授权。",
    },
    {
      q: "开启「防止删除 App」后，为什么所有 App 都不能删了？",
      a: "这是 iOS 这个开关本身的工作方式：Apple 的屏幕使用时间框架只提供一个设备级的「删除 App」限制，没有针对单个 App 的版本。打开「防止删除 App」后，iOS 会禁止删除这台设备上的所有 App——当然也包括 TimeBack 自己，这正是这个功能的意义；TimeBack 没有办法只保护它自己。开启前的确认弹窗会先把这一点讲清楚，你也随时可以把开关关掉（如果设置了守护者密码，关闭前会先要求输入该密码）。",
    },
    {
      q: "每日限额为什么有时会提前几分钟锁定？",
      a: "TimeBack 向 iOS 登记的触发时长就是你设定的分钟数，一分不多一分不少。但 iOS 内部有两套独立的使用时长计数：一套负责触发限额事件，另一套支撑仪表盘上显示的用量数字（与系统「屏幕使用时间」一致）。实测中两者在同一天可能相差几分钟，且事件计数往往偏快——所以偶尔会出现仪表盘还剩几分钟、锁定却已出现的情况。这发生在 iOS 内部，苹果自家的屏幕使用时间限额也有同样现象；TimeBack 在执行时刻无法读到仪表盘那套数字来校正它。\n\n如果你觉得锁得早了，打开 TimeBack 在规则卡片上用「临时解锁」（或直接关闭该规则）——主动权在你。拦截页面本身不放行：页面上的「好的」按钮只会关闭该 App、不会解除锁定，避免顺手一点就把限额废掉。每天午夜一切重新计算。",
    },
    {
      q: "时间表的时段为什么不能短于 15 分钟？",
      a: "这是 iOS 的限制，不是 TimeBack 的选择：系统不接受短于 15 分钟的拦截时段，会直接拒绝登记。以前 TimeBack 会让你存下来，它就躺在列表里显示成已启用，实际一次都不会屏蔽。现在时段不够长时「保存」按钮不会亮，并且会直接告诉你原因。\n\n有一点值得知道：跨过午夜的时段会被算成两段——午夜之前的一段和午夜之后的一段——每一段都要各自满 15 分钟。所以 23:50–08:00 存不下去（落在午夜之前的只剩十分钟不到），而 23:00–08:00 没问题。\n\n如果你要的本来就是一次短时间的屏蔽，用规则卡片上的「立即拦截」：它立刻锁上、一直锁到你自己解除，没有最短时长的要求。",
    },
    {
      q: "网站规则的用量数字，为什么有的网站不显示？",
      a: "规则卡片上的用量来自苹果的屏幕使用时间数据，网站维度已经计入（含同一 Apple 账号下开了「跨设备共享」的其他设备，比如 Mac 上用 Safari 刷的时间）。绝大多数网站都能正常显示。\n\n但实测发现，个别网站会被系统持久地归入对应 App 的用量，在任何设备上都不再产生「网站」维度的数据——目前确认的例子是 youtube.com：它的浏览时间被系统计入 YouTube App 的用量，即便删掉 Mac 上的 YouTube 网页 App、卸载 iPhone 上的 YouTube App 也一样。这发生在苹果的数据归类层，TimeBack 读不到不存在的数据。\n\n需要说明的是：限制不受影响。这类网站的浏览时间照常计入规则的限额判定，到点照常锁定——只是卡片上的用量数字看不到这部分。如果你的网站规则「数字很小却被锁定」，多半就是这种情况（或者用量发生在其他设备上）。",
    },
    {
      q: "修改系统日期/时间后，为什么规则会变得不正常？",
      a: "屏幕使用时间——TimeBack 依赖的 iOS 系统机制——是按设备时钟记账的，TimeBack 也一样。手动把时钟拨前拨后（为了测试，或关掉了自动校时），这本账当天就会乱。你可能看到：\n• 每日限额或强制休息在真实使用中不触发——时钟变动后，iOS 自己的用量计数可能当天剩余时间都停摆\n• 「新的一天」在错误的时刻清零\n• 周日的每周回顾没有到来（看起来空白的一周会被有意跳过）\n\nTimeBack 自己也有防护：时钟变动后，iOS 常会把一批陈旧的用量事件一次性补投过来，TimeBack 会有意忽略那些在墙钟上不可能成立的触发，几分钟后自动重新武装。代价被限定在最多延迟一个周期——但在时钟反复变动的一天里，防护会宁可谨慎。\n\n解决办法是耐心，不是按钮：把「自动设置日期与时间」重新打开，让设备自然跨过一个午夜，一切会自行归位。数据不会丢，规则也都还在。开着自动校时的正常跨时区旅行不受影响——这里说的是手动改时。",
    },
    {
      q: "忘记 TimeBack 密码、被锁在外面了怎么办？",
      a: "出路取决于你当初开了哪些开关。\n\n如果开着面容 ID 锁，你不会被困住：在锁屏上先用面容 ID；如果它认不出你（遮住了摄像头，或者刚刚连着失败过几次），系统会转而要求你输入设备密码。这一层降级是 iOS 自己做的，不是 TimeBack 做的——只要你能解锁这台手机，它就一定能用。如果你同时设了 TimeBack 密码，锁屏上还有一个「使用 TimeBack 密码」的入口。\n\n如果你已经连着输错了几次，TimeBack 会把键盘暂停一段时间——第五次输错后等一分钟，之后依次是五分钟、十五分钟，最长一小时。什么都不会丢，也不需要重置任何东西：屏幕上的倒计时会自己走完，而只要输对一次，计数就彻底清零。等下去没有额外的惩罚，也没有让它变快的办法。\n\n如果你忘记的正是 TimeBack 密码本身、而且没有开面容 ID 锁，那么没有后门——这是有意的。TimeBack 没有账号、没有服务器，没有任何人能核实你的身份再把你放进来；而任何能在这台设备上重置密码的入口，拿着你手机的人同样能走，那样设这把密码就失去了意义。出路和忘记守护者密码时是同一条——守护者密码管的是「临时解锁」、删除或关闭规则/时间表/围栏、关闭「防止删除 App」、以及修改或移除守护者密码本身：删除 TimeBack 再重新安装。这会把密码连同你的规则和历史一起清空——代价是真实的，所以它是最后一招，而不是设置里的一个按钮。",
    },
    {
      q: "关闭「自动恢复」后，休息结束时为什么没有通知？",
      a: "关闭「自动恢复」后，休息不会自己结束——App 会一直锁着，直到你亲手解锁。TimeBack 只有一条「休息结束」通知，内容是「可以再次使用了」，在这种设置下这句话并不成立，所以不会发送。\n\n想知道休息什么时候结束，打开被锁的 App 就行：拦截页上显示的时间就是休息结束的时间。关闭自动恢复时，到了这个时间 App 不会自己解锁；过了这个时间，点一下拦截页上的按钮（默认是「好的」），App 就会打开。如果这条规则当天的每日限额也已经用完，App 会继续锁着——限额优先。\n\n如果你更希望到点自动解锁并收到通知，在规则的休息设置里把「自动恢复」重新打开。无论哪种方式，解锁之后休息模式都照常工作：再用满设定的时长，下一次休息就会开始。\n\n如果在休息进行中才打开自动恢复，从下一次休息开始生效。正在进行的这次休息仍然不会发通知；过了结束时间后，打开 TimeBack 或点一下拦截页上的按钮，App 就会解锁。",
    },
    {
      q: "怎么删除规则、时间表和围栏？",
      a: "规则、时间表、围栏的删除方法是一样的。\n\n在 iPhone 上，把卡片往上滑就能删除。在「规则」「时间表」或「围栏」页按住要删的卡片，直接往上拖，出现「松手删除」时松开手指就删掉了。手指偏向一侧的话会变成切换到旁边的卡片，所以尽量竖直往上拖。\n\n如果在「设置」→「密码」里设了「密码」或「守护者密码」，删除前会先让你输入。\n\n在 iPad 上，把列表里的那一行往左滑，或者长按它，然后点「删除」。",
    },
    {
      q: "重新锁上时，为什么拦截页还是之前那一张？",
      a: "点了「再用 15 分钟」之后一直留在这个 App 里，时间用完时 App 会重新锁上。这时出现的拦截页，可能还是 15 分钟前那一张：按钮一样，解锁时间也是旧的。\n\n这是 iOS 的做法。只要你没离开这个 App，iOS 会留着上一张拦截页，再次锁上时直接拿出来用，不会向 TimeBack 要一张新的。TimeBack 没有办法让 iOS 重画。\n\n在这张旧页面上点「再用 15 分钟」，不会再次解锁。这个按钮每次「临时解锁」只能用一回。点了之后页面会当场刷新成现在的状态，解锁时间也会变成正确的。\n\n离开这个 App 再打开，也能看到最新的页面。",
    },
  ],
  contact: {
    heading: "还是没有找到答案？",
    body: "给我们发邮件吧，每一封我们都会看。",
    emailLabel: "邮箱：",
  },
};

const zhHant: FaqContent = {
  title: "常見問題",
  intro:
    "把大家最常問的幾件事集中放在這裡：封鎖到底是怎麼運作的，為什麼有些地方要多按一下，還有你的資料是怎麼處理的。",
  entries: [
    {
      q: "為什麼封鎖有時會延遲幾秒？",
      a: "你打開一條規則時，TimeBack 會馬上把封鎖登記到 iOS。但你在被封鎖的 App 上看到的那層封鎖畫面是 iOS 自己畫的——它有時要幾秒（偶爾更久）才刷出來，尤其是連續快速調整之後。看不到封鎖畫面，不代表封鎖沒有生效；稍等一下就好，反覆切換反而會讓 iOS 刷得更慢。",
    },
    {
      q: "休息結束後，為什麼還要按一下「繼續使用」？",
      a: "休息結束時 App 會重新鎖上，TimeBack 會等你按一下「繼續使用」，而不是在背景悄悄解鎖。一半是平台規則——負責顯示鎖定畫面的元件，不被允許自行完成解鎖；另一半是刻意的設計：多這一下，剛好留給你一個想清楚「要不要繼續」的瞬間。",
    },
    {
      q: "時間表和每日限額有什麼差別？",
      a: "「每日限額」是用量預算：在你今天允許的分鐘用完之前，App 一直可用，用完就鎖定。「時間表」是時間區間：在你設定的時段內（例如 22:00–08:00），它覆蓋的 App 一律鎖定，跟用了多久無關。兩者各自獨立運作，同一個 App 也可以同時被兩種規則覆蓋。",
    },
    {
      q: "規則沒生效時，我要怎麼檢查？",
      a: "1）先把 TimeBack 開一次——每次回到前景，規則都會跟系統重新對照。2）確認螢幕使用時間權限還在（iOS 設定 → 螢幕使用時間）。3）打開那條規則，確認它是開啟狀態、選到的 App 還在。4）時間表規則的話，再核對一下時段和重複日。5）還是不行？從 設定 → 支援 寫信給我們——信會自動帶上你的版本，我們能更快幫你定位。",
    },
    {
      q: "TimeBack 會上傳我的使用紀錄嗎？",
      a: "不會。你的使用資料只留在你的裝置上。TimeBack 沒有帳號系統，也沒有任何分析回傳。Apple 的螢幕使用時間框架在設計上也讓 TimeBack 自己只能拿到匿名化的 App 參照——而不是一份可讀的使用清單。",
    },
    {
      q: "為什麼 TimeBack 需要螢幕使用時間權限？",
      a: "螢幕使用時間權限（Apple 的 Family Controls）是 iOS 上唯一允許一個 App 去限制另一個 App 的機制。TimeBack 的封鎖畫面、計時、時間表都建立在它之上。沒這個權限就無法封鎖任何東西；如果之後被撤銷，所有規則也會停下來，直到重新授權。",
    },
    {
      q: "開啟「防止刪除 App」後，為什麼所有 App 都不能刪了？",
      a: "這是 iOS 這個開關本身的運作方式：Apple 的螢幕使用時間框架只提供一個裝置層級的「刪除 App」限制，沒有針對單一 App 的版本。打開「防止刪除 App」後，iOS 會禁止刪除這台裝置上的所有 App——當然也包括 TimeBack 自己，這正是這個功能的意義；TimeBack 沒有辦法只保護它自己。開啟前的確認視窗會先把這一點講清楚，你也隨時可以把開關關掉（如果設定了守護者密碼，關閉前會先要求輸入該密碼）。",
    },
    {
      q: "每日限額為什麼有時會提前幾分鐘鎖定？",
      a: "TimeBack 向 iOS 登記的觸發時長就是你設定的分鐘數，一分不多一分不少。但 iOS 內部有兩套獨立的使用時長計數：一套負責觸發限額事件，另一套支撐儀表板上顯示的用量數字（與系統「螢幕使用時間」一致）。實測中兩者在同一天可能相差幾分鐘，且事件計數往往偏快——所以偶爾會出現儀表板還剩幾分鐘、鎖定卻已出現的情況。這發生在 iOS 內部，Apple 自家的螢幕使用時間限額也有同樣現象；TimeBack 在執行時刻無法讀到儀表板那套數字來校正它。\n\n如果你覺得鎖得早了，打開 TimeBack 在規則卡片上用「臨時解鎖」（或直接關閉該規則）——主動權在你。封鎖畫面本身不放行：畫面上的「好的」按鈕只會關閉該 App、不會解除鎖定，避免順手一按就把限額廢掉。每天午夜一切重新計算。",
    },
    {
      q: "時間表的時段為什麼不能短於 15 分鐘？",
      a: "這是 iOS 的限制，不是 TimeBack 的選擇：系統不接受短於 15 分鐘的封鎖時段，會直接拒絕登記。以前 TimeBack 會讓你存下來，它就躺在列表裡顯示成已啟用，實際一次都不會封鎖。現在時段不夠長時「儲存」按鈕不會亮，並且會直接告訴你原因。\n\n有一點值得知道：跨過午夜的時段會被算成兩段——午夜之前的一段和午夜之後的一段——每一段都要各自滿 15 分鐘。所以 23:50–08:00 存不下去（落在午夜之前的只剩不到十分鐘），而 23:00–08:00 沒問題。\n\n如果你要的本來就是一次短時間的封鎖，用規則卡片上的「立即封鎖」：它立刻鎖上、一直鎖到你自己解除，沒有最短時長的要求。",
    },
    {
      q: "網站規則的用量數字，為什麼有的網站不顯示？",
      a: "規則卡片上的用量來自 Apple 的螢幕使用時間資料，網站維度已經計入（含同一 Apple 帳號下開了「跨裝置共享」的其他裝置，比如 Mac 上用 Safari 瀏覽的時間）。絕大多數網站都能正常顯示。\n\n但實測發現，個別網站會被系統持久地歸入對應 App 的用量，在任何裝置上都不再產生「網站」維度的資料——目前確認的例子是 youtube.com：它的瀏覽時間被系統計入 YouTube App 的用量，即便刪掉 Mac 上的 YouTube 網頁 App、移除 iPhone 上的 YouTube App 也一樣。這發生在 Apple 的資料歸類層，TimeBack 讀不到不存在的資料。\n\n需要說明的是：限制不受影響。這類網站的瀏覽時間照常計入規則的限額判定，到點照常鎖定——只是卡片上的用量數字看不到這部分。如果你的網站規則「數字很小卻被鎖定」，多半就是這種情況（或者用量發生在其他裝置上）。",
    },
    {
      q: "修改系統日期/時間後，為什麼規則會變得不正常？",
      a: "螢幕使用時間——TimeBack 所依賴的 iOS 系統機制——是依照裝置時鐘記帳的，TimeBack 也一樣。手動把時鐘往前或往後調（為了測試，或關掉了自動校時），這本帳當天就會亂掉。你可能會看到：\n• 每日限額或強制休息在實際使用中沒有觸發——時鐘變動後，iOS 自己的用量計數可能在當天剩下的時間都停擺\n• 「新的一天」在錯誤的時間點歸零\n• 週日的每週回顧沒有出現（看起來空白的一週會被刻意略過）\n\nTimeBack 自己也有防護：時鐘變動後，iOS 常會把一批過時的用量事件一次補送過來，TimeBack 會刻意忽略那些以實際時間來看不可能成立的觸發，幾分鐘後再自動重新就位。代價最多就是延遲一個週期——但在時鐘反覆變動的那一天，防護會寧可保守一點。\n\n解決辦法是耐心，不是按鈕：重新開啟「自動設定日期與時間」，讓裝置自然跨過一次午夜，一切就會自行歸位。資料不會遺失，規則也都還在。開著自動校時的一般跨時區旅行不受影響——這裡說的是手動調整時間。",
    },
    {
      q: "忘記 TimeBack 密碼、被鎖在外面了怎麼辦？",
      a: "出路取決於你當初開了哪些開關。\n\n如果開著 Face ID 鎖，你不會被困住：在鎖定畫面上先用 Face ID；如果它認不出你（鏡頭被遮住，或剛剛連續失敗了幾次），系統會改為要求你輸入裝置密碼。這一層備援是 iOS 自己做的，不是 TimeBack 做的——只要你能解鎖這支手機，它就一定能用。如果你同時設定了 TimeBack 密碼，鎖定畫面上還有一個「使用 TimeBack 密碼」按鈕，可以從那裡進去。\n\n如果你已經連續輸錯好幾次，TimeBack 會把鍵盤暫停一段時間——第五次輸錯後等一分鐘，之後依序是五分鐘、十五分鐘，最長一小時。什麼都不會遺失，也不需要重設任何東西：畫面上的倒數會自己跑完，而只要輸對一次，計數就會完全歸零。等下去沒有額外的懲罰，也沒有讓它變快的方法。\n\n如果你忘記的正是 TimeBack 密碼本身、而且沒有開 Face ID 鎖，那就沒有後門——這是刻意的。TimeBack 沒有帳號、沒有伺服器，沒有任何人能核實你的身分再讓你進來；而任何能在這台裝置上重設密碼的入口，拿著你手機的人也同樣能用，那設這組密碼就失去了意義。出路和忘記守護者密碼時是同一條——守護者密碼管的是「臨時解鎖」、刪除或關閉規則、時間表或圍欄、關閉「防止刪除 App」，以及修改或移除守護者密碼本身：刪除 TimeBack 再重新安裝。這會把密碼連同你的規則和紀錄一起清空——代價是真實的，所以它是最後一招，而不是設定裡的一個按鈕。",
    },
    {
      q: "關閉「自動恢復」後，休息結束時為什麼沒有通知？",
      a: "關閉「自動恢復」後，休息不會自己結束——App 會一直鎖著，直到你親手解鎖。TimeBack 只有一則「休息結束」通知，內容是「可以再次使用了」，在這種設定下這句話並不成立，所以不會發送。\n\n想知道休息什麼時候結束，打開被鎖的 App 就行：封鎖畫面上顯示的時間就是休息結束的時間。關閉自動恢復時，到了這個時間 App 不會自己解鎖；過了這個時間，按一下封鎖畫面上的按鈕（預設是「好的」），App 就會打開。如果這條規則當天的每日限額也已經用完，App 會繼續鎖著——限額優先。\n\n如果你更希望到點自動解鎖並收到通知，在規則的休息設定裡把「自動恢復」重新打開。無論哪種方式，解鎖之後休息模式都照常運作：再用滿設定的時長，下一次休息就會開始。\n\n如果在休息進行中才打開自動恢復，從下一次休息開始生效。正在進行的這次休息仍然不會發通知；過了結束時間後，打開 TimeBack 或按一下封鎖畫面上的按鈕，App 就會解鎖。",
    },
    {
      q: "怎麼刪除規則、時間表和圍欄？",
      a: "規則、時間表、圍欄的刪除方法是一樣的。\n\n在 iPhone 上，把卡片往上滑就能刪除。在「規則」「時間表」或「圍欄」頁按住要刪的卡片，直接往上拖，出現「放開以刪除」時放開手指就刪掉了。手指偏向一側的話會變成切換到旁邊的卡片，所以盡量垂直往上拖。\n\n如果在「設定」→「密碼」裡設了「密碼」或「守護者密碼」，刪除前會先請你輸入。\n\n在 iPad 上，把列表裡的那一列往左滑，或者長按它，然後按「刪除」。",
    },
    {
      q: "重新鎖上時，為什麼封鎖畫面還是之前那一張？",
      a: "按了「再用 15 分鐘」之後一直留在這個 App 裡，時間用完時 App 會重新鎖上。這時出現的封鎖畫面，可能還是 15 分鐘前那一張：按鈕一樣，解鎖時間也是舊的。\n\n這是 iOS 的做法。只要你沒離開這個 App，iOS 會留著上一張封鎖畫面，再次鎖上時直接拿出來用，不會向 TimeBack 要一張新的。TimeBack 沒有辦法讓 iOS 重畫。\n\n在這張舊畫面上按「再用 15 分鐘」，不會再次解鎖。這個按鈕每次「臨時解鎖」只能用一回。按了之後畫面會當場更新成現在的狀態，解鎖時間也會變成正確的。\n\n離開這個 App 再打開，也能看到最新的畫面。",
    },
  ],
  contact: {
    heading: "還是沒找到答案？",
    body: "寫信給我們吧，每一封我們都會看。",
    emailLabel: "信箱：",
  },
};

const ja: FaqContent = {
  title: "よくある質問",
  intro:
    "「ブロックの動き方」「タップが必要な理由」「データの扱い」など、いちばん多い質問だけ集めました。",
  entries: [
    {
      q: "ブロックがすぐ効かないことがあるのはなぜ？",
      a: "ルールを ON にしたとき、TimeBack は iOS にブロックをすぐに登録します。ただ、ブロック中の App に出る「ブロック画面」は iOS 側が描画する仕組みで、表示までに数秒（ときどきもう少し）かかることがあります。とくに ON/OFF を素早く繰り返した直後は遅れがちです。ブロック画面がまだ出ていなくてもブロック自体は効いていますので、少しお待ちください。何度も切り替えると、iOS の更新がかえって遅くなることがあります。",
    },
    {
      q: "休憩が終わったあとに「続けて使用」を押すのはなぜ？",
      a: "休憩が終わると App はもう一度ロックされ、TimeBack は裏でこっそり解除するのではなく、あなたが「続けて使用」をタップするのを待ちます。これは iOS の仕様上の制約でもあり（ロック画面側からの自動解除は許可されていません）、同時にデザイン上の意図でもあります — その小さなひとタップが「本当にもう一度開くか」を選び直す瞬間になります。",
    },
    {
      q: "1日の制限とスケジュールはどう違う？",
      a: "「1日の制限」は使える時間の予算です。今日の許容分を使い切るまで App は使え、使い切るとロックされます。「スケジュール」は時間帯のルールで、設定した時間帯（たとえば 22:00–08:00）はその App をどれだけ使っていたかに関係なくロックされます。両者は独立して動き、同じ App に両方を重ねて適用することもできます。",
    },
    {
      q: "ルールが効かないときに確認することは？",
      a: "1. TimeBack を一度開いてみてください — 前面に戻るたび、ルールが iOS と再同期されます。2. スクリーンタイムの許可がまだ有効か確認します（iOS 設定 → スクリーンタイム）。3. 該当ルールを開き、ON のままか、対象 App が選ばれているかを確認します。4. スケジュールの場合は時間帯と繰り返しの曜日も見直してください。5. それでも直らないときは「設定 → サポート」からメールしてください。バージョン情報が自動で入った状態で送られるので、こちらでの確認が速くなります。",
    },
    {
      q: "TimeBack は使用状況をアップロードしていますか？",
      a: "していません。使用データはあなたのデバイスから外に出ません。TimeBack にはアカウントも分析の仕組みもありません。さらに Apple のスクリーンタイム枠組み上、TimeBack 自身は匿名化された App の参照しか扱えず、「何を使っているか」の読める一覧を持つことはできない構造になっています。",
    },
    {
      q: "なぜスクリーンタイムの許可が必要なの？",
      a: "スクリーンタイム（Apple の Family Controls）は、iOS で「ある App から別の App を制限する」唯一の仕組みです。TimeBack のブロック画面、時間カウント、スケジュールは全部これに乗っています。許可がないと何もブロックできず、あとから取り消された場合はすべてのルールが停止し、再度許可するまで再開しません。",
    },
    {
      q: "「アプリの削除を防止」をオンにすると、なぜどのアプリも削除できなくなるの？",
      a: "これは iOS のスイッチ自体の仕様です。Apple のスクリーンタイム枠組みが提供するのは、デバイス全体に効く「アプリの削除」制限ひとつだけで、特定のアプリだけを守る仕組みはありません。「アプリの削除を防止」をオンにすると、iOS はこのデバイス上のすべてのアプリの削除を禁止します — もちろん TimeBack 自身も含めて。それこそがこの機能の目的で、TimeBack が自分だけを守る方法は存在しません。オンにする前の確認ダイアログでこの点を先に説明しますし、スイッチはいつでもオフにできます（ガーディアンパスコードを設定している場合は、オフにする前にそのパスコードの入力を求められます）。",
    },
    {
      q: "1日の制限が、設定より数分早くロックされることがあるのはなぜ？",
      a: "TimeBack が iOS に登録するのは、あなたが設定したそのままの分数です。ただ、iOS の内部にはアプリ使用時間のカウンターが2つあります。制限イベントを発火させるカウンターと、ダッシュボードの使用時間表示（システムのスクリーンタイムと一致）を支えるカウンターです。実測では、同じ日にこの2つが数分ずれることがあり、イベント側が先行しがちです — そのため、ダッシュボードにはまだ数分残っているのにロックが現れることがあります。これは iOS の内部で起きていることで、Apple 純正のスクリーンタイム制限にも同じ現象があります。TimeBack が実行の瞬間にダッシュボード側の数字を読んで補正することはできません。\n\nロックが早いと感じたら、TimeBack を開いてルールのカードから「一時解除」を使ってください（ルールをオフにしても構いません）— 主導権はあなたにあります。ブロック画面そのものは固いままです。「わかりました」ボタンはアプリを閉じるだけでロックは解除しないので、反射的なタップで制限が無効になることはありません。すべては深夜0時にリセットされます。",
    },
    {
      q: "ブロックの時間帯を15分より短くできないのはなぜ？",
      a: "これは TimeBack の判断ではなく iOS の制限です。システムは15分未満のブロック時間帯の監視を受け付けず、スケジュールの登録自体を拒否します。以前の TimeBack では保存だけはできてしまい、リストの中で有効に見えるのに一度もブロックしない、という状態になっていました。今は時間帯が足りないと「保存」ボタンが押せないまま、理由もその場で表示します。\n\n知っておきたいのは、日をまたぐ時間帯は2つの期間として数えられることです — 0時前の部分と0時後の部分に分かれ、それぞれに15分必要です。たとえば 23:50–08:00 は保存できません（0時前が10分足らずしかないため）が、23:00–08:00 なら問題ありません。\n\n短い一回きりのブロックがほしいだけなら、ルールのカードの「今すぐブロック」を使ってください。すぐにロックされ、あなたが解除するまでロックされたままで、最短時間の縛りもありません。",
    },
    {
      q: "ウェブサイトのルールで、使用時間が表示されないサイトがあるのはなぜ？",
      a: "ルールのカードに出る使用時間は Apple のスクリーンタイムのデータから来ていて、ウェブサイトの分も含まれています（同じ Apple アカウントで「デバイス間で共有」を有効にした他のデバイス — たとえば Mac の Safari で見た時間も含みます）。大多数のサイトは問題なく表示されます。\n\nただ実測で、一部のサイトはシステムによって対応するアプリの使用時間として恒久的に扱われ、どのデバイスでも「ウェブサイト」としてのデータを生まなくなることがわかりました。確認できている例は youtube.com です。その閲覧時間はシステム上 YouTube アプリの使用時間として記録され、Mac の YouTube ウェブアプリを消しても、iPhone の YouTube アプリを削除しても変わりません。これは Apple のデータ分類レイヤーの中で起きていて、存在しないデータを TimeBack が読むことはできません。\n\n大事な点として、ブロックには影響しません。こうしたサイトの閲覧時間もルールの制限には通常どおり計上され、時間が来ればきちんとロックされます — カードの数字にその分が見えないだけです。ウェブサイトのルールが「数字は小さいのにロックされる」場合は、たいていこれが理由です（あるいは使用が他のデバイスで起きています）。",
    },
    {
      q: "デバイスの日付や時刻を変更するとどうなる？",
      a: "スクリーンタイム — TimeBack の土台になっている iOS の仕組み — はデバイスの時計を基準に記録をつけていて、TimeBack も同じです。時計を手動で進めたり戻したりすると（テストのため、あるいは自動設定をオフにしているため）、その日の残りの記録が狂ってしまいます。たとえば次のようなことが起こりえます。\n• 実際に使っているのに「1日の制限」や強制休憩が発動しない — 時計の変更後、iOS 自身の使用時間カウントがその日の残りずっと止まってしまうことがあります\n• 「新しい一日」のリセットがずれたタイミングで起きる\n• 日曜日の「週間レビュー」が届かない（空っぽに見える週は意図的にスキップされます）\n\nTimeBack 側にも保護の仕組みがあります。時計の変更直後、iOS は古い使用イベントを一気にまとめて届けがちですが、TimeBack は実際の時刻ではありえない発火を意図的に無視し、数分後にあらためて監視をセットし直します。影響は最大でも1サイクルの遅れにとどまります — ただし時計を何度も変更した日は、保護が慎重な側に倒れます。\n\n直し方はボタンではなく、少し待つことです。「日付と時刻」の自動設定をオンに戻し、デバイスが自然に深夜0時を一度迎えれば、すべて自動で元どおりに同期されます。データは失われず、ルールもそのまま残ります。自動設定をオンにしたまま、ふつうに旅行でタイムゾーンをまたぐのは問題ありません — ここで言っているのは、手動で時計を動かした場合の話です。",
    },
    {
      q: "TimeBack のパスコードを忘れた／ロックされて入れないときは？",
      a: "どんな出口があるかは、何をオンにしていたかで決まります。\n\nFace IDロックがオンなら、閉じ込められることはありません。ロック画面で Face ID を使ってください — 認識されない場合（カメラが隠れている、または何度か失敗した場合など）は、システムが代わりにデバイスのパスコードを求めます。これは TimeBack ではなく iOS 自身の代替手段なので、デバイス本体のロックを解除できるなら必ず使えます。TimeBack のパスコードも設定しているなら、ロック画面の「TimeBackのパスコードを使う」ボタンがもうひとつの入り口になります。\n\nパスコードを何度も間違えた場合、TimeBack はしばらくキーパッドを一時停止します — 5回目の誤入力で1分、その後は5分、15分と延び、最長で1時間です。何も失われず、何かをリセットする必要もありません。画面のカウントダウンは自然に進み、正しいパスコードを一度入力すればカウンターは完全にリセットされます。待つことに隠れたペナルティはなく、早める方法もありません。\n\nTimeBack のパスコードそのものを忘れていて、Face IDロックもオフの場合、裏口はありません — 意図的にそうしています。TimeBack にはアカウントもサーバーもないので、あなたが本人かどうかを確認して中に入れてあげられる人は誰もいません。それに、このデバイス上でパスコードをリセットできる手段があれば、あなたのデバイスを手にした誰にでも同じことができてしまい、パスコードを設定する意味がなくなります。対処法は、ガーディアンパスコードを忘れたときと同じです（ガーディアンパスコードは「一時解除」、ルール・スケジュール・ゾーンの削除やオフ、「アプリの削除を防止」のオフ、そしてガーディアンパスコード自体の変更や削除を守っています）。つまり、TimeBack を削除して、もう一度インストールしてください。パスコードはルールや履歴と一緒に消去されます — 代償は本物なので、これは設定の中のボタンではなく、最後の手段なのです。",
    },
    {
      q: "「自動再開」をオフにしたら、休憩が終わっても通知が来ないのはなぜ？",
      a: "「自動再開」がオフのとき、休憩は自動では終わりません。あなたが自分で解除するまで App はロックされたままです。TimeBack の「休憩終了」の通知は「また使えるようになりました」という内容の1種類だけで、この設定ではその内容が事実と合わないため、送信しません。\n\n休憩がいつ終わるかは、ブロック中の App を開けばわかります。ブロック画面に表示されている時刻が休憩の終了時刻です。自動再開がオフの場合、その時刻になっても App は自動では解除されません。時刻を過ぎたらブロック画面のボタン（変更していなければ「わかりました」）をタップすると App が開きます。そのルールの1日の制限も使い切っている場合は、ロックされたままです。制限のほうが優先されます。\n\n自動で解除されて通知も受け取りたい場合は、ルールの休憩設定で「自動再開」をオンに戻してください。どちらの場合も、解除後は休憩モードがそのまま続きます。設定した時間だけ使うと、次の休憩が始まります。\n\n休憩の途中で自動再開をオンにした場合、変更は次の休憩から適用されます。進行中の休憩では通知は送られません。終了時刻を過ぎたら、TimeBack を開くかブロック画面のボタンをタップすると App が解除されます。",
    },
    {
      q: "ルール、スケジュール、ゾーンを削除するには？",
      a: "ルール、スケジュール、ゾーンの削除方法はすべて同じです。\n\niPhone では、カードを上にスワイプします。「ルール」「スケジュール」「ゾーン」のいずれかのタブで、削除したいカードを長押しして、まっすぐ上にドラッグしてください。「離して削除」と表示されたら指を離すと削除されます。指が横にずれると隣のカードへの切り替えになるので、まっすぐ上に動かしてください。\n\n「パスコード」または「ガーディアンパスコード」を設定している場合（「設定」→「パスコード」）、削除の前に入力を求められます。\n\niPad では、リストの行を左にスワイプするか、長押ししてから「削除」をタップします。",
    },
    {
      q: "再びロックされたとき、ブロック画面が前のままなのはなぜ？",
      a: "「あと15分」をタップしたあと、そのまま同じ App を使い続けると、時間が切れたところで App はもう一度ロックされます。このとき表示されるブロック画面が、15分前のものと同じことがあります。ボタンも解除時刻も前のままです。\n\nこれは iOS の動作です。その App から離れないかぎり、iOS は直前のブロック画面を保持していて、再びロックするときにそれをそのまま表示します。TimeBack に新しい画面を求めることはありません。TimeBack から iOS に描き直しを指示する方法もありません。\n\nこの古い画面で「あと15分」をタップしても、もう一度解除されることはありません。このボタンは「一時解除」1回につき1度だけ使えます。タップすると画面がその場で更新され、現在の状態と正しい解除時刻が表示されます。\n\nApp をいったん離れて開き直しても、最新の画面になります。",
    },
  ],
  contact: {
    heading: "答えが見つからなかったら",
    body: "メールください — ぜんぶ目を通します。",
    emailLabel: "メール：",
  },
};

const ko: FaqContent = {
  title: "자주 묻는 질문",
  intro:
    "차단이 실제로 어떻게 동작하는지, 왜 한 번 더 탭해야 하는지, 그리고 데이터를 어떻게 다루는지 — 가장 많이 받는 질문만 모았습니다.",
  entries: [
    {
      q: "차단이 가끔 몇 초 늦게 작동하는 이유는요?",
      a: "규칙을 켜면 TimeBack은 곧바로 iOS에 차단을 등록합니다. 다만 차단된 앱 위에 뜨는 차단 화면은 iOS가 직접 그리는 화면이라, 새로 고침되는 데 몇 초(가끔 더 오래)가 걸릴 수 있어요. 특히 빠르게 켜고 끄기를 반복한 직후에 더 늦어집니다. 차단 화면이 아직 안 보여도 차단 자체는 이미 적용된 상태이니 잠깐만 기다려 주세요. 자꾸 토글하면 오히려 iOS가 더 느리게 새로 고침합니다.",
    },
    {
      q: "휴식이 끝난 뒤 왜 「계속 사용」을 눌러야 하나요?",
      a: "휴식이 끝나면 앱이 다시 잠기고, TimeBack은 백그라운드에서 조용히 풀어 주는 대신 사용자가 「계속 사용」을 직접 누르길 기다립니다. 절반은 플랫폼 규정 때문이고(잠금을 보여 주는 화면이 스스로 잠금을 해제할 수 없습니다), 절반은 의도된 디자인입니다 — 그 한 번의 탭이 「정말 다시 들어갈까?」를 잠깐 멈춰 생각하는 순간이 됩니다.",
    },
    {
      q: "일일 제한과 스케줄은 어떻게 다른가요?",
      a: "「일일 제한」은 시간 예산입니다. 오늘 허용한 분을 모두 쓸 때까지는 앱을 사용할 수 있고, 다 쓰면 잠깁니다. 「스케줄」은 시간 구간입니다. 설정한 시간대(예: 22:00–08:00)에는 그동안 얼마나 썼는지와 무관하게 해당 앱이 잠깁니다. 두 가지는 독립적으로 작동하며, 같은 앱에 동시에 적용할 수도 있어요.",
    },
    {
      q: "규칙이 작동하지 않을 때 무엇을 확인하나요?",
      a: "1) TimeBack을 한 번 열어 보세요 — 앱이 전면으로 올라올 때마다 규칙이 시스템과 다시 맞춰집니다. 2) 스크린 타임 권한이 그대로 켜져 있는지 확인하세요(iOS 설정 → 스크린 타임). 3) 해당 규칙을 열어 활성 상태이고 앱이 그대로 선택돼 있는지 확인합니다. 4) 스케줄 규칙이라면 시간 구간과 반복 요일도 다시 봐 주세요. 5) 그래도 해결되지 않으면 설정 → 지원에서 메일을 보내 주세요 — 버전 정보가 자동으로 채워져 있어 더 빠르게 도와 드릴 수 있습니다.",
    },
    {
      q: "TimeBack이 제 사용 데이터를 업로드하나요?",
      a: "아니요. 사용 데이터는 기기 밖으로 나가지 않습니다. TimeBack에는 계정도, 분석 기능도 없습니다. 또한 Apple의 스크린 타임 프레임워크 구조상 TimeBack 자체도 익명화된 앱 참조만 다룰 수 있어, 무엇을 썼는지 읽을 수 있는 목록은 가지고 있지 않습니다.",
    },
    {
      q: "스크린 타임 권한이 왜 필요한가요?",
      a: "스크린 타임 권한(Apple의 Family Controls)은 iOS에서 한 앱이 다른 앱을 제한할 수 있는 유일한 통로입니다. TimeBack의 차단 화면, 시간 계산, 스케줄 — 모두 그 위에서 동작합니다. 권한이 없으면 어떤 것도 차단할 수 없고, 나중에 해제되면 다시 허용할 때까지 모든 규칙이 멈춥니다.",
    },
    {
      q: "「앱 삭제 방지」를 켜면 왜 모든 앱을 삭제할 수 없나요?",
      a: "iOS 스위치 자체가 그렇게 동작합니다. Apple의 스크린 타임 프레임워크는 기기 전체에 적용되는 「앱 삭제」 제한 하나만 제공하며, 특정 앱만 보호하는 방식은 없습니다. 「앱 삭제 방지」를 켜면 iOS는 이 기기의 모든 앱 삭제를 막습니다 — 물론 TimeBack 자신도 포함해서요. 그게 바로 이 기능의 목적이고, TimeBack이 자기만 보호할 방법은 없습니다. 켜기 전 확인 창에서 이 점을 먼저 알려 드리며, 스위치는 언제든 끌 수 있습니다(보호자 비밀번호를 설정했다면 끄기 전에 비밀번호 입력을 요구합니다).",
    },
    {
      q: "일일 제한이 가끔 몇 분 일찍 잠기는 이유는요?",
      a: "TimeBack이 iOS에 등록하는 발동 시간은 설정한 분 그대로입니다. 다만 iOS 내부에는 앱 사용 시간을 세는 카운터가 두 개 있습니다. 제한 이벤트를 발동시키는 카운터와, 대시보드에 보이는 사용량 숫자(시스템 스크린 타임과 일치)를 떠받치는 카운터입니다. 실측에서는 같은 날 이 둘이 몇 분씩 어긋날 수 있고, 이벤트 쪽이 앞서가는 경향이 있습니다 — 그래서 대시보드에는 아직 몇 분 남았는데 잠금이 먼저 나타나는 경우가 생깁니다. 이는 iOS 내부에서 벌어지는 일로, Apple 자체의 스크린 타임 제한에도 똑같이 나타납니다. TimeBack은 잠금이 걸리는 순간에 대시보드 쪽 숫자를 읽어 보정할 수 없습니다.\n\n잠금이 이르다고 느껴지면 TimeBack을 열어 규칙 카드의 「임시 해제」를 쓰세요(규칙을 꺼도 됩니다) — 주도권은 당신에게 있습니다. 차단 화면 자체는 단호하게 유지됩니다. 「확인」 버튼은 앱을 닫을 뿐 잠금을 풀지 않으니, 무심코 누른 탭 한 번으로 제한이 무너지지 않습니다. 모든 것은 자정에 초기화됩니다.",
    },
    {
      q: "차단 시간대를 왜 15분보다 짧게 설정할 수 없나요?",
      a: "TimeBack의 선택이 아니라 iOS의 제한입니다. 시스템은 15분 미만의 차단 시간대 모니터링을 받아 주지 않고 스케줄 등록 자체를 거부합니다. 예전 TimeBack에서는 일단 저장은 됐는데, 목록에서 켜진 것처럼 보이면서 실제로는 한 번도 차단하지 않는 상태가 됐습니다. 지금은 시간대가 충분히 길어질 때까지 「저장」 버튼이 켜지지 않고, 이유도 바로 알려 줍니다.\n\n알아 두면 좋은 점: 자정을 넘는 시간대는 두 구간으로 계산됩니다 — 자정 이전 부분과 이후 부분으로 나뉘고, 각 구간이 따로 15분을 채워야 합니다. 그래서 23:50–08:00은 저장되지 않지만(자정 전 구간이 10분도 안 되므로) 23:00–08:00은 문제없습니다.\n\n원하는 게 짧은 일회성 차단이라면 규칙 카드의 「지금 차단」을 쓰세요. 즉시 잠기고, 직접 풀 때까지 잠긴 채 유지되며, 최소 길이 제한도 없습니다.",
    },
    {
      q: "웹사이트 규칙에서 어떤 사이트는 사용량 숫자가 안 보이는 이유는요?",
      a: "규칙 카드의 사용량은 Apple 스크린 타임 데이터에서 오고, 웹사이트 사용량도 포함됩니다(같은 Apple 계정에서 「기기 간 공유」를 켠 다른 기기 — 예컨대 Mac의 Safari로 본 시간까지). 대부분의 웹사이트는 정상적으로 표시됩니다.\n\n다만 실측 결과, 일부 웹사이트는 시스템이 대응하는 앱의 사용량으로 영구히 분류해서, 어떤 기기에서도 「웹사이트」 차원의 데이터가 더 이상 생기지 않습니다. 확인된 예가 youtube.com입니다. 그 브라우징 시간은 YouTube 앱 사용량으로 집계되며, Mac의 YouTube 웹 앱을 지우거나 iPhone의 YouTube 앱을 삭제해도 마찬가지입니다. 이는 Apple의 데이터 분류 계층에서 일어나는 일이라, 존재하지 않는 데이터를 TimeBack이 읽을 수는 없습니다.\n\n중요한 점: 차단에는 영향이 없습니다. 이런 사이트의 브라우징 시간도 규칙의 제한 판정에는 그대로 계산되고, 시간이 되면 어김없이 잠깁니다 — 카드의 사용량 숫자에 그 몫이 안 보일 뿐입니다. 웹사이트 규칙이 「숫자는 작은데 잠기는」 경우, 대개 이것이 원인입니다(아니면 사용이 다른 기기에서 발생했거나요).",
    },
    {
      q: "기기의 날짜나 시간을 바꾸면 어떻게 되나요?",
      a: "스크린 타임 — TimeBack이 기반으로 삼는 iOS 시스템 — 은 기기 시계를 기준으로 기록을 남기고, TimeBack도 마찬가지입니다. 시계를 수동으로 앞당기거나 되돌리면(테스트 때문이든, 자동 설정을 꺼 두어서든) 그날 남은 시간 동안 이 기록이 꼬입니다. 이런 일이 생길 수 있어요.\n• 실제로 사용 중인데도 일일 제한이나 강제 휴식이 발동하지 않음 — 시계를 바꾼 뒤에는 iOS 자체의 사용 시간 집계가 그날 남은 시간 내내 멈출 수 있습니다\n• 「새로운 하루」 초기화가 엉뚱한 시점에 일어남\n• 일요일의 주간 리뷰가 오지 않음(비어 보이는 주는 일부러 건너뜁니다)\n\nTimeBack도 스스로를 보호합니다. 시계가 바뀐 직후 iOS는 지난 사용 이벤트를 한꺼번에 몰아서 보내는 경향이 있는데, TimeBack은 실제 시각으로는 불가능한 발동을 의도적으로 무시하고 몇 분 뒤 감시를 다시 설정합니다. 대가는 많아야 한 주기 지연에 그칩니다 — 다만 시계를 여러 번 바꾼 날에는 보호 장치가 신중한 쪽을 택합니다.\n\n해결책은 버튼이 아니라 기다림입니다. 「날짜 및 시간」의 자동 설정을 다시 켜고, 기기가 자정을 한 번 자연스럽게 넘기게 두면 모든 것이 저절로 다시 맞춰집니다. 데이터는 사라지지 않고 규칙도 그대로 남아 있습니다. 자동 설정을 켠 채 시간대를 넘나드는 평범한 여행은 괜찮습니다 — 여기서 말하는 건 수동으로 시계를 바꾼 경우입니다.",
    },
    {
      q: "TimeBack 비밀번호를 잊었거나 잠겨서 들어갈 수 없어요. 어떻게 하나요?",
      a: "어떤 출구가 있는지는 무엇을 켜 두었는지에 달려 있습니다.\n\nFace ID 잠금이 켜져 있다면 갇힐 일은 없습니다. 잠금 화면에서 Face ID를 사용하세요 — 얼굴을 인식하지 못하면(카메라가 가려졌거나 몇 번 실패했을 때) 시스템이 대신 기기 암호를 요청합니다. 이는 TimeBack이 아니라 iOS 자체의 대체 수단이라, 휴대폰 잠금을 풀 줄만 안다면 언제나 통합니다. TimeBack 비밀번호도 설정해 두었다면 잠금 화면의 「TimeBack 비밀번호 사용」 버튼이 또 하나의 입구가 됩니다.\n\n비밀번호를 여러 번 틀렸다면 TimeBack이 한동안 키패드를 멈춥니다 — 다섯 번째로 틀리면 1분, 이후 5분, 15분, 최대 1시간까지입니다. 잃는 것도 없고 초기화할 것도 없습니다. 화면의 카운트다운은 저절로 끝나고, 올바른 비밀번호를 한 번 입력하면 횟수는 완전히 초기화됩니다. 기다린다고 숨은 불이익이 있지도 않고, 더 빨리 끝낼 방법도 없습니다.\n\nTimeBack 비밀번호 자체를 잊었고 Face ID 잠금도 꺼져 있다면, 뒷문은 없습니다 — 의도된 설계입니다. TimeBack에는 계정도 서버도 없어서, 본인임을 확인하고 다시 들여보내 줄 사람이 아무도 없습니다. 게다가 이 기기에서 비밀번호를 재설정할 수 있는 방법이 있다면 휴대폰을 손에 쥔 누구라도 똑같이 쓸 수 있으니, 비밀번호를 설정한 의미가 사라집니다. 해결책은 보호자 비밀번호를 잊었을 때와 같습니다(보호자 비밀번호는 「임시 해제」, 규칙·스케줄·구역의 삭제나 끄기, 「앱 삭제 방지」 끄기, 그리고 보호자 비밀번호 자체의 변경이나 제거를 지킵니다). 바로 TimeBack을 삭제하고 다시 설치하는 것입니다. 그러면 규칙과 기록과 함께 비밀번호도 지워집니다 — 실제로 치르는 대가이기에, 설정 속 버튼이 아니라 최후의 수단인 것입니다.",
    },
    {
      q: "「자동 재개」를 껐더니 휴식이 끝나도 알림이 오지 않는 이유는 무엇인가요?",
      a: "「자동 재개」가 꺼져 있으면 휴식은 저절로 끝나지 않습니다. 직접 해제할 때까지 앱은 잠긴 상태로 유지됩니다. TimeBack의 「휴식 종료」 알림은 「다시 사용할 수 있습니다」라는 내용 하나뿐인데, 이 설정에서는 그 말이 사실이 아니므로 보내지 않습니다.\n\n휴식이 언제 끝나는지는 잠긴 앱을 열어 보면 알 수 있어요. 차단 화면에 표시된 시각이 휴식이 끝나는 시각입니다. 자동 재개가 꺼져 있으면 그 시각이 되어도 앱이 저절로 풀리지 않습니다. 시각이 지난 뒤 차단 화면의 버튼(바꾸지 않았다면 「확인」)을 누르면 앱이 열립니다. 그 규칙의 일일 제한까지 다 썼다면 앱은 계속 잠겨 있습니다. 제한이 우선입니다.\n\n자동으로 풀리고 알림도 받고 싶다면 규칙의 휴식 설정에서 「자동 재개」를 다시 켜 주세요. 어느 쪽이든 해제한 뒤에도 휴식 모드는 그대로 동작합니다. 설정한 시간만큼 다시 쓰면 다음 휴식이 시작됩니다.\n\n휴식 도중에 자동 재개를 켜면 다음 휴식부터 적용됩니다. 진행 중인 휴식에서는 여전히 알림이 오지 않습니다. 종료 시각이 지난 뒤 TimeBack을 열거나 차단 화면의 버튼을 누르면 앱이 풀립니다.",
    },
    {
      q: "규칙, 스케줄, 구역은 어떻게 삭제하나요?",
      a: "규칙, 스케줄, 구역은 모두 같은 방법으로 삭제합니다.\n\niPhone에서는 카드를 위로 쓸어 올립니다. 「규칙」, 「스케줄」 또는 「구역」 탭에서 삭제할 카드를 길게 누른 채 곧장 위로 끌어 주세요. 「놓으면 삭제」가 나타날 때 손을 떼면 삭제됩니다. 손가락이 옆으로 치우치면 옆 카드로 넘어가므로 수직으로 끌어 주세요.\n\n「비밀번호」나 「보호자 비밀번호」를 설정했다면(「설정」 → 「비밀번호」) 삭제하기 전에 입력을 요청합니다.\n\niPad에서는 목록의 행을 왼쪽으로 쓸어 넘기거나, 길게 누른 다음 「삭제」를 누릅니다.",
    },
    {
      q: "다시 잠길 때 차단 화면이 이전 화면 그대로인 이유는 무엇인가요?",
      a: "「15분 더」를 누른 뒤 그 앱에 계속 머물러 있으면, 시간이 다 됐을 때 앱이 다시 잠깁니다. 이때 나타나는 차단 화면이 15분 전 화면과 같을 수 있어요. 버튼도, 해제 시각도 예전 그대로입니다.\n\n이것은 iOS의 동작입니다. 그 앱을 벗어나지 않는 한 iOS는 마지막 차단 화면을 보관해 두었다가, 다시 잠글 때 그대로 보여 줍니다. TimeBack에 새 화면을 요청하지 않습니다. TimeBack이 iOS에 화면을 다시 그리라고 요청할 방법도 없습니다.\n\n이 예전 화면에서 「15분 더」를 눌러도 다시 풀리지 않습니다. 이 버튼은 「임시 해제」 한 번에 한 번만 쓸 수 있습니다. 누르면 화면이 그 자리에서 새로 고쳐져 현재 상태와 올바른 해제 시각이 표시됩니다.\n\n앱을 나갔다가 다시 열어도 최신 화면을 볼 수 있습니다.",
    },
  ],
  contact: {
    heading: "원하는 답을 못 찾으셨나요?",
    body: "메일 주세요 — 모두 확인합니다.",
    emailLabel: "이메일:",
  },
};

const de: FaqContent = {
  title: "Häufige Fragen",
  intro:
    "Eine kurze Liste der Fragen, die am häufigsten kommen — wie Sperren wirklich funktionieren, warum bestimmte Taps nötig sind, und wie deine Daten behandelt werden.",
  entries: [
    {
      q: "Warum dauert die Sperre manchmal ein paar Sekunden?",
      a: "Sobald du eine Regel aktivierst, meldet TimeBack die Sperre sofort an iOS. Den Sperrbildschirm über der gesperrten App zeichnet allerdings iOS selbst — und iOS braucht dafür gelegentlich ein paar Sekunden (manchmal länger), besonders direkt nach mehreren schnellen Änderungen. Wenn der Sperrbildschirm noch nicht da ist, ist die Sperre trotzdem schon aktiv. Kurz Geduld; ständiges Ein- und Ausschalten kann iOS sogar zusätzlich verlangsamen.",
    },
    {
      q: "Warum muss ich nach einer Pause auf „Weiter“ tippen?",
      a: "Wenn die Pause endet, sperrt sich die App erneut und TimeBack wartet, bis du auf Weiter tippst, statt im Hintergrund still zu entsperren. Das hat zwei Gründe: ein Plattform-Limit — der Sperrbildschirm darf eine Entsperrung nicht selbst auslösen — und eine bewusste Designentscheidung. Dieser eine kleine Tap ist der Moment, in dem du dich aktiv entscheidest, ob du wirklich wieder reingehen willst.",
    },
    {
      q: "Was ist der Unterschied zwischen Tageslimits und Zeitplänen?",
      a: "Ein Tageslimit ist ein Zeitbudget: Die App bleibt verfügbar, bis du die für heute erlaubten Minuten aufgebraucht hast — danach wird sie gesperrt. Ein Zeitplan ist ein Zeitfenster: In den festgelegten Stunden (etwa 22:00–08:00) sind die betroffenen Apps gesperrt, egal wie wenig du sie genutzt hast. Beide arbeiten unabhängig voneinander, und eine App kann gleichzeitig unter beiden Regeln stehen.",
    },
    {
      q: "Was prüfe ich, wenn eine Regel nicht greift?",
      a: "1) Öffne TimeBack einmal — bei jedem Wechsel in den Vordergrund werden die Regeln neu mit dem System abgeglichen. 2) Stelle sicher, dass die Bildschirmzeit-Berechtigung noch erteilt ist (iOS Einstellungen → Bildschirmzeit). 3) Öffne die Regel und prüfe, ob sie aktiviert ist und noch Apps ausgewählt sind. 4) Bei Zeitplänen: Zeitfenster und Wochentage gegenprüfen. 5) Immer noch nicht? Schreib uns über Einstellungen → Support — die E-Mail enthält automatisch deine App-Version, dann können wir schneller helfen.",
    },
    {
      q: "Lädt TimeBack meine Nutzungsdaten hoch?",
      a: "Nein. Deine Nutzungsdaten bleiben auf deinem Gerät. TimeBack hat keine Konten und kein Analytics. Auch Apples Bildschirmzeit-Framework ist so gebaut, dass TimeBack selbst nur mit anonymen App-Referenzen arbeitet — und nie eine lesbare Liste deiner Nutzung sieht.",
    },
    {
      q: "Warum braucht TimeBack die Bildschirmzeit-Berechtigung?",
      a: "Die Bildschirmzeit-Berechtigung (Apples Family Controls) ist die einzige Möglichkeit in iOS, dass eine App eine andere einschränken darf. Alles, was TimeBack tut — Sperrbildschirme, Minutenzählung, Zeitpläne — basiert darauf. Ohne diese Berechtigung kann nichts gesperrt werden, und falls sie später entzogen wird, ruhen alle Regeln, bis sie wieder erteilt wird.",
    },
    {
      q: "Warum kann ich nach dem Aktivieren von „App-Löschung verhindern“ gar keine App mehr löschen?",
      a: "So funktioniert dieser iOS-Schalter: Apples Bildschirmzeit-Framework bietet nur eine einzige, gerätweite Beschränkung für das Löschen von Apps — keine pro App. Wenn du „App-Löschung verhindern“ aktivierst, verhindert iOS das Löschen jeder App auf dem Gerät — TimeBack eingeschlossen, und genau das ist der Sinn der Funktion; TimeBack kann sich nicht nur selbst schützen. Der Bestätigungsdialog sagt dir das, bevor irgendetwas angewendet wird, und du kannst den Schalter jederzeit wieder ausschalten (hast du einen Wächter-Code eingerichtet, wird er vor dem Ausschalten abgefragt).",
    },
    {
      q: "Warum sperrt ein Tageslimit manchmal ein paar Minuten zu früh?",
      a: "TimeBack meldet iOS exakt die Minuten, die du eingestellt hast. iOS führt intern jedoch zwei getrennte Zähler für die App-Nutzung: einen, der Limit-Ereignisse auslöst, und einen hinter der Nutzungsanzeige auf dem Dashboard (die mit der System-Bildschirmzeit übereinstimmt). In unseren Messungen können die beiden am selben Tag um mehrere Minuten auseinanderliegen, wobei der Ereignis-Zähler vorausläuft — die Sperre kann also erscheinen, während das Dashboard noch ein paar Minuten Rest anzeigt. Das passiert innerhalb von iOS und betrifft auch Apples eigene Bildschirmzeit-Limits; TimeBack kann die Dashboard-Zahl im Moment der Durchsetzung nicht auslesen, um zu korrigieren.\n\nFühlt sich eine Sperre zu früh an, öffne TimeBack und nutze „Einmal entsperren“ auf der Regelkarte (oder schalte die Regel aus) — du behältst die Kontrolle. Der Sperrbildschirm selbst bleibt standhaft: Sein OK-Button schließt nur die App, ohne die Sperre aufzuheben — ein reflexhafter Tipp kann dein Limit also nicht aushebeln. Um Mitternacht beginnt alles von vorn.",
    },
    {
      q: "Warum kann ich keine Sperrzeit unter 15 Minuten einstellen?",
      a: "Das ist eine iOS-Grenze, keine Entscheidung von TimeBack: Das System überwacht kein Sperrfenster unter 15 Minuten und lehnt den Zeitplan schlicht ab. Früher ließ TimeBack dich so eines trotzdem speichern — es lag dann scheinbar aktiv in deiner Liste und hat nie etwas gesperrt. Jetzt bleibt der Speichern-Button aus, bis das Fenster lang genug ist, und nennt dir den Grund.\n\nEin Detail lohnt sich zu wissen: Ein Fenster über Mitternacht zählt als zwei getrennte Zeiträume — der Teil vor und der Teil nach Mitternacht — und jeder braucht seine eigenen 15 Minuten. 23:50–08:00 lässt sich also nicht speichern (vor Mitternacht liegen kaum zehn Minuten), 23:00–08:00 dagegen schon.\n\nWillst du eigentlich nur eine kurze, einmalige Sperre, nimm stattdessen „Jetzt sperren“ auf der Regelkarte: Die Sperre greift sofort und hält, bis du sie aufhebst — ganz ohne Mindestlänge.",
    },
    {
      q: "Warum zeigt eine Website-Regel für manche Websites keine Nutzungszahlen?",
      a: "Die Nutzungszahl auf einer Regelkarte stammt aus Apples Bildschirmzeit-Daten, und Websites sind darin enthalten — auch das Surfen auf anderen Geräten mit demselben Apple-Account, wenn „Geräteübergreifend teilen“ aktiv ist (etwa Safari auf dem Mac). Bei der großen Mehrheit der Websites funktioniert das wie erwartet.\n\nIn unseren Tests werden allerdings einzelne Websites vom System dauerhaft der zugehörigen App zugerechnet und erzeugen auf keinem Gerät mehr Daten auf Website-Ebene. Das bestätigte Beispiel ist youtube.com: Die Surfzeit wird als Nutzung der YouTube-App gezählt — selbst nachdem die YouTube-Web-App auf dem Mac gelöscht und die YouTube-App auf dem iPhone deinstalliert wurde. Das geschieht in Apples Zuordnungsschicht; TimeBack kann keine Daten lesen, die nie entstehen.\n\nDas Wichtigste: Die Sperre ist nicht betroffen. Zeit auf solchen Websites zählt ganz normal auf das Limit der Regel ein, und die Sperre kommt pünktlich — nur die Nutzungszahl auf der Karte kann diesen Anteil nicht zeigen. Sperrt eine Website-Regel, obwohl die Zahl klein aussieht, ist das meist der Grund (oder die Nutzung fand auf einem anderen Gerät statt).",
    },
    {
      q: "Was passiert, wenn ich Datum oder Uhrzeit des Geräts ändere?",
      a: "Bildschirmzeit — das iOS-System, auf dem TimeBack aufbaut — führt Buch nach der Geräteuhr, und TimeBack tut das auch. Stellst du die Uhr von Hand vor oder zurück (etwa zum Testen oder weil die automatische Zeiteinstellung aus ist), gerät diese Buchführung für den Rest des Tages durcheinander. Das kann dir dann passieren:\n• Ein Tageslimit oder eine feste Pause greift nicht, obwohl du das Gerät wirklich nutzt — nach einer Uhrzeitänderung kann die Nutzungszählung von iOS selbst für den Rest des Tages stehen bleiben\n• Der Reset für den „neuen Tag“ kommt zum falschen Zeitpunkt\n• Der Wochenrückblick am Sonntag bleibt aus (eine Woche, die leer aussieht, wird absichtlich übersprungen)\n\nTimeBack schützt sich hier auch selbst: Direkt nach einer Uhrzeitänderung liefert iOS oft einen Schwall veralteter Nutzungsereignisse auf einmal. TimeBack ignoriert bewusst Auslöser, die nach der echten Uhrzeit unmöglich sind, und stellt die Überwachung ein paar Minuten später neu scharf. Das kostet höchstens einen verzögerten Zyklus — an einem Tag mit wiederholten Uhrzeitänderungen geht der Schutz allerdings lieber auf Nummer sicher.\n\nDie Lösung heißt Geduld, nicht Knöpfe: Schalte die automatische Einstellung von Datum & Uhrzeit wieder ein, lass das Gerät einmal ganz normal Mitternacht passieren, und alles gleicht sich von selbst wieder ab. Es gehen keine Daten verloren, und deine Regeln bleiben bestehen. Ganz normales Reisen über Zeitzonen hinweg mit automatischer Uhrzeit ist kein Problem — es geht nur um manuelle Sprünge.",
    },
    {
      q: "Ich habe meinen TimeBack-Code vergessen / komme nicht mehr rein. Was jetzt?",
      a: "Welcher Ausweg dir bleibt, hängt davon ab, was du eingeschaltet hast.\n\nIst die Face-ID-Sperre an, sitzt du nicht fest: Nutze auf dem Entsperrbildschirm von TimeBack Face ID — und wenn es dich nicht erkennt (oder die Kamera verdeckt ist oder es ein paarmal fehlgeschlagen ist), bietet dir das System stattdessen deinen Gerätecode an. Das ist die Ausweichlösung von iOS selbst, nicht unsere, und sie funktioniert immer, solange du weißt, wie du das Telefon selbst entsperrst. Hast du zusätzlich einen TimeBack-Code eingerichtet, gibt es auf dem Entsperrbildschirm außerdem den Button „TimeBack-Code verwenden“ als zweiten Weg hinein.\n\nHast du den Code mehrmals falsch eingegeben, pausiert TimeBack das Tastenfeld eine Weile — eine Minute nach der fünften Fehleingabe, dann fünf, dann fünfzehn, höchstens eine Stunde. Es geht nichts verloren, und nichts muss zurückgesetzt werden: Der Countdown auf dem Bildschirm läuft von selbst ab, und der richtige Code setzt den Zähler vollständig zurück. Abwarten hat keine versteckte Strafe, und schneller geht es auch nicht.\n\nHast du den TimeBack-Code selbst vergessen und ist die Face-ID-Sperre aus, gibt es keine Hintertür — mit Absicht. TimeBack hat kein Konto und keinen Server, also gibt es niemanden, der prüfen könnte, wer du bist, und dich wieder hineinlassen könnte; alles, womit sich dein Code auf diesem Gerät zurücksetzen ließe, könnte auch jeder nutzen, der dein Telefon in der Hand hält — und dann wäre ein Code sinnlos. Der Ausweg ist derselbe wie bei einem vergessenen Wächter-Code (der „Einmal entsperren“, das Löschen oder Ausschalten einer Regel, eines Zeitplans oder einer Zone, das Ausschalten von „App-Löschung verhindern“ sowie das Ändern oder Entfernen des Wächter-Codes selbst absichert): Lösche TimeBack und installiere es neu. Dabei werden deine Codes zusammen mit deinen Regeln und deinem Verlauf gelöscht — ein echter Preis, und deshalb ist das der letzte Ausweg und kein Button in den Einstellungen.",
    },
    {
      q: "Ich habe die Auto-Fortsetzung ausgeschaltet. Warum kommt keine Mitteilung, wenn die Pause endet?",
      a: "Ist die Auto-Fortsetzung aus, endet eine Pause nicht von selbst — die App bleibt gesperrt, bis du sie selbst entsperrst. Die einzige Mitteilung zum Pausenende, die TimeBack hat, sagt dir, dass die App wieder verfügbar ist. Das würde hier nicht stimmen, also sendet TimeBack sie nicht.\n\nUm zu sehen, wann die Pause vorbei ist, öffne die gesperrte App: Die Uhrzeit auf dem Sperrbildschirm ist das Ende der Pause. Bei ausgeschalteter Auto-Fortsetzung entsperrt sich die App zu dieser Zeit nicht von selbst — sobald die Zeit vorbei ist, tippe auf die Taste auf dem Sperrbildschirm (OK, sofern du sie nicht geändert hast), und die App öffnet sich. Ist auch das Tageslimit der Regel aufgebraucht, bleibt die App gesperrt: Das Limit hat Vorrang.\n\nWenn du lieber automatisch entsperrt wirst und eine Mitteilung bekommst, schalte die Auto-Fortsetzung in den Pauseneinstellungen der Regel wieder ein. So oder so läuft der Pausenmodus nach dem Entsperren weiter: Nutze die App wieder für die eingestellte Dauer, dann beginnt die nächste Pause.\n\nSchaltest du die Auto-Fortsetzung mitten in einer Pause ein, gilt die Änderung ab der nächsten Pause. Die laufende Pause sendet weiterhin keine Mitteilung; sobald ihre Zeit vorbei ist, öffne TimeBack oder tippe auf die Taste auf dem Sperrbildschirm, und die App wird entsperrt.",
    },
    {
      q: "Wie lösche ich eine Regel, einen Zeitplan oder eine Zone?",
      a: "Regeln, Zeitpläne und Zonen werden alle auf dieselbe Weise gelöscht.\n\nAuf dem iPhone streichst du die Karte nach oben. Halte im Tab Regeln, Zeitpläne oder Zonen die Karte gedrückt, die du entfernen möchtest, und ziehe sie gerade nach oben. Wenn „Loslassen zum Löschen“ erscheint, lass los, und sie ist weg. Driftet dein Finger zur Seite, wechselt die Geste stattdessen zur nächsten Karte — also möglichst senkrecht ziehen.\n\nHast du einen Code oder einen Wächter-Code festgelegt (Einstellungen → Codes), fragt TimeBack vor dem Löschen danach.\n\nAuf dem iPad streichst du die Zeile in der Liste nach links oder hältst sie gedrückt und tippst dann auf Löschen.",
    },
    {
      q: "Warum zeigt der Sperrbildschirm manchmal eine alte Seite, wenn die App wieder gesperrt wird?",
      a: "Wenn du auf „Noch 15 Min“ tippst und die ganze Zeit in der App bleibst, wird sie nach Ablauf der Zeit wieder gesperrt. Der Sperrbildschirm, den du dann siehst, kann derselbe sein wie vor 15 Minuten: dieselbe Taste, dieselbe Entsperrzeit.\n\nDas liegt an iOS. Solange du in der App bleibst, behält iOS den letzten Sperrbildschirm und zeigt ihn erneut an, statt bei TimeBack einen neuen anzufordern. TimeBack kann iOS nicht anweisen, ihn neu zu zeichnen.\n\nEin Tipp auf „Noch 15 Min“ auf dieser alten Seite entsperrt die App nicht noch einmal. Die Taste funktioniert pro „Einmal entsperren“ nur ein einziges Mal. Stattdessen wird die Seite sofort aktualisiert und zeigt den aktuellen Stand samt richtiger Entsperrzeit.\n\nDie aktuelle Seite bekommst du auch, wenn du die App verlässt und wieder öffnest.",
    },
  ],
  contact: {
    heading: "Keine passende Antwort gefunden?",
    body: "Schreib uns — wir lesen jede Nachricht.",
    emailLabel: "E-Mail:",
  },
};

const fr: FaqContent = {
  title: "Foire aux questions",
  intro:
    "Les questions qui reviennent le plus souvent — comment le blocage agit vraiment, pourquoi certains tapotages sont nécessaires, et comment vos données sont traitées.",
  entries: [
    {
      q: "Pourquoi le blocage met-il parfois quelques secondes ?",
      a: "Quand vous activez une règle, TimeBack enregistre immédiatement le blocage auprès d'iOS. L'écran de blocage qui apparaît sur l'app concernée est toutefois dessiné par iOS lui-même — et iOS peut mettre quelques secondes (parfois davantage) à le rafraîchir, surtout juste après plusieurs changements rapides. Si l'écran n'est pas encore visible, le blocage est déjà en place. Patientez un instant ; basculer la règle plusieurs fois peut justement ralentir iOS.",
    },
    {
      q: "Pourquoi dois-je tapoter Continuer après une pause ?",
      a: "À la fin d'une pause, l'app se reverrouille et TimeBack attend que vous tapotiez Continuer plutôt que de déverrouiller en silence en arrière-plan. C'est en partie une règle plateforme — l'écran qui affiche le verrou n'a pas le droit de déverrouiller seul — et en partie un choix de design : ce petit tapotage est le moment où vous décidez si vous voulez vraiment y retourner.",
    },
    {
      q: "Quelle est la différence entre les Limites quotidiennes et les Horaires ?",
      a: "Une Limite quotidienne est un budget de temps : l'app reste disponible jusqu'à ce que vous ayez utilisé les minutes que vous avez allouées pour la journée, puis elle se verrouille. Un Horaire est une plage horaire : les apps concernées sont verrouillées pendant les heures que vous définissez (par exemple 22h00–08h00), peu importe combien de temps vous les avez utilisées. Les deux fonctionnent indépendamment, et la même app peut être couverte par les deux.",
    },
    {
      q: "Que vérifier si une règle ne fonctionne pas ?",
      a: "1) Ouvrez TimeBack une fois — les règles se resynchronisent avec le système à chaque retour au premier plan. 2) Vérifiez que l'autorisation Temps d'écran est toujours accordée (Réglages iOS → Temps d'écran). 3) Ouvrez la règle et confirmez qu'elle est activée et que des apps sont toujours sélectionnées. 4) Pour les Horaires, revérifiez la plage et les jours de répétition. 5) Toujours bloqué ? Écrivez-nous depuis Réglages → Assistance — le message arrive avec votre version d'app pré-remplie, nous pouvons ainsi vous aider plus vite.",
    },
    {
      q: "TimeBack envoie-t-il mes données d'usage ?",
      a: "Non. Vos données d'usage restent sur votre appareil. TimeBack n'a ni compte ni outils d'analyse. Le framework Temps d'écran d'Apple est aussi conçu de telle sorte que TimeBack lui-même ne manipule que des références d'apps anonymisées — jamais une liste lisible de ce que vous utilisez.",
    },
    {
      q: "Pourquoi TimeBack a-t-il besoin de l'autorisation Temps d'écran ?",
      a: "L'autorisation Temps d'écran (Family Controls d'Apple) est le seul mécanisme iOS qui permette à une app d'en limiter une autre. Tout ce que fait TimeBack — écrans de blocage, comptage des minutes, horaires — repose dessus. Sans cette autorisation, rien ne peut être bloqué ; et si elle est révoquée plus tard, toutes les règles s'arrêtent jusqu'à ce qu'elle soit redonnée.",
    },
    {
      q: "Pourquoi ne puis-je plus supprimer aucune app après avoir activé « Empêcher la suppression d'apps » ?",
      a: "C'est le fonctionnement même de cet interrupteur iOS : le framework Temps d'écran d'Apple ne propose qu'une seule restriction de suppression, à l'échelle de l'appareil — pas de version par app. Quand vous activez « Empêcher la suppression d'apps », iOS empêche la suppression de toutes les apps de l'appareil — TimeBack compris, et c'est justement le but ; TimeBack n'a aucun moyen de ne protéger que lui-même. La boîte de confirmation vous le dit avant toute application, et vous pouvez désactiver l'interrupteur à tout moment (si vous avez défini un code gardien, il vous sera demandé d'abord).",
    },
    {
      q: "Pourquoi une Limite quotidienne verrouille-t-elle parfois quelques minutes en avance ?",
      a: "TimeBack demande à iOS de déclencher la limite exactement aux minutes que vous avez fixées. Mais iOS tient deux compteurs internes distincts de l'usage des apps : celui qui déclenche les événements de limite, et celui derrière le chiffre d'usage affiché sur le tableau de bord (identique à l'app Temps d'écran du système). Dans nos mesures, les deux peuvent diverger de plusieurs minutes le même jour, le compteur d'événements prenant de l'avance — le verrou peut donc apparaître alors que le tableau de bord affiche encore quelques minutes restantes. Cela se produit à l'intérieur d'iOS et touche aussi les limites Temps d'écran d'Apple ; TimeBack ne peut pas lire le chiffre du tableau de bord au moment de l'application pour corriger.\n\nSi un verrou vous semble en avance, ouvrez TimeBack et utilisez « Déverrouiller une fois » sur la carte de la règle (ou désactivez la règle) — vous gardez la main. L'écran de blocage, lui, reste ferme : son bouton OK ferme l'app sans lever le verrou, pour qu'un tapotement réflexe ne puisse pas annuler votre limite. Tout se remet à zéro à minuit.",
    },
    {
      q: "Pourquoi ne puis-je pas définir une période de blocage de moins de 15 minutes ?",
      a: "C'est une limite d'iOS, pas un choix de TimeBack : le système refuse de surveiller une fenêtre de blocage de moins de 15 minutes et rejette l'horaire d'emblée. Avant, TimeBack vous laissait quand même l'enregistrer — il restait alors dans votre liste, l'air activé, sans jamais rien bloquer. Désormais le bouton Enregistrer reste éteint tant que la fenêtre n'est pas assez longue, et vous en donne la raison.\n\nUn détail à connaître : une fenêtre qui passe minuit compte comme deux périodes distinctes — la partie avant minuit et celle après — et chacune doit faire ses 15 minutes. Ainsi 23h50–08h00 ne s'enregistre pas (à peine dix minutes tombent avant minuit), alors que 23h00–08h00 passe sans problème.\n\nSi ce que vous voulez, c'est un blocage court et ponctuel, utilisez plutôt « Bloquer » sur la carte de la règle : le verrou s'applique immédiatement et tient jusqu'à ce que vous le leviez, sans durée minimale.",
    },
    {
      q: "Pourquoi certains sites n'affichent-ils aucun chiffre d'usage dans une règle de sites web ?",
      a: "Le chiffre d'usage sur la carte d'une règle vient des données Temps d'écran d'Apple, sites web compris — y compris la navigation sur vos autres appareils du même compte Apple si « Partager sur les appareils » est activé (Safari sur votre Mac, par exemple). Pour l'immense majorité des sites, cela fonctionne normalement.\n\nNos tests montrent toutefois que certains sites sont durablement rattachés par le système à l'app correspondante et cessent de produire des données « site web » sur tous les appareils. L'exemple confirmé est youtube.com : son temps de navigation est compté comme usage de l'app YouTube — même après suppression de l'app web YouTube sur le Mac et désinstallation de l'app YouTube sur l'iPhone. Cela se passe dans la couche d'attribution des données d'Apple ; TimeBack ne peut pas lire des données qui n'existent pas.\n\nL'essentiel : le blocage n'est pas affecté. Le temps passé sur ces sites compte normalement dans la limite de la règle, et le verrou tombe à l'heure — seul le chiffre d'usage de la carte ne peut pas montrer cette part. Si une règle de sites web verrouille alors que le chiffre paraît minuscule, c'est généralement la raison (ou l'usage a eu lieu sur un autre appareil).",
    },
    {
      q: "Que se passe-t-il si je change la date ou l'heure de l'appareil ?",
      a: "Temps d'écran — le système iOS sur lequel repose TimeBack — tient ses comptes d'après l'horloge de l'appareil, et TimeBack aussi. Avancer ou reculer l'horloge à la main (pour tester quelque chose, ou parce que l'heure automatique est désactivée) embrouille ces comptes pour le reste de la journée. Ce que vous pourriez constater :\n• Une Limite quotidienne ou une pause forcée qui ne se déclenche pas, même en utilisation réelle — après un changement d'heure, le comptage d'usage d'iOS lui-même peut rester figé pour le reste de la journée\n• Une remise à zéro « nouveau jour » qui tombe au mauvais moment\n• Le Bilan hebdomadaire du dimanche qui n'arrive pas (une semaine qui semble vide est volontairement ignorée)\n\nTimeBack se protège aussi de son côté : juste après un changement d'heure, iOS a tendance à livrer d'un coup une rafale d'événements d'usage périmés, et TimeBack ignore délibérément les déclenchements impossibles au regard de l'heure réelle, puis se réarme quelques minutes plus tard. Le coût se limite à un cycle retardé au plus — mais un jour de changements d'heure répétés, la protection penche du côté de la prudence.\n\nLa solution, c'est la patience, pas un bouton : réactivez le réglage automatique de la date et de l'heure, laissez l'appareil passer un minuit naturellement, et tout se resynchronise tout seul. Aucune donnée n'est perdue et vos règles restent en place. Voyager normalement d'un fuseau horaire à l'autre avec l'heure automatique activée ne pose aucun problème — il s'agit ici des changements manuels.",
    },
    {
      q: "J'ai oublié mon code TimeBack / je n'arrive plus à entrer. Que faire ?",
      a: "L'issue dont vous disposez dépend de ce que vous avez activé.\n\nSi le verrouillage Face ID est activé, vous n'êtes pas coincé : sur l'écran de verrouillage de TimeBack, utilisez Face ID — et s'il ne vous reconnaît pas (caméra masquée, ou plusieurs échecs d'affilée), le système vous propose à la place le code de votre appareil. C'est le recours d'iOS lui-même, pas le nôtre, et il fonctionne toujours si vous savez déverrouiller le téléphone lui-même. Si vous avez aussi défini un code TimeBack, l'écran de verrouillage propose un bouton « Utiliser le code TimeBack » comme second accès.\n\nSi vous avez saisi un code erroné plusieurs fois, TimeBack met le clavier en pause pendant un moment — une minute après la cinquième erreur, puis cinq, puis quinze, et une heure au maximum. Rien n'est perdu et rien n'est à réinitialiser : le compte à rebours à l'écran s'écoule tout seul, et saisir le bon code remet complètement le compteur à zéro. Attendre n'entraîne aucune pénalité cachée, et il n'existe aucun moyen d'accélérer.\n\nSi c'est le code TimeBack lui-même que vous avez oublié et que le verrouillage Face ID est désactivé, il n'y a pas de porte dérobée — c'est voulu. TimeBack n'a ni compte ni serveur : personne ne peut vérifier votre identité pour vous laisser rentrer ; et tout ce qui permettrait de réinitialiser votre code depuis cet appareil pourrait servir à quiconque tient votre téléphone, ce qui ôterait tout intérêt à en définir un. Le remède est le même que pour un code gardien oublié (lequel protège « Déverrouiller une fois », la suppression ou la désactivation d'une règle, d'un horaire ou d'une zone, la désactivation d'« Empêcher la suppression d'apps », ainsi que la modification ou la suppression du code gardien lui-même) : supprimez TimeBack et réinstallez-le. Vos codes sont alors effacés avec vos règles et votre historique — un vrai coût, et c'est pourquoi c'est le dernier recours plutôt qu'un bouton dans les Réglages.",
    },
    {
      q: "J'ai désactivé la Reprise auto. Pourquoi n'y a-t-il pas de notification à la fin de la pause ?",
      a: "Quand la Reprise auto est désactivée, une pause ne se termine pas toute seule — l'app reste verrouillée jusqu'à ce que vous la déverrouilliez vous-même. La seule notification de fin de pause de TimeBack indique que l'app est de nouveau disponible, ce qui ne serait pas vrai ici ; TimeBack ne l'envoie donc pas.\n\nPour savoir quand la pause est terminée, ouvrez l'app bloquée : l'heure affichée sur l'écran de blocage est celle de la fin de la pause. Avec la Reprise auto désactivée, l'app ne se déverrouille pas d'elle-même à cette heure — une fois l'heure passée, touchez le bouton de l'écran de blocage (OK, sauf si vous l'avez modifié) et l'app s'ouvre. Si la limite quotidienne de la règle est elle aussi épuisée, l'app reste verrouillée : la limite passe en premier.\n\nSi vous préférez un déverrouillage automatique accompagné d'une notification, réactivez la Reprise auto dans les réglages de pause de la règle. Dans les deux cas, le mode pause continue de fonctionner après le déverrouillage : utilisez de nouveau l'app pendant la durée définie et la pause suivante commence.\n\nSi vous activez la Reprise auto au milieu d'une pause, le changement s'applique à partir de la pause suivante. La pause en cours n'enverra toujours pas de notification ; une fois son heure passée, ouvrez TimeBack ou touchez le bouton de l'écran de blocage et l'app se déverrouille.",
    },
    {
      q: "Comment supprimer une règle, un horaire ou une zone ?",
      a: "Les règles, les horaires et les zones se suppriment tous de la même façon.\n\nSur iPhone, balayez la carte vers le haut. Dans l'onglet Règles, Horaires ou Zones, maintenez le doigt sur la carte à retirer et faites-la glisser tout droit vers le haut. Quand « Relâcher pour supprimer » apparaît, relâchez : elle est supprimée. Si votre doigt dévie sur le côté, le geste passe à la carte suivante ; gardez-le donc bien vertical.\n\nSi vous avez défini un Code ou un Code gardien (Réglages → Codes), TimeBack le demande avant de supprimer.\n\nSur iPad, balayez la ligne de la liste vers la gauche, ou maintenez le doigt dessus, puis touchez Supprimer.",
    },
    {
      q: "Pourquoi l'écran de blocage affiche-t-il parfois une ancienne page quand l'app se reverrouille ?",
      a: "Si vous touchez « + 15 min » et restez dans l'app pendant tout ce temps, elle se reverrouille une fois le délai écoulé. L'écran de blocage qui s'affiche alors peut être celui d'il y a 15 minutes : même bouton, même heure de déverrouillage.\n\nCela vient d'iOS. Tant que vous restez dans l'app, iOS conserve le dernier écran de blocage et le réaffiche au lieu d'en demander un nouveau à TimeBack. TimeBack n'a aucun moyen de demander à iOS de le redessiner.\n\nToucher « + 15 min » sur cette ancienne page ne déverrouille pas l'app une seconde fois. Ce bouton ne fonctionne qu'une fois par « Déverrouiller une fois ». À la place, la page s'actualise sur-le-champ et affiche l'état actuel, avec la bonne heure de déverrouillage.\n\nVous pouvez aussi obtenir la page à jour en quittant l'app puis en la rouvrant.",
    },
  ],
  contact: {
    heading: "Vous n'avez pas trouvé votre réponse ?",
    body: "Écrivez-nous — nous lisons chaque message.",
    emailLabel: "E-mail :",
  },
};

const es: FaqContent = {
  title: "Preguntas frecuentes",
  intro:
    "Las dudas que más nos llegan — cómo se comporta el bloqueo en realidad, por qué hacen falta ciertos toques y qué pasa con tus datos.",
  entries: [
    {
      q: "¿Por qué el bloqueo tarda a veces unos segundos?",
      a: "Cuando activas una regla, TimeBack registra el bloqueo en iOS al instante. Pero la pantalla de bloqueo que ves sobre la app la dibuja el propio iOS — y iOS puede tardar unos segundos (a veces algo más) en actualizarla, sobre todo justo después de varios cambios seguidos. Si la pantalla aún no ha aparecido, el bloqueo ya está puesto. Dale un momento; activar y desactivar la regla una y otra vez puede hacer que iOS tarde aún más.",
    },
    {
      q: "¿Por qué tengo que tocar Continuar cuando termina un descanso?",
      a: "Al terminar el descanso, la app vuelve a bloquearse y TimeBack espera a que toques Continuar en lugar de desbloquear en silencio en segundo plano. En parte es una norma de la plataforma — la pantalla que muestra el bloqueo no puede completar un desbloqueo por su cuenta. Y en parte es intencionado: ese pequeño toque es el momento de decidir si de verdad quieres volver a entrar.",
    },
    {
      q: "¿Qué diferencia hay entre los Límites diarios y los Horarios?",
      a: "Un Límite diario es un cupo de tiempo: la app sigue disponible hasta que gastas los minutos que le has asignado hoy, y entonces se bloquea. Un Horario es una franja: las apps que cubre quedan bloqueadas durante las horas que fijes (por ejemplo, de 22:00 a 08:00), por poco que las hayas usado. Funcionan de forma independiente, y una misma app puede estar cubierta por ambos.",
    },
    {
      q: "¿Qué reviso si una regla no funciona?",
      a: "1) Abre TimeBack una vez — las reglas se sincronizan con el sistema cada vez que la app pasa a primer plano. 2) Comprueba que el permiso de Tiempo de uso sigue concedido (Configuración de iOS → Tiempo de uso). 3) Abre la regla y confirma que está activada y que sigue teniendo apps seleccionadas. 4) En los Horarios, revisa la franja horaria y los días de repetición. 5) ¿Sigue sin funcionar? Escríbenos desde Configuración → Soporte: el mensaje ya viene con la versión de tu app, así te ayudamos más rápido.",
    },
    {
      q: "¿TimeBack envía mis datos de uso?",
      a: "No. Tus datos de uso se quedan en tu dispositivo. TimeBack no tiene cuentas ni analíticas. Además, el framework de Tiempo de uso de Apple está hecho de forma que TimeBack solo maneja referencias anónimas a las apps — nunca una lista legible de lo que usas.",
    },
    {
      q: "¿Por qué necesita TimeBack el permiso de Tiempo de uso?",
      a: "El permiso de Tiempo de uso (Family Controls, de Apple) es el único mecanismo que ofrece iOS para que una app pueda limitar a otra. Todo lo que hace TimeBack — pantallas de bloqueo, conteo de minutos, horarios — se apoya en él. Sin el permiso no se puede bloquear nada, y si lo retiras más adelante, todas las reglas se detienen hasta que vuelvas a concederlo.",
    },
    {
      q: "¿Por qué no puedo eliminar ninguna app tras activar Impedir la eliminación de apps?",
      a: "Así funciona ese ajuste de iOS: el framework de Tiempo de uso de Apple ofrece una única restricción de “eliminar apps” para todo el dispositivo, no una por app. Cuando activas Impedir la eliminación de apps, iOS impide que se elimine cualquier app del dispositivo — TimeBack incluida, que es justo el objetivo — y no hay forma de que TimeBack se proteja solo a sí misma. El diálogo de confirmación lo dice antes de aplicar nada, y puedes desactivar el ajuste cuando quieras (si has configurado un código del guardián, te lo pedirá primero).",
    },
    {
      q: "¿Por qué a veces un Límite diario bloquea unos minutos antes de tiempo?",
      a: "TimeBack le pide a iOS que dispare el límite exactamente en los minutos que has fijado. Sin embargo, iOS mantiene dos contadores internos distintos del uso de las apps: el que dispara los eventos de límite y el que hay detrás de la cifra de uso que ves en la app (la misma que muestra Tiempo de uso del sistema). En nuestras mediciones, los dos pueden discrepar en varios minutos el mismo día, y el contador de eventos va por delante — así que el bloqueo puede aparecer cuando la cifra aún indica unos minutos disponibles. Esto ocurre dentro de iOS y afecta también a los límites de Tiempo de uso de la propia Apple; TimeBack no puede leer esa cifra en el momento de aplicar el bloqueo para corregirla.\n\nSi un bloqueo te parece prematuro, abre TimeBack y usa “Desbloquear una vez” en la tarjeta de la regla (o desactiva la regla) — el control sigue siendo tuyo. La pantalla de bloqueo, en cambio, se mantiene firme: su botón OK cierra la app sin levantar el bloqueo, para que un toque reflejo no eche por tierra tu límite. Todo se reinicia a medianoche.",
    },
    {
      q: "¿Por qué no puedo fijar un período de bloqueo de menos de 15 minutos?",
      a: "Es un límite de iOS, no una decisión de TimeBack: el sistema se niega a supervisar una franja de bloqueo de menos de 15 minutos y rechaza el horario de plano. Antes TimeBack te dejaba guardarlo igualmente — y luego se quedaba en tu lista con aspecto de estar activo sin bloquear nada. Ahora el botón Guardar permanece desactivado hasta que la franja sea lo bastante larga, y te explica por qué.\n\nUn detalle que conviene saber: una franja que cruza la medianoche cuenta como dos períodos separados — el tramo anterior a medianoche y el posterior — y cada uno necesita sus 15 minutos. Por eso 23:50–08:00 no se guarda (apenas diez minutos caen antes de medianoche), mientras que 23:00–08:00 sí se guarda.\n\nSi lo que quieres es un bloqueo corto y puntual, usa “Bloquear ahora” en la tarjeta de la regla: se bloquea al instante y sigue bloqueado hasta que tú lo levantes, sin duración mínima.",
    },
    {
      q: "¿Por qué algunos sitios web no muestran cifras de uso en una regla de sitios web?",
      a: "La cifra de uso de la tarjeta de una regla viene de los datos de Tiempo de uso de Apple, y los sitios web están incluidos — incluso la navegación en otros dispositivos con la misma cuenta de Apple si tienes activado compartir entre dispositivos (Safari en tu Mac, por ejemplo). La inmensa mayoría de los sitios aparecen como cabe esperar.\n\nEn nuestras pruebas, sin embargo, hay unos pocos sitios que el sistema atribuye de forma persistente a la app correspondiente y que ya no generan datos a nivel de sitio web en ningún dispositivo. El caso confirmado es youtube.com: su tiempo de navegación se cuenta como uso de la app de YouTube — incluso tras quitar la app web de YouTube en el Mac y desinstalar la app de YouTube en el iPhone. Esto pasa dentro de la capa de atribución de datos de Apple, y TimeBack no puede leer datos que nunca llegan a existir.\n\nLo importante: el bloqueo no se ve afectado. El tiempo en esos sitios sigue contando para el límite de la regla y el bloqueo llega puntual — lo único que no puede reflejar esa parte es la cifra de la tarjeta. Si una regla de sitios web se bloquea mostrando una cifra minúscula, esta suele ser la razón (o el uso se produjo en otro dispositivo).",
    },
    {
      q: "¿Qué pasa si cambio la fecha o la hora del dispositivo?",
      a: "Tiempo de uso — el sistema de iOS sobre el que se construye TimeBack — lleva sus cuentas según el reloj del dispositivo, y TimeBack también. Adelantar o atrasar el reloj a mano (para probar algo, o porque tienes desactivada la hora automática) descuadra esas cuentas durante el resto del día. Esto es lo que podrías ver:\n• Un Límite diario o un descanso obligatorio que no salta aunque estés usando el dispositivo de verdad — tras un cambio de hora, el propio recuento de uso de iOS puede quedarse parado el resto del día\n• El reinicio del “nuevo día” llegando en el momento equivocado\n• El Resumen semanal del domingo que no llega (una semana que parece vacía se omite a propósito)\n\nTimeBack también se protege: justo después de un cambio de hora, iOS suele entregar de golpe una ráfaga de eventos de uso atrasados, y TimeBack ignora a propósito los disparos que son imposibles según la hora real, y vuelve a armarse unos minutos después. El coste se limita, como mucho, a un ciclo con retraso — pero en un día de cambios de hora repetidos, la protección peca de prudente.\n\nLa solución es paciencia, no botones: vuelve a activar el ajuste automático de fecha y hora, deja que el dispositivo pase una medianoche con normalidad y todo se resincronizará solo. No se pierde ningún dato y tus reglas siguen en su sitio. Viajar entre zonas horarias con la hora automática activada no da problemas — esto va de cambios manuales.",
    },
    {
      q: "He olvidado mi código de TimeBack / me he quedado fuera. ¿Qué hago?",
      a: "La salida que tienes depende de lo que hayas activado.\n\nSi el bloqueo con Face ID está activado, no te quedas atrapado: en la pantalla de desbloqueo de TimeBack, usa Face ID — y si no te reconoce (o la cámara está tapada, o ya ha fallado varias veces), el sistema te ofrece en su lugar el código del dispositivo. Es el recurso del propio iOS, no nuestro, y siempre funciona si sabes desbloquear el teléfono en sí. Si además configuraste un código de TimeBack, la pantalla de desbloqueo tiene un botón “Usar el código de TimeBack” como segunda vía de entrada.\n\nSi has introducido un código incorrecto varias veces, TimeBack pausa el teclado durante un rato — un minuto tras el quinto intento fallido, luego cinco, luego quince y, como máximo, una hora. No se pierde nada ni hay que restablecer nada: la cuenta atrás de la pantalla se agota sola, y al introducir el código correcto el contador se pone a cero por completo. Esperar no tiene ninguna penalización oculta, y no hay forma de acelerarlo.\n\nSi lo que has olvidado es el propio código de TimeBack y el bloqueo con Face ID está desactivado, no hay puerta trasera — a propósito. TimeBack no tiene cuentas ni servidor, así que no hay nadie que pueda verificar quién eres y dejarte entrar; cualquier cosa que permitiera restablecer tu código desde este dispositivo podría usarla quien tenga tu teléfono en la mano, y entonces configurar un código no serviría de nada. El remedio es el mismo que para un código del guardián olvidado (que protege “Desbloquear una vez”, eliminar o desactivar una regla, un horario o una zona, desactivar Impedir la eliminación de apps y cambiar o quitar el propio código del guardián): elimina TimeBack y vuelve a instalarla. Eso borra tus códigos junto con tus reglas y tu historial — un coste real, y por eso es el último recurso y no un botón en Configuración.",
    },
    {
      q: "He desactivado la Reanudación automática. ¿Por qué no hay notificación cuando termina el descanso?",
      a: "Con la Reanudación automática desactivada, un descanso no termina por sí solo — la app sigue bloqueada hasta que la desbloqueas tú. La única notificación de fin de descanso que tiene TimeBack te dice que la app vuelve a estar disponible, lo cual no sería cierto aquí, así que TimeBack no la envía.\n\nPara ver cuándo acaba el descanso, abre la app bloqueada: la hora que aparece en la pantalla de bloqueo es cuando termina el descanso. Con la Reanudación automática desactivada, la app no se desbloquea sola a esa hora — cuando haya pasado, toca el botón de la pantalla de bloqueo (OK, salvo que lo hayas cambiado) y la app se abre. Si además se ha agotado el límite diario de la regla, la app sigue bloqueada: el límite va primero.\n\nSi prefieres que se desbloquee automáticamente y recibir una notificación, vuelve a activar la Reanudación automática en los ajustes de descanso de la regla. En cualquier caso, el modo descanso sigue funcionando después de desbloquear: usa la app de nuevo durante el tiempo que hayas fijado y empieza el siguiente descanso.\n\nSi activas la Reanudación automática en mitad de un descanso, el cambio se aplica a partir del siguiente. El descanso en curso seguirá sin enviar notificación; cuando haya pasado su hora, abre TimeBack o toca el botón de la pantalla de bloqueo y la app se desbloquea.",
    },
    {
      q: "¿Cómo elimino una regla, un horario o una zona?",
      a: "Las reglas, los horarios y las zonas se eliminan todos de la misma forma.\n\nEn el iPhone, desliza la tarjeta hacia arriba. En la pestaña Reglas, Horarios o Zonas, mantén pulsada la tarjeta que quieres quitar y arrástrala recta hacia arriba. Cuando aparezca “Suelta para eliminar”, suelta y desaparece. Si el dedo se desvía hacia un lado, el gesto pasa a la tarjeta siguiente, así que mantenlo vertical.\n\nSi has definido un Código o un Código del guardián (Configuración → Códigos), TimeBack te lo pide antes de eliminar.\n\nEn el iPad, desliza la fila de la lista hacia la izquierda, o mantenla pulsada, y luego toca Borrar.",
    },
    {
      q: "¿Por qué la pantalla de bloqueo muestra a veces una página antigua cuando la app vuelve a bloquearse?",
      a: "Si tocas “15 min más” y te quedas dentro de la app todo ese tiempo, la app vuelve a bloquearse cuando se acaba. La pantalla de bloqueo que ves en ese momento puede ser la misma de hace 15 minutos: el mismo botón y la misma hora de desbloqueo.\n\nEsto viene de iOS. Mientras sigues en la app, iOS conserva la última pantalla de bloqueo y la muestra de nuevo en lugar de pedirle una nueva a TimeBack. TimeBack no tiene forma de pedirle a iOS que la vuelva a dibujar.\n\nTocar “15 min más” en esa página antigua no desbloquea la app otra vez. Ese botón solo funciona una vez por cada “Desbloquear una vez”. En su lugar, la página se actualiza en el momento y muestra el estado actual, con la hora de desbloqueo correcta.\n\nTambién puedes ver la página actual saliendo de la app y volviendo a abrirla.",
    },
  ],
  contact: {
    heading: "¿No has encontrado tu respuesta?",
    body: "Escríbenos — leemos todos los mensajes.",
    emailLabel: "Correo:",
  },
};

const tr: FaqContent = {
  title: "Sıkça Sorulan Sorular",
  intro:
    "En sık sorulan şeylerin kısa bir listesi: engellemenin gerçekte nasıl çalıştığı, bazı dokunuşların neden gerektiği ve verilerinin nasıl işlendiği.",
  entries: [
    {
      q: "Engelleme neden bazen birkaç saniye sürüyor?",
      a: "Bir kuralı açtığında TimeBack engeli hemen iOS'a kaydeder. Ama engellenen bir uygulamada gördüğün engel ekranını iOS'un kendisi çizer; iOS'un bu ekranı yenilemesi, özellikle art arda birkaç hızlı değişiklikten sonra, birkaç saniye (bazen daha uzun) sürebilir. Engel ekranı henüz görünmediyse bile engel zaten yerindedir. Biraz bekle; kuralı tekrar tekrar açıp kapatmak iOS'un daha da geç kalmasına yol açabilir.",
    },
    {
      q: "Mola bittikten sonra neden Devam'a dokunmam gerekiyor?",
      a: "Mola bittiğinde uygulama yeniden kilitlenir ve TimeBack, kilidi arka planda sessizce açmak yerine senin Devam'a dokunmanı bekler. Bunun bir kısmı platformun kuralıdır: kilidi gösteren ekranın kilidi kendi başına açmasına izin verilmez. Bir kısmı da bilinçli bir tercih: o küçük dokunuş, gerçekten geri dönmek isteyip istemediğine karar vermen için bir an.",
    },
    {
      q: "Günlük Sınırlar ile Programlar arasındaki fark nedir?",
      a: "Günlük Sınır bir süre bütçesidir: uygulama, bugün için ayırdığın dakikaları bitirene kadar kullanılabilir, sonra kilitlenir. Program ise bir zaman aralığıdır: kapsadığı uygulamalar, ne kadar az kullanmış olursan ol, belirlediğin saatlerde (örneğin 22:00–08:00) kilitli kalır. İkisi birbirinden bağımsız çalışır ve bir uygulama ikisinin kapsamına birden girebilir.",
    },
    {
      q: "Bir kural çalışmıyorsa neleri kontrol etmeliyim?",
      a: "1) TimeBack'i bir kez aç; uygulama her ön plana geldiğinde kurallar sistemle yeniden eşitlenir. 2) Ekran Süresi izninin hâlâ verili olduğundan emin ol (iOS Ayarlar → Ekran Süresi). 3) Kuralı aç; açık olduğunu ve hâlâ seçili uygulamaları olduğunu kontrol et. 4) Programlarda zaman aralığını ve tekrar günlerini bir kez daha gözden geçir. 5) Hâlâ olmuyor mu? Ayarlar → Destek'ten bize e-posta gönder; ileti, uygulama sürümün önceden doldurulmuş olarak gelir, böylece daha hızlı yardım edebiliriz.",
    },
    {
      q: "TimeBack uygulama kullanımımı bir yere yüklüyor mu?",
      a: "Hayır. Kullanım verilerin aygıtında kalır. TimeBack'te hesap da yok, analiz de. Apple'ın Ekran Süresi altyapısı da TimeBack'in yalnızca anonim uygulama referanslarıyla çalışacağı şekilde tasarlanmıştır; neleri kullandığının okunabilir bir listesini göremez.",
    },
    {
      q: "TimeBack neden Ekran Süresi iznine ihtiyaç duyuyor?",
      a: "Ekran Süresi izni (Apple'ın Family Controls'ü), iOS'un bir uygulamanın başka bir uygulamayı sınırlamasına izin verdiği tek mekanizmadır. TimeBack'in yaptığı her şey (engel ekranları, dakika sayımı, programlar) bunun üzerine kuruludur. İzin olmadan hiçbir şey engellenemez; izin sonradan geri alınırsa, yeniden verilene kadar tüm kurallar durur.",
    },
    {
      q: "Silmeyi Engelle'yi açtıktan sonra neden hiçbir uygulamayı silemiyorum?",
      a: "iOS'taki bu ayar böyle çalışır: Apple'ın Ekran Süresi altyapısı, uygulama başına değil, aygıtın tamamı için tek bir “uygulama silme” kısıtlaması sunar. Silmeyi Engelle'yi açtığında iOS, aygıttaki tüm uygulamaların silinmesini engeller (amaç da zaten bu olduğu için TimeBack dahil) ve TimeBack'in yalnızca kendini koruması mümkün değildir. Onay penceresi, hiçbir şey uygulanmadan önce bunu söyler; ayarı istediğin zaman kapatabilirsin (Koruyucu Parolası ayarladıysan, kapatmadan önce o parola sorulur).",
    },
    {
      q: "Günlük Sınır neden bazen birkaç dakika erken kilitliyor?",
      a: "TimeBack, iOS'tan sınırı tam olarak belirlediğin dakikada tetiklemesini ister. Ancak iOS, uygulama kullanımı için iki ayrı iç sayaç tutar: biri sınır olaylarını tetikler, diğeri panelde gördüğün kullanım rakamının arkasındadır (bu rakam sistemdeki Ekran Süresi ile aynıdır). Ölçümlerimizde bu ikisi aynı gün içinde birkaç dakika farklı olabiliyor ve olay sayacı önde gidiyor; bu yüzden panel hâlâ birkaç dakika kaldığını gösterirken kilit gelebilir. Bu, iOS'un içinde olur ve Apple'ın kendi Ekran Süresi sınırlarını da etkiler; TimeBack, engeli uyguladığı anda panel rakamını okuyup bunu düzeltemez.\n\nKilit erken geldi gibi hissediyorsan TimeBack'i aç ve kuralın kartındaki Bir Kez Aç'ı kullan (ya da kuralı kapat); kontrol sende kalır. Engel ekranının kendisi ise taviz vermez: Tamam düğmesi kilidi kaldırmadan uygulamayı kapatır, böylece refleksle yapılan bir dokunuş sınırını bozamaz. Her şey gece yarısı sıfırlanır.",
    },
    {
      q: "Neden 15 dakikadan kısa bir engelleme aralığı ayarlayamıyorum?",
      a: "Bu, TimeBack'in değil iOS'un koyduğu bir sınır: sistem 15 dakikadan kısa bir engelleme aralığını izlemeyi reddeder ve programı doğrudan geri çevirir. TimeBack eskiden yine de kaydetmene izin veriyordu; program listende açık görünür ama hiçbir şeyi engellemezdi. Artık aralık yeterince uzun olana kadar Kaydet düğmesi kapalı kalıyor ve nedenini söylüyor.\n\nBilmeye değer bir ayrıntı: gece yarısını geçen bir aralık iki ayrı dönem sayılır (gece yarısından önceki ve sonraki kısım) ve her birinin kendi 15 dakikası olmalıdır. Bu yüzden 23:50–08:00 kaydedilmez (gece yarısından önce ancak on dakika kalıyor), 23:00–08:00 ise sorunsuzdur.\n\nİstediğin kısa, tek seferlik bir engelse kuralın kartındaki Şimdi Engelle'yi kullan: hemen kilitler ve sen kaldırana kadar kilitli kalır, en kısa süre sınırı yoktur.",
    },
    {
      q: "Web sitesi kuralında bazı siteler neden kullanım rakamı göstermiyor?",
      a: "Bir kuralın kartındaki kullanım rakamı Apple'ın Ekran Süresi verilerinden gelir ve web siteleri de buna dahildir; aygıtlar arası paylaşım açıksa, aynı Apple Hesabı'yla oturum açılmış başka aygıtlardaki gezinme bile (örneğin Mac'indeki Safari) sayılır. Web sitelerinin büyük çoğunluğu beklendiği gibi görünür.\n\nAma testlerimizde birkaç web sitesi, sistem tarafından kalıcı olarak ilgili uygulamaya atfediliyor ve hiçbir aygıtta web sitesi düzeyinde veri üretmiyor. Doğrulanmış örnek youtube.com: buradaki gezinme süresi YouTube uygulamasının kullanımı olarak sayılıyor; Mac'teki YouTube web uygulamasını kaldırıp iPhone'daki YouTube uygulamasını sildikten sonra bile. Bu, Apple'ın veri atama katmanında olur ve TimeBack hiç görünmeyen bir veriyi okuyamaz.\n\nÖnemli olan şu: engelleme etkilenmez. Bu sitelerde geçen süre yine kuralın sınırına sayılır ve kilit yine zamanında gelir; yalnızca kartın kullanım rakamı bu payı gösteremez. Bir web sitesi kuralı çok küçük bir rakam gösterirken kilitleniyorsa nedeni genellikle budur (ya da kullanım başka bir aygıtta olmuştur).",
    },
    {
      q: "Aygıtın tarihini ya da saatini değiştirirsem ne olur?",
      a: "TimeBack'in üzerine kurulu olduğu iOS sistemi Ekran Süresi, hesabını aygıtın saatine göre tutar; TimeBack de öyle. Saati ileri ya da geri almak (bir şey denemek için ya da otomatik saat kapalıyken) bu hesabı günün geri kalanında karıştırır. Görebileceklerin:\n• Gerçek kullanım sırasında bile tetiklenmeyen bir Günlük Sınır ya da zorunlu mola; saat değişikliğinden sonra iOS'un kendi kullanım sayımı günün geri kalanında takılı kalabilir\n• “Yeni gün” sıfırlamasının yanlış anda gelmesi\n• Pazar günkü Haftalık Özet'in gelmemesi (boş görünen bir hafta bilerek atlanır)\n\nTimeBack burada kendini de korur: saat değişikliğinin hemen ardından iOS genellikle bir yığın eski kullanım olayını bir anda gönderir; TimeBack, gerçek saate göre imkânsız olan tetiklemeleri bilerek yok sayar ve birkaç dakika sonra kendini yeniden kurar. Bedeli en fazla bir gecikmiş döngüyle sınırlıdır; ama saatin tekrar tekrar değiştirildiği bir günde bu koruma temkinli davranmayı seçer.\n\nÇözüm düğmeler değil, sabır: otomatik tarih ve saati yeniden aç, aygıtın doğal bir gece yarısını geçirmesine izin ver; her şey kendiliğinden yeniden eşitlenir. Hiçbir veri kaybolmaz, kuralların yerinde kalır. Otomatik saat açıkken saat dilimleri arasında normal seyahat etmek sorun değildir; bu durum yalnızca elle yapılan atlamalarla ilgilidir.",
    },
    {
      q: "TimeBack parolamı unuttum / uygulamaya giremiyorum. Ne yapmalıyım?",
      a: "Hangi çıkış yolunun olduğu, neleri açtığına bağlı.\n\nFace ID kilidi açıksa takılıp kalmazsın: kilit ekranında Face ID'yi kullan; seni tanımazsa (ya da kamera kapalıysa veya birkaç kez başarısız olduysan) sistem bunun yerine aygıt parolanı sorar. Bu bizim değil, iOS'un kendi yedek yoludur ve telefonun kilidini nasıl açacağını bildiğin sürece her zaman çalışır. Ayrıca bir TimeBack parolası da ayarladıysan, kilit ekranında ikinci bir giriş yolu olarak TimeBack Parolasını Kullan düğmesi bulunur.\n\nBirkaç kez yanlış parola girdiysen TimeBack tuş takımını bir süre durdurur: beşinci yanlış girişten sonra bir dakika, sonra beş, sonra on beş, en fazla da bir saat. Hiçbir şey kaybolmaz, hiçbir şeyi sıfırlamak gerekmez: ekrandaki geri sayım kendiliğinden biter ve doğru parolayı girmek sayacı tamamen temizler. Beklemenin gizli bir cezası yoktur, süreyi hızlandırmanın da bir yolu yoktur.\n\nTimeBack parolasının kendisini unuttuysan ve Face ID kilidi kapalıysa, arka kapı yoktur; bu bilinçli bir tasarım. TimeBack'in hesabı da sunucusu da yok, yani kim olduğunu doğrulayıp seni içeri alabilecek kimse yok; bu aygıttan parolanı sıfırlayabilecek herhangi bir yol, telefonunu elinde tutan herkes tarafından da kullanılabilirdi ve parola koymanın anlamı kalmazdı. Çözüm, unutulan bir Koruyucu Parolası için geçerli olanla aynıdır (Koruyucu Parolası; Bir Kez Aç'ı, bir kuralı/programı/bölgeyi silmeyi ya da kapatmayı, Silmeyi Engelle'yi kapatmayı ve Koruyucu Parolasının kendisini değiştirmeyi ya da kaldırmayı korur): TimeBack'i sil ve yeniden yükle. Bu, parolalarını kurallarınla ve geçmişinle birlikte siler; gerçek bir bedeli var, bu yüzden Ayarlar'da bir düğme değil, son çaredir.",
    },
    {
      q: "Otomatik devam'ı kapattım. Mola bittiğinde neden bildirim gelmiyor?",
      a: "Otomatik devam kapalıyken mola kendiliğinden bitmez; sen kilidi açana kadar uygulama kilitli kalır. TimeBack'in tek “mola bitti” bildirimi uygulamanın yeniden kullanılabilir olduğunu söyler. Bu durumda bu doğru olmayacağı için TimeBack bildirimi göndermez.\n\nMolanın ne zaman bittiğini görmek için engellenen uygulamayı aç: engel ekranında gösterilen saat, molanın bittiği saattir. Otomatik devam kapalıyken uygulama o saatte kendiliğinden açılmaz; saat geçtikten sonra engel ekranındaki düğmeye (değiştirmediysen Tamam) dokun, uygulama açılır. Kuralın günlük sınırı da dolduysa uygulama kilitli kalır: önce sınır gelir.\n\nKilidin otomatik açılmasını ve bildirim almayı tercih ediyorsan, kuralın mola ayarlarından Otomatik devam'ı yeniden aç. Her iki durumda da kilidi açtıktan sonra mola modu çalışmaya devam eder: uygulamayı belirlediğin süre kadar yeniden kullanırsan bir sonraki mola başlar.\n\nOtomatik devam'ı bir molanın ortasında açarsan değişiklik bir sonraki moladan itibaren geçerli olur. Devam eden mola yine bildirim göndermez; süresi geçtikten sonra TimeBack'i aç ya da engel ekranındaki düğmeye dokun, uygulamanın kilidi açılır.",
    },
    {
      q: "Bir kuralı, programı veya bölgeyi nasıl silerim?",
      a: "Kurallar, programlar ve bölgeler aynı şekilde silinir.\n\niPhone'da kartı yukarı kaydır. Kurallar, Programlar veya Bölgeler sekmesinde kaldırmak istediğin karta basılı tut ve dümdüz yukarı sürükle. “Silmek için bırak” göründüğünde parmağını kaldır, kart silinir. Parmağın yana kayarsa hareket bir sonraki karta geçer; bu yüzden dikey tut.\n\nBir Parola veya Koruyucu Parolası belirlediysen (Ayarlar → Parolalar), TimeBack silmeden önce bunu sorar.\n\niPad'de listedeki satırı sola kaydır ya da satıra basılı tut, ardından Sil'e dokun.",
    },
    {
      q: "Uygulama yeniden kilitlendiğinde engel ekranı neden bazen eski sayfayı gösteriyor?",
      a: "“15 dk kullan” düğmesine dokunup bu süre boyunca uygulamanın içinde kalırsan, süre dolduğunda uygulama yeniden kilitlenir. O anda gördüğün engel ekranı 15 dakika önceki ekranın aynısı olabilir: aynı düğme, aynı kilit açılma saati.\n\nBu, iOS'tan kaynaklanır. Uygulamadan çıkmadığın sürece iOS son engel ekranını saklar ve TimeBack'ten yenisini istemek yerine onu tekrar gösterir. TimeBack'in iOS'a ekranı yeniden çizdirmesinin bir yolu yoktur.\n\nBu eski sayfada “15 dk kullan” düğmesine dokunmak uygulamanın kilidini yeniden açmaz. Bu düğme her “Bir Kez Aç” için yalnızca bir kez çalışır. Bunun yerine sayfa hemen yenilenir ve doğru kilit açılma saatiyle birlikte güncel durumu gösterir.\n\nUygulamadan çıkıp yeniden açarak da güncel sayfayı görebilirsin.",
    },
  ],
  contact: {
    heading: "Yanıtını bulamadın mı?",
    body: "Bize e-posta gönder; her iletiyi okuyoruz.",
    emailLabel: "E-posta:",
  },
};

const ptBR: FaqContent = {
  title: "Perguntas frequentes",
  intro:
    "As dúvidas que mais aparecem — como o bloqueio funciona na prática, por que alguns toques são necessários e o que acontece com os seus dados.",
  entries: [
    {
      q: "Por que o bloqueio às vezes demora alguns segundos?",
      a: "Quando você ativa uma regra, o TimeBack registra o bloqueio no iOS na hora. Mas a página de bloqueio que aparece sobre um app bloqueado é desenhada pelo próprio iOS — e o iOS pode levar alguns segundos (às vezes mais) para atualizá-la, principalmente logo depois de várias mudanças seguidas. Se a página de bloqueio ainda não apareceu, o bloqueio já está valendo. Espere um pouco; ativar e desativar a regra várias vezes pode fazer o iOS demorar ainda mais.",
    },
    {
      q: "Por que preciso tocar em Continuar quando uma pausa termina?",
      a: "Quando a pausa termina, o app volta a ficar bloqueado, e o TimeBack espera você tocar em Continuar em vez de desbloquear em silêncio, em segundo plano. Em parte, é uma regra da plataforma — a tela que mostra o bloqueio não pode concluir um desbloqueio sozinha. E em parte é de propósito: esse toque é um momento para decidir se você quer mesmo voltar.",
    },
    {
      q: "Qual é a diferença entre Limites diários e Horários?",
      a: "Um Limite diário é uma cota de tempo: o app continua disponível até você usar os minutos que liberou para hoje, e aí ele é bloqueado. Um Horário é uma faixa de tempo: os apps que ele cobre ficam bloqueados nas horas que você definir (por exemplo, 22:00–08:00), não importa quanto você os tenha usado. Os dois funcionam de forma independente, e um mesmo app pode estar nos dois.",
    },
    {
      q: "O que verificar se uma regra não funcionar?",
      a: "1) Abra o TimeBack uma vez — as regras são sincronizadas de novo com o sistema sempre que o app vem para o primeiro plano. 2) Confira se a permissão do Tempo de Uso continua concedida (Ajustes do iOS → Tempo de Uso). 3) Abra a regra e confirme que ela está ativada e ainda tem apps selecionados. 4) Nos Horários, confira a faixa de horário e os dias de repetição. 5) Ainda não resolveu? Mande um e-mail em Ajustes → Suporte — a mensagem já vem preenchida com a versão do app, o que ajuda a gente a responder mais rápido.",
    },
    {
      q: "O TimeBack envia os meus dados de uso?",
      a: "Não. Os seus dados de uso ficam no seu dispositivo. O TimeBack não tem contas nem análises. Além disso, o framework do Tempo de Uso da Apple foi feito para que o próprio TimeBack só lide com referências anônimas aos apps — nunca com uma lista legível do que você usa.",
    },
    {
      q: "Por que o TimeBack precisa da permissão do Tempo de Uso?",
      a: "A permissão do Tempo de Uso (Family Controls, da Apple) é o único mecanismo do iOS que permite que um app limite outro. Tudo o que o TimeBack faz — páginas de bloqueio, contagem de minutos, horários — depende dela. Sem a permissão, nada pode ser bloqueado; e se ela for revogada depois, todas as regras param até que ela seja concedida de novo.",
    },
    {
      q: "Por que não consigo apagar nenhum app depois de ativar Impedir remoção?",
      a: "É assim que esse ajuste do iOS funciona: o framework do Tempo de Uso da Apple oferece uma única restrição de “apagar apps” para o dispositivo inteiro, não uma por app. Quando você ativa Impedir remoção, o iOS impede que qualquer app do dispositivo seja apagado — inclusive o TimeBack, que é justamente o objetivo — e não existe forma de o TimeBack proteger só a si mesmo. A caixa de confirmação avisa isso antes de qualquer coisa ser aplicada, e você pode desativar o ajuste a qualquer momento (se tiver definido um código do guardião, ele será pedido antes).",
    },
    {
      q: "Por que um Limite diário às vezes bloqueia alguns minutos antes?",
      a: "O TimeBack pede ao iOS que acione o limite exatamente nos minutos que você definiu. Só que o iOS mantém dois contadores internos separados para o uso dos apps: o que dispara os eventos de limite e o que está por trás do número de uso que você vê no painel (o mesmo do app Tempo de Uso do sistema). Nas nossas medições, os dois podem diferir em vários minutos no mesmo dia, com o contador de eventos andando na frente — então o bloqueio pode aparecer enquanto o painel ainda mostra alguns minutos restantes. Isso acontece dentro do iOS e afeta também os limites do Tempo de Uso da própria Apple; o TimeBack não consegue ler o número do painel na hora de aplicar o bloqueio para corrigi-lo.\n\nSe um bloqueio parecer adiantado, abra o TimeBack e use Desbloquear uma vez no cartão da regra (ou desative a regra) — o controle continua com você. Já a página de bloqueio não cede: o botão OK dela fecha o app sem tirar o bloqueio, para que um toque no reflexo não desfaça o seu limite. Tudo é zerado à meia-noite.",
    },
    {
      q: "Por que não consigo definir um período de bloqueio menor que 15 minutos?",
      a: "Esse é um limite do iOS, não uma escolha do TimeBack: o sistema se recusa a monitorar uma faixa de bloqueio de menos de 15 minutos e rejeita o horário de cara. Antes, o TimeBack deixava você salvar mesmo assim — e o horário ficava na lista parecendo ativado, sem nunca bloquear nada. Agora o botão Salvar fica desativado até a faixa ter a duração mínima, e explica o motivo.\n\nUm detalhe que vale saber: uma faixa que passa da meia-noite conta como dois períodos separados — a parte antes da meia-noite e a parte depois — e cada um precisa ter seus próprios 15 minutos. Por isso 23:50–08:00 não pode ser salvo (só cabem dez minutos antes da meia-noite), enquanto 23:00–08:00 funciona.\n\nSe o que você quer é um bloqueio curto e pontual, use Bloquear agora no cartão da regra: ele bloqueia na hora e continua bloqueado até você liberar, sem duração mínima.",
    },
    {
      q: "Por que alguns sites não mostram números de uso numa regra de sites?",
      a: "O número de uso no cartão de uma regra vem dos dados do Tempo de Uso da Apple, e os sites estão incluídos — inclusive a navegação em outros dispositivos conectados à mesma Conta Apple com o compartilhamento entre dispositivos ativado (por exemplo, o Safari no seu Mac). A grande maioria dos sites aparece normalmente.\n\nNos nossos testes, porém, alguns sites são atribuídos pelo sistema, de forma persistente, a um app correspondente, e deixam de gerar dados de site em qualquer dispositivo. O exemplo confirmado é youtube.com: o tempo de navegação nele é contado como uso do app YouTube — mesmo depois de remover o app web do YouTube no Mac e desinstalar o app do YouTube no iPhone. Isso acontece dentro da camada de atribuição de dados da Apple, e o TimeBack não consegue ler dados que nunca aparecem.\n\nO que importa: o bloqueio não é afetado. O tempo gasto nesses sites continua contando para o limite da regra, e o bloqueio chega na hora certa — só o número do cartão não consegue mostrar essa parte. Se uma regra de sites bloquear mostrando um número bem pequeno, normalmente o motivo é esse (ou o uso aconteceu em outro dispositivo).",
    },
    {
      q: "O que acontece se eu mudar a data ou a hora do dispositivo?",
      a: "O Tempo de Uso — o sistema do iOS sobre o qual o TimeBack é feito — faz as contas pelo relógio do dispositivo, e o TimeBack também. Adiantar ou atrasar o relógio (para testar alguma coisa, ou com a hora automática desativada) bagunça essas contas pelo resto do dia. O que você pode ver:\n• Um Limite diário ou uma pausa obrigatória que não dispara mesmo com uso real — depois de uma mudança no relógio, a própria contagem de uso do iOS pode travar pelo resto do dia\n• A virada para o “novo dia” acontecendo na hora errada\n• O Resumo semanal de domingo não chegando (uma semana que parece vazia é pulada de propósito)\n\nO TimeBack também se protege aqui: logo depois de uma mudança no relógio, o iOS costuma entregar de uma vez uma rajada de eventos de uso atrasados, e o TimeBack ignora de propósito os disparos que são impossíveis pelo relógio real e se rearma alguns minutos depois. O custo fica limitado a, no máximo, um ciclo atrasado — mas num dia de várias mudanças no relógio, a proteção prefere errar pelo lado da cautela.\n\nA solução é paciência, não botões: ative de novo a data e hora automáticas, deixe o dispositivo passar por uma meia-noite normal, e tudo se sincroniza sozinho. Nenhum dado é perdido e as suas regras continuam no lugar. Viajar entre fusos horários com a hora automática ativada não tem problema — isto vale só para mudanças manuais.",
    },
    {
      q: "Esqueci o código do TimeBack / fiquei sem acesso. E agora?",
      a: "A saída que você tem depende do que você ativou.\n\nSe o bloqueio com Face ID estiver ativado, você não fica preso: na tela de desbloqueio do TimeBack, use o Face ID — e se ele não reconhecer você (ou a câmera estiver coberta, ou ele já tiver falhado algumas vezes), o sistema oferece o código do dispositivo no lugar. Esse é o recurso do próprio iOS, não nosso, e sempre funciona se você sabe desbloquear o celular. Se você também definiu um código do TimeBack, a tela de desbloqueio tem o botão Usar código do TimeBack como segunda forma de entrar.\n\nSe você digitou o código errado várias vezes, o TimeBack pausa o teclado por um tempo — um minuto depois da quinta tentativa errada, depois cinco, depois quinze e, no máximo, uma hora. Nada se perde e nada precisa ser redefinido: a contagem regressiva na tela acaba sozinha, e digitar o código certo zera o contador por completo. Esperar não tem nenhuma penalidade escondida, e não há como acelerar.\n\nSe você esqueceu o próprio código do TimeBack e o bloqueio com Face ID está desativado, não existe porta dos fundos — de propósito. O TimeBack não tem conta nem servidor, então não há ninguém que possa confirmar quem você é e liberar o acesso; qualquer coisa que pudesse redefinir o código a partir deste dispositivo poderia ser usada por quem estivesse com o seu celular na mão, e aí não faria sentido definir um código. A solução é a mesma de um código do guardião esquecido — que protege Desbloquear uma vez, apagar ou desativar uma regra/horário/zona, desativar Impedir remoção e alterar ou remover o próprio código do guardião: apague o TimeBack e instale de novo. Isso apaga os seus códigos junto com as suas regras e o seu histórico — um custo real, e é por isso que essa é a última opção, e não um botão nos Ajustes.",
    },
    {
      q: "Desativei a Retomada automática. Por que não há notificação quando a pausa termina?",
      a: "Com a Retomada automática desativada, a pausa não termina sozinha — o app continua bloqueado até você desbloquear. A única notificação de fim de pausa que o TimeBack tem avisa que o app está disponível de novo, o que não seria verdade aqui, então o TimeBack não a envia.\n\nPara ver quando a pausa acaba, abra o app bloqueado: o horário mostrado na página de bloqueio é quando a pausa termina. Com a Retomada automática desativada, o app não é desbloqueado sozinho nesse horário — depois que ele passar, toque no botão da página de bloqueio (OK, a menos que você tenha mudado) e o app abre. Se o limite diário da regra também tiver acabado, o app continua bloqueado: o limite vem primeiro.\n\nSe você prefere ser desbloqueado automaticamente e receber uma notificação, ative de novo a Retomada automática nos ajustes de pausa da regra. De qualquer forma, o modo pausa continua funcionando depois do desbloqueio: use o app de novo pelo tempo definido e a próxima pausa começa.\n\nSe você ativar a Retomada automática no meio de uma pausa, a mudança vale a partir da próxima. A pausa em andamento continua sem enviar notificação; depois que o horário dela passar, abra o TimeBack ou toque no botão da página de bloqueio e o app é desbloqueado.",
    },
    {
      q: "Como apago uma regra, um horário ou uma zona?",
      a: "Regras, horários e zonas são apagados do mesmo jeito.\n\nNo iPhone, deslize o cartão para cima. Na aba Regras, Horários ou Zonas, toque e segure o cartão que você quer remover e arraste direto para cima. Quando aparecer “Solte para apagar”, solte e pronto. Se o dedo desviar para o lado, o gesto passa para o próximo cartão, então mantenha na vertical.\n\nSe você definiu um Código ou um Código do guardião (Ajustes → Códigos), o TimeBack pede antes de apagar.\n\nNo iPad, deslize a linha da lista para a esquerda, ou toque e segure, e depois toque em Apagar.",
    },
    {
      q: "Por que a página de bloqueio às vezes mostra uma página antiga quando o app volta a ficar bloqueado?",
      a: "Se você toca em “Mais 15 min” e fica dentro do app o tempo todo, o app volta a ficar bloqueado quando o tempo acaba. A página de bloqueio que aparece nesse momento pode ser a mesma de 15 minutos atrás: o mesmo botão e o mesmo horário de desbloqueio.\n\nIsso vem do iOS. Enquanto você continua no app, o iOS guarda a última página de bloqueio e a mostra de novo em vez de pedir uma nova ao TimeBack. O TimeBack não tem como pedir ao iOS que a redesenhe.\n\nTocar em “Mais 15 min” nessa página antiga não desbloqueia o app outra vez. Esse botão só funciona uma vez a cada “Desbloquear uma vez”. Em vez disso, a página é atualizada na hora e mostra o estado atual, com o horário de desbloqueio correto.\n\nVocê também pode ver a página atual saindo do app e abrindo de novo.",
    },
  ],
  contact: {
    heading: "Não encontrou a sua resposta?",
    body: "Mande um e-mail — lemos todas as mensagens.",
    emailLabel: "E-mail:",
  },
};

const faqByLocale: Record<Locale, FaqContent> = {
  en,
  "zh-Hans": zhHans,
  "zh-Hant": zhHant,
  ja,
  ko,
  de,
  fr,
  es,
  tr,
  "pt-BR": ptBR,
};

export function getFaq(locale: Locale): FaqContent {
  return faqByLocale[locale] ?? faqByLocale.en;
}
