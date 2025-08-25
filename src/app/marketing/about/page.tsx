export const dynamic = 'force-static';

export default function MarketingAbout() {
  const date = new Date();
  return (
    <main>
      <h1>About Marketing {date.getMilliseconds()}</h1>
      <p>This is the about page for the marketing section.</p>
    </main>
  );
}
