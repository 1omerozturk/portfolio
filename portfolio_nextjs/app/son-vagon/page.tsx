import ApplicationHub, { hubMetadata } from "../applications/ApplicationHub";
export const generateMetadata = () => hubMetadata("son-vagon");
export default function Page() { return <ApplicationHub applicationId="son-vagon" />; }
