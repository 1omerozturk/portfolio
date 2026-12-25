import ApplicationDocumentPage, { applicationMetadata } from "../../applications/ApplicationDocumentPage";
type Props = { params: Promise<{ page: string }> };
export async function generateMetadata({ params }: Props) { return applicationMetadata({ applicationId: "son-vagon", pageKey: (await params).page }); }
export default async function Page({ params }: Props) { return <ApplicationDocumentPage applicationId="son-vagon" pageKey={(await params).page} />; }
