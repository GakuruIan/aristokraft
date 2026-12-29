import Image from "next/image";
import ActionLink from "./components/action-link";
import ErrorPage from "./components/error-page";

export const metadata = { title: "Page not found | AristoKraft" };

export default function NotFound() {
  return (
    <ErrorPage
      className="py-12"
      label="404"
      heading={<>Page <strong className="font-bold">not found.</strong></>}
      illustration={
        <Image
          src="/404.webp"
          width={626}
          height={537}
          alt=""
          unoptimized
          loading="eager"
          className="mx-auto h-auto w-[min(100%,25rem)] sm:w-full sm:-translate-x-[7%] sm:scale-115"
        />
      }
    >
      <ActionLink href="/projects" variant="outline">View projects</ActionLink>
    </ErrorPage>
  );
}
