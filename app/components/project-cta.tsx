import ActionLink from "./action-link";

export default function ProjectCta() {
  return (
    <section aria-labelledby="start-project-heading" className="bg-secondary text-primary">
      <div className="mx-auto flex w-[92%] max-w-6xl flex-col items-start gap-7 py-8 sm:py-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:py-12">
        <div>
          <h2 id="start-project-heading" className="text-2xl font-medium tracking-tight text-balance sm:text-3xl">Ready to Start Your Next Project?</h2>
          <p className="mt-4 max-w-2xl leading-7">
            Let’s discuss your construction requirements and explore how Footprint Aristokraft Holdings Ltd can help bring your project to life.
          </p>
        </div>
        <ActionLink href="/contact" variant="white">Get in Touch</ActionLink>
      </div>
    </section>
  );
}
