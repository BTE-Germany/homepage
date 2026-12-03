import type { MDXComponents } from "mdx/types";
import { Callout } from "@/components/guides/mdx/Callout";
import { Row } from "@/components/guides/mdx/Row";
import { Col } from "@/components/guides/mdx/Col";
import { GuideImageCard } from "@/components/guides/GuideImageCard";
import SmartLink from "@/components/common/SmartLink";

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
        <SmartLink href={href ?? "#"} className="link">
            {children}
        </SmartLink>
    ),
    iframe: (props) => (
        <div className="frame my-2 aspect-video w-full max-w-2xl bg-kohle">
            <iframe {...props} width={undefined} height={undefined} className="size-full" loading="lazy" />
        </div>
    ),
};
