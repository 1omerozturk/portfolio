import ApplicationHub, { hubMetadata } from "../applications/ApplicationHub";
export const generateMetadata = () => hubMetadata("yurtpusula");
export default function Page() { return <ApplicationHub applicationId="yurtpusula" />; }
