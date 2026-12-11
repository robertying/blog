import * as prod from "react/jsx-runtime";
import { unified } from "unified";
import markdown from "remark-parse";
import breaks from "remark-breaks";
import remark2rehype from "remark-rehype";
import slug from "rehype-slug";
import highlight from "rehype-highlight";
import { common } from "lowlight";
import groovy from "highlight.js/lib/languages/groovy";
import react, { Components } from "rehype-react";
import Image from "next/image";
import Link from "next/link";
import isAbsoluteUrl from "is-absolute-url";
import imageSize from "lib/rehype-image-size";

const production = { Fragment: prod.Fragment, jsx: prod.jsx, jsxs: prod.jsxs };

const components = {
  // Post images fill the content column (max-w-2xl): let the browser pick a width from that.
  img: (props) => (
    <Image
      {...props}
      alt={props.alt!}
      sizes="(min-width: 42rem) 42rem, 100vw"
    />
  ),
  a: (props) =>
    props.href && isAbsoluteUrl(props.href) ? (
      <Link {...props} target="_blank" rel="noopener noreferrer" />
    ) : (
      <Link {...props} />
    ),
} as Components;

export const getReactElementFromMarkdown = async (md: string) => {
  const file = await unified()
    .use(markdown)
    .use(breaks)
    .use(remark2rehype, { allowDangerousHtml: false })
    .use(slug)
    .use(imageSize, { dir: "public" })
    .use(highlight, { detect: true, languages: { ...common, groovy } })
    .use(react, {
      ...production,
      components,
    })
    .process(md);

  return file.result;
};
