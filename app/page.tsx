import Link from "next/link";
import { getLogtoContext } from "@logto/next/server-actions";
import { startSignIn, startSignOut } from "./actions";
import { logtoConfig } from "./logto";

export default async function Home() {
  const { isAuthenticated, claims } = await getLogtoContext(logtoConfig);
  const displayName = typeof claims?.name === "string" ? claims.name : "Aether member";

  return (
    <main className="shell">
      <header className="topbar">
        <Link className="brand" href="/">aether<span>.</span></Link>
        <span className="topbar-label">ACCOUNT</span>
      </header>

      <section className="hero">
        <div className="eyebrow"><span className="status-dot" /> YOUR IDENTITY, CONNECTED</div>
        <h1>One account.<br /><span>Every Aether app.</span></h1>
        <p className="intro">A single, secure identity for the tools and experiences across Aether.</p>

        <div className="auth-panel">
          {isAuthenticated ? (
            <>
              <div className="avatar">{displayName.slice(0, 1).toUpperCase()}</div>
              <div className="auth-copy">
                <span className="muted-label">SIGNED IN AS</span>
                <strong>{displayName}</strong>
                <span className="subtle">{typeof claims?.email === "string" ? claims.email : "Your Aether account"}</span>
              </div>
              <Link className="primary-button" href="/account">Open account <span>↗</span></Link>
              <form action={startSignOut}><button className="text-button" type="submit">Sign out</button></form>
            </>
          ) : (
            <>
              <div className="auth-copy">
                <span className="muted-label">WELCOME TO AETHER</span>
                <strong>Your Aether identity starts here.</strong>
                <span className="subtle">Sign in or create an account to continue.</span>
              </div>
              <form action={startSignIn}><button className="primary-button" type="submit">Continue with Aether <span>→</span></button></form>
            </>
          )}
        </div>
      </section>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Aether</span>
        <span>One identity · Connected experiences</span>
      </footer>
    </main>
  );
}