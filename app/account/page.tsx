import Link from "next/link";
import { redirect } from "next/navigation";
import { getLogtoContext } from "@logto/next/server-actions";
import { startSignOut } from "../actions";
import { logtoConfig } from "../logto";

export default async function AccountPage() {
  const { isAuthenticated, claims } = await getLogtoContext(logtoConfig);
  if (!isAuthenticated) redirect("/");

  const name = typeof claims?.name === "string" ? claims.name : "Aether member";
  const email = typeof claims?.email === "string" ? claims.email : "Not provided";
  const subject = typeof claims?.sub === "string" ? claims.sub : "Unavailable";

  return (
    <main className="shell account-shell">
      <header className="topbar">
        <Link className="brand" href="/">aether<span>.</span></Link>
        <span className="topbar-label">ACCOUNT CENTER</span>
      </header>
      <section className="account-content">
        <div className="eyebrow"><span className="status-dot" /> ACCOUNT OVERVIEW</div>
        <h1>Your account<span>.</span></h1>
        <p className="intro">Manage your Aether identity in one place.</p>
        <div className="profile-card">
          <div className="avatar large">{name.slice(0, 1).toUpperCase()}</div>
          <div><span className="muted-label">PROFILE</span><h2>{name}</h2><p className="subtle">{email}</p></div>
        </div>
        <div className="detail-card">
          <div className="detail-row"><span>Display name</span><strong>{name}</strong></div>
          <div className="detail-row"><span>Email address</span><strong>{email}</strong></div>
          <div className="detail-row"><span>Aether user ID</span><strong className="id-value">{subject}</strong></div>
        </div>
        <p className="note">Your Aether user ID is your stable identity across connected applications. Keep it private.</p>
        <div className="account-actions">
          <Link className="secondary-button" href="/">Back to home</Link>
          <form action={startSignOut}><button className="primary-button" type="submit">Sign out <span>↗</span></button></form>
        </div>
      </section>
      <footer className="footer"><span>© {new Date().getFullYear()} Aether</span><span>Account Center</span></footer>
    </main>
  );
}