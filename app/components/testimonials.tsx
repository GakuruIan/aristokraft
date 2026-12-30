import { Quote, Star } from "lucide";
import { projects } from "../projects/data";
import Icon from "./lucide-icon";
import { sectionHeading } from "./typography";
import TestimonialTrack from "./testimonial-track";

type Testimonial = {
  client: string;
  projectSlug: string;
  rating: 1 | 2 | 3 | 4 | 5;
  review: string;
};

// Replace these fictional entries with client-supplied reviews.
const reviews: Testimonial[] = [
  {
    client: "Wanjiku Mwangi",
    projectSlug: "ruiru-home",
    rating: 5,
    review: "We kept our parquet floor. The new stone wall makes the sitting room feel completely different, especially in the evening.",
  },
  {
    client: "Daniel Kiptoo",
    projectSlug: "nakuru-church",
    rating: 5,
    review: "Seeing the first section of the curved ceiling helped our church committee decide where the lights should go.",
  },
  {
    client: "Amina Hassan",
    projectSlug: "juja-home",
    rating: 4,
    review: "I needed more room for my sufurias. We changed two cupboards before they were fitted, and now everything has a place.",
  },
  {
    client: "Peter Otieno",
    projectSlug: "rumuruti-bank",
    rating: 5,
    review: "The glass partitions give our staff their own space while keeping the banking hall bright and open.",
  },
  {
    client: "Grace Wambui",
    projectSlug: "nanyuki-development",
    rating: 5,
    review: "I can’t get to Nanyuki every week. The site photos help me follow the work and ask questions as it happens.",
  },
];

export default function Testimonials() {
  const cards = reviews.map(entry => {
    const project = projects.find(item => item.slug === entry.projectSlug);
    if (!project) throw new Error(`Unknown testimonial project: ${entry.projectSlug}`);
    return { project, entry };
  });

  return (
    <section aria-labelledby="testimonials-heading" data-nosnippet
      className="mx-auto w-[92%] max-w-6xl py-20 text-primary lg:py-28">
      <h2 id="testimonials-heading" className={sectionHeading}>
        What our clients say
      </h2>
      <TestimonialTrack>
        {cards.map(({ project, entry }) => (
          <li key={project.slug + entry.client} className="flex w-[calc(100cqw+1.25rem)] shrink-0 pr-5 md:w-[calc((100cqw+1.25rem)/2)] lg:w-[calc((100cqw+1.25rem)/3)]">
            <figure className="flex w-full cursor-pointer flex-col rounded-2xl border border-[#cbe3f8] bg-[#f5f9fc] p-5 text-neutral-900 [li:nth-child(3n+2)_&]:bg-[#e3eff8]">
              <span className="mb-2 w-fit rotate-180 text-primary/45"><Icon icon={Quote} size={22} /></span>
              <blockquote className="mb-4 leading-6">{entry.review}</blockquote>
              <figcaption className="mt-auto">
                <span className="block font-semibold">{entry.client}</span>
                <span className="block text-sm text-neutral-600">{project.title}, {project.location}</span>
                <span role="img" aria-label={`${entry.rating} out of 5 stars`} className="mt-2 flex gap-0.5">
                  {[1, 2, 3, 4, 5].map(star => (
                    <span key={star} className={star <= entry.rating ? "text-amber-500 [&_svg]:fill-current" : "text-primary/30"}>
                      <Icon icon={Star} size={15} />
                    </span>
                  ))}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </TestimonialTrack>
    </section>
  );
}
