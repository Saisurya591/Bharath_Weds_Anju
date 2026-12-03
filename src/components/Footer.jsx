export default function Footer() {
  const shareData = {
    title: 'Anju & Bharath Wedding Invitation',
    text: "You're invited to the wedding of Anju & Bharath! 18 Dec 2026 at Sunrise Convention, Arasavilli Road, Srikakulam.",
    url: typeof window !== 'undefined' ? window.location.href : '',
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share(shareData)
      } catch {
        /* user cancelled */
      }
    } else {
      const waText = encodeURIComponent(`${shareData.text}\n${shareData.url}`)
      window.open(`https://wa.me/?text=${waText}`, '_blank')
    }
  }

  return (
    <footer className="footer" id="footer">
      <button type="button" className="btn btn--share" onClick={handleShare}>
        💌 Share the Invitation
      </button>

      <p className="footer__blessing-en">
        Your blessings are the light of our wedding
      </p>

      <p className="footer__couple">With love, ANJU &amp; BHARATH</p>

      <p className="footer__copy">
        &copy; {new Date().getFullYear()} Anju &amp; Bharath
      </p>
    </footer>
  )
}
