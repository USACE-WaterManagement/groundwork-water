import { UsaceBox, Text, H4, Link } from "@usace/groundwork";
import { Code } from "../../components/code";
import CopyButton from "../../../components/CopyButton";
import DocsPage from "../_docs-wrapper";

const BASE_URL = import.meta.env.BASE_URL;

export default function Docs() {
  return (
    <DocsPage
      prevUrl={"/docs/quick-start"}
      nextUrl="/docs/react-query"
      middleText="Add Components"
      prevText="Return to Quick Start"
      nextText="Go to React Query Page"
    >
      <UsaceBox title="Add Components">
        <H4>Project Setup</H4>
        <div className="gw:mt-3 gw:mb-3">
          <Text>
            Similar to{" "}
            <a className="gw:underline" href="https://usace.github.io/groundwork">
              Groundwork
            </a>
            , <b>Groundwork-Water </b>
            is a set of React <b>DATA</b> components that are designed to be used by
            USACE Developers building internal and externally facing web pages and web
            apps. If you are just getting started with Groundwork for the first time we
            suggest you start with the{" "}
            <a className="gw:underline" href="https://usace.github.io/groundwork">
              Groundwork
            </a>{" "}
            documentation. If you are ready to start creating data components for your
            site you are in the right place! See the{" "}
            <a
              className="gw:underline"
              href="https://vitejs.dev/guide/"
              target="_blank"
              rel="noreferrer"
            >
              Vite documentation
            </a>{" "}
            for more details on getting started or visit the{" "}
            <Link className="gw:underline" href={`${BASE_URL}#/docs/quick-start`}>
              quick start guide
            </Link>{" "}
            for a step by step guide for getting set up using Vite with Groundwork.
          </Text>
          <Text className="gw:mt-3">
            Set up a new project with Vite using the following command:
          </Text>
          <div className="gw:mt-3">
            <Code className="gw:block gw:p-1 gw:px-2" language="bash">
              {`npm create vite@latest <app-name> --template react`}
            </Code>
          </div>
        </div>

        <H4>Installation</H4>
        <Code className="gw:block gw:p-1 gw:px-2" language="bash">
          {`npm install @usace-watermanagement/groundwork-water`}
        </Code>
        <H4>Import Components and Styles</H4>
        <Code className="gw:block gw:p-1 gw:px-2" language="jsx">
          {`import { CWMSPlot } from "@usace-watermanagement/groundwork-water"`}
        </Code>
        <Code className="gw:block gw:p-1 gw:px-2" language="jsx">
          {`import "@usace-watermanagement/groundwork-water/style.css";`}
        </Code>
        <Text>
          Make sure to import style.css from Groundwork-Water into your top-level
          component (i.e. App.jsx), then go build stuff with the components!
        </Text>
        <Text>
          Please note that Groundwork-Water v6.x is on Tailwind v4.x. This is a breaking
          change from Tailwind v3.x and will require some updates to use components.
        </Text>
        <br />
        <Text>
          This single import loads Groundwork Water styles and the styles from your
          installed Groundwork version. A separate Groundwork stylesheet import is not
          needed. Groundwork styles alone do not include Groundwork Water styles.
        </Text>
        <Text>
          The existing /dist/style.css import also works. Import your application
          overrides afterward. Use a bundler such as Vite to resolve the stylesheet
          imports, and keep Groundwork within Groundwork Water's supported peer
          dependency range.
        </Text>
        <Text>
          This requires Groundwork 5.0.1 or newer within GWW version 6. Applications
          using Groundwork 3 or 4 must upgrade first, or remain on Groundwork Water 5.x.
          Direct browser or CDN stylesheet links require a bundled CSS file.
        </Text>
      </UsaceBox>
    </DocsPage>
  );
}
