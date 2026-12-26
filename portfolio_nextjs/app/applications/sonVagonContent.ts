import type { PageDocument } from "./types";

export const sonVagonDraft: PageDocument = {
  developerName: "ozturkdev", supportEmail: "ozturkdevv@gmail.com", testLink:"", policyVersion: "1.0", effectiveDate: "", requestRetentionDays: 30,
  pages: {
    "privacy-policy": {
      title: "Son Vagon Gizlilik Politikası", titleEn: "Son Vagon Privacy Policy",
      content: `## Geliştirici ve kapsam
Son Vagon, **{{developerName}}** tarafından geliştirilen çevrimdışı bir Unity bulmaca oyunudur. Gizlilik iletişimi: **{{supportEmail}}**. Bu metin oyun ile bu siteden gönderdiğiniz destek/veri taleplerini ayrı açıklar.

## Cihazda tutulan bilgiler
Takma ad, seçili ve açılmış avatarlar, tamamlanan seferler, yıldızlar, puanlar ve biletler cihazdaki yerel oyun kayıtlarında tutulur. Yarış dereceleri ve yolcu çıkış zamanları, cihaz içi sıralama ve hayalet yarışları için saklanır. Ses düzeyleri, görünüm ve azaltılmış hareket tercihleri de cihazda tutulur.

Bu bilgiler oyunu sürdürmek ve tercihlerinizi hatırlamak içindir. Mevcut sürümde üyelik, parola, bulut hesap veya cihazlar arası eşitleme bulunmaz. Haftalık sıralama ve günün seferi sunuculu çok oyunculu özellikler değildir; cihazınızın yerel kayıtları ve tarihini kullanır.

## Ağ ve üçüncü taraf hizmetler
İncelenen oyun sürümünde reklam, analitik, uygulama içi gerçek para satın alma veya geliştiriciye oyun kayıtlarını gönderen bir ağ hizmeti yoktur. Oyun içeriği ve kayıtları çevrimdışı kullanılır. Mağazanın, işletim sisteminin ve cihaz yedekleme hizmetlerinin kendi veri işlemleri kendi ayar ve politikalarına tabidir.

## Saklama ve yerel verilerin silinmesi
Yerel kayıtlar uygulamanın cihazdaki alanında saklanır. Android'de **Ayarlar → Uygulamalar → Son Vagon → Depolama → Verileri/Depolamayı temizle** yoluyla yerel kayıtları kaldırabilirsiniz; menü adları cihaza göre değişebilir. Bu işlem ilerlemeyi, profili ve ayarları sıfırlar ve oyun tarafından geri alınamaz. Geliştirici bunları uzaktan silemez veya geri getiremez. İşletim sistemi yedekleri ayrıca cihaz/yedek hizmetinin ayarlarından yönetilmelidir.

## Web destek ve veri talepleri
Bu sitedeki formu kullanırsanız e-posta, konu, açıklama, isteğe bağlı uygulama sürümü, talep tarihleri, işlem durumu ve gerekli yönetici notları alınır. Bunlar yalnız talebinizi değerlendirmek ve yanıtlamak için, erişimi yetkili yöneticilerle sınırlı Firestore altyapısında tutulur. E-posta yolunu seçerseniz yazışma e-posta hizmetince de işlenir. Bu, oyunun bulut hesap kullandığı anlamına gelmez.

Web talepleri gönderimden itibaren **{{requestRetentionDays}} gün** sonra temizlenmek üzere kaydedilir. Daha erken silme için iletişime geçebilirsiniz. Formlara şifre, doğrulama kodu, kimlik belgesi veya başka kişilerin bilgilerini yazmayın. Web iletiminde HTTPS kullanılır; mutlak güvenlik garantisi verilemez.

## Değişiklikler ve iletişim
Yeni sürümde veri işleme değişirse politika da güncellenir. Yürürlük tarihi ve sürümü sayfada gösterilir. Sorularınız ve web üzerinden gönderdiğiniz verilerin silinmesi için **{{supportEmail}}** adresini veya [destek sayfasını](/son-vagon/support) kullanabilirsiniz.`,
      contentEn: `## Developer and scope
Son Vagon is an offline Unity puzzle game developed by **{{developerName}}**. Privacy contact: **{{supportEmail}}**. Game data and requests sent through this website are described separately.

## Information on your device
Your nickname, selected/unlocked avatars, completed journeys, stars, points and tickets are stored locally. Race times and passenger exit timings support local rankings and ghost races. Sound, appearance and reduced motion preferences also stay on the device.

These records keep your progress and preferences. The current game has no registration, password, cloud account or cross-device sync. Weekly rankings and the daily journey use local records and device time, not a multiplayer server.

## Network and third-party services
The reviewed version has no advertising, analytics, real-money in-app purchases or service transmitting game records to the developer. Game content and saves work offline. App stores, operating systems and backup providers have their own settings and data policies.

## Retention and local deletion
Saves remain in the application's device storage. On Android, use **Settings → Apps → Son Vagon → Storage → Clear data/storage**; labels vary by device. This resets progress, profile and settings and cannot be undone by the game. The developer cannot remotely erase or restore local records. Manage operating system backups separately using your device or backup provider's settings.

## Website support and data requests
Website forms collect your email, subject, message, optional app version, request timestamps, status and necessary private admin notes. These are used to handle your request in administrator-restricted Firestore storage. Email correspondence is also processed by the email service. This website infrastructure is separate from local game saves.

Web requests are scheduled for cleanup **{{requestRetentionDays}} days from submission**. Contact us for earlier deletion. Do not submit passwords, verification codes, identity documents or other people's information. Web transmission uses HTTPS; absolute security cannot be guaranteed.

## Updates and contact
We update this policy when data practices change. The version and effective date appear above. Contact **{{supportEmail}}** or [support](/en/son-vagon/support) for questions or deletion of information you sent online.`,
    },
    "delete-account": {
      title: "Son Vagon Veri Silme ve Yardım", titleEn: "Son Vagon Data Deletion and Help",
      content: `## Sunucu hesabı bulunmaz
Son Vagon'un mevcut sürümünde üyelik veya sunucuda tutulan hesap yoktur. Profil ve ilerleme yalnız cihazda saklanır. Bu web sayfası cihazınızdaki kayıtları uzaktan silemez.

## Yerel kayıtları silme
1. Oyunu kapatın.
2. Android'de **Ayarlar → Uygulamalar → Son Vagon → Depolama** bölümünü açın.
3. **Verileri temizle / Depolamayı temizle** seçeneğini ve cihazın onayını kullanın. Menü adları cihaza göre değişebilir.

Yalnız önbelleği temizlemek oyun kayıtlarını kaldırmayabilir. Verileri temizlemek takma adınızı, avatar seçimi/açılımlarını, sefer ilerlemesini, puanları, biletleri, yıldızları, yarış kayıtlarını ve ayarları sıfırlar. Bu işlem oyun içinden geri alınamaz. Cihaz yedeklerini ayrıca yönetmeniz gerekebilir.

## Daha önce gönderdiğiniz bilgilerin silinmesi
Geliştiriciye web formu veya e-posta ile gönderdiğiniz veriler için aşağıdaki formu ya da **{{supportEmail}}** adresini kullanabilirsiniz. Oyunu yeniden yüklemeniz gerekmez. İlgili yazışmanın e-posta adresini ve konusunu belirtin; gerekirse aynı e-posta üzerinden doğrulama yapılır. Şifre veya doğrulama kodu göndermeyin.

Web talebinin alınması cihaz verilerinin silindiği anlamına gelmez. Talepler gönderimden itibaren **{{requestRetentionDays}} gün** sonra temizlenmek üzere kaydedilir.`,
      contentEn: `## No server account
The current Son Vagon game has no registration or server account. Your profile and progress exist only on your device. This website cannot remotely delete local records.

## Remove local records
1. Close the game.
2. On Android, open **Settings → Apps → Son Vagon → Storage**.
3. Choose **Clear data / Clear storage** and confirm on your device. Labels may vary.

Clearing only the cache may not remove saves. Clearing app data resets your nickname, avatar choices/unlocks, journeys, points, tickets, stars, race records and settings. The game cannot undo it. Device backups may need separate management.

## Delete information previously sent to the developer
Use the form below or **{{supportEmail}}** to request deletion of information sent by web form or email, without reinstalling the game. Identify the correspondence email and subject; verification through that address may be needed. Do not send passwords or verification codes.

Receiving a web request does not mean local device records were deleted. Web requests are scheduled for cleanup **{{requestRetentionDays}} days from submission**.`,
    },
    support: {
      title: "Son Vagon Destek", titleEn: "Son Vagon Support",
      content: `## Nasıl yardımcı olabiliriz?
Oynanış, bölüm, puan/bilet, avatar, ses veya teknik sorunlar için **{{supportEmail}}** adresine ya da aşağıdaki forma yazabilirsiniz. Geliştirici: **{{developerName}}**.

Sorunun görüldüğü ekranı, seferi, tekrar etme adımlarını ve biliyorsanız uygulama sürümünü belirtin. Kişisel veya başka kişilere ait bilgileri açıklamaya eklemeyin.

## Sık sorulanlar
- **İnternet gerekir mi?** Mevcut oyun çevrimdışı çalışır; yarışlar, haftalık sıralama ve hayalet kayıtları da cihazdadır.
- **Başka cihazda ilerlemem görünür mü?** Bulut eşitlemesi yoktur. Geliştirici cihazınızdaki kaydı uzaktan geri getiremez.
- **Yarım kalan bölüm?** Klasik oyuna aynı oturumda dönebilirsiniz. Uygulama kapandığında bitmemiş hamleler korunmayabilir; tamamlanmış seferler yerel kayıtta tutulur.
- **Verilerimi nasıl silerim?** [Veri silme yardımını](/son-vagon/delete-account) inceleyin.

## Talebin işlenmesi
Form e-posta, konu, açıklama ve isteğe bağlı sürüm bilgisi ister. Başarı mesajı yalnız talebin alındığını ifade eder; otomatik e-posta veya anında çözüm garantisi değildir. Web kayıtları gönderimden itibaren **{{requestRetentionDays}} gün** sonra temizlenmek üzere saklanır. [Gizlilik politikası](/son-vagon/privacy-policy) ayrıntıları açıklar.`,
      contentEn: `## How can we help?
Contact **{{supportEmail}}** or use the form for gameplay, levels, points/tickets, avatars, audio or technical issues. Developer: **{{developerName}}**.

Include the screen/journey, reproduction steps and app version if known. Do not include unnecessary personal information.

## Common questions
- **Is internet required?** Current gameplay, daily journeys, weekly rankings and ghosts work locally and offline.
- **Can I transfer progress?** There is no cloud sync. The developer cannot remotely restore device saves.
- **An unfinished journey?** A classic game can be resumed within the same session. Unfinished moves may be lost when the app closes; completed journeys are saved locally.
- **How do I remove data?** See [deletion help](/en/son-vagon/delete-account).

## Handling requests
The form asks for email, subject, description and optional version. Success means receipt, not an automatic email or immediate solution. Web records are scheduled for cleanup after **{{requestRetentionDays}} days from submission**. See the [privacy policy](/en/son-vagon/privacy-policy).`,
    },
    "terms-of-service": {
      title: "Son Vagon Hizmet Şartları", titleEn: "Son Vagon Terms of Service",
      content: `## Kapsam
Son Vagon, **{{developerName}}** tarafından sunulan çevrimdışı bir bulmaca oyunudur. Destek: **{{supportEmail}}**. Bu şartlar oyunun kullanımını açıklar; veri işlemesi [Gizlilik Politikası](/son-vagon/privacy-policy) sayfasındadır.

## Oyun kuralları
Yolcuları baktıkları yöndeki açık yoldan perona çıkarın. Vagonlar üç kişiliktir ve tek renk kabul eder. Uygun renkte olmayan yolcular beş kişilik bekleme alanına gider; yeni vagona uygun olanlar otomatik binebilir. Bekleme kapasitesi aşılırsa bölüm kaybedilir; herkes bindiğinde kazanılır. Uyuyan yolcu önce uyanır, bavullu yolcu beklemede iki yer kaplar; VIP yolcunun beklemeye gitmesi kayıptır. Ekrandaki ilgili bölüm açıklamaları geçerlidir.

Klasik seferler süresizdir; zamana karşı modunda süre ölçülür. Günün seferi, haftalık sıralama ve hayalet yarışları çevrimdışı, cihaz içi özelliklerdir; gerçek çevrimiçi rakipler veya sunucu sıralaması değildir.

## Yerel profil ve kayıtlar
Üyelik ve parola yoktur. Takma ad, avatar, ilerleme ve yarış verileri cihazda saklanır. Bulut eşitlemesi veya kayıp kayıtları geliştiricinin geri getirmesi taahhüt edilmez. Cihaz verilerinin silinmesi ilerlemeyi kaybettirebilir. Tamamlanmamış bölüm hamleleri uygulama kapatıldığında korunmayabilir.

## Puan, bilet, yıldız ve avatarlar
Puan, bilet ve yıldızlar yalnız oyun içi ilerleme içindir; para, kripto varlık veya gerçek dünya ödülü değildir. Tamamlanan seferler ve başarı koşulları ödül kazandırabilir. Avatarlar ilerlemeyle açılabilir veya oyun biletleriyle edinilebilir; ücret ve koşullar uygulamada gösterilir. Avatar seçimi görsellerin telif hakkını devretmez.

## Reklam ve satın alma
İncelenen mevcut sürümde reklam veya gerçek para ile uygulama içi satın alma yoktur. Gelecekte bu özellikler eklenirse ilgili şartlar ve gizlilik açıklamaları güncellenmelidir.

## Uygun kullanım ve güncellemeler
Oyunu, içeriği ve destek kanallarını amacı dışında kötüye kullanmayın; zararlı içerik, spam veya başka kişilerin özel bilgilerini göndermeyin. Oyun içeriğini izinsiz ticari dağıtım için kullanmayın. Yeni sürümler oyun dengesi, içerik ve teknik özellikleri değiştirebilir. Her cihazda kesintisiz çalışma taahhüdü verilmez; kullanıcıların yürürlükteki mevzuattan doğan hakları saklıdır.

## İletişim
Sorular için [Destek](/son-vagon/support) sayfasını veya **{{supportEmail}}** adresini kullanın. Yürürlük tarihi ve metin sürümü yayımlanmış sayfada gösterilir.`,
      contentEn: `## Scope
Son Vagon is an offline puzzle game provided by **{{developerName}}**. Contact **{{supportEmail}}**. These terms cover game use; see the [Privacy Policy](/en/son-vagon/privacy-policy) for data practices.

## Rules
Move passengers along an unobstructed path in their facing direction. Each carriage has three seats for one color. Unmatched passengers enter a five-place waiting area and may board automatically when a matching carriage arrives. Exceeding waiting capacity loses the journey; boarding everyone wins. Sleeping passengers first wake up; luggage occupies two waiting places; a VIP entering the waiting area loses the journey. Relevant level instructions apply.

Classic journeys have no timer. Time trials measure time. Daily journeys, weekly rankings and ghosts are offline device features, not live opponents or server leaderboards.

## Local profile and saves
There is no registration or password. Nickname, avatar, progress and race records remain on your device. Cloud sync or developer recovery of lost saves is not promised. Clearing device data may remove progress. Unfinished moves may not survive closing the app.

## Points, tickets, stars and avatars
These are game progress values, not money, crypto assets or rights to real-world prizes. Journey completion and achievement conditions may earn rewards. Avatars unlock through progress or game tickets; costs and conditions appear in the app. Selecting an avatar does not transfer copyright.

## Ads and purchases
The reviewed current version has no advertising or real-money in-app purchases. Adding them in a future version requires updated terms and privacy disclosures.

## Appropriate use and updates
Do not abuse the game, content or support channels, send malicious content/spam or disclose others' personal data. Do not commercially redistribute content without authorization. Updates may change balance, content and technical features. Uninterrupted operation on every device is not promised; statutory rights remain unaffected.

## Contact
Use [Support](/en/son-vagon/support) or **{{supportEmail}}**. The published page shows its effective date and version.`,
    },
  },
};
