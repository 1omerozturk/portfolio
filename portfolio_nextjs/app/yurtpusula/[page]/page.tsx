import ApplicationDocumentPage, { applicationMetadata } from "../../applications/ApplicationDocumentPage";
type Props = { params: Promise<{ page: string }> };
export async function generateMetadata({ params }: Props) { return applicationMetadata({ applicationId: "yurtpusula", pageKey: (await params).page }); }
export default async function Page({ params }: Props) { return <ApplicationDocumentPage applicationId="yurtpusula" pageKey={(await params).page} />; }
