import { Link } from 'react-router-dom';

export default function AboutPage() {
  return (
    <div className="narrow">
      <header className="page-header">
        <h1>About the Hub</h1>
      </header>
      <section className="card about">
        <p>
          Campus Tech Events connects university tech students with hands-on coding workshops,
          hackathons and mentorship talks, all in one place.
        </p>
        <h2>What you’ll find</h2>
        <ul>
          <li>
            <strong>Hackathons</strong> to build real projects with a team.
          </li>
          <li>
            <strong>Bootcamps and workshops</strong> to practice practical skills.
          </li>
          <li>
            <strong>Panels and experience sharing</strong> to learn from alumni and senior students.
          </li>
        </ul>
        <p>Run a club or student group? Publish your next event so others can find it.</p>
        <Link to="/create" className="button">
          Create an event
        </Link>
      </section>
    </div>
  );
}
