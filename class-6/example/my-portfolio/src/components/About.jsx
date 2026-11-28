// Photo, name, title, location, resume download and the full "About me" text.
export default function About({ profile }) {
  return (
    <section id="about" className="about">
      {/* Photo, then who I am */}
      <img className="photo" src={profile.photo} alt={`Photo of ${profile.name}`} />
      <h1>{profile.name}</h1>
      <p className="title">{profile.title}</p>
      <p className="location">{profile.location}</p>
      {/* "download" saves the file instead of opening it */}
      <a className="button" href={profile.resume} download>
        Download resume
      </a>
      {/* The longer description */}
      <h2>About me</h2>
      <p>{profile.about}</p>
    </section>
  );
}
