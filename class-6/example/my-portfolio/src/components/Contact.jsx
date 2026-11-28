// Ways to get in touch, each with an icon.
export default function Contact({ contacts }) {
  return (
    <section id="contact">
      <h2>Contact</h2>
      <ul className="contacts">
        {/* One link per contact, with its icon */}
        {contacts.map(({ id, label, url, icon: Icon }) => (
          <li key={id}>
            <a
              href={url}
              // Web links open in a new tab. The email link does not.
              target={url.startsWith("http") ? "_blank" : undefined}
              rel="noopener"
            >
              <Icon aria-hidden="true" />
              <span>{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
