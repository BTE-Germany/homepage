import type { MDXComponents } from "mdx/types";
import { Callout } from "@/components/guides/mdx/Callout";
import { Row } from "@/components/guides/mdx/Row";
import { Col } from "@/components/guides/mdx/Col";
import { GuideImageCard } from "@/components/guides/GuideImageCard";
import TransitionLink from "@/components/common/TransitionLink";

// Component map passed to the MDX compiler when rendering guide steps.
export const guideMdxComponents: MDXComponents = {
    Callout,
    Row,
    Col,
    // Non-text content is always centered within its column.
    ImageCard: (props) => (
        <div className="flex justify-center">
            <GuideImageCard {...props} />
        </div>
    ),
    a: ({ href, children }) => (
        <TransitionLink route={href ?? "#"} className="text-primary underline hover:text-primary-foreground">
            {children}
        </TransitionLink>
    ),
};
