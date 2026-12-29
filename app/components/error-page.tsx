import ActionLink from "./action-link";

type ErrorPageProps = {
  label: string;
  className?: string;
  illustrationFirst?: boolean;
  primaryAction?: React.ReactNode;
  illustration: React.ReactNode;
  heading: React.ReactNode;
  children: React.ReactNode;
};

export default function ErrorPage({ label, heading, illustration, illustrationFirst, primaryAction, children, className = "" }: ErrorPageProps) {
  return (
    <main id="page-error" className={`flex flex-1 bg-white text-primary ${className}`}>
      <div className={`mx-auto grid w-[92%] max-w-6xl items-center gap-x-4 gap-y-2 text-center sm:pt-4 sm:text-left ${
        illustrationFirst ? "sm:grid-cols-[41fr_59fr]" : "pt-12 sm:grid-cols-[59fr_41fr]"
      }`}>
        {illustrationFirst && illustration}
        <div role="alert" className="sm:py-12 sm:pl-[4%]">
          <p aria-hidden="true" className="font-heading text-[clamp(5rem,13vw,10.5rem)] leading-none font-medium tracking-[-0.07em]">
            {label}
          </p>
          <h1 className="mt-5 text-3xl leading-tight font-normal tracking-tight sm:text-[clamp(2rem,3.6vw,3.5rem)]">
            {heading}
          </h1>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-4 lg:gap-x-6 gap-y-3 sm:justify-start">
            {primaryAction ?? <ActionLink href="/">Back to homepage</ActionLink>}
            {children}
          </div>
        </div>
        {!illustrationFirst && illustration}
      </div>
    </main>
  );
}
