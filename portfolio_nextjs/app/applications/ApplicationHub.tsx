import Link from "next/link";
import { applications, type ApplicationId } from "./registry";
import GameProjectLink from "./GameProjectLink";
import {
  FiCompass,
  FiShield,
  FiHelpCircle,
  FiUserMinus,
  FiArrowUpRight,
  FiFileText,
  FiArrowRightCircle,
  FiHeart,
  FiLink,
} from "react-icons/fi";
import { getLocale } from "../i18n/server";
import { localizedPath } from "../i18n/config";
import { createLocalizedPageMetadata } from "../i18n/metadata";

export async function hubMetadata(applicationId: ApplicationId) {
  const en = (await getLocale()) === "en";
  const application = applications[applicationId];
  return createLocalizedPageMetadata(
    `${application.name} · ${en ? "Help & privacy" : "Destek ve gizlilik"}`,
    en
      ? `${application.name} privacy, terms and support.`
      : `${application.name} gizlilik, hizmet şartları ve destek bilgileri.`,
    `/${applicationId}`,
  );
}
export default async function ApplicationHub({
  applicationId,
}: {
  applicationId: ApplicationId;
}) {
  const locale = await getLocale();
  const en = locale === "en";
  const application = applications[applicationId];
  const pages = [
    {
      path: "terms-of-service",
      title: en ? "Terms of service" : "Hizmet şartları",
      description: en
        ? "Read the game rules and conditions for accounts, points, lives, ads and avatars."
        : "Oyun kuralları, yerel hesaplar, puanlar, canlar, reklamlar ve avatarların kullanım koşullarını incele.",
      icon: FiFileText,
    },
    {
      path: "privacy-policy",
      title: en ? "Privacy policy" : "Gizlilik politikası",
      description: en
        ? "Understand local game data, advertising and support requests."
        : "Yerel oyun verileri, reklamlar ve destek talepleri hakkında bilgi al.",
      icon: FiShield,
    },
    {
      path: "delete-account",
      title: en ? "Account & data deletion" : "Hesap ve veri silme",
      description: en
        ? "Find local deletion steps or ask for help with your data."
        : "Cihazındaki hesabı silme adımlarını öğren veya veri talebi ilet.",
      icon: FiUserMinus,
    },
    {
      path: "support",
      title: en ? "Support" : "Destek",
      description: en
        ? "Report a problem, ask about quiz content or contact the developer."
        : "Bir sorunu bildir, quiz içeriği hakkında soru sor veya geliştiriciye ulaş.",
      icon: FiHelpCircle,
    },
  ];
  return (
    <main className="surface-page application-page">
      <div className="application-container">
        <header className="application-hero">
          <span className="application-brand">
            <FiCompass aria-hidden="true" /> {application.name}
          </span>
          <p className="application-eyebrow">
            {applicationId === "son-vagon"
              ? en
                ? "Every passenger has a place."
                : "Her yolcunun bir yeri var."
              : en
                ? "Explore. Learn. Compete."
                : "Keşfet. Öğren. Yarış."}
          </p>
          <h1>
            {en
              ? "Your questions, in the right place."
              : "Soruların için doğru yerdesin."}
          </h1>

         
            {applicationId==="yurtpusula"
            && 
            (<Link
              href={localizedPath(`${application.testLink}`, locale)}
              key={application.testLink}
              className="surface-card application-hub__card"
            >
             
              <h2 className="flex items-center gap-3">
                {en
                ? "Test Link"
                : "Test Bağlantısı"}
                <FiLink className="text-lime-500"/>
              </h2>
              <p>
                 {en
                ? "Hi! I’m looking for testers for YurtPusula, my geography quiz game for Android. Google requires at least 12 testers to stay opted in for 14 days."
                :"Merhaba! Android için geliştirdiğim coğrafya bilgi yarışması oyunu YurtPusula için test kullanıcıları arıyorum. Yapmanız gereken gruba katılmak, testçi olmak ve uygulamayı indirip 14 gün süreyle en az günde bir kez giriş yapmak. "
                 }
              </p>
              <div className="flex justify-center items-center gap-2">

                Desteğiniz için teşekkürler. 
                <FiHeart className="fill-red-500"/>
              </div>
              <span className="flex justify-end">
                <FiArrowRightCircle className="size-6" aria-hidden="true" />
              </span>
            </Link>)
}
          <p>
            {en
              ? "Game information, support and privacy in one place."
              : "Oyun bilgileri, destek ve gizlilik bağlantıları bir arada."}
          </p>
        </header>
        <GameProjectLink applicationId={applicationId} locale={locale} />
        <div className="application-hub">
          {pages.map(({ path, title, description, icon: Icon }) => (
            <Link
              href={localizedPath(`/${applicationId}/${path}`, locale)}
              key={path}
              className="surface-card application-hub__card"
            >
              <Icon aria-hidden="true" className="application-hub__icon" />
              <h2>{title}</h2>
              <p>{description}</p>
              <span>
                {en ? "View page" : "Sayfayı aç"}
                <FiArrowUpRight aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
