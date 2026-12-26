import { termsOfService } from "./termsOfService";
import type { PageDocument } from "./types";

/** Prepared from the current local-only game implementation. Not published automatically. */
export const yurtPusulaDraft: PageDocument = {
  developerName: "ozturkdev",
  supportEmail: "ozturkdevv@gmail.com",
  testLink:"https://play.google.com/apps/testing/com.ozturkdev.yurtpusula",
  policyVersion: "1.0",
  effectiveDate: "",
  requestRetentionDays: 30,
  pages: {
    "terms-of-service": termsOfService,
    "privacy-policy": {
      title: "YurtPusula Gizlilik Politikası",
      titleEn: "YurtPusula Privacy Policy",
      content: `## Bu politika hakkında
YurtPusula, coğrafya ve genel kültür bilgi yarışmaları sunan bir mobil oyundur. Geliştirici: **{{developerName}}**. Gizlilik soruları için **{{supportEmail}}** adresinden veya destek sayfamızdan bize ulaşabilirsiniz.

Bu politika, YurtPusula'nın Android uygulaması ile bu uygulamaya ait web destek ve veri taleplerini açıklar. Reklam hizmetlerinin veri işlemesi ile cihazda kalan oyun verileri aşağıda ayrı belirtilmiştir.

## Cihazınızda saklanan oyun verileri
Kullanıcı adı ve parola doğrulama kaydı, seçili/sahip olunan avatarlar, oyun puanları, can bilgisi, can yenilenme zamanı ve quiz istatistikleri cihazınızdaki yerel veritabanında tutulur. Oturum özeti ve ilk kullanım tercihi güvenli cihaz depolamasında; ses, titreşim ve tema tercihleri de cihazda saklanır.

Bunlar oyunu çalıştırmak, yerel giriş sağlamak, ilerlemenizi göstermek ve tercihlerinizi hatırlamak için kullanılır. Mevcut sürüm oyun hesaplarını ve ilerlemeyi bir geliştirici sunucusuna eşitlemez; farklı cihazlar arasında hesap aktarımı veya bulut eşitlemesi sunmaz. Kayıtta e-posta veya telefon istenmez. Avatarlar oyunla gelen görsellerdir; avatar seçimi için kamera veya fotoğraf arşivinize erişilmez.

## Ödüllü reklamlar ve Google Mobile Ads
Ek can almak için isteğe bağlı ödüllü reklam gösterilebilir. Bunun için Google Mobile Ads ve Google'ın izin yönetimi araçları kullanılır.

Google'ın SDK açıklamasına göre reklam hizmeti IP adresini (yaklaşık konumu tahmin etmek için de kullanılabilir), uygulama/reklam etkileşimlerini, teşhis verilerini ve cihaz/hesap tanımlayıcılarını işleyebilir. Amaçlar reklam sunumu, ölçüm ve kötüye kullanımı önlemedir. Kapsam, SDK sürümüne ve izin/cihaz ayarlarına bağlıdır. Yerel hesabınızı silmek Google'ın kendi kayıtlarını otomatik silmez.

Gerekli bölgelerde reklam gizlilik mesajları gösterilir. Sunulduğunda **Oyun ayarları → Reklam gizlilik seçenekleri** yolundan tercihlerinizi inceleyebilirsiniz. Cihazınızın reklam kimliği kontrolleri de kullanılabilir.

Ayrıntılar: [Google reklam gizliliği](https://policies.google.com/technologies/ads), [Google Gizlilik Politikası](https://policies.google.com/privacy), [Mobile Ads veri açıklaması](https://developers.google.com/admob/android/privacy/play-data-disclosure).

## Destek ve web üzerinden gönderdiğiniz bilgiler
Destek veya veri silme yardımı istediğinizde e-posta adresiniz, konu, açıklama ve isteğe bağlı uygulama sürümünü alırız. Talep türü, tarihleri, işlem durumu, ilgili politika sürümü ve gerekli yönetici notları da tutulur. Form şifre, doğrulama kodu, telefon veya kimlik belgesi istemez; bunları açıklamaya yazmayın.

Bu bilgiler yalnız talebinizi değerlendirmek, size yanıt vermek ve ilgili işlemi takip etmek için kullanılır. Web formu kayıtları erişimi yöneticiyle sınırlı Google Cloud Firestore altyapısında tutulur. E-posta göndermeyi seçerseniz yazışma ayrıca e-posta hizmeti üzerinden işlenir. Bu web altyapısı, oyunun yerel hesaplarının bulutta saklandığı anlamına gelmez.

## Saklama ve silme
Yerel oyun hesabı ve ilerlemesi siz hesabı cihazdan silene kadar cihazda tutulur. Ortak ses/tema tercihleri hesap silme işleminden ayrı tutulur. İşletim sistemi yedekleme/geri yükleme davranışı cihazınıza bağlı olabilir; bütün cihaz yedeklerini uzaktan silemeyiz.

Web formu talepleri için belirlenen saklama süresi, gönderim tarihinden itibaren **{{requestRetentionDays}} gündür**. Bu sürenin sonunda kayıtların temizlenmesi planlanır. Daha erken silme talebi için destek adresimize yazabilirsiniz. Reklam sağlayıcısının verileri kendi politikaları ve kullanıcı kontrolleri kapsamında yönetilir; onlar için aynı saklama süresini taahhüt etmiyoruz.

Yerel hesabı silme adımları ve geliştiriciye gönderilmiş bilgilerle ilgili talep yolu, [hesap ve veri silme sayfamızda](/yurtpusula/delete-account) bulunur.

## Güvenlik ve kontrol
Web taleplerinin iletimi için HTTPS kullanılır ve talep yönetimi yetkili admin oturumuyla sınırlandırılır. Cihazınızın ekran kilidini ve işletim sistemini güncel tutmanız önemlidir. Hiçbir sistem için mutlak güvenlik taahhüdü verilemez.

## Genç kullanıcılar
Oyunun hedef kitlesi 13 yaş ve üzeridir. Bu ifade tek başına yaş doğrulaması değildir. Kullanıcıların destek formuna gereksiz kişisel bilgi yazmaması gerekir. Bir çocukla ilgili kişisel verinin yanlışlıkla gönderildiğini düşünüyorsanız bize ulaşabilirsiniz.

## Değişiklikler ve iletişim
Veri uygulamaları değiştiğinde bu politika güncellenir; yürürlük tarihi ve sürümü sayfanın üstünde gösterilir. Gizlilik soruları ve veri talepleri için **{{supportEmail}}** adresini kullanabilirsiniz.`,
      contentEn: `## About this policy
YurtPusula is a geography and general knowledge quiz game developed by **{{developerName}}**. Contact **{{supportEmail}}** or our support page for privacy questions.

This policy covers the Android game and the web support/data requests associated with it. Local gameplay information and advertising services are described separately.

## Gameplay data on your device
The local database stores your username, password verification record, selected/owned avatars, game points, lives, life refresh time and quiz statistics. The session summary and onboarding preference use secure device storage. Sound, vibration and theme preferences also stay on the device.

This information enables local sign-in, gameplay, progress and preferences. The current game does not sync accounts or progress to a developer server or between devices. Registration does not ask for email or phone details. Avatars are bundled assets; choosing one does not access your camera or photo library.

## Rewarded ads and Google Mobile Ads
Optional rewarded ads can provide extra lives. The game uses Google Mobile Ads and Google's consent tools.

Google's SDK disclosure describes processing of IP addresses (also for approximate location), app/ad interactions, diagnostics and device/account identifiers for advertising, measurement and fraud prevention. The scope depends on SDK version, consent and device settings. Deleting a local game account does not automatically delete Google's records.

Privacy messages appear where required. When available, use **Game settings → Ad privacy options** to review choices. You can also use your device's advertising ID controls.

See [Google advertising privacy](https://policies.google.com/technologies/ads), [Google Privacy Policy](https://policies.google.com/privacy) and [Mobile Ads data disclosure](https://developers.google.com/admob/android/privacy/play-data-disclosure).

## Support and information you submit online
A web request contains your email, subject, description and optional app version. We also store its type, timestamps, processing status, policy version and necessary private admin notes. The form does not ask for passwords, verification codes, phone numbers or identity documents; do not include them in your message.

This information is used to handle and respond to your request. Web form records are stored using Google Cloud Firestore with access restricted to administrators. If you contact us by email, the correspondence is also processed by the email service. This website infrastructure is separate from the game's local accounts.

## Retention and deletion
Local accounts and progress remain on the device until you delete the account there. Shared sound/theme preferences are separate. Operating system backups and restore behavior may depend on your device; we cannot remotely delete all device backups.

The retention period for web form requests is **{{requestRetentionDays}} days from submission**, after which record cleanup is scheduled. Contact support to request earlier deletion. Advertising provider records follow that provider's policies and controls, not this web request retention period.

For local account instructions and requests concerning information sent to the developer, see [account and data deletion](/en/yurtpusula/delete-account).

## Security and control
Web requests use HTTPS and administration requires an authorized admin session. Keep your device lock and operating system up to date. No system can guarantee absolute security.

## Young users
The game targets ages 13 and above. This statement is not an age verification mechanism. Avoid unnecessary personal details in support messages. Contact us if you believe information concerning a child was submitted by mistake.

## Changes and contact
We update this policy when data practices change. The effective date and version appear above. Send privacy questions and data requests to **{{supportEmail}}**.`,
    },
    "delete-account": {
      title: "YurtPusula Hesap ve Veri Silme",
      titleEn: "YurtPusula Account and Data Deletion",
      content: `## Hesabınız nerede saklanır?
YurtPusula'nın mevcut hesapları yalnızca kullandığınız cihazda saklanır. Geliştirici **{{developerName}}**, bu yerel hesabı bir web talebi üzerinden uzaktan silemez. Aşağıdaki adımları kullanabilir veya yardım isteyebilirsiniz.

## Cihazdaki hesabı silme adımları
1. YurtPusula'yı açın ve silmek istediğiniz yerel hesaba giriş yapın.
2. **Profil** bölümünden **Oyun ayarları** ekranını açın.
3. **Hesabı sil** seçeneğine dokunun.
4. Silme açıklamasını inceleyip işlemi onaylayın.

Onaylandığında bu hesaba ait yerel kullanıcı kaydı, parola doğrulama kaydı, puanlar, canlar, avatar sahipliği ve quiz istatistikleri silinir; aktif oturum ve ilk kullanım tercihi temizlenir. Silinen ilerleme oyun tarafından geri getirilemez. Aynı cihazdaki diğer kullanıcılar bu işlemle silinmez.

## Bu işlem neleri silmez?
- Ortak ses, titreşim ve tema ayarlarını.
- Google reklam hizmetinin kendi kayıtlarını veya izin tercihlerini.
- Daha önce web formu/e-posta ile gönderdiğiniz destek yazışmalarını.
- İşletim sistemi veya cihaz yedeklerini.

Reklam tercihleri için oyun içindeki **Reklam gizlilik seçenekleri** (sunulduğunda), cihaz reklam kontrolleri ve Google'ın [gizlilik araçları](https://policies.google.com/privacy) kullanılabilir.

## Oyuna erişemiyorsanız veya başka bir silme talebiniz varsa
Aşağıdaki formdan ya da **{{supportEmail}}** adresinden yardım isteyebilirsiniz. Bu yolu kullanmak için oyunu yeniden yüklemeniz gerekmez. Ancak yerel cihaz verilerine erişimimiz olmadığından, web başvurusu yerel hesabı otomatik silemez veya kayıp ilerlemeyi geri getiremez.

Geliştiriciye daha önce gönderdiğiniz destek/veri kayıtlarının silinmesini istiyorsanız, ilgili yazışmanın e-posta adresini ve konusunu belirtin. Yanlış kişiye ait veri üzerinde işlem yapmamak için gerekli olduğunda ilgili e-posta adresi üzerinden doğrulama istenebilir. Şifrenizi veya doğrulama kodunuzu göndermeyin.

Web formu talepleri gönderimden itibaren **{{requestRetentionDays}} gün** saklanmak üzere kaydedilir. Talebinizin alınması, silmenin tamamlandığı anlamına gelmez. İnceleme ve gerekiyorsa doğrulama sonrası size yanıt verilir.`,
      contentEn: `## Where is your account stored?
YurtPusula accounts currently exist only on your device. Developer **{{developerName}}** cannot remotely erase this local account through a website request. Follow the instructions below or ask for help.

## Delete a local game account
1. Open YurtPusula and sign in to the local account you want to delete.
2. Open **Game settings** from **Profile**.
3. Select **Delete account**.
4. Read and confirm the deletion message.

This removes that account's local user/password verification record, points, lives, avatar ownership and quiz statistics, and clears its active session and onboarding preference. The game cannot recover deleted progress. Other local accounts are not deleted.

## What is not removed?
- Shared sound, vibration and theme settings.
- Advertising provider records or consent preferences.
- Earlier website/email support correspondence.
- Operating system or device backups.

Use **Ad privacy options** in the game when available, your device's ad controls and [Google's privacy tools](https://policies.google.com/privacy) for advertising choices.

## If you cannot access the game or have another deletion request
Use the form below or email **{{supportEmail}}** without reinstalling the game. We cannot access local device data, so a web request cannot automatically erase it or recover lost progress.

To request deletion of information previously sent to the developer, identify the relevant correspondence email and subject. We may verify through the relevant email address before acting. Do not send passwords or verification codes.

Web form records have a retention period of **{{requestRetentionDays}} days from submission**. Receipt of a request is not confirmation of deletion. We respond after review and any necessary verification.`,
    },
    support: {
      title: "YurtPusula Destek",
      titleEn: "YurtPusula Support",
      content: `## Nasıl yardımcı olabiliriz?
YurtPusula ile ilgili hata, quiz içeriği, reklam ödülü veya gizlilik sorularınız için aşağıdaki formdan **{{developerName}}** ekibine ulaşabilir ya da **{{supportEmail}}** adresine yazabilirsiniz.

Sorunu hangi ekranda gördüğünüzü, tekrar etme adımlarını ve biliyorsanız uygulama sürümünü belirtmeniz yeterli. Şifre, doğrulama kodu, kimlik belgesi veya başka kişilerin bilgilerini göndermeyin.

## Göndermeden önce
- **İnternet ve reklamlar:** Oyun ilerlemeniz cihazda tutulur. Ödüllü reklamların yüklenmesi internet, reklam uygunluğu ve gizlilik tercihlerine bağlıdır; her zaman reklam bulunacağı garanti edilmez.
- **Cihaz değiştirme:** Mevcut sürüm bulut eşitlemesi sunmaz. Başka cihazdaki aynı kullanıcı adı, ilerlemenizi otomatik getirmez.
- **Hesap silme:** [Hesap ve veri silme sayfasındaki](/yurtpusula/delete-account) adımları izleyin. Destek ekibi yerel cihaz hesabına uzaktan erişemez.
- **Gizlilik:** [Gizlilik politikası](/yurtpusula/privacy-policy), yerel oyun verileri ile reklam ve web talebi verilerini ayrı açıklar.

## Talebiniz nasıl işlenir?
Form yalnız e-posta, konu, açıklama ve isteğe bağlı uygulama sürümü ister. Talep ve işlem bilgileri yetkili yöneticinin erişebildiği destek kuyruğuna kaydedilir. Başarı mesajı, talebin alındığını belirtir; otomatik e-posta veya anında çözüm garantisi değildir.

Web talepleri gönderimden itibaren **{{requestRetentionDays}} gün** saklanmak üzere kaydedilir. Daha erken silme ve gizlilik talepleri için destek e-postamıza yazabilirsiniz.`,
      contentEn: `## How can we help?
Contact **{{developerName}}** using the form below or **{{supportEmail}}** about bugs, quiz content, ad rewards or privacy questions.

Tell us which screen was affected, how to reproduce the issue and your app version if known. Do not send passwords, verification codes, identity documents or other people's information.

## Before sending
- **Connectivity and ads:** Progress stays on your device. Rewarded ads depend on connectivity, availability and privacy choices; an ad is not always available.
- **Changing devices:** The current game does not provide cloud sync. Using the same username on another device does not restore progress.
- **Account deletion:** Follow [account and data deletion](/en/yurtpusula/delete-account). Support cannot remotely access a local game account.
- **Privacy:** Our [privacy policy](/en/yurtpusula/privacy-policy) distinguishes local game data, advertising and web requests.

## What happens to a request?
The form asks only for email, subject, description and optional app version. The request and its processing information enter a restricted admin queue. A success message means it was received; it does not promise an automatic email or immediate resolution.

Web form records have a retention period of **{{requestRetentionDays}} days from submission**. Contact support for earlier deletion or privacy questions.`,
    },
  },
};
