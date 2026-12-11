# IELTS Academic Lab

IELTS Academic için tarayıcıda çalışan, 52 günlük çalışma planı ve kişisel günlük. Sunucu veya hesap gerektirmez. Plan 9 Aralık 2026–29 Ocak 2027 dönemini kapsar. 30 Ocak hedef sınav tarihidir; rezervasyon varsayılmaz.

## Çalıştırma

Bu klasörde `python3 -m http.server 8000` çalıştırın ve http://localhost:8000 adresini açın. Site GitHub Pages üzerinde repo alt yolunda da çalışır. Bağımlılık veya derleme adımı yoktur.

## Kullanım ve gizlilik

Gün seçin, görevleri açın ve sonuçlarınızı kaydedin. Günlük raporu indirip ChatGPT'ye yükleyin; dönen JSON geri bildirimini ilgili güne aktarın. Ayarlar bölümünden yedek alıp geri yükleyebilirsiniz. Kayıtlar yalnız tarayıcının o site adresindeki localStorage alanındadır; şifreli değildir, otomatik eşitlenmez. Yedeklerinizi ve kişisel kayıtlarınızı GitHub'a yüklemeyin.

## Yayınlama

GitHub'da `ielts` adlı bir repo oluşturup dosyaları yükleyin. Settings → Pages → Build and deployment altında `Deploy from a branch`, `main` ve `/ (root)` seçin. Adres Pages kurulumu tamamlandığında hesap ve repo adına göre oluşur. Herkese açık yayında kaynak kod herkese açıktır; çalışma kayıtları cihazda kalır.

## Durum ve sınırlamalar

52 günlük plan mevcuttur. Görevlerde kaynaklar kütüphane seviyesindedir; her gün için belirli test veya soru doğrulanmamıştır. Geniş soru bankası, otomatik IELTS band puanlama, ayrıntılı analiz henüz uygulanmamıştır. Süreler genel tahmindir; müfredattaki deneme ve kamp sürelerini yansıtmayabilir. Geri bildirim ve yedek doğrulaması temel düzeydedir. Tam kapsamlı orijinal şartname uygulanmış sayılmamalıdır. Haricî kaynaklar çevrimdışı çalışmaz.

## Daily plan and source verification

All 52 days have four guided task cards with time budgets, steps and source or review guidance. The finals period has an optional extra task; 29 January is a light review. Official British Council and IELTS.org library pages were checked on 9 December 2026. Available samples are limited and can reuse passages; no claim is made that 52 unique tests or all exact topic matches were verified. Some tasks require choosing an appropriate resource or reusing a previous attempt. The figures shown are planned time, not automatic timers. Run `node tests/planner.test.cjs` for the calendar and routing checks.

## Task records and timers

Each task has a status, an optional reminder on a chosen later study day, source and score fields, notes, a manually entered duration, and a clock-based timer. Running timers continue when the tab is closed; pause for breaks. Previous done checkboxes remain readable. A reminder links back to the original day and does not automatically move or duplicate the task. All records remain on the current browser and origin; the JSON backup includes them. Run `node tests/tracking.test.cjs` for status compatibility, timer arithmetic and score validation.

## Grammar Academy and Vocabulary Lab

Each of the 52 study days points to a short original grammar lesson and a three-question interactive exercise. Questions are learning material, not official IELTS items; mixed diagnostic days use a focused companion lesson. Vocabulary offers a rotating set from a bank of 45 original words, a personal dictionary and self-rated spaced review at 1, 3, 7 and 14 day intervals. Words and quiz choices are included in JSON backups. These starter sets repeat and do not yet cover the full originally requested curriculum or larger question bank. Test with `node tests/academy.test.cjs`.

## Writing and Speaking

Writing Studio includes original IELTS-style Task 1 tables (4 datasets), 7 rotating Task 2 prompts, a timer, word count, separate plan, original and revision fields, and optional evaluator notes. A custom prompt can replace the suggestion; Task 1 and Task 2 records are separate for each date. Speaking offers 5 rotating original question sets, copyable examiner instructions, one- and two-minute countdowns, and optional self-assessment and evaluator notes. Neither section assigns a band or collects audio. Entries are stored locally and included in the JSON backup. Run `node tests/productive.test.cjs` to check prompt, data and timer helpers.

## Reading Lab and Error Clinic

Reading Lab contains three original short practice passages with 30 multiple-choice and True/False/Not Given questions, evidence and explanations. The desktop layout has separate scrollable panels; mobile uses a single column. Answers, flags and a 20-minute countdown persist locally. Time expiry preserves answers for manual submission. Incorrect answered questions are added once to Error Clinic, where errors from any skill can also be entered, scheduled and updated manually. Results and clinic entries are included in JSON backups and daily reports. These are not official questions or complete 40-question tests; there is no highlighting, import, full test simulation or automatic mastery assessment. Run `node tests/reading.test.cjs` to check the bank and scoring.

## Extra study and resource library

Extra study offers five original short Reading exercises and five short Listening recordings, each with five questions and answers; five Writing sets, each with Task 1 data and a Task 2 question; and five Speaking sets. Listening uses a computer-generated voice, with transcripts. These are supplementary learning sets, not official or full-length IELTS tests. Grammar includes five existing lesson reviews; vocabulary offers five new word sets. Answers entered in Extra study are temporary. Save work in Writing Studio or the daily task record. The Resources page groups external official and independent links by skill; availability, registration and prices may change. Test with `node tests/extra.test.cjs`.
