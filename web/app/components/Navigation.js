import Link from "next/link";

export default function Navigation({ isLoggedIn }) {
  return (
    <nav className="navigation">
      {/* <Link href="/">Home</Link> */}
      {isLoggedIn && (
        <>
          <Link href="/documents">Case Documents</Link>
          <Link href="/clues">Investigation Dashboard</Link>
          <Link href="/characters">Suspect Profiles</Link> 
          <Link href="/notebook">Notebook</Link>
          <Link href="/gallery">Gallery Map</Link> 
          {/* <Link href="/about">About the Creators</Link>   */}
          <Link href="/accusation">Accusation</Link>
          
        </>
      )}

      {!isLoggedIn && (
        <>
          <Link href="/login">Login</Link>
          <Link href="/register">Register</Link>
        </>
      )}
    </nav>
  );
}