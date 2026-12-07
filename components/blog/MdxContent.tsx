export default function MdxContent({ html }: { html: string }) {
  return (
    <div
      className="prose-luxury"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
