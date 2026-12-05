export function ComingSoon({ title }: { title: string }) {
  return (
    <div className="cv-coming">
      <h1>{title}</h1>
      <p className="lead">
        Coming soon — Unit 1 is live first. Later units unlock as Overview and Practice are filled
        from the book.
      </p>
    </div>
  );
}
