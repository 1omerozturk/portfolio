# Son Vagon — Site sayfaları ve proje bağlantısı

## İncelenen kaynaklar

- Unity projesi: `E:\UnityProjects\SonVagon` (kaynaklara yazılmadı).
- Kullanıcının paylaştığı geliştirme konuşması okundu; ilk tasarımdaki çevrimiçi planlar yerine güncel kaynak davranışı esas alındı.
- `Packages/manifest.json`: reklam, analiz, hesap veya satın alma paketi yok.
- `ProjectSettings/UnityConnectSettings.asset`: Unity çevrimiçi servis/analiz anahtarları kapalı.
- `Runtime/SaveManager.cs`: PlayerPrefs içinde `sv.profile.v1`, `sv.races.v1`, `sv.completed`; profil, avatar, ödül/yarış kayıtları yerel.
- `Resources/PrivacyTR.txt`: mevcut oyuniçi veri açıklaması; `Runtime/PrivacyPage.cs` oyuniçi gizlilik ekranı.
- README ve `Core/Game.cs` / profil-kampanya yapısı: üç kişilik tek renk vagon, beş kişilik bekleme, özel yolcular, 12 hat / 60 sefer, yerel yarışlar. Günün seferi ve haftalık sıralama sunucu hizmeti değildir.

## Eklenenler

- `/son-vagon` yardım merkezi.
- `/son-vagon/privacy-policy`, `/son-vagon/terms-of-service`, `/son-vagon/delete-account`, `/son-vagon/support`; Türkçe/İngilizce içerik.
- Son Vagon metinlerinde reklam ve sunucu hesabı varmış gibi açıklama kullanılmadı. Yerel veri silme cihaz ayarlarından yapılır; web formu cihaz verilerini uzaktan silmez.
- `app/applications/registry.ts`: iki oyun için ad, başlangıç metni ve proje eşleştirme kaynağı.
- Ortak public sayfa/hub, admin editörü ve oyun kimliğine göre ayrı `appPages` / `appRequests` kayıtları.
- Admin → Son Vagon: taslak/yayın yönetimi. Admin → Uygulama talepleri: oyun seçimi.
- YurtPusula yardım merkezi ve dört sayfasında doğrulanmış `/projects/vl7XoKnZ9M0EqLS0pTEL` bağlantısı.
- Son Vagon proje kaydı kullanıcı tarafından henüz eklenmediği için sahte proje ID'si üretilmedi. Public projelerde başlığı Son Vagon olan kayıt görünür olduğunda gerçek ID ile bağlantı otomatik oluşur.
- Admin → Proje ekle → **Son Vagon taslağını doldur**: kaynaklardan hazırlanmış TR/EN açıklama, Unity/C# teknolojileri ve üç gerçek ekran görüntüsü.
- Ekran görüntüleri kaynaktaki `Builds/GooglePlay/tr-TR/phoneScreenshots` içinden, düzenlenmeden `public/games/son-vagon` altına kopyalandı. Yeni oyun görseli/ses üretilmedi.
- Son Vagon sayfalarında da dekoratif nokta ağı/analitik yeni açılışta devre dışı; mevcut tasarım renkleri kullanılıyor.

## Tamamlanma için kalan yayın adımları

1. UI ile backend değişikliklerini birlikte dağıtın. Yeni bağımlılık yok.
2. Admin → Proje ekle → Son Vagon taslağını doldur. Açıklama ve görselleri inceleyin, **Projeyi vitrinde göster** seçeneğini açıp kaydedin. Bu çalışma gerçek Firestore proje kaydı oluşturmadı.
3. Proje kaydı görünür olduktan sonra Son Vagon yardım merkezindeki Projeyi incele bağlantısı en fazla 60 saniyelik önbellek sonrasında gerçek detay sayfasına bağlanır.
4. Admin → Son Vagon altında iletişim bilgileri, yürürlük tarihi ve web talebi saklama süresini inceleyip yayımlayın. Başlangıç 30 gün, mevcut portfolio iletişim bilgileri; oyun yaş grubu hakkında kaynakta bulunmayan bir iddia eklenmedi.
5. `appRequests` için önceden kurulu expiresAt TTL varsa iki oyunun yeni taleplerini de kapsar. Bu çalışma TTL ayarını değiştirmedi.
6. Canlı URL'leri, iki oyunun ayrı taleplerini ve proje detay bağlantılarını oturumlu admin ile doğrulayın.

Derleme/TS/ESLint ve 36 bellek içi backend kontrolü başarılı. Gerçek veritabanı kaydı/yayımı ve hosting dağıtımı yapılmadı. Son Vagon kaydı henüz bulunmadığı için proje detayına yönlendirme tam olarak doğrulanmış kabul edilmiyor.

## Son kontroller

- Üretim derlemesi ve TypeScript: başarılı, 48 sayfa üretimi tamamlandı.
- Değişen frontend dosyalarında hedefli ESLint: başarılı.
- Backend üç modülünde node --check: başarılı.
- Bellek içi 36 kontrol: başarılı; Son Vagon yayımının YurtPusula'yı değiştirmediği ve talep listelerinin oyun bazında ayrıldığı kontrol edildi.
- Üretim sunucusundan Türkçe/İngilizce toplam20 public adres HTTP200: iki yardım merkezi ve dört bilgi sayfası. YurtPusula'nın gerçek proje detay bağlantısı mevcut; Son Vagon proje kaydı beklendiği için henüz detay bağlantısı yok.
- Gerçek oturumlu admin kaydet/yayımla akışı ve canlı dağıtım bu turda yapılmadı. Yeni proje kaydı için hazırlanan taslak yalnız kullanıcı formu doldurduğunda yüklenir; otomatik kaydedilmez.

HTTP kontrolünün sınırı: yerel üretim sunucusu API'ye bağlanamadığında mevcut taslak önizleme yolunu kullandı. Dolayısıyla 20 adet HTTP200 sonucu, sayfa rotalarını/içeriklerini ve YurtPusula bağlantısını doğrular; gerçek yayımlanmış Firestore belgesinin görüntülendiğini veya başarılı form gönderimini kanıtlamaz. Bu ayrım canlı entegrasyon kontrolünde korunmalıdır.
