(function () {
  "use strict";

  var SUPPORTED = ["en", "zh-Hans", "zh-Hant", "ja", "ko"];
  var DEFAULT_LANG = "en";

  var TRANSLATIONS = {
    en: {
      "nav.overview": "Overview",
      "nav.privacy": "Privacy",
      "nav.support": "Support",
      "theme.toggleAria": "Toggle color theme",
      "footer.tagline": "betterAlarm · Local-first critical alarms for iOS 26.1+",
      "footer.issues": "GitHub Issues",

      "home.title": "betterAlarm — Critical Alarms for iOS",
      "home.eyebrow": "iOS 26.1+ · Native AlarmKit",
      "home.h1": "Never miss the dates that truly matter.",
      "home.lead": "betterAlarm is built for the handful of high-stakes moments each year—visa renewals, tax deadlines, ticket drops, and recurring bills—that you simply cannot afford to miss.",
      "home.ctaSupport": "Support & User Guide",
      "home.ctaPrivacy": "Privacy Policy",
      "home.sectionCore": "Designed for Certainty",
      "home.f1Title": "Far-Future & Breaks Silent Mode",
      "home.f1Desc": "Schedule alarms weeks, months, or years ahead. Powered by Apple’s native AlarmKit to ring on time even in Silent or Focus mode—and after force-quitting or rebooting your iPhone.",
      "home.f2Title": "Complete Recurrence Rules",
      "home.f2Desc": "Supports daily, weekdays, multi-weekday, monthly with smart 29/30/31 month-end clamping, quarterly, yearly, custom intervals, and optional end conditions.",
      "home.f3Title": "Unconfirmed Follow-Up Loop",
      "home.f3Desc": "Slide to stop on the Lock Screen to finish immediately. Missed or hidden alarms keep following up automatically (default every 5 min, up to 5 times) with a Dynamic Island countdown.",
      "home.f4Title": "Year & Month Calendar",
      "home.f4Desc": "Switch cleanly between List and Calendar in a single home screen. Zoom out to a 3×4 year overview or scroll continuously by month with one-tap Jump to Next Alarm.",
      "home.f5Title": "Anchored City Time Zones",
      "home.f5Desc": "Use Local Time by default, or lock any alarm to a specific IANA city time zone so international flights, meetings, and releases stay exact across Daylight Saving changes.",
      "home.f6Title": "Optional Pre-Alerts",
      "home.f6Desc": "Independently toggle 1-day and 1-hour advance reminders delivered as standard notifications—giving you quiet heads-up without breaking Silent mode or shifting the main alarm.",
      "home.sectionBoundaries": "Deliberately Simple & Private",
      "home.boundariesLead": "No cluttered to-do checklists, no sign-in walls, no cloud sync, no streaks, and no paywalls. Your alarms stay strictly on your iPhone.",
      "home.b1": "100% On-Device Storage",
      "home.b2": "Zero Accounts & Zero Cloud",
      "home.b3": "Zero Tracking & Zero Ads",
      "home.b4": "Free · No Paywall",
      "home.sectionLinks": "Documentation",
      "home.cardPrivacyTitle": "Privacy Policy",
      "home.cardPrivacyDesc": "Learn how betterAlarm stores everything locally on your device, collects zero personal data, and uses AlarmKit & Notification permissions strictly for your alarms.",
      "home.cardPrivacyCta": "Read Privacy Policy →",
      "home.cardSupportTitle": "Support & FAQ",
      "home.cardSupportDesc": "Step-by-step guide to Lock Screen actions, follow-up reminders, fullscreen single-tap confirmation, troubleshooting, and direct contact channels.",
      "home.cardSupportCta": "Open Support Guide →",

      "privacy.title": "Privacy Policy — betterAlarm",
      "privacy.eyebrow": "Privacy Policy",
      "privacy.h1": "Your alarms stay on your iPhone. Period.",
      "privacy.lead": "betterAlarm is designed from the ground up as a local-only utility. We do not require an account, run servers, collect personal data, or embed any analytics or advertising SDKs.",
      "privacy.updated": "Effective Date: December 3, 2026",
      "privacy.summaryTitle": "At a Glance",
      "privacy.summaryText": "Everything you create in betterAlarm remains strictly inside your device’s local storage. Neither the developer nor any third party has access to your alarm titles, schedules, or usage habits.",
      "privacy.pill1": "Pure Local Storage",
      "privacy.pill2": "No Accounts",
      "privacy.pill3": "Zero Data Collected",
      "privacy.pill4": "No Third-Party Tracking or Ads",
      "privacy.s1Title": "1. Data Stored Locally on Your Device",
      "privacy.s1P1": "When you create or edit an alarm, betterAlarm stores your alarm times, optional notes/titles, recurrence rules, anchored time zone selections, pre-alert preferences, and global follow-up settings solely as local files inside the app’s private sandbox and its on-device App Group container.",
      "privacy.s1P2": "The shared App Group container is used exclusively on your iPhone so the app and its Live Activity / Widget extension can display accurate unconfirmed follow-up countdowns. None of this data is ever transmitted off your device.",
      "privacy.s2Title": "2. Data We Do Not Collect",
      "privacy.s2P1": "betterAlarm operates completely offline and does not collect, sell, share, or process any personal or diagnostic information:",
      "privacy.s2Li1": "No accounts, sign-in credentials, names, email addresses, phone numbers, or location data.",
      "privacy.s2Li2": "No cloud sync, remote databases, or developer-operated backend servers.",
      "privacy.s2Li3": "No third-party analytics, crash-reporting SDKs, telemetry, or behavioral profiling.",
      "privacy.s2Li4": "No advertising networks, cross-app tracking, or IDFA / device fingerprinting.",
      "privacy.s3Title": "3. System Permissions & Purpose",
      "privacy.s3P1": "betterAlarm requests only the iOS permissions strictly required for local alarm functionality:",
      "privacy.s3Li1": "System Alarms (AlarmKit): Used solely to schedule and trigger your local on-device strong alarms so they ring on time even in Silent or Focus mode.",
      "privacy.s3Li2": "Notifications (UserNotifications, optional): Used solely if you enable optional 1-day or 1-hour standard pre-alerts. These are scheduled locally on-device and do not break Silent mode.",
      "privacy.s3P2": "System permissions are never used for marketing, remote push notifications, or data collection. You can revoke permissions at any time in iOS Settings.",
      "privacy.s4Title": "4. Data Retention & Deletion",
      "privacy.s4P1": "You have complete control over your local data. Deleting an alarm inside betterAlarm immediately removes its record and cancels all associated system alarm slots, follow-up reminders, and pre-alert notifications. Uninstalling betterAlarm permanently deletes all local app data from your iPhone.",
      "privacy.s5Title": "5. Children’s Privacy",
      "privacy.s5P1": "Because betterAlarm collects no data from any user, it does not knowingly collect personal information from children under 13 (or the applicable age of digital consent in your jurisdiction).",
      "privacy.s6Title": "6. This Website",
      "privacy.s6P1": "This static documentation site is hosted on GitHub Pages. It sets no cookies, uses no localStorage, loads no third-party fonts or scripts, and runs no analytics. Standard server access logs handled by GitHub Pages are governed by GitHub’s Privacy Statement.",
      "privacy.s7Title": "7. Policy Updates & Contact",
      "privacy.s7P1": "If this Privacy Policy is ever updated, the revised version and updated effective date will be posted on this page. If you have any privacy questions, please reach out via email or GitHub Issues:",
      "privacy.contactEmailLabel": "Email:",
      "privacy.contactIssuesLabel": "GitHub Issues:",

      "support.title": "Support — betterAlarm",
      "support.eyebrow": "Support & User Guide",
      "support.h1": "How betterAlarm works",
      "support.lead": "A quick guide to Lock Screen actions, automatic follow-up reminders, fullscreen confirmation, recurrence, and troubleshooting—plus direct ways to reach us.",
      "support.req": "Requires iPhone running iOS 26.1 or later.",
      "support.sectionFlow": "Ringing & Confirmation Flow",
      "support.step1Title": "Lock Screen Ringing",
      "support.step1Desc": "When an alarm fires through Silent or Focus mode, slide to stop to finish immediately—or tap Snooze to open the fullscreen handler.",
      "support.step2Title": "Unconfirmed Follow-Up",
      "support.step2Desc": "If you miss the ring or tap Hide inside the app, betterAlarm automatically follows up every 5 minutes (up to 5 times by default) with a live countdown on Dynamic Island.",
      "support.step3Title": "Fullscreen Handler",
      "support.step3Desc": "Tap the Dynamic Island, Lock Screen banner, or Snooze to open the fullscreen console: Hide for now, Snooze to an exact time, or single-tap Confirm & End.",
      "support.sectionActions": "Lock Screen & In-App Actions",
      "support.lockHeading": "On the Lock Screen (2 Actions)",
      "support.actSlideTag": "Slide to Stop",
      "support.actSlideDesc": "Confirms and ends this alarm immediately. Clears all remaining follow-up rings, pre-alerts, and Live Activity. Recurring alarms automatically advance to the next cycle.",
      "support.actSnoozeTag": "Snooze",
      "support.actSnoozeDesc": "Stops the current sound and opens betterAlarm’s fullscreen handler so you can pick an exact snooze duration or confirm completion.",
      "support.fullHeading": "In-App Fullscreen Handler (3 Actions)",
      "support.actHideTag": "Hide",
      "support.actHideDesc": "Silences the current ring and minimizes the screen while keeping the alarm unconfirmed—so follow-up reminders continue automatically on schedule.",
      "support.actDeferTag": "Snooze",
      "support.actDeferDesc": "Choose 15 min, 30 min, 1 hr, or a custom offset (10–240 min). Cancels remaining 5-minute follow-ups and schedules one exact new ring time without shifting recurring anchors.",
      "support.actConfirmTag": "Confirm & End",
      "support.actConfirmDesc": "A single tap immediately confirms and finishes this occurrence, clears every remaining follow-up slot and Live Activity, and advances recurring alarms to their next scheduled date.",
      "support.sectionFaq": "Frequently Asked Questions",
      "support.q1": "Why didn’t my alarm ring in Silent or Focus mode?",
      "support.a1": "Make sure System Alarm (AlarmKit) permission is enabled in iOS Settings → betterAlarm, and check that the alarm card does not display an inactive badge. betterAlarm requires iOS 26.1 or later for native AlarmKit alerts.",
      "support.q2": "Will alarms still ring if I swipe-close the app or restart my iPhone?",
      "support.a2": "Yes. Strong alarms are registered directly with iOS via AlarmKit at the system level, so they fire on time even if betterAlarm is closed or your iPhone restarts.",
      "support.q3": "Can I change the follow-up interval or maximum repeat count?",
      "support.a3": "Yes. Tap the gear icon (⚙) in the top-left corner of the home screen to adjust the global follow-up interval (3, 5, or 10 minutes) and maximum repeats (3, 5, or 8 times).",
      "support.q4": "Does snoozing a recurring alarm shift future occurrences?",
      "support.a4": "No. Snoozing only reschedules the current occurrence. Once you confirm and finish it, the next occurrence remains anchored to your original recurrence schedule.",
      "support.q5": "How does monthly recurrence handle the 29th, 30th, or 31st?",
      "support.a5": "In shorter months (such as February or April), betterAlarm automatically clamps the alarm to the last day of that month, then restores your original anchor day in longer months.",
      "support.q6": "Why didn’t the 1-day or 1-hour pre-alert break Silent mode?",
      "support.a6": "By design, optional pre-alerts are delivered as regular iOS notifications so they give you a gentle heads-up without breaking Silent mode. Only your main alarm uses AlarmKit to break through Silent and Focus modes.",
      "support.q7": "How do anchored city time zones work when traveling?",
      "support.a7": "Local Time follows wherever your iPhone currently is. When you anchor an alarm to a specific city (such as Tokyo, New York, or London), it rings at that city’s exact wall-clock time regardless of where you travel and adjusts automatically for Daylight Saving Time.",
      "support.q8": "Is there cloud sync or account backup?",
      "support.a8": "No. betterAlarm intentionally stores all data locally on your iPhone with zero accounts and zero servers to stay fast, reliable, and completely private.",
      "support.sectionContact": "Contact & Feedback",
      "support.contactEmailTitle": "Email Support",
      "support.contactEmailNote": "Include your iOS version and a brief description so we can help quickly.",
      "support.contactIssuesTitle": "Bug Reports & Suggestions",
      "support.contactIssuesLink": "Open GitHub Issues →",
      "support.contactIssuesNote": "Track known issues or submit feature suggestions publicly on GitHub."
    },

    "zh-Hans": {
      "nav.overview": "概览",
      "nav.privacy": "隐私政策",
      "nav.support": "技术支持",
      "theme.toggleAria": "切换深浅色主题",
      "footer.tagline": "betterAlarm · 面向 iOS 26.1+ 的纯本地关键节点闹钟",
      "footer.issues": "GitHub Issues",

      "home.title": "betterAlarm — 专管不能漏的大事（iOS）",
      "home.eyebrow": "iOS 26.1+ · 原生 AlarmKit",
      "home.h1": "专管不能漏的重要大事。",
      "home.lead": "betterAlarm 专为一年只发生十几次、但漏一次代价极大的关键时刻打造——签证续签、报税截止、抢票与周期账单，到点突破静音与专注模式强响。",
      "home.ctaSupport": "技术支持与使用指南",
      "home.ctaPrivacy": "查看隐私政策",
      "home.sectionCore": "为关键时刻而设计",
      "home.f1Title": "远期定点 · 破静音强响",
      "home.f1Desc": "支持跨周、跨月、跨年指定日期；基于 Apple 官方 AlarmKit 调度，静音或专注模式下依然准时强响，强杀后台或重启手机也不受影响。",
      "home.f2Title": "完整周期重复",
      "home.f2Desc": "支持每天、工作日、每周多选、每月（29/30/31 日自动月末夹紧并在大月恢复）、每季度、每年、自定义间隔及可选结束条件。",
      "home.f3Title": "未确认自动追击闭环",
      "home.f3Desc": "锁屏滑动停止即彻底结束；漏接或在 App 内点「先收起」将按默认每 5 分钟自动再响（最多 5 次），并在灵动岛显示实时倒计时。",
      "home.f4Title": "年 / 月双尺度日历",
      "home.f4Desc": "单主页顶部直切「列表 | 日历」；支持 3×4 年视图俯瞰全年疏密与连续月流浏览，空白月提供一键「跳至下一响」。",
      "home.f5Title": "锚定城市时区",
      "home.f5Desc": "默认跟随当地时间，也可锁定任意 IANA 城市时区；跨国会议、航班与抢票自动适配夏令时切换，绝不漂移。",
      "home.f6Title": "独立多选提前通知",
      "home.f6Desc": "可独立勾选提前 1 天与提前 1 小时普通通知，温和预热而不打断静音，也不会改变主闹钟响铃时间。",
      "home.sectionBoundaries": "刻意克制 · 纯粹本地",
      "home.boundariesLead": "不做繁杂待办清单，不设登录账号、云同步、打卡统计与付费墙。所有闹钟数据仅保存在你的 iPhone 本地。",
      "home.b1": "100% 纯本地存储",
      "home.b2": "零账号 · 零云端",
      "home.b3": "零追踪 · 零广告",
      "home.b4": "完全免费 · 零付费墙",
      "home.sectionLinks": "公开文档",
      "home.cardPrivacyTitle": "隐私政策",
      "home.cardPrivacyDesc": "详细说明纯本地存储机制、零数据收集承诺，以及 AlarmKit 与通知权限的唯一使用范围。",
      "home.cardPrivacyCta": "阅读隐私政策 →",
      "home.cardSupportTitle": "技术支持与常见问题",
      "home.cardSupportDesc": "查看锁屏操作、自动追击规则、全屏单击确认结束说明、排查指引与直接反馈入口。",
      "home.cardSupportCta": "打开支持指南 →",

      "privacy.title": "隐私政策 — betterAlarm",
      "privacy.eyebrow": "隐私政策",
      "privacy.h1": "你的闹钟只留在你的 iPhone 上。",
      "privacy.lead": "betterAlarm 从设计之初就是一款纯本地工具应用。我们不需要注册账号，不架设远程服务器，不收集任何个人数据，也不集成任何第三方统计或广告 SDK。",
      "privacy.updated": "生效日期：2026 年 12 月 3 日",
      "privacy.summaryTitle": "核心承诺一览",
      "privacy.summaryText": "你在 betterAlarm 中创建的所有内容均严格保存在本机存储内。开发者及任何第三方均无法读取你的闹钟备注、时间安排或使用习惯。",
      "privacy.pill1": "纯本地存储",
      "privacy.pill2": "零账号登录",
      "privacy.pill3": "零数据收集",
      "privacy.pill4": "零第三方追踪与广告",
      "privacy.s1Title": "1. 本机存储的数据",
      "privacy.s1P1": "当你新建或编辑闹钟时，betterAlarm 仅将闹钟时间、备注标题、周期重复规则、锚定时区、提前通知选项及全局再响规则，以本地文件形式保存在应用私有沙盒及本机共享 App Group 容器中。",
      "privacy.s1P2": "共享 App Group 容器仅用于在你的 iPhone 本机内让主应用与灵动岛 / 实时活动扩展同步未确认倒计时状态。以上任何数据都不会离开你的设备。",
      "privacy.s2Title": "2. 我们不收集的数据",
      "privacy.s2P1": "betterAlarm 完全离线运行，不收集、不出售、不共享也不上传任何个人信息或诊断数据：",
      "privacy.s2Li1": "不要求注册账号，不收集姓名、邮箱、手机号、位置等任何身份信息。",
      "privacy.s2Li2": "不提供云同步，不依赖远程数据库或开发者后端服务器。",
      "privacy.s2Li3": "不集成任何第三方数据分析、崩溃收集 SDK、遥测或用户画像工具。",
      "privacy.s2Li4": "不含任何广告网络、跨应用追踪或设备指纹识别。",
      "privacy.s3Title": "3. 系统权限与用途说明",
      "privacy.s3P1": "betterAlarm 仅申请实现本地定时提醒所必需的 iOS 系统权限：",
      "privacy.s3Li1": "系统闹钟权限（AlarmKit）：仅用于在本机注册和触发定点强响闹钟，确保静音与专注模式下也能准时响铃。",
      "privacy.s3Li2": "通知权限（UserNotifications，可选）：仅在你主动勾选「提前 1 天」或「提前 1 小时」提前通知时用于发送本机普通通知，不打断静音。",
      "privacy.s3P2": "以上权限绝不用于营销推送、远程通知或数据采集；你可随时在 iOS「设置」中关闭相关权限。",
      "privacy.s4Title": "4. 数据保留与删除",
      "privacy.s4P1": "你对本机数据拥有完全控制权。在 betterAlarm 中删除任意闹钟时，系统会立即清除该记录并撤销所有关联的强响槽位、追击提醒与提前通知；卸载 betterAlarm 将彻底删除本机全部应用数据。",
      "privacy.s5Title": "5. 儿童隐私保护",
      "privacy.s5P1": "由于 betterAlarm 不收集任何用户的任何数据，因此也不会有意收集 13 周岁以下儿童（或您所在司法管辖区规定的相应年龄儿童）的个人信息。",
      "privacy.s6Title": "6. 关于本网站",
      "privacy.s6P1": "本静态文档站点托管于 GitHub Pages，不设置 Cookie，不使用 localStorage，不加载第三方字体或追踪脚本，也不运行访问统计。GitHub Pages 基础设施层面的标准访问日志受 GitHub 隐私声明约束。",
      "privacy.s7Title": "7. 政策更新与联系方式",
      "privacy.s7P1": "若本隐私政策未来有更新，我们将在本页发布最新版本并更新生效日期。如对隐私有任何疑问，欢迎通过邮件或 GitHub Issues 联系我们：",
      "privacy.contactEmailLabel": "联系邮箱：",
      "privacy.contactIssuesLabel": "GitHub Issues：",

      "support.title": "技术支持 — betterAlarm",
      "support.eyebrow": "技术支持与使用指南",
      "support.h1": "betterAlarm 使用说明",
      "support.lead": "快速了解锁屏操作、未确认自动追击、全屏单击确认结束、周期重复与常见问题排查，或通过下方入口直接联系我们。",
      "support.req": "支持运行 iOS 26.1 及以上版本的 iPhone。",
      "support.sectionFlow": "响铃与确认闭环",
      "support.step1Title": "锁屏强响（2 动作）",
      "support.step1Desc": "到点破静音强响后，在锁屏「滑动停止」会直接彻底结束本次闹钟；轻点「延后提醒」则拉起 App 全屏处理页。",
      "support.step2Title": "未确认自动追击",
      "support.step2Desc": "若响铃未滑停而超时，或在 App 内轻点「先收起」，系统将按默认每 5 分钟自动追击再响（最多 5 次），并在灵动岛显示实时倒计时。",
      "support.step3Title": "App 全屏处理页",
      "support.step3Desc": "点击灵动岛、锁屏实时活动或「延后提醒」进入全屏页：可选择「先收起」、精确「延后提醒」或单击「确认结束」。",
      "support.sectionActions": "锁屏与全屏操作详解",
      "support.lockHeading": "锁屏界面（2 个动作）",
      "support.actSlideTag": "滑动停止",
      "support.actSlideDesc": "直接确认并彻底结束本次闹钟，立即清除所有残余追击槽位、提前通知与灵动岛实时活动；周期重复闹钟会自动推进至下一次。",
      "support.actSnoozeTag": "延后提醒",
      "support.actSnoozeDesc": "立即静音当前响铃并拉起 betterAlarm 全屏处理页，方便你精确改期或确认结束。",
      "support.fullHeading": "App 全屏处理页（3 个操作）",
      "support.actHideTag": "先收起",
      "support.actHideDesc": "停止当前响铃并收起页面，但保持「未确认」状态——后续仍按全局规则继续定时追击，防止随手关闭后彻底忘事。",
      "support.actDeferTag": "延后提醒",
      "support.actDeferDesc": "可选 15 分钟、30 分钟、1 小时或自定义（10–240 分钟）。确认后会撤销全部残余 5 分钟追击槽位并重新排期精确时刻；周期闹钟仅延后本次，不偏移原周期锚点。",
      "support.actConfirmTag": "确认结束",
      "support.actConfirmDesc": "单击即可立即确认并结束本次闹钟，清空所有后续追击槽位与灵动岛倒计时；周期闹钟自动衔接下一周期。",
      "support.sectionFaq": "常见问题（FAQ）",
      "support.q1": "为什么静音或专注模式下没有响铃？",
      "support.a1": "请确认已在 iOS「设置 → betterAlarm」中开启系统闹钟（AlarmKit）权限，并检查闹钟卡片未显示「未生效」徽标。本功能需要 iOS 26.1 或更高版本。",
      "support.q2": "上滑强杀 App 或重启 iPhone 后，闹钟还会准时响吗？",
      "support.a2": "会。所有强响闹钟均通过 iOS 原生 AlarmKit 注册在系统层，不依赖 App 驻留后台，强杀进程或重启设备后仍会准时响铃。",
      "support.q3": "可以修改自动追击的间隔和最多再响次数吗？",
      "support.a3": "可以。点击主页左上角齿轮按钮（⚙）即可全局调整再响间隔（3 / 5 / 10 分钟）与最多再响次数（3 / 5 / 8 次）。",
      "support.q4": "延后一次重复闹钟，会影响之后的重复规律吗？",
      "support.a4": "不会。延后仅针对当前这一次触发；当你确认结束后，下一次仍严格按原来的周期锚点排期。",
      "support.q5": "每月 29 / 30 / 31 日的重复闹钟遇到小月怎么处理？",
      "support.a5": "遇到天数不足的月份（如 2 月或 4 月），系统会自动夹紧到当月最后一天触发，并在后续大月自动恢复到原本设定的日期。",
      "support.q6": "为什么提前 1 天 / 提前 1 小时的提醒没有穿透静音？",
      "support.a6": "这是刻意设计：提前通知通过普通系统通知送达，温和预热且不打断静音；只有主闹钟使用 AlarmKit 突破静音与专注模式。",
      "support.q7": "出差或出国时，锚定城市时区如何生效？",
      "support.a7": "「当地时间」随手机当前所在时区自动调整；若指定了具体城市时区（如东京、纽约、伦敦），无论你身在何处都会严格按该城市的墙钟时刻响铃，并自动适配夏令时。",
      "support.q8": "支持账号登录或云同步备份吗？",
      "support.a8": "不支持。betterAlarm 刻意保持纯本地存储、零账号与零服务端依赖，以换取更高的可靠性与完全的隐私保护。",
      "support.sectionContact": "联系与反馈",
      "support.contactEmailTitle": "邮件支持",
      "support.contactEmailNote": "来信请附带你的 iOS 版本与简要说明，以便我们快速定位问题。",
      "support.contactIssuesTitle": "问题反馈与建议",
      "support.contactIssuesLink": "前往 GitHub Issues →",
      "support.contactIssuesNote": "可在 GitHub 公开提交 Bug 报告或功能建议。"
    },

    "zh-Hant": {
      "nav.overview": "概覽",
      "nav.privacy": "隱私權政策",
      "nav.support": "技術支援",
      "theme.toggleAria": "切換淺色／深色主題",
      "footer.tagline": "betterAlarm · 專為 iOS 26.1+ 打造的純本機關鍵時刻鬧鐘",
      "footer.issues": "GitHub Issues",

      "home.title": "betterAlarm — 專管不能漏的重要大事（iOS）",
      "home.eyebrow": "iOS 26.1+ · 原生 AlarmKit",
      "home.h1": "專管不能漏的重要大事。",
      "home.lead": "betterAlarm 專為一年只發生十幾次、但漏一次代價極大的關鍵時刻而生——簽證續簽、報稅截止、搶票與週期帳單，到點突破靜音與專注模式強響。",
      "home.ctaSupport": "技術支援與使用指南",
      "home.ctaPrivacy": "檢視隱私權政策",
      "home.sectionCore": "為關鍵時刻而設計",
      "home.f1Title": "遠期定點 · 破靜音強響",
      "home.f1Desc": "支援跨週、跨月、跨年指定日期；透過 Apple 官方 AlarmKit 排程，靜音或專注模式下依然準時響鈴，強制關閉或重啟 iPhone 也不受影響。",
      "home.f2Title": "完整週期重複",
      "home.f2Desc": "支援每天、工作日、每週多選、每月（29/30/31 日自動月底夾緊並於大月恢復）、每季、每年、自訂間隔及可選結束條件。",
      "home.f3Title": "未確認自動追擊閉環",
      "home.f3Desc": "鎖定畫面滑動停止即徹底結束；漏接或在 App 內點「先收起」將預設每 5 分鐘自動再響（最多 5 次），並於動態島顯示即時倒數。",
      "home.f4Title": "年／月雙尺度行事曆",
      "home.f4Desc": "單一主頁頂部直切「列表 | 日曆」；支援 3×4 年檢視俯瞰全年分佈與連續月流瀏覽，空白月提供一鍵「跳至下一響」。",
      "home.f5Title": "錨定城市時區",
      "home.f5Desc": "預設跟隨當地時間，亦可鎖定任意 IANA 城市時區；跨國會議、航班與搶票自動因應日光節約時間切換，精準不漂移。",
      "home.f6Title": "獨立多選提前通知",
      "home.f6Desc": "可獨立勾選提前 1 天與提前 1 小時一般通知，溫和預告而不打斷靜音，也不會更動主鬧鐘響鈴時間。",
      "home.sectionBoundaries": "刻意克制 · 純粹本機",
      "home.boundariesLead": "不做繁雜待辦清單，不設帳號登入、雲端同步、打卡統計與付費牆。所有鬧鐘資料僅保存在你的 iPhone 本機。",
      "home.b1": "100% 純本機儲存",
      "home.b2": "零帳號 · 零雲端",
      "home.b3": "零追蹤 · 零廣告",
      "home.b4": "完全免費 · 無付費牆",
      "home.sectionLinks": "公開文件",
      "home.cardPrivacyTitle": "隱私權政策",
      "home.cardPrivacyDesc": "詳述純本機儲存架構、零資料蒐集承諾，以及 AlarmKit 與通知權限的唯一使用範圍。",
      "home.cardPrivacyCta": "閱讀隱私權政策 →",
      "home.cardSupportTitle": "技術支援與常見問題",
      "home.cardSupportDesc": "查看鎖定畫面操作、自動追擊規則、全螢幕單擊確認結束說明、疑難排解與聯絡管道。",
      "home.cardSupportCta": "開啟支援指南 →",

      "privacy.title": "隱私權政策 — betterAlarm",
      "privacy.eyebrow": "隱私權政策",
      "privacy.h1": "你的鬧鐘只留在你的 iPhone 上。",
      "privacy.lead": "betterAlarm 從零設計為純本機工具 App。我們不要求註冊帳號，不運作伺服器，不蒐集任何個人資料，也不內嵌任何分析或廣告 SDK。",
      "privacy.updated": "生效日期：2026 年 12 月 3 日",
      "privacy.summaryTitle": "重點一覽",
      "privacy.summaryText": "你在 betterAlarm 建立的所有內容皆嚴格保留於裝置本機儲存空間。開發者與任何第三方均無法存取你的鬧鐘標題、排程或使用習慣。",
      "privacy.pill1": "純本機儲存",
      "privacy.pill2": "免帳號登入",
      "privacy.pill3": "零資料蒐集",
      "privacy.pill4": "零第三方追蹤與廣告",
      "privacy.s1Title": "1. 儲存於本機裝置的資料",
      "privacy.s1P1": "當你建立或編輯鬧鐘時，betterAlarm 僅會將鬧鐘時間、備註標題、重複規則、錨定時區、提前通知選項與全域再響規則，以本機檔案形式儲存於 App 私有沙盒與裝置本機 App Group 容器中。",
      "privacy.s1P2": "共享 App Group 容器僅供你的 iPhone 本機讓主 App 與即時動態／小工具擴充功能同步未確認倒數狀態，任何資料都不會離開你的裝置。",
      "privacy.s2Title": "2. 我們不蒐集的資料",
      "privacy.s2P1": "betterAlarm 完全離線運作，不蒐集、不販售、不分享亦不傳輸任何個人或診斷資訊：",
      "privacy.s2Li1": "不需帳號、密碼，不蒐集姓名、電子郵件、電話或位置資訊。",
      "privacy.s2Li2": "不提供雲端同步，不依賴遠端資料庫或開發者後端伺服器。",
      "privacy.s2Li3": "不內嵌任何第三方數據分析、當機回報 SDK、遙測或行為側寫。",
      "privacy.s2Li4": "不含廣告聯播網、跨 App 追蹤或裝置指紋辨識。",
      "privacy.s3Title": "3. 系統權限與用途",
      "privacy.s3P1": "betterAlarm 僅要求實現本機定時提醒所必需的 iOS 系統權限：",
      "privacy.s3Li1": "系統鬧鐘權限（AlarmKit）：僅用於於本機排程與觸發強響鬧鐘，確保靜音或專注模式下也能準時響鈴。",
      "privacy.s3Li2": "通知權限（UserNotifications，可選）：僅於你啟用提前 1 天或提前 1 小時提醒時發送本機一般通知，不打斷靜音。",
      "privacy.s3P2": "系統權限絕不用於行銷推播、遠端通知或資料蒐集；你可隨時於 iOS「設定」中撤銷權限。",
      "privacy.s4Title": "4. 資料保留與刪除",
      "privacy.s4P1": "你對本機資料擁有完整控制權。於 betterAlarm 刪除鬧鐘將立即清除紀錄並取消所有對應系統鬧鐘、追擊提醒與提前通知；解除安裝 betterAlarm 會永久刪除 iPhone 上全部本機 App 資料。",
      "privacy.s5Title": "5. 兒童隱私權",
      "privacy.s5P1": "由於 betterAlarm 不蒐集任何使用者的任何資料，因此亦不會刻意蒐集 13 歲以下兒童（或您所在地區適用之數位同意年齡以下兒童）的個人資訊。",
      "privacy.s6Title": "6. 關於本網站",
      "privacy.s6P1": "本靜態文件網站託管於 GitHub Pages，不設定 Cookie、不使用 localStorage、不載入第三方字型或腳本，也不執行流量分析。GitHub Pages 基礎設施層之標準存取紀錄受 GitHub 隱私權聲明規範。",
      "privacy.s7Title": "7. 政策更新與聯絡方式",
      "privacy.s7P1": "若本隱私權政策未來有所修訂，最新版本與生效日期將公告於本頁。如有任何隱私問題，歡迎透過電子郵件或 GitHub Issues 聯繫我們：",
      "privacy.contactEmailLabel": "電子郵件：",
      "privacy.contactIssuesLabel": "GitHub Issues：",

      "support.title": "技術支援 — betterAlarm",
      "support.eyebrow": "技術支援與使用指南",
      "support.h1": "betterAlarm 使用說明",
      "support.lead": "快速了解鎖定畫面操作、未確認自動追擊、全螢幕單擊確認結束、週期重複與常見問題排查，並提供直接聯絡管道。",
      "support.req": "支援搭載 iOS 26.1 及以上版本的 iPhone。",
      "support.sectionFlow": "響鈴與確認流程",
      "support.step1Title": "鎖定畫面強響（2 動作）",
      "support.step1Desc": "到點破靜音響鈴時，於鎖定畫面「滑動停止」會直接徹底結束本次鬧鐘；點按「延後提醒」則開啟 App 全螢幕處理頁。",
      "support.step2Title": "未確認自動追擊",
      "support.step2Desc": "若未滑停而自然逾時，或在 App 內點「先收起」，系統會預設每 5 分鐘自動再響（最多 5 次），並在動態島顯示即時倒數。",
      "support.step3Title": "App 全螢幕處理頁",
      "support.step3Desc": "點按動態島、鎖定畫面即時動態或「延後提醒」進入全螢幕頁：可選「先收起」、精確「延後提醒」或單擊「確認結束」。",
      "support.sectionActions": "鎖定畫面與 App 內操作詳解",
      "support.lockHeading": "鎖定畫面（2 個動作）",
      "support.actSlideTag": "滑動停止",
      "support.actSlideDesc": "立即確認並徹底結束本次鬧鐘，同步清除剩餘追擊排程、提前通知與即時動態；週期鬧鐘自動推進至下一次。",
      "support.actSnoozeTag": "延後提醒",
      "support.actSnoozeDesc": "停止目前響鈴並開啟 betterAlarm 全螢幕處理頁，讓你設定精確延後時間或確認結束。",
      "support.fullHeading": "App 全螢幕處理頁（3 個操作）",
      "support.actHideTag": "先收起",
      "support.actHideDesc": "停止本次響鈴並收起畫面，但維持「未確認」狀態——後續仍會依照全域規則繼續自動追擊提醒。",
      "support.actDeferTag": "延後提醒",
      "support.actDeferDesc": "可選擇 15 分鐘、30 分鐘、1 小時或自訂（10–240 分鐘）。確認後會撤銷剩餘 5 分鐘追擊並重新排程精確時刻，且不影響週期鬧鐘的原始錨點。",
      "support.actConfirmTag": "確認結束",
      "support.actConfirmDesc": "單擊即可立即確認並結束本次鬧鐘，清除所有後續追擊與即時動態；週期鬧鐘將自動接續下一週期。",
      "support.sectionFaq": "常見問題（FAQ）",
      "support.q1": "為何在靜音或專注模式下沒有響鈴？",
      "support.a1": "請確認已於 iOS「設定 → betterAlarm」開啟系統鬧鐘（AlarmKit）權限，並確認鬧鐘卡片未顯示未生效徽章。此能力需搭配 iOS 26.1 或更新版本。",
      "support.q2": "強制關閉 App 或重新啟動 iPhone 後，鬧鐘還會準時響嗎？",
      "support.a2": "會。強響鬧鐘透過 iOS 原生 AlarmKit 直接註冊於系統層，不依賴 App 常駐背景，即使關閉 App 或重啟裝置仍會準時觸發。",
      "support.q3": "可以自訂自動追擊的間隔與最多再響次數嗎？",
      "support.a3": "可以。點按主頁左上角齒輪圖示（⚙），即可全域調整再響間隔（3／5／10 分鐘）與最多再響次數（3／5／8 次）。",
      "support.q4": "延後一次重複鬧鐘，會改變未來的重複時間嗎？",
      "support.a4": "不會。延後僅調整本次觸發時刻；當你確認結束後，下一次仍依照原本設定的週期錨點排程。",
      "support.q5": "每月 29／30／31 日的重複鬧鐘遇到小月怎麼辦？",
      "support.a5": "遇到天數較少的月份（如 2 月或 4 月），系統會自動夾緊至該月最後一天觸發，並在後續大月恢復為原始設定日期。",
      "support.q6": "為何提前 1 天／提前 1 小時的提醒不會突破靜音？",
      "support.a6": "這是刻意的設計：提前通知採一般 iOS 通知發送，提供溫和預告而不干擾靜音；只有主鬧鐘使用 AlarmKit 突破靜音與專注模式。",
      "support.q7": "跨國旅行時，錨定城市時區會如何運作？",
      "support.a7": "「當地時間」會隨裝置所在地自動調整；若鎖定特定城市時區（例如東京、紐約、倫敦），無論身在何處均按該城市牆鐘時間準時響鈴，並自動因應夏令時間。",
      "support.q8": "有提供雲端同步或帳號備份嗎？",
      "support.a8": "沒有。betterAlarm 刻意維持純本機儲存、零帳號與零伺服器架構，以確保高可靠度與徹底的隱私保護。",
      "support.sectionContact": "聯絡與回饋",
      "support.contactEmailTitle": "電子郵件支援",
      "support.contactEmailNote": "來信時請註明您的 iOS 版本與簡要說明，以利快速協助。",
      "support.contactIssuesTitle": "問題回報與建議",
      "support.contactIssuesLink": "前往 GitHub Issues →",
      "support.contactIssuesNote": "歡迎於 GitHub 公開回報錯誤或提出功能建議。"
    },

    ja: {
      "nav.overview": "概要",
      "nav.privacy": "プライバシー",
      "nav.support": "サポート",
      "theme.toggleAria": "外観テーマを切り替え",
      "footer.tagline": "betterAlarm · iOS 26.1+ 向けローカル完結の重要予定アラーム",
      "footer.issues": "GitHub Issues",

      "home.title": "betterAlarm — 絶対に逃せない予定のためのアラーム（iOS）",
      "home.eyebrow": "iOS 26.1+ · ネイティブ AlarmKit",
      "home.h1": "絶対に逃せない大切な予定を、確実に。",
      "home.lead": "betterAlarm は、年に数回しかないけれど忘れると取り返しがつかない予定——ビザ更新、確定申告、チケット発売、定期支払い——に特化したアラームアプリです。",
      "home.ctaSupport": "サポート・使い方ガイド",
      "home.ctaPrivacy": "プライバシーポリシー",
      "home.sectionCore": "確実性のための設計",
      "home.f1Title": "遠い日付も消音モードを突破して鳴動",
      "home.f1Desc": "数週間・数か月・数年先の指定日に対応。Apple 純正の AlarmKit により、消音モードや集中モード中でも定刻に鳴動し、アプリ終了や再起動後も確実に動作します。",
      "home.f2Title": "柔軟な繰り返しルール",
      "home.f2Desc": "毎日、平日、曜日複数選択、毎月（29/30/31 日の月末自動調整に対応）、四半期ごと、毎年、カスタム間隔、終了条件まで網羅しています。",
      "home.f3Title": "未確認時の自動再通知ループ",
      "home.f3Desc": "ロック画面の「スライド停止」で即座に終了。見逃しやアプリ内の「隠す」を選んだ場合は、初期設定で 5 分ごとに最大 5 回自動再通知し、Dynamic Island にカウントダウンを表示します。",
      "home.f4Title": "年・月 2 階層のカレンダー",
      "home.f4Desc": "1 つのホーム画面で「リスト｜カレンダー」を瞬時に切り替え。3×4 の年表示と連続月スクロールに加え、空の月から「次のアラームへ」すぐ移動できます。",
      "home.f5Title": "都市タイムゾーン固定",
      "home.f5Desc": "標準の現地時間に加え、任意の IANA 都市タイムゾーンに固定可能。国際便や海外会議でもサマータイム切替を含め正確に鳴動します。",
      "home.f6Title": "独立選択の事前通知",
      "home.f6Desc": "「1 日前」「1 時間前」を個別にオンにできる通常通知を搭載。消音モードを破らず、メインアラーム時刻にも影響しません。",
      "home.sectionBoundaries": "意図的なシンプルさとプライバシー",
      "home.boundariesLead": "煩雑な To-Do リスト、アカウント登録、クラウド同期、連続記録、課金壁は一切ありません。すべてのデータは iPhone 内に留まります。",
      "home.b1": "100% 端末内保存",
      "home.b2": "アカウント・クラウド不要",
      "home.b3": "トラッキング・広告ゼロ",
      "home.b4": "完全無料・課金なし",
      "home.sectionLinks": "ドキュメント",
      "home.cardPrivacyTitle": "プライバシーポリシー",
      "home.cardPrivacyDesc": "完全ローカル保存の仕組み、データ非収集の約束、AlarmKit および通知権限の利用範囲をご確認いただけます。",
      "home.cardPrivacyCta": "プライバシーポリシーを読む →",
      "home.cardSupportTitle": "サポート・よくある質問",
      "home.cardSupportDesc": "ロック画面操作、自動再通知、全画面ワンタップ確認終了の使い方、トラブル対処、お問い合わせ窓口をまとめています。",
      "home.cardSupportCta": "サポートガイドを開く →",

      "privacy.title": "プライバシーポリシー — betterAlarm",
      "privacy.eyebrow": "プライバシーポリシー",
      "privacy.h1": "アラームデータは、あなたの iPhone から外へ出ません。",
      "privacy.lead": "betterAlarm は完全ローカル動作のユーティリティとして設計されています。アカウント作成、サーバー通信、個人データの収集、サードパーティ製分析・広告 SDK の組み込みは一切行いません。",
      "privacy.updated": "発効日：2026 年 12 月 3 日",
      "privacy.summaryTitle": "要点まとめ",
      "privacy.summaryText": "betterAlarm で作成したすべての予定は端末のローカル領域のみに保存されます。開発者および第三者があなたのアラーム名やスケジュールにアクセスすることはありません。",
      "privacy.pill1": "完全ローカル保存",
      "privacy.pill2": "アカウント不要",
      "privacy.pill3": "データ収集ゼロ",
      "privacy.pill4": "第三者追跡・広告なし",
      "privacy.s1Title": "1. 端末内に保存されるデータ",
      "privacy.s1P1": "アラームの作成・編集時、鳴動時刻、メモ／タイトル、繰り返し設定、固定タイムゾーン、事前通知、再通知ルールは、アプリ専用サンドボックスおよび端末内 App Group コンテナにローカルファイルとしてのみ保存されます。",
      "privacy.s1P2": "共有 App Group コンテナは、iPhone 端末内で本体アプリとライブアクティビティ／ウィジェット拡張が未確認カウントダウンを正確に同期するためだけに使用され、外部へ送信されることはありません。",
      "privacy.s2Title": "2. 収集しないデータ",
      "privacy.s2P1": "betterAlarm は完全にオフラインで動作し、いかなる個人情報や診断データも収集・販売・共有・送信しません。",
      "privacy.s2Li1": "アカウント情報、氏名、メールアドレス、電話番号、位置情報は一切収集しません。",
      "privacy.s2Li2": "クラウド同期、外部データベース、開発者管理のバックエンドサーバーは使用しません。",
      "privacy.s2Li3": "第三者のアクセス解析、クラッシュレポート SDK、テレメトリは一切組み込んでいません。",
      "privacy.s2Li4": "広告ネットワーク、アプリ間トラッキング、IDFA／端末フィンガープリントは一切使用しません。",
      "privacy.s3Title": "3. システム権限とその利用目的",
      "privacy.s3P1": "betterAlarm が求める権限は、ローカルアラーム機能に不可欠な iOS 権限のみです。",
      "privacy.s3Li1": "システムアラーム（AlarmKit）：消音モードや集中モード中でも設定時刻に端末ローカルで確実に鳴動させるためだけに使用します。",
      "privacy.s3Li2": "通知（UserNotifications・任意）：任意の「1 日前」「1 時間前」事前通知を有効にした場合のみ、消音モードを破らないローカル通常通知を配信するために使用します。",
      "privacy.s3P2": "これらの権限がマーケティング、リモートプッシュ、データ収集に使われることはありません。iOS の「設定」からいつでも変更・取り消し可能です。",
      "privacy.s4Title": "4. データの保持と削除",
      "privacy.s4P1": "データは完全にユーザーの管理下にあります。アプリ内でアラームを削除すると、関連するシステムアラーム枠・再通知・事前通知は即座に取り消されます。アプリをアンインストールすると端末内の全データが完全に削除されます。",
      "privacy.s5Title": "5. 子どものプライバシー",
      "privacy.s5P1": "betterAlarm はいかなるユーザーからもデータを収集しないため、13 歳未満の子ども（または居住地域の該当年齢未満の子ども）から個人情報を意図的に収集することはありません。",
      "privacy.s6Title": "6. 本ウェブサイトについて",
      "privacy.s6P1": "本静的ドキュメントサイトは GitHub Pages でホストされています。Cookie・localStorage・外部フォント・追跡スクリプト・解析ツールは一切使用していません。GitHub Pages の標準サーバーアクセスログには GitHub のプライバシーステートメントが適用されます。",
      "privacy.s7Title": "7. ポリシーの改定とお問い合わせ",
      "privacy.s7P1": "本ポリシーを改定する場合は、発効日を更新のうえ本ページに掲載します。プライバシーに関するご質問は、メールまたは GitHub Issues よりご連絡ください。",
      "privacy.contactEmailLabel": "メール：",
      "privacy.contactIssuesLabel": "GitHub Issues：",

      "support.title": "サポート — betterAlarm",
      "support.eyebrow": "サポート・使い方ガイド",
      "support.h1": "betterAlarm の使い方",
      "support.lead": "ロック画面の操作、未確認時の自動再通知、全画面でのワンタップ確認終了、繰り返しルール、よくある質問とお問い合わせ先をご案内します。",
      "support.req": "対応環境：iOS 26.1 以降を搭載した iPhone。",
      "support.sectionFlow": "鳴動から確認終了までの流れ",
      "support.step1Title": "ロック画面で鳴動（2 操作）",
      "support.step1Desc": "消音・集中モードを突破して鳴動したら、「スライド停止」で即座に完了。「スヌーズ」をタップするとアプリの全画面操作画面が開きます。",
      "support.step2Title": "未確認時の自動再通知",
      "support.step2Desc": "スライド停止せずタイムアウトした場合や、アプリ内で「隠す」を選んだ場合は、初期設定で 5 分ごとに最大 5 回再通知し、Dynamic Island にカウントダウンを表示します。",
      "support.step3Title": "アプリ全画面操作",
      "support.step3Desc": "Dynamic Island、ロック画面バナー、または「スヌーズ」から全画面へ移動。「隠す」、正確な時刻への「スヌーズ」、ワンタップの「確認して終了」から選べます。",
      "support.sectionActions": "ロック画面とアプリ内の操作一覧",
      "support.lockHeading": "ロック画面（2 操作）",
      "support.actSlideTag": "スライド停止",
      "support.actSlideDesc": "今回のアラームを即座に確認・完全終了します。残りの再通知枠・事前通知・ライブアクティビティもすべて解除され、繰り返しアラームは次回へ進みます。",
      "support.actSnoozeTag": "スヌーズ",
      "support.actSnoozeDesc": "現在の鳴動を止めて betterAlarm の全画面画面を開き、正確な再鳴動時間の設定や確認終了を行えます。",
      "support.fullHeading": "アプリ全画面画面（3 操作）",
      "support.actHideTag": "隠す",
      "support.actHideDesc": "今の鳴動音を止めて画面を閉じますが、「未確認」のまま保持されるため、設定した間隔で自動再通知が続行されます。",
      "support.actDeferTag": "スヌーズ",
      "support.actDeferDesc": "15 分・30 分・1 時間・カスタム（10〜240 分）から選択可能。残りの 5 分再通知枠をすべて解除して指定時刻に再スケジュールします。繰り返しアラームの次回基準日はずれません。",
      "support.actConfirmTag": "確認して終了",
      "support.actConfirmDesc": "ワンタップで即座に今回のアラームを完了します。後続の再通知とライブアクティビティをすべて終了し、繰り返しアラームは次回予定へ進みます。",
      "support.sectionFaq": "よくある質問（FAQ）",
      "support.q1": "消音モードや集中モード中に鳴りませんでした",
      "support.a1": "iOS の「設定 → betterAlarm」でシステムアラーム（AlarmKit）権限がオンになっているか確認し、アラームカードに未反映バッジが出ていないかご確認ください。iOS 26.1 以降が必要です。",
      "support.q2": "アプリをスワイプ終了したり iPhone を再起動しても鳴りますか？",
      "support.a2": "はい。メインアラームは iOS 純正の AlarmKit により OS レベルで予約されるため、アプリが終了していても再起動後でも定刻に鳴動します。",
      "support.q3": "自動再通知の間隔や最大回数は変更できますか？",
      "support.a3": "はい。ホーム画面左上の歯車ボタン（⚙）から、再通知間隔（3・5・10 分）と最大回数（3・5・8 回）をいつでも変更できます。",
      "support.q4": "繰り返しアラームをスヌーズすると、次回の日時もずれますか？",
      "support.a4": "いいえ。スヌーズは今回分のみに適用されます。確認して終了すれば、次回は元の繰り返し基準どおりにスケジュールされます。",
      "support.q5": "毎月 29・30・31 日の繰り返しは短い月でどうなりますか？",
      "support.a5": "2 月や 4 月など日数が足りない月は自動的にその月の最終日に調整され、翌月以降の長い月では元の基準日に戻ります。",
      "support.q6": "1 日前・1 時間前の事前通知が消音モードを破らないのはなぜですか？",
      "support.a6": "意図的な仕様です。事前通知は静かに気づけるよう通常の iOS 通知として配信され、消音・集中モードを突破するのはメインアラームのみです。",
      "support.q7": "旅行や出張時、都市タイムゾーン固定はどう動作しますか？",
      "support.a7": "「現地時間」は現在地に合わせて自動調整されます。東京・ニューヨーク・ロンドンなど特定都市に固定した場合は、どこに滞在していてもその都市の時刻（サマータイム含む）で正確に鳴動します。",
      "support.q8": "クラウド同期やアカウントバックアップはありますか？",
      "support.a8": "ありません。高い信頼性と完全なプライバシーを守るため、意図的にアカウント不要・サーバーレスの純ローカル設計としています。",
      "support.sectionContact": "お問い合わせ・フィードバック",
      "support.contactEmailTitle": "メールサポート",
      "support.contactEmailNote": "お使いの iOS バージョンと状況の簡単な説明を添えてご連絡ください。",
      "support.contactIssuesTitle": "不具合報告・ご要望",
      "support.contactIssuesLink": "GitHub Issues を開く →",
      "support.contactIssuesNote": "GitHub 上で公開のバグ報告や機能リクエストを送信できます。"
    },

    ko: {
      "nav.overview": "개요",
      "nav.privacy": "개인정보 처리방침",
      "nav.support": "지원",
      "theme.toggleAria": "색상 테마 전환",
      "footer.tagline": "betterAlarm · iOS 26.1+ 로컬 중심 중요 일정 알람",
      "footer.issues": "GitHub Issues",

      "home.title": "betterAlarm — 절대 놓치면 안 되는 일정 알람 (iOS)",
      "home.eyebrow": "iOS 26.1+ · 네이티브 AlarmKit",
      "home.h1": "정말 중요한 날짜는 절대 놓치지 않도록.",
      "home.lead": "betterAlarm은 1년에 몇 번뿐이지만 놓치면 큰 손해가 생기는 순간—비자 갱신, 세금 신고, 티켓 예매, 정기 결제—을 위해 만들어진 알람 앱입니다.",
      "home.ctaSupport": "지원 및 사용 가이드",
      "home.ctaPrivacy": "개인정보 처리방침",
      "home.sectionCore": "확실함을 위한 설계",
      "home.f1Title": "먼 미래 지정 · 무음 모드 돌파",
      "home.f1Desc": "몇 주, 몇 달, 몇 년 뒤 날짜도 바로 예약할 수 있습니다. Apple 네이티브 AlarmKit으로 무음·집중 모드와 앱 강제 종료·재시동 이후에도 정시에 울립니다.",
      "home.f2Title": "완전한 반복 규칙",
      "home.f2Desc": "매일, 평일, 요일 다중 선택, 매월(29/30/31일 말일 자동 보정), 분기별, 매년, 사용자 지정 간격 및 종료 조건까지 모두 지원합니다.",
      "home.f3Title": "미확인 자동 재알림 루프",
      "home.f3Desc": "잠금 화면에서 밀어서 중지하면 즉시 종료됩니다. 놓치거나 앱에서 숨기기를 누르면 기본 5분마다 최대 5회 자동 재알림하며 Dynamic Island 카운트다운을 표시합니다.",
      "home.f4Title": "연간 · 월간 이중 캘린더",
      "home.f4Desc": "단일 홈 화면에서 목록과 캘린더를 바로 전환합니다. 3×4 연간 보기로 전체 밀도를 파악하고, 빈 달에서는 다음 알람으로 바로 이동할 수 있습니다.",
      "home.f5Title": "고정 도시 시간대",
      "home.f5Desc": "기본 현지 시간 외에도 특정 IANA 도시 시간대에 고정할 수 있어 해외 일정과 서머타임 변경에도 정확히 맞춰 울립니다.",
      "home.f6Title": "선택형 사전 알림",
      "home.f6Desc": "1일 전과 1시간 전 일반 알림을 독립적으로 켤 수 있습니다. 무음 모드를 방해하지 않고 메인 알람 시각도 바꾸지 않습니다.",
      "home.sectionBoundaries": "의도적인 단순함과 프라이버시",
      "home.boundariesLead": "복잡한 할 일 목록, 로그인, 클라우드 동기화, 출석 통계, 유료 결제 장벽이 없습니다. 모든 알람은 오직 사용자의 iPhone에만 저장됩니다.",
      "home.b1": "100% 기기 내 저장",
      "home.b2": "계정 없음 · 클라우드 없음",
      "home.b3": "추적 없음 · 광고 없음",
      "home.b4": "완전 무료 · 페이월 없음",
      "home.sectionLinks": "안내 문서",
      "home.cardPrivacyTitle": "개인정보 처리방침",
      "home.cardPrivacyDesc": "기기 내 로컬 저장 방식, 개인정보 미수집 원칙, AlarmKit 및 알림 권한의 정확한 사용 범위를 확인하세요.",
      "home.cardPrivacyCta": "개인정보 처리방침 보기 →",
      "home.cardSupportTitle": "지원 및 자주 묻는 질문",
      "home.cardSupportDesc": "잠금 화면 동작, 자동 재알림, 전체 화면 원탭 확인 종료 방법, 문제 해결 및 문의 채널을 안내합니다.",
      "home.cardSupportCta": "지원 가이드 열기 →",

      "privacy.title": "개인정보 처리방침 — betterAlarm",
      "privacy.eyebrow": "개인정보 처리방침",
      "privacy.h1": "당신의 알람은 iPhone 밖으로 나가지 않습니다.",
      "privacy.lead": "betterAlarm은 처음부터 완전한 로컬 유틸리티로 설계되었습니다. 계정을 요구하지 않으며, 서버를 운영하지 않고, 개인정보를 수집하거나 분석·광고 SDK를 포함하지 않습니다.",
      "privacy.updated": "시행일: 2026년 12월 3일",
      "privacy.summaryTitle": "핵심 요약",
      "privacy.summaryText": "betterAlarm에서 만든 모든 항목은 기기 내부 저장소에만 보관됩니다. 개발자나 제3자는 사용자의 알람 제목, 일정 또는 사용 패턴에 접근할 수 없습니다.",
      "privacy.pill1": "순수 로컬 저장",
      "privacy.pill2": "계정 없음",
      "privacy.pill3": "데이터 수집 제로",
      "privacy.pill4": "제3자 추적·광고 없음",
      "privacy.s1Title": "1. 기기에 로컬로 저장되는 데이터",
      "privacy.s1P1": "알람을 생성하거나 편집할 때 알람 시각, 메모/제목, 반복 규칙, 고정 시간대, 사전 알림 설정 및 전역 재알림 규칙은 앱의 비공개 샌드박스와 기기 내 App Group 컨테이너에 로컬 파일로만 저장됩니다.",
      "privacy.s1P2": "공유 App Group 컨테이너는 iPhone 내부에서 본 앱과 실시간 현황(Live Activity)/위젯 확장이 미확인 카운트다운을 정확히 표시하기 위해서만 사용되며, 어떤 데이터도 기기 외부로 전송되지 않습니다.",
      "privacy.s2Title": "2. 수집하지 않는 데이터",
      "privacy.s2P1": "betterAlarm은 완전히 오프라인으로 동작하며 어떠한 개인정보나 진단 데이터도 수집·판매·공유·전송하지 않습니다.",
      "privacy.s2Li1": "계정, 로그인 정보, 이름, 이메일, 전화번호, 위치 정보를 수집하지 않습니다.",
      "privacy.s2Li2": "클라우드 동기화, 원격 데이터베이스 또는 개발자 운영 백엔드 서버가 없습니다.",
      "privacy.s2Li3": "제3자 분석 도구, 충돌 보고 SDK, 텔레메트리 또는 행동 프로파일링을 포함하지 않습니다.",
      "privacy.s2Li4": "광고 네트워크, 앱 간 추적 또는 IDFA/기기 핑거프린팅을 사용하지 않습니다.",
      "privacy.s3Title": "3. 시스템 권한 및 사용 목적",
      "privacy.s3P1": "betterAlarm은 로컬 알람 기능에 반드시 필요한 iOS 시스템 권한만 요청합니다.",
      "privacy.s3Li1": "시스템 알람(AlarmKit): 무음 모드나 집중 모드에서도 설정한 로컬 알람이 정시에 울리도록 예약하고 실행하는 데에만 사용합니다.",
      "privacy.s3Li2": "알림(UserNotifications, 선택): 1일 전 또는 1시간 전 사전 알림을 켠 경우에만 무음 모드를 깨지 않는 로컬 일반 알림을 보내는 데 사용합니다.",
      "privacy.s3P2": "시스템 권한은 마케팅, 원격 푸시 알림 또는 데이터 수집에 절대 사용되지 않으며, iOS 설정에서 언제든지 철회할 수 있습니다.",
      "privacy.s4Title": "4. 데이터 보관 및 삭제",
      "privacy.s4P1": "모든 로컬 데이터는 사용자가 완전히 제어합니다. 앱에서 알람을 삭제하면 해당 기록과 예약된 시스템 알람·재알림·사전 알림이 즉시 취소되며, betterAlarm을 삭제하면 iPhone 내 모든 앱 데이터가 영구 삭제됩니다.",
      "privacy.s5Title": "5. 아동의 개인정보 보호",
      "privacy.s5P1": "betterAlarm은 어떤 사용자로부터도 데이터를 수집하지 않으므로, 만 13세 미만 아동(또는 거주 지역의 법정 동의 연령 미만 아동)의 개인정보도 의도적으로 수집하지 않습니다.",
      "privacy.s6Title": "6. 본 웹사이트에 대하여",
      "privacy.s6P1": "이 정적 문서 사이트는 GitHub Pages에서 호스팅됩니다. 쿠키나 localStorage를 설정하지 않으며, 외부 폰트·추적 스크립트·방문자 분석을 실행하지 않습니다. GitHub Pages 인프라의 표준 서버 액세스 로그는 GitHub 개인정보 보호정책을 따릅니다.",
      "privacy.s7Title": "7. 정책 변경 및 문의",
      "privacy.s7P1": "본 개인정보 처리방침이 변경될 경우 개정 내용과 시행일이 이 페이지에 게시됩니다. 개인정보 관련 문의는 이메일 또는 GitHub Issues로 연락해 주세요.",
      "privacy.contactEmailLabel": "이메일:",
      "privacy.contactIssuesLabel": "GitHub Issues:",

      "support.title": "지원 — betterAlarm",
      "support.eyebrow": "지원 및 사용 가이드",
      "support.h1": "betterAlarm 사용 방법",
      "support.lead": "잠금 화면 동작, 자동 재알림, 전체 화면 확인 종료, 반복 규칙 및 자주 묻는 질문과 직접 문의 채널을 안내합니다.",
      "support.req": "요구 사항: iOS 26.1 이상이 설치된 iPhone.",
      "support.sectionFlow": "알람 울림 및 확인 흐름",
      "support.step1Title": "잠금 화면 울림 (2가지 동작)",
      "support.step1Desc": "무음·집중 모드를 뚫고 알람이 울리면 ‘밀어서 중지’로 즉시 완료하거나, ‘다시 알림’을 눌러 앱 전체 화면 처리창을 열 수 있습니다.",
      "support.step2Title": "미확인 자동 재알림",
      "support.step2Desc": "밀어서 중지하지 않아 시간 초과되거나 앱에서 ‘숨기기’를 누르면 기본 5분 간격으로 최대 5회 자동 재알림하며 Dynamic Island에 실시간 카운트다운이 표시됩니다.",
      "support.step3Title": "앱 전체 화면 처리창",
      "support.step3Desc": "Dynamic Island, 잠금 화면 배너 또는 ‘다시 알림’을 눌러 전체 화면을 엽니다. 숨기기, 정확한 시간으로 다시 알림, 원탭 확인 후 종료 중 선택하세요.",
      "support.sectionActions": "잠금 화면 및 앱 내 동작 안내",
      "support.lockHeading": "잠금 화면 (2가지 동작)",
      "support.actSlideTag": "밀어서 중지",
      "support.actSlideDesc": "이번 알람을 즉시 확인하고 완전히 종료합니다. 남은 재알림·사전 알림·실시간 현황을 모두 정리하며, 반복 알람은 자동으로 다음 주기로 넘어갑니다.",
      "support.actSnoozeTag": "다시 알림",
      "support.actSnoozeDesc": "현재 알람 소리를 멈추고 betterAlarm 전체 화면 처리창을 열어 정확한 미루기 시간을 고르거나 종료를 확인할 수 있습니다.",
      "support.fullHeading": "앱 전체 화면 처리창 (3가지 동작)",
      "support.actHideTag": "숨기기",
      "support.actHideDesc": "현재 울림을 멈추고 화면을 닫지만 ‘미확인’ 상태를 유지하므로, 설정된 간격에 따라 자동 재알림이 계속됩니다.",
      "support.actDeferTag": "다시 알림",
      "support.actDeferDesc": "15분, 30분, 1시간 또는 사용자 지정(10~240분)을 선택합니다. 남은 5분 재알림을 모두 취소하고 정확한 새 시각으로 예약하며, 반복 알람의 원래 기준일은 변하지 않습니다.",
      "support.actConfirmTag": "확인 후 종료",
      "support.actConfirmDesc": "한 번의 탭으로 이번 알람을 즉시 확인 및 종료합니다. 남은 모든 재알림과 실시간 현황을 정리하고, 반복 알람은 다음 예정일로 자동 진행됩니다.",
      "support.sectionFaq": "자주 묻는 질문 (FAQ)",
      "support.q1": "무음 모드나 집중 모드에서 알람이 울리지 않았어요.",
      "support.a1": "iOS ‘설정 → betterAlarm’에서 시스템 알람(AlarmKit) 권한이 허용되어 있는지 확인하고, 알람 카드에 미적용 배지가 표시되어 있지 않은지 확인해 주세요. iOS 26.1 이상이 필요합니다.",
      "support.q2": "앱을 강제 종료하거나 iPhone을 재시동해도 정시에 울리나요?",
      "support.a2": "네. 메인 알람은 iOS 네이티브 AlarmKit을 통해 시스템 수준으로 등록되므로 앱이 닫혀 있거나 기기를 재시동한 뒤에도 정시에 울립니다.",
      "support.q3": "자동 재알림 간격이나 최대 횟수를 바꿀 수 있나요?",
      "support.a3": "네. 홈 화면 왼쪽 위의 설정 아이콘(⚙)을 눌러 전역 재알림 간격(3·5·10분)과 최대 횟수(3·5·8회)를 언제든 변경할 수 있습니다.",
      "support.q4": "반복 알람을 미루면 다음 반복 일정도 밀리나요?",
      "support.a4": "아니요. 미루기는 현재 회차에만 적용됩니다. 확인 후 종료하면 다음 회차는 원래 설정된 반복 기준일에 맞춰 그대로 예약됩니다.",
      "support.q5": "매월 29·30·31일 반복 알람은 짧은 달에 어떻게 동작하나요?",
      "support.a5": "2월이나 4월처럼 날짜가 부족한 달에는 자동으로 해당 월의 마지막 날에 울리고, 이후 긴 달에서는 원래 기준일로 자동 복원됩니다.",
      "support.q6": "1일 전·1시간 전 사전 알림이 무음 모드를 깨지 않는 이유는 무엇인가요?",
      "support.a6": "의도된 설계입니다. 사전 알림은 조용히 미리 알 수 있도록 일반 iOS 알림으로 전달되며, 무음·집중 모드를 돌파하는 것은 메인 알람뿐입니다.",
      "support.q7": "해외 이동 시 고정 도시 시간대는 어떻게 동작하나요?",
      "support.a7": "‘현지 시간’은 현재 iPhone 위치에 따라 자동 조정됩니다. 도쿄·뉴욕·런던 등 특정 도시로 고정하면 어느 지역에 있든 해당 도시의 실제 시각(서머타임 포함)에 정확히 울립니다.",
      "support.q8": "클라우드 동기화나 계정 백업을 지원하나요?",
      "support.a8": "지원하지 않습니다. 높은 신뢰성과 완전한 개인정보 보호를 위해 계정과 서버 없이 순수 로컬 저장 방식으로 설계되었습니다.",
      "support.sectionContact": "문의 및 피드백",
      "support.contactEmailTitle": "이메일 지원",
      "support.contactEmailNote": "사용 중인 iOS 버전과 간단한 설명을 함께 보내주시면 빠르게 도와드릴 수 있습니다.",
      "support.contactIssuesTitle": "버그 제보 및 제안",
      "support.contactIssuesLink": "GitHub Issues 열기 →",
      "support.contactIssuesNote": "GitHub에서 공개적으로 버그를 제보하거나 기능 제안을 남길 수 있습니다."
    }
  };

  function normalizeLang(raw) {
    if (!raw) return DEFAULT_LANG;
    var trimmed = String(raw).trim();
    if (SUPPORTED.indexOf(trimmed) !== -1) return trimmed;
    var lower = trimmed.toLowerCase();
    if (lower === "zh" || lower === "zh-cn" || lower === "zh-sg" || lower === "zh-hans") return "zh-Hans";
    if (lower === "zh-tw" || lower === "zh-hk" || lower === "zh-mo" || lower === "zh-hant") return "zh-Hant";
    if (lower.indexOf("ja") === 0) return "ja";
    if (lower.indexOf("ko") === 0) return "ko";
    if (lower.indexOf("en") === 0) return "en";
    return DEFAULT_LANG;
  }

  function getUrlLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var q = params.get("lang");
      return q ? normalizeLang(q) : DEFAULT_LANG;
    } catch (_) {
      return DEFAULT_LANG;
    }
  }

  function updateNavLinks(lang) {
    var links = document.querySelectorAll("a[data-nav-link]");
    for (var i = 0; i < links.length; i++) {
      var link = links[i];
      var baseHref = link.getAttribute("data-base-href");
      if (!baseHref) {
        baseHref = link.getAttribute("href") || "./";
        link.setAttribute("data-base-href", baseHref);
      }
      var clean = baseHref.split("?")[0];
      link.setAttribute("href", lang === DEFAULT_LANG ? clean : clean + "?lang=" + encodeURIComponent(lang));
    }
  }

  function syncUrl(lang) {
    try {
      var url = new URL(window.location.href);
      if (lang === DEFAULT_LANG) {
        url.searchParams.delete("lang");
      } else {
        url.searchParams.set("lang", lang);
      }
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (_) {
      // Ignore history errors in restricted contexts
    }
  }

  function applyLang(lang, shouldSyncUrl) {
    var resolved = normalizeLang(lang);
    var dict = TRANSLATIONS[resolved] || TRANSLATIONS[DEFAULT_LANG];
    var fallback = TRANSLATIONS[DEFAULT_LANG];

    document.documentElement.setAttribute("lang", resolved);

    var page = document.body.getAttribute("data-page") || "home";
    var titleKey = page + ".title";
    if (dict[titleKey] || fallback[titleKey]) {
      document.title = dict[titleKey] || fallback[titleKey];
    }

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute("data-i18n");
      var text = dict[key] !== undefined ? dict[key] : fallback[key];
      if (text !== undefined) {
        el.textContent = text;
      }
    }

    var themeBtn = document.querySelector("[data-theme-toggle]");
    if (themeBtn && dict["theme.toggleAria"]) {
      themeBtn.setAttribute("aria-label", dict["theme.toggleAria"]);
      themeBtn.setAttribute("title", dict["theme.toggleAria"]);
    }

    var buttons = document.querySelectorAll("[data-lang-btn]");
    for (var j = 0; j < buttons.length; j++) {
      var btn = buttons[j];
      var isCurrent = btn.getAttribute("data-lang-btn") === resolved;
      btn.setAttribute("aria-pressed", isCurrent ? "true" : "false");
    }

    updateNavLinks(resolved);
    if (shouldSyncUrl) {
      syncUrl(resolved);
    }
  }

  function getEffectiveTheme() {
    var explicit = document.documentElement.getAttribute("data-theme");
    if (explicit === "dark" || explicit === "light") return explicit;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function updateThemeIcon() {
    var btn = document.querySelector("[data-theme-toggle]");
    if (!btn) return;
    var isDark = getEffectiveTheme() === "dark";
    btn.innerHTML = isDark
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }

  function init() {
    var initialLang = getUrlLang();
    applyLang(initialLang, false);
    updateThemeIcon();

    var langButtons = document.querySelectorAll("[data-lang-btn]");
    for (var i = 0; i < langButtons.length; i++) {
      langButtons[i].addEventListener("click", function (e) {
        var targetLang = e.currentTarget.getAttribute("data-lang-btn");
        applyLang(targetLang, true);
      });
    }

    var themeBtn = document.querySelector("[data-theme-toggle]");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        var next = getEffectiveTheme() === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        updateThemeIcon();
      });
    }

    if (window.matchMedia) {
      var mq = window.matchMedia("(prefers-color-scheme: dark)");
      if (mq.addEventListener) {
        mq.addEventListener("change", updateThemeIcon);
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
