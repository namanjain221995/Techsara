import SectionHeading from "@/components/ui/SectionHeading";
import DeploymentExplorer from "./DeploymentExplorer";

export default function DeploymentSection() {
  return (
    <section className="surface-ink section" aria-labelledby="deployment-title">
      <div className="container">
        <SectionHeading
          id="deployment-title"
          eyebrow="Deployment architecture"
          title="The same system, wherever it has to run."
          lead="Where a model runs is decided by your data, your regulators and your network. We design for that first and choose the stack second."
        />
        <div className="reveal">
          <DeploymentExplorer />
        </div>
      </div>
    </section>
  );
}
