export default function vuepressAutoDescriptionPlugin(maxLength = 150) {
  return {
    name: "vuepress-auto-description",

    extendsPage(page) {
      if (page.frontmatter?.description) {
        return;
      }

      const html = page.contentRendered;
      if (!html) {
        return;
      }

      const paragraphs = [...html.matchAll(/<p[^>]*>(.*?)<\/p>/gis)]
        .map((m) =>
          m[1]
            .replace(/<[^>]+>/g, "")
            .replace(/\s+/g, " ")
            .trim()
        )
        .filter((t) => t.length > 0);
      if (paragraphs.length === 0) {
        return;
      }

      let text = paragraphs[0];
      let i = 1;
      while (i < paragraphs.length && text.length < maxLength) {
        text += " " + paragraphs[i];
        i++;
      }

      page.frontmatter.description = text.trim();
    },
  };
}
