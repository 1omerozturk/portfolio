import Link from "next/link";
import { FiCompass, FiShield, FiHelpCircle, FiUserMinus, FiArrowUpRight, FiFileText } from "react-icons/fi";
import { getLocale } from "../i18n/server";
import { localizedPath } from "../i18n/config";
import { createLocalizedPageMetadata } from "../i18n/metadata";

export async function generateMetadata() {
  const en = (await getLocale()) === "en";
  return createLocalizedPageMetadata(en ? "YurtPusula · Help & privacy" : "YurtPusula · Destek ve gizlilik", en ? "YurtPusula privacy, local account deletion assistance and support." : "YurtPusula gizlilik politikası, yerel hesap silme yardımı ve destek bağlantıları.", "/yurtpusula");
}
export default async function YurtPusulaHome() {
  const locale = await getLocale(); const en = locale === "en";
  const pages = [
    { path: "terms-of-service", title: en ? "Terms of service" : "Hizmet şartları", description: en ? "Read the game rules and conditions for accounts, points, lives, ads and avatars." : "Oyun kuralları, yerel hesaplar, puanlar, canlar, reklamlar ve avatarların kullanım koşullarını incele.", icon: FiFileText },
    { path: "privacy-policy", title: en ? "Privacy policy" : "Gizlilik politikası", description: en ? "Understand local game data, advertising and support requests." : "Yerel oyun verileri, reklamlar ve destek talepleri hakkında bilgi al.", icon: FiShield },
    { path: "delete-account", title: en ? "Account & data deletion" : "Hesap ve veri silme", description: en ? "Find local deletion steps or ask for help with your data." : "Cihazındaki hesabı silme adımlarını öğren veya veri talebi ilet.", icon: FiUserMinus },
    { path: "support", title: en ? "Support" : "Destek", description: en ? "Report a problem, ask about quiz content or contact the developer." : "Bir sorunu bildir, quiz içeriği hakkında soru sor veya geliştiriciye ulaş.", icon: FiHelpCircle },
  ];
  return <main className="surface-page application-page"><div className="application-container"><header className="application-hero"><span className="application-brand"><FiCompass aria-hidden="true" /> YurtPusula</span><p className="application-eyebrow">{en ? "Explore. Learn. Compete." : "Keşfet. Öğren. Yarış."}</p><h1>{en ? "Your questions, in the right place." : "Soruların için doğru yerdesin."}</h1><p>{en ? "Help and privacy information for your geography and general knowledge quiz journey." : "Coğrafya ve genel kültür yolculuğun için destek ve gizlilik bilgileri."}</p></header><div className="application-hub">{pages.map(({ path, title, description, icon: Icon }) => <Link href={localizedPath(`/yurtpusula/${path}`, locale)} key={path} className="surface-card application-hub__card"><Icon aria-hidden="true" className="application-hub__icon" /><h2>{title}</h2><p>{description}</p><span>{en ? "View page" : "Sayfayı aç"}<FiArrowUpRight aria-hidden="true" /></span></Link>)}</div></div></main>;
}
