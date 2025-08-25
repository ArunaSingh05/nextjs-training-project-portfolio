export default function MarketingContacts() {
  const date = new Date();
  return (
    <main>
      <h1>Contact Marketing Team {date.getMilliseconds()}</h1>
      <p>You can reach out to us via email at marketing@example.com.</p>
    </main>
  );
}
